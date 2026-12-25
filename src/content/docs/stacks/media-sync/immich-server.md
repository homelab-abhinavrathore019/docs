---
title: immich-server
description: Immich's web app and the server the phone apps back up to.
sidebar:
  order: 1
---

## What it does

The main Immich server. It runs the web app, receives uploads from the Immich
phone apps, and stores your photos and videos on the NAS. Its albums, users and
search data live in the shared PostgreSQL, and it uses the shared Redis for its
job queue.

## Reach it

- Tailnet: `https://<your-nas>.<your-tailnet>.ts.net:<IMMICH_HTTPS_PORT>`.
- LAN: `http://<your-nas>:<IMMICH_HOST_PORT>`.

Immich has its own login; it is not behind Authentik.

## Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. Photos and videos are stored under it. |
| `IMMICH_VERSION` | Immich image version, used for both Immich containers. |
| `IMMICH_HOST_PORT` | Host port for the web app. Required, for example `33283`; a shared value, used by `networking` too. |
| `REDIS_HOST` | Name of the shared Redis, `redis`. Immich reads it as `REDIS_HOSTNAME`, its own name. |
| `IMMICH_HOST` | Immich's container name, `immich_server`. A shared value: the console's homepages reach Immich by it. |
| `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN` | Your NAS's tailnet name in two parts, `<your-nas>` and `<your-tailnet>.ts.net`. Shared values, held by `networking` too. |
| `HOST_IP` | Your NAS's LAN address, so Immich can reach other apps through Caddy on the NAS. |

How Immich connects to its database is not a value: compose builds it from
the database values on [Helper containers](/docs/stacks/media-sync/helpers/)
(`IMMICH_DB_USERNAME`, `IMMICH_DB_PASSWORD`, `POSTGRES_HOST`,
`POSTGRES_CONTAINER_PORT`, `IMMICH_DB_NAME`).

## First-time setup

1. Open the address above. The first visit asks you to create the admin account.
2. Install the Immich app on your phone, enter the Caddy address above as the
   server, and sign in.
3. Turn on backup in the app.

## Check it works

- The web app opens and you can sign in.
- Photos backed up from the phone appear in the timeline.
- In Portainer, the `immich_server` container shows as **healthy**.

## Good to know

Back up the photo folder under `HOMELAB_ROOT` and the PostgreSQL database
together: one holds the files, the other the albums and details.
