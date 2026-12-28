---
title: Helper containers
description: The container in the monitoring stack that prepares config files and then stops.
sidebar:
  order: 9
---

## repo-sync

### What it does

Copies the stack's config files (Prometheus, Grafana, Loki and Alloy settings,
the dashboard and the alert rules) from git into the stack's folder under
`HOMELAB_ROOT`, creates the data folders, gives them to the lab's user, then
stops. The other containers wait for it to finish.

Config files are replaced on every deploy. Data folders are never touched, so
metrics, logs and anything made in Grafana are kept.

### Reach it

Not reachable: it runs once on each deploy and exits.

### Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. |
| `PUID`, `PGID` | User and group ID on the NAS that will own the stack's folders. |
| `HOST_IP` | Your NAS's LAN address, written into Prometheus's settings. |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_ALERT_CHAT_ID` | Both optional; either may be blank. Only when both are set does repo-sync place Grafana's Telegram contact point and alert policy. Filled by the default bot in the console's **Settings** → **Alerts** → **Telegram**, or the bot picked on the stack's page. See [grafana](/docs/stacks/monitoring/grafana/). |

### First-time setup

Nothing to do.

### Check it works

In Portainer, the `monitoring_repo-sync` container shows as **exited** with code `0` after a
deploy. That is its normal state. Any other exit code means the rest of the stack
will not start; its log says which step failed.
