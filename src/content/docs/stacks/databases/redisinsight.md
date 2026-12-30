---
title: redisinsight
description: Web tool for browsing the shared Redis.
sidebar:
  order: 4
---

## What it does

RedisInsight is a web tool for Redis: browse keys, see memory use and run
commands. It has no login of its own, so it is reachable only through Caddy,
behind the console's sign-in: your persona's group must have RedisInsight in
its apps.

## Reach it

Tailnet: `https://<your-nas>.<your-tailnet>.ts.net:<REDISINSIGHT_HTTPS_PORT>`. Its own port is open
on the NAS itself only, not on your network.

## Before you deploy

| Variable | Meaning |
|---|---|
| `REDISINSIGHT_HOST_PORT` | Host port, open on the NAS itself only. Required, for example `27540`; a shared value, used by `networking` too. |

## First-time setup

Open it and add a database: host `redis`, port `REDIS_CONTAINER_PORT`, no password.

## Check it works

- The address above asks you to sign in with your console account, then shows
  RedisInsight.
- The `redis` database you added connects and lists its keys.

## Good to know

It is reachable only once `networking` (Caddy) is deployed and RedisInsight is
in the console's [apps](/docs/console/apps-and-homepages/) with its HTTPS port.
