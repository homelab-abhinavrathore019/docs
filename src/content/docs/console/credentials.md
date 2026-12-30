---
title: Credentials
description: Git credentials and set kinds kept in Settings, and how a stack chooses a set instead of typing the values. Telegram and Discord bots are under Alerts.
sidebar:
  order: 6
---

Both live under *Settings*, each a row that opens its own side panel
(`#settings/git`, `#settings/sets`). The panel lists the entries with an
**Add** button; opening or adding one opens its form in a second panel on top
of the list, which stays open behind it. Close the form with **×**, Escape or
the browser's back; if you changed something it asks first. While a save is
running the form stays open, and what it did is said in a toast at the bottom
of the screen. Secrets are stored once and
never shown again. A short **fingerprint** tells one stored token from another,
so you can see that a replacement landed.

Both lists keep **your order**: drag a row by its grip (or use the keyboard)
to move it. Nothing is sorted by name. A move that is stored shows no toast;
one the console refuses puts the rows back with a red toast.

## Git credentials

Portainer needs a username and token to clone a private repository, and never
gives them back. The console keeps them as **credential sets**. Git
credentials are a required setting, with
[Portainer](/docs/console/connect-portainer/): until one set works, the row is
red, the top banner names them and the screens that need them are held.

- A set is **one username and one token**, for example a GitHub fine-grained
  token that can read your stack repositories.
- **New set** adds one. Creating or editing a set asks for a code from your
  authenticator. To replace a token, paste the new one; leave the box blank to
  keep the stored one.
