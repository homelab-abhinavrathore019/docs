---
title: networking
description: Tailscale to join your tailnet, Caddy for HTTPS on it, and Pi-hole for DNS.
sidebar:
  label: 'Overview'
  order: 0
---

## What this stack is for

`networking` is the front door. **Tailscale** puts the NAS on your private
tailnet, so the lab is reachable from your own devices without opening a port
to the internet. **Caddy** serves every app in the lab over
HTTPS at `https://<your-nas>.<your-tailnet>.ts.net:<port>`, using Tailscale
certificates, and checks sign-in for apps that have no login of their own.
**Pi-hole** blocks ads and trackers for any device that uses it as its DNS
server.

## Containers

| Container | What it does | Reachable at |
|---|---|---|
| [tailscale](/docs/stacks/networking/tailscale/) | Joins the NAS to your tailnet | No web page; managed from the console |
| [caddy](/docs/stacks/networking/caddy/) | HTTPS reverse proxy for every app | No page of its own; it serves every HTTPS address |
| [pihole](/docs/stacks/networking/pihole/) | DNS ad blocking, with an admin page | `https://<your-nas>.<your-tailnet>.ts.net:<PIHOLE_HTTPS_PORT>`, behind the console's sign-in. Its web port is on the NAS's loopback only, so not on the LAN |
| [repo-sync](/docs/stacks/networking/helpers/) | Copies Caddy's site files into place, then exits | Not reachable: internal only |
| [tailscale-cert-sync-worker](/docs/stacks/networking/helpers/) | Keeps a copy of the NAS's HTTPS certificate for other apps | Not reachable: internal only |

## Versions

The image tags are `TAILSCALE_VERSION`, `CADDY_VERSION` and `PIHOLE_VERSION`,
changed **in the console**: set the value on this stack's page and apply.
Compose has no fallback, so a stack missing one refuses to deploy and names it.

## Depends on

- `auth`: Authentik, whose sign-in page Caddy serves for the apps that sign in
  with it (OpenID Connect).
- `console`: the console, which Caddy asks before opening every app with no
  login of its own (and the homepage): your persona's group must have the app.

It is **step 6** of the [setup order](/docs/setup/order/), after `auth`.

## How it is deployed

By the console. Fill in this stack's values in the console, then create the
stack there; the console sends the values to Portainer in the same step.

`CONSOLE_PROXY_SECRET` needs nothing from you: the console writes its own
proxy secret into it on every create and redeploy, and Caddy sends it to the
[console](/docs/stacks/console/console/). If a running networking stack does
not hold it yet, its row in the Stacks list says **Missing console values**;
its **Redeploy** button opens the plan, and Start sends it.
