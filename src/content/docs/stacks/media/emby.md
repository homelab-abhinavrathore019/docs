---
title: emby
description: Media server for your movies and TV shows, an alternative to Jellyfin.
sidebar:
  order: 2
---

## What it does

Emby does the same job as Jellyfin: it organises your movies and TV shows and
streams them to browsers and apps. It reads the same media folders, so you can
use whichever one your devices like best. Some features need a paid Emby
Premiere licence.

## Reach it

- Tailnet: `https://<your-nas>.<your-tailnet>.ts.net:<EMBY_HTTPS_PORT>`
  (that port is set in `networking`).
- LAN: `http://<your-nas>:<EMBY_HOST_PORT>`.

Emby has its own login; it is not behind Authentik.

## Before you deploy

Every value comes from the console. Container ports and hosts have defaults
(the image's port, the container's name); any other missing value stops the
deploy and names it. The lab's values are in the stack's
`.env.example`; generated ones are made by the console when it first creates
the stack.

| Variable | Required? | Meaning |
|---|---|---|
| `HOMELAB_ROOT` | required | Folder on the NAS where the lab keeps each stack's config and data. |
| `MEDIA_LIBRARIES` | required | Your media folders, each with a name. See [media libraries](/docs/stacks/media/#media-libraries). |
| `PUID`, `PGID` | required | User and group ID on the NAS that Emby runs as, for example `1000`. It needs to read and write your media folders. |
| `TZ` | required | Your time zone, for example `Etc/UTC` or `Europe/London`. |
| `EMBY_VERSION` | required | Emby image version to run (`4.10.1.0` today). Change it in the console. |
| `EMBY_HOST_PORT` | required | Host port for the web UI, for example `40096`. A shared value, used by `networking` too, so Caddy follows. |
| `EMBY_ADMIN_USER` | required | For example `admin`: the admin the provisioner creates on a fresh Emby and signs in as. On an Emby set up before, an existing admin. |
| `EMBY_ADMIN_PASSWORD` | generated | That admin's password. |

## First-time setup

Nothing to click through. On each deploy the
[media provisioner](/docs/stacks/media/helpers/#provisioner) completes Emby's
setup wizard if it has not run, with the admin from `EMBY_ADMIN_USER` and
`EMBY_ADMIN_PASSWORD`, then adds one library per `MEDIA_LIBRARIES` entry and
scans each new one. It adds only what is missing and leaves your own settings
alone.

What is left for you: sign in as the admin (reveal the password in the
console), then add users.

## Check it works

- The address above shows Emby's sign-in page.
- Your libraries are listed, and after the scan your movies and shows appear
  and play in the browser.
