---
title: flaresolverr
description: Gets Prowlarr past indexer sites that show a browser check first.
sidebar:
  order: 6
---

## What it does

Some indexer sites show a "checking your browser" page before they answer. FlareSolverr
passes that check on Prowlarr's behalf. This lab runs Byparr, a drop-in replacement that
answers on the same address, so its container is named `byparr`.

## Reach it

Not reachable: internal only. Other apps in the stack use it at
`http://flaresolverr:<FLARESOLVERR_CONTAINER_PORT>`. It has no web page of its own.

## Before you deploy

- `FLARESOLVERR_VERSION` (required): the image tag to run. Change it in the console.
- `TZ`: your time zone.

## First-time setup

Nothing in FlareSolverr itself. In Prowlarr, add it as an indexer proxy and tag the
indexers that need it (see [prowlarr](/docs/stacks/downloaders/prowlarr/)).

## Check it works

- In Prowlarr, **Settings → Indexers**, testing the FlareSolverr proxy passes.
- An indexer that needs it passes **Test** in Prowlarr.
