---
title: Install Portainer
description: The one thing installed by hand. Portainer deploys every stack from git.
---

## What it does

Portainer runs and redeploys every stack in the lab. Each stack is a Portainer
stack that pulls its compose file from its git repository and redeploys when
the branch changes. You create one stack in Portainer by hand (the console);
the console creates all the others through Portainer for you.

Portainer is not part of any stack. You install it once, by hand, from its
image, and upgrade it by hand the same way.

## Install it

Whichever way you install it, the result is the same: a container named
`portainer`, from the `portainer/portainer-ce` image, on Docker's default
network, with:
  - the Docker socket `/var/run/docker.sock` mounted read-only at the same path,
  - the NAS clock, `/etc/localtime`, mounted read-only at the same path,
  - its data in `<root>/portainer/data` mounted at `/data`, where `<root>` is
    the lab's data folder (`HOMELAB_ROOT`; the lab uses `/volume1/docker`),
  - its port `9000` published on `<PORTAINER_HOST_PORT>`, the port you choose
    (the lab uses `63000`),
  - *no new privileges* set,
  - restart policy *unless stopped*.

There is no network to make first. Portainer joins no lab network: the
console reaches it only through the port it publishes, at
`host.docker.internal:<PORTAINER_HOST_PORT>`, with its key. The lab's
networks, `homelab-net` and `automation-net`, are made by the console, through
Portainer, once you save their names in it.

`<PORTAINER_VERSION>` is the image tag, the Portainer version you run (the
lab runs `2.45.6`). You upgrade Portainer the same way: remove the container
and start it again with the new tag. Its data folder keeps every stack, user
and key.

The port you publish is typed once more, into networking's
`PORTAINER_HOST_PORT`, so Caddy can serve Portainer on your tailnet.

### On the NAS, from the command line

Over SSH on the NAS:

```bash
docker run -d --name portainer --restart unless-stopped \
  --security-opt no-new-privileges:true \
  -p <PORTAINER_HOST_PORT>:9000 \
  -v /etc/localtime:/etc/localtime:ro \
  -v /var/run/docker.sock:/var/run/docker.sock:ro \
  -v <root>/portainer/data:/data \
  portainer/portainer-ce:<PORTAINER_VERSION>
```

**You'll know it worked when** `docker ps` shows `portainer` running with
`0.0.0.0:<PORTAINER_HOST_PORT>->9000/tcp`.

### On the NAS, from the UGREEN Docker app

In UGOS Pro's **Docker** app (screen names can differ slightly between UGOS
versions):

1. **Image.** Search for `portainer/portainer-ce` and pull the tag you chose.
2. **Container → Create**, from that image:
   - name: `portainer`;
   - restart policy: *unless stopped* (or *always*);
   - network: leave it as the app sets it; Portainer needs only its port;
   - port: local `<PORTAINER_HOST_PORT>` to container `9000`, TCP;
   - storage: the NAS folder `<root>/portainer/data` to `/data`, read-write;
     `/var/run/docker.sock` to `/var/run/docker.sock`, read-only if the app
     allows; `/etc/localtime` to `/etc/localtime`, read-only;
   - *no new privileges*, if the app offers it.
3. Start it.

If the app does not let you mount `/var/run/docker.sock`, use the command line
above instead: Portainer cannot work without the socket. The command line is
also the way to get every setting above when the app lacks one.

**You'll know it worked when** the app shows `portainer` running with port
`<PORTAINER_HOST_PORT>` mapped to `9000`.

### On a Mac, for a local sandbox

Docker Desktop on a Mac works the same way, from Terminal. Use a folder
Docker Desktop shares (anything under your home folder or `/tmp`) as the root,
and make sure first that `DOCKER_HOST` is unset and `docker context show` says
`default`, `desktop` or `desktop-linux`, never a remote context, so nothing
reaches the NAS:

```bash
mkdir -p ~/homelab-sandbox/portainer/data
docker run -d --name portainer --restart unless-stopped \
  --security-opt no-new-privileges:true \
  -p <PORTAINER_HOST_PORT>:9000 \
  -v /etc/localtime:/etc/localtime:ro \
  -v /var/run/docker.sock:/var/run/docker.sock:ro \
  -v ~/homelab-sandbox/portainer/data:/data \
  portainer/portainer-ce:<PORTAINER_VERSION>
```

Then create the console stack as below with `HOMELAB_ROOT=$HOME/homelab-sandbox`
(the full path). The NAS's user ID is `1000`, a Mac account's is usually
`501`, so folders the lab's helpers `chown` may need their owner changed for a
local test. Docker Desktop has `host.docker.internal` built in, so the console
reaches this Portainer the same way it does on the NAS. To remove the sandbox:
`docker rm -f portainer`, remove the console stack, then remove the lab's
networks, which removing the stack leaves in place:
`docker network rm homelab-net automation-net`. Then delete the folder.

The console's own integration tests make their own sandbox
(`site/test/sandbox/portainer.sh up`, with a git server for its stacks); that
one is for the tests, not for trying the lab by hand.

## Reach it

- LAN: `http://<your-nas>:<PORTAINER_HOST_PORT>`
- Tailnet, once `networking` is up: `https://<your-nas>.<your-tailnet>.ts.net:<PORTAINER_HTTPS_PORT>`

Portainer has its own login.

## First-time setup

1. Open `http://<your-nas>:<PORTAINER_HOST_PORT>`, for example
   `http://192.168.1.20:<PORTAINER_HOST_PORT>`.
