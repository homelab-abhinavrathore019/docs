---
title: sonarr
description: Watches for new TV episodes, downloads them and files them in your library.
sidebar:
  order: 2
---

## What it does

Sonarr keeps a list of the TV shows you follow. When an episode comes out it searches
your indexers, sends the best release to qBittorrent, and once the download finishes it
renames the file and moves it into your TV library.

## Reach it

`https://<your-nas>.<your-tailnet>.ts.net:<SONARR_HTTPS_PORT>`. It asks you to sign in with your
console account. Sonarr is not reachable on the LAN: its port only listens for Caddy.

## Before you deploy

- `SONARR_LIBRARIES` (required, for example `TV Shows`): which of media's libraries
  (`MEDIA_LIBRARIES` names, separated by `;`) Sonarr files shows into. Each becomes a
  root folder, `/media/<Name>`.
- `DOWNLOADS_ROOT` (required): where qBittorrent puts downloads. Sonarr picks them
  up from here.
- `SONARR_HOST_PORT` (required, for example `19989`): the port Caddy forwards to. A shared
  value, used by `networking` too.
- `SONARR_VERSION` (required): the image tag to run. Change it in the console.
- `SONARR_API_KEY` (generated): Sonarr's API key, written into its config before its
  first start.
- `PUID`, `PGID`, `TZ`, `HOMELAB_ROOT`: as for every app in the stack (see the
  [overview](/docs/stacks/downloaders/)).

## First-time setup

The [provisioner](/docs/stacks/downloaders/helpers/#provisioner) adds the root folder
`/media/TV Shows` and qBittorrent as the download client, and adds Sonarr to Prowlarr,
Bazarr and Seerr. What is left for you:

1. Open Sonarr. It has no login of its own (its authentication is set to External), so
   the guard in front of it in Caddy is the only sign-in. Its port listens only on the
   NAS itself, for Caddy: opened there directly, it asks for no login.
2. Set up your quality profiles, then add the shows you want. Indexers arrive from
   Prowlarr once you add them there (see [prowlarr](/docs/stacks/downloaders/prowlarr/)).

## Check it works

- **System → Status** shows no health warnings.
- Search for an episode by hand: it reaches qBittorrent, and after the download it
  appears under `TV Shows` in your library.

## Good to know

- The API key needs no copying: press **Generate** on it once, the provisioner uses it to
  link Prowlarr, Bazarr and Seerr, and the automation stack uses the same shared
  value (`SONARR_API_KEY`). A Sonarr that already had a config keeps its own key; see
  [repo-sync](/docs/stacks/downloaders/helpers/#repo-sync) to line the two up.
