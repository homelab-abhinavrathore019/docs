---
title: Helper containers
description: The two small helpers that prepare the auth stack.
sidebar:
  order: 3
---

The auth stack has two helpers that run before Authentik starts, then exit.
Neither has a web page.

## repo-sync

### What it does

Copies this stack's files from the repository into place on the NAS and
creates the folders Authentik needs, owned by the right user, so Authentik can
write to them on its first start. Then it exits.

### Reach it

Not reachable: internal only.

### Before you deploy

`HOMELAB_ROOT`: the folder on the NAS that holds the lab's data. The files go
in `authentik` under it.

### Check it works

In Portainer, `auth_repo-sync` shows as **exited** with code 0 after each
deploy.

## authentik-db-setup

### What it does

Connects to the Postgres server from the `databases` stack and creates
Authentik's database and user if they do not exist yet. Then it exits. The
Authentik server waits for it.

### Reach it

Not reachable: internal only.

### Before you deploy

| Variable | Meaning |
|---|---|
| `POSTGRES_USER` | The Postgres admin user. A create-only shared value, used by `databases` too. |
| `POSTGRES_PASSWORD` | That admin user's password. A shared value, used by `databases` too, so you never paste it. To change it later, type it on the databases screen (the next deploy changes it inside Postgres first) or use **Change password** in the field's **⋯** menu there; either updates this stack too (see [the database password](/docs/console/stacks-and-values/#the-database-password)). |
| `POSTGRES_HOST` | The Postgres server's name on the lab's shared network (homelab-net). Required, for example `postgres`. |
| `POSTGRES_CONTAINER_PORT` | The Postgres port on that network. Required, for example `5432`. |
| `AUTHENTIK_DB_NAME` | The database to create for Authentik. Required, for example `authentik`. |
| `AUTHENTIK_DB_ROLE` | The database role to create for Authentik. Required, for example `identity_svc`. |
| `AUTHENTIK_DB_USER` | The database user to create for Authentik. Required, for example `identity_admin`. |
| `AUTHENTIK_DB_PASSWORD` | That user's password. **Generate new** in its **⋯** menu makes one; the console never makes it on its own. |

It needs the `databases` stack running first.

### Check it works

- In Portainer, `authentik-db-setup` shows as **exited** with code 0.
- The Authentik server starts after it. If this helper fails, the server does
  not start; check this helper's log.
