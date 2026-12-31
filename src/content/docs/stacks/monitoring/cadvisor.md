---
title: cadvisor
description: Measures CPU, memory, disk and network for each container.
sidebar:
  order: 5
---

## What it does

cAdvisor measures how much CPU, memory, disk and network each container on the
NAS uses. Prometheus collects these numbers, and the Grafana dashboard uses them
to show which container is busy.

## Reach it

Not reachable: internal only.

## Before you deploy

| Variable | Meaning |
|---|---|
| `DOCKER_DATA_ROOT` | Where Docker keeps its own data on the NAS (the `data-root` in Docker's daemon settings). This is **not** `HOMELAB_ROOT`. |

## First-time setup

Nothing to do.

## Check it works

- In Prometheus, the `cadvisor` target is **UP**.
- The dashboard's per-container panels show container names, not blanks.
- Grafana's **Docker containers (cAdvisor)** dashboard lists every container
  with its CPU, memory, network and disk use.

## Good to know

If `DOCKER_DATA_ROOT` is wrong, cAdvisor still runs but its numbers have no
container names. Check the path in Docker's settings on the NAS.
