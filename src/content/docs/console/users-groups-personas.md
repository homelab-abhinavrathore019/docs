---
title: Users, groups and personas
description: Adding people, putting them in groups, what each group may open and which homepage it picks, and the persona menu.
sidebar:
  order: 4
---

## How the screens work

The list screens (*Users*, *Groups*, *Apps*, *Homepages*) work the same way:

- Each row or card has a **⋯** menu with everything you can do to it. An
  action you cannot take stays in the menu, greyed: hover, focus or tap it
  to see why. An item's longer description shows on hover or focus; a tap
  runs the item.
- An action with fields opens a **side panel** from the right. A panel has
  its own address, so a link can open it and Back closes it. Closing a panel
  with unsaved changes asks first.
  A plain confirmation, such as a delete, is a dialog in the middle of the
  screen.
- Adding a person or a group starts from **Create** beside the page heading,
  which opens the form in a side panel with its own address
  (`#users/create`, `#groups/create`). *Apps* has two, **Import**
  (`#apps/import`) and **Add link** (`#apps/create`); *Homepages* has two, **Add homepage**
  (`#homepages/create`) and **Defaults** (`#homepages/defaults`). Closing one
  with details typed asks first.

## Users

*Users* lists everyone who can sign in, with their groups, whether they are
deactivated or locked, whether they still hold a recovery code, and when they
last signed in. Only admins see it. Your own row has a faint accent tint and a
thin accent bar on its left edge; a screen reader hears *You* on it.

**Add a person** (**Create** by the heading):

1. Enter a username, an email and, if you like, a display name and their
   groups. Usernames are letters, digits, `.`, `_` and `-`, up to 32, and not
   case-sensitive. A few names apps read as an administrator or as nobody,
   such as `admin`, `root` and `guest`, are kept back. Emails are unique,
   ignoring case. Nothing is ever sent to the email.
2. Confirm with a code from **your own** authenticator.
3. The person's authenticator code and recovery code appear **once**, on your
   screen. Have them scan and write them down there and then. Closing the
   panel any way other than **Written down** asks first. They can sign in
   straight away.

**A person's ⋯ menu:**

- **Edit**: username, email and display name. The display name changes at
  once; a new username or email asks for your code.
- **Change groups**: tick the groups they are in. Adding asks for your code.
- **Deactivate** or **Delete**: ends every session they hold at once.
- **Reactivate**: gives access back. Asks for your code.
- **Revoke sessions**: signs them out everywhere. They can sign in again.
- **Reset authenticator** or **New code** (a new recovery code): asks for your code, then
  shows the new one once. The old one stops working and their sessions end.

**Unlock**, beside a locked person's state, lifts a lockout after five wrong
codes.

**Your own row** offers **Edit**, so you can change your own username, email
and display name, with a code from your own authenticator. You stay signed in.
The super admin's own row also offers **Change groups**. Every other action on
your own row is greyed. Hover, focus or tap one to see why: another admin can
do it, or, for the super admin, nobody can. Your authenticator and recovery
code are under *Settings* › *Your sign-in*. Nobody can deactivate, delete or
reset the super admin.

### What a new username changes

Renaming someone asks for your code, because it changes who apps take them to
be:

- Apps behind the console's sign-in get the new name from their next request.
- They sign in with the new name. A device that remembered the old name must
  be given the new one. If you rename yourself, this device remembers the new
  name for you.
- Sessions they have open stay open.
- The sign-in log keeps older rows as they were written, under the old name.
- Apps keep sessions they already opened under the old name until those end.
- **Apps that match people by username on their own**, such as an app that
  signs in through OIDC, need the same rename there. An app that already knows
  the new name, even from someone since deleted, treats them as that account.

## Groups

A **group** is a set of people, such as *Family* or *Kids*. *Groups* shows every
group in one table, like *Apps*: its icon and display name, its group id and
description on a faint line under it, and its member count. Click a row to
edit the group (*Admins* opens its members, since its fields are fixed).
Each group you are a member of has the same tint and bar as your own row in
*Users*, as the page's description says; a screen reader hears *You're in*
by its name. Only real membership counts: the
super admin's reach over every group does not.

