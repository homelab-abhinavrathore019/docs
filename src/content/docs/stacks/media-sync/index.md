---
title: media-sync
description: Immich for photo and video backup, and ownCloud Infinite Scale for file sync.
sidebar:
  label: 'Overview'
  order: 0
---

## What this stack is for

Your own photo backup and file sync, in place of a cloud service:

- **Immich** backs up photos and videos from your phone, and lets you browse,
  search and share them. It can recognise faces and objects.
- **ownCloud Infinite Scale (oCIS)** syncs files between your computers, phone
  and the NAS, like a shared drive. You sign in with Authentik.

## Containers

| Container | What it does | Reachable at |
|---|---|---|
| [immich-server](/docs/stacks/media-sync/immich-server/) | Immich's web app and phone backup server | `https://<your-nas>.<your-tailnet>.ts.net:<IMMICH_HTTPS_PORT>` |
| [immich-machine-learning](/docs/stacks/media-sync/immich-machine-learning/) | Face, object and smart search for Immich | Not reachable: internal only |
| [ocis](/docs/stacks/media-sync/ocis/) | File sync and share | `https://<your-nas>.<your-tailnet>.ts.net:<OCIS_HTTPS_PORT>` |
| [repo-sync](/docs/stacks/media-sync/helpers/) | Prepares folders on the NAS, then stops | Not reachable: runs once |
| [db-init](/docs/stacks/media-sync/helpers/) | Creates Immich's database, then stops | Not reachable: runs once |

## Versions

The image tags are `IMMICH_VERSION` (both Immich containers),
`POSTGRES_VERSION` (the lab's one Postgres major, shared with databases and auth,
for the database setup job) and `OCIS_VERSION`, changed **in the console**: set
the value on this stack's page and apply. Upgrade Immich and its Postgres only
on purpose. Compose has no fallback, so a stack missing one refuses to deploy
and names it.

## Depends on and deploy order

- **`databases`**: Immich keeps its data in the shared PostgreSQL and uses the
  shared Redis.
- **`auth`**: oCIS signs users in through Authentik.
- **`networking`**: both apps are reached through Caddy.
- Immich and oCIS join the lab's shared network (`homelab-net`): Immich reaches
  Postgres and Redis there, and homepages reach both. Immich's machine learning
  stays on the stack's own network. The console makes sure of `homelab-net`
  before it creates or updates the stack: nothing to deploy first.

It is step 10 of [the setup order](/docs/setup/order/), after those three.

## Deployed by the console

Create and deploy this stack from [the console](/docs/console/). Fill in the
values listed on each container's page first: the console sends them with the
stack when it creates it.
