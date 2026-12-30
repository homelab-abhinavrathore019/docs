---
title: Helper containers
description: The three small helpers that prepare the auth stack.
sidebar:
  order: 3
---

The auth stack has three helpers. Two run before Authentik starts, and the
provisioner after it; each then exits. None has a web page.

## repo-sync

### What it does

Copies this stack's files from the repository into place on the NAS and
creates the folders Authentik needs, owned by the right user, so Authentik can
write to them on its first start. Then it exits.

### Reach it

Not reachable: internal only.

### Before you deploy

`HOMELAB_ROOT`: the folder on the NAS that holds the lab's data. The files go
in `authentik` under it.

### Check it works

In Portainer, `auth_repo-sync` shows as **exited** with code 0 after each
deploy.

## authentik-db-setup

### What it does

Connects to the Postgres server from the `databases` stack and creates
Authentik's database and user if they do not exist yet. Then it exits. The
Authentik server waits for it.

### Reach it

Not reachable: internal only.

### Before you deploy

| Variable | Meaning |
|---|---|
| `POSTGRES_USER` | The Postgres admin user. A create-only shared value, used by `databases` too. |
| `POSTGRES_PASSWORD` | That admin user's password. A shared value, used by `databases` too, so you never paste it. To change it later, type it on the databases screen (the next deploy changes it inside Postgres first) or use **Change password** in the field's **⋯** menu there; either updates this stack too (see [the database password](/docs/console/stacks-and-values/#the-database-password)). |
| `POSTGRES_HOST` | The Postgres server's name on the lab's shared network (homelab-net). Required, for example `postgres`. |
| `POSTGRES_CONTAINER_PORT` | The Postgres port on that network. Required, for example `5432`. |
| `AUTHENTIK_DB_NAME` | The database to create for Authentik. Required, for example `authentik`. |
| `AUTHENTIK_DB_ROLE` | The database role to create for Authentik. Required, for example `identity_svc`. |
| `AUTHENTIK_DB_USER` | The database user to create for Authentik. Required, for example `identity_admin`. |
| `AUTHENTIK_DB_PASSWORD` | That user's password. **Generate new** in its **⋯** menu makes one; the console never makes it on its own. |

It needs the `databases` stack running first.

### Check it works

- In Portainer, `authentik-db-setup` shows as **exited** with code 0.
- The Authentik server starts after it. If this helper fails, the server does
  not start; check this helper's log.

## provisioner

### What it does

Runs on every deploy, after the server starts. It waits for Authentik's API,
then makes what the lab's apps need, and exits. Today that is Grafana's
sign-in: an OpenID Connect provider named `Grafana` and an application
`grafana`, which send you back to
`https://<your-nas>.<your-tailnet>.ts.net:<GRAFANA_HTTPS_PORT>/login/generic_oauth`. Each object
is found by name and created, updated or left alone, so a second deploy, or an
Authentik that already holds data, is safe. It prints one `[step]` line per
step and a last `[result]` line, which the console's **Deploy missing** run
reads.

### Reach it

Not reachable: internal only. It stays on the stack's own network and reaches
Authentik's server there.

### Before you deploy

| Variable | Meaning |
|---|---|
| `AUTHENTIK_BOOTSTRAP_TOKEN` | The API token it calls Authentik with. Generated and saved before Authentik's first start, Authentik makes it then. On an Authentik first started without it, make a token once in Authentik's admin interface (*Directory* → *Tokens*, intent *API*) and save it here. |
| `GRAFANA_OIDC_CLIENT_ID`, `GRAFANA_OIDC_CLIENT_SECRET` | Grafana's client id and secret. Shared values with `monitoring`; **Generate** in each one's **⋯** menu makes them. Required. |
| `GRAFANA_HTTPS_PORT` | Grafana's HTTPS port, for the address Authentik sends you back to. Required. |
| `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN` | The NAS's tailnet name. Left blank (a lab without Tailscale), Grafana's steps are skipped and say why. |

### Check it works

- In Portainer, `auth_provisioner` shows as **exited** with code 0, and its
  log ends with a `[result]` line.
- A blank token fails it at once; a token Authentik still refuses after 3
  minutes fails it. Either way one line says so. Fix the token, then use the
  console's **Retry**.
