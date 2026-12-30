---
title: console
description: Deploying and reaching the console web app.
sidebar:
  order: 1
---

## What it does

The console is the web app you run the lab from. It holds every stack's
settings in its own store, sends them to Portainer when it creates or updates a
stack, and takes encrypted backups of that store. What each screen does is in
[The console](/docs/console/).

## Reach it

- LAN (and tailnet, once the NAS is registered): `http://<your-nas>:<CONSOLE_HOST_PORT>`
- Tailnet, once `networking` is up: `https://<your-nas>.<your-tailnet>.ts.net:<CONSOLE_HTTPS_PORT>`

The direct address on `CONSOLE_HOST_PORT` keeps working after Caddy is up. It is your way
back in if the proxy or sign-in services are down.

## Before you deploy

Nothing. The console's compose names no lab network: it starts on its own
stack's default network. Once you save each lab network's name in **Settings →
Lab networks** (or on its own stack page), the console makes each missing one
through Portainer and joins its own container to each, under its
`CONSOLE_HOST` name. They are the shared network `homelab-net` (named by
`HOMELAB_NETWORK`), where the console reaches each homepage and each app by
name, and the automation link, `automation-net` (named by
`AUTOMATION_NETWORK`), an internal network only the console and `automation`'s
OpenClaw join. Only the shared one is required; the automation link is
optional, needed only with the automation stack. Deploy the other stacks after that. Portainer joins neither: the
console reaches it at its published port (below), and Caddy, on the host
network, reaches the console at `CONSOLE_HOST_PORT`.

Create the stack with its **two start-up values** (`HOMELAB_ROOT`,
`CONSOLE_HOST_PORT`), typed in. Each is required: without one, the deploy fails and names it.
`CONSOLE_CONTAINER_PORT` and `CONSOLE_HOST` have defaults (`4321`, `console`);
add them only to change them. Its other values
have no default: the console starts with them empty, shows them *Missing* on
its own stack page, and refuses its own redeploy until they are filled there;
**Connect to Portainer** saves `PORTAINER_HOST_PORT`. Change them later on the console
stack's own page in the console. Saving there only stores them; **Redeploy**
opens the rollout side panel on a plan, sends them on **Start**, then
redeploys the console and reloads once it answers:

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | The folder on the NAS that holds the lab's data, for example `/volume1/docker`. Under it, `homepage` holds one folder per homepage, named by the homepage's id; custom icons go in `homepage/icons` and uploaded backgrounds in `homepage/backgrounds`. |
| `CONSOLE_HOST_PORT` | The port the console is published on: `9321` in the lab's port scheme. |
| `CONSOLE_CONTAINER_PORT` | The port the console listens on inside its container. Defaults to `4321`. |
| `CONSOLE_HOST` | The console's container name. Defaults to `console`. Homepages check their *Console* and *Switch persona* tiles at it, over the lab's shared network, OpenClaw's `coder` agent asks it for Git credentials on the automation network, where it is the console's alias, and the console knows its own stack by it. The addresses the console takes changes at are a separate list, **Settings → Console addresses**. |

One more value says where Portainer is. It has no default; **Connect to
Portainer** saves it, and you change it only if your Portainer moves:

| Variable | Meaning |
|---|---|
| `PORTAINER_HOST_PORT` | The port Portainer publishes on the NAS, chosen when it was installed: `PORTAINER_HOST_PORT` `63000` in the lab. The same key networking holds. |

It makes the address **Connect to Portainer** starts filled with,
`http://host.docker.internal:<PORTAINER_HOST_PORT>`: the console's way into
Portainer, not your browser's. The console stack maps `host.docker.internal` to
the NAS (`extra_hosts: host.docker.internal:host-gateway`, which needs Docker
20.10 or newer on Linux), so Portainer joins no lab network.

The rest are required too, filled on the console stack's own page:

