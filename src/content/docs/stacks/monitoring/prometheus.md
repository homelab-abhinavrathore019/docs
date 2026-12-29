---
title: prometheus
description: Collects and stores the lab's metrics.
sidebar:
  order: 2
---

## What it does

Prometheus collects numbers every 15 seconds from the NAS, every container,
Loki, Alloy, Caddy and itself, and stores them. Grafana reads them from here for
its dashboards and alerts.

## Reach it

- Tailnet: `https://<your-nas>.<your-tailnet>.ts.net:<PROMETHEUS_HTTPS_PORT>`, behind the
  console's sign-in (admins).
- Its port `PROMETHEUS_HOST_PORT` is published on the NAS's loopback (`127.0.0.1`) only, for
  Caddy: it does not answer from the LAN. Grafana reads it over the stack's own
  network.

Most of the time you use Grafana instead.

## Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. |
| `PUID`, `PGID` | User and group ID on the NAS that owns Prometheus's data folder. |
| `HOST_IP` | Your NAS's LAN address. Prometheus reads Caddy's metrics there. |
| `PROMETHEUS_HOST_PORT` | Host port for the web UI, on `127.0.0.1` for Caddy. Required, for example `21090`. |
| `PROMETHEUS_RETENTION_TIME` | How long to keep metrics, as a duration such as `30d`. |
| `PROMETHEUS_RETENTION_SIZE` | The most disk space metrics may use, such as `10GB`. Oldest data is dropped first. |

## First-time setup

Nothing to do.

## Check it works

Open **Status → Targets**. Every target (prometheus, cadvisor, node-exporter,
loki, alloy, caddy) is **UP**. The caddy target is down until `networking` is
deployed.

## Good to know

Its stored history is kept across redeploys.
