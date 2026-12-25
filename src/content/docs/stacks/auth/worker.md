---
title: worker
description: Authentik's background tasks.
sidebar:
  order: 2
---

## What it does

The worker runs Authentik's background jobs, such as applying configuration,
sending emails and housekeeping. It uses the same database and settings as the
[server](/docs/stacks/auth/server/) and starts after it.

## Reach it

Not reachable: internal only.

## Before you deploy

It uses the same values as the server: `HOMELAB_ROOT`, `AUTHENTIK_SECRET_KEY`,
`POSTGRES_HOST`, `AUTHENTIK_DB_NAME`, `AUTHENTIK_DB_USER`,
`AUTHENTIK_DB_PASSWORD`, `AUTHENTIK_BOOTSTRAP_EMAIL`,
`AUTHENTIK_BOOTSTRAP_PASSWORD` and `AUTHENTIK_BOOTSTRAP_TOKEN`. Nothing extra
to set.

## First-time setup

None.

## Check it works

- In Portainer, `authentik_worker` is running and not restarting.
- Its log shows no repeated database or connection errors.
