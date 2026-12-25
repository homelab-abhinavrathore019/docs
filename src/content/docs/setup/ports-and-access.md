---
title: Ports and access
description: How every app gets its port, and how you reach it over Tailscale through Caddy.
sidebar:
  order: 4
---

## Nothing is public

- No app has a port open to the internet. The NAS dials out to Tailscale, and
  you reach it over your tailnet.
- Every web app is served by **Caddy**, with HTTPS, at
  `https://<your-nas>.<your-tailnet>.ts.net:<https-port>`.
- Apps with their own single sign-on support log in through Authentik. Apps
  without a login of their own are guarded by a sign-in check before Caddy
  lets you through.
- The console protects itself with its own sign-in, because it is what creates
  Authentik in the first place.

Before `networking` is up, the console and Portainer are reached directly on
their own ports, over your home network only. The tailnet works once
networking's Tailscale is registered
([deploy order, step 6](/docs/setup/order/#6-networking)). Nothing is reachable from the
internet at any point.

## The default ports follow a formula

Every port in the lab is a value with a default, so you set none of them to get
started. The defaults come from one scheme: each stack owns a two-digit prefix,
and inside it every app's ports are worked out from the app's usual port:

- **HTTP port** = the prefix, then the last three digits of the app's usual
  port (padded with zeros).
- **HTTPS port (Caddy)** = the first three digits of the HTTP port, then `43`.

Example: Prowlarr's usual port is 9696 and its stack's prefix is 15, so its
HTTP port, `PROWLARR_HOST_PORT`, defaults to `15696`, and Caddy serves it on
`PROWLARR_HTTPS_PORT`, which defaults to `15643`.

| Prefix range | Stack |
|---|---|
| 09 | console |
| 10–19 | downloaders |
| 20–24 | monitoring |
| 25–32 | databases |
| 33–39 | media-sync |
| 40–46 | media |
| 47–52 | networking |
| 53–57 | auth |
| 58–62 | automation |
| 63, 65 | Portainer (installed by hand) |
| 64 | homepages (served at `HOMEPAGE_HTTPS_PORT`) |

So Portainer (usual port 9000, prefix 63) is on `PORTAINER_HOST_PORT`
(default `63000`), and the console (usual port 4321, prefix 09) is on
`CONSOLE_HOST_PORT` (default `9321`), with HTTPS on `CONSOLE_HTTPS_PORT`
(default `9343`).

Homepages break the formula on purpose. The console runs one container per
homepage, and each gets the lowest free port from the console stack's
`HOMEPAGE_FIRST_HOST_PORT` up (`64100` unless you change it), kept when the
homepage is renamed. Any free port works; starting at `64100` only keeps the
homepages together in the port scheme. The lab's address (set in
[*Settings → General*](/docs/console/#general-settings)) is one of two kinds,
and it decides how you reach them:

- **The tailnet name, over https** (`https://nas.example.ts.net`). Homepage
  ports listen on the NAS only (`127.0.0.1`). You open the one homepage
  address, on `HOMEPAGE_HTTPS_PORT`: Caddy signs you in and sends you to the homepage your
  group picks. Every app opens on its HTTPS port through Caddy.
- **The NAS's IP, over http** (`http://192.168.1.20`). Homepage ports listen
  on every NAS interface, and each homepage is opened at that IP and its own
  port, with no sign-in; `HOMEPAGE_HTTPS_PORT` on the tailnet keeps working. Every app opens
  on its own NAS port. An app published on the NAS only (`127.0.0.1`, like the
  Downloaders apps) has no link there: open it through Caddy on the tailnet.

A group that picks no homepage is sent to your persona page in the console instead.

Each stack's page lists the addresses of its apps at these defaults.

## Changing a port

Change a port only when the default is already taken on your machine. You
change it once, in the console, and Caddy follows:

- **An app's own port** (for example `JELLYFIN_HOST_PORT`) is a shared value used
  by the app's stack and by `networking`, whose Caddy site reads the same
  value. Change it on the **Variables** page, Kind *Shared*: before anything is sent, the
  console shows that both stacks will be redeployed. See
  [shared values](/docs/console/stacks-and-values/#shared-values).
- **An HTTPS port** (for example `JELLYFIN_HTTPS_PORT`) is read only by Caddy,
  so it belongs to `networking`. Set it there.
- **A container port** (for example `SONARR_CONTAINER_PORT`) is the port the
  app listens on inside its container, which other containers on a shared
  network reach it at. When another stack calls the app, it is a shared value
  between the two (Sonarr's is used by `automation` too). Leave it at its
  default. Some apps set this port themselves, in their own settings (the arr
  apps, Jellyfin, Emby): change it there first, then in the console to match.
  The field's ⓘ says where the app keeps it. A linked one is changed on its
  shared value on the **Variables** page, as its lock says; one used by its
  own stack only (Emby's) is changed on the stack's page.

Each port value carries a tag naming its door: **HTTPS port**, **Host port** or
**Container port**. Hover, focus or tap the tag for who reaches the app there.

Two values hold a port inside an address and must follow an HTTPS port change
by hand: Qui's sign-in address (`QUI_OIDC_REDIRECT_URL` in `downloaders`) and
oCIS's address (`OCIS_URL` in `media-sync`). If you change Jellyfin's HTTPS
port, update the redirect address of the Jellyfin application in Authentik too.
