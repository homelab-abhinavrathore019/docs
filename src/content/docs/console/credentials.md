---
title: Credentials
description: Git credential sets and Telegram bots kept in Settings, and how a stack picks one instead of typing the token.
sidebar:
  order: 6
---

Both live under *Settings*, each a row that opens its own side panel
(`#settings/git`, `#settings/telegram`). The panel lists the entries with an
**Add** button; opening or adding one opens its form in a second panel on top
of the list, which stays open behind it. Close the form with **×**, Escape or
the browser's back; if you changed something it asks first. While a save is
running the form stays open, and what it did is said in a toast at the bottom
of the screen. Tokens are stored once and
never shown again. A short **fingerprint** tells one stored token from another,
so you can see that a replacement landed.

## Git credentials

Portainer needs a username and token to clone a private repository, and never
gives them back. The console keeps them as **credential sets**. Git
credentials are a required setting, with
[Portainer](/docs/console/connect-portainer/): until one set works, the row is
red, the top banner names them and the screens that need them are held.

- A set is **one username and one token**, for example a GitHub fine-grained
  token that can read your stack repositories.
- You choose the set when you
  [create a stack](/docs/console/stacks-and-values/#create-a-stack), not on
  the set's form. A stack created without a choice, such as from the *Deploy*
  screen, clones with the set that already lists it, else the default set.
- The list shows each set's username, fingerprint and the stacks using it.
- **A refused token.** When GitHub last refused a set's token while the
  console read a stack's compose file with it, the *Git credentials* row in
  Settings names the set and when: amber while another set still works, red
  when every set is refused. A later read that works, or
  replacing the token, clears it. A set the console has not used yet shows
  nothing: no record is not a green light.
- **Cloned by N stacks**: the set's form lists the stacks created with the set,
  folded until you open it. Each name links to the stack's repository. A set
  no stack was created with says *No stack clones with it yet*. A stack
  belongs to one set: re-creating it after it was removed from Portainer
  moves it to the set used then, and *None* takes it off every set. Names put
  on a set by the old repository picker still show under *Cloned by*, and a
  stack Portainer no longer runs shows as plain text without a link.
  [Deleting a stack](/docs/console/stacks-and-values/#delete-a-stack) takes it
  off every set; if that fails, the delete's result says so for that stack.
- **Make default**: the set a stack clones with when nothing was chosen.
- **New set** adds one. To replace a token, paste the new one; leave the box
  blank to keep the stored one.
- Each set's form says which stacks it is **picked by** (or *no stack picks it
  yet*). When the [backup](/docs/console/backups/#set-it-up) pushes with the set,
  *backups* is listed too, in the form and in the list's *Used by*.
- **Remove** is refused while a stack or the backup picks the set. The refusal
  names them; pick something else there first.

[Create a stack](/docs/console/stacks-and-values/#create-a-stack) is where a
set is chosen for the new stack.

## Telegram bots

Bots the stacks send their alerts with.

1. Create a bot with BotFather and copy its token.
2. Choose **Add bot** and fill in:
   - **Name**: yours to choose, such as "family alerts bot".
   - **Chat id**: where the bot writes. A number (groups and channels start
     with `-100`) or a public `@channel`.
   - **Bot token**: from BotFather.
3. Confirm with a code from your authenticator.

The bots are one table, like *Apps*: each row shows the bot's name, its chat and
token fingerprint under it, which stacks it is **picked by** (or *no stack
picks it yet*), and when it last changed. Click a row to edit it. From its
**⋯** menu:

- **Edit** (name and chat): renaming needs no code; a new chat changes where
  alerts go, so it asks for one.
- **Replace token**: the new token is stored at once. Stacks that pick the bot
  get it when they are next applied.
- **Delete**: refused while any stack picks the bot. The refusal names those
  stacks; pick something else there first.

## Stacks pick a credential

Some values come from an entry in Settings instead of being typed on the
stack:

| Values | Picked from |
|---|---|
| `GITHUB_PAT` | a Git credential set (its token) |
| `TELEGRAM_BOT_TOKEN` and `TELEGRAM_ALERT_CHAT_ID`, together | one Telegram bot |

A stack that holds these values, or whose compose file reads them, shows a
dropdown on its page: each entry in Settings, plus **Typed on this stack** when
a value is typed there. A stack created in the console and never saved gets the
dropdown too, so its compose file's Telegram pair or `GITHUB_PAT` is filled by
picking, never typed. The *Variables* screen holds the same dropdowns for every
stack, under *Picked from Settings*.

- **Until something is picked**, each required picked value counts in the
  stack's *missing* chip, and deploying is refused as for any other missing
  value. Choosing it in the chip's menu takes you to the dropdown.
- **With nothing kept in Settings yet**, the dropdown says so, and **Open
  Settings** goes to the section to add one.

- **Pick** an entry to use it. Picking, changing or clearing a pick asks a
  fresh code from your authenticator. A toast says what was done; a refusal,
  a wrong code included, is a red toast.
- **Nothing reaches Portainer until you apply the stack.** Until then the pick
  is marked **changed, not applied**. The same mark appears when the token
  behind a pick is replaced in Settings.
- **Save** (under the name field) takes the value typed on the stack, saves it as a new
  entry in Settings under a name you give, and picks it, in one step.
- **Clear pick** leaves the values empty until something is picked or typed.
  On `automation` the chat id is required, so after clearing its Telegram pick
  the next apply needs a value.
- A pick whose entry is no longer in Settings is marked **gone from
  Settings**, and applying the stack is refused until another is picked.

**Fill from** on a secret field is a different thing. It copies a credential
set's token into that one value when you apply, and the stack keeps no link to
the set: rotating the set changes nothing on the stack until you fill from it
again. A pick stays linked: the stack shows when its entry changed.

Picks and cleared picks are logged on [Activity](/docs/console/activity/) →
*Sign-ins*.
