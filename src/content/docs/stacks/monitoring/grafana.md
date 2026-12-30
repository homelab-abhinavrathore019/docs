---
title: grafana
description: Dashboards, log search and alerts for the whole lab.
sidebar:
  order: 1
---

## What it does

Grafana is where you look at the lab. It comes with Prometheus (metrics) and Loki
(logs) already connected, two dashboards, and five alert rules: a volume over
85% full, the NAS stalled waiting on its disks, memory running low, a metrics
target down, and a temperature sensor above 80 °C.

- **Lab — containers and drives**: how the NAS and each container are doing.
- **Lab — sites**: for each site behind Caddy, requests per second, the share
  answered with client errors (4xx) and server errors (5xx), and how long
  requests take (p50 and p95). A site returning errors looks different from one
  nobody is using.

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

The `GRAFANA_ALERTS_SEND` kind of message also fills `GRAFANA_ALERTS_SEND_APP`,
`GRAFANA_ALERTS_SEND_TO` (the chat: a user's id or a group id) and
`GRAFANA_ALERTS_SEND_TOPIC` (a topic in that group, or blank for the whole group).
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
2. Open **Dashboards** and then **Lab — containers and drives** or **Lab — sites**.
3. To get alerts on your phone, route them to a Telegram channel:
   1. Make a bot with Telegram's BotFather.
   2. In **Settings** → **Alerts** → **Telegram**, add yourself on **Users**
      (your Telegram id, such as `123456789`), the bot on **Bots**, and a
      channel on **Channels**: that bot, and **Sends to** (you, or a group id such
      as `-1001234567890`, with a topic if you like).
   3. In **Settings** → **Alerts** → **Routes**, add a route: a name, such
      as "Ops pager", and that channel.
   4. On monitoring's page, pick that route on the `GRAFANA_ALERTS_SEND` row (or
      use **Add route…** there for step 3), then **Save**.
   5. **Redeploy** the stack. It fills the keys from pick → route → channel
      → bot.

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

- Telegram is optional. With no route (the `GRAFANA_ALERTS_SEND` row set to
  **None**), the stack still deploys and monitoring keeps
  working; the Telegram contact point is left out, so alerts run but are never
  sent. repo-sync logs one line,
  `no route configured: GRAFANA_ALERTS_SEND is off (GRAFANA_ALERTS_SEND_APP is blank)`.
  That looks just like "nothing has fired", so route the kind if you want
  alerts.
- When the route moves, or its channel's bot, token or Sends to changes, the line
  shows **changed, not redeployed**. Grafana keeps the old values until you
  redeploy.
- Dashboards you build in the UI are kept across redeploys. The provided data
  sources and the lab dashboards are reset from the stack's files on each deploy.
