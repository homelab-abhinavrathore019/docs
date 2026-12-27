---
title: prowlarr
description: Keeps your list of indexers in one place and shares it with Sonarr and Radarr.
sidebar:
  order: 1
---

## What it does

Prowlarr manages your indexers: the sites Sonarr and Radarr search for releases. You add
each indexer once in Prowlarr, and it pushes the list to Sonarr and Radarr and keeps it
in sync. It also shows which indexers are failing.

## Reach it

`https://<your-nas>.<your-tailnet>.ts.net:<PROWLARR_HTTPS_PORT>`. It asks you to sign in with your
console account. Prowlarr is not reachable on the LAN: its port only listens for Caddy.

## Before you deploy

- `HOMELAB_ROOT` (required): the folder on the NAS that holds every app's settings.
- `PROWLARR_HOST_PORT` (required, for example `15696`): the port Caddy forwards to. A shared
  value, used by `networking` too.
- `PROWLARR_VERSION` (required): the image tag to run. Change it in the console.
- `PROWLARR_API_KEY` (generated): Prowlarr's API key, written into its config before
  its first start.
- `PUID`, `PGID` (required, for example `1000`): the NAS user and group that own the app's
  files.
- `TZ` (required): your time zone, for example `Europe/London`.

## First-time setup

The [provisioner](/docs/stacks/downloaders/helpers/#provisioner) adds Sonarr
(`http://sonarr:<SONARR_CONTAINER_PORT>`) and Radarr (`http://radarr:<RADARR_CONTAINER_PORT>`) under **Settings → Apps**,
with Prowlarr server `http://prowlarr:<PROWLARR_CONTAINER_PORT>`. What is left for you:

1. Open Prowlarr. It has no login of its own (its authentication is set to External), so
   the guard in front of it in Caddy is the only sign-in. Its port listens only on the
   NAS itself, for Caddy: opened there directly, it asks for no login.
2. **Indexers → Add Indexer**: add the torrent or Usenet sites you use.
3. If an indexer shows a browser check, add FlareSolverr under **Settings → Indexers**
   as an indexer proxy, host `http://flaresolverr:<FLARESOLVERR_CONTAINER_PORT>`, and give it a tag. Put the same
   tag on that indexer.
4. Indexers sync to Sonarr and Radarr on their own; **Sync App Indexers** pushes them
   at once.

## Check it works

- **Indexers** shows every indexer without a warning, and **Test All** passes.
- In Sonarr and Radarr, **Settings → Indexers** lists the indexers Prowlarr added.

## Good to know

- The automation stack's arr agent reads Prowlarr's status. It uses the same
  shared value, `PROWLARR_API_KEY`; nothing to copy by hand.
