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

## The lab's ports follow a formula

A container port (`*_CONTAINER_PORT`) defaults to its image's port; a saved
value wins. Every other port is a required value: the console holds each one,
and a missing one stops the deploy and names the key.
The lab's ports (in the [table below](#ports-in-use)) come from one scheme: each stack owns a two-digit prefix, and inside it every app's ports
are worked out from the app's usual port:

- **HTTP port** = the prefix, then the last three digits of the app's usual
  port (padded with zeros).
- **HTTPS port (Caddy)** = the first three digits of the HTTP port, then `43`.

Example: Prowlarr's usual port is 9696 and its stack's prefix is 15, so its
HTTP port is `PROWLARR_HOST_PORT` `15696`, and Caddy serves it on
`PROWLARR_HTTPS_PORT` `15643`.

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
`63000`, and the console (usual port 4321, prefix 09) is on
`CONSOLE_HOST_PORT` `9321`, with HTTPS on `CONSOLE_HTTPS_PORT` `9343`.

Homepages break the formula on purpose. The console runs one container per
homepage, each on the NAS port you give it when you add it: the **Port** box
in *Add a homepage* lists the ports the other homepages hold, with their
names, and takes any port you type (its `HOMEPAGE_HOST_PORT`, for example
`64100`). A port another homepage holds is refused in the form; one another
service holds fails the new homepage's deploy, and a red message names it. The
port is kept when the homepage is renamed, and changed in its Edit panel. Any
free port works; ports from the homepages' prefix only keep them together in
the port scheme. The lab's address (set in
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

Each stack's page lists the addresses of its apps at the lab's values.

## Ports in use

The one table of the lab's ports. Each is a key, shown with the lab's value
(the console holds it; only container ports have a compose default, the
image's port); a
new service's ports are added here when the service is added. "On the NAS
only" means bound to `127.0.0.1`: reached through Caddy, never directly.

| Stack | Service | Host port | HTTPS (Caddy) |
|---|---|---|---|
| console | console | `CONSOLE_HOST_PORT` `9321` | `CONSOLE_HTTPS_PORT` `9343` (exception, below) |
| downloaders | Bazarr | `BAZARR_HOST_PORT` `10767` (NAS only) | `BAZARR_HTTPS_PORT` `10743` |
| downloaders | Byparr (FlareSolverr) | none: reached by name on the stack's network | none |
| downloaders | Seerr | `SEERR_HOST_PORT` `13055` | `SEERR_HTTPS_PORT` `13043` |
| downloaders | Prowlarr | `PROWLARR_HOST_PORT` `15696` (NAS only) | `PROWLARR_HTTPS_PORT` `15643` |
| downloaders | qBittorrent | `QBITTORRENT_HOST_PORT` `16080` (NAS only); peers on `QBITTORRENT_TORRENTING_HOST_PORT` `16881`, TCP and UDP | `QBITTORRENT_HTTPS_PORT` `16043` |
| downloaders | Qui | `QUI_HOST_PORT` `17476` | `QUI_HTTPS_PORT` `17443` |
| downloaders | Radarr | `RADARR_HOST_PORT` `18878` (NAS only) | `RADARR_HTTPS_PORT` `18843` |
| downloaders | Sonarr | `SONARR_HOST_PORT` `19989` (NAS only) | `SONARR_HTTPS_PORT` `19943` |
| networking | the UGREEN NAS's own web page | `UGREEN_NAS_HOST_PORT` `9443` (the NAS system's) | `UGREEN_NAS_HTTPS_PORT` `19443` |
| monitoring | Grafana | `GRAFANA_HOST_PORT` `20000` | `GRAFANA_HTTPS_PORT` `20043` |
| monitoring | Prometheus | `PROMETHEUS_HOST_PORT` `21090` (NAS only) | `PROMETHEUS_HTTPS_PORT` `21043` |
| databases | pgAdmin | `PGADMIN_HOST_PORT` `25080` | `/pgadmin` on the lab's main address |
| databases | Redis | `REDIS_HOST_PORT` `26379` (NAS only) | none |
| databases | RedisInsight | `REDISINSIGHT_HOST_PORT` `27540` (NAS only) | `REDISINSIGHT_HTTPS_PORT` `27543` |
| media-sync | Immich | `IMMICH_HOST_PORT` `33283` | `IMMICH_HTTPS_PORT` `33243` |
| media-sync | oCIS | `OCIS_HOST_PORT` `34200` | `OCIS_HTTPS_PORT` `34243` |
| media | Emby | `EMBY_HOST_PORT` `40096` | `EMBY_HTTPS_PORT` `40043` |
| media | Jellyfin | `JELLYFIN_HOST_PORT` `41096` | `JELLYFIN_HTTPS_PORT` `41043` |
| networking | Pi-hole | `PIHOLE_HOST_PORT` `47080` (NAS only); DNS on the NAS's LAN address | `PIHOLE_HTTPS_PORT` `47043` |
| networking | Caddy's metrics, for Prometheus (LAN address only) | `CADDY_METRICS_HOST_PORT` `47019` | none |
| networking | Tailscale's health check (host network) | `TAILSCALE_HEALTH_HOST_PORT` `47002` | none |
| auth | Authentik | `AUTHENTIK_HOST_PORT` `53000` | the lab's main address |
| automation | Chromium | `CHROMIUM_HOST_PORT` `58000` (NAS only) | `CHROMIUM_HTTPS_PORT` `58043` |
| automation | OpenClaw | `OPENCLAW_HOST_PORT` `59789` | `OPENCLAW_HTTPS_PORT` `59743` |
| Portainer (by hand) | Portainer | `PORTAINER_HOST_PORT` `63000` | `PORTAINER_HTTPS_PORT` `63043` |
| homepages | one per homepage | each its own `HOMEPAGE_HOST_PORT`, typed in Add homepage (NAS only, or every interface under an `http://` IP lab address), kept across renames | all through `HOMEPAGE_HTTPS_PORT` `64043` |

