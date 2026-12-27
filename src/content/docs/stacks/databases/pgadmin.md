---
title: pgadmin
description: Web tool for browsing and managing the shared PostgreSQL.
sidebar:
  order: 3
---

## What it does

pgAdmin is a web tool for PostgreSQL: browse databases and tables, run queries,
and manage users. You can sign in with Authentik or with its own admin account.

## Reach it

- Tailnet: `https://<your-nas>.<your-tailnet>.ts.net/pgadmin` (on the main
  domain, through Caddy).
- LAN: `http://<your-nas>:<PGADMIN_HOST_PORT>`.

## Before you deploy

| Variable | Meaning |
|---|---|
| `HOMELAB_ROOT` | Folder on the NAS where the lab keeps each stack's config and data. |
| `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN` | Your NAS's tailnet name in two parts, `<your-nas>` and `<your-tailnet>.ts.net`; shared values networking holds. pgAdmin uses the full name to find Authentik. |
| `HOST_IP` | Your NAS's LAN address, so pgAdmin can reach Authentik through Caddy on the NAS. |
| `PGADMIN_HOST_PORT` | Host port for the web UI. Required, for example `25080`; a shared value, used by `networking` too. |
| `PGADMIN_DEFAULT_EMAIL` | Email address for pgAdmin's own admin account. |
| `PGADMIN_DEFAULT_PASSWORD` | Password for that admin account. Press **Generate** in its **⋯** menu, or type one; the console never makes it on its own. |
| `PGADMIN_OAUTH2_CLIENT_ID` | Client ID of the pgAdmin application in Authentik. |
| `PGADMIN_OAUTH2_CLIENT_SECRET` | Client secret of that application. |
| `SSL_CERT`, `SSL_KEY` | Paths inside the container to a certificate and key, if you have them. Caddy handles HTTPS, so these usually point at the default `/certs/cert.pem` and `/certs/key.pem`. |

pgAdmin's password takes effect only when its data folder is first created. A
newly generated value does not change the password of an existing pgAdmin.

## First-time setup

1. In Authentik, create an OAuth2/OpenID provider and an application for
   pgAdmin with the slug `pgadmin`. Put its client ID and secret in the values
   above, then apply.
2. Open pgAdmin and sign in, either with **Authentik** or with
   `PGADMIN_DEFAULT_EMAIL` and `PGADMIN_DEFAULT_PASSWORD`. A first Authentik
   sign-in creates your pgAdmin user.
3. Add a server: host `postgres`, port `POSTGRES_CONTAINER_PORT`, with the PostgreSQL admin account
   from [postgres](/docs/stacks/databases/postgres/).

## Check it works

- The address above shows pgAdmin's sign-in page with an Authentik button.
- After adding the server, you can expand it and see its databases.

## Good to know

- The email and password are only used the first time pgAdmin starts. Change
  them later in pgAdmin itself.
- Until `auth` is deployed, sign in with the email and password.
