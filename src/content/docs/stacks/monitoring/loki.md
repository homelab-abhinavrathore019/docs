---
title: loki
description: Stores every container's logs so Grafana can search them.
sidebar:
  order: 3
---

## What it does

Loki stores the logs of every container in the lab, sent to it by
[Alloy](/docs/stacks/monitoring/alloy/). Grafana searches them and can follow
them live. Logs are kept for 7 days.

## Reach it

Not reachable: internal only. Loki has no login of its own, so it has no host
port. Read its logs through Grafana (**Explore → Loki**).

## Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. |
| `PUID`, `PGID` | User and group ID on the NAS that owns Loki's data folder. |

## First-time setup

Nothing to do.

## Check it works

- In Grafana, **Explore → Loki** shows recent lines for your containers.
- In Prometheus, the `loki` target is **UP**.

## Good to know

Loki stops accepting logs when its disk is over 90% full, while still looking
healthy. Grafana's "volume over 85% full" alert is there to warn you first.
