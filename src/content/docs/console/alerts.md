---
title: Alerts
description: The bots, people and channels in Settings, and the routes that send each kind of message the lab makes to a channel.
sidebar:
  order: 7
---

*Settings* → **Alerts** decides where every message the lab sends lands:
sign-in alerts, Grafana alerts, the daily Gmail digest, and your chat with
OpenClaw. You set it up once here. Stacks pick nothing: each one follows the
routes at its next Redeploy.

It is built in levels, each one using the level above:

```
Settings → Alerts
├─ Telegram          one row per messaging app
│   ├─ Bots          name, token
│   ├─ Users         name, Telegram id
│   └─ Channels      a bot, a place, who may talk, how it answers
└─ Routes            each kind of message → one channel, or none
```

**Telegram** is the only app today. Discord or WhatsApp would each be a row
of their own, with the same three tabs.

## Settings → Alerts → Telegram

The **Telegram** row (`#settings/telegram`) opens a side panel with three
tabs, **Bots**, **Users** and **Channels**. Each tab is a list with its own
button: **Add bot**, **Add user** or **Add channel**. Opening or adding one
opens its form in a second panel on top. Creating, editing and deleting ask
for a code from your authenticator, and every outcome is said in a toast.

### Users

A user is a person: someone a channel sends to, or who may talk to OpenClaw.

- a **name**, as the console shows them, such as "Me";
- their **Telegram id**, a number such as `123456789`. Get yours from
  @userinfobot in Telegram.

A user's name can't look like a group id.

### Bots

A bot is what sends. Make it with @BotFather in Telegram, then **Add bot**:

- a **name**, yours to choose, such as "Lab alerts";
- its **token**, from BotFather. It is stored once and never shown again; the
  list shows only a short fingerprint, so you can see a replacement landed.
  Leave it blank when editing to keep the stored one.

A bot holds no chat of its own, and there is no default bot. A bot is used
only through the channels that name it.

### Channels

A channel is a place a bot talks in. **Add channel** asks for:

- a **name**, unique within Telegram, such as "Lab chat" or "Ops";
- a **bot**, the one that sends and listens here;
- a **place**: one user (a direct chat), a group id typed in (a Telegram
  group id starts with `-100`, such as `-1001234567890`), or a group and a
  topic number (a whole number from 1) for one topic of a group;
- **who may talk**: users, in your order (drag to reorder). It may be nobody.
  This matters only for a channel people chat in, such as OpenClaw's;
- **answers**: every message, or only when tagged (the default). Again, only
  for a channel people chat in.

The form shows the bot and users by name but stores them by id, so renaming
a bot or a user changes nothing else.

### Adding the level above from a picker

Every picker that needs a bot, a user or a channel ends with an action to add
one: **Add bot…**, **Add user…** or **Add channel…**. When there is nothing
to pick yet, the picker says so, such as *No users yet.*, with the same
action next to it.

The action opens that thing's own form in a side panel on top of the one
you are in. **Save** closes it and picks the new item, keeping the rest of
what you typed. **Cancel** changes nothing. You are never taken to another
screen.

### Deleting

Nothing in use can be deleted. Delete is greyed, and hovering it names what
uses it:

