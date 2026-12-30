---
title: server
description: Authentik's web interface, API and sign-in pages.
sidebar:
  order: 1
---

## What it does

The Authentik server shows the sign-in pages and the admin interface, answers
apps that use OpenID Connect, and answers Caddy when it checks whether you may
open a protected app. It stores its data in the Postgres database from the
`databases` stack.

## Reach it

- Tailnet: `https://<your-nas>.<your-tailnet>.ts.net` (the main address, no port)
- LAN: `http://<your-nas>:<AUTHENTIK_HOST_PORT>`

## Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | The folder on the NAS that holds the lab's data. Authentik's media and templates live under it. |
| `AUTHENTIK_HOST_PORT` | The port Authentik is published on. Required, for example `53000`; a shared value, used by `networking` too. |
| `AUTHENTIK_SECRET_KEY` | A long random secret Authentik uses to sign sessions. Generate it once and never change it. |
| `POSTGRES_HOST` | The Postgres server's name on the lab's shared network (homelab-net) (`postgres`). |
| `AUTHENTIK_DB_NAME` | The name of Authentik's database. |
| `AUTHENTIK_DB_USER` | The database user Authentik signs in as. |
| `AUTHENTIK_DB_PASSWORD` | That user's password. Generate it. |
| `AUTHENTIK_BOOTSTRAP_EMAIL` | The email address for Authentik's first admin user. |
| `AUTHENTIK_BOOTSTRAP_PASSWORD` | The password for that admin user. |
| `AUTHENTIK_BOOTSTRAP_TOKEN` | An API token Authentik creates for the admin on its very first start, so other tools can use its API with no clicking. Press **Generate** in its **⋯** menu, or type one, before the first deploy; the console never makes it on its own. |

The three bootstrap values are used **only on the first start of an empty
Authentik**. Changing them later does nothing, so set them before the first
deploy.

## First-time setup

1. Open Authentik and sign in as `akadmin` with `AUTHENTIK_BOOTSTRAP_PASSWORD`.
2. Turn on multi-factor sign-in for your admin user.
3. Add your users and groups as needed.

## Check it works

- The sign-in page opens at the LAN address, and at the main tailnet address
  once `networking` is up.
- You can sign in as `akadmin` and open the admin interface.

## Good to know

- If you created the stack without `AUTHENTIK_BOOTSTRAP_TOKEN`, create an API
  token by hand in the admin interface (*Directory* → *Tokens*, intent *API*)
  and save it into `AUTHENTIK_BOOTSTRAP_TOKEN` on the stack's page: the
  [provisioner](/docs/stacks/auth/helpers/#provisioner) calls Authentik with
  it on every deploy.
