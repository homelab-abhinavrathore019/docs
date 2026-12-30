---
title: automation
description: OpenClaw and its AI agents, a shared Chromium browser, and alerts before the agents lose their AI sign-in.
sidebar:
  label: 'Overview'
  order: 0
---

## What this stack is for

The automation stack runs OpenClaw, a gateway for AI agents that you talk to in
Telegram or Discord. Each agent does one job for you: checking on your downloads, summarising your
email, generating images and video, or writing code. A shared Chromium browser lets the
coding agent use the web. Inside OpenClaw, `ai-auth` tells you on Telegram or Discord when a
Claude or ChatGPT sign-in needs you.

## Containers

| Container | What it does | Reachable at |
|---|---|---|
| [openclaw](/docs/stacks/automation/openclaw/) | The AI agent gateway, its web interface, the Telegram and Discord bots and `ai-auth`, which checks the [AI sign-ins](/docs/stacks/automation/openclaw/#ai-sign-ins) | `https://<your-nas>.<your-tailnet>.ts.net:<OPENCLAW_HTTPS_PORT>` |
| [chromium](/docs/stacks/automation/chromium/) | A full Chromium browser you can watch and use from your own browser | `https://<your-nas>.<your-tailnet>.ts.net:<CHROMIUM_HTTPS_PORT>` |
| [Helper containers](/docs/stacks/automation/helpers/) | `repo-sync` (runs once at deploy) and `chromium-cdp-proxy` (lets the coding agent drive the browser) | Not reachable: internal only |

## Versions

The image versions are changed **in the console**, under *Host & Ports*:
`CHROMIUM_VERSION`, and for OpenClaw's own image `OPENCLAW_NODE_VERSION` (its
Node base) and `OPENCLAW_VERSION` (the openclaw package). Set the value on this
stack's page and apply. Compose has no fallback, so a stack missing one refuses
to deploy and names it. Before changing OpenClaw's, read
[OpenClaw's image versions](/docs/stacks/automation/openclaw/#image-versions).

## Depends on and deploy order

- **console**: OpenClaw joins the automation link (`automation-net`, named by
  `AUTOMATION_NETWORK`), an internal network only the console and OpenClaw
  join; the console uses it for **Settings → AI sign-ins**, and the `coder`
  agent asks the console for Git credentials over it. The console makes it
  once `AUTOMATION_NETWORK` is saved on its page, so deploy automation after
  the console.
- **networking** and **auth**: the web pages are reached through Caddy, behind an
  Authentik sign-in.
- **downloaders**: OpenClaw joins the lab's shared network (homelab-net) so the
  arr agent can read Sonarr, Radarr and the rest. Deploy downloaders first.

It is step 11, the last, of [the setup order](/docs/setup/order/).

Before the first deploy you need a few things from outside the lab: a Telegram or Discord bot (kept
in the console's [Alerts](/docs/console/alerts/), not on this stack), a
Claude subscription token if Claude is enabled, and, for the agents you want, a Google OAuth client. Each is listed on the container's page. The `coder` agent's GitHub
tokens are [Git credential sets](/docs/console/credentials/#repos-the-coder-agent-works-in)
in the console's Settings, not values of this stack. The downloaders apps' API keys
(Seerr's included) and qBittorrent's login are not on that list: they are shared values
the downloaders stack uses too. The gateway token is generated: **Generate** in its
**⋯** menu makes it.

## Deployed by the console

You create and update this stack from [the console](/docs/console/), which holds its
values and sends them to Portainer. Its page is like every other stack's, with no
cards of its own. The Claude and ChatGPT sign-ins are in **Settings → AI sign-ins**
(see [AI sign-ins](/docs/stacks/automation/openclaw/#ai-sign-ins)). The ChatGPT, Gmail
and Kling sign-ins are on the checklist that ends the **Deploy missing** run.
