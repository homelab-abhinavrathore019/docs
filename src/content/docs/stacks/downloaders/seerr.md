---
title: seerr
description: Seerr, where your Jellyfin users browse and request films and shows.
sidebar:
  order: 8
---

## What it does

Seerr is a request page for your Jellyfin users. They browse, click **Request**, and
Seerr passes the request to Sonarr or Radarr. It shows what is already in your library
and tells people when their request is ready to watch. Its container is `seerr`, and
other apps reach it at `seerr:<SEERR_CONTAINER_PORT>`.

## Reach it

`https://<your-nas>.<your-tailnet>.ts.net:<SEERR_HTTPS_PORT>`: Authentik asks you to sign in first,
then Seerr asks for its own login (your Jellyfin account). It is also published on the
LAN at `http://<your-nas>:<SEERR_HOST_PORT>`.

## Before you deploy

- `TAILSCALE_MACHINE_NAME` and `TAILSCALE_DOMAIN` (required): your NAS's tailnet
  name in two parts, for example `nas` and `example.ts.net`. Shared values, held by
  `networking` too.
- `HOST_IP` (required): your NAS's LAN address, for example `192.168.1.20`.
- `SEERR_HOST_PORT` (required, for example `13055`): the port Seerr is published on. A
  shared value, used by `networking` too.
- `SEERR_VERSION` (required): the image tag to run. Change it in the console.
- `SEERR_API_KEY` (generated): Seerr's API key. The console fills it in.
- `JELLYFIN_ADMIN_USER`, `JELLYFIN_ADMIN_PASSWORD`: shared values the media stack
  uses too. Nothing to type.
- `TZ`, `HOMELAB_ROOT`: as for every app in the stack.

The media stack must already be deployed: Seerr joins its network to reach Jellyfin.

## First-time setup

The downloaders provisioner does Seerr's setup wizard for you on the first deploy:

1. It signs in to Seerr as media's Jellyfin admin (`JELLYFIN_ADMIN_USER` and
   `JELLYFIN_ADMIN_PASSWORD`, shared values the media stack uses too), so that
   admin becomes Seerr's admin and Seerr is linked to `http://jellyfin:<JELLYFIN_CONTAINER_PORT>`.
2. It enables every Jellyfin library.
3. It adds Sonarr (`sonarr`, port `SONARR_CONTAINER_PORT`, root folder `/media/TV Shows`) and Radarr
   (`radarr`, port `RADARR_CONTAINER_PORT`, root folder `/media/Movies`) as the default servers, with the
   HD-1080p profile.
4. It marks setup complete.

Each step adds only what is missing, so a Seerr you already set up by hand is left as it
is; a link that no longer works is reported in the provisioner's result, never changed.
What is left for you: under **Users**, import your Jellyfin users so they can sign in.

## Check it works

- The home page shows posters, and items you already own are marked available.
- A test request appears in Sonarr or Radarr within a few seconds.

## Good to know

- Seerr's API key is `SEERR_API_KEY` on the downloaders stack: the console makes it,
  and the automation stack uses the same shared value for the arr agent. It is written into Seerr's
  `settings.json` only when Seerr has none yet; an existing Seerr keeps its own key, so
  set the console's value to the key in **Settings → General** to match.
- Its data lives in `${HOMELAB_ROOT}/seerr/config`. A lab that ran Seerr under its
  older name must move that folder before deploying: see
  [upgrading an existing lab](/docs/setup/order/#upgrading-an-existing-lab).
