---
title: grafana
description: Dashboards, log search and alerts for the whole lab.
sidebar:
  order: 1
---

## What it does

Grafana is where you look at the lab. It comes with Prometheus (metrics) and Loki
(logs) already connected, five dashboards in the **Lab** folder, and six
alert rules: a volume over 85% full, the NAS stalled waiting on its disks,
memory running low, a metrics target down, a temperature sensor above
80 °C (node-exporter's sensors), and a hard disk above 55 °C (read by the
SMART reader).

- **Lab — containers and drives**: how the NAS and each container are doing:
  which container burns CPU, keeps the disks spinning or slowly eats memory,
  the NAS's load, memory and disk waits, and temperatures. *Temperatures —
  CPU, NVMe, NIC (not the HDDs)* comes from node-exporter; *Drive temperatures
  — the HDDs (SMART)*, beside it, comes from the
  [SMART reader](/docs/stacks/monitoring/smartctl-exporter/).
- **Lab — sites**: for each site behind Caddy, requests per second, the share
  answered with client errors (4xx) and server errors (5xx), and how long
  requests take (p50 and p95). A site returning errors looks different from one
  nobody is using.
- **Docker containers (cAdvisor)**: every container's CPU, memory, network and
  disk use, without building a query. A community dashboard, provided as
  published.
- **Node Exporter Full**: everything node-exporter knows about the NAS itself,
  in detail. A community dashboard, provided as published.
