---
title: qbittorrent
description: The torrent client that Sonarr and Radarr send downloads to.
sidebar:
  order: 4
---

## What it does

qBittorrent does the actual downloading. Sonarr and Radarr hand it releases, it saves
them into your downloads folder, and they collect the finished files from there. Most of
the time you never need to open it.

## Reach it

`https://<your-nas>.<your-tailnet>.ts.net:<QBITTORRENT_HTTPS_PORT>`. It asks you to sign in with your
console account; your persona's group must have qBittorrent in its apps. Its
web page is not reachable on the LAN. For a nicer interface, use
[qui](/docs/stacks/downloaders/qui/).

The peer port (`QBITTORRENT_TORRENTING_HOST_PORT`) is open on every address, because other torrent
clients need to reach it.

## Before you deploy

- `DOWNLOADS_ROOT` (required): where downloads are saved. Unfinished ones go in its
  `incomplete` folder.
- `QBITTORRENT_HOST_PORT` (required, for example `16080`): the web port Caddy forwards to. A
  shared value, used by `networking` too.
- `QBITTORRENT_TORRENTING_HOST_PORT` (required, for example `16881`): the port other peers connect to.
  Forward it on your router if you want incoming connections.
- `QBITTORRENT_WEBUI_USER` (required, for example `qbitadmin`) and `QBITTORRENT_WEBUI_PASSWORD`
  (generated): the web interface login, written into qBittorrent's settings on every
  deploy.
- `QBITTORRENT_VERSION` (required): the image tag to run. Change it in the console.
- `PUID`, `PGID`, `TZ`, `HOMELAB_ROOT`: as for every app in the stack.

## First-time setup

Download folders and the web login are already set, and the
[provisioner](/docs/stacks/downloaders/helpers/#provisioner) adds qBittorrent to Sonarr
and Radarr, so nothing is required. Sonarr and Radarr send downloads with their
default categories, `tv-sonarr` and `radarr`; if they are missing under
**Categories**, add them. Optionally, set speed limits and a schedule under
**Tools → Options → Speed**.

## Check it works

- The page loads and shows the transfer list.
- After Sonarr or Radarr grabs something, it shows up here and starts downloading.
- The status bar shows a green connection icon once the peer port is reachable.

## Good to know

- qBittorrent's own login is switched off; the console's sign-in in front of it
  is the lock.
- The automation stack's arr agent uses the same user name and password: both are
  shared values, `QBITTORRENT_WEBUI_USER` and `QBITTORRENT_WEBUI_PASSWORD`.
