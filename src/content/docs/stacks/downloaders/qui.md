---
title: qui
description: A fast, modern web interface for qBittorrent, with Authentik sign-in.
sidebar:
  order: 5
---

## What it does

Qui is a web interface for qBittorrent: a cleaner, quicker way to see and manage your
torrents than qBittorrent's own page. It signs you in with your Authentik account
directly, so there is no separate password.

## Reach it

`https://<your-nas>.<your-tailnet>.ts.net:<QUI_HTTPS_PORT>`. It is also published on the LAN at
`http://<your-nas>:<QUI_HOST_PORT>`, but Authentik sign-in only works on the HTTPS address.

## Before you deploy

- `QUI_HOST_PORT`: the port Qui is published on. Optional, default `17476`; a shared value, used by `networking` too.
- `QUI_OIDC_ISSUER`: the address of Qui's application in Authentik, ending in
  `/application/o/<app-slug>/`.
- `QUI_OIDC_CLIENT_ID`, `QUI_OIDC_CLIENT_SECRET`: from Qui's provider in Authentik.
- `QUI_OIDC_REDIRECT_URL`: where Authentik sends you back after sign-in:
  `https://<your-nas>.<your-tailnet>.ts.net:<QUI_HTTPS_PORT>/api/auth/oidc/callback`.
- `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN`: your NAS's tailnet name in two
  parts, `<your-nas>` and `<your-tailnet>.ts.net`. Shared values, held by
  `networking` too.
- `HOST_IP`: your NAS's LAN address, so Qui can reach Authentik on it.

## First-time setup

1. In Authentik, create an OAuth2/OpenID provider and application for Qui, with the
   redirect address above. Copy its client ID and secret.
2. Put them, and the issuer address, into the console on the downloaders stack and
   apply.
3. Open Qui and sign in with Authentik.
4. Add your qBittorrent instance: address `http://qbittorrent:<QBITTORRENT_CONTAINER_PORT>`, with the
   `QBITTORRENT_WEBUI_USER` and `QBITTORRENT_WEBUI_PASSWORD` you chose.

## Check it works

- Opening the HTTPS address sends you to Authentik and back into Qui.
- Your qBittorrent instance shows as connected, with its torrents listed.
