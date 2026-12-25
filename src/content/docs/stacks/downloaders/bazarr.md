---
title: bazarr
description: Finds and downloads subtitles for the films and shows in your library.
sidebar:
  order: 7
---

## What it does

Bazarr looks at what Sonarr and Radarr have in your library and downloads subtitles for
it in the languages you choose. It keeps checking, so newly added films and episodes get
subtitles too.

## Reach it

`https://<your-nas>.<your-tailnet>.ts.net:<BAZARR_HTTPS_PORT>`. It asks you to sign in with your
console account. Bazarr is not reachable on the LAN: its port only listens for Caddy.

## Before you deploy

- `MEDIA_LIBRARIES_DIR` (required, for example `media-libraries`): the folder under
  `HOMELAB_ROOT` where media's mount helper mounts your libraries. Bazarr writes
  subtitles next to the files in them. A shared value, used by `media` too.
- `BAZARR_HOST_PORT` (required, for example `10767`): the port Caddy forwards to. A shared
  value, used by `networking` too.
- `BAZARR_VERSION` (required): the image tag to run. Change it in the console.
- `BAZARR_API_KEY` (generated): Bazarr's API key, written into its config before its
  first start.
- `PUID`, `PGID`, `TZ`, `HOMELAB_ROOT`: as for every app in the stack.

## First-time setup

The [provisioner](/docs/stacks/downloaders/helpers/#provisioner) links Bazarr to
Sonarr (`sonarr`, port `SONARR_CONTAINER_PORT`) and Radarr (`radarr`, port `RADARR_CONTAINER_PORT`) with their keys, if
those links were never set. What is left for you:

1. **Settings → Languages**: pick your subtitle languages and make a language profile.
2. **Settings → Providers**: add one or more subtitle sources.
3. Choose the default language profile for series and films.

## Check it works

- **System → Status** shows Sonarr and Radarr as connected.
- **Series** and **Movies** list your library, and missing subtitles start to fill in.

## Good to know

- `BAZARR_API_KEY` is a shared value the automation stack uses too, for the arr
  agent; nothing to copy by hand.
