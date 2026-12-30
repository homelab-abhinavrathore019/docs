---
title: Alerts
description: The Telegram and Discord bots, people, groups, servers, inboxes and routes in Settings, how to make a Discord bot, and how each stack picks a route for every kind of message it makes.
sidebar:
  order: 7
---

*Settings* → **Alerts** holds the building blocks for every message the lab
sends: sign-in alerts, Grafana alerts, the daily Gmail digest, and your chat
with OpenClaw. Each stack then picks, on its own page, the route each of its
kinds of message goes to.

It is built in levels, each one using the level above:

```
Settings → Alerts
├─ Telegram          one row per messaging app
│   ├─ Bots          name, token
│   ├─ People        name, Telegram id
│   ├─ Groups        name, Group id, topics
│   └─ Inboxes       a bot, Sends to, Answers messages from, how it answers
├─ Discord
│   ├─ Bots          name, token
│   ├─ People        name, Discord id
│   ├─ Servers       name, Server id, channels
│   └─ Inboxes       a bot, Sends to, Answers messages from, how it answers
└─ Routes            a name and an inbox

Stack page
└─ one row per kind of message → a route, or None
```

There are two apps, **Telegram** and **Discord**, each a row of its own with
the same four tabs, in that app's own words. Another app, such as WhatsApp,
would be one more row.

## Settings → Alerts → Telegram

The **Telegram** row (`#settings/telegram`) opens a side panel with four
tabs, **Bots**, **People**, **Groups** and **Inboxes**. Each tab is a list
with its own button: **Add bot**, **Add person**, **Add group** or **Add
inbox**. Opening or adding one
opens its form in a second panel on top. Creating, editing and deleting ask
for a code from your authenticator, and every outcome is said in a toast.

### People

A person is someone an inbox sends to, or whose messages OpenClaw answers.

- a **name**, as the console shows them, such as "Me";
- their **Telegram id**, a number such as `123456789`. Get yours from
  @userinfobot in Telegram.

### Groups

A group is a Telegram group chat the bots post in, saved once so every
inbox can pick it by name:

- a **name**, yours to choose, such as "Lab team";
- its **Group id** on Telegram, which starts with `-100`, such as
  `-1001234567890`. No two groups can share one;
- its **Topics**, if the group has any: each a name ("Alerts") and its
  **Topic number** in the group (a whole number from 1, such as `4`), in
  your order. Drag a topic by its grip, remove it with its ×, add one with
  **Add topic**. No two topics can share a name or a number.

The list, headed **Group** and **Group id**, shows each group's name, how
many topics it has, its id, and the inboxes sending to it. Changing a group's id or a topic's number is picked
up by every inbox that uses it.

### Bots

A bot is what sends. Make it with @BotFather in Telegram, then **Add bot**:

- a **name**, yours to choose, such as "Lab alerts";
- its **token**, from BotFather. It is stored once and never shown again; the
  list shows only a short fingerprint, so you can see a replacement landed.
  Leave it blank when editing to keep the stored one.

A bot holds no chat of its own, and there is no default bot. A bot is used
only through the inboxes that name it.

### Inboxes

An inbox is where a bot posts messages. **Add inbox** asks for:

- a **name**, unique within Telegram, such as "Lab chat" or "Ops";
- a **bot**, the one that sends and listens here;
- **Sends to**, where the bot posts messages, picked from two lists:
  **Chats** (your saved people, for a direct chat), ending with **Add
  chat…**, and **Groups** (your saved groups), ending with **Add group…**.
  Nothing is typed in;
- **Topic**, shown once a group is picked: **None** for the whole group (the
  default), one of the group's topics, or **Add topic…**;
- **Answers messages from**: people (never groups), in your order (drag to reorder), added
  from the box that reads **+ Add a person…**. It may be nobody. Only a chat
  agent such as `OPENCLAW_CHAT_SEND` uses it; alerts ignore it. Each person
  has an **Owner** tick: tick any number of them, or none, for the people
  who may use the agent's owner-only commands. Removing a person removes
  their tick;
- **answers**: every message, or only when tagged (the default). Again, only
  for an inbox people chat in.

The list shows each inbox's name and, under it, only when it answers:
"answers when tagged" or "answers every message".

The form shows the bot, people, groups and topics by name but stores them by
id, so renaming one changes nothing else.

### Adding the level above from a picker

Every picker that needs a bot, a person, a group or server, a topic or
channel, an inbox or a route is the same dropdown: **None** (where nothing is
allowed), the items, then, under a rule, an action to add one: **Add bot…**,
**Add chat…**, **Add group…**, **Add topic…**, **Add person…**, **Add
server…**, **Add channel…**, **Add inbox…** or **Add route…**. With nothing to pick yet it is still that dropdown: it opens to
**None** (where None is allowed) and the Add action, with no line or button
beside it.

