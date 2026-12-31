---
title: First setup or restore
description: The two ways to bring the lab up, a first-ever setup and a rebuild from a backup, and how they differ.
sidebar:
  order: 3
---

Steps 1 and 2 of the [deploy order](/docs/setup/order/) are the same either
way: install Portainer by hand, then create the console once in Portainer,
claim it and connect Portainer. The two flows part at step 3. Either way the
NAS joins your tailnet once `networking` is up (step 6).

## Rebuild from a backup

Use this when you have a console backup, for example after losing the NAS or
moving to a new machine.

The backup is the console's whole database: every stack's values and the sets
each stack chooses, the people who can sign in,
groups, apps, homepages and their raw config, Git credentials, set kinds and
their sets, the alert bots, people, groups, servers, inboxes and routes, the console's settings, the sign-in log and the history. Restoring it
brings all of that back at once. Custom icons are files, not part of the
database, so they are not in it.

You need three things by hand:

1. **The Portainer admin login** (or an access token), for the *Connect to
   Portainer* side panel. You
   enter it once before the restore and once after, because the restored key
   belongs to the old Portainer.
2. **The backup repository's token**, to read the backup. A Git credential set
   stored in *Settings* → *Git credentials* works too.
3. **The backup's private key**, from your password manager, to open it.

Then:

1. In *Settings* → *Backups*, enter the repository and token under **Set up**.
   Pick a restore point, paste the private key (or **Load file**), and choose
   **Restore**.
   Backups go to `console/console-backup.enc` in the repository. A backup
   made by another console version is refused, never upgraded.
2. Sign in again, with the username and the authenticator (or recovery code)
   you used when that backup was taken.
3. Connect Portainer again.
4. Create the stacks from the console, in order: **Deploy missing**, in the
   Stacks list's header, does it in one run. Each stack starts with all its values already in place, and
   a stored secret is kept, so the apps keep their keys and links.

What is deployed does not change when you restore. Stacks change only when
you create, apply or redeploy them.

**Not in the backup:** app data (media, photos, databases) and sign-ins that an
app keeps in its own data folder, such as OpenClaw's sign-ins to outside
services. Back up the data folder separately if you want those to survive.

## First-ever setup

Use this when there is no backup. Most values do not exist yet, but you create
very few of them yourself:

| Kind of value | Where it comes from |
|---|---|
| Your data, media and download folders, the NAS's tailnet name and LAN address, admin emails | You type them: they are *required*. |
| Image versions (`*_VERSION`) | *Required*, with no default in compose: enter the tag to run in the console. Portainer's tag is picked when you install it by hand, and the console's Node version is in git (`site/Dockerfile`). |
| Ports, user IDs, time zone | *Required* too, except container ports (`*_CONTAINER_PORT`), which default to the image's port. Enter them in the console; the ports follow the [port scheme](/docs/setup/ports-and-access/). A missing one stops the deploy and names it. |
| Database and admin passwords, Authentik's secret key and bootstrap token, Grafana's single sign-on client id and secret (shared by `auth` and `monitoring`), the arr apps' API keys and Seerr's API key, qBittorrent's password | *Generated*: **Generate** in the key's **⋯** menu makes each one; the console never makes one on its own. Save them before the first deploy. |
| The database password, the arr keys, an app's port: any value more than one stack uses | Kept once in the console as a *shared value*, under one name, and used by every stack that needs it. |
| Other single sign-on client IDs and secrets | Created in Authentik once it is up. Optional until then. |
| Telegram or Discord bot token, Claude token, Google OAuth client | BotFather or the Discord developer portal (see [Make a Discord bot](/docs/console/alerts/#make-a-discord-bot)), `claude setup-token`, Google Cloud console. In *Settings* → *Alerts* → *Telegram* (or *Discord*), add yourself on **People**, the bot on **Bots** with its token, and an inbox on **Inboxes**; then build a named route (a name and an inbox) in *Settings* → *Alerts* → **Routes**, pick it on each stack's row for that kind of message, **Save**, and **Redeploy**, which fills the keys from pick → route → inbox → bot (see [Alerts](/docs/console/alerts/)). A GitHub token is a Git credential set, also for the coder agent, which asks which set each repository uses (see [Credentials](/docs/console/credentials/)). |

So the rhythm is:

1. Enter the required values for every stack, and press **Generate** on each
   generated one.
2. Open **Stacks** and choose **Deploy missing** in its header.
   It creates the stacks in order, waits for each
   stack's provisioner to set its apps up, and stops to name any value still
   missing. See
   [Deploy missing](/docs/setup/order/#steps-4-to-11-in-one-run-deploy-missing).
3. Do the sign-ins on its closing checklist.

Help along the way:

- **Each stack's repository has an `.env.example`**, a template listing every
  variable with a placeholder (never a value), with `# required` and
  `# generated` marks. It is the checklist of keys; the values go in the console.
- **Each value has a badge.** The console marks every value *required*,
  *generated* or *shared*, every value the compose file reads and the console
  has not saved as *Missing*. A missing
  value stops Apply and Redeploy, named. *Variables* in the menu counts the secrets
  left blank that would stop a deploy
  across the lab, and its *Secrets* kind says where each value comes from: a
  set the stack chooses (a Git credential included), or typed on the stack's
  page.
- **Make the backup key and set up the backup as soon as the values are in.**
  From then on the console holds the only copy of every value in the lab,
  generated secrets included, and backs it up by itself.
