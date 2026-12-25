---
title: ocis
description: ownCloud Infinite Scale - file sync and share, signed in with Authentik.
sidebar:
  order: 3
---

## What it does

ownCloud Infinite Scale (oCIS) keeps files in sync between your computers, phone
and the NAS, and lets you share them, like a cloud drive. Users sign in with
Authentik, and an account is created for them on their first sign-in. The
desktop client can show files without downloading them until you open them.

## Reach it

- Tailnet: `https://<your-nas>.<your-tailnet>.ts.net:<OCIS_HTTPS_PORT>`.
- LAN: `http://<your-nas>:<OCIS_HOST_PORT>`. Sign-in only works on the tailnet address.

## Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. Files are stored under it. |
| `PUID`, `PGID` | User and group ID on the NAS that oCIS runs as. |
| `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN` | Your NAS's tailnet name in two parts, `<your-nas>` and `<your-tailnet>.ts.net`. Shared values, held by `networking` too. |
| `HOST_IP` | Your NAS's LAN address, so oCIS can reach Authentik through Caddy on the NAS. |
| `OCIS_HOST_PORT` | Host port. Required, for example `34200`; a shared value, used by `networking` too. |
| `OCIS_HTTPS_PORT` | The port Caddy serves oCIS on, for example `34243`; a shared value held by `networking` too. |
| `OCIS_ADMIN_PASSWORD` | Password for oCIS's built-in admin account. |
| `OCIS_OIDC_CLIENT_ID_WEB` | Client ID of the oCIS web application in Authentik. Required · may be saved blank until that application exists. |

oCIS's own address and Authentik's address are not values: compose builds
them from the tailnet name, the address you open oCIS at
(`https://<your-nas>.<your-tailnet>.ts.net:<OCIS_HTTPS_PORT>/`, matching the
Caddy address) and Authentik's issuer
(`https://<your-nas>.<your-tailnet>.ts.net/`).

## First-time setup

1. In Authentik, create an OAuth2/OpenID provider and an application for oCIS
   with the slug `ocis`. Set its redirect URI to `https://<your-nas>.<your-tailnet>.ts.net:<OCIS_HTTPS_PORT>/`.
2. Put the provider's client ID in `OCIS_OIDC_CLIENT_ID_WEB`, then apply.
3. Open oCIS and sign in with Authentik.
4. Optionally, install the ownCloud desktop client, enter the Caddy address
   above as the server, and turn on virtual files.

## Check it works

- The address above sends you to Authentik and back into oCIS, signed in.
- A file uploaded in the browser appears in the desktop client, and the other way
  round.

## Good to know

On its first start oCIS creates its own internal keys and keeps them in its
config folder. Keep that folder with your backups.
