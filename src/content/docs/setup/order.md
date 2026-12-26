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
flows side by side. Already running an older version of the lab? See
[upgrading an existing lab](#upgrading-an-existing-lab) at the end.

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
   Portainer prints in its own log: `docker logs portainer 2>&1 | grep setup_token=`, or the
   container's log in the UGREEN Docker app; paste the part after `=`. Do it within about
   5 minutes of Portainer starting, or restart it and read the new token. Keep the admin
   username and password; the console asks for them once in step 2. Details:
   [install Portainer](/docs/setup/portainer/#first-time-setup).

**You'll know it worked when** Portainer's page opens over your home network
and you can sign in to it.

Moving a lab that still runs the old `bootstrap` stack? See
[moving off bootstrap](/docs/setup/move-off-bootstrap/).

## 2. console, once in Portainer

This is the only stack you ever create in Portainer's own screens, and the last
thing you type into Portainer.

1. **Create the stack.** In Portainer: *Stacks* → *Add stack* → *Repository*.
   Use `https://github.com/<your-org>/console`, branch `<deploy-branch>`,
   compose path `docker-compose.yml`. Add Git credentials if the repository is
   private. **Add its two start-up values**: `HOMELAB_ROOT` and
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
   and staying when a step failed. No redeploy is needed, and the console joins again by itself after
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

1. In *Settings* → *Backups*, enter the backup repository and its token, then
   the passphrase, pick a restore point and choose **Restore**. A stored Git
   credential set that can read the repository works instead of a token.
2. Sign in again, with the username and authenticator you used when that backup
   was taken. The restore replaced the login you made in step 2.
3. Connect Portainer again in the *Connect to Portainer* side panel. The restored
   key belonged to the old Portainer, and the new one refuses it.

**Starting fresh:** there is nothing to restore. Any value a stack already holds
in Portainer is taken in on the first lab read; you enter only the values that
are yours alone, and the console fills in the rest:

- **Every value comes from the console.** Only container ports and hosts
  have a compose default (the image's port, the container's name); a saved
  value wins. Any other value the console has not saved shows
  as *Missing* on its stack's page, and Apply, Redeploy and Deploy missing stop,
  naming it. The values you enter: your data
  folder (`HOMELAB_ROOT`), the NAS's tailnet name and LAN address, your media
  and download folders, admin emails, every port, image version, user ID and
  time zone, and the outside tokens a stack needs (Telegram, Claude). It is a
  one-time effort: an empty form, filled once.
- **A value saved blank** is empty on purpose and goes, where the compose
  file allows it (an optional token, a sign-on client not made yet); where
  it does not, the deploy stops naming it.
- **Generated** values are secrets the console makes the first time it creates
  the stack: database and admin passwords, signing keys, API keys.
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
**Rollout** side panel, the same panel a changed shared value rolls out in, on
the plan: the missing stacks in the order the run takes them, each with the
required values it still needs and a **Fill in** link to its page, then
**Start** and **Reload**. Nothing runs until **Start**; then it creates them
one at a time. **Rollout** on the Stacks list, on Variables and on each
stack's page opens the panel again. Closing it does not stop the run.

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
2. **Creating**: the console generates any missing secret, fills each shared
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
  names the step and why, and a red toast says so too. Fix what it names, then
  choose **Retry** on that row; it starts again from the failed step.
- Only one run or rollout goes at a time: while one runs, Deploy missing is
  refused in a red toast naming it.
- The run is kept in the console's store, so it carries on if the console
  restarts, and Activity records it.

The panel ends the run with **Steps only you can do**, the sign-ins no run can
do for you. See [the manual checklist](#the-manual-checklist). The list is in
the panel at any time, folded when no run has just finished, and **Rollout**
in the Stacks list's header opens the panel even with nothing missing.

You can also create one stack at a time with **Create a stack**: the stack's
name, `https://github.com/<your-org>/<stack>`, branch `<deploy-branch>`, and
the credential set. The console sends the stack's values in the same step.

Each step below says how to check it worked. In the Rollout panel, the same
point is the stack's row turning *Online*.

## 4. databases

Shared Postgres and Redis. `auth` and `media-sync` use Postgres; only
`media-sync` (Immich) uses Redis.

Fresh setup: set `HOMELAB_ROOT`, `HOST_IP`, `PGADMIN_DEFAULT_EMAIL` and the
tailnet pair, `TAILSCALE_MACHINE_NAME` and `TAILSCALE_DOMAIN` (shared values
networking holds).
The Postgres and pgAdmin passwords
are generated. The Postgres password is a shared value that `auth` and
`media-sync` use too, so you never paste it. Once `databases` is
deployed the password is locked: change it only with **Change database
password**, in the password field's ⋯ menu on the databases screen (see
[the database password](/docs/console/stacks-and-values/#the-database-password)).

**You'll know it worked when** the stack shows *Healthy* in the console and
every service in it is running.

More: [databases stack](/docs/stacks/databases/).

## 5. auth

Authentik, single sign-on.

Fresh setup: set `HOMELAB_ROOT` and `AUTHENTIK_BOOTSTRAP_EMAIL`.
`POSTGRES_PASSWORD` is the shared value databases uses. Authentik's secret key, its admin
password and its bootstrap token are generated.

**The bootstrap token must be stored before Authentik first starts.** Authentik
reads `AUTHENTIK_BOOTSTRAP_TOKEN` only on its very first start, to create its
own API token. The console generates it when it creates the stack, unless one
is already stored; after a restore it is already there. If Authentik ever
starts without it, you have to create an API token by hand in Authentik's admin
screens.

**You'll know it worked when** Authentik's sign-in page opens and the stack is
*Healthy* in the console.

More: [auth stack](/docs/stacks/auth/).

## 6. networking

Tailscale (the NAS on your tailnet), Caddy (HTTPS for every app) and Pi-hole
(DNS). Caddy's settings point at Authentik, which is why `auth` comes first.

Set `HOMELAB_ROOT`, `TAILSCALE_MACHINE_NAME` (the name the NAS gets on your
tailnet), `TAILSCALE_DOMAIN` and `HOST_IP` (the NAS's LAN address), plus `PORTAINER_HOST_PORT` if
you published Portainer on a port other than `63000` in step 1. Nothing more:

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
from the pair and `GRAFANA_HTTPS_PORT`. Grafana's admin password is generated.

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
to `admin` and their passwords are generated.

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
the API keys of Sonarr, Radarr, Prowlarr, Bazarr and Seerr are generated, and
each key is written into its app before the app first starts. You copy no key
by hand.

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
password and the oCIS admin password are generated.

**You'll know it worked when** Immich and oCIS each open their sign-in or
first-run page.

More: [media-sync stack](/docs/stacks/media-sync/).

## 11. automation

OpenClaw and its browser. It joins the lab's shared network (homelab-net) and
the console's automation link (`automation-net`), and reaches the
`downloaders` apps, so it comes last.

Fresh setup: set `HOMELAB_ROOT`, `CHROMIUM_ROOT` (the browser's data folder),
the tailnet pair (`TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN`), `HOST_IP`,
`GITHUB_ORG`, `DEFAULT_BRANCH` and `DEV_WORKTREE_NAME` (the coder agent's org,
target branch and your own worktree), `TELEGRAM_ALLOWED_USER_ID` (your Telegram user ID),
`TELEGRAM_ALERT_CHAT_ID` (where alerts go, usually the same),
`OPENCLAW_TOKEN_MINTED_DATE` (the day you made the Claude token) and
`GMAIL_ACCOUNTS` (the addresses the mail agent reads). The downloaders apps' API
keys and qBittorrent's login are shared values `downloaders` uses too, and the gateway
token is generated. The **Deploy missing** run waits only for these required values.

The tokens may stay empty: the Telegram bot token, the Claude token from
`claude setup-token`, the Google OAuth client and the GitHub token. The stack
deploys without them. Without the Telegram bot token, Telegram (OpenClaw's chat
interface) and sentinel alerts won't work until it's set; without the others,
the OpenClaw features that use them (Claude, Google, GitHub) won't work until
they are set.

Two of these can come from *Settings* instead of being typed. The stack can
pick a Telegram bot, which fills `TELEGRAM_BOT_TOKEN` and
`TELEGRAM_ALERT_CHAT_ID` together, and a Git credential, which fills
`GITHUB_PAT`. A pick takes effect on the next apply. Clearing the Telegram pick
leaves the chat ID empty too, and it is required, so the next apply needs a
value. See [Credentials](/docs/console/credentials/).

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
- **Sign OpenClaw in to ChatGPT** (optional), on the automation stack's ChatGPT
  sign-in card. It ticks itself once OpenClaw can use ChatGPT.
- **Sign each Gmail address in** for the mail agent, and **sign in to Kling**
  for the storyboard agent. These have no card: the link opens
  [openclaw's first-time setup](/docs/stacks/automation/openclaw/#first-time-setup).
  The console cannot see whether they are done, so they say *check yourself*.

## Last: take a backup

On a fresh setup, take a backup as soon as the values are in: *Settings* →
*Backups* → **Back up**. From that moment the console holds the only copy
of every value in the lab, generated secrets included. See
[backups](/docs/console/backups/).

## Upgrading an existing lab

For a lab deployed before defaults, generated secrets and provisioners. The
running apps keep their data. These steps keep the console's values in step
with what the apps already use.

Before you start:

- Check the NAS runs **Docker Engine 25 or later**: `docker version`. The media
  libraries' compose setting `recursive: writable` needs it.
- **Still running the `bootstrap` stack?** Move off it first, with its own
  checked steps: [moving off bootstrap](/docs/setup/move-off-bootstrap/). The
  steps below assume Portainer is installed by hand and Tailscale runs in
  `networking`.
- **Image versions need nothing from you in the console.** When the upgraded
  console first starts it adds every stack's `*_VERSION` values to the stacks
  it already holds, with the tags the lab runs; a version you already stored
  is kept. They reach Portainer with the stack's next apply.

### 1. Set these values in the console first

Do this before any stack redeploys, or the redeploy stops at the first value it
is missing.

- **media**: set `MEDIA_LIBRARIES` to one entry per folder you used, keeping
  the folder names the apps know, for example
  `Movies=/volume1/media/Movies;TV Shows=/volume1/media/TV Shows;Extra=/volume1/media-extra`.
  If you used a remote share, list `<REMOTE_SHARE_ROOT>/<name>` as an entry
  too (see the next step). Remove `MEDIA_ROOT` and
  `MEDIA_ROOT_EXTRA`. Jellyfin and Emby see the same `/media/<Name>` folders
  as before, so their libraries need no change.
- **media**: if `REMOTE_CIFS_TARGET` is set, move the remote share to the
  list. Set `REMOTE_SHARE_ROOT` to a new folder for the shares (for example
  `/volume1/remote`), which must not be the old folder or contain it, and
  `REMOTE_SHARES` to `<name>=<user>@<host>/media server`
  with the old `REMOTE_CIFS_USER` and `REMOTE_TAILSCALE_IP`, point the
  `MEDIA_LIBRARIES` entry that named the old folder at
  `<REMOTE_SHARE_ROOT>/<name>` keeping its name, then remove the three old
  values. After media deploys, unmount the old folder once, since the new
  helper leaves it bound until the NAS reboots. Media's README, "Upgrading from
  one remote share", has the steps and the command.
- **media**: if Jellyfin and Emby already have an admin, set
  `JELLYFIN_ADMIN_USER`/`JELLYFIN_ADMIN_PASSWORD` and
  `EMBY_ADMIN_USER`/`EMBY_ADMIN_PASSWORD` to it. Otherwise the provisioner
  reports `skipped: can't sign in` and changes nothing.
- **downloaders**: back up Seerr's config folder before it first runs,
  because Seerr converts it one way (the console adds `SEERR_VERSION` itself,
  see above). If Qui signed in through Authentik, set
  `QUI_OIDC_ENABLED=true`.
- **downloaders**: set `SONARR_API_KEY`, `RADARR_API_KEY`, `PROWLARR_API_KEY`,
  `BAZARR_API_KEY` and `SEERR_API_KEY` to the keys the apps already have
  (each app's **Settings → General**). If automation already holds them, the
  console takes automation's keys rather than generating new ones.
- **databases**: check that the stored `POSTGRES_PASSWORD` is the one Postgres
  really uses. It is locked once the stack is deployed.

#### Seerr's new name

Seerr's container, data folder and values were called `jellyseerr-jellyfin` and
`JELLYSEERR_*`; they are now `seerr` and `SEERR_*`. Ports do not change.

- The console renames the values it stores on its first start after the
  upgrade, in every stack, keeping secrets as secrets. The next apply of
  downloaders, networking and automation sends the `SEERR_*` names.
  An apply adds and updates Portainer's copy of a stack's environment but never
  removes from it, so Portainer keeps the old `JELLYSEERR_*` entries. Compose no
  longer reads them and the console does not show them; delete them in
  Portainer's stack editor if you want them gone.
- **Before downloaders deploys**, on the NAS: stop the Seerr container, back up
  `${HOMELAB_ROOT}/jellyseerr-jellyfin/config`, then move
  `${HOMELAB_ROOT}/jellyseerr-jellyfin` to `${HOMELAB_ROOT}/seerr`. Otherwise
  Seerr starts empty.
- **After the deploy**, change any link inside an app that points at
  `jellyseerr-jellyfin:<SEERR_CONTAINER_PORT>` (for example a Sonarr or Radarr connection or a
  webhook to Seerr) to `seerr:<SEERR_CONTAINER_PORT>`.
- Once upgraded, the console's store cannot be opened by an older console. To
  go back, restore a backup taken before the upgrade.

### 2. Deploy in this order

1. **console**: it makes its proxy secret on its first start.
2. **downloaders** and **databases**: their app ports become local-only, so
   only Caddy reaches them.
3. **networking**, applied from the console (next section).
4. **automation** and **media**.
5. **auth**, **media-sync** and **monitoring**.

### 3. Redeploy networking from the console

Between the console deploy and networking's, sign-in and changes through Caddy
(`:<CONSOLE_HTTPS_PORT>`) are refused, and so are apps guarded by the console's sign-in. Use
`http://<your-nas>:<CONSOLE_HOST_PORT>` meanwhile.

**Redeploy networking from its page in the console** (**Redeploy**, which
sends the console's values), not with Portainer's own redeploy.
Portainer keeps whatever environment it holds, so networking carries the
console's proxy secret only after the console has applied it once. After
restoring a backup made before this upgrade, apply networking again: such a
backup holds no secret, so the restored console makes a new one.

### 4. Check that the arr keys match

After downloaders deploys, read `docker logs downloaders_repo_sync`. For each of
Sonarr, Radarr, Prowlarr, Bazarr and Seerr it says the app's key *matches* the
console's or *differs* from it. The app keeps its own key either way. For one
that differs, set that key's shared value in the console to the app's own key
(its **Settings → General**); the console updates downloaders and automation.

### 5. Read the provisioners' logs

- `docker logs media_provisioner`: if Jellyfin's sign-in plugin was missing,
  the first run installs it and restarts Jellyfin once, which interrupts a
  stream in progress. `skipped: can't sign in` means the stored admin password
  is wrong: fix it and redeploy.
- `docker logs downloaders_provisioner`: a line
  `failed: existing link doesn't reach <app> (<host>:<port>)` means a link
  still points at the NAS address and a port that is now local-only. In the
  app, point it at the container name the line gives, for example
  `sonarr:<SONARR_CONTAINER_PORT>`, then redeploy. For `skipped: key refused` or
  `web user differs`, fix the stored value and redeploy.

### 6. Repoint links inside the apps

Settings an app keeps itself that still point at
`<NAS LAN address>:<port>` stop working once the ports are local-only. Change
each to the container name:

- Prowlarr's FlareSolverr proxy: `http://flaresolverr:<FLARESOLVERR_CONTAINER_PORT>`.
- Prowlarr's Sonarr and Radarr apps: `http://sonarr:<SONARR_CONTAINER_PORT>` and
  `http://radarr:<RADARR_CONTAINER_PORT>`, with Prowlarr itself as `http://prowlarr:<PROWLARR_CONTAINER_PORT>`.
- Bazarr's Sonarr and Radarr: `sonarr` port `SONARR_CONTAINER_PORT`, `radarr` port `RADARR_CONTAINER_PORT`.
- Seerr's Sonarr and Radarr servers: the same names and ports.
- Qui's qBittorrent: `http://qbittorrent:<QBITTORRENT_CONTAINER_PORT>`.

### 7. After the upgrade

- The first sign-in to the upgraded console asks for the code only: leave the
  username blank. Then fill in your username and email when it asks.
- Take a fresh console backup.
- Check that signing in to Seerr through Authentik still works.
- Reboot the NAS once and check that the libraries come back by themselves:
  `docker logs media_mount_helper`.
- Optionally set *Settings* → *General* → **Default deploy branch** to your
  deploy branch.
