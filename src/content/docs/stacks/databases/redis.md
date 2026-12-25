---
title: redis
description: The shared Redis cache and job queue for the lab.
sidebar:
  order: 2
---

## What it does

The one Redis the lab shares, used as a fast cache and a job queue. Immich (in
`media-sync`) is the only app that uses it; Authentik stopped using Redis in
2025.10. It keeps its data on a Docker volume, so it
survives restarts.

## Reach it

Not reachable: internal only. Containers on the lab's shared network (`homelab-net`) reach it
at `redis`, port `REDIS_CONTAINER_PORT`. Its host port is open on the NAS itself only, not on
your network. To look inside, use
[RedisInsight](/docs/stacks/databases/redisinsight/).

## Before you deploy

| Variable | Meaning |
|---|---|
| `REDIS_HOST_PORT` | Host port, open on the NAS itself only. Required, for example `26379`. |
| `REDIS_HOST` | Redis's container name, `redis`. A shared value media-sync connects to. |
| `REDIS_CONTAINER_PORT` | The port Redis listens on inside its network, `6379`. A shared value media-sync connects on. |

## First-time setup

Nothing to do.

## Check it works

- In Portainer, the `redis` container is running and its log says
  "Ready to accept connections".
- In RedisInsight, the database at host `redis`, port `REDIS_CONTAINER_PORT` connects.
