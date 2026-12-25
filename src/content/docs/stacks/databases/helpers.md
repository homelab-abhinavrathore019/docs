---
title: Helper containers
description: The container in the databases stack that prepares files and then stops.
sidebar:
  order: 9
---

## repo-sync

### What it does

Copies this stack's config files from its git repository into the stack's
folders under `HOMELAB_ROOT` on the NAS, sets their permissions, then stops.
pgAdmin waits for it to finish before starting.

### Reach it

Not reachable: it runs once on each deploy and exits.

### Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. |

### First-time setup

Nothing to do.

### Check it works

In Portainer, the `databases_repo-sync` container shows as **exited** with code `0` after a
deploy. That is its normal state. Any other exit code means pgAdmin will not start;
its log says which step failed.
