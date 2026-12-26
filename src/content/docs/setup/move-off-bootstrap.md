---
title: Moving off bootstrap
description: Move a lab that still runs the bootstrap stack to Portainer installed by hand and Tailscale in networking, one checked step at a time.
sidebar:
  order: 5
---

:::caution[A record, not a current guide]
This page records how the lab moved off `bootstrap`, as it was done then.
Moving an existing lab is out of scope for the current install. Today
Portainer joins no lab network: it publishes only its port, the console makes
`homelab-net` (and joins it) once its name is saved, and the console reaches
Portainer at
`host.docker.internal:<PORTAINER_HOST_PORT>` with its key. The network steps
below (making `homelab-net` by hand, connecting Portainer to it, starting
Portainer with `--network homelab-net`) are no longer needed; a new lab
follows [Install Portainer](/docs/setup/portainer/) and the
[deploy order](/docs/setup/order/).
:::

For a lab that still runs the old `bootstrap` stack: Portainer and Tailscale
started by hand with `docker compose` from the `bootstrap` repository, on its
`bootstrap-net` network. After this:

- Portainer runs on its own, from its image (then on `homelab-net`; today on
  no lab network). See [Install Portainer](/docs/setup/portainer/).
- Tailscale runs in `networking`, deployed by the console, with the same
  identity, so the NAS stays the same machine on your tailnet.
- The console stack is created with only its two start-up values; the rest are
  filled on its own stack page (only container ports and hosts have a compose
  default).
- There is no `bootstrap` stack.

Do the steps in order. Each one ends with a check; **stop at a failed check**
and fix it before going on. The examples use `192.168.1.20` for the NAS's LAN
address and `nas.example.ts.net` for its tailnet name: use your own.

You run the NAS commands yourself, over SSH on the NAS's **LAN** address. The
tailnet drops for a while in step 4, so an SSH session over the tailnet would
drop with it.

## 0. Before you start

