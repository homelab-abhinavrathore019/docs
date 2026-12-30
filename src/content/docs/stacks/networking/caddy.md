---
title: caddy
description: The HTTPS reverse proxy in front of every app.
sidebar:
  order: 1
---

## What it does

Caddy receives every HTTPS request to `<your-nas>.<your-tailnet>.ts.net` and
passes it to the right app. Each app has its own HTTPS port from the lab's port
scheme. Caddy gets its certificates from Tailscale, so browsers trust them with
no warning. For apps without their own login, Caddy asks the console to check
who you are, and that your persona's group has the app, before letting the
request through.

## Reach it

No page of its own. It serves the lab's HTTPS addresses, for example:

- The console: `https://<your-nas>.<your-tailnet>.ts.net:<CONSOLE_HTTPS_PORT>`
- Authentik: `https://<your-nas>.<your-tailnet>.ts.net`
- Portainer: `https://<your-nas>.<your-tailnet>.ts.net:<PORTAINER_HTTPS_PORT>`

It also publishes Prometheus metrics on the LAN at
`http://<your-nas>:<CADDY_METRICS_HOST_PORT>/metrics`, for the monitoring stack.
The metrics are labelled per site, and feed Grafana's **Lab — sites** dashboard.

## Before you deploy

| Variable | Required? | Meaning |
|---|---|---|
| `HOMELAB_ROOT` | required | The folder on the NAS that holds the lab's data. Caddy's config and certificates live under it. |
| `TAILSCALE_MACHINE_NAME` | required | The NAS's name on your tailnet (`<your-nas>`), the same value the tailscale node registers under (see [tailscale](/docs/stacks/networking/tailscale/)). |
| `TAILSCALE_DOMAIN` | required | Your tailnet's domain, for example `example.ts.net`. |
| `HOST_IP` | required | The NAS's address on your home network, for example `192.168.1.20`. Caddy forwards requests to the apps there. A shared value other stacks use too. |
| `CONSOLE_PROXY_SECRET` | set by the console | The console's own proxy secret, which Caddy sends to the [console](/docs/stacks/console/console/) to prove a request came through Caddy. Written on every create and apply; read-only here. |
| `JELLYFIN_HOST_PORT` | required, shared value | Jellyfin's port on the NAS (for example `41096`), where Caddy sends Jellyfin's requests. |
| `JELLYFIN_HTTPS_PORT` | required | The port Caddy serves Jellyfin on, for example `41043`. |
| `EMBY_HOST_PORT` | required, shared value | Emby's port on the NAS (for example `40096`), where Caddy sends Emby's requests. |
| `EMBY_HTTPS_PORT` | required | The port Caddy serves Emby on, for example `40043`. |
| `CADDY_METRICS_HOST_PORT` | required | Caddy's metrics port on the LAN, for example `47019`. A shared value, used by monitoring too. |

Every app follows the same pattern as Jellyfin and Emby. Its site listens on
`<APP>_HTTPS_PORT`, which belongs to this stack, and forwards to
`<APP>_HOST_PORT`, a shared value the app's own stack uses too:
`SONARR_HOST_PORT` with downloaders, `IMMICH_HOST_PORT` with media-sync, and so on. On this stack those fields read
**Shared value**; change the port on the Variables page (Kind *Shared*). The full list of ports is in
[ports and access](/docs/setup/ports-and-access/).

## First-time setup

Nothing to do: the console gives Caddy its proxy secret and the apps' ports
when it creates or applies this stack.

## Check it works

- `https://<your-nas>.<your-tailnet>.ts.net:<CONSOLE_HTTPS_PORT>` opens the console with a
  valid certificate (no browser warning).
- `https://<your-nas>.<your-tailnet>.ts.net` opens Authentik's sign-in page.
- `http://<your-nas>:<CADDY_METRICS_HOST_PORT>/metrics` returns a page of metrics.

## Good to know

- Nothing is exposed to the internet. Caddy answers only on your tailnet and
  home network.
- Adding an app means adding one site file for it in this stack's repository,
  with its two port values, and redeploying.
- After restoring a console backup, apply networking from the console, not
  with Portainer's own redeploy. Portainer keeps the environment it already
  holds, so only the console's apply brings the current proxy secret.
