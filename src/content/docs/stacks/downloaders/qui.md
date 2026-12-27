---
title: qui
description: A fast, modern web interface for qBittorrent, behind the console's sign-in.
sidebar:
  order: 5
---

## What it does

Qui is a web interface for qBittorrent: a cleaner, quicker way to see and manage your
torrents than qBittorrent's own page. It keeps its own login too: with Authentik
sign-in turned on, that login is your Authentik account, so there is no separate
password.

## Reach it

`https://<your-nas>.<your-tailnet>.ts.net:<QUI_HTTPS_PORT>`. It asks you to sign in with your
console account first, then Qui's own login. It is also published on the LAN at
`http://<your-nas>:<QUI_HOST_PORT>`; there the console's sign-in does not apply,
only Qui's own login, and Authentik sign-in only works on the HTTPS address.

## Before you deploy

- `QUI_HOST_PORT`: the port Qui is published on. Required, for example `17476`; a shared value, used by `networking` too.
- `QUI_HTTPS_PORT`: the port Caddy serves Qui on, for example `17443`; a shared
  value held by `networking` too.
- `QUI_OIDC_ENABLED`: `true` turns on Authentik sign-in and Qui's own login off;
  `false` keeps Qui's own login. Required.
- `QUI_OIDC_CLIENT_ID`, `QUI_OIDC_CLIENT_SECRET`: from Qui's provider in
  Authentik. Required · may be saved blank until that provider exists.
- `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN`: your NAS's tailnet name in two
  parts, `<your-nas>` and `<your-tailnet>.ts.net`. Shared values, held by
  `networking` too.
- `HOST_IP`: your NAS's LAN address, so Qui can reach Authentik on it.

Qui's Authentik addresses are not values: compose builds them from the tailnet
name. The issuer is `https://<your-nas>.<your-tailnet>.ts.net/application/o/qui/`,
and the address Authentik sends you back to after sign-in is
`https://<your-nas>.<your-tailnet>.ts.net:<QUI_HTTPS_PORT>/api/auth/oidc/callback`.

## First-time setup

1. In Authentik, create an OAuth2/OpenID provider and application for Qui, with
   the slug `qui` and the redirect address above. Copy its client ID and secret.
2. Put them into the console on the downloaders stack, set `QUI_OIDC_ENABLED`
   to `true`, and apply.
3. Open Qui, sign in with your console account, then with Authentik.
4. Add your qBittorrent instance: address `http://qbittorrent:<QBITTORRENT_CONTAINER_PORT>`, with the
   `QBITTORRENT_WEBUI_USER` and `QBITTORRENT_WEBUI_PASSWORD` you chose.

## Check it works

- Opening the HTTPS address asks for your console sign-in, then sends you to
  Authentik and back into Qui.
- Your qBittorrent instance shows as connected, with its torrents listed.