- **The first set you add becomes the default**, from wherever you add it.
- **The default** is tagged **Default** in the list. The star beside any other
  set makes that one the default. The default is the set a stack clones with
  when nothing was chosen.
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
- Each set's form says which stacks it is **picked by** (or *no stack picks it
  yet*). When the [backup](/docs/console/backups/#set-it-up) pushes with the set,
  *backups* is listed too, in the form and in the list's *Used by*.
- **Remove** is refused while a stack or the backup uses the set. The refusal
  names them; choose something else there first.

### Repos the coder agent works in

OpenClaw's `coder` agent pushes to your repositories with these sets too. The
console keeps a **map** from each repository to one set, and only answers;
the agent asks you in its own chat.

- **The first time** the agent works in a repository, the console has no set
  mapped for it and replies with your saved sets, in your order. The agent asks
  you in the chat which to use, numbered, ending with **Add a new one**. Your
  answer maps the repository to that set, and the agent carries on. **Add a new
  one** means: save the set here, tell the agent, and it asks again with the
  new set listed. Never paste a token into the chat.
- **After that**, every clone, fetch and push of that repository uses the
  mapped set. Repository names match whatever their case.
- **When GitHub refuses the set**, the agent marks it **Not working** and asks
  you for a pick again. The set keeps its repositories. Saving the set here
  (a new token, for example) or mapping a repository to it clears the mark.
- **In the list**, a set shows **N repos** beside the stacks using it, and a red
  **Not working** mark (hover it for when and why).
- **Repos** in a set's **⋯** menu opens a side panel
  (`#settings/git/<set>/repos`) listing its repositories, each with the day it
  was mapped. **×** beside one unmaps it, said in a toast; the agent asks
  again the next time it works there. A set with none says *No repos yet*.
- Removing a set unmaps its repositories.
- **There is no fallback.** A repository with no mapped set (or whose set is
  Not working) gets no credential, not even the default set's: the agent asks
  you.
- **Only OpenClaw is answered.** The console answers only OpenClaw's own
  container, which it finds by automation's `OPENCLAW_HOST`, carrying
  OpenClaw's gateway token. OpenClaw is answered on any network it shares
  with the console (the automation network and the lab's shared network).
  Anything else, the console itself included, gets HTTP 403 with one of these
  reasons:
  - `not-on-automation-network`: the caller is no container on the automation
    network.
  - `not-openclaw`: the caller is another container there.
  - `ambiguous-caller`: two containers hold the caller's address.
  - `no-automation-network`: the console's `AUTOMATION_NETWORK` is blank.
  - `no-openclaw-host`: the console cannot tell OpenClaw's container name.

On a stack's page, Git credentials work like any set kind: see
[on a stack's page](#on-a-stacks-page) below.

## Set kinds

A **set kind** is a few keys that always go together. You make the kinds
yourself in *Settings* → *Set kinds*. For example, a kind "Mail relay" with
two keys:

- `SMTP_PASSWORD`, marked secret;
- `SMTP_HOST`, plain.

Each kind holds **sets**: one value for each of its keys. For the mail relay
kind, each set is one relay, such as "home relay", with its password and
host. A key belongs to at most one kind.

Telegram and Discord are built in, and are not set kinds: their bots, people
and inboxes are kept in *Settings* → [Alerts](/docs/console/alerts/). A kind holding a
Telegram or Discord key is refused.

### Make a kind and its sets

1. Open *Settings* → *Set kinds* and add a kind. Give it a name and its keys;
   mark each key that must stay hidden as secret.
2. Open the kind and add a set: a name, and a value for each key.
3. Confirm with a code from your authenticator.

Creating, editing or deleting a kind or a set always asks for the code.

The kinds list shows each kind's keys, its sets and the name of its default
set (*None* without one). Opening a kind lists its sets: each set's name, the
stacks that choose it and when it last changed. A set's **⋯** menu holds
**Edit**, **Make default** and **Delete**. Leave a secret blank when editing
to keep the stored value.

### The default set

A kind can have one **default set**, tagged **Default**. The star beside any
other set makes that one the default.

Every stack that reads the kind's keys and has made no choice of its own
**follows the default**: when it is deployed, the keys are filled from the
default set. The default is looked up at that moment, so a new default reaches
each stack at its next deploy.

- With no default, a following stack's keys go blank. They are *Missing*
  where its compose file refuses a blank, and deploying is refused until a set
  is chosen or a default is made.
- **Delete** is refused while any stack chooses the set; the refusal names
  those stacks. A kind cannot be deleted while any stack chooses or follows
  it.

## On a stack's page

Each kind whose keys the stack's compose file reads, Git credentials
included, shows as **one row** among the stack's values. The row says what the
stack uses:

- **Mail relay · home relay**: the stack chose that set;
- **Mail relay · Default: home relay**: the stack follows the default set;
- **Mail relay · None**: the stack chose nothing, or the kind has no
  default.

A kind of message, such as `GRAFANA_ALERTS_SEND`, is also one row, whose value is a
route pick: **None**, your routes, then **Add route…**. **Save** stores the
pick, like any value. See
[Alerts](/docs/console/alerts/#on-a-stacks-page).

The kind's keys never show as fields while a set fills them. The *Missing*
chip for one of those keys takes you to the row.

The row is a value like any other: it has a select tick, **Remove**, drag,
**Move to** and copy.

### The side panel

Click the row to open the kind's side panel. It has:

- a dropdown: **Default: &lt;set&gt;** (when the kind has a default), **None**,
  each set, and **Add…**;
- the keys and their values, secrets masked;
- **Edit**, which opens the set's form (it asks for the code, as in Settings);
- **Unlink**, to keep the values as the stack's own;
- **Done**.

What each choice does:

- **A set**: the stack uses that set. Its typed values for those keys are
  removed when you save.
- **Default**: the stack follows the kind's default set, now and later.
- **None**: fills nothing, and does not follow a default set made later.
- **Add…** opens the same form as Settings on top, to create a new set. It
  asks for the code once. The new set becomes the row's choice.
- **Unlink** copies the set's values into the stack as its own typed values
  (secrets stay secret) and drops the choice. From then on they show as fields
  on the stack's page.

### Choosing is a value change

Choosing a set, **Default** or **None**, **Unlink** and **Remove** are
changes to the stack's values, like typing a value:

- The row shows the choice at once, marked changed.
- **Save** stores it with the stack's other values. **Discard changes** drops
  it.
- **No code is asked.** A code is asked only when the shared set itself
  changes: creating, editing or deleting it.
- **Remove** (tick the row, **Remove**, **Save**) clears the stack's choice and
  its typed values for those keys. The row stays while the compose file reads
  the keys, and falls back to **Default: &lt;set&gt;**, or **None**.

### When it reaches Portainer

Nothing reaches Portainer until you **Redeploy** the stack. Deploying fills
the keys from the stack's choice, else the kind's default set, else blank.

When the choice, or a value in the set behind it, has changed since the stack
was last deployed, the stack shows **changed, not applied**.

### Git credentials on a stack

On **Default**, the stack's `GITHUB_PAT` takes the same credential the stack
is cloned with: the set that lists the stack's repository, else the default
set. [Create a stack](/docs/console/stacks-and-values/#create-a-stack) starts
with that set already chosen. A chosen Git credential whose token is empty
sends `GITHUB_PAT` blank.

## Fill from a set

**Fill from** under a secret field is a different thing. It copies a set's
token into that one field for the save it is sent with, and the stack keeps no
link to the set: replacing the set's token changes nothing on the stack until
you fill from it again. A chosen set stays linked: the stack shows when it
changed.

## Where it is logged

- Kinds and sets created, changed, deleted, reordered or made default are
  logged on [Activity](/docs/console/activity/) → *Sign-ins*.
- Git credential changes are kept in the console's activity record.
- Each answer to the coder agent, each repository mapped or unmapped, and each
  set marked not working is a *Git credential* entry in `automation`'s
  *History* (and in *Changes*). It names the set and the repository, never the
  token.
- A choice saved on a stack's page is a value change. It shows in the stack's
  *History*, with its other values.
