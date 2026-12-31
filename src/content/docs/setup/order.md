---
title: Deploy order
description: Bring the lab up stack by stack, in the one order that works, and how to tell each step worked.
sidebar:
  order: 2
---

Steps 1 to 3 are done by hand, in order. Steps 4 to 11 are one **Deploy
missing** run, which works out its own order; their sections are the checks
for each stack, not an order to follow by hand.

The steps are the same for a **first-ever setup** and a **rebuild from a
backup**, except at step 3. Where they differ, each step says so. The
[first setup or restore](/docs/setup/fresh-vs-restore/) page explains the two
flows side by side. There is no upgrade path from an earlier version of the
lab: see [no upgrade path](#no-upgrade-path) at the end.

## 1. Portainer, by hand

Portainer deploys every stack, so it is the one thing you install yourself.
There is no stack and no `.env` for it.

1. Start Portainer from its image, named `portainer`, with the Docker socket,
   its data in `<root>/portainer/data` and only its port published; there is
   no network to make. Do it with a plain `docker run -p` or from the UGREEN
   Docker app's screens: [Install Portainer](/docs/setup/portainer/) has both.
   The lab publishes it on `PORTAINER_HOST_PORT` (`63000`); pick another only if that port is taken
   (see [ports](/docs/setup/ports-and-access/)).
2. Open Portainer at `http://<your-nas>:<PORTAINER_HOST_PORT>` and create its admin user
   (password at least 12 characters). The form asks for a one-time setup token, which
   Portainer prints in its own log: `docker logs portainer 2>&1 | grep "setup_token=" | tail -1`,
   or the container's log in the UGREEN Docker app; paste the part after `=`. Do it within about
   5 minutes of Portainer starting, or restart it and read the new token. Keep the admin
   username and password; the console asks for them once in step 2. Details:
   [install Portainer](/docs/setup/portainer/#first-time-setup).
3. In Portainer's Environment Wizard, connect the Docker it runs on: *Docker
   Standalone* → *Start Wizard* → *Socket* tab, name `local`, socket
   `/var/run/docker.sock`, *Connect*, *Close*. Keep only that one environment:
   see [the Environment Wizard](/docs/setup/portainer/#the-environment-wizard).

**You'll know it worked when** Portainer's page opens over your home network
and you can sign in to it.

## 2. console, once in Portainer

This is the only stack you ever create in Portainer's own screens, and the last
thing you type into Portainer.

1. **Create the stack.** In Portainer: *Stacks* → *Add stack* → *Repository*.
   Portainer 2.45 needs a **GitOps source** first: under *Source*, *Create new
   source*, with `https://github.com/<your-org>/console` and, under
   *Authentication*, your GitHub username and a fine-grained token
   (*Contents* read-only on the lab's repositories); see
   [add a GitOps source](/docs/setup/portainer/#add-a-gitops-source). Pick that
   source, set *Repository reference* to `refs/heads/<deploy-branch>` and the
   compose path to `docker-compose.yml`. **Add its two start-up values**: `HOMELAB_ROOT` and
   `CONSOLE_HOST_PORT`, typed in. Each is required; without one, Portainer's deploy fails and names it. Its container
   port and host have defaults (`4321`, `console`). Deploy it.
   The console stack's other values have no default: the console starts with
   them empty, and you fill them on its own stack page once you are signed in
   (its redeploy is refused, naming them, until then). It starts on its own
   stack's network; saving the network names (step 5 below) makes the lab's
   networks, `homelab-net` (required) and, for the automation stack,
   `automation-net` (optional), and joins the console to each, with no
   redeploy.
2. **Claim the console.** Open `http://<your-nas>:<CONSOLE_HOST_PORT>` from your home network
   within **30 minutes** of the stack starting. Sign in with the default key
   `admin` / `admin`, choose your username and email, pair your authenticator
   and write down the recovery code. You are now the super admin, and the
   default key stops working. See
   [first launch and sign-in](/docs/console/first-launch-and-sign-in/).
3. **Connect Portainer.** One amber banner says *Finish the required
   settings.* (*Still needed: Portainer · Git credentials · Lab networks*);
   Stacks and the other lab screens are held until Portainer and Git
   credentials are done. Its **Open Settings** opens
   Settings at the first red row: the **Portainer** row opens the *Connect to
   Portainer* side panel. Type its address, `host.docker.internal:<port>` with the
   port you published Portainer on (it is filled in only when a port is
   already saved); **Connect** saves that port as the console stack's
   `PORTAINER_HOST_PORT`, and Portainer stays on the banner until it is saved.
   Log in with the Portainer
   admin from step 1 (the console makes its own key and forgets the password),
   or paste an access token. **Test** checks it before **Connect** stores it.
   See [connect Portainer](/docs/console/connect-portainer/).
4. **Add Git credentials.** In *Settings* → *Git credentials*, add a set (a
   GitHub token that can read your stack repositories). It is required
   whatever the repositories' visibility: the console reads each stack's
   compose file from GitHub. When it is saved Stacks opens. See
   [Git credentials](/docs/console/credentials/).
5. **Name the lab networks.** In *Settings* → *Lab networks* (or on the
   console stack's own page), save `HOMELAB_NETWORK` (`homelab-net`), the
   shared network and the only one required. `AUTOMATION_NETWORK`
   (`automation-net`) is optional: save it when you will run the automation
   stack, or leave it blank, and nothing is made or joined for it. The console
   makes each named network that is missing and joins its own container to it,
   listing each step in a **Steps** side panel, ticked or crossed with its
   reason. One short toast ends the save ("Saved, 2 networks joined."), red
   and staying when a step failed. A save that finds the console already on
   every named network has nothing to list: it shows its toast alone. No redeploy is needed, and the console joins again by itself after
   every restart. When `HOMELAB_NETWORK` is saved the banner goes. See
   [the console's own networks](/docs/console/networks/#the-consoles-own-networks).
6. **Optional: name the console and pick the branch.** In *Settings* →
   *General*, the **Console name** is what the sidebar, the browser tab and the
   sign-in screens show. The **Default deploy branch** is the branch *Create a
   stack* fills in. See [general settings](/docs/console/#general-settings).

**You'll know it worked when** the console's overview shows your Portainer
version at the top. Until `networking` is up (step 6) and the NAS is on your
tailnet, you reach the console over your home network only.

More: [console stack](/docs/stacks/console/).

## 3. Restore a backup, or start fresh

**Rebuilding from a backup:**

1. In *Settings* → *Backups* → **Set up**, enter the backup repository and its
   token. A stored Git credential set that can read the repository works
   instead of a token. Then pick a restore point, paste the backup's private
   key from your password manager (or **Load file**), and choose **Restore**.
   The restored console keeps backing up to the same key.
2. Sign in again, with the username and authenticator you used when that backup
   was taken. The restore replaced the login you made in step 2.
3. Connect Portainer again in the *Connect to Portainer* side panel. The restored
   key belonged to the old Portainer, and the new one refuses it.

**Starting fresh:** there is nothing to restore. Any value a stack already holds
in Portainer is taken in on the first lab read; you enter the values that
are yours alone and generate the secrets:

- **Every value comes from the console.** Only container ports and hosts
  have a compose default (the image's port, the container's name); a saved
  value wins. Any other value the console has not saved shows
  as *Missing* on its stack's page, and Apply, Redeploy and Deploy missing stop,
  naming it. The values you enter: your data
  folder (`HOMELAB_ROOT`), the NAS's tailnet name and LAN address, your media
  and download folders, admin emails, every port, image version, user ID and
  time zone, and the outside tokens a stack needs (Claude). It is a
  one-time effort: an empty form, filled once.
- **A value saved blank** is empty on purpose and goes, where the compose
  file allows it (an optional token, a sign-on client not made yet); where
  it does not, the deploy stops naming it.
- **Generated** values are secrets you make with **Generate** in the value's
  **⋯** menu: database and admin passwords, signing keys, API keys. The console
  never makes one on its own: an empty one stays empty and shows as *Missing*.
- **Shared** values, such as the database password or the arr apps' API keys,
  are kept once in the console and used by every stack that needs them.

Each value carries one of these badges on the stack's screen, and each stack's
repository has an `.env.example`, a template of its keys with placeholders and
the same marks (`# required`, `# generated`). The stack pages in these docs say what each variable means. See
[stacks and values](/docs/console/stacks-and-values/).

Either way, add a [Git credential set](/docs/console/credentials/) if your
repositories are private, so the console can create the stacks.

**You'll know it worked when** (restore) the stacks' values show in the
console and *Backups* names the restore point you chose; (fresh) the
credential set is listed in *Settings* → *Git credentials*.

## Steps 4 to 11 in one run: Deploy missing

From here on, every stack is created **from the console**. The quickest way is
**Deploy missing**, in the header of the **Stacks** list. It shows only while
the console holds values for stacks Portainer does not have. It opens the
rollout side panel, the same panel a changed shared value rolls out in, on
the plan: the missing stacks in the order the run takes them, each with the
required values it still needs and a **Fill in** link to its page, then
**Start** and **Reload**. Nothing runs until **Start**; then it creates them
one at a time. Each stack is one row: a mark at the left (a turning mark
while it is worked on, a green check once online, a red cross if it failed),
its name, its status under the name, and a timer counting up on the right.
Closing the panel does not stop the run.

**The run works out its own order** from the stacks' compose files and
values; the numbered sections below are per-stack checks, not an order to
follow by hand. A stack goes after each stack providing a shared door it
holds (a `*_HOST_PORT` or `*_CONTAINER_PORT` key the other stack publishes, or
else sets in its `environment:`, so `networking`, which proxies to Authentik's
`AUTHENTIK_HOST_PORT`, goes after `auth`), and after each stack its `*_HOST` values reach (so `databases`, which
runs Postgres, goes before `auth`); then by name. On today's lab that is
`databases`, `auth`, `media`, `downloaders`, `automation`, `media-sync`,
`monitoring`, `networking`.

Each stack's row says the step it is at:

1. **Checking values**: every required value is set. If one is missing, the run
   stops before creating the stack and names it. Fill it on the stack's page.
2. **Creating**: the console fills each shared
   value, and creates the stack in Portainer with all its values.
3. **Starting**: waits up to 10 minutes for the containers to start.
4. **Provisioning**: for media and downloaders, waits up to 30 minutes for the
   stack's provisioner, listing each of its steps under the stack's row as
   **Provisioner steps**. See [provisioners](#provisioners) below.

A stack that came up shows **Online**.

What the run does and does not do:

- It takes each repository address from the console's own, with the stack's
  name in place of `console`, on the branch the console was deployed from.
- It never creates `console` (you made it in step 2) or a stack holding Portainer.
- A stack Portainer already has is shown as **Already deployed** and left
  alone. Update it from its own page.
- A failed step stops the run there, and nothing after it is created. The row
  names the step and why; if you closed the panel, a red toast says so. Fix what it names, then
  choose **Retry** on that row; it starts again from the failed step.
- Only one run or rollout goes at a time: while one runs, Deploy missing is
  refused in a red toast naming it.
- The run is kept in the console's store, so it carries on if the console
  restarts, and Activity records it.

The panel ends the run with **Steps only you can do**, the sign-ins no run can
do for you. See [the manual checklist](#the-manual-checklist). The list is
part of **Deploy missing** only: folded under the plan, and open on its own
when a run creating stacks finishes.

You can also create one stack at a time with **Create a stack**: the stack's
name, `https://github.com/<your-org>/<stack>`, branch `<deploy-branch>`, and
the credential set. That adds it to the console only; **Go to stack** opens its
page, where you check its values, and **Deploy** there creates it in
Portainer. See [Create a stack](/docs/console/stacks-and-values/#create-a-stack).

Each step below says how to check it worked. In the Rollout panel, the same
point is the stack's row turning *Online*.

## 4. databases

Shared Postgres and Redis. `auth` and `media-sync` use Postgres; only
`media-sync` (Immich) uses Redis.

Fresh setup: set `HOMELAB_ROOT`, `HOST_IP`, `PGADMIN_DEFAULT_EMAIL` and the
tailnet pair, `TAILSCALE_MACHINE_NAME` and `TAILSCALE_DOMAIN` (shared values
networking holds).
The Postgres and pgAdmin passwords
are generated: **Generate** in each key's **⋯** menu makes them. The Postgres password is a shared value that `auth` and
`media-sync` use too, so you never paste it. To change it later, type a new
one and Save (the next deploy changes it inside Postgres first), or use
**Change password** in the password field's ⋯ menu on the databases screen
(see [the database password](/docs/console/stacks-and-values/#the-database-password)).

**You'll know it worked when** the stack shows *Healthy* in the console and
every service in it is running.

More: [databases stack](/docs/stacks/databases/).

## 5. auth

Authentik, single sign-on.

Fresh setup: set `HOMELAB_ROOT`, `AUTHENTIK_BOOTSTRAP_EMAIL`,
`GRAFANA_HTTPS_PORT` (Grafana's HTTPS port, for its sign-in) and the tailnet
pair (`TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN`; blank skips Grafana's
sign-in). `POSTGRES_PASSWORD` is the shared value databases uses. Authentik's
secret key, its admin password and its bootstrap token, and Grafana's client
id and secret (`GRAFANA_OIDC_CLIENT_ID`, `GRAFANA_OIDC_CLIENT_SECRET`, shared
with `monitoring`), are generated: **Generate** in the key's **⋯** menu makes
each one; the console never makes one on its own. Save them before the first
deploy: a blank client id or secret stops it.

**The bootstrap token must be stored before Authentik first starts.** Authentik
reads `AUTHENTIK_BOOTSTRAP_TOKEN` only on its very first start, to create its
own API token. Press **Generate** on it and **Save** before the first deploy;
after a restore it is already there. The console never makes it on its own. If Authentik ever
starts without it, create an API token by hand in Authentik's admin screens
and save it into `AUTHENTIK_BOOTSTRAP_TOKEN`. The stack's
[provisioner](/docs/stacks/auth/helpers/#provisioner) calls Authentik with
that token on every deploy to make Grafana's sign-in; a token Authentik still
refuses after 3 minutes fails it, saying so.

**You'll know it worked when** Authentik's sign-in page opens and the stack is
*Healthy* in the console.

More: [auth stack](/docs/stacks/auth/).

## 6. networking

Tailscale (the NAS on your tailnet), Caddy (HTTPS for every app) and Pi-hole
(DNS). Caddy's settings point at Authentik, which is why `auth` comes first.

Set `HOMELAB_ROOT`, `TAILSCALE_MACHINE_NAME` (the name the NAS gets on your
tailnet), `TAILSCALE_DOMAIN` and `HOST_IP` (the NAS's LAN address), plus `PORTAINER_HOST_PORT` if
you published Portainer on a port other than `63000` in step 1. The tailnet
pair is best saved once in *Settings → Tailnet*, which every stack links to.
Without Tailscale, leave it blank there: the lab runs on the NAS IP (see
[a lab without Tailscale](/docs/console/tailscale/#a-lab-without-tailscale)).
Nothing more:

- The console writes its own proxy secret into networking's
  `CONSOLE_PROXY_SECRET` when it creates the stack, so sign-in, changes and
  guarded apps work through Caddy straight away. See the
  [console stack page](/docs/stacks/console/).
- Each app's port is a shared value its own stack uses too, so Caddy follows
  when you change one. See [ports and access](/docs/setup/ports-and-access/).

Then **put the NAS on your tailnet**: Tailscale starts with the stack and waits
for a login. In *Settings*, open the *Tailnet* row, choose **Register**, open
the login link and approve the machine. See [Tailscale](/docs/console/tailscale/).

**You'll know it worked when** the *Tailnet* row in *Settings* says *Joined*,
and `https://<your-nas>.<your-tailnet>.ts.net:<CONSOLE_HTTPS_PORT>` opens the console with a
valid certificate.

More: [networking stack](/docs/stacks/networking/).

## 7. monitoring

Prometheus, Grafana, Loki and their collectors. It comes after networking
because Prometheus also reads Caddy's metrics.

Fresh setup: set `HOMELAB_ROOT`, `HOST_IP` and the tailnet pair
(`TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN`); compose builds Grafana's address
from the pair and `GRAFANA_HTTPS_PORT`. Grafana's admin password is generated:
**Generate** in the key's **⋯** menu makes it; the console never makes one on
its own. Its Authentik sign-in uses the client id and secret already saved for `auth`
(shared values, required); people sign in with **Sign in with Authentik**,
and the local admin stays as the fallback (see
[grafana](/docs/stacks/monitoring/grafana/#sign-in)). Grafana's alerts reach Telegram or a Discord channel once monitoring's `GRAFANA_ALERTS_SEND` row picks
a named route (a name and an inbox, built in *Settings → Alerts → Routes*),
is saved and redeployed; until then they stay off and the stack deploys as
usual (see [Alerts](/docs/console/alerts/)).

**You'll know it worked when** Grafana opens and its dashboards show data from
the NAS.

More: [monitoring stack](/docs/stacks/monitoring/).

## 8. media

Jellyfin and Emby. It creates the network that `downloaders` joins.

Fresh setup: set `HOMELAB_ROOT`, the tailnet pair (`TAILSCALE_MACHINE_NAME`,
`TAILSCALE_DOMAIN`), `HOST_IP` and `MEDIA_LIBRARIES`, the
list of your media folders, for example
`Movies=/volume1/media/Movies;TV Shows=/volume1/media/TV Shows`. Each folder
becomes a library in both apps; see
[media libraries](/docs/stacks/media/#media-libraries). The admin users default
to `admin` and their passwords are generated: **Generate** in each key's
**⋯** menu makes them.

The media provisioner then completes both setup wizards, installs Jellyfin's
sign-in plugin and adds one library per folder.

**You'll know it worked when** Jellyfin and Emby each open their sign-in page,
and each lists your libraries.

More: [media stack](/docs/stacks/media/).

## 9. downloaders

qBittorrent, Prowlarr, Sonarr, Radarr, Bazarr and Seerr.

Fresh setup: set `HOMELAB_ROOT`, the tailnet pair (`TAILSCALE_MACHINE_NAME`,
`TAILSCALE_DOMAIN`), `HOST_IP`, `DOWNLOADS_ROOT`, and `SONARR_LIBRARIES` and
`RADARR_LIBRARIES` (which of media's libraries each files into). qBittorrent's password and
the API keys of Sonarr, Radarr, Prowlarr, Bazarr and Seerr are generated
(**Generate** in each key's **⋯** menu makes them), and each key is written
into its app before the app first starts. You copy no key by hand.

The downloaders provisioner then links the apps: qBittorrent as Sonarr's and
Radarr's download client, their root folders, Sonarr and Radarr in Prowlarr and
in Bazarr, and Seerr's setup with Jellyfin, Sonarr and Radarr.

**You'll know it worked when** each app opens its own page, the stack is
*Healthy* in the console, and the provisioner's last line starts with
`[result] ok`.

More: [downloaders stack](/docs/stacks/downloaders/).

## 10. media-sync

Immich for photos and oCIS for files. It needs `databases`, `auth` and
`networking`.

Fresh setup: set `HOMELAB_ROOT`, the tailnet pair (`TAILSCALE_MACHINE_NAME`,
`TAILSCALE_DOMAIN`) and `HOST_IP`. The database admin user
and password are
the shared values `databases` uses. The Immich database
password and the oCIS admin password are generated: **Generate** in each
key's **⋯** menu makes them.

**You'll know it worked when** Immich and oCIS each open their sign-in or
first-run page.

More: [media-sync stack](/docs/stacks/media-sync/).

## 11. automation

OpenClaw and its browser. It joins the lab's shared network (homelab-net) and
the console's automation link (`automation-net`), and reaches the
`downloaders` apps, so it comes last.

Fresh setup: set `HOMELAB_ROOT`, `CHROMIUM_ROOT` (the browser's data folder),
the tailnet pair (`TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN`), `HOST_IP`,
`AI_PROVIDERS` (the
subscriptions OpenClaw uses: `anthropic`, `openai`, both comma-separated, or
blank for none; set with its switches). The optional parts' values are
required only while their part is on, and sent blank while it is off:
`CLAUDE_CODE_OAUTH_TOKEN` and `CLAUDE_CODE_OAUTH_TOKEN_DATE` (the day you made
the Claude token, set with the token in *Settings → AI sign-ins → Claude*)
while Claude is on; `KLING_CLI_VERSION`, which itself turns `storyboard` on;
and `GOGCLI_VERSION`, `GOG_CLIENT_SECRET_JSON` and `GMAIL_ACCOUNTS` (the
addresses the mail agent reads) while `GMAIL_DIGEST_SEND` has a route (see
[Optional agents](/docs/stacks/automation/openclaw/#optional-agents)). The downloaders apps' API
keys and qBittorrent's login are shared values `downloaders` uses too, and the gateway
token is generated: **Generate** in its **⋯** menu makes it. The **Deploy missing** run waits only for these required values.

So with Claude off and no route for `GMAIL_DIGEST_SEND`, the Claude token
(from `claude setup-token`, pasted in *Settings → AI sign-ins → Claude*) and
the Google OAuth client may stay empty, and the stack deploys without them.
Turn the part on and they become required. The coder agent's Git name and email
(`GIT_AUTHOR_NAME`, `GIT_AUTHOR_EMAIL`) may be saved blank too.

Telegram and Discord need nothing typed on the stack. Automation reads three kinds of
message, each a row on its page that picks a route: `SIGNIN_ALERTS_SEND`,
`GMAIL_DIGEST_SEND` and `OPENCLAW_CHAT_SEND`. To turn them on:

1. In *Settings* → *Alerts* → *Telegram* (or *Discord*), add yourself on
   **People**, your bot on **Bots**, and an inbox on **Inboxes**: the bot,
   **Sends to** (you, a Telegram group such as `-1001234567890`, or a
   Discord server and its channel), and **Answers messages from** (who may
   chat with OpenClaw). For a Discord bot, see
   [Make a Discord bot](/docs/console/alerts/#make-a-discord-bot) first.
2. In *Settings* → *Alerts* → **Routes**, add a named route: a name, such as
   "Lab alerts", and that inbox.
3. On automation's page, pick that route on each kind's row (or use **Add
   route…** there for step 2), then **Save**.
4. **Redeploy** automation. It fills each kind's keys from pick → route →
   inbox → bot.

A kind with no route picked is off: OpenClaw keeps working and logs one
*no route configured* line for it. See [Alerts](/docs/console/alerts/).

The coder agent's GitHub tokens are not on the stack's page. Save them as Git
credential sets in *Settings* → *Git credentials*; the first time the agent
works in a repository, it asks you in the chat which set to use (see
[Credentials](/docs/console/credentials/#repos-the-coder-agent-works-in)).

Rebuild from backup: OpenClaw's own sign-ins to outside services are not in the
console backup. Unless OpenClaw's data folder survived, sign in to them again.

**You'll know it worked when** the stack is *Healthy* in the console and no
service is shown as blocked by an unset value.

More: [automation stack](/docs/stacks/automation/).

## Provisioners

`media` and `downloaders` each have a **provisioner**: a container that runs
after the apps start, sets them up through their own APIs, and exits. It reads
first and adds only what is missing. It never changes or removes a setting an
app already has, so a redeploy does not undo your own changes, and a second run
adds nothing.

It writes one line per step, then a result line:

```
[step] jellyfin wizard: added
[step] jellyfin sso config: skipped: no client
[step] jellyfin library Movies: added
[result] ok: 2 added, 0 already there, 1 skipped, 0 failed
```

Each step is `added`, `already there`, `skipped: <why>` (nothing changed, and
the run still succeeds) or `failed: <why>` (the run fails). The Rollout
panel lists these lines under the stack's row, open while it provisions and
kept, folded, after; a failed result's summary is the row's reason. To read
them yourself, run
`docker logs media_provisioner` or `docker logs downloaders_provisioner` on the
NAS. Each stack's page lists its provisioner's steps:
[media](/docs/stacks/media/helpers/#provisioner),
[downloaders](/docs/stacks/downloaders/helpers/#provisioner).

## The manual checklist

Some steps need you in a browser. The Rollout panel ends a finished **Deploy
missing** run with them, each with a link to where it is done:

- **Put the NAS on your tailnet** (step 6), in the Tailnet panel in Settings. It ticks
  itself once the NAS is connected.
- **Sign OpenClaw in to ChatGPT** (optional), in **Settings → AI sign-ins**. It
  ticks itself once OpenClaw can use ChatGPT.
- **Sign each Gmail address in** for the mail agent, and **sign in to Kling**
  for the storyboard agent. These have no row in Settings: the link opens
  [openclaw's first-time setup](/docs/stacks/automation/openclaw/#first-time-setup).
  The console cannot see whether they are done, so they say *check yourself*.

## Last: take a backup

On a fresh setup, set up backups as soon as the values are in: *Settings* →
*Backups* → **Key** (make the key and keep its private key in your password
manager), then **Set up** (the repository), then **Back up**. From that
moment the console holds the only copy of every value in the lab, generated
secrets included, and backs it up by itself after each change. See
[backups](/docs/console/backups/).

## No upgrade path

The lab has no upgrade path from an earlier version. The console opens only a
store it created and refuses a store, backup or data folder another version
wrote. The first NAS deploy is the first locked version.
