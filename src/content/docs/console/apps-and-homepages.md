---
title: Apps and homepages
description: The app catalogue, importing apps from a stack, homepages as pages of their own that groups pick, and each homepage's raw config.
sidebar:
  order: 5
---

## The app catalogue

*Apps* is the list every homepage takes its apps from, shown as one table:
each category under its own small heading, then in the order you drag them.
Drag a category's heading to set the order of the categories in this list
(see [order](#order)); a new homepage starts from it, and each homepage then
keeps its own order (see [edit a homepage](#edit-a-homepage)). Each row has:

- **App**: its icon, every one in the same square, its name, and under it its
  stack and container (or *Link*).
- **Opens**: the address a click on it on a homepage opens. While the lab's address is
  not set (in [*Settings → General*](/docs/console/#general-settings)), it says
  the app's HTTPS port instead.
- **Status**: one badge. **Running** (green), **Open around Caddy** (red),
  **Stack not deployed**, **Container not found**, **Not checked** or
  **Outside link**. Hover it for the reason.

Click a row to open the app's side panel, with everything else: its widget
and what came from its stack. The **⋯** at the end of a
row holds **Edit**, **Move to** and **Delete**.

Each app has a name, a description, an icon, a category, its stack and
container, its ports (**Host port**, **Container port** and **HTTPS port**, the
one Caddy serves it on), an optional link, and optionally a widget with its
extra settings (its key among them).

- A new console starts with an empty catalogue: no apps and no categories.
  Add yours with **Import** or **Add link**.
- No two apps share an HTTPS port: it is how the console tells which app a
  request is for.
- An empty link means the lab's own address on the app's HTTPS port.
- **Category** is free text. Click the box or its arrow to see every category
  in use, the current one ticked; typing narrows the list, and a new name
  starts a new category. The same box is in Add link, the edit panel and
  Import.
- **Description** comes right after the name, the full width of the panel, and
  shows under the app's name on every homepage. Plain text, at most 120
  characters (the same limit as a group's), with a count under its label. It
  can be left empty.
- An app's edit panel asks only what you decide: name and description, icon,
  category and widget. Its stack, container, image and ports come
  from its stack and are shown under *From the stack*. A link of its own, if
  it has one, is kept there with *Clear*.
- Which groups may open an app is set on each group, in its *Apps* panel. See
  [users, groups and personas](/docs/console/users-groups-personas/#what-a-group-may-open).

The apps table shows each category under a small heading, and one status per
app: **Running** (green), **Open around Caddy** (red: anyone on the home
network can open it on the NAS's own address),
**Stack not deployed**, **Container not found**, **Not checked** or **Outside
link**. Hover a status for its reason.

### Order

There is no order number to type. Drag a row by its grip, which shows when the
pointer is on the row, to another place in its own category. With the
keyboard: tab to the grip, press Space or Enter to pick the app up, the up and
down arrows to move it, and Space or Enter to drop it (Escape cancels). The new
order shows at once and is saved on the drop; while it saves, the grips wait.
If the save is refused, the apps go back where they were and a red toast says why.
This orders the *Apps* list only; each homepage keeps its own order.

A category moves the same way: drag its heading by the grip before its name,
which sits in the same column as the rows' grips. The new order of the
categories is saved on the drop, and is the one a new homepage starts from;
existing homepages keep theirs. If the save is refused, the categories go back
and a red toast says why.

Each heading says how many apps the category holds and folds it: click the
heading's name, or its arrow, to hide or show its rows. **Collapse all**, at
the right end of the list's search row, folds every category, and then reads
**Expand all**. Folds
last while the page is open, and dragging a category leaves every fold as it
is.

To put an app in another category, use **Move to** on its **⋯** menu: pick a
category in use, and the app moves to its end; **New category…** opens the
edit panel at Category. If the move is refused, the app goes back and a red
toast says why.

The search box, the top row of the list itself (*Search apps*), narrows it
by app name, stack, container or category; categories with no match hide,
and a folded category with a match opens until the search is cleared. Its
own × clears it, and so does **Clear filters** while it holds text; a
search with no match says *No app matches the search.* Each category heads
its apps as a shaded band with its name and how many apps it holds. The search stays in the
address (`#apps?search=…`). While it holds text, every grip is held: clear
it to drag. Every list in the console is laid out the same way: its title,
description and actions on one line, then the list as one framed unit, its
search and other filters on top (no such row on a list without filters),
the bar for ticked rows under them, then the table. On a narrow screen the
search box takes a line of its own.

Each row has a tick, each category heading a tick for its shown apps, and
the header a tick for every shown app. With any ticked, a bar says how many
(and how many of them the search hides) and offers **Move** and **Delete**.
Both act on every ticked app, the ones the search hides too, and name each
one first, marking those the search hides. **Move** opens a side panel
(`#apps/move`): pick a category in use or type a new name. **Delete** asks
first, naming the homepages the apps leave; it waits, saying why, until the
homepages are read (**Try again** if they could not be). Each is one
request, and every homepage is rewritten once. If either is refused, the
ticks stay.

A new or imported app goes to the end of its category, and so does an app
moved to another category. Order numbers are still stored, but only the
console writes them.

### Icons

Apps, links, imported apps, groups and homepages share one icon field: the
icon itself. Hover it to see its name. Click the icon (or press Enter or Space
on it) to open *Pick an icon*; with no icon yet it shows an add-image mark. You
never type an icon by hand. An icon set
before this field changed, in any form gethomepage reads, still shows and is
kept until you pick another.

*Pick an icon* has one search over every icon set gethomepage reads:
[dashboard-icons](https://github.com/homarr-labs/dashboard-icons),
[selfh.st](https://selfh.st/icons/),
[Simple Icons](https://simpleicons.org) and
[Material Design Icons](https://pictogrammers.com/library/mdi/), plus *Your
icons*. Results show as pictures; hover one to see which set it comes from.
If a set's list cannot be read, the picker names it and offers **Try again**;
the other sets still work.

**Your own icons:** in *Pick an icon*, add an icon in one of two ways:

- **Upload** a PNG, SVG or WebP of up to 256 KB. The file name becomes the
  icon name.
- Paste an **Image address** (`https://` only) and press **Add**. The console
  fetches the image once and keeps its own copy. **Save as** suggests a name
  from the address's file name, or the app's name if the address has none,
  made unique; you can change it first. The new icon is picked at once.

The console checks both the same way: PNG, SVG or WebP only, 256 KB at most,
and no SVG with a script, an event handler or a link outside the file. An
address may be on the internet or inside the lab (the NAS, the tailnet, a
private address). The console reads only an answer that says it is an image
(or plain `application/octet-stream`, whose bytes are then checked), after any
redirects, and keeps just the picture; if it fails it says why: not
an image, too big, or unreachable. Every running homepage restarts
to show a new or deleted icon, and a toast says what was done and how each
restart went; it is red, and stays until closed, when one failed. An icon
cannot be deleted while an app, a group or a homepage uses it, including a homepage that names it in its
[raw config](#raw-config).

### Import from a stack

**Import**, beside the *Apps* heading, opens *Import from a stack* in a side
panel (`#apps/import`). Pick a stack Portainer has deployed, and the console
shows one card per service, with the ports it publishes filled in from the
stack's values. The stack picked is part of the address
(`#apps/import/<stack>`), so a link opens the panel on it.

1. Tick the services that are apps. Editing a card ticks it.
2. Check each card: name, host port, HTTPS port, icon and category. The
   name comes from the service (`immich_server` becomes *Immich server*);
   change it if you like. **Icon** and **Category** start empty and must be
   filled. **Category** suggests the catalogue's categories; type a new one
   to start it.
3. Choose **Add N apps**. The button waits, and says why, until every ticked
   card is complete and no two share a name or an HTTPS port. The apps go to
   the end of their categories, in the order of the cards.

A port the console cannot work out is left for you to type; nothing is
guessed. Apps already in the catalogue are skipped, never changed, so
importing again never adds an app twice. An imported app has no widget: you
pick one on the app afterwards. Closing the panel with
cards ticked or edited asks first; while cards are being added it stays open.

**Add link**, beside **Import**, opens a side panel (`#apps/create`) for an
app that is not a container. Apps that run in a container come only from
**Import**. A link has a name, icon and category, and one **Address**:

- **The lab's own address with a port**, such as
  `https://nas.example.ts.net:<SONARR_HTTPS_PORT>`: a lab link. The console
  reads the HTTPS port from it, and the link opens behind the access check,
  like any app. An
  optional **Host port** is used only for the status dot on homepages. The
  lab's address without a port is refused until you add one.
- **Any other `https://` address**: opened as it is. The lab's access check
  does not cover it; the panel says so.

The lab's address is set in [*Settings → General*](/docs/console/#general-settings);
while it is not, the address help links there. Until it is set, every address
is taken as an outside one. Editing a lab link shows its address
built from the lab's address and its stored HTTPS port.

*Pick an icon*, opened from the icon, comes over the panel as a second panel. Closing it with anything
typed asks first; once the link is added the panel closes and the screen says
*Added <name>.* A link's row shows *Link* where an app shows its stack and
container, and **Edit** opens the same fields. Apps added by hand before there
were links keep their stack and container, and stay editable as before.

### A stack that is not deployed

An app whose stack Portainer does not hold is dimmed and shows **Stack not
deployed**, with the reason on hover, instead of *Container not found*. It can
still be edited, deleted and dragged, and it is back to normal once the stack
is deployed. Homepages show it as before.

### Direct access

An app's status says whether its port is reachable only through Caddy or also
**around Caddy**, straight from your home network: **Open around Caddy** in red, with
the addresses on hover. To close it, publish that port on `127.0.0.1` only,
in the stack's compose file.

### Widgets

The console never picks a widget for you: a new or imported app has **No
widget** until you pick one. (Apps that already showed a widget when this
changed kept it.) The app's edit panel shows it as one **Widget** row: its
icon, name and one line on what it reads (for example
`Custom API · <app>:<port>/<path>`, or `sonarr:<port> · Extra settings ·
key in extra settings`). With no widget, **Choose** on that row opens the list
of every widget straight away.

**Configure** on that row opens the widget's own panel on top of the app's
(`#apps/<id>/widget`). **Done** hands the widget back to the app's panel, and
**Save app** there saves it with the rest of the app; × or the browser's Back
closes it, asking first when you changed something. Under its title, **Reads
from** gives the address the console fills from the app's container and
port, for a widget that reads one; you never type it.

- **The widget picked**, as one row: its name, **Docs** (its gethomepage
  docs page), and **Change**, which opens every widget gethomepage v2.6.0 draws (the
  console's default homepage version; when the homepages run another, set on
  Updates, the panel and the Updates page say so) in a panel of its own over
  this one (`#apps/<id>/widget/pick`): one searchable list, each widget with
  its one-line description. **None** (icon and link only) and **Custom API**
  (an address the homepage reads JSON from) are there too. Picking one
  brings you back with it picked; closing the list picks nothing.
- **Extra settings**: everything else the widget takes, as YAML, added to the
  widget on every homepage showing the app. That includes its key (for
  example `key: …`, or Deluge's `password: …`), a Custom API's `mappings`
  and `headers`, and a `version` (Pi-hole `6`, Immich `2`). **It is plain
  text: a key or password typed here is stored as plain text and shown back
  here, in the homepage's raw config and in backups.** There is no separate
  key box. **Format** tidies it to two spaces, and Done formats it too; a
  line that does not parse is named under the box. The console fills in
  the widget's address (`url`) and, for Portainer's widget, `env` (the lab's
  Portainer environment), so a line naming either is refused: *Line N:
  `<key>` is set by the console; take it out.* (the refusal shows under the
  app's **Widget** row). A `type:` line is kept, but the widget you picked
  wins, and a note under the box says so. A widget is written even with no
  key; its row says "no key yet" when the widget takes one. While a widget
  is picked, the box says under it *Changing the widget clears these.*, and
  it does. Its ⓘ, and the panel's **Docs** link, open the widget's own docs
  page.

A stored widget this console does not know is named as not known and stays,
with its extra settings, until you change it there.

A homepage reads a widget at the app's container and container port, over the
lab's shared network `homelab-net`, and checks the app's tile there too
(`http://<APP>_HOST:<APP>_CONTAINER_PORT`, from the app's stack) once the
stack joins it. `<APP>` is the app's widget, else its container's name, else
the `*_HOST` key that holds the container's name (Authentik's
`authentik_server`, a renamed app), from the stack's stored values. Until they
are stored the tile is checked at its lab address. A
homepage itself is reached only by its own `homepage-<id>` name, never by
`app`, which every homepage shares. Every app
in the lab's stacks that other stacks reach joins it in its compose file, and
the console makes sure of the network before it creates or updates any stack.
An app of your own, or the address a Custom API reads, has to join it too, as
an external network:

```yaml
services:
  my-app:
    networks:
      - default
      - homelab-net
networks:
  homelab-net:
    external: true
    name: ${HOMELAB_NETWORK:?HOMELAB_NETWORK is required}
```

### Widget keys

A widget shows live status from the app on its homepages, using the key
typed in the app's extra settings. Keys are plain text there, shown back, and
saving them asks for no code.

## Homepages

A homepage is a page of its own. An admin adds, edits (renaming included) and
deletes homepages, and each **group picks one homepage, or none**. Several groups can
pick the same homepage.

A homepage never decides who may open an app. That is each group's own list,
set in the group's *Apps* panel. A homepage only shows apps.

*Homepages* shows every homepage in one table, like *Apps*: its icon and name,
with a faint line under the name giving how many apps it shows, its port and
when its files were last written (*5 apps · port 64101 · updated 11:37*, the
date too when it was not today, or *No apps yet · port 64100*; hidden apps
are counted apart, as in *3 apps · 2 hidden · port 64101*), which groups
it is **picked by**, and its **Status** (its container: **Running**,
**Stopped**, **Deploy failed**, **No container yet** or **Couldn't check**).
When its files could not be written, or have not been since the console
started, the reason shows under the faint line. Click a row to edit it. In
the edit panel, its deploy state, a faint *updated 11:37*, **Open** and
**Redeploy** sit on one line at the top, each with its help behind an ⓘ; a
files failure is said under that line.
The **⋯** menu holds **Edit**, **Raw config**, **Open**, **Redeploy** and
**Delete**. **Open** shows that homepage, the one you clicked, in a new tab,
even one no group picks yet, so you can check it before giving it to anyone.
For ten minutes the homepage address shows it to you instead of your
persona's homepage; after that, or once you sign out or your admin session
ends, it goes back to your persona's. It shows what is saved. It is held,
saying why, while that homepage's container is not running, and while the
lab's address is missing. In the edit panel, the ⓘ beside **Open** then says
*No lab address yet* and offers **Settings**, which takes you to
[*Settings → General*](/docs/console/#general-settings), at the lab address.
Beside the heading, **Defaults** and **Add** each open a side panel with its own address (`#homepages/create`,
`#homepages/defaults`). Closing one with changes not saved
asks first; while it saves it stays open, and once saved it closes and the
screen says what changed.

### One container per homepage

Each homepage runs in its own container, in a stack named `homepage-<name>`,
on the NAS port you gave it when you added it. The port stays the same when
the homepage is renamed, and is changed in its Edit panel. People still open one address,
`https://<your-nas>.<your-tailnet>.ts.net:<HOMEPAGE_HTTPS_PORT>`: Caddy asks the console which
homepage the person's group picks, and sends them to that homepage's port.

A group with no homepage, or whose homepage is not deployed or failed, is sent
to its [persona page](/docs/console/users-groups-personas/#the-persona-page) in
the console instead.

### Add a homepage

**Add homepage** opens *Add a homepage*. Give it a **Name** as you would say
it, such as *Family Room*, a **Title** if it should show something other than
its name at its top, an **Icon**, and a **Port**: the NAS port its container
publishes on. The Port box lists the ports the other homepages hold, each with
its homepage's name, and takes any port you type; a port that is not a number
from 1 to 65535, or that another homepage holds, is refused under the box
before anything is added. Enter adds the homepage. A faint line under the name shows the
stack it makes, `homepage-family-room`: lowercase, accents dropped, anything
else a single hyphen, the same rule a group's id follows. A name whose stack
another homepage already has is refused under the name.

Under them is the same **Apps** section as in Edit, empty at first: **Add
apps** opens the catalogue on top (`#homepages/create/add`), and the apps
picked show by category, to drag into order, with their **Widget** switch and
**Remove**. Then choose **Add homepage**. It is created with those apps in
that order, or with none, and no raw config of its own, so it follows the
[raw config in Defaults](#raw-config-in-defaults). Its container is
deployed once. If another service on the NAS already holds the port, the
deploy fails and a red message names the port: give the homepage another port
in its Edit panel.

A fresh console has no homepages, and a new group makes none. Add one when you
need it.

### Edit a homepage

**Edit** opens a side panel with three tabs:

- **Apps**: only this homepage's apps, laid out like the *Apps* table: each
  category under its own heading, each app with its icon, name and a faint
  line under it. Each app's tick says whether it shows on the page: unticked,
  it stays in the list in its place, dimmed and marked **Hidden**, keeping
  its widget choice, but its tile and status check leave the homepage's
  files. A category's tick shows or hides all its apps, and the header's
  every app shown by the search; each is a dash while only some are ticked.
  Ticks are saved with the homepage, like every other change, and a newly
  added app starts ticked. A **Widget** switch shows or hides an app's widget (a dash
  for an app with no widget). A new app shows on no homepage until it is
  added here; a homepage never changes who may open an app (that is each
  group's *Apps* list), and a widget's key goes into this homepage's files
  only while its app is ticked. **Remove** (on the row's **⋯**) takes the
  app off the list altogether. **Add apps** opens a panel on top
  (`#homepages/<id>/edit/add`) listing the catalogue's other apps by
  category, laid out like the *Apps* list: a search box, with **Clear
  filters** beside it while it holds text, **Collapse all** / **Expand all**,
  category headings that fold, and a tick on each app, each category, and
  one in the header for all shown. **Add** adds every ticked app, the ones
  the search hides too, each at the end of its category. Each homepage keeps
  its own order: drag a category heading to move the category, or an app
  within its category, with the pointer or the keyboard
  (as in *Apps*). Each heading folds its category, and **Collapse all** /
  **Expand all** sits at the right end of the list's search row, as on
  *Apps*; **Add apps** is at the right of the line above the list. Moves land in the
  panel; **Save homepage** saves apps and order together, and rewrites and
  refreshes only this homepage. A new homepage starts from the *Apps* list's
  order. The search box (*Search apps*) works as on *Apps*. Nothing is
  saved until **Save homepage**, and closing with ticks or moves unsaved
  asks first.
- **Look**: the palette and light or dark side by side, then the background
  image, all on one page. Empty fields use the
  shared defaults. The background always comes from the console's **picture
  library**, a `backgrounds` folder beside the custom icons that every
  homepage reads; there is no box to type an address into. The field shows
  the picture itself: choose it to open **Choose a background** in a side
  panel of its own, which offers:
  - **Default (`<name>`)** first, naming the shared default's picture: this
    homepage then shows whatever the shared defaults show. Only the shared
    defaults offer **None** (no picture) in its place.
  - **Uploaded pictures**, each with a preview. Choosing one picks it and
    closes the panel. One that a homepage or the shared defaults show is
    marked *In use*; hovering names them. The trash button removes a picture
    after asking; a picture in use cannot be removed, and the message names
    what shows it. With none uploaded yet, a short line beside **Upload** says
    so.
  - **Upload** takes a JPG, PNG, WebP, GIF or AVIF of at most 5 MB, and picks
    it. Its name is kept in lower case (letters, digits, `-` and `_`); a name
    already uploaded is refused, so rename the file or remove the other first.
  - **Add from an address**: paste a **Picture address** (`https://` only, no
    other port, no password in it) and a name under **Save as**, then choose
    **Add**. The console fetches it once, through the same checks as custom
    icons, and keeps its own copy, so a visitor's browser never fetches it
    from the internet. It is refused, saying why, when the address is not
    `https://`, cannot be fetched, is larger than 5 MB, or is not a JPG, PNG,
    WebP, GIF or AVIF picture (an SVG is refused).
  - A background saved earlier as an address shows *From an address — add it
    to the library*, with **Add**, which fetches it the same way and picks
    the stored copy.
  - Every homepage can use every picture in the library. Like custom icons,
    the pictures are files in the homepages' folder, not in the console's
    database, so the [backup](/docs/console/backups/) does not carry them.
  - After an upload the running homepages restart so they can show it.
- **Name & icon**: the **Name**, the **Title** shown at the top of the
  homepage (empty shows its name), and the **Icon** shown on its card in the
  console. A new name is saved with **Save homepage**, under the same rules as
  when it was added: a name another homepage's stack already has is refused
  under the name. The stack is named again from it and moved, keeping its
  port, so nobody's address changes. The **Port** box is the same as when
  adding; a new port is saved with **Save homepage** and the container moves
  to it. An old `#homepages/<id>/rename` address opens this tab.

Turning a widget on puts the app's key into this homepage's files, so saving
it asks for your code. **Save homepage** (or **Add homepage**) then opens
*Confirm with your code*, naming the widgets being turned on; type the code
and choose **Confirm**. A wrong code is said in a red toast; the dialog stays,
its code box empties and keeps focus for the next one. **Cancel** goes back to the panel with nothing lost. A save that turns no
widget on asks for no code.

Every homepage has *Switch persona*. A homepage that `admins` picks also
has *Console*.

**Delete** removes the homepage's stack and folder; groups that picked it then
have none, and their people land on their persona page.
**Redeploy** sends the stack to Portainer again when the homepage is not
running or its last deploy failed.

Each homepage's badge says what Portainer holds for it now:

- **Running**: its container is up.
- **Stopped**: its container exists but is not running. Redeploy starts it again.
- **No container yet**: Portainer holds no container for it.
- **Deploy failed**: the last deploy failed. Hover the badge for the reason; it is also written under the name.
  This includes a deploy Portainer took but could not start: a compose run that
  failed (such as a missing network, with Portainer's own reason), a container
  that stopped, or no proof the deploy ran five minutes later.
- **Deploying…** while a deploy is under way: until a container this deploy
  made, or Portainer's finished status for this deploy, shows it running (up
  to five minutes). If Portainer keeps the container because nothing changed,
  that container running what this deploy sent (its label carries the
  deploy's fingerprint) is enough. **Couldn’t check** when Portainer could not
  be read.
- Once a deploy of a homepage has been confirmed, people keep being sent to
  its last good deploy while a later deploy is under way, and after one fails.
  Before any deploy is confirmed, they get their page in the console instead.
- **Deploy did not finish**: a deploy said to be under way for longer than any
  deploy takes, usually because the console restarted partway. Redeploy.
- **not deployed yet** (amber, beside the badge): the homepage still runs
  another gethomepage version than the one saved on Updates. **Redeploy N
  homepages** on Updates sends it the saved one.

### When homepages cannot be deployed

When the console cannot create homepage containers, Homepages says so once,
at the top, with the reason, and Redeploy is held. It does not retry on its
own. While that notice is up, a homepage's earlier deploy failure is not
repeated on its badge or under its name: the badge shows what Portainer holds.
The reasons:

- The console was started without `HOMEPAGE_HOST_DIR`, so it does not know
  where the homepage folder is on the host. On the NAS its stack sets it from
  `HOMELAB_ROOT`; a console run on its own must be given it when started.
- The homepage folder is not mounted into the console.
- Portainer is not configured.

Fix the cause and redeploy the console. Every homepage is then deployed.

One more refuses a deploy (the row says **Deploy failed** with the reason):
the lab's shared network `homelab-net` is missing and Docker would not make
it. Make it with **Create** on the console's [Networks](/docs/console/networks/)
screen, then deploy again.

### The gethomepage version

Every homepage container runs the same gethomepage version. The console holds
it, and a new console starts with none: no homepage is deployed until you set
one. Its home is the **Version** tab of **Homepages → Defaults**: the
**gethomepage** box shows the saved version, and **Save defaults** stores a
new one. Under it, one line says how it stands against gethomepage's newest
release: *v2.7.0 available · Use it* (**Use it** fills the box; you still
save), *Up to date*, or *Not checked* (hover for why). While none is
set, Homepages shows a banner, *Pick a gethomepage version to deploy
homepages*, with **Set version**, which opens Defaults on that box. You can
still create and edit homepages meanwhile; each shows *Not deployed*.

Saving a new version only stores it, like any Save: nothing is sent, and each
homepage still running the old version shows *Not deployed yet* in the
homepages list.

To send it, press **Redeploy** by **Defaults** (it redeploys each homepage
behind; it is held, saying why, while none is or no version is set, and hidden
while there are no homepages).
The rollout side panel opens on a plan listing each of those homepages,
nothing sent yet. **Start** redeploys them one at a time on the saved version,
each online before the next, and a toast says how the run ended. If the console cannot deploy
homepages here, the plan's first row says *Nothing sent* in red, with the
reason, and **Start** stays held. The widget list in an app's widget panel is
for gethomepage v2.6.0; on any other version the widget panel says so.

### A group's homepage

On *Groups*, open a group's **⋯** menu and choose **Homepage**. Pick one from
the dropdown, or **None**, and choose **Save homepage**.

To use a homepage that does not exist yet, choose **Add homepage…** at the end
of the dropdown. *Add a homepage* opens on top; once it is added, it is picked
here, and **Save homepage** saves the pick.

- Picking a homepage that shows any widget asks for your code, because the
  group's people then see that widget's data. Picking **None** asks for no
  code.
- Leaving a homepage never deletes it.
- A new group picks no homepage. Its people land on their page in the
  console until you pick one.

If a group picks a homepage that shows apps the group cannot open, its row on
*Groups* carries the badge **Shows apps it cannot open**, naming them when you
hover it, and its Homepage panel says the same. The apps stay on the homepage,
and the group's people still see their tiles: **opening one shows the
not-allowed page**, not the app. Add the apps to the group's *Apps* list, or
take them off the homepage.

**A new app shows on no homepage** until you tick it on one. No homepage
follows the catalogue.

You can merge homepages by having several groups pick one.

### Shared defaults

**Defaults** opens *Shared defaults*: what every homepage starts from, in
three tabs. **Version** holds the
[gethomepage version](#the-gethomepage-version). **Look** holds the default
palette, mode and background (laid out as a homepage's Look), for any
homepage whose own look leaves them empty. Its background picker offers
**None** (no picture) where a homepage's offers **Default (`<name>`)**. **Raw config** holds the
[raw config every homepage gets](#raw-config-in-defaults). **Save defaults**
keeps all three, from any tab, and writes every homepage again; each tab keeps its edits while you switch.

The lab's address is not per homepage: every homepage sits behind the one
homepage address. It is in
[*Settings → General*](/docs/console/#general-settings). Changing the lab's
address there writes every homepage's files again and redeploys each.

### Status dots

An app on a homepage can carry a status dot. The console adds the check only when the lab
address is set and the homepage's settings name a `statusStyle`. The shipped
default does, so new homepages get dots. A homepage without a `statusStyle`
looks as it did before.

Where the app's stack is on the lab's shared network and names the app there
(`<APP>_HOST` and `<APP>_CONTAINER_PORT`), the check goes straight to the app
over that network. Otherwise it goes to the app's Caddy address, the way a
browser would. Either way it follows redirects, and gethomepage counts any
answer up to 403 as up. So:

- **Green** means the app answered, or, through Caddy, Caddy or the console's
  sign-in page did. An app checked through Caddy and behind the console's
  sign-in shows green even when the app itself is down.
- **Red** means the app (or Caddy) could not be reached, or answered with an
  error.

*Console* and *Switch persona* are checked at the console's container
(`CONSOLE_HOST` and its port), over the shared network, not through Caddy.
While either is unknown they get no check. Links always open the lab address.
An app with a link of its own, such as pgAdmin under a path, is checked at its
HTTPS port, not at its link, when it is not named on the shared network.

## Raw config

Raw config is text in gethomepage's own formats, laid over what the console
writes. It comes in two layers: the raw config in **Defaults**, which every
homepage gets, and each homepage's own, which wins over Defaults key by key.

### Raw config in Defaults

**Defaults** on *Homepages* holds, on its **Raw config** tab, the same file
pills as a homepage's raw config (below). A fresh console starts it with the
[shipped default](#the-shipped-default). **Save defaults** writes every
homepage again, and a homepage follows every later change for each file it has
no text of its own in. **Restore default** works here too, and **Effective**
shows the files a homepage with no apps and no text of its own gets.

### A homepage's own raw config

**Raw config** in a homepage's menu opens a wide panel with your own text for
that homepage. A new homepage's files start empty, so it follows Defaults.
A row of pills picks the file. The open file shows the text it gets
**From Defaults** above your own editor, which is headed by the file's name
(`settings.yaml`, `custom.css`); type there to set keys of your own, and your text wins over Defaults,
key by key. **Use Defaults** clears your own text for that file, so after
**Save** it follows Defaults again; **Follow Defaults**, at the panel's foot,
does that for every file at once. Comments and order stay as you type them; each
YAML file has **Format** (two spaces deep) and is formatted on save, and a
line that does not parse is named under its box and nothing is saved. A
refusal from the console that names a file is said under that file's box too,
its file opened; any other is a red toast. Saved, and following Defaults
again, are toasts.

There is one editor per file, one pill each:

| Pill | What it holds |
|---|---|
| settings | gethomepage settings, such as `headerStyle: clean`. |
| services | Changes to the apps this homepage shows. |
| widgets | The info widgets along the top, such as `- datetime:`. |
| bookmarks | Groups of links. |
| custom.css | Extra styles. |

Two buttons at the right of the pills open a dialog each:

| Button | What it shows |
|---|---|
| Effective | Each file as the homepage gets it, from what is saved, widget keys as typed in each app's extra settings. |
| Reference | Every gethomepage v2.6.0 key, what it does, and where it is set: in Look, in raw config only, written by the console and changeable here, or by the console alone. |

**Save** keeps every changed file together, all or nothing, and the homepage
reads its files again. It asks for no code: raw config cannot add a widget or
carry a key.

### How it merges

The console writes its files, the Defaults' text is laid over them, then the
homepage's own text over that, each layer by these rules:

- **settings**: merged key by key, deeply. A list replaces the list. `layout`
  merges per group of apps.
- **services**: written as `- <group>:` then `- <app name>:`, as gethomepage's
  services page shows. An entry changes only an app this homepage shows, and
  may add only `description`, `siteMonitor`, `statusStyle`, `showStats` and
  `target`, plus the widget's `fields`, `highlight`, `headers` and
  `hideErrors`. The widget keys apply only where the app's widget shows. An
  entry for an app the homepage does not show is ignored, with a warning on
  save.
- **widgets**, **bookmarks** and **custom.css**: your text replaces what the
  console would write.

### What the console owns

- The title, theme, palette and background image are set in **Look**.
- `base`, `providers`, `logpath` and `instanceName`, and a widget's `type`,
  `url`, `key`, `version`, `env` and `mappings`, are the console's alone.
- New services are refused. Add the app to the catalogue instead, so who may
  open it follows it.

`custom.js` is always written empty, and no editor offers it: a script on a
homepage would run in the browser of everyone who opens it.

### What is refused

A save is refused, with the file and line, for:

- text that is not valid YAML, a key given twice in one place, or the wrong
  shape for the file;
- a key the console owns, as above;
- `{{` or `}}` anywhere, comments and CSS included, because gethomepage reads
  them as templates. In CSS, write nested closing braces as `} }`;
- a literal secret: any key named `key`, `password`, `token`, `secret`,
  `apiKey` or `username`, or a header whose name looks like it carries a
  secret, such as `X-Auth-Key`;
- YAML tags (anything starting with `!`), anchors and aliases;
- a link that is not `http` or `https`, an image that is not `https`, or an
  icon gethomepage cannot read;
- `</` in custom.css;
- an empty `background:`, which would remove the Look image;
- a new service;
- more than 65,536 characters in one file.

Unknown keys are kept with a warning, since gethomepage ignores them.

### The shipped default

The raw config in Defaults starts from the shipped default on a fresh
console, so every homepage gets it until you change it. It gives:

- boxed groups of apps side by side in columns of equal height, up to four;
- status dots;
- the version hidden;
- a blurred, dimmed background, once Look has an image;
- resources, date and search widgets along the top.

**Restore default**, in Defaults, puts its settings and widgets back in the
editors. Nothing changes until you choose **Save**. Services, bookmarks and
CSS are left alone.

A `layout` entry named `"*"` is the console's own. It applies to every group
of apps, including groups added later, and a group named in the text wins
over it.