1. **Take a console backup**: *Settings* → *Backups* → **Back up**. Once the
   new console has started, an older console cannot open its store: going back
   means restoring this backup (see [To go back](#to-go-back)).
2. **Copy bootstrap's `.env` off the NAS.** Note its `HOMELAB_ROOT`,
   `PORTAINER_HOST_PORT`, `PORTAINER_VERSION` and `TS_HOSTNAME`.
3. **Note the console addresses.** In Portainer, open the `console` stack and
   note what `CONSOLE_HOSTS` holds, if anything. Leave it there: the upgraded
   console offers those addresses from it.
4. **Check networking's values in the console** (the networking stack's page):
   - `TAILSCALE_MACHINE_NAME` is exactly bootstrap's `TS_HOSTNAME`. The
     machine's identity is in its state folder: a different name renames the
     same machine, and its tailnet address changes with it. Only losing the
     state folder makes a new machine.
   - `TAILSCALE_VERSION` is set (the lab runs `v1.104.1`).
   - `HOMELAB_ROOT` is bootstrap's `HOMELAB_ROOT`, so Tailscale finds its state
     in `<root>/tailscale/state`.
   - `PORTAINER_HOST_PORT` is bootstrap's (the lab uses `63000`).

   Change any that differ and **save**, so the console applies them to
   Portainer. That redeploys networking on its current version, which is
   harmless. It matters later: as soon as the new networking lands in git
   (step 4.2), Portainer redeploys it with the values Portainer holds, and
   Tailscale must not start with stale ones.
5. **Check the console stack's two start-up values** on the console's own
   stack page: `HOMELAB_ROOT` and `CONSOLE_HOST_PORT` `9321`. Add any
   that is missing and save. Saving redeploys the console on its current
   version, which is harmless. `CONSOLE_CONTAINER_PORT` and `CONSOLE_HOST`
   default to `4321` and `console`; a saved value wins.

**Check:** the backup is listed in *Backups*; the two values show in
Portainer's `console` stack under *Environment variables*.

## 1. Make `homelab-net` and connect Portainer to it

On the NAS:

```bash
docker network inspect homelab-net >/dev/null 2>&1 || docker network create homelab-net
docker network connect --alias portainer homelab-net <Portainer's container>
```

The UGREEN Docker app can make the network too (**Network → Add**, a bridge
named `homelab-net`); connect the running Portainer container to it from
the command line.

Where the old automation stack made its own network named `automation-net`,
stop automation and remove that network before the console's redeploy: the
console stack now makes a network of that name itself (internal), and its
redeploy fails while the old one is there. Stop automation with **Stop** on
its page in the console, or on the `automation` stack in Portainer.

```bash
docker network rm automation-net
```

`docker network inspect automation-net` shows whose it is: the old one carries
`com.docker.compose.project=automation`.

Portainer keeps running; nothing else restarts.

**Check:** `docker network inspect homelab-net` lists Portainer's container
(its name, which need not be `portainer`).
**Stop if** `connect` fails. Do not go on: the new console cannot start
without this network, and cannot reach Portainer unless Portainer is on it.

## 2. Upgrade the console

Merge the new console into the branch your stacks deploy from. Portainer
redeploys the `console` stack from git (or choose **Pull and redeploy** on it
in Portainer).

Until step 4, sign in at `http://192.168.1.20:<CONSOLE_HOST_PORT>`. Sign-in through Caddy
(`:<CONSOLE_HTTPS_PORT>`) is refused until networking carries the console's proxy secret again.

On its first start the console:

- moves a Tailscale auth key stored under `bootstrap` (or `networking`) into
  the *Tailnet* panel, where it is a console setting, never a stack value;
- moves Portainer's app from the `bootstrap` stack to `networking`;
- forgets the values it stored for `bootstrap`;
- redeploys every homepage once, so each joins `homelab-net` (for
  Portainer's widget) and mounts the background pictures folder.

**Check:**

- The overview shows your Portainer version: the console reaches Portainer
  at `host.docker.internal:<PORTAINER_HOST_PORT>`, its published port.
- *Stacks* has no `bootstrap` row.
- *Apps* shows Portainer under `networking`.
- *Settings* → *Tailnet* shows your auth key, if you had stored one.
- *Homepages*: each homepage is deployed. Redeploy any that failed from its
  page.

Once the console is up, redeploy `automation` from its page in the console
(**Redeploy**), which also starts it again if you stopped it in step 1. It must
come after the console: automation joins `automation-net` as an external
network, which only the console's redeploy makes.

**Stop if** the deploy fails in Portainer:

- `network homelab-net declared as external, but could not be found`: step 1
  was not done.
- `<KEY> is required`: a start-up value is missing; see step 0.5.

## 3. Console addresses

Open *Settings* → *Console addresses*. A `CONSOLE_HOSTS` the console stored
has moved here on its own. One that lived only in Portainer's environment is
offered as suggestions: choose **Add all**, or add each address you open the
console at (`192.168.1.20:<CONSOLE_HOST_PORT>`, `nas.example.ts.net:<CONSOLE_HTTPS_PORT>`, …). Until the list
has an address, the check is off.

**Locked out after a change?** Changes sent from an address not on the list
are refused. To get back in:

1. Open the console at an address still on the list.
2. Or, from a terminal, send a request with no `Origin` header, which the list
   does not check. With the `console_session` and `console_admin` cookies of a
   signed-in tab (admin mode on):
   `curl -X PUT http://192.168.1.20:<CONSOLE_HOST_PORT>/api/admin/console-addresses -H 'content-type: application/json' -H 'cookie: console_session=…; console_admin=…' -d '{"addresses":[]}'`
   empties the list, which turns the check off; then add the right addresses.
3. Or restore a backup taken before the list changed.

Then tidy the console stack's values on its own page. Remove `ALPINE_VERSION`,
every `OPENCLAW_*` value, `CONSOLE_PROXY_SECRET` and `CONSOLE_HOSTS`; for a
linked one, unlink it from its shared value first. The console no longer reads
any of them: it keeps its proxy secret and addresses in its store, and reads
OpenClaw's helper port from automation's values. Saving redeploys the console
(it warns first). Portainer keeps its own copy of the old entries; delete them
in Portainer's stack editor if you want them gone.

**Check:** the console's stack page lists its start-up values and every other
value it reads (where Portainer is, the first homepage port, `PUID` and
`PGID`, the networks), none with a default: any not saved yet shows
*Missing* and is filled there. The homepages' container port has a default
and is not Missing. And
**Save** from `http://192.168.1.20:<CONSOLE_HOST_PORT>` works.

## 4. Move Tailscale into networking

Bootstrap's Tailscale container and networking's share one name (`tailscale`)
and one state folder. Remove bootstrap's first, or networking's deploy fails
on the name, and the two would fight over the node's identity.

1. On the NAS, remove bootstrap's Tailscale container:

   ```bash
   docker stop tailscale && docker rm tailscale
   ls <root>/tailscale/state
   ```

   The NAS leaves the tailnet now. The state folder stays, with the node's
   identity in it.

   **Check:** `docker ps -a --filter name=^tailscale$` lists nothing, and the
   state folder is there.
2. Merge the new networking into the branch your stacks deploy from.
   Portainer redeploys networking from git as soon as the change lands, with
   the values Portainer holds: the ones you applied in step 0.4. Tailscale
   starts then.
3. In the console, open networking's page and choose **Redeploy**. This sends
   the console's values, its proxy secret included, which Portainer's own
   redeploy in 4.2 did not have. Compose may
   warn that the `tailscale-socket` volume already exists: networking takes
   over the one bootstrap made.

**Check:**

- *Settings* → *Tailnet* says the NAS is connected, with no new login. It
  rejoined with its old identity.
- The Tailscale admin console shows the same machine, not a second one with a
  number after its name.
- `https://nas.example.ts.net:<CONSOLE_HTTPS_PORT>` opens the console with a valid
  certificate, and signing in there works.

**Stop if:**

- the deploy fails with `container name "/tailscale" is already in use`: step
  4.1 was not done;
- *Tailnet* asks for a login: Tailscale did not find its state. Check
  networking's `HOMELAB_ROOT`, then register from the panel and remove the old
  machine in the Tailscale admin console.

## 5. Start Portainer on its own

Portainer still runs as part of bootstrap's Compose project. Start it again
from its image, on the same data folder, so it keeps every stack, user and the
console's key. On the NAS, with `<root>`, `<PORTAINER_HOST_PORT>` and
`<PORTAINER_VERSION>` read from the copy of bootstrap's `.env` (step 0.2; the
lab uses `/volume1/docker`, `63000` and `2.45.6`):

```bash
docker stop portainer && docker rm portainer
docker run -d --name portainer --restart unless-stopped \
  --security-opt no-new-privileges:true \
  --network homelab-net -p <PORTAINER_HOST_PORT>:9000 \
  -v /etc/localtime:/etc/localtime:ro \
  -v /var/run/docker.sock:/var/run/docker.sock:ro \
  -v <root>/portainer/data:/data \
  portainer/portainer-ce:<PORTAINER_VERSION>
```

The UGREEN Docker app can do the same: remove the `portainer` container, then
create it as in [Install Portainer](/docs/setup/portainer/), on the same data
folder.

The console cannot reach Portainer for the minute this takes.

**Check:**

- `http://192.168.1.20:<PORTAINER_HOST_PORT>` opens Portainer with your admin login and every
  stack.
- The console's overview shows the Portainer version again: its key still
  works.
- `docker inspect portainer --format '{{json .NetworkSettings.Networks}}'`
  lists `homelab-net` only.

**Stop if** Portainer opens on its first-run form, or the console says
Portainer refuses its key: the data folder path is wrong. Remove the container
and run it again with the right `<root>`. Nothing is lost: the data stays in
the folder.

## 6. Remove what is left of bootstrap

On the NAS:

```bash
docker network rm bootstrap-net
```

Do **not** run `docker compose down` in the bootstrap folder: it would also try
to remove networks the other stacks still join. Keep the
`tailscale-socket` volume: networking uses it now.

**Check:**

- `docker ps -a --filter label=com.docker.compose.project=bootstrap` lists
  nothing.
- `docker network ls` has no `bootstrap-net`.
- Portainer's *Stacks* has no `bootstrap`.

**Stop if** `network rm` says the network has active endpoints:
`docker network inspect bootstrap-net` names what is still on it. The old
console on it means step 2 did not finish.

Delete the bootstrap checkout on the NAS once the lab has run for a while; keep
the copy of its `.env` until then.

## 7. Afterwards

- Take a console backup.
- Optionally reboot the NAS and check *Settings* → *Tailnet* says connected
  again with nothing to do.
- Upgrade Portainer later the way it was installed:
  [Install Portainer](/docs/setup/portainer/).

## To go back

- **Before step 2:** nothing to undo. `homelab-net` does no harm.
- **After step 2, before step 3:** the older console refuses the upgraded
  store: it cannot open a store a newer console has upgraded, so it must start
  from an empty folder. So:
  1. Put the older console back on the branch your stacks deploy from.
  2. Stop the `console` stack in Portainer. Then, over SSH on the NAS, move
     the upgraded store out of the console's folder, keeping it on the
     `console-data` volume:

     ```bash
     docker run --rm -v console-data:/data alpine:3.20 sh -c \
       'mkdir -p /data/upgraded-store && mv /data/console/* /data/upgraded-store/ && ls -A /data/console'
     ```

     The last `ls` prints nothing when `/data/console` is empty. See
     [the data volume](/docs/console/backups/#the-data-volume).
  3. Start the stack. The older console opens empty, as on a new NAS: claim
     it, connect Portainer, then restore the backup from step 0 in
     *Settings* → *Backups*
     ([First setup or restore](/docs/setup/fresh-vs-restore/)).
- **From step 3 on: fix forward.** Each step's **Stop if** says how. Going
  back would also mean putting the console values removed in step 3 back,
  returning Tailscale and Portainer to bootstrap, and recreating
  `bootstrap-net`, which the older console's stack needs.
