---
title: Activity and logs
description: Activity's two tabs, Changes and Sign-ins, how to undo a change, and how long each record is kept.
sidebar:
  order: 9
---

*Activity* has two tabs, each with its own address:

| Tab | Address | What it lists |
|---|---|---|
| Changes | `#activity/changes` | What the console applied to stacks. |
| Sign-ins | `#activity/sign-ins` | Sign-ins, wrong codes, lockouts and changes to how people sign in. |

The two records are kept apart. Changes are kept; sign-in entries older than 90
days are removed each day. `#history` opens Changes.

## Changes

*Changes* lists every change the console made to the lab, newest first: values
saved to the console (*stored*, or *failed* when a save was refused), values
applied, stacks redeployed, changes reverted, backups restored, containers
of an external stack started, stopped, restarted or removed (*container*, or
*failed* with Portainer's reason), a shared value rolled out to the stacks
using it (*rollout*), and the coder agent's Git credentials (*Git credential*:
a repository's set handed out or not mapped, a repository mapped or unmapped,
a set marked not working; under `automation`, naming the set and the
repository, never the token). Each stack's *History* tab shows the same
record for that stack alone.

Both start with the newest 500 changes in the lab. When there may be more,
**Older** under the list reads the next 100 (only that stack's, on a
stack's *History* tab), until it reaches the first change ever recorded. A
stack with nothing among the newest 500 says so and still offers **Older**.

On every stack, `automation` included, **Redeploy** and **Pull & redeploy** on
a stack's page always leave an entry, saying which of the two ran, even
when Portainer already held the same values: *redeployed* (a stack deployed
from Git, redeployed from its branch) or *applied* (any other stack), listing
what changed in Portainer; *still deploying* when Portainer had not finished
the deploy by the time the console stopped waiting; or *failed* when Portainer
could not be read, refused the values or could not deploy the stack. A failed
entry keeps the reason, with secrets taken out, and shows it under the row.
**Revert** works on
these entries as on any other. A *container* entry changed no values, so it
cannot be reverted: start, stop or remove the container again from its stack's
page instead.

Every write of a stack's values keeps a stack deployed from Git on Git: an
apply, a changed shared value sent to its stacks and a new service password
all redeploy it from its own branch, which ships what has landed there, and
are recorded as *redeployed*.
A stack not deployed from Git is updated in place and recorded as *applied*.

A value removed in the console shows in the *stored* entry with its old value
and no new one. The next Redeploy removes it from Portainer and lists it the same
way in its own entry. Deleting a stack leaves a *removed* entry, listing its
values when they were forgotten too.

Open an entry (**what changed**) to see each variable's value before and after.
Secret values are never written down: the entry shows *not stored* for the old
value, and a fingerprint for the new one. Secrets made with **Generate** are
never written down either.

When a [shared value](/docs/console/stacks-and-values/#shared-values) changes,
each stack using it gets its own entry naming the shared value: for example,
a new `JELLYFIN_HOST_PORT` records an entry on media and one on networking. Before
the change, the console shows which stacks it will update and waits for you to
accept.

**Undo a change:**

- **Revert** puts back the whole of one apply.
- **Revert `<VARIABLE>`** puts back a single value.
- A revert only stores, as **Save** does: nothing goes to Portainer, and the
  stack shows *not deployed yet*. Press **Redeploy** to send it; its side panel
  offers any stack sharing a reverted value, each with its status.
- A toast says what was reverted and that it is saved, not deployed yet. A
  refused revert is a red toast with the
  reason, which stays until you close it.
- A secret's old value was never stored, so it cannot be put back for you. The
  entry says so, and you enter it again by hand.

Only changes made through the console are recorded. Edits made directly in
Portainer do not appear, which is one more reason to make every change here.

The *Overview* screen draws the same record as a chart of deploys over the last
7 days.

## Sign-ins

*Sign-ins* holds the sign-in log: sign-ins, wrong codes, lockouts and every
change to how people sign in or what they see:

- people added, edited, renamed, deactivated, deleted or unlocked, and
  sessions revoked;
- authenticators and recovery codes reset;
- groups added or changed, members added or removed, and which apps a group
  may open;
- persona switches;
- apps, widget keys and custom icons changed;
- homepages added, changed, renamed, deleted or redeployed, a group's
  homepage picked, raw config changed (naming the file, never the text), and
  the gethomepage version changed (old and new);
- set kinds and their sets created, changed, deleted or reordered, and a set
  made the default;
- alert bots, people, groups, servers and inboxes added, changed or
  deleted, naming the bot, person, group, server or inbox, never a token or
  an id;
- routes added, changed, deleted or reordered, naming the route and its
  inbox, and each route a stack's Save picks or clears for a kind of
  message, such as "SIGNIN_ALERTS_SEND → Lab alerts on automation";
- a stack's chosen sets cleared when the stack is deleted and its values
  forgotten, each logged. Choosing a set on a stack's page is not logged here:
  it is a value change, shown in the stack's *History* like any other;
- stacks deleted;
- shared values you define added, changed or deleted (by name, never the
  value);
- the console renamed, its default deploy branch changed, or the lab address
  set, changed or cleared.

Filter by person or by event.
