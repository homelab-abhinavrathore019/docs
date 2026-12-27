---
title: grafana
description: Dashboards, log search and alerts for the whole lab.
sidebar:
  order: 1
---

## What it does

Grafana is where you look at the lab. It comes with Prometheus (metrics) and Loki
(logs) already connected, a dashboard called **Lab — containers and drives**, and
five alert rules: a volume over 85% full, the NAS stalled waiting on its disks,
memory running low, a metrics target down, and a temperature sensor above 80 °C.

## Reach it

- Tailnet: `https://<your-nas>.<your-tailnet>.ts.net:<GRAFANA_HTTPS_PORT>`, through Caddy.
  Caddy passes straight through: Grafana's own login page guards it.
- LAN: `http://<your-nas>:<GRAFANA_HOST_PORT>`.

## Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. |
| `PUID`, `PGID` | User and group ID on the NAS that owns Grafana's data folder. |
| `TZ` | Your time zone, for example `Europe/London`. |
| `GRAFANA_HOST_PORT` | Host port for the web UI. Required, for example `20000`. |
| `GRAFANA_ADMIN_USER` | Username of Grafana's admin account. |
| `GRAFANA_ADMIN_PASSWORD` | Password of that account. |
| `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN`, `GRAFANA_HTTPS_PORT` | Your NAS's tailnet name in two parts and Grafana's Caddy port (for example `20043`), all required shared values held by `networking` too. Compose builds the address you open Grafana at from them, such as `https://<your-nas>.<your-tailnet>.ts.net:<GRAFANA_HTTPS_PORT>/`, and Grafana builds its links from it. |
| `TELEGRAM_BOT_TOKEN` | Token of the Telegram bot that sends alerts. Optional: may be blank. Filled by the default set of the console's "Telegram bot" kind, unless the stack chooses another set. |
| `TELEGRAM_ALERT_CHAT_ID` | The Telegram chat the bot sends alerts to. Optional: may be blank. Filled with the token. Alerts go to Telegram only when both values are set. |

## First-time setup

1. Open Grafana and sign in with the admin account above.
2. Open **Dashboards** and then **Lab — containers and drives**.
3. To get alerts on your phone, keep a Telegram bot in the console. Make the
   bot with Telegram's BotFather. In **Settings** → **Set kinds**, make a
   "Telegram bot" kind with `TELEGRAM_BOT_TOKEN` (secret) and
   `TELEGRAM_ALERT_CHAT_ID` as its keys, add a set with the bot's token and
   your chat ID, and star it as the default. Then redeploy the stack. The
   default set fills both Telegram values on its own; the stack's page shows
   the row **Telegram bot · Default: &lt;set name&gt;**. To send with another
   bot, open the row, choose its set and **Save**. See
   [Credentials](/docs/console/credentials/#set-kinds).

Nothing else is needed: the data sources, dashboard and alert rules are set up
from files in the stack.

## Check it works

- **Connections → Data sources** lists Prometheus and Loki. Use **Test** on each.
- The lab dashboard shows data in its panels.
- **Explore → Loki** returns recent log lines from your containers.

## Good to know

- Telegram is optional. With either value empty, the stack still deploys and
  monitoring keeps working; the Telegram contact point is left out, so alerts
  run but are never sent. That looks just like "nothing has fired", so keep a
  bot in Settings if you want alerts. Removing the stack's choice goes back to
  the default set, or to blank with no default.
- When the chosen set's token is replaced in Settings, the stack shows **changed,
  not applied**. Grafana keeps the old token until you redeploy.
- Dashboards you build in the UI are kept across redeploys. The provided data
  sources and the lab dashboard are reset from the stack's files on each deploy.
