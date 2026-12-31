---
title: postgres
description: The shared PostgreSQL server for the lab.
sidebar:
  order: 1
---

## What it does

The one PostgreSQL server the lab shares. Authentik and Immich each keep their
own database on it. It is built with the vector search extension Immich needs,
so Immich can use it without a separate database server.

## Reach it

Not reachable: internal only. Containers on the lab's shared network (`homelab-net`) reach it
at `postgres`, port `POSTGRES_CONTAINER_PORT`. To look inside, use
[pgAdmin](/docs/stacks/databases/pgadmin/).

## Before you deploy

| Variable | Required? | Meaning |
|---|---|---|
| `HOMELAB_ROOT` | required | Folder on the NAS where the lab keeps each stack's config and data. The database files live under it. |
| `POSTGRES_USER` | required | Name of the admin (superuser) account, for example `pgadmin`. |
| `POSTGRES_PASSWORD` | generated | Password for that admin account. Press **Generate** in its **⋯** menu, or type one; the console never makes it on its own. |
| `POSTGRES_DB` | required | Name of the default database created on first start, for example `homelab`. |
| `POSTGRES_VERSION` | required | The Postgres major the lab runs, for example `17`: the base image (`<major>-bookworm`), the built image's tag, and the Postgres client auth and media-sync run. One shared value. Change it in the console, and only on purpose. |
| `VCHORD_VERSION` | required | The VectorChord build added to the Postgres image (`pg17-v0.4.0` today), built for the same major. VectorChord must stay below 0.6 for Immich. |
| `POSTGRES_HOST` | required | Postgres's container name, for example `postgres`. A shared value auth and media-sync connect to. |
| `POSTGRES_CONTAINER_PORT` | required | The port Postgres listens on inside its network, for example `POSTGRES_CONTAINER_PORT` `5432`. A shared value auth and media-sync connect on. To change it, follow [Change the Postgres port](/docs/console/stacks-and-values/#runbook-change-the-postgres-port). |

**Changing `VCHORD_VERSION` alone may not rebuild the image.** The built image is
named `homelab-postgres:<POSTGRES_VERSION>-custom-vectors` with `pull_policy: never`,
so a redeploy can start the image that is already there. After changing
either version, confirm the running version, for
example `SELECT version();` and `SELECT extversion FROM pg_extension WHERE extname = 'vchord';`
in pgAdmin.

Other stacks that create their own database here (`auth`, `media-sync`) need the
same `POSTGRES_USER` and `POSTGRES_PASSWORD`. Both are shared values every
such stack uses, so you never paste them.

Postgres reads both only when its data folder is first created. So once the
stack is deployed, the console locks `POSTGRES_USER`: a new value would not
reach Postgres. `POSTGRES_PASSWORD` can still be typed: the next deploy changes
it inside Postgres first, then redeploys (see
[the database password](/docs/console/stacks-and-values/#the-database-password)).

## First-time setup

Nothing to do. The server sets itself up on first start with the admin account
and default database above. Apps that use it create their own databases when they
are deployed.

## Check it works

- In Portainer, the `postgres` container is running and its log ends with
  "database system is ready to accept connections".
- In pgAdmin, a server with host `postgres`, port `POSTGRES_CONTAINER_PORT` and the admin account
  connects.

## Good to know

- To change the admin password later, use **Change password** in the
  **⋯** menu of `POSTGRES_PASSWORD` on the databases screen in the console. It
  changes the password inside Postgres,
  checks it, stores it, and updates `auth` and `media-sync` in turn, with a
  preview first. If one of them cannot be updated, it offers a retry or a
  rollback to the old password. **Reset password**, in the same menu, does the
  same when the current password is lost or the stored copy is wrong. See
  [the database password](/docs/console/stacks-and-values/#the-database-password).
- Back up its data folder along with the rest of the NAS: it holds every app
  database in the lab.
