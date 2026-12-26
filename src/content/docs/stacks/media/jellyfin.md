---
title: jellyfin
description: Free, open-source media server for your movies and TV shows.
sidebar:
  order: 1
---

## What it does

Jellyfin organises your movies and TV shows, fetches posters and details, and
streams them to a browser, phone or TV app. It converts video on the fly when a
device can't play the original. Seerr in `downloaders` uses it to know what you
already have.

## Reach it

- Tailnet: `https://<your-nas>.<your-tailnet>.ts.net:<JELLYFIN_HTTPS_PORT>`
  (that port is set in `networking`).
- LAN: `http://<your-nas>:<JELLYFIN_HOST_PORT>`.

## Before you deploy

Every value comes from the console. Container ports and hosts have defaults
(the image's port, the container's name); any other missing value stops the
deploy and names it. The lab's values are in the stack's
`.env.example`; generated ones are made by the console when it first creates
the stack.

| Variable | Required? | Meaning |
|---|---|---|
| `HOMELAB_ROOT` | required | Folder on the NAS where the lab keeps each stack's config and data. |
| `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN` | required | Your NAS's tailnet name in two parts, for example `nas` and `example.ts.net`. Shared values, held by `networking` too. |
| `HOST_IP` | required | Your NAS's LAN address, for example `192.168.1.20`, so Jellyfin can reach Authentik through Caddy on the NAS. |
| `MEDIA_LIBRARIES` | required | Your media folders, each with a name. See [media libraries](/docs/stacks/media/#media-libraries). |
| `PUID`, `PGID` | required | User and group ID on the NAS that Jellyfin runs as, for example `1000`. It needs to read and write your media folders. |
| `TZ` | required | Your time zone, for example `Etc/UTC` or `Europe/London`. |
| `JELLYFIN_VERSION` | required | Jellyfin image version to run (`12.2` today). Change it in the console. |
| `JELLYFIN_HOST_PORT` | required | Host port for the web UI, for example `41096`. A shared value, used by `networking` too, so Caddy follows. |
| `JELLYFIN_ADMIN_USER` | required | For example `admin`: the admin the provisioner creates on a fresh Jellyfin and signs in as. On a Jellyfin set up before, an existing admin. A shared value, used by `downloaders` too, for Seerr. |
| `JELLYFIN_ADMIN_PASSWORD` | generated | That admin's password. A shared value, used by `downloaders` too. |
| `JELLYFIN_OIDC_CLIENT_ID` | required · may be saved blank | Client ID of the Jellyfin application in Authentik. Save it blank until that application exists. |
| `JELLYFIN_OIDC_CLIENT_SECRET` | required · may be saved blank | Client secret of that application. Save it blank with the client ID. |

Authentik's address for the Jellyfin application is not a value: compose
builds it from the tailnet name,
`https://<your-nas>.<your-tailnet>.ts.net/application/o/jellyfin/`.

## First-time setup

Nothing to click through. On each deploy the
[media provisioner](/docs/stacks/media/helpers/#provisioner):

1. completes the setup wizard if it has not run: English UI and metadata, the
   admin from `JELLYFIN_ADMIN_USER` and `JELLYFIN_ADMIN_PASSWORD`, remote
   access on;
2. adds the SSO-Auth plugin's repository, installs the plugin, and restarts
   Jellyfin once to load it;
3. adds an `authentik` sign-in provider with the OIDC values above, once the
   client ID and secret are set (until then that step reports
   `skipped: no client`);
4. adds one library per `MEDIA_LIBRARIES` entry, and scans each new one.

Each step adds only what is missing. A library you already have, a provider
you configured, or any setting you changed is left alone.

What is left for you: sign in as the admin (reveal the password in the
console), then add users.

## Check it works

- The address above shows the Jellyfin sign-in page.
- Your libraries are listed, and after the scan your movies and shows appear
  with posters and play in the browser.
- The provisioner's log (`docker logs media_provisioner`) ends in
  `[result] ok`; in the console's Rollout panel, media's row reads *Online*.

## Good to know

- Signing in with Authentik uses the SSO-Auth plugin. It installs and loads on
  Jellyfin 12.2; its sign-in flow there has not been tried end to end yet.
  Until it works for you, users sign in with Jellyfin accounts.
- The Authentik application's redirect address holds Jellyfin's HTTPS port
  (`https://<your-nas>.<your-tailnet>.ts.net:<JELLYFIN_HTTPS_PORT>/sso/OID/redirect/authentik`). If you
  change `JELLYFIN_HTTPS_PORT`, update it in Authentik too.
- Use the Caddy address in the phone and TV apps.
