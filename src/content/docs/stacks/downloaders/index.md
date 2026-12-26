---
title: downloaders
description: Finds, downloads and files films and TV shows, fetches subtitles, and takes requests from your Jellyfin users.
sidebar:
  label: 'Overview'
  order: 0
---

## What this stack is for

The downloaders stack turns "I want to watch this" into a file in your media library.
Someone asks for a film or show in Seerr, Sonarr or Radarr looks for it through
Prowlarr, qBittorrent downloads it, and Sonarr or Radarr renames it and moves it into
the library that Jellyfin reads. Bazarr then adds subtitles.

## Containers

| Container | What it does | Reachable at |
|---|---|---|
| [prowlarr](/docs/stacks/downloaders/prowlarr/) | Manages your indexers and shares them with Sonarr and Radarr | `https://<your-nas>.<your-tailnet>.ts.net:<PROWLARR_HTTPS_PORT>` |
| [sonarr](/docs/stacks/downloaders/sonarr/) | Finds and files TV episodes | `https://<your-nas>.<your-tailnet>.ts.net:<SONARR_HTTPS_PORT>` |
| [radarr](/docs/stacks/downloaders/radarr/) | Finds and files films | `https://<your-nas>.<your-tailnet>.ts.net:<RADARR_HTTPS_PORT>` |
| [qbittorrent](/docs/stacks/downloaders/qbittorrent/) | Downloads torrents | `https://<your-nas>.<your-tailnet>.ts.net:<QBITTORRENT_HTTPS_PORT>` |
| [qui](/docs/stacks/downloaders/qui/) | A modern web interface for qBittorrent | `https://<your-nas>.<your-tailnet>.ts.net:<QUI_HTTPS_PORT>` |
| [flaresolverr](/docs/stacks/downloaders/flaresolverr/) | Gets Prowlarr past indexer sites that show a browser check | Not reachable: internal only |
| [bazarr](/docs/stacks/downloaders/bazarr/) | Downloads subtitles for your films and shows | `https://<your-nas>.<your-tailnet>.ts.net:<BAZARR_HTTPS_PORT>` |
| [seerr](/docs/stacks/downloaders/seerr/) | Seerr: where Jellyfin users request films and shows | `https://<your-nas>.<your-tailnet>.ts.net:<SEERR_HTTPS_PORT>` |
| [Helper containers](/docs/stacks/downloaders/helpers/) | `repo-sync`, `arr-auth-patcher` and the `provisioner`, which links the apps: run once at deploy, then stop | Not reachable: internal only |

The addresses above name each app's HTTPS port, set in `networking`. Each
app's own port (for example `SONARR_HOST_PORT` `19989`) is a shared value
`networking` uses too, so Caddy follows. See
[ports and access](/docs/setup/ports-and-access/).

Inside the stack the apps talk to each other by container name (for example
`http://sonarr:<SONARR_CONTAINER_PORT>`), never by the NAS address.

## Versions

Every app's image tag is a value **in the console**: `PROWLARR_VERSION`,
`SONARR_VERSION`, `RADARR_VERSION`, `QBITTORRENT_VERSION`, `QUI_VERSION`,
`FLARESOLVERR_VERSION`, `BAZARR_VERSION` and `SEERR_VERSION`. Set the value on
this stack's page and apply. Compose has no fallback, so a stack missing one
refuses to deploy and names it.

## Depends on and deploy order

- **networking** and **auth**: every app is reached through Caddy, and most of them
  ask you to sign in with Authentik first.
- **media**: Seerr reaches Jellyfin over the lab's shared network
  (`homelab-net`). Deploy media before this stack.
- **automation** comes after this stack: its arr agent reaches the apps over the
  shared network.
- Sonarr, Radarr, Prowlarr, Bazarr, qBittorrent, Qui and Seerr join
  `homelab-net`, so homepages can show their widgets and automation can reach
  them. The provisioner, the auth patcher and Byparr stay on the stack's own
  network. The console makes sure of `homelab-net` before it creates or updates
  the stack: nothing to deploy first.

It is step 9 of [the setup order](/docs/setup/order/), after media.

Before the first deploy, decide where downloads live on the NAS (`DOWNLOADS_ROOT`).
Your media library is media's `MEDIA_LIBRARIES`: media's mount helper mounts each
library under `HOMELAB_ROOT`/`MEDIA_LIBRARIES_DIR`, and this stack mounts the same
folder, so media must be deployed first. `SONARR_LIBRARIES` and
`RADARR_LIBRARIES` pick which of those libraries Sonarr and Radarr file into
(see [media libraries](/docs/stacks/media/#media-libraries)). Keep downloads on the
same disk as the libraries if you can, so finished downloads move instantly
instead of being copied.

## Deployed by the console

You create and update this stack from [the console](/docs/console/), on its own or
as part of the **Deploy missing** run. You set only the required values:

| Variable | Required? | Meaning |
|---|---|---|
| `HOMELAB_ROOT` | required | The folder on the NAS that holds every app's settings. |
| `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN` | required | Your NAS's tailnet name in two parts, for example `nas` and `example.ts.net`. Shared values, held by `networking` too. |
| `HOST_IP` | required | Your NAS's LAN address, for example `192.168.1.20`. |
| `DOWNLOADS_ROOT` | required | Where downloads are saved. |
| `SONARR_LIBRARIES`, `RADARR_LIBRARIES` | required | Which of media's libraries Sonarr and Radarr file into, by name, separated by `;`. |

The rest are required too, but filled in for you or taken from the lab's
values:

- **Generated**: qBittorrent's web password and the API keys of Sonarr, Radarr,
  Prowlarr, Bazarr and Seerr. Each key is written into its app's config before the
  app first starts, so you never copy a key from one app to another. The keys and
  qBittorrent's login are shared values the automation stack uses too.
- **Shared with media**: Jellyfin's admin user and password, shared values the
  provisioner uses to link Seerr to Jellyfin.
- **The lab's values**: ports, image versions, `PUID`/`PGID` (for example
  `1000`) and the time zone. Only container ports and hosts have a compose
  default (the image's port, the container's name); the stack's
  `.env.example` lists them all, and any other missing one stops the deploy
  and names it.

After the apps start, the [provisioner](/docs/stacks/downloaders/helpers/#provisioner)
links them to each other. What is left for you is what only you know: indexers in
Prowlarr, quality profiles, subtitle languages, and the shows and films you want.
