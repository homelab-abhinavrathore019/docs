---
title: Tailscale
description: Putting the NAS on your tailnet from the console's Tailnet panel.
sidebar:
  order: 8
---

The `tailscale` container from [networking](/docs/stacks/networking/tailscale/) starts
without a login and waits. Until the NAS is on your tailnet, you reach the
console over your home network at `http://<your-nas>:<CONSOLE_HOST_PORT>`.

## The tailnet name

The panel's **Tailnet name** holds two values: **Machine name** (the name the
NAS takes on the tailnet, like `nas`) and **Tailnet domain** (like
`example.ts.net`). **Save** stores them as the lab's shared values
`TAILSCALE_MACHINE_NAME` and `TAILSCALE_DOMAIN`, and links every stack that uses
them. A stack can still keep its own value instead, like any shared value. Save
only stores: nothing is deployed.

- **Both saved**: the lab is on the tailnet. Every stack that uses them needs
  them. A stack holding one blank shows it Missing, and a deploy is refused
  until it is filled.
- **One typed without the other**: the blank one is Missing in the panel. Give
  both, or leave both blank.
- **Neither saved**: the lab runs without Tailscale (see below). No stack shows
  them Missing.

## A lab without Tailscale

You can run the lab on the NAS's IP alone, for example while Caddy is giving
trouble. Leave the tailnet name blank in the panel. Each stack then deploys
with those values blank, and every app opens on the NAS IP at its own port,
`http://<NAS IP>:<APP>_HOST_PORT`, with the app's own login.

What you lose without Tailscale:

- HTTPS through Caddy. The `https://<your-nas>.<tailnet>` addresses do not
  answer.
- Single sign-on through Authentik, which runs behind Caddy.
- oCIS, which needs its HTTPS address.

To move onto the tailnet later, save both parts of the name here and redeploy
the stacks that use them.

## Register the NAS

1. In *Settings*, open the **Tailnet** row (`#settings/tailnet`).
2. Choose **Register**.
3. Choose **Open link**, sign in to Tailscale and approve the machine.
   The link changes about once a minute until it is used; the panel always shows
   the current one.
4. The panel watches until the node connects, then says
   *`<your-nas>` is on the tailnet* with its addresses.

If your tailnet needs an admin to approve new machines, the panel says so:
approve it in the Tailscale admin console.

## Usually done once

The node keeps its identity in `HOMELAB_ROOT/tailscale/state`, so redeploys,
restarts and reboots stay on the tailnet. You register again only when that
identity is lost or no longer accepted:

- a new machine or disk, or the state folder lost;
- the machine removed in the Tailscale admin console;
- its node key expired (after 180 days, unless you set **Disable key expiry**
  on the machine there, which is worth doing for the NAS).

## Auth key

Not needed for the normal login link. For an unattended bring-up, store a
pre-authorised Tailscale auth key in the panel. **Bring up** then registers the
node in one click, with no link and no approval. Auth keys expire after 90 days
at most, so the login link stays the normal way. The key is kept in the console
(and its backup), never in Git, and never with networking's values: Portainer
is never sent it. Storing or forgetting it is said in a toast; a key that is
not one (it starts `tskey-`) is said under its box. When Tailscale refuses the
stored key on **Bring up**, its reason is a red toast that stays until you
close it.

## States the panel shows

The Tailnet row in *Settings* says the same state in its faint line.

| State | Meaning |
|---|---|
| Connected | The NAS is on your tailnet. |
| Waiting for a login | Use **Register**. |
| Waiting for approval | Approve the machine in the Tailscale admin console. |
| Starting | Tailscale is starting; the panel updates when it has something to show. |
| Restarting | Between restarts while waiting for a login; a new link appears in a few seconds. |
| Stopped | Restart the networking stack. |
| No container | Create the networking stack first. |
