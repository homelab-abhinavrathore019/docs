---
title: Networks
description: The lab's Docker networks as Docker has them, making a missing one, removing leftovers, and picking a network for a stack.
sidebar:
  order: 10
---

The lab's stacks reach each other over Docker networks named by lab keys, the
keys ending `_NETWORK` (`HOMELAB_NETWORK`, `AUTOMATION_NETWORK`). The console
makes them once their names are saved (see
[The console's own networks](#the-consoles-own-networks)), and makes any
missing one again before any other stack's deploy. **Networks**, in the
sidebar, shows them as Docker has them now. Which services join a network
stays in each stack's compose file in git.

Until Portainer is connected, the screen says so; connect it from the
Portainer row in **Settings**.

## The lab's networks

One row per network key:

- the network's name, from the stacks' values;
- whether it is **internal** (no route out through it);
- its state: *exists*, *missing*, *no name* (no stack holds a value for the
  key; **Set name** under it names it here, see
  [Rename and Set name](#rename-and-set-name)), or *differs* — the stacks
  hold different names for the key, or Docker
  has it with another internal setting than the stack that makes it asks for;
- the stack that makes it and the stacks that join it;
- the containers on it, running and stopped. A stopped container still holds
  its place on the network.

### Create

A **missing** network has **Create**. The console makes it as the stack that
declares it would (internal or not), with the console's label, so that
stack's next deploy takes it as its own. Create says why it will not, instead
of making one Compose would refuse later:

- no stack holds a name for the key;
- the stacks hold different names: give them one first;
- a stack holding the key has a compose file the console could not read, so
  it cannot tell how that stack makes it.

## Leftovers

Below the lab's networks, every other network Docker has (bar Docker's own
`bridge`, `host` and `none`) that no lab key names. The console's own stack
network (its Compose project's default) is one of these; it makes no lab
network itself, so a fresh console with no network names saved has no
`homelab-net` or `automation-net` yet.

A leftover is the lab's when no Compose project made it, the console made it,
or a lab stack's project made it; every stack Portainer runs on the lab's
environment counts, the console's own included, stored values or not. The
lab's leftovers come first. Each row says under its name who made it and,
when it stays, why ("A container is on it…"). An empty lab leftover has
**Remove**, alone at the right end of its row, which asks first.

Networks other projects made sit below, in one group, **Other projects (N)**,
closed until you open it. They are facts only: the console never removes
them, nor a network a lab key names, nor one with containers on it (stopped
ones count).

Create and Remove are for admins.

## The console's own networks

The console's compose names no lab network: its stack starts on its own
default network. You name each lab network on **Networks** (**Set name** or
**Rename**), in **Settings → Lab networks**, or on the console stack's own
page; Networks and Settings save through the same steps: today `HOMELAB_NETWORK` (for example
`homelab-net`) and `AUTOMATION_NETWORK` (for example `automation-net`). Only
the shared network, `HOMELAB_NETWORK`, is required: until it is named, *Lab
networks* is on the amber *Finish the required settings.* banner, and in the
panel its box is marked required, takes the cursor while blank, and Save waits
for it. `AUTOMATION_NETWORK` and any other lab network are optional, needed
only with the stack that uses them (automation, here): left blank, nothing is
made or joined for them and nothing turns red.

Saving them needs no redeploy. For each named network, through Portainer, the console then:

1. makes each network that is missing (`automation-net` internal). A network
   that already exists is used as it is;
2. joins its own container to each, under its `CONSOLE_HOST` name, so
   homepages and other stacks reach it by that name.

**Save in Settings → Lab networks is all or nothing.** Before it writes
anything it checks each stack's form, and each linked shared value's own
checks, including a stack field that would refuse the new name; a refusal
stops the save with nothing made or stored. It then makes the network and
stores the name everywhere, or nothing: if one write fails, it puts back what
was already written, going on past any it cannot put back. The red toast then
names each place still holding the new name, and whether a network was made,
so you know exactly what was left behind. A save while a shared value is
rolling out is refused as busy, and makes no network.

Each network gets its own toast. A failure is a red toast that stays until you
close it, with the reason, and the **Lab networks** row in Settings shows it
too. **Connect to Portainer** does the same make-and-join once it connects.

Every time the console starts, after a redeploy for example, it joins both
again; until that works it tries again on each lab read. You never join it by
hand.

Removing the console stack leaves both networks in place. To clear them, for
example after a sandbox, run `docker network rm homelab-net automation-net`
once no container is on them.

## Picking a network for a stack

On a stack's page, a network key is a box whose list opens when you click it,
its arrow, or Tab into it, and narrows as you type. It lists only the lab's
networks Docker has, never the text you typed, and it still takes any name
typed. A name Docker has no network for says so on its row. For the console's
own network keys (`HOMELAB_NETWORK`, `AUTOMATION_NETWORK`) the row adds
*Redeploy makes it*: every deploy makes those networks first, by the name the
stack being deployed holds. While the list is read the row says it is reading,
and if it cannot be read it says that; it never says a name is missing before
the list has answered.

For the console's own network keys, **New network** ends the list. Networks
are made in one place, **Settings → Lab networks**, so **New network** opens
that side panel over the page, with what you typed in the key's box. Its
**Save** makes the network, stores the name in every stack that holds the key
and joins the console, as it always does. Where the key is linked to a shared
value, the name is stored in that shared value, so every stack using it gets
the new name (History records the change, as for any shared value); a stack
holding the key as its own value gets its own. That is the only save: the
page, or the shared value's editor, shows the stored name with nothing left to
save there, and **Redeploy** moves the stacks onto it. If the network cannot
be made, a red toast says why and the panel stays open. Closing the panel puts
the cursor back in the box.

The box is the same everywhere a network is named: in the shared value's
editor and in **Settings → Lab networks** it lists only networks Docker has
(Lab networks lists every one, not only the lab's), never the text typed, and
ends with the same **New network**. Inside Lab networks it keeps the typed name
in the box for that panel's **Save**.

A network key two stacks hold alike is linked by the console to a shared
value, and its row is locked. It is picked in the shared value's editor on
**Variables**, with the same box. A name Docker has no network for says *Save
makes it*: after the usual preview, the console makes that network first, as
the stack declaring the key would (internal or not), then stores the value;
the stacks join it when redeployed (**Redeploy N stacks** in the shared
value's panel). While the list cannot be read, a changed name cannot be saved yet.
Clearing the value is allowed, but nothing fills it: the key is required, so
the next deploy of a stack holding it stops and names the key until a name is
set again.

## Rename and Set name

Each row keeps its actions in its **⋯** menu: **Rename** (or **Set name** on
a key with no name yet) and **Redeploy**. Both open the same side panel.
**Rename** starts with the current name filled in and selected, so typing
replaces it, and its button stays held while the name is blank or unchanged.
**Set name** (also under a *no name* row's status) starts empty, titled
*Name &lt;KEY&gt;*, and **Save** stays held while it is blank. Type the name and
press Enter. The console then, the same way for every network key:

1. makes the network, as the stack declaring the key would make it;
2. stores the name in every stack holding or declaring the key (through the
   shared value, when there is one), and, when the console uses the key,
   joins the console to it. Nothing is deployed yet. **Settings → Lab
   networks** saves through these same steps;
3. opens the redeploy side panel on the stacks now storing it, each ticked.
   Nothing is sent until **Start**; **Cancel** just closes it, and the name
   stays saved;
4. leaves the old network alone. Once the stacks have moved, it shows under
   **Leftovers**, empty, and you remove it with **Remove**. Nothing is removed
   for you.

Until every stack holding the key runs the new name, the row's status says
**Not deployed yet** in amber; hovering it names the stacks still on the old
network. **⋯ → Redeploy** opens the same redeploy panel any time, with every
stack holding the key ticked, whether behind or not. It is held, with the
reason, only when no stack holds the key.

If a stack's redeploy fails, the rollout stops there, as it does on
**Variables**: the new network stays, nothing is removed, and the rollout
panel offers retry. If Docker will not make the new network,
nothing is changed and a toast gives Docker's own words.

Rename is held, with the reason, on a row that differs from what its stack
declares or whose stacks hold different names. Rename and Set name are for
admins.

The server checks too: a change to a shared network value naming a network
Docker does not have is refused unless the change asks the console to make
it, whatever the browser showed.
