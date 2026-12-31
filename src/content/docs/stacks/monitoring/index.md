---
title: monitoring
description: Metrics, logs, dashboards and alerts for every container and the NAS itself, in one Grafana.
sidebar:
  label: 'Overview'
  order: 0
---

## What this stack is for

One place to see how the lab is doing. It collects metrics from the NAS and every
container, keeps every container's logs, and shows both in Grafana, with
ready-made dashboards and a few alerts that can be sent to Telegram or Discord:
each container's CPU, memory, disk and network use, the NAS's own health, the
hard disks' temperatures, and what this monitoring would cost on AWS.

Grafana is the only part you open day to day. The rest work behind it.

## Containers

| Container | What it does | Reachable at |
|---|---|---|
| [grafana](/docs/stacks/monitoring/grafana/) | Dashboards, log search and alerts | `https://<your-nas>.<your-tailnet>.ts.net:<GRAFANA_HTTPS_PORT>`, LAN `http://<your-nas>:<GRAFANA_HOST_PORT>` |
| [prometheus](/docs/stacks/monitoring/prometheus/) | Collects and stores metrics | `https://<your-nas>.<your-tailnet>.ts.net:<PROMETHEUS_HTTPS_PORT>`, behind the console's sign-in |
| [loki](/docs/stacks/monitoring/loki/) | Stores container logs | Not reachable: internal only |
| [alloy](/docs/stacks/monitoring/alloy/) | Sends every container's logs to Loki | Not reachable: internal only |
| [cadvisor](/docs/stacks/monitoring/cadvisor/) | Measures each container's CPU, memory, disk and network | Not reachable: internal only |
| [node-exporter](/docs/stacks/monitoring/node-exporter/) | Measures the NAS itself: disks, load, memory, temperatures | Not reachable: internal only |
| [smartctl-exporter](/docs/stacks/monitoring/smartctl-exporter/) | The SMART reader: each hard disk's temperature and health counters | Not reachable: internal only |
| [repo-sync](/docs/stacks/monitoring/helpers/) | Places config files on the NAS, then stops | Not reachable: runs once |

## Versions

The image tags are `PROMETHEUS_VERSION`, `GRAFANA_VERSION`,
`CADVISOR_VERSION`, `NODE_EXPORTER_VERSION`, `SMARTCTL_EXPORTER_VERSION`,
`LOKI_VERSION` and `ALLOY_VERSION`, changed **in the console**: set the value on this stack's page
and apply. Grafana's database upgrade is one-way, so read monitoring's README
("Upgrading Grafana") before changing `GRAFANA_VERSION`. Compose has no
fallback, so a stack missing one refuses to deploy and names it.

## Depends on and deploy order

- Runs on its own network and needs no other stack to start. Only Grafana also
  joins the lab's shared network (homelab-net), where the console's homepages
  reach it.
- Prometheus also reads Caddy's metrics from the `networking` stack. Deploy it
  at step 7 of [the setup order](/docs/setup/order/), right after `networking`.
  Before that, only the Caddy target shows
  as down.

## Deployed by the console

Create and deploy this stack from [the console](/docs/console/). Fill in the
values listed on each container's page first: the console sends them with the
stack when it creates it.
