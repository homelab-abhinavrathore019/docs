---
title: When the console is down
description: Get a locked lab back on the NAS, through Docker and Portainer, when the console does not answer.
---

## What locks, and what does not

Apps without their own login ask the console, through Caddy, whether you may
open them (their site file imports `console_forward_auth`). The one homepage
address works the same way. When the console does not answer, Caddy refuses
those apps: each answers **502** and stays closed.

Still working while the console is down:

- **Portainer**, at `http://<your-nas>:<PORTAINER_HOST_PORT>` on your home
  network, for example `http://192.168.1.20:<PORTAINER_HOST_PORT>`, with its
  own login. Caddy never asks the console about it.
- Apps with their own login (Jellyfin, Immich and the like), and any app you
  moved back to Authentik (step 4).
- The NAS itself: SSH, when you turn it on, and UGOS Pro's **Docker** app.

You fix the console from those three. This page is on the docs site, off the
NAS, so you can read it while the lab is locked.

## 1. Is the console up?

Open the console on your home network at its own port:
`http://<your-nas>:<CONSOLE_HOST_PORT>`. This skips Caddy.

- **It opens and you can sign in:** the console is fine; Caddy cannot reach
  it or does not hold its current proxy secret. Press **Redeploy** on
  networking's page in the console (not Portainer's own redeploy, which does
  not send the secret). See [Caddy](/docs/stacks/networking/caddy/).
- **It does not open:** go on to step 2.

## 2. Look at the container

The console's container is named by `CONSOLE_HOST`, `console` unless you
changed it. Look at its state and its last log lines, whichever way you have:

- **Portainer:** *Containers* → `console`: its state, then **Logs**.
- **UGREEN Docker app:** *Container* → `console`: its state, then **Log**.
- **SSH on the NAS:**

  ```bash
  docker ps -a --filter name=console
  docker logs --tail 100 console
  ```

The log's last lines usually name the problem: a missing value, a port
already taken, a store it cannot open.

## 3. Fix what the log says

**It stopped or keeps restarting, with no clear reason.** Restart it:
**Restart** in Portainer or the UGREEN Docker app, or `docker restart console`
over SSH. Then try step 1 again.

**A value you redeployed locked you out** (a wrong port or address, for
example). In Portainer: *Stacks* → `console` → its environment variables.
Put the value right there and update the stack. Once you are back in the
console, put the same value right on the console stack's own page and
**Save**, or the next Redeploy from the console sends the wrong one again.

**The deploy stops, naming a missing value.** Add that value to the console
stack's environment variables in Portainer and update the stack.

**The log says the store cannot be opened.** Stop there and do not remove the
console's data volume: it may be the only full copy. Bring up a fresh console
and restore your latest backup, as in
[first setup or restore](/docs/setup/fresh-vs-restore/). Keep the old volume
until the restore works.

## 4. If you need an app before the console is back

Site files can go back to Authentik for a while. In the `networking`
repository, revert the commit that moved that app's stack to
`console_forward_auth` (one commit moves a whole stack's apps, so every app in
it goes back together), and push. Portainer redeploys `networking` on the
push, and those apps sign in through Authentik again. When the console is
back, revert the revert.

Do not open an app around Caddy instead: the console marks an app reachable
that way **Open around Caddy**, and it skips every sign-in.

## Locked out of the console itself

- **Five wrong codes within 15 minutes** lock sign-in for 15 minutes. Wait, or use the
  recovery code. Another admin can **Unlock** you sooner.
- **Lost your authenticator:** sign in with the recovery code. It takes you
  straight to pairing a new one.
- **Lost both, as the super admin:** nobody can reset the super admin, and
  there is no switch for it in Docker or Portainer. Keep the recovery code in a
  password manager. See [the recovery code](/docs/console/first-launch-and-sign-in/#the-recovery-code).