- **Display name**: what menus, cards and the persona menu show.
- **Group id**: made for you from the display name, never typed. As you type
  *Inner Circle*, a faint line under the display name shows
  `Group id: inner-circle · fixed once created`. It is **fixed** once the group
  is added: Edit shows the same line and never changes it. It is the name apps
  get in the `Remote-Groups` header, and the name in the sign-in log, so apps
  keep matching. A display name whose id another group already has is refused
  under the display name.
- **Icon** and **Description**: one line on the group's row. Both work as for
  apps: the icon opens the picker (see [icons](/docs/console/apps-and-homepages/#icons)),
  and the description box grows as you type, with a count of its room
  (`n / 120`) under its label.

**Add a group** opens from **Create** by the heading. Clicking the icon
preview opens *Pick an icon* as a second panel on top; Escape or its × closes
only the picker. You can also make a group without leaving the
person you are working on: **Add group…** at the end of the groups pick in
*Add a person*, or **New group** in *Change groups*. Either way, a toast says
*Added group* and its name, and the new group is ticked.

**A group's ⋯ menu:**

- **Edit**: display name, icon and description.
- **Members**: tick who is in it, one compact row each (name, username under
  it). Nothing changes until you save. Adding
  anyone asks for your code; someone taken out is signed out everywhere.
- **Apps**: which apps the group's people may open. See below.
- **Homepage**: which homepage the group picks. See
  [a group's homepage](/docs/console/apps-and-homepages/#a-groups-homepage).
- **Delete**: signs out everyone who was in it. The homepage it picked stays.

### Admins

- **`admins`** exists from the start. Its display name, icon and description
  are fixed, and it cannot be deleted. Its members are admins.
- First-launch setup makes this one group and nothing else, and puts the super
  admin in it. **The super admin always stays in `admins`**: nobody, the super
  admin included, can take them out.
- Admins open every app, so `admins` has no *Apps* list.

### What a group may open

Each group keeps its own list of the apps its people may open, in its **Apps**
panel. Caddy's check reads that list on every request, never a homepage.

- Adding an app gives access, so it asks for your code. Removing one does
  not. An app taken off is refused on its very next load.
- A group's homepage may show apps the group cannot open. The group's
  card then warns. See
  [a group's homepage](/docs/console/apps-and-homepages/#a-groups-homepage).
- Groups only limit what people reach through Caddy. The *Apps* screen marks
  an app that can be reached around Caddy on its own row.

## Personas

Each group you are in is a **persona** you can sign in as. Admins also get the
**Console** persona.

- **One persona**: you go straight into it after signing in.
- **Several**: a *Log in as* picker, with the last one used already chosen.
  An admin whose only personas are `admins` and the Console goes straight to
  the Console.
- **None**: a *No access yet* page.
- **A group persona** goes to the homepage its group picks, and can open only
  the apps on its group's *Apps* list. It never sees the console's lab screens.
- **The Console and `admins` personas** open the console and can open every
  app, for as long as their 12-hour admin session lasts.

### The persona menu

In the console, your name sits in the top bar. It opens the persona menu:
which persona is in use now, your other personas to switch to, **Settings**
and **Sign out**. Entering an admin persona some time after signing in asks
for a fresh code.

### The persona page

A group persona without a homepage to go to lands on its persona page in the
console. It says why, offers **Switch persona** when you have other personas,
and **Sign out**.

When the group picks **None**, the page lists the apps the group may open, in
catalogue order, each linking where it would on a homepage:

- If the lab address is not set yet, only apps with a link of their own can be
  opened, and the page says so.
- If the group may open nothing, it says *This group cannot open any apps yet
  — ask an admin.*

Every homepage also has *Switch persona*, which opens this page.

## Opening a guarded app

When you open an app the console guards, Caddy asks the console who you are.
If your persona may open it, you go straight in. If you are signed out, you sign
in and come back to the app. If your persona may not open it, a page lists your
other personas that can, and switching to one takes you on to the app.

Apps that Caddy still protects with Authentik send you to Authentik's sign-in,
not to the console.
