---
title: openclaw
description: The AI agent gateway. You talk to its agents in Telegram, in Discord or in its web interface.
sidebar:
  order: 1
---

## What it does

OpenClaw runs AI agents on your NAS and connects them to Telegram or Discord,
answering only the people you choose. It uses your Claude subscription, your ChatGPT subscription, or both:
`AI_PROVIDERS` says which. It never uses API keys. It has a web interface too, for
chatting with the agents and checking their state.

Inside the same container runs `ai-auth`, which watches each enabled sign-in and
warns you on Telegram or Discord before one breaks. See [AI sign-ins](#ai-sign-ins).

### The agents

| Agent | What it does for you |
|---|---|
| `arr` | Answers "what's downloading?" and "is that film in yet?" by reading Sonarr, Radarr, Prowlarr, Bazarr, qBittorrent and Seerr. It only looks; it never changes anything. |
| `mail` | Reads your Gmail accounts and gives you a digest of what matters. It can read but never send. |
| `storyboard` | Turns your ideas into images and short videos with Kling. |
| `coder` | Writes code in your repositories, runs the tests and opens pull requests. It can use the shared [Chromium](/docs/stacks/automation/chromium/) browser. |

The default model comes from the enabled providers, Claude first. A disabled
provider's models are not offered. In the chat, `/model` shows or switches the model
for the current conversation. The `main` agent owns the sign-ins and answers any
message no other agent takes.

## Reach it

- Web interface: `https://<your-nas>.<your-tailnet>.ts.net:<OPENCLAW_HTTPS_PORT>`, after signing in
  with your console account (your persona's group must have OpenClaw in its
  apps). It asks for the gateway token (`OPENCLAW_GATEWAY_TOKEN`) the first
  time.
- Telegram or Discord: message the bot of the inbox behind the route
  automation picks for `OPENCLAW_CHAT_SEND`, from an account in that inbox's
  Answers messages from. See [Chat and messages](#chat-and-messages) and
  [Discord](#discord).
- The gateway is also published on the LAN at `http://<your-nas>:<OPENCLAW_HOST_PORT>`.

## Before you deploy

Core:

- `OPENCLAW_HOST_PORT` (required, for example `59789`): the gateway's port. A shared value,
  used by `networking` too.
- `OPENCLAW_GATEWAY_TOKEN` (generated): a long random secret: press **Generate** in its **⋯** menu, or type one. It
  locks the gateway and the web interface; reveal it in the console when the web
  interface asks for it.
- `AI_PROVIDERS` (required · may be saved blank): which subscriptions OpenClaw uses,
  as a comma list of `anthropic` (Claude) and `openai` (ChatGPT), for example
  `anthropic,openai`. On automation's page it opens a panel with one switch per
  provider; the **On** switches in **Settings → AI sign-ins** edit the same value.
  A provider left out is never checked, never alerted on, and its models are not
  offered. With every switch off, **Save** stores it blank and the row shows
  *None*: OpenClaw starts with no provider and can't reply until you turn one on.
- `CLAUDE_CODE_OAUTH_TOKEN` (required while Claude is on, see
  [Optional agents](#optional-agents)): your Claude subscription token. Set it in
  **Settings → AI sign-ins** (see [Sign in to Claude](#sign-in-to-claude)); it is the
  same automation value. It lasts about a year.
- `CLAUDE_CODE_OAUTH_TOKEN_DATE` (required while Claude is on): the day you made that
  token. It is a date box: click it for a calendar, or type the day; it is stored as
  `YYYY-MM-DD`. `ai-auth` uses it to warn you about 30 days before the token runs out.
  Left blank, that warning cannot come.
- `OPENCLAW_AI_AUTH_CONTAINER_PORT`: the port `ai-auth` listens on inside the
  container. It has a default, so you rarely change it. The console reaches `ai-auth`
  on it over the automation link.
- Telegram and Discord: nothing to type. The three kinds of message automation reads are
  rows on its page, each picking a named route (a name and an inbox, built in
  **Settings** → **Alerts** → **Routes**). **Save** stores the picks, and each
  Redeploy fills their keys from pick → route → inbox → bot. See
  [Chat and messages](#chat-and-messages).
- Owners: nothing to type either. Tick **Owner** beside yourself (and anyone
  else who should own OpenClaw) in the chat inbox's Answers messages from, in
  **Settings** → **Alerts** → **Telegram** (or **Discord**) → **Inboxes**.
  Each person there is a person on that app's **People** tab: a name and a
  Telegram id such as `123456789` (ask @userinfobot for yours), or a Discord
  id such as `123456789012345678` (Developer Mode, then *Copy ID*). Only owners get owner-only
  commands (such as `/model -a`); Redeploy sends their ids as
  `OPENCLAW_CHAT_SEND_OWNERS`. With nobody ticked, OpenClaw still chats, and
  its log says once that owner-only commands are off.
- `PUID`, `PGID`: the NAS user and group the container runs as.
- `TZ`: your time zone. `HOMELAB_ROOT`: the folder on the NAS that holds app data.

For the `arr` agent (the downloaders apps, by container name and container port;
each `*_CONTAINER_PORT` is a shared value with downloaders):

- `SONARR_HOST`, `SONARR_CONTAINER_PORT`, `SONARR_API_KEY`
- `RADARR_HOST`, `RADARR_CONTAINER_PORT`, `RADARR_API_KEY`
- `PROWLARR_HOST`, `PROWLARR_CONTAINER_PORT`, `PROWLARR_API_KEY`
- `BAZARR_HOST`, `BAZARR_CONTAINER_PORT`, `BAZARR_API_KEY`
- `SEERR_HOST`, `SEERR_CONTAINER_PORT`, `SEERR_API_KEY`
- `QBITTORRENT_HOST`, `QBITTORRENT_CONTAINER_PORT`, `QBITTORRENT_WEBUI_USER`, `QBITTORRENT_WEBUI_PASSWORD`

None of these is typed by hand, though each is required. The hosts are the
container names (`sonarr`, `radarr`, `prowlarr`, `bazarr`, `seerr`,
`qbittorrent`) and the ports the same `*_CONTAINER_PORT` value downloaders
holds for each app, all shared values downloaders holds too.
The five API keys, Seerr's included, and qBittorrent's user name and password are
shared values the downloaders stack uses too, generated once with **Generate**. On this stack they
read **Shared value**, their link icon filled; **Edit `<name>`** in that icon's
menu opens the shared value.

For the `storyboard` agent (optional):

- `KLING_CLI_VERSION`: the `@klingai/cli-global` release built into the image.
  Filling it turns the agent on; leave it blank if you don't use Kling: see
  [Optional agents](#optional-agents).

For the `mail` agent (optional; on while `GMAIL_DIGEST_SEND` has a route, and
then all three values are required, see [Optional agents](#optional-agents)):

- `GOGCLI_VERSION`: the gog CLI release built into the image.
- `GOG_CLIENT_SECRET_JSON`: an OAuth client of your own from the Google Cloud console
  (a Desktop app with only the Gmail API turned on). Paste the JSON as it is, into its
  box of several lines. Publish its consent screen to "In production", or the sign-in
  expires every week.
- `GMAIL_ACCOUNTS`: the Gmail addresses to
  summarise, one per line. Each line is checked as an email address when you save.

### Optional agents

Some of OpenClaw is optional, in **parts**. Each part is switched on by
something you already choose; you never pick parts in a list of their own.
While a part is off, its values may stay blank and the rest of OpenClaw
deploys and runs as usual.

| Part | On while | Needs while on | What off means |
|---|---|---|---|
| `anthropic` | `AI_PROVIDERS` has `anthropic` (Claude is on) | `CLAUDE_CODE_OAUTH_TOKEN`, `CLAUDE_CODE_OAUTH_TOKEN_DATE` | No Claude models. |
| `openai` | `AI_PROVIDERS` has `openai` (ChatGPT is on) | nothing | No ChatGPT models. |
| `storyboard` | `KLING_CLI_VERSION` is filled | `KLING_CLI_VERSION` | No Kling CLI in the image, no Kling skill, no `storyboard` agent. |
| `mail` | `GMAIL_DIGEST_SEND` has a route | `GOGCLI_VERSION`, `GOG_CLIENT_SECRET_JSON`, `GMAIL_ACCOUNTS` | No `mail` agent and no daily Gmail digest. |

**On automation's page:**

- **A part's values are required only while the part is on.** Then they show
  `*`, count as *Missing* when empty, and hold **Redeploy**, like any required
  value. Their ⓘ says *Required while part `<part>` is on: `<switch>`. It is on
  now, so the deploy stops without it.*
- **While the part is off**, they carry the mark *Needed only by part
  `<part>`*, whose reason says what turns the part on. They are never
  *Missing*, and a value never saved is sent **blank** at Redeploy, so
  Redeploy goes through.
- The page follows what you change, before **Save**: turning Claude on in
  `AI_PROVIDERS` makes Claude's token and date required at once; turning it
  off clears that. Picking a route for `GMAIL_DIGEST_SEND` makes the three
  gog values required; picking **None** clears them. A route counts as on
  only when it really sends (its bot has a token).
- If a part's manifest (below) cannot be read, the page says *A part manifest
  could not be read*, names the file and why, and adds: *Its keys are asked
  for as the compose file reads them until it is fixed in git.* Other stacks
  are not affected.

**In OpenClaw:**

- OpenClaw's log says which part is off and why, one line each, for example
  `[entrypoint] Optional part mail is off: GMAIL_DIGEST_SEND has no route
  (GMAIL_DIGEST_SEND_TOKEN is blank)`. A part that is on with a value blank
  is skipped, and the log names the value:
  `[entrypoint] Optional part storyboard is on but KLING_CLI_VERSION is blank:
  skipped`.
- Turning a part off after using it removes it on the next start: its agent
  and scheduled jobs (the Gmail digest) are deleted, and its skill is turned
  off. Your Kling and Gmail sign-ins stay in OpenClaw's data folder on the
  NAS, so turning it back on needs no new sign-in.
- The `arr` agent is not optional: its values are shared values the
  `downloaders` stack holds, always filled.

**Where parts are defined.** Each part is one small JSON file, a *manifest*,
in automation's repository under `openclaw/parts/` (`mail.json` and so on): the
part's name, its switch, and the values it needs. OpenClaw reads them at every
start; the console reads the same files from the stack's branch, beside the
compose file. A switch is one of three: a route picked for a kind of message
(`{ "route": "GMAIL_DIGEST_SEND" }`), a list value holding an item
(`{ "list": "AI_PROVIDERS", "has": "anthropic" }`), or a value being filled
(`{ "filled": "KLING_CLI_VERSION" }`). Adding a part is its code and one
manifest; the folder's `README.md` gives the format.

For the `coder` agent:

- **Name the repository in the message**, as `owner/repo` or its GitHub address,
  with the task. The agent clones it, reads the repository's own default
  branch from GitHub, works in a worktree of its own named for the task
  (`agent-<task>`), pushes a branch, and replies with the pull request into
  that default branch. It never touches a worktree it did not make. There is
  no organisation, branch or worktree name to set on the stack.
- **It tidies up by itself**, at start and once a day: a worktree whose pull
  request is merged or closed is removed with its local branch (one holding
  changes never committed is kept), and a repository with no worktree left
  that has gone 30 days unused is removed. OpenClaw's log names each one.
- **Which credential pushes** is not a value here. The agent asks the console
  for the [Git credential set](/docs/console/credentials/#repos-the-coder-agent-works-in)
  mapped to the repository, on every clone, fetch and push. The first time, it
  asks you in the chat which saved set to use. Give each set a fine-grained
  GitHub token limited to the repositories it is for, with access to contents
  and pull requests only.
- **Only the console's credential is used.** Any other Git credential helper in
  the container is ignored, so no token is stored on disk.
- **When the console refuses** (HTTP 403), the agent's error line names the
  console's reason, such as `not-openclaw` (see
  [who is answered](/docs/console/credentials/#repos-the-coder-agent-works-in)).
- **After changing `OPENCLAW_HOST`**, **Redeploy** automation before Git works
  again: the console answers only the container with that name.
- The **Git** group:
  - `GIT_AUTHOR_NAME`: optional. The name on the agent's commits. Blank is
    `openclaw-coder`.
  - `GIT_AUTHOR_EMAIL`: optional. The email on the agent's commits. Blank is
    `openclaw-coder@homelab.invalid`. It need not be a real mailbox: an address
    on a domain you control, or one ending `.invalid`, keeps the agent's
    commits apart from yours.
- The **Console** group: `CONSOLE_HOST` (the console's container name, its alias
  on the automation network) and `CONSOLE_CONTAINER_PORT` (the port it listens
  on inside its container). The agent asks for credentials there; both are
  shared values the console stack holds.

## Chat and messages

Automation reads three kinds of message. Each is a row on automation's page
that picks a named route: build the route (a name and an inbox) in
**Settings** → **Alerts** → **Routes**, pick it on the kind's row (or use
**Add route…** there), **Save**, and **Redeploy**. Redeploy fills the kind's
keys from pick → route → inbox → bot. See [Alerts](/docs/console/alerts/).
Each kind follows its own route, so one can be on Telegram and another on
Discord; OpenClaw then runs both at once.

| Kind | What it is | Keys |
|---|---|---|
| `OPENCLAW_CHAT_SEND` | where you talk to the agents, and whose messages it answers | `OPENCLAW_CHAT_SEND_*` |
| `GMAIL_DIGEST_SEND` | the `mail` agent's daily digest | `GMAIL_DIGEST_SEND_*` |
| `SIGNIN_ALERTS_SEND` | `ai-auth`'s warnings (see [Alerts](#alerts)) | `SIGNIN_ALERTS_SEND_*` |

### `OPENCLAW_CHAT_SEND` is an inbox

The inbox of the route `OPENCLAW_CHAT_SEND` picks decides everything about the chat:

- **Its bot** is the one OpenClaw listens on.
- **The inbox's Answers messages from** is OpenClaw's allow list. The people ticked **Owner** in it own OpenClaw's
  owner-only commands.
  Anyone on the list can ask the agents to read your Gmail, or ask the `coder`
  agent to push to a repository with the Git credential mapped to it, and
  answer its question about which set to map, so list only people you trust.
- **The inbox's Sends to** is where OpenClaw answers. A person: direct chats only. A group
  (such as `-1001234567890`): that group too, for the same people, and direct
  chats keep working. A group and a topic: OpenClaw answers in that topic.
  On Discord, a server and its channel work the same way (see
  [Discord](#discord)).
- **Its answers** setting says whether OpenClaw answers every message in the
  group or channel, or only when tagged.

The bot token is never written to disk: OpenClaw's config names it, and reads
it from the container's environment at start. An inbox's **Sends to** that is not a chat id,
a topic without a group or that is not a whole number from 1, an answers
value other than `every` or `tagged`, or an allowed or owner id that is not
all digits turns the chat off, exactly as with no route: OpenClaw logs one
line naming the key, such as
`[entrypoint] no route configured: OPENCLAW_CHAT_SEND is off (OPENCLAW_CHAT_SEND_TO is not a chat id)`,
and keeps starting.

### `GMAIL_DIGEST_SEND`

The digest goes where its route's inbox sends (the inbox's **Sends to**), through that inbox's
bot. On every start, the digest job is pointed at the route, so a changed
route needs only a **Redeploy**. With no route, the job is removed.

### No route

A kind with no route is off. OpenClaw keeps working and logs one line for it,
for example
`[entrypoint] no route configured: GMAIL_DIGEST_SEND is off (GMAIL_DIGEST_SEND_TO is blank)`.
With `OPENCLAW_CHAT_SEND` set to **None**, the agents still answer in the web interface.

## Discord

Make the bot first, as in
[Make a Discord bot](/docs/console/alerts/#make-a-discord-bot): Message
Content Intent on, invited to your server with **View Channels** and **Send
Messages**. Then add it, your people, your server and its channel, and an
inbox in **Settings** → **Alerts** → **Discord**, and point a route at that
inbox. Every Discord id is 17 to 20 digits.

- **Chat** (`OPENCLAW_CHAT_SEND`). An inbox that sends to a person: OpenClaw
  answers direct messages only. An inbox that sends to a server's channel:
  OpenClaw also answers in that one channel, to the same people, every
  message or only when tagged, as the inbox says. Direct messages keep
  working. Anyone not in the inbox's Answers messages from gets nothing,
  even in the server. Owners are the people ticked **Owner**, as on Telegram.
- **Gmail digest** (`GMAIL_DIGEST_SEND`). Posted to the inbox's channel, or
  sent to its person as a direct message. When its bot is not the chat's
  bot, OpenClaw gives the digest its own Discord account, which only sends.
- **Sign-in alerts** (`SIGNIN_ALERTS_SEND`). `ai-auth` posts to the inbox's
  channel, or opens a direct message with its person and posts there. It
  does not go through the OpenClaw gateway.
- **A direct message needs a shared server.** The bot can message a person
  only when the two share a server.
- **The first start with Discord needs the network.** Discord support is a
  plugin OpenClaw installs the first time a route picks Discord, at
  OpenClaw's own version, and keeps in its data folder. A new OpenClaw
  version installs its own plugin again at start, so it needs the network
  again. The log then says
  `[entrypoint] Discord plugin installed (@openclaw/discord@<version>)`. If the
  install fails, Discord stays off with one warning,
  `[entrypoint] WARNING: could not install the Discord plugin (@openclaw/discord@<version>): Discord is off. OpenClaw said: …`,
  and Telegram keeps working. Redeploy once the NAS can reach the internet.
- **If the Discord settings cannot be written.** So that someone removed
  from an inbox can never keep chatting on the last start's list:
  - With a Discord plugin installed (even an older one, after a failed
    update), a failed write of the Discord users stops the container, and
    Telegram with it:
    `[entrypoint] FATAL: could not write the Discord users (see the error above) — fix it in the console and redeploy.`
  - With no Discord plugin installed, nobody can chat on Discord, so it only
    warns and start-up goes on:
    `[entrypoint] WARNING: could not write the Discord users (see the error above): no Discord plugin is installed, so nobody can chat there`.
  - A failed write of the Gmail digest's own Discord account only warns, and
    the digest is not sent:
    `[entrypoint] WARNING: could not write the Gmail digest's Discord account (see the error above): the digest is not sent`.
- **When Discord refuses.** The log shows Discord's own answer, and the
  service keeps running. For example
  `[ai-auth] alert for <provider> not sent, will try again: Discord answered 403 to the post in channel <id>: {"message": "Missing Access", "code": 50001}`.
  `Missing Access` (code 50001): the bot is not in that server or cannot see
  the channel. `Missing Permissions` (code 50013): it can see the channel but
  may not post there.
- **Ids of the wrong shape** turn that kind off with one line, as with no
  route, such as
  `[entrypoint] no route configured: GMAIL_DIGEST_SEND is off (GMAIL_DIGEST_SEND_TO is not a Discord id)`.

## First-time setup

1. Deploy the stack and wait for the container to show **healthy**. The first start
   takes several minutes.
2. Route `OPENCLAW_CHAT_SEND` to an inbox (see [Chat and messages](#chat-and-messages)),
   **Redeploy**, then message that inbox's bot in Telegram or Discord. It
   should answer.
3. **Sign in to the AI subscriptions** in the console, in **Settings → AI sign-ins**:
   [Sign in to Claude](#sign-in-to-claude) and, if OpenClaw should use it,
   [Connect ChatGPT](#connect-chatgpt).
4. **mail agent** (if on): each Gmail address needs a one-time browser sign-in
   before the digest can read it.
5. **storyboard agent** (if on): Kling needs a one-time browser sign-in.

The ChatGPT, Gmail and Kling sign-ins are kept in OpenClaw's own data folder on the NAS.
They are not in git and not in the console backup, so a rebuild without that folder
means signing in again.

## Check it works

- In Portainer, `openclaw` shows **healthy**.
- The web interface loads after the console's sign-in, and its chat stays
  connected.
- The chat inbox's bot answers you in Telegram or Discord, and ignores any
  account not in its Answers messages from.
- `/model status` in the chat shows the model in use.
- In the console, **Settings → AI sign-ins** shows each enabled provider as
  **Signed in**. **Check** asks OpenClaw again.

## AI sign-ins

`ai-auth` runs inside the `openclaw` container. It is not a container of its own. It
checks each enabled provider through OpenClaw's own commands: the status comes from
the gateway's models probe.

- **Claude** uses the fixed token from `claude setup-token`. It lasts about a year and
  does not renew itself. `ai-auth` warns you about 30 days before it runs out, counted
  from `CLAUDE_CODE_OAUTH_TOKEN_DATE`.
- **ChatGPT** uses a sign-in stored inside OpenClaw, which renews itself.

### Alerts

`ai-auth` sends one message, on Telegram or Discord as the route's inbox says, each time a sign-in OpenClaw was using breaks:
expired, expiring (under 30 days left), or sign in again. If the same bad state lasts
24 hours, it sends again. It sends to the inbox of the route `SIGNIN_ALERTS_SEND`
picks, through that inbox's bot, so alerts still arrive while the OpenClaw gateway is
down. With no route it sends nothing, and logs
`[ai-auth] no route configured: SIGNIN_ALERTS_SEND is off (…)`. A disabled provider is
never alerted on, and neither is one that was never signed in: *Not signed in* sends
nothing, and signing in for the first time sends nothing either.

### In the console

**Settings → AI sign-ins** (in the *Connections* group) is where you sign in to
the AI subscriptions. It has one row for Claude and one for ChatGPT. Each row has:

- **On**: a switch that edits `AI_PROVIDERS`, the same value the switches on
  automation's page edit. **Save** stores it; it reaches OpenClaw at the next
  **Redeploy** of automation. All off is allowed: it saves blank.
- A status: *Signed in* (green); *Expiring in N days*, *Expired* or *Sign in again*
  (red: a sign-in in use that broke); *Not signed in* (never connected) or *At its
  limit* (amber, no alert); *Not checked* or *Off* (grey); or *Could not check* (red).
- **Check**: asks OpenClaw for the status now.
- Open the row to sign in: for Claude, the token form; for ChatGPT, **Connect**
  (both below).

One line names the inbox sign-in alerts go to (*SIGNIN_ALERTS_SEND go to Lab
chat.*), or says *SIGNIN_ALERTS_SEND go nowhere: automation picks no route for them.*,
with **Pick route**, a link to automation's page. It shows even while OpenClaw
cannot be asked.

When OpenClaw cannot be asked (automation is not deployed yet, or has no gateway
token), one grey line at the top says why, with a link to automation's page. A real
error from OpenClaw shows once, in red, with its message.

The **AI sign-ins** row in Settings turns red only when an enabled provider's sign-in
broke (expired, expiring or sign in again), never for one not signed in yet.

### Connect ChatGPT

1. Enable ChatGPT in **Settings → AI sign-ins**, **Save**, then **Redeploy**
   automation. Until then **Connect** says *Save first* or *Redeploy automation first*.
2. Click **Connect**. It runs `openclaw models auth login --provider openai
   --device-code` and shows a code and a link.
3. Open the link on any device, sign in to ChatGPT and enter the code. The row turns
   **Signed in** once OpenClaw can use it.

### Sign in to Claude

The first time, and again about once a year when `ai-auth` warns you:

1. Run `claude setup-token` on any computer with a browser (it needs a Pro, Max, Team
   or Enterprise plan).
2. In the console, open **Settings → AI sign-ins** and click the Claude row.
3. Paste the token into **Setup token**, and pick the day you ran it in **Made on**.
4. **Save**. The token and the day are stored as automation's
   `CLAUDE_CODE_OAUTH_TOKEN` and `CLAUDE_CODE_OAUTH_TOKEN_DATE`, like every other value.
5. **Redeploy** automation. A new token takes effect only then.

The form shows what is saved: the token is saved (it is never shown), the day it was
made and the days left of its year; or that no token is saved yet. It works whether
Claude is switched on or not; with Claude off its status stays *Off*.

## Image versions

Everything OpenClaw's image installs that has a version is pinned, so a
rebuild is repeatable:

- `OPENCLAW_NODE_VERSION`, the Node base image tag, and `OPENCLAW_VERSION`, the
  npm `openclaw` package, are automation values set **in the console**. Compose
  has no fallback for either, so the stack refuses to deploy without them.
  OpenClaw needs Node 24.16 or newer.
- `GOGCLI_VERSION` (gog, checked against that release's checksums) and
  `KLING_CLI_VERSION` (the Kling CLI) are automation values too. Blank, the image
  is built without that CLI and its agent is off (see
  [Optional agents](#optional-agents)).

To update OpenClaw or its Node base:

1. Read the release notes, and the Node range OpenClaw asks for
   (`npm view openclaw@<version> engines`).
2. Build it locally with the new values
   (`docker build --build-arg OPENCLAW_NODE_VERSION=<tag> --build-arg OPENCLAW_VERSION=<version> -t openclaw-check automation/openclaw`)
   and run `automation/openclaw/skills/run-tests.sh` and
   `automation/openclaw/tests/run-tests.sh`. Remove the test image after.
3. In the console, open **automation**, set the new values, **Save**, then
   **Redeploy**.
4. Check the version OpenClaw reports in its log. If it is still the old one,
   the image was reused and the change has not shipped.

To update gog or the Kling CLI, set its new version in the console, **Save**, then
**Redeploy**. Check for a newer OpenClaw
roughly monthly, or when a security advisory appears.

## Good to know

- To renew the Claude token, see [Sign in to Claude](#sign-in-to-claude).
- OpenClaw's own image is built from `OPENCLAW_NODE_VERSION` (its Node base) and
  `OPENCLAW_VERSION` (the openclaw package), both set in the console. Changing one
  may not rebuild the image: a redeploy can start the image already built. After
  changing either and applying with **Redeploy**, check the version OpenClaw
  reports in its log; if it is still the old one, the change has not shipped.
- Which model each agent uses is set in the automation repository. To move an agent to
  ChatGPT, enable and connect ChatGPT first, then change that agent's model there and
  push.
- `ai-auth` is built for OpenClaw 2026.12.22. Before moving `OPENCLAW_VERSION` on,
  check that the AI sign-ins still show their status.