Caddy itself holds the usual web ports. cAdvisor, node-exporter, the SMART
reader (smartctl-exporter, on `SMARTCTL_EXPORTER_CONTAINER_PORT`), Loki and
Alloy publish no host port and have no Caddy site: Prometheus and Grafana
reach them on the monitoring stack's own network.

### Growing the scheme

- **The highest usable prefix is 65.** A higher one gives an HTTP port past
  the largest port number there is, which Caddy refuses.
- **No prefix below 10.** The HTTPS formula needs a five-digit HTTP port; a
  one-digit prefix gives an HTTPS port past the largest port number.
- **Two stated exceptions.** The console, at 09, takes the formula's two-digit
  form for HTTPS. Homepages, at 64 (taken from Portainer's reserved 63–65),
  share one HTTPS address and each gets its own host port, as above.
- **A new stack takes the unused tail of a neighbour's range**, the way
  monitoring took 20–24 from downloaders. Free today: prefixes 12 and 14
  (downloaders), 22–24 (monitoring: 22 kept for Alertmanager, 23 for Uptime
  Kuma), and the unused tails of the other ranges.

## Changing a port

Change a port only when the lab's value is already taken on your machine. You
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
  between the two (Sonarr's is used by `automation` too). Leave it at the
  lab's value. Some apps set this port themselves, in their own settings (the arr
  apps, Jellyfin, Emby): change it there first, then in the console to match.
  The field's ⓘ says where the app keeps it. A linked one is changed on its
  shared value on the **Variables** page, as its lock says; one used by its
  own stack only (Emby's) is changed on the stack's page.

Each port value carries a tag naming its door: **HTTPS port**, **Host port** or
**Container port**. Hover, focus or tap the tag for who reaches the app there.

Addresses that hold an HTTPS port (Qui's sign-in address, oCIS's address,
the sign-in issuers) are not values: each stack's compose file builds them
from the tailnet name and the app's `*_HTTPS_PORT`, so they follow a port
change on the next deploy. The redirect addresses inside Authentik's
applications do not: if you change Jellyfin's HTTPS port, update the redirect
address of the Jellyfin application in Authentik too.
