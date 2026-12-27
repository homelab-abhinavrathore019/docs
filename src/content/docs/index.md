---
title: The lab
description: A self-hosted lab of nine Docker stacks on one NAS, reachable only over Tailscale and managed through the console.
---

This is a home lab you can build yourself: nine Docker stacks running on one NAS
(or any Linux machine with Docker). Nothing is open to the internet. You reach
everything over your own Tailscale network, at addresses like
`https://<your-nas>.<your-tailnet>.ts.net:<port>`.

Each stack is its own Git repository in a GitHub organisation you own
(`<your-org>`). Portainer deploys each one from its repository and redeploys it
when the branch it watches (`<deploy-branch>`) changes.

**The console** runs the lab. It stores every stack's settings,
creates the stacks in Portainer (all of them in one run, from its Deploy
screen), manages who can sign in to which apps, and keeps an encrypted backup
of all of it off the NAS.

## Start here

1. Check [what you need](/docs/setup/requirements/).
2. Follow the [deploy order](/docs/setup/order/), step by step.
3. Read [first setup or restore](/docs/setup/fresh-vs-restore/) to see which
   of the two flows applies to you.

## The nine stacks

Listed in the order you deploy them.

| Stack | What it does |
|---|---|
| [console](/docs/stacks/console/) | The console: settings for every stack, sign-in, backups. |
| [databases](/docs/stacks/databases/) | Shared Postgres and Redis, with web tools to inspect them. |
| [auth](/docs/stacks/auth/) | Authentik, single sign-on for apps that support it. |
| [networking](/docs/stacks/networking/) | Caddy (HTTPS for every app) and Pi-hole (DNS). |
| [monitoring](/docs/stacks/monitoring/) | Prometheus, Grafana, Loki and collectors: metrics, logs and dashboards. |
| [media](/docs/stacks/media/) | Jellyfin and Emby, for streaming your media library. |
| [downloaders](/docs/stacks/downloaders/) | qBittorrent and the *arr apps, plus Seerr for requests. |
| [media-sync](/docs/stacks/media-sync/) | Immich for photos and oCIS for files. |
| [automation](/docs/stacks/automation/) | OpenClaw, an AI agent, with its own browser. |

## Three ideas the whole lab follows

- **Nothing is public.** Every app is reached over Tailscale, through Caddy.
  See [ports and access](/docs/setup/ports-and-access/).
- **The console holds every value.** Only container ports and hosts have a
  compose default (the image's port, the container's name), and a saved value
  wins. Every other port, image version and user ID is a value you set on the
  stack's page, take from Portainer or import from a backup, and a missing one
  stops the deploy and names the key. The ports follow one scheme where each
  stack owns a range.
  Secrets you type or make with **Generate**; the console never fills an empty one.
- **Settings live in the console.** No stack keeps a `.env` file in Git. Each
  stack's repository has an `.env.example`, a template listing its variables
  with placeholders, never values; the console holds the values and sends them to Portainer. The one thing outside any
  stack is [Portainer](/docs/setup/portainer/), which you install by hand
  before the console exists.
