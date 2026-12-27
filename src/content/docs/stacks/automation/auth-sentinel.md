---
title: auth-sentinel
description: Watches OpenClaw's Claude sign-in and warns you on Telegram before it breaks or expires.
sidebar:
  order: 3
---

## What it does

The auth-sentinel checks OpenClaw every 30 minutes, and once a day sends it one tiny real
request. If OpenClaw stops answering, its Claude token stops working, or the token has
less than 30 days left, you get a Telegram message saying what is wrong and how to fix
it. When things recover it sends one "all clear". A single failed check is not enough to
alert, so a brief blip stays quiet.

## Reach it

Not reachable: internal only. It has no web page; it talks to you through Telegram.

## Before you deploy

- `TELEGRAM_ALERT_CHAT_ID`: the Telegram chat that gets the alerts. Usually your own
  user ID, the same as `TELEGRAM_ALLOWED_USER_ID`.
- `TELEGRAM_BOT_TOKEN`: the bot that sends them (shared with openclaw).
- `OPENCLAW_GATEWAY_TOKEN`: lets it talk to OpenClaw (shared with openclaw).
- `OPENCLAW_TOKEN_MINTED_DATE`: the date you made the Claude token. Keep it accurate, or
  the expiry warning comes at the wrong time.
- `HOMELAB_ROOT`: where it keeps its small state file.

The two Telegram values come from a set of a "Telegram bot" kind you make in
**Settings** → **Set kinds**, shown as one row on the automation stack's page; neither
is typed. Left on **Default**, the kind's default set fills both. Choosing **None**, or
having no default set, leaves both empty. `TELEGRAM_ALERT_CHAT_ID` is required, so the
next deploy then needs a set chosen or a default made. See
[Credentials](/docs/console/credentials/#on-a-stacks-page).

## First-time setup

None. It starts once OpenClaw is healthy.

## Check it works

- In Portainer, `auth-sentinel` is running, and its log says it is checking every
  1800 seconds.
- To test the alert, set `OPENCLAW_TOKEN_MINTED_DATE` to a date more than 340 days ago
  then save and redeploy: a warning arrives within about 35 minutes. Put the real date
  back, save and redeploy:
  one "all clear" follows.
