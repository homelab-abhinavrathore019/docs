---
title: pihole
description: Network-wide DNS ad blocking.
sidebar:
  order: 2
---

## What it does

Pi-hole is a DNS server that blocks ads and trackers. Any device that uses the
NAS as its DNS server gets the blocking. It answers DNS on port 53 of the NAS's
home-network address.

## Reach it

- Tailnet: `https://<your-nas>.<your-tailnet>.ts.net:<PIHOLE_HTTPS_PORT>`, behind the
  console's sign-in. This is the only way in to the admin page.
- Its web port `PIHOLE_HOST_PORT` is published on the NAS's loopback (`127.0.0.1`) only,
  for Caddy: `http://<your-nas>:<PIHOLE_HOST_PORT>/admin` does not answer from the LAN.
- DNS: port `53` on the NAS's home-network address
- Homepages: its widget reads `http://pihole:<PIHOLE_CONTAINER_PORT>` over the lab's shared network
  (`homelab-net`), which Pi-hole joins beside its own network. The console makes
  sure of that network before it creates or updates the stack.

## Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | The folder on the NAS that holds the lab's data. Pi-hole's settings live under it. |
| `TZ` | Your time zone, for example `Europe/London`. |
| `HOST_IP` | The NAS's address on your home network. Pi-hole answers DNS only there. A shared value other stacks use too. |
| `PIHOLE_HOST` | Pi-hole's container name, for example `pihole`. Required. The console's homepage widget reaches Pi-hole by it. |
| `PIHOLE_PASSWORD` | The password for Pi-hole's admin page. Required · may be saved blank: blank, Pi-hole asks for none, since the console's sign-in guards its site. |
| `PIHOLE_HOST_PORT` | The port the admin page is published on, on `127.0.0.1` for Caddy. Required, for example `47080`. |

## First-time setup

1. Open the admin page at its tailnet address, signed in to the console as an
   admin (and with `PIHOLE_PASSWORD`, if you set one).
2. To use it for your whole home network, set the NAS's home-network address as
   the DNS server in your router. Or set it per device.

## Check it works

- The admin page opens and you can sign in.
- From a device on your network, `nslookup example.com <NAS LAN address>`
  returns an answer.
- After pointing a device at it, its queries show up on the admin page.
