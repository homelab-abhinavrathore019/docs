---
title: auth
description: Authentik, the lab's single sign-on.
sidebar:
  label: 'Overview'
  order: 0
---

## What this stack is for

`auth` runs [Authentik](https://goauthentik.io/), the lab's single sign-on.
Apps that support OpenID Connect send you to Authentik to sign in. Apps with no
login of their own are protected by Caddy, which asks Authentik before letting
a request through.

## Containers

| Container | What it does | Reachable at |
|---|---|---|
| [server](/docs/stacks/auth/server/) | Authentik's web pages, API and sign-in | `https://<your-nas>.<your-tailnet>.ts.net`, LAN `http://<your-nas>:<AUTHENTIK_HOST_PORT>` |
| [worker](/docs/stacks/auth/worker/) | Authentik's background tasks | Not reachable: internal only |
| [repo-sync](/docs/stacks/auth/helpers/) | Copies this stack's files into place, then exits | Not reachable: internal only |
| [authentik-db-setup](/docs/stacks/auth/helpers/) | Creates Authentik's database, then exits | Not reachable: internal only |
| [provisioner](/docs/stacks/auth/helpers/#provisioner) | Makes the Authentik objects the lab's apps need (Grafana's sign-in) through Authentik's API, then exits | Not reachable: internal only |

## Versions

The image tags are `AUTHENTIK_VERSION` (server and worker) and
`POSTGRES_VERSION` (the lab's one Postgres major, shared with databases and
media-sync, for the database setup job), changed **in the console**: set the
value on this stack's page and apply. Upgrade Authentik only on purpose, after reading its
release notes. Compose has no fallback, so a stack missing one refuses to
deploy and names it.

## Depends on

- `databases`: Postgres. Authentik has used no Redis since 2025.10.
- `networking` comes after it: Caddy serves Authentik over HTTPS and uses it to
  protect apps.

It is **step 5** of the [setup order](/docs/setup/order/), after `databases`
and before `networking`.

## How it is deployed

By the console. Fill in this stack's values in the console, then create the
stack there; the console sends the values to Portainer in the same step.

`AUTHENTIK_BOOTSTRAP_TOKEN` must be in the console **before** Authentik first
starts: press **Generate** in its **⋯** menu (or type one) and **Save** before
the first deploy; the console never makes it on its own. Authentik reads it only on its very first start (see
[server](/docs/stacks/auth/server/)), to make its API token; the
[provisioner](/docs/stacks/auth/helpers/#provisioner) uses that token on every
deploy.
