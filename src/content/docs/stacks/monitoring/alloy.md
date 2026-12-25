---
title: alloy
description: Sends every container's logs to Loki.
sidebar:
  order: 4
---

## What it does

Alloy reads the logs of every container on the NAS, from every stack, and sends
them to [Loki](/docs/stacks/monitoring/loki/). A container added later is picked
up on its own within seconds, with no config change. Each log line is labelled
with its container and stack.

## Reach it

Not reachable: internal only.

## Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. |

## First-time setup

Nothing to do.

## Check it works

- In Prometheus, the `alloy` target is **UP**.
- In Grafana, **Explore → Loki** has lines from containers in other stacks.

## Good to know

- On its first start it reads each container's existing log history, so live
  logs can lag for a while before they catch up.
- It reads logs through Docker, so it needs read access to the Docker socket.