The action opens that thing's own form in a side panel on top of the one
you are in. **Add chat…** and **Add person…** open the Add person form;
**Add topic…** opens the picked group's form with a new topic ready to fill
in. **Save** closes it and picks the new item, keeping the rest of
what you typed. **Cancel** changes nothing. You are never taken to another
screen.

### Deleting

Nothing in use can be deleted. Delete is greyed, and hovering it names what
uses it:

- a bot an inbox talks through;
- a person an inbox names, in its Sends to or Answers messages from;
- a group or server an inbox sends to; in its form, a topic or channel an
  inbox sends to keeps its × greyed the same way;
- an inbox a route uses;
- a route a stack picks.

Change those first.

## Settings → Alerts → Discord

The **Discord** row (`#settings/discord`) works exactly like Telegram's, in
Discord's words: **Bots**, **People**, **Servers** and **Inboxes**. The
console never talks to Discord itself; it only keeps what you type.

Discord's ids are long numbers, 17 to 20 digits, such as
`123456789012345678`. Turn on *Developer Mode* in Discord (*User Settings* →
*Advanced*), then right-click a person, a server or a channel and pick *Copy
ID*. An id with anything but digits is refused as you type it; one too short
is refused once you leave its box, or when you press **Create**. The field
says why, and nothing is saved until it is fixed.

- **Bots**: a name and the bot's **token**, from the Discord developer
  portal, kept secret like a Telegram bot's.
- **People**: a name and their **Discord id**.
- **Servers**: a name, the **Server id**, and its **Channels**, each a name
  and its **Channel id**, in your order. No two servers can share an id, and
  no two channels of one server a name or an id.
- **Inboxes**: as Telegram's, in Discord's words: **Sends to** lists
  **People** (ending with **Add person…**) and **Servers** (ending with
  **Add server…**). A Discord bot cannot post to a whole
  server. Once a server is picked under **Sends to**, its **Channel** pick has
  no **None**: pick one of its channels (or **Add channel…**). Until you do,
  **Create** waits, saying "Pick one of the server’s channels."

### Make a Discord bot

Do this once in Discord, before adding the bot in the console.