2. **Do steps 3 and 4 within about 5 minutes of Portainer starting.** After
   that Portainer locks the setup, for safety. Restart it
   (`docker restart portainer`, or *Restart* in the UGREEN Docker app),
   read the new token (step 3) and open the page again.
3. Find the one-time **setup token** (new in Portainer 2.45). Portainer prints
   it in its own log at each start; the log line is labelled `setup_token=`:
   - over SSH on the NAS (or in Terminal on the Mac):
     `docker logs portainer 2>&1 | grep "setup_token=" | tail -1`;
   - in the UGREEN Docker app: open the `portainer` container, then its
     **Log**, and find the last line with `setup_token=`.

   Copy the part after `setup_token=` into the **Setup token** box. It works
   once. Each restart prints a new token and the old one stops working, so
   always take the newest line.
4. Create the admin user. The password needs at least 12 characters;
   Portainer refuses shorter ones. Keep the username and password: you type
   them once into the console's **Connect to Portainer** side panel. Or make an
   access token for the console instead (*My account* → *Access tokens*; see
   [Portainer's access-token docs](https://docs.portainer.io/api/access)).
5. Connect Portainer to the Docker it runs on, in the
   [Environment Wizard](#the-environment-wizard) below.
6. Create the `console` stack from its git repository with its two start-up
   values: *Stacks* → *Add stack* → *Repository*, make or pick the
   [GitOps source](#add-a-gitops-source), set *Repository reference* to
   `refs/heads/<deploy-branch>`, then under *Environment variables* add
   `HOMELAB_ROOT` and `CONSOLE_HOST_PORT` (the lab
   uses `9321`). Each is required: without one, the deploy fails
   and names it. `CONSOLE_CONTAINER_PORT` and `CONSOLE_HOST` have defaults
   (`4321`, `console`). Its other values have no default; you fill them on the
   console stack's own page once you are signed in. See the
   [deploy order](/docs/setup/order/#2-console-once-in-portainer) and the
   [console container](/docs/stacks/console/console/).

These screens are the same whichever way you installed Portainer: from the
command line, from the UGREEN Docker app or on a Mac. Only the way you read the
setup token differs (step 3).

### The Environment Wizard

After the admin user, Portainer 2.45 opens its **Environment Wizard**. Connect
it to the Docker it runs on, through the socket you mounted:

1. Choose **Docker Standalone**, then **Start Wizard**.
2. Open the **Socket** tab.
3. Name: `local`. Socket path: `/var/run/docker.sock`.
4. **Connect**, then **Close**.

**You'll know it worked when** Portainer's home page lists one environment,
`local`, and it is up.

**Keep only `local`.** The console deploys every stack into that one
environment; Connect to Portainer checks that Portainer has exactly one. Do not
add an **Edge Agent** or any other environment: an Edge Agent stays *Down*
until an agent is installed on another machine, and on a Mac sandbox it could
tie the sandbox to the NAS. If you added one, remove it in
*Environment-related* → *Environments*, so only `local` is left.

### Add a GitOps source

Portainer 2.45 asks for a **GitOps source** before it creates a stack from git.
You make it while adding the console stack:

1. *Stacks* → **Add stack** → **Repository**.
2. Under **Source**, choose **Create new source**.
3. Give it a name, the repository URL
   (`https://github.com/<your-org>/console`) and, under **Authentication**,
   your GitHub username and a fine-grained token.
4. The token needs only **Contents: read-only**, on the lab's repositories.
   The console's [Git credentials](/docs/console/credentials/) can use the same
   token.
5. Back on the stack, pick the new source and set **Repository reference** to
   `refs/heads/<deploy-branch>`, for example `refs/heads/main`.

### Why an older install never saw the token page

Portainer shows the setup-token page only on a fresh install, before the first
admin user exists. Earlier versions of the lab started Portainer from
`portainer-ce:latest` in a stack of its own, with no extra flags, on a
Portainer from before the token existed. That admin was made without a token,
and an install that already has an admin never shows the page again, even after
an upgrade. A fresh install of Portainer 2.45 or later always shows it.

That is the last thing you do in Portainer's own screens. The console starts
on its own stack's network; it makes `homelab-net` and `automation-net` and
joins them once you save their names in **Settings → Lab networks**.

## Connect the console

Once you are the console's super admin, an amber banner says *Finish the
required settings.* Its **Open Settings** opens Settings at the **Portainer**
row, which opens the **Connect to Portainer** side panel (add
[Git credentials](/docs/console/credentials/) next; both are required):

- **Address**: filled with `host.docker.internal:<PORTAINER_HOST_PORT>`, the
  port Portainer publishes on the NAS as the console's container sees it (the
  console stack maps `host.docker.internal` to the NAS). Connecting saves the
  port as the console stack's `PORTAINER_HOST_PORT`, for example
  `PORTAINER_HOST_PORT` `63000`; it has no default. It is the console's way in, not
  the address in your browser.
- **How to connect**: *Log in to Portainer* (the username and password, used
  once to mint the console's own key; the password is not kept), or *I have a
  key* (an access token you made in Portainer).
- **Test** checks, without saving, that the address answers, that it is
  Portainer, and that Portainer accepts the login or key. Each check shows
  passed, failed with the reason, or not checked.
- **Connect** runs the same checks, stores the key in the console's store and
  makes sure the lab's network is there.

## Good to know

- The console's store is the source of truth for every stack's settings;
  Portainer holds a copy, which the console pushes again after a rebuild; a
  value only Portainer holds is taken into the store on the next lab read. Keep
  the console's backup current. Portainer's own folder under `HOMELAB_ROOT`
  holds only its users, keys and that copy.
