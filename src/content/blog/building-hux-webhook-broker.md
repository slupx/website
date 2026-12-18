---
title: "Building a Webhook Broker in Go & Postgres: Queues, Partitioning, and a 20x RAM Spike"
description: "Lessons from building hux — a self-hosted webhook broker in Go and PostgreSQL using LISTEN/NOTIFY, SKIP LOCKED, daily range partitions, and an LLM-assisted workflow."
pubDate: 2026-12-18
tags: ["Go", "PostgreSQL", "Backend", "Architecture", "LLMs"]
---

Over the last couple of weeks, I built [hux](https://github.com/slupx/hux) — a self-hosted webhook broker shipped as a single Go binary with an embedded React UI and PostgreSQL as its only dependency.

![hux webhook broker dashboard UI](/images/blog/hux/hux-dashboard.png)

Like many developers today, I was skeptical — even a bit intimidated — by AI (and to be honest, I still am). I hadn't really leaned into its agentic capabilities because, after a past painful experience, I was afraid of losing control over my codebase and the part of development I enjoy most: software design and architecture, which has always felt like solving tricky puzzles.

My main goals for this project were to develop my Go and Postgres skills, build a small tool I could actually use myself, and figure out how to integrate LLMs into my work routine. A lot of interesting things came up along the way, so I decided to share my key insights and decisions.

---

## Before We Start

Before diving into the Postgres queue and memory spikes, here is the basic mental model of the system. Everything revolves around four concepts:

- **Pipe:** A unique ingestion URL where external services (like Stripe or GitHub) send webhooks.
- **Target:** A destination URL where those webhooks need to be forwarded. One Pipe can fan out to multiple Targets.
- **Delivery:** A queued job representing a specific webhook event that needs to reach a specific Target.
- **Attempt:** A single HTTP request made by a worker to fulfill a Delivery (logged with status code, latency, and response body).

The lifecycle of a single webhook looks like this:

1. **Ingest:** An external service sends a POST request to a Pipe URL. `hux` saves the raw payload and headers, creates a `Delivery` row for each attached Target, and returns `200 OK` immediately.
2. **Pick up:** A pool of background Go worker goroutines pulls pending Deliveries from the queue.
3. **Deliver & Log:** A worker sends the HTTP request to the Target and writes an `Attempt` record.
4. **Retry or DLQ:** If the Target returns an error or times out, the Delivery is rescheduled with exponential backoff. After max retries, it moves to the Dead Letter Queue (DLQ) for manual inspection and replay.

---

## No More Redis!

As a broker, the project obviously needed some kind of queue. Most implementations I've seen — and built myself — rely on an external message broker like Redis, which felt like the only right way to go. But I read [this post](https://brandur.org/notifier) and learned about Postgres's own pub/sub model with `LISTEN/NOTIFY`.

Keeping the queue inside Postgres gives two immediate wins:

1. **Simpler deployment and usage.** Running `hux` on a VPS is just `docker compose up -d` with two containers: the app binary and Postgres (or even one if you already have Postgres running). No extra broker to configure, monitor, or keep alive.
2. **No dual-write problem.** Maintaining two data stores introduces synchronization issues. When an incoming webhook hits a pipe, `hux` stores the raw payload (`bytea` + `jsonb` headers) and enqueues deliveries for every target **inside a single database transaction**. There's no [Outbox pattern](https://www.geeksforgeeks.org/system-design/outbox-pattern-for-reliable-messaging-system-design/) to maintain and no edge case where the DB commit succeeds while Redis blinks.

Under the hood, workers pull jobs using `FOR UPDATE SKIP LOCKED`, woken up by `LISTEN/NOTIFY` with a periodic fallback repoll in case a notification is missed.

Of course, Postgres has a ceiling. If you're pushing tens of thousands of webhooks per second, you'll eventually want NATS or Kafka. For 95% of small teams and side projects, though, Postgres handles it without breaking a sweat.

---

## The Memory Crashout

I actually found this one completely by accident at 2 AM while load-testing `hux` with `hey`.

I pushed **~1,000,000 webhooks** at ~4,000 req/s into a pipe with 50 delivery workers running against a mock target (which simulates realistic `50–200ms` latency). During both the ingestion spike and normal delivery, Grafana showed a single `hux` replica sitting comfortably at **~7–10 MiB** of RAM.

Then I killed the mock target.

Instead of waiting 100ms per HTTP request, all 50 workers started failing instantaneously with `connection refused`. Throughput exploded in seconds from a couple hundred req/s to **~6,000 req/s** of retries (followed by a ~4,500 req/s wave into the DLQ). At that exact moment, `go_memstats_alloc_bytes` spiked vertically to **~150 MB** — roughly 20x the baseline.

![Grafana memory allocation spike during fast downstream failure](/images/blog/hux/memory-spike.png)

It's a classic backend trap: a dead downstream service can actually stress your system _more_ than a healthy one, because fast failures remove the natural backpressure of network latency. Setting `GOMEMLIMIT=256MiB` kept the Go garbage collector aggressive enough to stay predictable inside a constrained container.

---

## Logs Cleanup & Partitioning

Another interesting design challenge was log retention. Webhook delivery attempt history grows fast — especially when a target endpoint goes down and retries start piling up with exponential backoff.

The naive way to handle retention is a cron job running `DELETE FROM delivery_attempts WHERE created_at < now() - interval '14 days'`. In Postgres, bulk `DELETE`s are painful: they don't actually free disk space immediately, they leave behind millions of **dead tuples**, bloat your indexes, and make **autovacuum** work overtime right when your database is already busy.

Instead, `delivery_attempts` uses **daily PostgreSQL range partitions**. A small background retention manager pre-creates upcoming daily tables and simply runs `DROP TABLE` on expired days (`ATTEMPTS_RETENTION_DAYS`, default `14`). Dropping a partition is an O(1) metadata operation — instant disk reclamation, zero bloat, and a very happy autovacuum.

Partition management is handled by a `RetentionManagement` struct that runs a daily background task to pre-create empty partitions for today and the next 3 days, and drop expired ones.

Code snippet for creating partitions:

```go
for d := 0; d <= daysAhead; d++ {
	// ...
	ddl := fmt.Sprintf(
		`CREATE TABLE IF NOT EXISTS %s PARTITION OF delivery_attempts FOR VALUES FROM ('%s') TO ('%s')`,
		pgx.Identifier{tableName}.Sanitize(),
		day.Format("2006-01-02 15:04:05+00"),
		nextDay.Format("2006-01-02 15:04:05+00"),
	)
	// ...
}
```

---

## Architecture & Working with LLMs

As I mentioned earlier, I relied heavily on LLMs to write the boilerplate and implementation details. From past experience, I realized there's a massive difference between two ways of prompting:

> _"implement feature X"_ vs. _"implement feature X by creating package Y with interface Z and having W use it"_

If you let an LLM make architectural decisions on the fly, it will happily leak HTTP handlers into your storage layer, invent three different error-handling conventions, and create circular dependencies by day four — leaving you with no idea what's happening.

So I drafted my own working routine for Go projects:

1. **Data schema is king.** Start by designing the database. Representing business logic through database schemas helps catch pitfalls early on. That's actually why I'd always prefer a relational DB over something like MongoDB — its rigidity simply helps me design and reason about the system.
2. **Think in modules and interfaces, rather than lines of code.** AI knows perfectly well how to use `pgx`; your main job is to understand the codebase topology and know where to look when things break. I use a lightweight form of Clean Architecture in my Go projects, where packages are the main building blocks — so first I decide which packages should exist and what they should do.
3. **Let AI handle the rest — then review every diff.**

---

## What's Broken & What's Next

**hux** is not production-ready right now, and there are a few things I wouldn't expose to the open internet without finishing first:

- **Outbound SSRF protection:** Right now, a target URL isn't validated against private IP ranges or cloud metadata endpoints. That's high on the list.
- **Rate limiting:** No per-slug or management API rate limits yet.
- **Inbound HMAC verification:** Outbound signing (`X-Hux-Signature`) works, but verifying incoming signatures from providers like Stripe or GitHub per pipe is still on the roadmap.

The source code is on [GitHub](https://github.com/slupx/hux). If you spot anything glaringly wrong with the Postgres queue, the Go code, or the architecture — I'd genuinely love to hear it! 😝
