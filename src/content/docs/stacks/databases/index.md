---
title: databases
description: The shared PostgreSQL and Redis that other stacks use, with web tools to look inside them.
sidebar:
  label: 'Overview'
  order: 0
---

## What this stack is for

One PostgreSQL and one Redis for the whole lab, so each app doesn't run its own.
Authentik (in `auth`) and Immich (in `media-sync`) keep their data here. Two web
tools, pgAdmin and RedisInsight, let you look inside the databases.

Other stacks reach these services by name on the lab's shared network,
`HOMELAB_NETWORK` (`homelab-net`), which every service here joins. The names
are shared values: `POSTGRES_HOST` (`postgres`) and `REDIS_HOST` (`redis`).
`auth` holds the Postgres keys; `media-sync` holds both services' keys. The
same keys link them, so the console keeps them in step. Homepages reach pgAdmin
and RedisInsight there too, at `PGADMIN_HOST` and `REDISINSIGHT_HOST`.

## Containers

| Container | What it does | Reachable at |
|---|---|---|
| [postgres](/docs/stacks/databases/postgres/) | The shared PostgreSQL database server | Not reachable: internal only |
| [redis](/docs/stacks/databases/redis/) | The shared Redis cache and job queue | Not reachable: internal only |
| [pgadmin](/docs/stacks/databases/pgadmin/) | Web tool for PostgreSQL | `https://<your-nas>.<your-tailnet>.ts.net/pgadmin` |
| [redisinsight](/docs/stacks/databases/redisinsight/) | Web tool for Redis | `https://<your-nas>.<your-tailnet>.ts.net:<REDISINSIGHT_HTTPS_PORT>` |
| [repo-sync](/docs/stacks/databases/helpers/) | Copies config files onto the NAS, then stops | Not reachable: runs once |

## Versions

The image tags are changed **in the console**: set the value on this stack's
page and apply. `POSTGRES_VERSION` (the Postgres major, one shared value with
auth and media-sync) and `VCHORD_VERSION` are what Postgres is built from
(VectorChord must stay below 0.6 for Immich); `PGADMIN_VERSION`,
`REDIS_VERSION` and `REDISINSIGHT_VERSION` are the others. Upgrade Postgres
only on purpose. Compose has no fallback, so a stack missing one refuses to
deploy and names it.

The Postgres image is named `homelab-postgres:<POSTGRES_VERSION>-custom-vectors`
with `pull_policy: never`, so changing `VCHORD_VERSION` alone may not rebuild
it: a redeploy can start the image already there. After changing either,
confirm the running version (see
[postgres](/docs/stacks/databases/postgres/)).

## Depends on and deploy order

- Needs nothing from other stacks to start.
- `auth` and `media-sync` need it, so deploy it at step 4 of
  [the setup order](/docs/setup/order/), right after the console is set up (and,
  on a rebuild, after you restore the backup).
- pgAdmin's Authentik sign-in only works once `auth` is up, and RedisInsight's
  Caddy address (behind the console's sign-in) once `networking` is up. Until then the databases themselves still work.

## Deployed by the console

Create and deploy this stack from [the console](/docs/console/). Fill in the
values listed on each container's page first: the console sends them with the
stack when it creates it.
