---
title: Connect Portainer
description: Giving the console its one hand-entered credential, so it can create and update stacks through Portainer.
sidebar:
  order: 2
---

The console deploys everything through Portainer, and Portainer's key is the
one credential the console cannot make for itself. It is one of the two
required settings, with [Git credentials](/docs/console/credentials/). Right
after you claim the console, one amber banner says *Finish the required
settings.* and names what is still needed (*Portainer · Git credentials*).
Its **Open Settings** opens Settings at the first red row. The **Portainer**
row, under Connections, opens the **Connect to Portainer** side panel.

Until every required setting is done, Settings marks the missing ones red,
the sidebar's Settings has a red dot, and the screens that need them (Stacks,
Variables, Networks, Updates, Apps, Homepages) and **Create stack** are held,
saying *Finish the required settings first*. Overview, Activity, Users,
Groups, Settings and Documentation stay open. When the last one is done,
everything opens without a reload.

## Connect

Under *How to connect*, pick one:

- **Log in to Portainer** (usually the right choice). Enter the Portainer admin
  username and password you made in [step 1](/docs/setup/order/). The console
  uses them once to make its own key, then forgets the password.
- **I have a key.** Paste an access token. Make one in Portainer under
  My account → Access tokens ([Portainer's guide](https://docs.portainer.io/api/access)).

**Address the console reaches Portainer at** is yours to type the first time:
`http://host.docker.internal:<port>`, with the port Portainer publishes on the
NAS, at the NAS as the console's container sees it. It is not the address in
your browser's address bar. It starts filled in only when a port is already
saved. **Connect** saves that port as the console stack's
`PORTAINER_HOST_PORT`, linked to networking's by the same key; Portainer stays
on the required-settings banner ("Port not saved · connect again") until it is
saved. It has no compose default.

**Test** asks three things from the console's server and saves nothing: the
address answers, it is Portainer, and Portainer accepts the login or key. Each
shows a tick or a cross with the reason. **Connect** runs the same checks, then
checks it can read the lab: it asks Portainer for its Docker environment and
lists that environment's containers once. The key is kept only when all of
that works, in the console's store, never shown again, and included in the
encrypted backup; otherwise Connect fails with the reason and keeps nothing.
Once saved, and once the network names are saved, the console makes each of
the lab's networks that is missing (`homelab-net`, and `automation-net` as an
internal one) and joins its own container to both. A **Steps** side panel
lists Connect's three checks first, then each make and join, ticked or crossed
with its reason. One short toast ends it, red and staying when a step failed;
see
[the console's own networks](/docs/console/networks/#the-consoles-own-networks).

The Portainer row in Settings, **Connect** on Networks, and **Connect** on the
*Portainer unreachable* banner (the only banner that still has one) open the
same side panel.

## The Docker environment

Portainer can manage several environments. The console uses the one Docker
environment Portainer has (local through the Docker socket, or through an
agent); it does not assume its number, because a fresh Portainer numbers its
first environment however its install went.

- **No Docker environment.** Connect fails with *Portainer has no Docker
  environment*. In Portainer, open *Environment Wizard → Docker Standalone →
  Socket* and add the local one, then connect again.
- **Several Docker environments.** Connect fails and names them. The console
  never picks one for you: remove the ones that are not the lab's in
  Portainer's *Environments* list, then connect again.
- **The environment is removed later.** The console asks Portainer again the
  next time it reads, so a re-added environment with a new number is found
  without connecting again.

## Check it worked

The top of the console shows your Portainer version beside a green dot. When a
newer release on the running track is confirmed, the dot turns amber and the
newer version follows in brackets, with a *What's new* link to its release
notes: *Portainer 2.45.2 (2.45.6) What's new*. Hovering the dot says the state
in words. *Portainer unreachable* means the console cannot
reach it at all. *Key refused* means Portainer is up but will not accept the
key. Before you connect, the top shows *Portainer not connected* beside a grey
dot, and Settings' Portainer row says *Not connected* in red.

## When to connect again

- **After restoring a backup.** The restored key belongs to the old Portainer.
- **When Portainer refuses the key**, for example after it was revoked.
  Portainer counts as missing again: the banner names it, and its Settings
  row says *Key refused · replace it* and opens the side panel.
