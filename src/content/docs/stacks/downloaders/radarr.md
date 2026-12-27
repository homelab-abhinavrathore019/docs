---
title: radarr
description: Finds the films you want, downloads them and files them in your library.
sidebar:
  order: 3
---

## What it does

Radarr is Sonarr for films. You add the films you want, it searches your indexers, sends
the best release to qBittorrent, and files the finished download in your Movies
library.

## Reach it

`https://<your-nas>.<your-tailnet>.ts.net:<RADARR_HTTPS_PORT>`. It asks you to sign in with your
console account. Radarr is not reachable on the LAN: its port only listens for Caddy.

## Before you deploy

- `RADARR_LIBRARIES` (required, for example `Movies`): which of media's libraries
  (`MEDIA_LIBRARIES` names, separated by `;`) Radarr files films into. Each becomes a
  root folder, `/media/<Name>`.
- `DOWNLOADS_ROOT` (required): where qBittorrent puts downloads.
- `RADARR_HOST_PORT` (required, for example `18878`): the port Caddy forwards to. A shared
  value, used by `networking` too.
- `RADARR_VERSION` (required): the image tag to run. Change it in the console.
- `RADARR_API_KEY` (generated): Radarr's API key, written into its config before its
  first start.
- `PUID`, `PGID`, `TZ`, `HOMELAB_ROOT`: as for every app in the stack (see the
  [overview](/docs/stacks/downloaders/)).

## First-time setup

The [provisioner](/docs/stacks/downloaders/helpers/#provisioner) adds the root folder
`/media/Movies` and qBittorrent as the download client, and adds Radarr to Prowlarr,
Bazarr and Seerr. What is left for you:

1. Open Radarr. It has no login of its own (its authentication is set to External), so
   the guard in front of it in Caddy is the only sign-in. Its port listens only on the
   NAS itself, for Caddy: opened there directly, it asks for no login.
2. Set up your quality profiles, then add films. Indexers arrive from Prowlarr.

## Check it works

- **System → Status** shows no health warnings.
- Search for a film by hand: it reaches qBittorrent, and after the download it appears
  under `Movies` in your library.

## Good to know

- The API key needs no copying: press **Generate** on it once, the provisioner uses it to
  link Prowlarr, Bazarr and Seerr, and the automation stack uses the same shared
  value (`RADARR_API_KEY`). A Radarr that already had a config keeps its own key; see
  [repo-sync](/docs/stacks/downloaders/helpers/#repo-sync) to line the two up.