1. Open the [Discord developer portal](https://discord.com/developers/applications)
   and choose **New Application**. Give it a name, such as "Lab alerts".
2. On its **Bot** page, choose **Reset Token** and copy the token. Discord
   shows it once; paste it into the console's **Add bot**.
3. On the same page, under *Privileged Gateway Intents*, turn on **Message
   Content Intent**. OpenClaw needs it to read what people write in a
   server's channel. **Server Members Intent** is recommended too. Save.
4. Invite the bot to your server: on **OAuth2** → *URL Generator*, tick the
   `bot` scope, then the **View Channels** and **Send Messages**
   permissions. Open the link it makes and pick your server.
5. Check the bot can see and post in the channel you will use: in Discord,
   the channel's settings → *Permissions* must not take **View Channel** or
   **Send Messages** away from the bot or its role.
6. Turn on *Developer Mode* (*User Settings* → *Advanced*). Right-click
   yourself (or another person), the server and the channel and pick *Copy
   ID* for each. Add them in the console on **People** and **Servers**.

Then add an inbox and a route as for Telegram.

- **A direct message needs a shared server.** A bot can message a person
  only if the two share a server, and the person allows direct messages
  from that server's members. A person inbox fails otherwise.
- **Discord's refusals** show in the sending service's log, in Discord's own
  words. `Missing Access` (code 50001) means the bot is not in that server
  or cannot see the channel: invite it, or give it **View Channel** there.
  `Missing Permissions` (code 50013) means it can see the channel but may
  not post: give it **Send Messages** there.
- **Grafana posts to a channel only.** A route to a person inbox gives no
  Grafana alerts (see [grafana](/docs/stacks/monitoring/grafana/#good-to-know)).
- **The first start with Discord needs the network.** OpenClaw's Discord
  support is a plugin it installs the first time a route picks Discord, at
  OpenClaw's own version, and keeps after that. A new OpenClaw version
  installs its own plugin again at start, so it needs the network again. If
  the NAS cannot reach the internet then, Discord stays off and Telegram
  keeps working; Redeploy once it can (see
  [openclaw](/docs/stacks/automation/openclaw/#discord)).

## Settings → Alerts → Routes

A **route** is a name and an inbox, such as "Lab alerts" → "Lab chat". You
build the routes here; the stacks pick them. The **Routes** row
(`#settings/alert-routes`) sits under the app rows and lists your routes, one
line each:

- the route's name;
- under it, the stacks that pick it ("Picked by automation, monitoring"), or
  *Not picked yet*;
- its inbox, shown as "Lab chat · Telegram".

**Add route** opens the route form; so does clicking a line, or **Edit** in
its **⋯** menu. The form asks for:

- a **name**, unique, such as "Lab alerts" or "Ops pager";
- an **inbox**: exactly one, on Telegram or on Discord. The list shows every
  inbox of every app with its app ("Lab chat · Telegram"), then **Add
  Telegram inbox…** and **Add Discord inbox…**. Pointing a route at another app's inbox moves every
  kind that picks it to that app at the next send.

Saving or deleting a route asks for your code, then says so in a toast and
logs it on Activity. Drag a line by its grip to change the order; that asks
no code, and it is the order the stack pages list routes in.

## On a stack's page

Each kind of message a stack makes is one row among its values, like any
other value: its grip, its tick, its name exactly as its keys spell it (such
as `SIGNIN_ALERTS_SEND`), the hint `SIGNIN_ALERTS_SEND_*` in the ⓘ beside its name, and a **route** pick: **None**, your
routes, each with its inbox's app ("Lab alerts · Discord"), then **Add
route…**.

- Picking a route is a change on the page, like typing a value: the row
  shows *changed*, **Save** stores it with the stack's other values (no
  code), and **Discard** drops it.
- **Add route…** opens the route form on top of the page; once saved, the
  new route is picked on the row.
- Move the row to another group with its **⋯** menu or by dragging, as with
  any value. Until you do, it sits in *Other*.
- Removing the row (its tick, or remove) sets it back to **None** at Save.
  The row stays while the compose file reads the kind.

The kind's keys never show as boxes and are never *Missing*.

### Kinds at launch

| Kind | Stack |
|---|---|
| `SIGNIN_ALERTS_SEND` | automation: the sign-in checker, when a Claude or ChatGPT sign-in goes bad |
| `GMAIL_DIGEST_SEND` | automation: the mail agent's daily digest |
| `OPENCLAW_CHAT_SEND` | automation: where you chat with OpenClaw, and whose messages it answers |
| `GRAFANA_ALERTS_SEND` | monitoring: Grafana's alert rules |

### Where kinds come from

Nobody adds or names a kind by hand. The console finds them in the stack's
compose file: a stack whose compose reads `<NAME>_APP` declares the kind
`<NAME>`. A kind's name always ends `_SEND` (`GMAIL_DIGEST_SEND`, keys such
as `GMAIL_DIGEST_SEND_TOKEN`), so its keys never read like an ordinary
`_TOKEN` value such as `OPENCLAW_GATEWAY_TOKEN`; an `_APP` key whose name
before it does not end `_SEND` is no kind. A kind added to a compose file
and pushed shows as a row the next time the stack page reads it. A kind the
file stops reading loses its row, and its pick is dropped at the next Save.

A kind is shown everywhere exactly as its keys spell it (`GMAIL_DIGEST_SEND`), like
any value's name. To show it differently, rename its keys.

### None means off

A kind with no route picked is off:

- its keys go blank at the next Redeploy;
- the service logs one line, such as
  `no route configured: GMAIL_DIGEST_SEND is off (GMAIL_DIGEST_SEND_TO is blank)`, and
  keeps working;
- the stack never shows it as *Missing*, and it never blocks a Redeploy.

### Changed, not redeployed

When what a row's route would send differs from what the stack was last
sent, the row carries an amber **changed, not redeployed** tag. That happens
when the pick changes, or the route's inbox, its bot, its token, its Sends
to (a group's or server's id, a topic's number or a channel's id included),
its Answers messages from or its Owner ticks change. A change to a route
shows the tag on every stack that picks it. **Redeploy** (or Pull &
redeploy, Apply, Deploy missing) sends the new values and clears the tag.

### Redeploy N stacks after a change

Saving a route, an inbox, a bot, a group or server, or a person in Settings
still only stores it. Once it is saved, the panel you saved in (Routes, or
the app's panel) names the stacks the change moves, such as "Where
automation, monitoring send messages changed. Nothing reaches them until
redeployed.", and offers **Redeploy N stacks**.

- A stack is named only when what it would send now differs from what it
  was last sent. A rename alone names none, and with no stack named there is
  no offer.
- Several saves add up: change a bot, then an inbox, and the offer covers
  the stacks of both until you press it.
- Pressing it runs the same rollout as a shared value: the steps panel opens
  over **Stacks** with each stack's status, and a toast says how it ended.
- It is refused, in a red toast, while another rollout runs, when one of the
  stacks is locked, or when none of them needs it any more (redeployed
  meanwhile). A stack still missing a required value is named as the
  panel's first row, and nothing is sent.
- Not pressing it leaves those stacks **changed, not redeployed**.

### What Redeploy sends

At each send to Portainer, the console follows pick → route → inbox → bot
and fills each kind's keys:

| Key | Filled with |
|---|---|
| `<NAME>_APP` | the inbox's app: `telegram` or `discord` |
| `<NAME>_TOKEN` | the inbox's bot's token |
| `<NAME>_TO` | the inbox's Sends to: the person's id, or the saved group's or server's id |
| `<NAME>_TOPIC` | the picked Telegram topic's number (blank for the whole group), or the Discord channel's id (a server inbox always has one) |
| `<NAME>_ALLOWED` | the ids in its Answers messages from, comma-separated, in order |
| `<NAME>_ANSWERS` | `every` or `tagged` |
| `<NAME>_OWNERS` | the ids of the people ticked **Owner**, comma-separated, in order |

With no route picked, every one is sent blank. A value typed for one of
these keys is never sent.

Grafana alerts on Discord need a route to a server inbox, with its channel:
Grafana posts to a channel, never to one person.

### Owners (OpenClaw)

OpenClaw's owners are the people ticked **Owner** in the chat inbox's
Answers messages from. Only they get OpenClaw's owner-only commands. With
nobody ticked, OpenClaw still chats and nobody has those commands. A tick
changed in the inbox shows **changed, not redeployed** on automation's
`OPENCLAW_CHAT_SEND` row until you **Redeploy**.

Keep the chat inbox's Answers messages from short on purpose: anyone in it can ask
OpenClaw's agents to read the owner's Gmail and push with the owner's GitHub
token.

## How a new service adds a kind

A service that sends messages, or that people chat with, declares a kind by
reading its own keys, named after it. The kind's name must end `_SEND`, so
its keys never read like an ordinary `_TOKEN` value. For a backup report,
the kind `BACKUP_REPORT_SEND`:

1. In the stack's compose file, read `BACKUP_REPORT_SEND_APP`,
   `BACKUP_REPORT_SEND_TOKEN`, and `BACKUP_REPORT_SEND_TO` (where it sends)
   and/or `BACKUP_REPORT_SEND_ALLOWED` (whose messages it answers). Add
   `BACKUP_REPORT_SEND_TOPIC` if it can post into a topic, and
   `BACKUP_REPORT_SEND_ANSWERS` if it answers people, and
   `BACKUP_REPORT_SEND_OWNERS` if some of them own commands. Read no other key that
   starts with `BACKUP_REPORT_SEND_`.
2. Write every one as `${KEY?KEY is required}`, so it may be blank. A
   container that only needs to know whether the kind is on may read
   `${BACKUP_REPORT_SEND_TOKEN:+on}` instead of the token.
3. In the service, treat the kind as on only when `_APP` is an app it knows,
   and the token and (for a sender) `_TO` are filled. Otherwise log one line,
   `no route configured: BACKUP_REPORT_SEND is off (<reason>)`, and keep
   working. Pass `_TOPIC`, when set, as the message thread.
4. Add the keys to `.env.example` with placeholders, as for any key.
5. Push. The stack's page shows a `BACKUP_REPORT_SEND` row set to **None**.
   To show another name, rename the keys (the new name still ends `_SEND`).
6. Pick a route on the row, **Save**, then **Redeploy** the stack.

The console's compose check fails a stack that reads `<NAME>_APP` without
`<NAME>_TOKEN` and at least one of `<NAME>_TO` and `<NAME>_ALLOWED`, or that
reads any of them with a marker other than `?` (the `:+on` switch apart).
It also fails a stack that reads `<X>_APP` together with another kind key of
`<X>` (`<X>_TOKEN`, `_TO`, `_TOPIC`, `_ALLOWED`, `_ANSWERS` or `_OWNERS`) when `<X>`
does not end `_SEND`, and one that reads a key starting with a kind's name
that is not one of its keys (such as `BACKUP_REPORT_SEND_FOO`).

## Where else it shows

- *Settings* → **AI sign-ins** names the inbox sign-in alerts go to
  (*SIGNIN_ALERTS_SEND go to Lab chat.*), or says automation picks no route for
  them, with a **Pick route** link to automation's page. See
  [AI sign-ins](/docs/stacks/automation/openclaw/#ai-sign-ins).
- Adding, changing and deleting bots, people, groups, servers, inboxes and
  routes are logged on [Activity](/docs/console/activity/) → *Sign-ins*,
  naming the bot, person, group, server, inbox or route, never a token or an
  id. So is reordering the routes, and each pick a stack's Save changes, as
  "SIGNIN_ALERTS_SEND → Lab alerts on automation".
- [Backups](/docs/console/backups/) carry the bots, people, groups, servers,
  inboxes, routes and each stack's picks, tokens included.