| Variable | Meaning |
|---|---|
| `HOMEPAGE_CONTAINER_PORT` | The port gethomepage listens on inside each homepage's container, for example `HOMEPAGE_CONTAINER_PORT` `3000`. |
| `PUID`, `PGID` | The user and group every homepage runs as, for example `1000`. |
| `HOMELAB_NETWORK` | Required. The lab's shared network's name, for example `homelab-net`; a shared value every stack holds. Saving it (here or in **Settings → Lab networks**) makes the network if it is missing and joins the console to it; no redeploy. |
| `AUTOMATION_NETWORK` | Optional: needed only with the automation stack. The automation link's name, for example `automation-net`; a shared value `automation` holds too. Saving it makes the network (internal) if it is missing and joins the console to it; no redeploy. Left blank, nothing is made or joined for it. |
| `DOCS_URL` | Where these docs are published; the console's Docs row and help links go there. |

Nothing else goes on this stack. The console keeps its proxy secret in its own
store and gives it to `networking` itself, and reads the address of OpenClaw's
`ai-auth` (the AI sign-ins check) from `automation`'s values. The addresses the console takes changes at
are a list in **Settings → Console addresses**, not a value of this stack.

## Create the stack

In Portainer, *Stacks* → *Add stack* → *Repository*:

1. **Source:** Portainer 2.45 needs a GitOps source. Choose *Create new
   source*, with `https://github.com/<your-org>/console` and, under
   *Authentication*, your GitHub username and a fine-grained token
   (*Contents* read-only on the lab's repositories), then pick it. See
   [add a GitOps source](/docs/setup/portainer/#add-a-gitops-source).
2. **Repository reference:** `refs/heads/<deploy-branch>`.
3. **Compose path:** `docker-compose.yml`.
4. **Environment variables:** add the two start-up values above.
5. Turn on automatic updates if you want pushes to redeploy it.
6. Deploy.

## First-time setup

Do these in order, over the LAN at `http://<your-nas>:<CONSOLE_HOST_PORT>`:

1. **Claim the console.** A new console opens in setup mode. Sign in with the
   default key `admin` / `admin`, choose your username and email, scan the
   authenticator code, and write down the recovery code shown once. You are now
   the super admin, and the default key stops working. Do this straight away:
   setup is open only for the first 30 minutes after the console starts
   (restart the stack in Portainer to open it again).
2. **Connect to Portainer.** The amber *Finish the required settings.*
   banner's **Open Settings** goes to Settings' **Portainer** row, which opens
   the side panel; add Git credentials there next, as both are required. Enter
   Portainer's admin username and password once (the console creates its own
   Portainer API key and keeps only that), or paste an access token
   ([Portainer's access-token docs](https://docs.portainer.io/api/access)).
   **Test** checks it first. See
   [connect Portainer](/docs/console/connect-portainer/).
3. **Register the NAS on your tailnet** from **Settings**, **Tailnet**, once the
   networking stack is up. See [tailscale](/docs/stacks/networking/tailscale/).
4. **Restore a backup or start fresh.** See [The console](/docs/console/) and
   the [setup order](/docs/setup/order/).

Sign-in at the HTTPS address works as soon as the console has created
`networking`: it writes its proxy secret into networking, and Caddy sends it.

## Check it works

- `http://<your-nas>:<CONSOLE_HOST_PORT>` shows the setup screen on a new console, or the
  sign-in screen once claimed.
- After connecting Portainer, the console lists your stacks without an error.
- Once `networking` is up, `https://<your-nas>.<your-tailnet>.ts.net:<CONSOLE_HTTPS_PORT>`
  opens the same sign-in screen with a valid certificate, and you can sign in
  there.

## Good to know

- Signing in is a username and a 6-digit code from your authenticator app;
  there is no password. Keep the recovery code somewhere safe.
- The console's store is the only copy of every value in the lab. Set up its
  encrypted backup and take the first backup as soon as the store has values in
  it.
- The console is protected by its own sign-in, not by Authentik, because it is
  what creates Authentik.
