---
title: immich-machine-learning
description: Face recognition, object detection and smart search for Immich.
sidebar:
  order: 2
---

## What it does

Immich's machine learning helper. It looks at your photos to recognise faces,
detect objects and scenes, and power smart search ("beach at sunset"). It works
in the background for the Immich server.

## Reach it

Not reachable: internal only.

## Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. Its model cache is stored under it. |
| `IMMICH_VERSION` | Immich image version. Set once for both Immich containers. |

## First-time setup

Nothing to do. It starts once the Immich server is healthy.

## Check it works

- In Portainer, the container shows as **healthy**.
- In Immich, people appear under **Explore** and smart search returns results
  after the first background jobs finish.

## Good to know

- The first run downloads its models, which takes a while and a few gigabytes of
  disk.
- It uses a lot of CPU and memory while it works through a large library.
