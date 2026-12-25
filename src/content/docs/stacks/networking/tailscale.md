---
title: tailscale
description: Joins the NAS to your tailnet, so the lab is reachable without public ports.
sidebar:
  order: 1
---

## What it does

Tailscale puts the NAS on your private tailnet. The container connects out and
keeps that connection open, so the lab is reachable from your own devices with
no inbound port opened on your router. It also gives the NAS its
`<your-nas>.<your-tailnet>.ts.net` name, which every HTTPS address in the lab
uses.

## Reach it

Not reachable: it has no web page. You register and check it from the console
(**Settings**, the **Tailnet** row).

## Before you deploy

Set these on the networking stack's page in the console:

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | The folder on the NAS that holds the lab's data. Tailscale keeps the node's identity in `tailscale/state` under it. |
| `TAILSCALE_MACHINE_NAME` | The name the NAS gets on your tailnet. This is `<your-nas>` in every address in these docs. Caddy's certificates use the same value (see [caddy](/docs/stacks/networking/caddy/)). |
| `TAILSCALE_VERSION` | The image tag, shared with the certificate helper. |
| `TAILSCALE_HEALTH_HOST_PORT` | Required. Where the node answers `/healthz` on the NAS, for example `47002`. |

No auth key is needed here.

## First-time setup

The container starts with the networking stack and waits for a login. Register
it from the console, over the LAN:

1. Open the console at `http://<your-nas>:<CONSOLE_HOST_PORT>`.
2. Go to **Settings**, open the **Tailnet** row, and choose
   **Register**.
3. Open the login link the panel shows and approve the machine in your
   Tailscale account. The link changes about once a minute, so approve it
   promptly; the panel always shows the current one.

For an unattended setup you can instead store a pre-authorised auth key in the
same panel. Auth keys expire, so the login link is the normal way.

## Check it works

- The console's **Tailnet** row in **Settings** says *Joined*.
- The NAS appears in your Tailscale admin console.
- From another device on your tailnet, `http://<your-nas>:<CONSOLE_HOST_PORT>` opens the
  console.

## Good to know

- You normally register once. The identity is kept under `HOMELAB_ROOT`, so
  restarts, redeploys and reboots stay on the tailnet.
- Redeploying networking drops the tailnet for a few seconds while Tailscale
  restarts. The console on the LAN (`http://<your-nas>:<CONSOLE_HOST_PORT>`) stays reachable.
- You are asked to log in again only if that identity is lost (new disk, state
  folder deleted), the machine is removed from your tailnet, or its node key
  expires. To avoid the last one, turn on **Disable key expiry** for the NAS in
  the Tailscale admin console.
