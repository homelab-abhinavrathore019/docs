---
title: What you need
description: The machine, accounts and repositories to have ready before you start.
sidebar:
  order: 1
---

Have these ready before step 1 of the [deploy order](/docs/setup/order/).

## A machine

- A NAS or Linux machine with **Docker and Docker Compose**. The guides call
  it `<your-nas>`.
- One folder on it for all app data, for example `/volume1/docker`. Every stack
  calls this `HOMELAB_ROOT`.
- Enough disk for your media, photos and databases.
- A browser on the same home network for the first steps. Until the NAS
  joins your tailnet, you reach it over the LAN.

## A Tailscale account

- A tailnet of your own. The guides call its name `<your-tailnet>`, so the NAS
  ends up at `<your-nas>.<your-tailnet>.ts.net`.
- In the Tailscale admin console, turn on **MagicDNS** and **HTTPS
  certificates**. Caddy serves every app with a Tailscale certificate.
- Tailscale on every device you will use the lab from.

## A GitHub organisation

- An organisation (or account) you own, called `<your-org>` here, holding
  **one repository per stack**: `console`, `databases`, `auth`,
  `networking`, `monitoring`, `media`, `downloaders`, `media-sync`,
  `automation`.
- **A deploy branch** in every repository that Portainer watches. The guides
  call it `<deploy-branch>`. Pushing to it redeploys that stack.
- If the repositories are private, a **GitHub token** that can read them. You
  give it to the console as a [Git credential set](/docs/console/credentials/).
- **One more private repository for backups**, not one of the stacks, and a
  fine-grained token with *Contents: write* on that repository only. See
  [backups](/docs/console/backups/).

## Things to keep safe

- **An authenticator app** (any TOTP app) on your phone or computer. It is how
  you sign in to the console.
- **A password manager** for the console's recovery code and the backup's
  private key. The console shows the private key once and never stores it.
  Lose it and the backups cannot be opened.

## Accounts some stacks need

Only for the stacks that use them. Each stack's page lists its values.

- Optionally, a Telegram bot token from BotFather, for alerts and for chatting
  with OpenClaw, and your Telegram user id (from @userinfobot). In the
  console's *Settings* → *Alerts* → *Telegram*, add yourself on **People**, the
  bot on **Bots** and an inbox on **Inboxes**, then build a named route (a
  name and an inbox) in *Settings* → *Alerts* → **Routes** and pick it on
  each stack's row for that kind of message. **Save**, then **Redeploy** fills
  the keys from pick → route → inbox → bot. See
  [Alerts](/docs/console/alerts/).
- Or, instead of Telegram or beside it, a Discord bot from the Discord
  developer portal, a server it is invited to, and your Discord user id. See
  [Make a Discord bot](/docs/console/alerts/#make-a-discord-bot).
- For [automation](/docs/stacks/automation/): a Claude token made with
  `claude setup-token`, and optionally a Google OAuth client. For the `coder`
  agent, a fine-grained GitHub token for the repositories it may work in,
  saved as a [Git credential set](/docs/console/credentials/#repos-the-coder-agent-works-in);
  the agent asks which set to use for each repository.
