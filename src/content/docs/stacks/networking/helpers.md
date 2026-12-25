---
title: Helper containers
description: The two small helpers in the networking stack.
sidebar:
  order: 3
---

The networking stack has two helpers. Neither has a web page.

## repo-sync

### What it does

Copies this stack's config files (Caddy's site files and the certificate
helper's files) from the repository into place on the NAS, then exits. Caddy
and the certificate helper wait for it to finish, so they always start with the
current config.

### Reach it

Not reachable: internal only.

### Before you deploy

`HOMELAB_ROOT`: the folder on the NAS that holds the lab's data. The files go
under it.

### Check it works

In Portainer, `networking_repo-sync` shows as **exited** with code 0 after each
deploy, and Caddy is running.

## tailscale-cert-sync-worker

### What it does

Asks Tailscale for the NAS's HTTPS certificate once a day and keeps a copy in
the lab's shared certificate folder, so apps that serve HTTPS themselves (such
as Authentik) can use it. It updates the copy only when the certificate
changes.

### Reach it

Not reachable: internal only.

### Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | The folder on the NAS that holds the lab's data. The certificate copy goes under it. |
| `TAILSCALE_MACHINE_NAME` | The NAS's name on your tailnet (`<your-nas>`). |
| `TAILSCALE_DOMAIN` | Your tailnet's domain, `<your-tailnet>.ts.net`. |

It needs the NAS to be registered on your tailnet first.

### Check it works

- In Portainer, the container is running.
- Its log says the certificates were synchronized or are already up to date.
