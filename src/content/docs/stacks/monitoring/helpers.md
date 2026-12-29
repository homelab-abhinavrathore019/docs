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
| `GRAFANA_ALERTS_SEND_APP`, `GRAFANA_ALERTS_SEND_TO`, `GRAFANA_ALERTS_SEND_TOPIC` | Filled at Redeploy from the route monitoring's `GRAFANA_ALERTS_SEND` row picks (routes are named, a name and a channel, in the console's **Settings** → **Alerts** → **Routes**), following pick → route → channel → bot; never typed, and all may be blank. repo-sync writes the channel's Sends to and topic into Grafana's contact point. |
| `GRAFANA_ALERTS_SEND` | A switch, not a value of its own: `on` when the route gives a token (`${GRAFANA_ALERTS_SEND_TOKEN:+on}`), empty otherwise. The token itself never reaches repo-sync. |

repo-sync places Grafana's Telegram contact point and alert policy only when
the app is `telegram` and the switch and `GRAFANA_ALERTS_SEND_TO` are set. Otherwise it
leaves both out and logs one line, such as
`no route configured: GRAFANA_ALERTS_SEND is off (GRAFANA_ALERTS_SEND_APP is blank)`.
See [grafana](/docs/stacks/monitoring/grafana/).

### First-time setup

Nothing to do.

### Check it works

In Portainer, the `monitoring_repo-sync` container shows as **exited** with code `0` after a
deploy. That is its normal state. Any other exit code means the rest of the stack
will not start; its log says which step failed.