- a bot a channel talks through;
- a user a channel names, as its place or in who may talk, or a user a stack
  picks (automation's owner);
- a channel a route uses.

Change those first.

## Settings → Alerts → Routes

The **Routes** row (`#settings/alert-routes`) sits under the app rows. It
lists every **kind of message** the lab's stacks send or listen for, one line
each:

- the kind's label, such as "Grafana alerts";
- under it, the stacks that read it ("Read by monitoring");
- a **channel** pick: **None**, every channel of every app (shown as
  "Ops · Telegram"), then **Add channel…**.

Picking a channel, or **None**, asks for your code, then says so in a toast
and logs it on Activity. Drag a line by its grip to change the order; that
asks no code, as it changes nothing a stack is sent.

### Kinds at launch

| Kind | Read by |
|---|---|
| AI sign-in alerts | automation: the sign-in checker, when a Claude or ChatGPT sign-in goes bad |
| Gmail digest | automation: the mail agent's daily digest |
| OpenClaw chat | automation: where you chat with OpenClaw, and who may |
| Grafana alerts | monitoring: Grafana's alert rules |

### Where kinds come from

Nobody adds or names a kind by hand. The console finds them in the stacks'
compose files: a stack whose compose reads `<NAME>_APP` declares the kind
`<NAME>`. It reads the files the way a stack page does, so nothing needs to be
running. A kind added to a compose file and pushed shows the next time Routes
is opened.

A kind's label is its name in plain words (`GMAIL_DIGEST` is "Gmail digest"),
unless the stack's code gives a nicer one. A new kind joins the end of the
list.

### No route means off

A kind with no route, or whose channel was deleted, is off:

- its keys go blank at the next Redeploy;
- the service logs one line, such as
  `no route configured: GMAIL_DIGEST is off (GMAIL_DIGEST_TO is blank)`, and
  keeps working;
- the stack never shows it as *Missing*, and it never blocks a Redeploy.

### Unused kinds

A kind you have routed, cleared or moved stays on the list after the last
stack stops reading it, marked *Unused: no stack reads it*. Its **⋯** menu
holds **Remove** (asks your code). It is never dropped on its own. A kind you
never touched just leaves the list. While a stack's compose file can't be
read, a line names that stack, and the kinds no read file names can't be
removed: nobody can tell whether they are unused.

## On a stack's page

A stack that reads a kind shows it as one line above its values, linking to
Routes:

- **Grafana alerts · Ops**: the kind is routed to the channel Ops;
- **Gmail digest · none**: no route, so it is off.

The kind's keys never show as boxes and are never *Missing*. There is
nothing to pick on the stack.

### Changed, not redeployed

When what a route would send differs from what the stack was last sent, the
line carries an amber **changed, not redeployed** tag. That happens when the
route moves or is cleared, or the channel's bot, its token, its place or who
may talk changes. **Redeploy** (or Pull & redeploy, Apply, Deploy missing)
sends the new values and clears the tag.

### What Redeploy sends

At each send to Portainer, the console follows route → channel → bot and
fills each kind's keys:

| Key | Filled with |
|---|---|
| `<NAME>_APP` | the channel's app: `telegram` |
| `<NAME>_TOKEN` | the channel's bot's token |
| `<NAME>_TO` | the channel's place: the user's id, or the group id |
| `<NAME>_TOPIC` | the topic number, or blank for the whole chat |
| `<NAME>_ALLOWED` | the ids of who may talk, comma-separated, in order |
| `<NAME>_ANSWERS` | `every` or `tagged` |

With no route, every one is sent blank. A value typed for one of these keys
is never sent.

### The owner (automation)

Automation still has one pick of its own: **`TELEGRAM_OWNER_USER_ID`**, one
user by name. Only they get OpenClaw's owner-only commands, and they may
always chat with OpenClaw, even when left out of the chat channel's who may
talk. Choosing the owner is a draft change: **Save** stores it,
**Redeploy** sends it.

Keep the chat channel's who may talk short on purpose: anyone in it can ask
OpenClaw's agents to read the owner's Gmail and push with the owner's GitHub
token.

## How a new service adds a kind

A service that sends messages, or that people chat with, declares a kind by
reading its own keys, named after it. For a service called `BACKUP_REPORT`:

1. In the stack's compose file, read `BACKUP_REPORT_APP`, `BACKUP_REPORT_TOKEN`,
   and `BACKUP_REPORT_TO` (where it sends) and/or `BACKUP_REPORT_ALLOWED` (who
   may talk to it). Add `BACKUP_REPORT_TOPIC` if it can post into a topic, and
   `BACKUP_REPORT_ANSWERS` if it answers people.
2. Write every one as `${KEY?KEY is required}`, so it may be blank. A
   container that only needs to know whether the kind is on may read
   `${BACKUP_REPORT_TOKEN:+on}` instead of the token.
3. In the service, treat the kind as on only when `_APP` is an app it knows,
   and the token and (for a sender) `_TO` are filled. Otherwise log one line,
   `no route configured: BACKUP_REPORT is off (<reason>)`, and keep working.
   Pass `_TOPIC`, when set, as the message thread.
4. Add the keys to `.env.example` with placeholders, as for any key.
5. Push. The next time Routes is opened, the console lists "Backup report"
   with no channel. For a nicer label, add one to the stack's draft in the
   console's code.
6. Route it to a channel, then **Redeploy** the stack.

The console's compose check fails a stack that reads `<NAME>_APP` without
`<NAME>_TOKEN` and at least one of `<NAME>_TO` and `<NAME>_ALLOWED`, or that
reads any of them with a marker other than `?` (the `:+on` switch apart).

## Where else it shows

- *Settings* → **AI sign-ins** names the channel sign-in alerts are routed
  to (*Sign-in alerts go to Lab chat.*), or says no channel is routed, with
  a link to Routes. See
  [AI sign-ins](/docs/stacks/automation/openclaw/#ai-sign-ins).
- Adding, changing and deleting bots, users and channels are logged on
  [Activity](/docs/console/activity/) → *Sign-ins*, naming the bot, user or
  channel, never a token or an id. So are routes set, cleared, removed or
  reordered, naming the kind and its channel.
- [Backups](/docs/console/backups/) carry the bots, users, channels and
  routes, tokens included.
