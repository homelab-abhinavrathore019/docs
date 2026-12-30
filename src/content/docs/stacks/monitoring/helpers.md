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
| `GRAFANA_ALERTS_SEND_APP`, `GRAFANA_ALERTS_SEND_TO`, `GRAFANA_ALERTS_SEND_TOPIC` | Filled at Redeploy from the route monitoring's `GRAFANA_ALERTS_SEND` row picks (routes are named, a name and an inbox, in the console's **Settings** → **Alerts** → **Routes**), following pick → route → inbox → bot; never typed, and all may be blank. repo-sync writes the inbox's Sends to and topic (on Discord, the server and channel) into Grafana's contact point. |
| `GRAFANA_ALERTS_SEND` | A switch, not a value of its own: `on` when the route gives a token (`${GRAFANA_ALERTS_SEND_TOKEN:+on}`), empty otherwise. The token itself never reaches repo-sync. |

repo-sync places one contact point, for the route's app, and the alert
policy. Both contact points are named `GRAFANA_ALERTS_SEND`, so the one
policy serves either app.

- **Telegram**: placed when the app is `telegram` and the switch and
  `GRAFANA_ALERTS_SEND_TO` are set. A topic that is not a whole number from 1
  turns it off.
- **Discord**: placed when the app is `discord`, the switch is on, and
  `GRAFANA_ALERTS_SEND_TO` (the server) and `GRAFANA_ALERTS_SEND_TOPIC` (the
  channel) are both Discord ids, 17 to 20 digits. A person inbox has no
  channel, so it gives no Grafana alerts.
- Otherwise it places neither and logs one line naming the reason, such as
  `no route configured: GRAFANA_ALERTS_SEND is off (GRAFANA_ALERTS_SEND_APP is blank)`
  or `… (GRAFANA_ALERTS_SEND_TOPIC is not a Discord channel id)`.

Grafana keeps a contact point it was once given, even after its file is
gone. So on a kept Grafana:

- each app's contact point file deletes the other app's, so a route moved
  from Telegram to Discord (or back) leaves only the new one;
- with the route off, repo-sync places a file that deletes both and puts the
  alert policy back to Grafana's default. Grafana applies that file every
  time it starts while the route is off, so a policy you edit in Grafana's
  own screens is lost then.

See [grafana](/docs/stacks/monitoring/grafana/).

### First-time setup

Nothing to do.

### Check it works

In Portainer, the `monitoring_repo-sync` container shows as **exited** with code `0` after a
deploy. That is its normal state. Any other exit code means the rest of the stack
will not start; its log says which step failed.
