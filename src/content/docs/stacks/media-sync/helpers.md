---
title: Helper containers
description: The two containers in the media-sync stack that prepare things and then stop.
sidebar:
  order: 9
---

Both run once on each deploy and then exit. In Portainer they show as
**exited** with code `0`; that is their normal state. The apps wait for them.

## repo-sync

### What it does

Copies the stack's files from git into Immich's and oCIS's folders under
`HOMELAB_ROOT`, creates oCIS's data and config folders, and gives them to the
user oCIS runs as.

### Reach it

Not reachable: it runs once and exits.

### Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. |
| `PUID`, `PGID` | User and group ID on the NAS that will own oCIS's folders. Use the same ones as for oCIS. |

### First-time setup

Nothing to do.

### Check it works

It exits with code `0`. Any other code means the apps will not start; its log
says which step failed.

## db-init

### What it does

Creates Immich's own database and database user in the shared PostgreSQL, with
the extensions Immich needs. It runs on every deploy: it adds anything missing
and sets the user's password to match `IMMICH_DB_PASSWORD`, so **Generate new**
in that value's **⋯** menu in the console is enough to change it.

### Reach it

Not reachable: it runs once and exits.

### Before you deploy

| Variable | Meaning |
|---|---|
| `POSTGRES_USER` | The shared PostgreSQL's admin account. A create-only shared value, used by `databases` too. |
| `POSTGRES_PASSWORD` | That account's password. A shared value, used by `databases` too, so you never paste it. To change it later, type it on the databases screen (the next deploy changes it inside Postgres first) or use **Change password** in the field's **⋯** menu there; either updates this stack too (see [the database password](/docs/console/stacks-and-values/#the-database-password)). |
| `POSTGRES_HOST` | Name of the shared PostgreSQL. Required, for example `postgres`. |
| `POSTGRES_CONTAINER_PORT` | Its port. Required, for example `5432`. |
| `IMMICH_DB_NAME` | Name of Immich's database. Required, for example `immich`. |
| `IMMICH_DB_ROLE` | Name of the role that owns Immich's database. Required, for example `immich_svc`. |
| `IMMICH_DB_USERNAME` | The user Immich signs in to its database with. Required, for example `immich_admin`. |
| `IMMICH_DB_PASSWORD` | That user's password. **Generate new** in its **⋯** menu makes one; the console never makes it on its own. |

### First-time setup

Nothing to do. Deploy `databases` first so PostgreSQL is running.

### Check it works

It exits with code `0` and the Immich server starts. If it fails, its log
usually means the PostgreSQL admin password does not match the one Postgres
uses. Run **Reset password**, in the **⋯** menu of `POSTGRES_PASSWORD` on
the databases screen, to set one both agree on.