- **Lab — what this would cost on AWS**: see
  [What this would cost on AWS](#what-this-would-cost-on-aws).

## Reach it

- Tailnet: `https://<your-nas>.<your-tailnet>.ts.net:<GRAFANA_HTTPS_PORT>`, through Caddy.
  Caddy passes straight through: Grafana's own login page guards it, with
  **Sign in with Authentik** beside the form (see [Sign in](#sign-in)).
- LAN: `http://<your-nas>:<GRAFANA_HOST_PORT>`.

## Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. |
| `PUID`, `PGID` | User and group ID on the NAS that owns Grafana's data folder. |
| `TZ` | Your time zone, for example `Europe/London`. |
| `GRAFANA_HOST_PORT` | Host port for the web UI. Required, for example `20000`. |
| `GRAFANA_ADMIN_USER` | Username of Grafana's local admin account, for example `gfadmin`: the way in when Authentik is down. |
| `GRAFANA_ADMIN_PASSWORD` | Password of that account. |
| `GRAFANA_OIDC_CLIENT_ID`, `GRAFANA_OIDC_CLIENT_SECRET` | Grafana's client id and secret in Authentik. Shared values with `auth`, whose provisioner makes Grafana's Authentik app with them. **Generate** in each one's **⋯** menu makes them (the id in hex, the secret in base64url); the console never makes them on its own. Required: blank stops the deploy. |
| `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN`, `GRAFANA_HTTPS_PORT` | Your NAS's tailnet name in two parts and Grafana's Caddy port (for example `20043`), all required shared values held by `networking` too. Compose builds the address you open Grafana at from them, such as `https://<your-nas>.<your-tailnet>.ts.net:<GRAFANA_HTTPS_PORT>/`, and Grafana builds its links from it. |
| `GRAFANA_ALERTS_SEND_TOKEN` | Token of the bot that sends Grafana's alerts. Not typed: filled at Redeploy from the route the `GRAFANA_ALERTS_SEND` row picks (see below). May be blank. |

The `GRAFANA_ALERTS_SEND` kind of message also fills `GRAFANA_ALERTS_SEND_APP`
(`telegram` or `discord`), `GRAFANA_ALERTS_SEND_TO` and
`GRAFANA_ALERTS_SEND_TOPIC`:

| App | `GRAFANA_ALERTS_SEND_TO` | `GRAFANA_ALERTS_SEND_TOPIC` |
|---|---|---|
| Telegram | the chat: a person's id or a group id | a topic in that group, or blank for the whole group |
| Discord, server inbox | the server's id | the channel's id |
| Discord, person inbox | the person's id | blank, so no Grafana alerts: Grafana posts to a Discord channel only |

They show on the stack's page as one row, `GRAFANA_ALERTS_SEND`, that picks a
named route, never as boxes.

## Sign in

Grafana's login page has two ways in:

- **Sign in with Authentik**, beside the form: the usual way. Authentik's
  addresses come from the tailnet name, since Authentik is served on the
  main tailnet domain. The first time someone signs in this way, Grafana makes
  their account as a **Viewer**.
- **The form**, with the local admin (`GRAFANA_ADMIN_USER`, such as `gfadmin`):
  the fallback when Authentik is down. Grafana never signs in on its own.

To give someone more than Viewer, sign in as an admin, open
**Administration** → **Users and access** → **Users**, find them by email, and
change their role. Authentik never changes a role Grafana holds.

With the tailnet name (`TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN`) saved
blank, the button stays but signing in with it cannot work: `auth` skips
Grafana's app then. Use the local admin.

Signing out of an Authentik session also signs you out of Authentik. Signing
out as the local admin stays in Grafana.

The Authentik app (slug `grafana`) is made by the `auth` stack's
[provisioner](/docs/stacks/auth/helpers/#provisioner) on every deploy, with the
same client id and secret. Deploy `auth` after both are saved.

## First-time setup

1. Open Grafana and sign in with **Sign in with Authentik**, or with the local
   admin account above.
2. Open **Dashboards**, the **Lab** folder, and then **Lab — containers and
   drives** or any other dashboard there.
3. To get alerts on your phone, route them to a Telegram inbox (or a
   Discord one, below):
   1. Make a bot with Telegram's BotFather.
   2. In **Settings** → **Alerts** → **Telegram**, add yourself on **People**
      (your Telegram id, such as `123456789`), the bot on **Bots**, and an
      inbox on **Inboxes**: that bot, and **Sends to** (you, or a group id such
      as `-1001234567890`, with a topic if you like).
   3. In **Settings** → **Alerts** → **Routes**, add a route: a name, such
      as "Ops pager", and that inbox.
   4. On monitoring's page, pick that route on the `GRAFANA_ALERTS_SEND` row (or
      use **Add route…** there for step 3), then **Save**.
   5. **Redeploy** the stack. It fills the keys from pick → route → inbox
      → bot.

   For Discord instead, make the bot as in
   [Make a Discord bot](/docs/console/alerts/#make-a-discord-bot), and in
   **Settings** → **Alerts** → **Discord** add it on **Bots**, your server
   and its channel on **Servers**, and an inbox on **Inboxes** that sends to
   that server's channel. Then steps 3 to 5 are the same. The bot must be
   able to view and post in the channel.

   See [Alerts](/docs/console/alerts/).

Nothing else is needed: the data sources, dashboards and alert rules are set up
from files in the stack.

## Check it works

- **Sign in with Authentik** opens Authentik and comes back signed in, as a
  Viewer the first time.
- **Connections → Data sources** lists Prometheus and Loki. Use **Test** on each.
- The lab dashboards show data in their panels.
- **Explore → Loki** returns recent log lines from your containers.

## Good to know

- Alerts are optional. With no route (the `GRAFANA_ALERTS_SEND` row set to
  **None**), the stack still deploys and monitoring keeps
  working; no contact point is placed, so alerts run but are never
  sent. repo-sync logs one line,
  `no route configured: GRAFANA_ALERTS_SEND is off (GRAFANA_ALERTS_SEND_APP is blank)`.
  That looks just like "nothing has fired", so route the kind if you want
  alerts.
- On Discord, Grafana posts to a server's channel as the inbox's bot, using
  the same bot token as every other sender; no Discord webhook is needed. A
  message is cut to Discord's 2000 characters and pings no one.
- A Discord route to a person inbox gives no Grafana alerts: Grafana posts
  to a Discord channel only. repo-sync logs
  `no route configured: GRAFANA_ALERTS_SEND is off (GRAFANA_ALERTS_SEND_TOPIC is blank, and Grafana posts to a Discord channel only)`.
  Point the route at a server inbox to get them.
- When the route moves, or its inbox's bot, token or Sends to changes, the line
  shows **changed, not redeployed**. Grafana keeps the old values until you
  redeploy. Moving the route from one app to the other drops the old app's
  contact point at that redeploy, so Grafana never posts with the old bot.
- Dashboards you build in the UI are kept across redeploys. The provided data
  sources and the lab dashboards are reset from the stack's files on each deploy.

## What this would cost on AWS

**Lab — what this would cost on AWS** answers "what would this lab's
monitoring cost on managed cloud services?". It shows:

- **Projected monthly AWS bill**: 30 days extrapolated from the last 6 days of
  measured data, at approximate us-east-1 list prices.
- **Projected monthly cost, per service**: CloudWatch Logs (ingest and
  storage), Amazon Managed Prometheus (ingest and storage) and Amazon Managed
  Grafana (seats, from Grafana's active users). Managed Prometheus bills per
  sample, so at a 15-second scrape interval metrics outweigh logs several
  times over.
- **Days of data behind the projection**: how many days Prometheus holds.

It is an estimate for scale, not a bill. The projections stay empty, saying
*No projection until 6 days of data*, until Prometheus holds six days, rather
than guessing a month from a few hours. Prometheus keeps only as much history
as `PROMETHEUS_RETENTION_TIME` allows, so the figure follows the recent past
and holds no lifetime total. The prices are fixed in the stack's
files (`prometheus/rules/aws-cost.yml`) and are not kept current; the scrape
interval is what moves the number most.
