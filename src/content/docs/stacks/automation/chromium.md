---
title: chromium
description: A full Chromium browser on your NAS, used from your own browser and by the coding agent.
sidebar:
  order: 2
---

## What it does

A complete Chromium browser running on the NAS. You open it in a tab of your own
browser and use it like a normal desktop browser. OpenClaw's `coder` agent can drive the
same browser, so you can watch what it does and step in, for example to sign in to a site
for it.

## Reach it

`https://<your-nas>.<your-tailnet>.ts.net:<CHROMIUM_HTTPS_PORT>`. It asks you to sign in with your
console account; your persona's group must have Chromium in its apps.
It is not reachable on the LAN: its port only listens for Caddy.

## Before you deploy

- `CHROMIUM_HOST_PORT`: the port Caddy forwards to. Required, for example `58000`; a shared value, used by `networking` too.
- `CHROMIUM_VERSION` (required): the image tag to run. Change it in the console.
- `CHROMIUM_ROOT`: a folder on the NAS for the browser's Desktop and Downloads, so
  files you save in it are easy to find.
- `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN`: your NAS's tailnet name in two
  parts, `<your-nas>` and `<your-tailnet>.ts.net`. Shared values, held by
  `networking` too.
- `HOST_IP`: your NAS's LAN address, so the browser can open your lab's own pages.
- `PUID`, `PGID`, `TZ`, `HOMELAB_ROOT`: as for the rest of the stack.

## First-time setup

Nothing is required. Sign in to any sites you want the `coder` agent to use; the browser
keeps its profile between restarts.

## Check it works

- The address shows a browser window inside your own browser.
- Files you download appear in the `Downloads` folder under `CHROMIUM_ROOT`.

## Good to know

- The `coder` agent reaches the browser through a small relay, `chromium-cdp-proxy`
  (see [Helper containers](/docs/stacks/automation/helpers/)).
