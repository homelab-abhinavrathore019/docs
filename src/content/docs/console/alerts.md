---
title: Alerts
description: The bots that send the lab's alerts, the people they reach, and how a stack picks them.
sidebar:
  order: 7
---

*Settings* → **Alerts** keeps the bots that send the lab's alerts and the
people they reach. It has one row per messaging app. **Telegram** is the only
one today; Discord or WhatsApp would each be a row of their own.

## Settings → Alerts → Telegram

The **Telegram** row (`#settings/telegram`) opens a side panel with two tabs,
**Bots** and **Users**. Each tab is a list with its own button: **Add bot** or **Add user**. Opening or
adding one opens its form in a second panel on top. Creating, editing and
deleting ask for a code from your authenticator, and every outcome is said in
a toast.

### Users

A user is a person alerts can reach, or who may be picked on a stack:

- a **name**, as stack pages show them, such as "Me";
- their **Telegram id**, a number such as `123456789`. Get yours from
  @userinfobot in Telegram.

**Add user** adds one. A user's name can't look like a group id.

### Bots

A bot sends alerts. Make it with @BotFather in Telegram, then **Add bot**:

- a **name**, yours to choose, such as "Lab alerts";
- its **token**, from BotFather. It is stored once and never shown again; the
  list shows only a short fingerprint, so you can see a replacement landed.
  Leave it blank when editing to keep the stored one;
- its **chat**, where its alerts go: pick one of the users, or type a group's
  chat id. A Telegram group id starts with `-100`, such as `-1001234567890`.
  So alerts can go to one person or to a group.

### The default bot

One bot can be the **default**. The first bot you add is the default; the
star beside any other bot makes that one the default instead. A stack that
picks no bot of its own sends through the default, from its next deploy.

### Deleting

A bot a stack picks can't be deleted. Nor can a user a stack picks, or one a
bot's chat names. The refusal names those bots and stacks: change them first.

## On a stack's page

Automation and monitoring hold the Telegram keys. Their pages show them as
rows filled from Settings, not as fields you type.

### The Bot row

`TELEGRAM_BOT_TOKEN` and `TELEGRAM_ALERT_CHAT_ID` show as one row:

- **Bot · Lab alerts**: the stack picked that bot;
- **Bot · Default: Lab alerts**: the stack follows the default bot;
- **Bot · None**: the stack picked nothing, or there is no default.

Click the row to choose a bot, **Default** or **None**. On automation, a line
under the row says this is also the bot you chat with OpenClaw through.

### Allowed users and owner (automation)

- **`TELEGRAM_ALLOWED_USER_IDS`** shows who may chat with OpenClaw, by name
  ("Me, Partner"). Its panel adds people from a dropdown, or with **Add…**
  (which opens the user form from Settings), removes them with **×**, and
  drags them into order.
- **`TELEGRAM_OWNER_USER_ID`** shows one person by name. Only they get
  OpenClaw's owner-only commands and the daily Gmail digest.

With no users yet, both say *No users yet. Add one.*

Keep the two apart on purpose: anyone allowed to chat can ask OpenClaw's
agents to read the owner's Gmail and push with the owner's GitHub token.

### Saving and deploying

Picking a bot, **Default** or **None**, and adding or removing people, are
changes to the stack's values, like typing a value:

- **Save** stores them, with no code. **Discard changes** drops them.
- Nothing reaches Portainer until you **Redeploy**. Redeploy sends the bot's
  token and chat, and the users' ids, comma-separated, in the order shown.
- A key a pick fills counts as set: it is not *Missing*, and the deploy check
  passes.

## Where else it shows

- *Settings* → **AI sign-ins** names the bot automation's alerts go through,
  with a link here. See
  [AI sign-ins](/docs/stacks/automation/openclaw/#ai-sign-ins).
- Adding, changing, deleting and making a default bot, and adding, changing
  and deleting users, are logged on [Activity](/docs/console/activity/) →
  *Sign-ins*, naming the bot or user, never a token.
- [Backups](/docs/console/backups/) carry the bots and users, tokens included.
