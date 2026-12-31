---
title: Stacks and values
description: Creating stacks from their repositories, setting their values, and applying changes.
sidebar:
  order: 3
---

Every stack's settings are **values**: the variables its compose file reads,
listed with placeholders in its repository's `.env.example` (a template, never
values). The console holds them and sends them to
Portainer as the stack's environment. Compose fills them into the compose file,
so a value can set a port, an image tag or a folder path as well as a
container's own settings.

## Required, generated

A field marks only what is unusual about its value, with small marks beside
its name. Each mark explains itself: hover it, focus it with the keyboard, or
tap it (it stays open until you tap away or press Escape).

- **required**, a red **\***: every value the compose file reads without a
  default. Only container ports and hosts have a compose default (the image's
  port, the container's name), so every other value comes from the console:
  folders, addresses, admin emails, outside tokens, and every published port,
  image version, user ID and time zone. The asterisk
  says why it is required, for example when a service needs a value the stack
  could deploy without.
- **Needed only by part `<part>`**, a puzzle mark: a value only an optional
  part of the stack needs, while that part is off. A stack can describe
  optional parts in *part manifests*: JSON files in a `parts/` folder inside a
  service's build context, read from the stack's branch beside its compose
  file (only automation has them today). Each names its switch (a route
  picked for a kind of message, a list value holding an item, or a value
  filled) and the values it needs. While the switch is on, those values are
  required like any other (the asterisk names the part and its switch);
  while it is off, they are never *Missing*, and one never saved is sent
  blank. The page follows the switch as you change it, before **Save**. A
  manifest that cannot be read is named at the top of the stack's page, and
  its values are then asked for as the compose file reads them. See
  [automation's optional agents](/docs/stacks/automation/openclaw/#optional-agents).
- **Missing**, an amber mark: a value the compose file reads without a
  default that the console has not saved. The mark follows what you type,
  before you save. **Save** never stops on it: you can save part of a stack's
  values and finish later. Apply, Redeploy, Pull & redeploy, creating a stack,
  Deploy missing, a shared value's **Redeploy N stacks**, a rollout's
  **Retry**, a database
  password's **Generate new** and the admin password's **Change password**
  (for every running stack it reaches, before Postgres changes) stop, naming
  it, until it is saved; one that sends several stacks checks them all first
  and sends none. A value saved blank is empty on
  purpose and goes, where the compose file allows it; where it does not, the
  deploy stops naming it.
- **generated**: no mark of its own. A secret you make with **Generate** in its
  **⋯** menu, from a cryptographic source, then **Save**. The console never
  makes one on its own: left empty it stays empty, and a required one is
  *Missing*. It carries the secret mark, is masked on screen and never written
  to the activity record. **Reveal**
  shows it when you need it outside the lab.
- **set by the console**, a robot icon: a value the console writes itself on
  every create and apply, such as networking's proxy secret. There is nothing
  to set.
- **secret**, a key icon: masked until revealed, and never written to the
  activity record. A value is secret only when you mark it so, or when the
  lab declares it (a generated value, one the console sets, a picked
  credential, a category kept secret, or a value the stack's schema declares
  secret, such as a database password or an OIDC client secret). A name that
  sounds secret, such as `API_KEY`, is not enough; a new value starts not
  secret. Values the console hid by their name before keep that mark. A saved
  value's ⋯ menu has **Make secret** or **Make plain**, which change only the
  mark, and a toast says which; a value the lab declares secret, or one using
  a secret shared value, offers **Make plain** disabled, saying why.
- **shared**, a link icon: the field uses a shared value, kept once in the
  console. Its link icon beside the value is filled, and its lock reason reads
  **Shared value**, naming the shared value only when its name is not the
  field's own. See
  [shared values](#shared-values).
- **HTTPS port**, **Host port** or **Container port**, a tag on a port value:
  which door it is (Caddy's on the tailnet, the NAS side of the mapping, or
  what the app listens on). Hover, focus or tap it for who reaches the app
  there.
- **set by the app**, said in the ⓘ: a port the app keeps in its own settings
  (the arr apps, Jellyfin, Emby). Change it there first, then here to match.
  A linked one keeps the shared-value lock and is changed on its shared value;
  an unlinked one stays editable here.
- **what it is for**, an ⓘ: hover, focus or tap it to read the value's help.
  Nothing is printed under the name, so the boxes stay in line.
- **not checked**, a quiet word on the row: the console has no rule for this
  value's format and stores it as typed. Every value adopted from Portainer
  (or added by hand, with no entry in the stack's form schema) carries it,
  whatever its tags or help. A value the schema knows carries it only when it
  is not checked and has no help of its own. Hover, focus or tap the word to
  read why.

Which values are required is read from the stack's compose file as it is now
(its branch first, Portainer's copy when the branch cannot be read), so a key
added to the file shows the next time the page reads it. Until the file is
read, or when it cannot be, a field claims nothing: no asterisk. Generated and set-by-the-console are the console's own, and show
either way. The **Deploy missing** run reads each stack's file the same way, and
names no missing value for a stack whose file it could not read.

An empty value carries no tag. A required one never saved is *Missing* (the
amber edge); one empty on purpose needs no mark. *Changes deployment* is still
written out as a badge; like the marks, it opens its reason on hover, on
keyboard focus or on a tap.

A few values come from a **set** kept in Settings rather than being typed: a
Git credential fills `GITHUB_PAT`, a set of a kind you made fills that kind's
keys. Those fields give way to one row per kind, which opens a side panel to
choose. See [on a stack's page](/docs/console/credentials/#on-a-stacks-page).
The keys of a kind of message (such as `GRAFANA_ALERTS_SEND_TOKEN`) give way to
one row, `GRAFANA_ALERTS_SEND`, that picks a route: **None**, your routes, or
**Add route…**. The pick is a change like any other, stored by **Save**. See
[Alerts](/docs/console/alerts/#on-a-stacks-page).

The same marks are in each repository's `.env.example`: `# required` and
`# generated` on the line above a key. Every key there holds a placeholder,
never a value: the values are entered in the console (compose has no default,
except for container ports and hosts).

## List values

Some values hold several items joined by one character, such as a list of
remote shares separated by `;`. A saved value's ⋯ menu has **Make it a
list…**: pick the separator (semicolon `;`, colon `:` or comma `,`), and the
field shows one box per item. **Make it a single value** turns it back into one
box; the value itself does not change. Either is stored at once, and a toast
says which.

In a list field:

- each item has its own box, with a ✕ that removes it;
- the **＋** beside the name adds an empty item and puts the cursor in it;
- **Enter** in an item adds the next one below it;
- empty items are dropped, and items are trimmed.

An item that holds the separator, or repeats an item above it, is refused: it
says why under its box and is left out of the value until you change it.
**Save** joins the items with the separator into the one value Portainer gets,
and **Copy** copies that joined value. A list field using a shared value shows
its items locked, like any linked field.

## Keys required together

Some keys only make sense together: remote shares need their folder, their list
and where the NAS mounts them, or none of them. A value's ⋯ menu has
**Required with…**, which opens a side panel listing the stack's other keys:
tick the ones that go with it and press **Save**. Untick them all to end the
set. **Not required with others** takes one key out of its set and leaves the
rest together. Both are stored at once.

Each key of a set says *Required with A, B* under its box. The rule:

- if any key of the set holds a value, each blank key of the set is
  **Missing**: marked like any missing value, counted in the missing chip, and
  Deploy, Apply and Redeploy stop on it;
- if every key of the set is blank, none of them is Missing, even one the
  compose file requires.

The rule follows what you type, before you save, as the Missing mark does.

## Shared values

A value used by more than one stack is a **shared value**: kept once in the
console, under one name, and used by a field of each stack through a link. No
stack keeps a copy. Every shared value is listed on the **Variables** page with
Kind *Shared*: its name in capital letters, its value (masked when secret) and
the stacks using it, 25 a page. **Add value**, beside the page title, adds one
(its name formats itself as you type, as on a stack, and the form checks that
a new name starts with a letter); a row opens it in a side panel to change or delete. A secret one is masked
until you show it, is listed under Kind *Secrets* too, and never appears in
History.

The lab's own shared values include each app's port (used by its stack and by
`networking` for Caddy), `CADDY_METRICS_HOST_PORT` (`networking`, `monitoring`),
the arr apps' API keys and qBittorrent's login (`downloaders`, `automation`),
Jellyfin's admin user and password (`media`, `downloaders`), and
`POSTGRES_USER` and `POSTGRES_PASSWORD` (`databases`, `auth`, `media-sync`),
and `HOST_IP`, the NAS's LAN IP, which an IP lab address in **Settings →
General** is saved as. A value has the same name in every stack that uses it.
When a stack's page opens, each value its compose file reads that the stack
does not hold yet and a shared value is named after is stored and linked to
it, so it shows filled as **Shared value** (stored only, nothing is deployed).

A field using a shared value reads **Shared value** on the stack's page and
in the create-stack dialog (**Shared value: `<name>`** when the shared value has
another name than the field). It is read-only and links to the shared value. A field that holds its own value
under the name of a shared value, with a different value, is marked
**Differs from its shared value** with a **Link** action that makes it
use the shared value, which stays as it is; Link first lists the change for
**Confirm**, then redeploys the stack. A field you kept apart (by choosing **Type a value**)
is not marked.

The **create-only** shared value `POSTGRES_USER` is read by Postgres only at
its first start. It is set when a stack using it is first created; while a
stack using it runs (or Portainer cannot say), a change to the value or to a
field's link is refused, with the reason, on every path.

On the Variables page every variable is one list with *Variable*, *Stack* and
*Value* columns. A dot before each name says where it stands; hover it for why:

- red, *Missing*: a required value with nothing saved, as Redeploy would
  refuse it. A required value never saved is listed too, empty, so it can be
  found and filled. A key with a compose default is never Missing;
- amber, *Changed*: saved, but Portainer runs another value (not deployed yet);
- green, *Live*: Portainer runs the saved value.

When Portainer could not be read there is no dot, and the hover says so. A
secret's value stays masked; one with nothing saved, or picked from Settings,
says where its value comes from in the Value cell instead.

**State** filters by those three, beside **Stack** and **Kind**. **Kind**
picks what it lists:

- *All*: every variable of every stack, secrets first. A secret's value is
  masked; a plain one is shown.
- *Secrets*: only the secret ones, set or not. The count beside **Variables**
  in the menu is the secrets not set yet.
- *Shared*: one row per shared value, secret or not, with the stacks using it
  in its *Stack* cell (*not used yet* when none does); add a **Stack** filter to see only the shared values that stack
  uses.

A shared variable carries a link icon after its name; hover it for
the other stacks sharing it (*Shared with media-sync, databases*). A variable
that differs from its shared value carries a broken-link icon instead
(*Differs from its shared value*). A variable that is not shared has no icon. The copy icon at
a row's end opens a menu: **Key** copies the name, **Value** the value (a
secret shown masked; disabled when the console holds no value). The search box
(*Search variables*) matches a variable's name, in every kind; its × empties
it. While any filter is in use, the search included, **Clear filters**
empties them all. When the filters hide
everything, the list names them and offers **Clear filters**. A stack
variable's row opens a side panel on the same page, where its value is
changed and saved as on the stack's page: a secret stays masked until you
reveal it, the stack then needs a redeploy (a foundation stack's save is only
kept by the console, and says so; the console's own save there is only kept
too, and says to redeploy the console from its stack page, where the guarded
redeploy is), closing with unsaved changes asks first,
and a value the stack's page would not edit (picked, changed through its own
action, using a shared value, set by the console, or anything while Portainer
is unreachable) is shown read-only, saying why. A shared value's row opens its own side panel. The arrow icon at
the end of a row opens the stack; for a shared value several stacks use, it
lists them to pick from.
When Portainer cannot be read (it does not answer, or refuses the key) and the
console has no stacks from an earlier read, *Overview*, *Stacks* and the stack
variables say they could not be read, with **Try again**, never that there
are none (or zero counts, or nothing needing attention); the notice at the
top says why, and the Stack filter says it could not read its options. Kind
*Shared* still lists and edits the shared values, which the console holds
itself; each names the stacks the console records as using it, and one with
none recorded says *usage not known* rather than *not used yet*. Stacks already read stay on screen.
The kind is part of the address (`#variables?kind=shared`), so it survives a
reload.

- **Use one on a stack.** Beside any field you can edit, the link icon
  (*Shared value*) opens a short menu: **Type a value**, then each shared
  value by name under *Shared values*; a tick marks the one in use. A field
  using a shared value is read-only, shows the shared value, and its link
  icon is filled. Its menu then has **Edit `<name>`** in a footer under the
  list, always in view however long the list scrolls; it opens that
  shared value's side panel over the stack page, the same panel as on
  Variables: change it, Save, and redeploy the stacks using it from there.
  Closing it leaves the stack page as it was, and a saved change shows on the
  field at once.
  Choosing **Type a value** again puts back what the field held before you
  picked (your unsaved edit, else the saved value). A field whose value or
  shared value you changed is marked **changed**, with an accent edge, until
  you **Save** or **Discard changes**, or put it back by hand. **Save** stores the
  link, not a copy, so the field always has the shared value's current value.
  **Redeploy** and creating the stack send that current value. History records
  that the field started or stopped using it, and hides a secret one's value.
- **Link a key other stacks hold too.** A field whose key other stacks in the
  lab also hold shows **In N stacks** (N counts every stack holding it, this
  one included) and **Link**. When a shared value for the key already exists
  (one a holder uses, or one named after the key), it always wins as it is:
  there is nothing to pick, and Link never changes it. Otherwise, when they
  all hold the same value, Link makes one shared value named after the key.
  When they differ, Link lists each value with the stacks holding it (a
  secret's hidden) and the one you pick wins for all. Before any stack's
  value changes, Link lists each one, old value → new (a secret's stacks
  named, its values never shown). **Confirm** links them in the store and
  sends nothing; the stacks whose value moved take it when redeployed, for
  example with the shared value's **Redeploy N stacks** (see **Rollout**
  below). **Cancel** changes nothing. When no value
  changes, Link links at once. To undo it on one stack, choose
  **Type a value** there.
- **Same keys link by themselves.** When the console starts, and after a
  create, a save or an apply, the stacks already holding a key's
  value are linked without asking: the shared value's for the key when one
  exists, else the one (non-blank) value they all hold. Only stacks in
  Portainer count, nothing is sent to them, and no stack's value changes this
  way. A stack holding a different value keeps **In N stacks**; **Link** there
  lists what changes for you to confirm, and the stacks it changes take it
  when redeployed. To keep one stack apart, choose
  **Type a value** there: that field is never linked by itself again, though
  it still offers the link, and linking it by hand lets it join again.
- **A new stack takes the lab's value.** Creating a stack, a key the lab
  already keeps one value for takes that value. The create message names
  those keys.
- **Not every field can.** A field the console sets or one a credential pick
  fills already has a source, so it offers no choice.
- **Change one.** **Edit** a shared value and **Save**. When stacks use it
  and the value changed, the console first lists each of them in a panel on
  top of the form (`#variables/<id>/edit/preview`), one row per stack as in
  the deploy panel: its mark, its name, and under it a short state such as
  *Running · takes it on redeploy* or *Not running · takes it when created*.
  Nothing is sent yet, and × or the
  browser's Back returns to the form as you typed it. **Save** there stores
  the value, and nothing more: no stack is redeployed and nothing is sent to
  Portainer. Each stack takes it when it is next redeployed or created. Each
  stack's History records the change, naming the shared value.
- **Redeploy N stacks**, beside **Save** in a shared value's panel, sends the
  saved value to the running stacks that use it and do not run it yet (N
  counts them). It is held, saying why, while the form has unsaved changes or
  when every running stack already runs the value.
- **Rollout.** **Redeploy N stacks** rolls the saved value out, one running
  stack at a time: each is pulled and redeployed (a git stack from its
  branch), then waited on until its containers are running and healthy,
  before the next starts. Stacks another one reaches go first (from its
  `*_HOST` values), then by name; the
  console's own stack goes last, and the page waits for the console to come
  back. **Redeploy N stacks** opens a side panel with one row per stack: a
  mark at the left (a turning mark while it is worked on, a green check once
  online, a red cross if it failed, a grey dot otherwise), the stack's name,
  its status under the name (*Redeploying…*, *Starting…*, *Online*, or the
  reason it failed), and a timer on the right that counts up while the stack
  is worked on and stops at its final time. A stack the run has not reached
  yet shows how it is running now. Pressing **Redeploy** on a stack the run is
  sending opens that run again. Closing the panel does not stop the rollout,
  and it carries on if the console restarts.
  - **Checked first.** Before any stack is sent, every stack it would
    redeploy is checked for its required values. If any misses one, nothing
    is sent: the rollout panel opens with each stack and the values it
    misses as its first row, *Nothing sent*, in red. Closing the panel
    clears it.
  - **It halts at the first stack that fails**; the stacks after it wait. The
    failed stack's fields go back to its old value, showing as differing.
    **Retry** checks the stacks still to go the same way, then carries on
    from that stack.
  - **Roll back** is offered beside Retry when an admin password change
    halted (see below).
  - **One at a time.** While a rollout runs, another (Redeploy N stacks, the
    admin password, Finish updating, Deploy missing), and a save of a shared
    value or a Link that stacks use, is refused before anything is stored or
    sent, in a red toast naming the one running.
  - While the panel is open, its rows are the status and no toast is
    shown. If you closed it, a toast says when the run ends, or a red one
    where it stopped. History records the rollout.
- **Delete one** only when no field uses it. While fields do, Delete says
  which stacks; choose **Type a value** on those fields first. Deleting asks
  a fresh code from your authenticator; adding and changing do not.
- **Putting back** a field that now uses a shared value is refused in
  History: change the shared value, or type a value on the field.
- **[Import from a backup](#import-from-a-backup)** never fills a field that
  uses a shared value, even an empty one: the shared value owns it. It fills
  only empty fields that use none.

## The database password

`POSTGRES_PASSWORD` is a shared value, used by `databases`, `auth` and
`media-sync`. The console never makes it on its own: type it, or
generate it, once. You can change it in two ways:

- **Type it** like any other value, and **Save**. Save only stores it. The
  next deploy that reaches `databases` or a stack using the password
  (**Redeploy**, **Pull & redeploy**, a shared value's rollout, **Deploy
  missing**) sees that it differs from the one `databases` runs with, and
  changes it inside Postgres first. It then checks that the new password logs
  in, and only then redeploys the stacks in their usual order. If Postgres
  refuses the change or the login fails, nothing is redeployed and Postgres
  keeps its old password; the rollout panel and a red message say why. Before
  `databases` is first deployed nothing needs changing: Postgres takes the
  stored value when it first starts.
- **Change password**, in the field's **⋯** menu on the databases
  screen, changes it safely.
  Type a new password or generate one; the next step lists the stacks it will
  update. Postgres is changed in place and keeps running, the new password is
  checked by logging in with it, then it is stored and the stacks using it
  are rolled out to, shown in the rollout panel, which opens by itself.
  The apps keep running on their own database accounts. If the rollout halts
  at a stack, **Retry** it, or **Roll back**: the old password goes back into
  Postgres, then the stacks already updated are rolled back to it.
- **Reset password**, in the same menu, does the same without the
  current password, for a forgotten password or a stored copy that is wrong.
  It offers no Roll back, as the old password is not trusted.
- If a change could not reach every stack, **Finish updating …** shows under
  the field until it has; it starts a rollout to those stacks.
- pgAdmin keeps its own copy of any server connection you saved there; update
  it by hand.

`auth` and `media-sync` also have their own database account, with its own
password (`AUTHENTIK_DB_PASSWORD`, `IMMICH_DB_PASSWORD`). **Generate new**, in
that field's **⋯** menu, stores a new one and applies the stack; the containers
that log in with it restart, so the app is briefly unavailable. If it is
refused, a red toast says why.

## Create a stack

For a first setup, **Deploy missing**, in the Stacks list's header, creates
every missing stack in order for you.
See [Deploy missing](/docs/setup/order/#steps-4-to-11-in-one-run-deploy-missing).
To create one stack on its own, use the **Create a stack** button, on every
screen. It opens a side panel on the Stacks screen. Creating a stack takes
three steps:

1. **Create stack** adds the stack to the console. Nothing reaches Portainer
   yet.
2. **Go to stack** opens the stack's page. Check its values there: fill in
   each field marked *Missing*, then **Save**.
3. **Deploy**, on the stack's page, creates it in Portainer.

The panel's fields:

- **Name**: type it as you would say it; a faint line under the label shows
  the stack name it makes (*Media Archive* makes `media-archive`), by the same
  rule as a group's id; an underscore becomes a dash too, so `media_sync`
  makes `media-sync`. Portainer keeps that name for the stack's life. Use
  the repository's name, for example `databases`. A name the console or
  Portainer already has is refused.
- **Repository (HTTPS)**: starts empty; type or paste the stack's repository,
  for example `https://github.com/<your-org>/<stack>`. The console never
  guesses it, and **Create stack** stays held until it is filled. Pasting an
  address that names a branch (`…/tree/<branch>`) fills the branch too.
- **Branch or tag**: filled in from the **Default deploy branch** in
  [general settings](/docs/console/#general-settings); usually
  `<deploy-branch>`.
- **Credential set**: which [Git credential set](/docs/console/credentials/)
  clones it, the default set to start with. *None* works only for a public
  repository. The set in *Settings* (Git credentials) then lists this stack.

**Create stack** reads the stack's compose file from that repository and
branch. Each value it reads that the lab already holds as a shared value
(such as `TZ` or `PUID`) is filled in and linked. The panel then says, for
example, *media added. Check its values, then deploy.* and offers **Go to
stack**; it does not move you on its own.

Until it is deployed, the stack is listed under *Stacks* as **Not in
Portainer**. Its page is the same page as a deployed stack's. The header
says **Not deployed**, with its repository and branch as *Source*, *Commit*
and *Image* as —, *Services* as the number its compose file names, and
*Deployed* as never. The services table lists those services, none of them
running yet. Fields, *Missing* marks, **Save** and **Delete stack** work as
on any stack. **Deploy** sits beside **Save**, where a deployed stack has
**Redeploy**. **Deploy** (on the page, or in the row's **⋯**) opens the
rollout panel on creating just that stack, and shows the repository and branch
it will come from. Nothing is sent until you press **Start**. **Deploy** is
held while the page has unsaved changes or a required value is blank, and
says which.

The console stores the repository, branch, compose file path and credential
set with the stack (a reference to the set, never its token), so they survive a
restart and travel in the backup. **Deploy**, **Deploy missing**, every
compose read and every **Redeploy** use what is stored. A stack with no stored
repository says so in the rollout panel (*No repository is stored for this
stack.*) and at the top of its page, where its compose file cannot be read.

When Portainer creates it, the console
sends every value it holds for that stack, each shared value as it is now. A
required value left empty is *Missing* and stops the deploy first.

## A stack's page

Pick a stack under *Stacks* in the menu. Its page shows:

- **Services**, each with its state and image, and where the stack was deployed
  from (repository, branch and commit). The rows are the services the stack's
  compose file declares plus the containers that actually exist: a service in
  the file with no container yet shows *not deployed*. While the file can't be
  read, only the existing containers are listed. A helper that ran once and
  finished, such as `repo-sync`, shows a grey ✓ and *completed*; a running
  service has a green dot and a failing one a red dot.
  **Click a service row** to see only the values that service reads (and the
  set rows whose keys it reads); **Show all**, or clicking the row again,
  shows every value. Groups keep their place while narrowed.
- **Configuration**: every value, grouped. A value the deploy needs and the
  console lacks has the amber *Missing* edge; an empty optional one has no mark.
  Secret values are masked, with a button to show them. Each set kind the
  stack reads, Git credentials included, is one row here (see
  [on a stack's page](/docs/console/credentials/#on-a-stacks-page)), marked
  **changed, not applied** until the stack is redeployed. Each section (for
  example *Postgres* or *Redis*) is its own bordered card with a heading.
- **Copy**: hovering or focusing a field shows one copy button at the end of
  its value box, taking no room while hidden. It opens a menu of the
  field's **Key** and **Value**, the same menu a row of the *Variables* list
  opens. A secret shows masked in the menu and copies whole, without ever
  being drawn. **Value** stays listed but can't be picked while the console
  holds no value, and for a picked entry (a token from a credential set),
  which copies its key only.
- **History**: every change applied to this stack, with the value before and
  after. See [activity](/docs/console/activity/).

When a service cannot start because a value is missing, a banner names it and
offers a **Set N Required Values** button (N is the count), which narrows the
form to just those.

## Every compose project

*Stacks* lists every compose project on the machine, with its **Source**:

- **Console**: a stack Portainer runs, which the console sets values for and
  applies to. A stack the console holds that Portainer does not have yet is
  listed here too, as **Not in Portainer**, with **Deploy** in its **⋯**.
- **External**: a compose project Portainer did not create (Portainer calls
  it *Limited*). Its page shows its containers, their state, image and
  created date, and no values. Each container has a **⋯** menu: **Stop** and
  **Restart** while it runs, **Start** and **Remove** once it has stopped,
  and **Start** alone while it is paused, which resumes it (remove a running
  one by stopping it first). Each asks first, naming the
  stack and the container; removing keeps its volumes and networks and cannot
  be undone. One container at a time, never several at once. Each attempt,
  done or failed, is an entry in *Activity* under the stack's name. Removing
  the last container takes the project off the list, and the page goes back
  to *Stacks*.
- **Foundation**: a compose project holding Portainer itself. Portainer is
  installed by hand, outside any stack, so normally there is none; should it
  ever run inside one, the console never deploys, stops or deletes that
  project, and the server refuses anything that would reach Portainer for it.
  It is known by its `portainer` container, whatever its project is called. If Portainer holds it, it keeps
  its own page: its values can be edited and **Save**d to the console's store,
  but **Redeploy**, **Revert**,
  **Delete** and password changes are not offered. If Portainer does not hold
  it, it opens the read-only view, like an external project.

The console's own stack, `console`, is a **Console** stack (known by its
`console` container, whatever its project is called). Its values are edited,
linked to shared values and redeployed like any other stack's. Only what would
switch off the page you are using is refused: **Delete** is shown disabled,
saying why, and the server refuses stopping or removing its containers.
**Save** on its page only stores the values, as on any stack: nothing is sent
to Portainer and the console keeps running. **Redeploy** and **Pull &
redeploy**, on its page and its row, open the rollout side panel like any
stack's (see [redeploy a stack](#redeploy-a-stack)), with one plain line above
**Start**: a wrong value can leave the console unreachable, and how to get
back in (change the console stack's values in Portainer's own screens and
redeploy it there, or open the console on the LAN at its address, read from
`networking`'s `HOST_IP` and `CONSOLE_HOST_PORT`). When a required value is
missing, the panel's first row says so in red and **Start** is held, so
nothing is sent. After **Start**, the console is always the last stack in the
run. While it restarts, its row says *Restarting…*; when the
new console answers, the panel carries on by itself, with no page reload:
the row says *Starting…*, then turns *Online* once the console's container
is healthy. Only if the redeploy brought a new version of the console does
the page reload, once, after the run, with the panel open again on it. If it
has not answered after
5 minutes, a dialog says so, with the same way back in.
**Revert** on its *History* tab, for an apply or one value, only stores the
values, as **Save** does; its next **Redeploy** sends them. When a
shared value the console uses is sent out, the console is updated last, after
every other stack, and the page then waits for it the same way. The *Activity*
entry for a change that restarts the console may be missing, because the
console restarts before it can write it. Its values are the two it was
created with (`HOMELAB_ROOT`, `CONSOLE_HOST_PORT`, each required), its
container port and host (with defaults), and nothing else. The addresses the console takes changes
at are set in **Settings → Console addresses**.

External and Foundation rows are dimmed, checkbox and **⋯** included, but
still open their page. Their checkbox and **⋯** menu are there but disabled,
and hovering anywhere on the row, or focusing it, says why: *Foundation stack:
the console never changes it.* or *Not managed by the console: Portainer
didn't create it.* (`networking`'s row says it stays running). **Select all**
ticks every stack you can delete. A foundation
project's container menus open with every item disabled, the reason on the
**⋯** button.

The **Source** filter and the search box (*Search stacks*, matching a stack's
name) narrow the list. *Stacks* is the one list
of stacks; the sidebar has only its **Stacks** row. Containers started by hand,
outside any compose project, are not listed.

## Redeploy a stack

Every Redeploy goes the same way, wherever you press it: a stack's page, a
Console stack's **⋯** menu on *Stacks* (above **Delete stack**), the row's
**Apply** when it is behind, or the console's own stack. There are two:

- **Redeploy** pulls the stack's branch and recreates every container with
  the images already on the NAS.
- **Pull & redeploy** downloads every image again first, like Portainer's
  *Pull and redeploy*. In a run of several stacks, every one is pulled.

Neither asks in a dialog. Each opens the rollout side panel on a plan,
with nothing sent yet. Each row shows how that stack is running now
(*Online*, *Starting…*, *Stopped*, *Unhealthy* with the reason, or *Not in
Portainer*):

1. The stack you pressed it on is first.
2. When other running stacks use a shared value it uses and still run an
   older value, a line says so (*2 other stacks use values you changed*) and
   each is listed as an optional tick, unticked. The box on that line ticks
   them all, or unticks them. Tick the ones to redeploy with it. After a
   save that [other stacks depend on](#when-other-stacks-depend-on-a-value),
   every stack that save reached is already ticked, in the order the run
   takes them: the stack providing the value first, even when you pressed
   Redeploy on a stack that reads it.
3. If any stack you chose is missing a required value, the first row says so
   in red (*Nothing sent*, naming each stack and value) and **Start** is held.
   Untick it, or fill the value on its page.
4. **Start**, at the bottom of the panel with **Cancel**, sends the run.
   **Cancel** closes the panel and sends nothing.

The run then shows in the same panel, one stack at a time: each is sent, and
the next starts only once it is online (its containers running and healthy,
or running when they have no healthcheck, and Portainer done deploying it).
Each stack is sent at once, never held back: if Portainer is still deploying
it from an earlier send, that step stops red with *Portainer is still
deploying this stack.* and Portainer's own words, and **Retry** sends it again
once you choose. The list scrolls, with the stack
being redeployed kept in view. The console, when in the run, goes last (see the console's own stack
above). The stacks' rows and services update as each step moves; the rows
are the status, so no toast is shown while the panel is open. The stopped
row says why and offers **Retry**. Closing the panel does not stop the run;
if it is closed when the run ends, a toast says every stack is online, or a
red one that stays until you close it says where it stopped and why.

Each stack is sent what the console has saved for it; a stack the console
holds no values for is redeployed with the environment Portainer already has.
Values Portainer holds that the console does not are left in Portainer as
they are. Each run is an entry in *Activity* and each stack's *History*,
naming who ran it. `networking` can be redeployed; Foundation and External
rows cannot, and a stack with no git origin shows both disabled with the
reason. While a run is going, another Redeploy is refused, naming it.

A stack Portainer does not have stops the run at its row: one the console
holds values for says to create it first (creating it sends the saved values);
one neither the console nor Portainer has says *Portainer has no stack named
…*.

## When other stacks depend on a value

Some values are **provided** by one stack and **read** by others. Postgres's
port, `POSTGRES_CONTAINER_PORT`, is the usual example: `databases` provides
it (Postgres listens on it), and `auth` and `media-sync` read it (they connect
on it). Changing it on one side only breaks the others until each is
redeployed, in the right order.

**Before Save.** When a value you changed is one other stacks depend on,
**Save** first asks which stacks use it (it shows busy meanwhile), then opens
a dialog, *Other stacks depend on this*, before anything is stored:

- *Redeploy the provider first; each stack reading the value breaks until it
  is redeployed after it.*
- One line per value, for example *POSTGRES_CONTAINER_PORT: databases provides
  it; auth and media-sync read it and cannot reach databases until redeployed
  after it.*
- The order a Redeploy takes them in, for example *Redeploy order: databases,
  then auth, then media-sync.*

**Save** in the dialog stores the change; **Keep editing** closes it and
stores nothing. A value no other stack reads saves at once, with no dialog.
If the console cannot tell which stacks use the value, the dialog says so
(*Could not read which stacks use these values: …*) and you may still save.
The same check runs on a stack's page and in the *Variables* panel. A shared
value's preview says the same on each of its rows: *Provides it: redeploy
first*, or *Reads it: breaks until redeployed after `<provider>`*.

**After Save.** Choose **Redeploy** on the stack. The
[rollout panel](#redeploy-a-stack) opens with every stack the save reached
already ticked, the provider first. Each stack that must wait shows *Held
until `<provider>` is online* until the provider's containers are running and
healthy; then it is sent. A Redeploy on a reading stack still sends the
provider first. A shared value's **Redeploy N stacks** follows the same order.

### Runbook: change the Postgres port

1. Open *Variables*, kind *Shared*, and edit `POSTGRES_CONTAINER_PORT` (or
   change it on `databases`' page). Type the new port.
2. **Save**. Read the dialog: `databases` provides it; `auth` and
   `media-sync` read it. Choose **Save**.
3. **Redeploy** (on `databases`' page, or **Redeploy N stacks** on the shared
   value). Check that `databases`, `auth` and `media-sync` are ticked, then
   **Start**.
4. Watch the panel: `databases` goes first; the others show *Held until
   databases is online*, then redeploy one at a time.
5. When every row is *Online*, sign in to Authentik and open Immich to check
   they reach the database.
6. In pgAdmin, a server you added keeps the port it was saved with: edit it to
   the new port.

If a step fails, the run halts there and the stacks after it wait. Fix the
reason, then **Retry**. To go back, set the old port and run the same steps.

## Delete a stack

**Delete stack** on a stack's page, or tick stacks under *Stacks* and press
**Delete**, removes them from Portainer. Delete is offered only on the
console's own stacks, and never on `networking`, which stays running. To confirm, type the stack's name (or *delete N stacks*)
and your current code.

- **Containers go; files and volumes stay.** A delete removes the
  containers. Files under `HOMELAB_ROOT` (bind mounts) are not touched.
  Docker named volumes are kept too: Portainer's delete leaves them, and a
  stack re-created under the same name mounts them again. Some lab stacks
  have them, named as Docker names them (`<stack>_<key>`, unless the compose
  file sets `name:`): `databases` has `databases_pgadmin_data`,
  `databases_redis_data` and `databases_redisinsight_data`; `networking` has
  `tailscale-socket` (named so by its compose file); `console` has
  `console-data`. The dialog names each stack's volumes, read from its
  compose file. If that file cannot be read, the dialog says its volumes are
  not named; any it has are still kept. To free the space, remove a volume in Portainer or Docker
  yourself; the console never deletes one.
- **Values stay by default.** Re-creating the stack starts from what the
  console holds. Tick **Also forget its values in the console** to clear them;
  that also clears the sets the stack chose (its Git credential included), and
  each cleared choice is logged as unpicked in *Sign-ins*.
- **A clean delete just closes.** When every stack is deleted, the dialog
  closes and a toast says so ("media deleted"). When the console refuses the
  delete as a whole, a red toast says why and the dialog stays. From a stack's page, the stack list opens.
- **Anything unfinished stays on screen.** The dialog then lists every stack:
  deleted, already gone from Portainer, or failed with the reason, and
  **Retry** sends only the failed ones. When Portainer deleted a stack but the
  console could not finish its own side (its *History* entry, forgetting
  values, taking it off a Git credential's *Cloned by* list), that stack's
  line says so.

Every delete is logged in *Sign-ins* and leaves a *removed* entry in the
stack's *History*. Putting that entry's values back works only while
Portainer still has the stack and the console holds no values for it. The
entry says beforehand when it cannot work, in place of **Revert**, with the
same reason the server would give, and its lines offer no revert of their own:

- *`<stack>` is not in Portainer, so its deleted values cannot be put back
  here: type them again on its page once it is created.* Putting values back
  writes to Portainer, and creating the stack again fills its values, so the
  revert never becomes possible this way.
- *`<stack>` holds values now, so putting the deleted ones back would overwrite
  them. Change the values on the stack instead.*

Values the delete forgot have to be typed in again.

## Select, move and remove values

On a stack's page, *Configuration* has two rows: its title with **Save** and
**Deploy** (or **Redeploy** and **Pull & redeploy**), then a toolbar. Every
value has a tick box, and so does each group's heading (it ticks all of that
group's values); there is no mode to turn on. The toolbar holds, from left to
right:

- **The box over every value.** With nothing ticked, it ticks every value,
  those in folded groups too. With some or all ticked, it clears them all; it
  shows a dash while only some are ticked.
- With nothing ticked, the **missing chip** (see below). With something
  ticked:
  - **N selected**: how many values are ticked.
  - **Move to…** opens a side panel listing this stack's groups (not the one
    every ticked value is already in) and **New group…**, which you name in
    the panel: a blank name, one over 60 characters or one a group already
    has is held. **Move** moves every ticked value to the end of that group,
    held until **Save** like a single move, and one toast says *N values moved
    to Group, not saved yet.* A value that shows its compose default is stored
    with its group on Save, as a single move does. The ticks clear after the
    move.
  - **Remove** marks the ticked values removed (see below).
- **Collapse all** (or **Expand all**) at the right end.

Values with another source cannot be ticked:
a picked credential's value, and values the console sets. A field using a
shared value can be removed; its link goes with it.

To remove just one value, use the **✕** at the right end of its name row,
on every value that can be ticked. It does what ticking that value alone and
**Remove** does. The value's name is then struck through, its left
edge turns red and its box goes read-only. The ✕ becomes a **restore** arrow
that brings back that one value, as **Discard changes** would. A toast says
each step. On a value you added by hand and have not saved yet, the ✕ takes
it out of the form instead. The ✕ and the restore are icons only; their
names (*Remove KEY*, *Restore KEY*) show on hover and are read by screen
readers.

- Removing is part of the unsaved changes: **Save** stores it, **Discard
  changes** brings the values back.
- **The next Redeploy removes them from Portainer too.** It names them as
  removed, not as values Portainer holds alone, and the History entry lists
  them. If that redeploy fails, the next one sends the removal again. Any
  redeploy that lands settles the removal, even when Portainer never held the value,
  so one of the same name added later is asked about, not dropped. A saved
  removal is sent however old it is.
- **After Save, until that redeploy,** the removed value stays on the page as
  a faded, read-only row, its name struck through, with a small hourglass
  icon: *Removed · not deployed yet*. It goes once a redeploy has sent the
  removal, and it is never taken back from Portainer meanwhile.
- When the compose file still uses a removed value, a warning names it: once
  applied it reads as empty, and a required one fails the deploy.

## Change values and save

On every stack, `automation` included, and any stack the console has no form
schema for, every value is an editable field and the stack has **Save**,
**Redeploy** and **Pull & redeploy**:

1. Edit the values. **Save** becomes available once something has changed;
   **Discard changes** puts the form back to what the console holds.
2. Choose **Save**. The values are stored in the console only. Nothing is sent
   to Portainer: the stack gets them the next time it is created or applied.
   The button stays busy until the saved values are back on screen, and a
   toast then says they were saved. If the console refuses a value, the
   reason shows under it, a red toast says the save failed, and nothing is
   saved.
3. Choose **Redeploy** to send the saved values to Portainer, or **Pull &
   redeploy** to also download every image again first. Both send what is
   saved, never what is on screen: with unsaved edits they wait, saying *Save
   your changes first*. They open the rollout side panel on a plan, as in
   [redeploy a stack](#redeploy-a-stack): this stack first, other stacks
   using a value you changed as optional ticks, and **Start** to send.
   Portainer redeploys each stack from its branch with the saved values,
   which keeps it deployed from Git, and recreates its containers. This also
   ships whatever has landed on the branch since the last deploy, and
   *History* records it as *redeployed*. A stack not deployed from Git (made
   in Portainer's editor or from an uploaded file) has no branch: its values
   are updated in place, its containers recreated, and *History* records it
   as *applied*.
4. Leaving the page or switching to *History* with unsaved edits asks first;
   **Discard changes** drops them, **Keep editing** keeps them.

What Redeploy and Pull & redeploy check first:

- **Missing required values.** Every stack in the run is checked before any
  is sent; one missing a value is the panel's red first row, and **Start**
  is held.
- **What the compose file says.** If the console read the stack's compose
  file from Portainer's copy because the branch could not be read, or could
  not read it at all, the plan says so; **Start** still sends.
- **Values Portainer holds that the console does not.** They are left in
  Portainer as they are; nothing is removed. A value you removed in the
  console is removed (see [select, move and remove values](#select-move-and-remove-values)).
- **A stack Portainer does not have.** The redeploy is refused with *Create this stack
  first*: creating a stack already sends its saved values.

Portainer deploys a moment after it accepts the values. The console waits a
few seconds for the result: if the deploy failed (for example *required
variable HOMELAB_ROOT is missing a value*), a red toast gives Portainer's
reason instead of *redeployed*, with secrets taken out, and stays until you
close it; the page is ready to try again. If the deploy is still running when
the wait ends, a toast says so, and *History*
records it as *still deploying* rather than applied. Every apply is recorded
in the stack's *History*, including one that could not reach Portainer at all.

Every other way the console writes a stack's values goes the same way: a
changed shared value sent to its stacks, and **Generate new** on a database
service password. A revert from *History* only stores, as **Save** does. A stack deployed from Git is redeployed
from its branch, ships what has landed there, and stays deployed from Git; any
other stack is updated in place.

**Why a stack is not running.** When a stack's last deploy failed, its row on
*Stacks* shows a red **Deploy failed** badge in place of when it was deployed,
with the reason on hover, and the top of the stack's screen shows *The last deploy failed* with Portainer's
message (secrets taken out) and when it happened. The reason comes from
Portainer's own record of the deploy where it keeps one (Portainer 2.45 and
later), or from the console's last apply of that stack that sent values to
Portainer, which refused them or could not deploy. A failure the console
caught itself (a value missing or in conflict, the console's store could not
be written, no Portainer key set, Portainer could not be reached, or the
stack was no longer in Portainer) is in
*History* but does not mark the stack. It clears once a later deploy goes through.

Some values stay locked, each saying why:

- a field using a **shared value**, which names it; **Edit `<name>`** in its
  link menu changes it;
- a **create-only** shared value while a stack using it runs;
- a value **the console sets** itself.

A database password is typed like any other value. Its field's **⋯** menu
also offers its own actions (**Change password**, **Reset password**, or
**Generate new**), which change the password inside the database as well as
the stored value.

**Adding a value.** Each section card has **Add value**: a name, a value and a
**Secret** tick. The value is filed in the card you added it from, so there is
no section to choose. The name formats itself as you type or paste: letters
become capitals, spaces and dashes underscores, and anything else is dropped,
so `grafana admin-user` becomes `GRAFANA_ADMIN_USER` (the caret stays where
it was). It must start with a letter and be new to the stack; the rule sits
behind the ⓘ beside the name box (a screen reader hears it with the box) and
shows under the box as soon as the typed name breaks it. A value shared
between stacks and one a credential pick supplies cannot be added by hand;
the form says why. The added value joins the
form: **Save** stores it, **Discard changes** drops it. Ticked **Secret**, it
is hidden on screen, in *History* and listed under the Variables page's
*Secrets* kind from then on.
After saving it stays in that section. A value added by hand can be moved
only once it is saved.

**Moving a value to another section, or to another place in its own.** Drag
a value by its grip (⋮⋮, before its name) to any place in any section card,
or use **Move to** in its **⋯** menu, which puts it at the end of the section
you pick. **Move to** always ends with **New group…**, even when there is no
other section yet: type a name and press Enter (or **Move**), and the value
moves into a new section of that name, held until **Save** like any move. A
blank name, one over 60 characters or one a section already has is refused
with the reason; a new section left with no values goes away like any other.
While you drag, the key and its value travel as one card. Their
old place stays open as a dashed slot in the move's colour, and the card and
the slot where it will land show the same colour from the moment you pick it
up. Within the same section, the
other values move aside to show where it will land; over another section, a
matching slot opens at that place (before the value under the pointer, or at
the end over the section's free space). With the keyboard: focus the grip,
press Space or Enter to pick the value up, the arrow keys to step one place
at a time (each value's place, then each other section's end), Space or Enter
to drop it, Escape to cancel; a screen reader hears each step with the
section and the place number, and that the move is not saved yet. A drop
shows no toast; **Move to** says the move in one.
A move or a new order is an unsaved change, like a typed value. Until you
press **Save** or **Discard changes**, the moved value keeps a coloured border
and fill. A move never scrolls the page or takes you to where the value
went: the focus stays in the section it left, on the value that now takes its
place (or the one before it, else the section's heading), so you keep your
place there. Only a keyboard drag keeps the focus on the value you carried.
A value moved to another section leaves a
dashed slot in the same colour, with its name in faint text, where it was;
a value only moved within its section gets the colour but no slot. Each moved
value has its own slot, and a section its last value left stays on screen
with its slot. Each move has its own colour, shared by the moved value and
its slot, so you can tell the pairs apart; the first one is the accent, and
the later colours skip hues close to the accent you chose. After six moves
the colours repeat; the faint name still tells the pairs apart. Moving the
value back, by **Move to** its old section, by dropping it on its slot, or by
dragging it back to its old place, cancels the move.

**Order.** Each section keeps the order you give it. A section you never
reordered keeps the order it had before, and a value new to a
section goes at its end. If a stored order names a value that is gone, or
misses one, every value still shows, the ones it misses at the end. Moving
values into a section, or reordering one, never moves the section; the
sections have their own order (see *Reordering sections* below).

**Save** stores the new sections and orders in one go: the values are not
changed, nothing is applied or redeployed, and *History* gets no entry for a
save of moves or orders alone (a toast says *Groups saved.*). Save also
stores the section of any saved value that would otherwise change section,
so a section built from a shared name prefix does not break up when one of
its values leaves. So a move, or even a new order, can store the section of
the values around it, and those values then keep that section: they no
longer follow the grouping by name prefix. Sections and orders are stored together, all or nothing,
before any typed changes. If they cannot be stored, nothing moves: every
move stays marked, the typed changes are not sent, and a red toast says
why. **Discard changes** puts every moved value back, in its
old order. After Save, a section left empty disappears. Leaving
the stack with moves not saved asks first, as for typed values. This works on
the foundation stacks too, since a section is the console's own data. A value
added by hand moves once it is saved. A value the compose file needs moves in
the form and is filed there when **Save** stores its value; until it has one,
its move stays marked and Save says it needs a value first.

**Folding sections.** Each section's name is a toggle, as a category's is on
the Apps page: press it to fold the section to its heading, again to open it.
The faint count beside the name says how many values it holds. **Collapse
all**, above the sections, folds every one; once all are folded it reads
**Expand all**. Folds are not remembered: the page opens with every section
open.

**Renaming a section.** The **⋯** at the end of a section's heading has
**Rename…**, which opens a side panel with the section's name, ready to type
over; press Enter (or **Rename**). A blank name, one over 60 characters or one
another section already has (in any case) is refused with the reason; a new
case of its own name is fine. The rename is held until **Save** like a move:
a toast says it is not saved yet, and **Discard changes** puts the old name
back. Save stores the new name on every value in the section, a section
built from a name prefix included. A value that only shows its compose
default is stored with that default, so its section can be, as for a moved
one. A value moved into or out of the section before the rename keeps its
move. A renamed section keeps its place among the sections.

**Reordering sections.** Each section's heading has a grip (⋮⋮), just left
of the card, shown when the pointer or focus is on the heading (always on a
touch screen). Drag it up or down to put the section at another place among
the sections, as you move a category on the Apps page; the other sections
move aside to show where it will land. With the keyboard: focus the grip,
press Space or Enter to pick the section up, the up and down arrow keys to
choose its place, Space or Enter to drop it, Escape to cancel; a screen
reader hears each place. Long sections are easier to move folded: press
**Collapse all** first, then drag the short headings. A drag leaves every
fold as it is. The new order is held until **Save** like a move, with no
toast: the sections' new places show it. **Discard changes**
puts the sections back. Save stores the order with the stack, so a reload
keeps it. *Other* has a grip too and moves like any section; it starts last.
A section only moves
when you drag it: the first time the page shows the sections they come in the
order of their names (the untitled list first), and from then on each keeps
its place. A renamed section stays where it was, and a new one (from **New
group…**, or a new name prefix in the compose file) goes last, before
*Other*, whatever its name. Every **Save** that stores sections stores the
whole order too, *Other* included, so a reload shows the sections exactly as
you left them.

**Not validated.** A value the stack's draft schema does not know (added by
hand, filled in for the compose file, adopted from Portainer, or any value of
a stack with no form schema) carries the *not checked* mark, before and after
saving, whatever its tags or help: the console stores it as typed. The mark
opens its reason on hover, keyboard focus or a tap. Such a stack is saved, redeployed,
reverted in History and laid out in sections like any other.

**Values the compose file uses.** The console reads the stack's compose file
from its Git repository and branch, using the stack's credential set (or the
default set), so a `${VAR}` pushed to the branch shows before any deploy, even
for a stack Portainer does not have yet. When the branch cannot be read, it
reads the copy Portainer keeps instead and says that copy may be older than
the branch. A stack Portainer runs without a Git repository has no branch, so
Portainer's copy is its compose file and carries no such warning. Every `${…}`
the file uses that the console holds no value for shows as a field
in the *Other* section, among the stack's other values: marked *Missing*, or,
when the file gives a default, filled with it and a small *default* tag; the
default is stored only once you change it. A
key of a set kind (`GITHUB_PAT`, or a kind you made) gets no field: the
kind's row fills it, shown as soon as the compose file reads it, and
**Redeploy** fills the keys from the chosen set, else the default set, else
blank. A required key left blank that way is *Missing* in the chip above the
values, and the chip leads to the row; it is not Missing while a set fills it
or compose allows it blank. A kind of message's keys (`<NAME>_APP` and the
keys named after it) get no field either: they show as the kind's row with
its route pick, are never Missing, and Redeploy fills them from the route
picked (see
[Alerts](/docs/console/alerts/#what-redeploy-sends)). A name the console cannot hold (lower
case) is listed below the sections with the reason and has no field.

- `${VAR}`, `$VAR`, `${VAR:?…}` and `${VAR?…}` are marked *required* (**\***).
  The lab's compose files use `${VAR:?…}` (a value must be set and not
  blank) and `${VAR?…}` (a value must be saved, but a blank one is allowed, for
  a token or sign-in client not made yet).
- `${VAR:-x}` is optional: the stack deploys with `x` when nothing is saved.
  The lab uses it only for container ports (`x` is the image's port) and hosts
  (`x` is the container's name). Never saved, such a value is not *Missing*
  and its field shows the default filled, with a small *default* tag; it is
  stored only once changed, and a saved value wins.
- `$$` is a literal dollar, and a variable in a comment is not read.
- What you fill in goes on **Save**, filed in the section the field is in; a
  field left empty stores nothing. Its **⋯** menu's **Move to** puts it in
  another section first.
- When nothing is missing, nothing extra shows. While the file is being read
  no field is marked missing; a file neither the branch nor Portainer could
  give says so once, at the top of the stack's page, with the real reason
  (GitHub's or Portainer's) and one **Try again**. When the value kinds cannot
  be read either, the same notice says so on a second line.

When required values are missing, an amber **⚠ N missing** chip in the
*Configuration* toolbar counts them before anything is deployed. Click it for
a menu of their names; choosing one opens its group if it is folded and takes
you to its field. The button in the stack's alert does the same for the first
value it names. Each such field keeps its own **\*** and *Missing* mark.
**Redeploy** is not held back by the chip: the compose file read may be older
than the branch. While values are ticked the chip makes way for the selection's
actions. It shows on every stack's form, stored values or not.

**Addresses of other stacks.** A `*_HOST` value is the name of another
stack's service the stack reaches, such as `POSTGRES_HOST`. Its list offers
the services of other stacks on a network this stack's services join, by
container name. While the stack is running, the console tests each address
from that network, with the port read beside it, and says under the field
*Reached `<host>:<port>`*, *`<stack>` can't reach `<host>:<port>`*, or *Can't
test: …* with the reason (no port for the address, no shared network, the
stack not running, and so on). A stack's **own** services are never taken as
another stack's address: a name its own compose file gives one of its
containers is not listed, offered or tested as an address it reads. So
automation's own OpenClaw container is not an address it reaches, while
`CONSOLE_HOST`, the console's container, is.

**A stack with nothing stored** shows its form with every key its compose
file reads, each one empty. A key that matches a shared value offers it, or
links to it, as on any other stack. Type the values, then choose **Save**.

**Values Portainer already holds are taken in.** Each time the console reads
the lab (when it starts, after **Connect**, on a refresh), every value a
stack holds in Portainer and the console does not is stored in the console,
so a fresh console fills from a lab that is already running. The console's
own stack is included. History gets one entry per stack, *Taken from
Portainer: KEY, …*, naming the keys; secret values are masked, as in every
History entry, and you can revert it like any change. Then same keys are
linked as after a save.

- A value the console already holds is never replaced. Where the two differ,
  the difference shows as drift, with a sync you choose the direction of
  (see [Values differ](#values-differ)).
- Never taken: a value Portainer holds blank, a value you saved blank, a
  value you removed and saved that no **Redeploy** has removed from
  Portainer yet, a value a pick fills, or one the console sets itself.
  Clearing a field without saving stores nothing, so it does not count: try
  values freely before **Save**.

**Where a stack comes from.** On the same lab read, a stack Portainer deploys
from Git that the console holds no repository for gets Portainer's
repository, branch and compose file path stored, so it reads and redeploys
like one made with **Create stack**. Where the console and Portainer disagree
on the repository or the branch, nothing is changed on its own:

- The *Stacks* list shows **Origin differs** on the stack's row. Hovering it
  names what differs, for example *Branch: console compose-kinds, Portainer
  silver*.
- The stack's page shows *Origin differs from Portainer* under its header:
  only the fields that differ, the console's beside Portainer's.
  - **Use the console's** opens the rollout panel on a **Redeploy** from the
    console's branch, held like any Redeploy while a value is *Missing*.
    Portainer cannot move a stack to another repository, so it is held when
    the repository differs.
  - **Use Portainer's** stores Portainer's repository and branch in the
    console. Nothing is sent to Portainer.
- Every **Redeploy** sends the branch the console stores.

### Values differ

On every lab read the console compares each stack's values with the ones
Portainer holds, key by key. A key can be **only in the console**, **only in
Portainer**, or held by both with **different** values. Nothing is changed on
its own; you choose which side to keep, per stack.

Left out of the comparison: a value a pick fills (a Git credential, an alert
route, a set), a value the console sets itself, and a key you removed and
saved that no **Redeploy** has removed from Portainer yet. A pick is compared
by which entry is picked, never by its value: a changed one shows its kind and
entry name with *changed, not redeployed*, or says the entry is gone.

**Where it shows:**

- **Drift**, in the menu after *Updates*, lists one row per stack whose values
  differ, with the counts (for example *2 only in the console, 1 differ*). A
  row opens to its keys; **Open** goes to the stack's page. The menu badge
  counts the stacks that differ. An empty page says *In step*: every stack's
  values match Portainer's. Like *Updates*, it waits until the
  [required settings](/docs/console/connect-portainer/) are done.
- The *Stacks* list shows **Values differ** on the stack's row, or **Never
  sent** for a stack whose values have never reached Portainer. Hovering it
  gives the counts.
- The stack's page shows *Values differ from Portainer* (or *Values never sent
  to Portainer*) under its header: a table of **Key**, **Console** and
  **Portainer**. A side that does not have the key says *not held*. Secrets are
  masked; **Show** in a row reveals that one value.

**Choose a side:**

- **Use the console's** redeploys the stack with the console's values and
  **drops what only Portainer holds**. It opens the rollout panel on a
  **Redeploy**, held like any Redeploy while a value is *Missing*. Only this
  run drops the Portainer-only keys; an ordinary Redeploy keeps them.
- **Use Portainer's** stores Portainer's values in the console. Keys only the
  console holds stay, and nothing is sent to Portainer. A toast says
  *`<stack>` now stores Portainer's N values*, and History gets one entry,
  *Taken from Portainer: KEY, …*, which you can revert like any change. It
  never stores a picked value. When Portainer holds nothing the console lacks
  or holds otherwise, it says so and stores nothing.

Either way, the stack leaves the Drift page once it is done.

### Import from a backup

When the backup repository holds at least one backup (see
[Backups](/docs/console/backups/)), **Import** sits beside the values; with no
backup yet, it is not shown. It opens a panel, *Import `<stack>` values from a
backup*, named for the stack: pick a backup, then paste the **Private key**
of the key it was made with, or choose **Load file** and pick its `.pem`
file. The private key is used for this request only and never stored.

- It fills only the fields that are empty; anything already in a field stays,
  and a field using a shared value is left alone even when empty.
- Nothing is stored until you choose **Save**; leaving the page stores nothing.
- A toast says what happened: *Filled N values from the backup · review, then
  Save*; *Nothing filled · no empty field this backup can fill*, when every
  field it had a value for already holds one or uses a shared value; or *This backup has no values for `<stack>`*.

## Automation's page

`automation` uses the same page as every other stack:
[change values and save](#change-values-and-save), then **Redeploy**. It has
no settings form, no **Apply** and no cards of its own: its required values come
from its compose file, as on every stack. The Claude and ChatGPT sign-ins are in
**Settings → AI sign-ins** (see
[AI sign-ins](/docs/stacks/automation/openclaw/#ai-sign-ins)). What it adds:

- **`GMAIL_ACCOUNTS`** is always a [list](#list-values) of addresses, edited
  one per line, and each line is checked as an email address. **Save**
  refuses a line that is not one.
- **`GOG_CLIENT_SECRET_JSON`** (the Google client JSON) has a box that starts
  one line tall, as high as the values beside it, grows a line for each line
  you type or paste up to ten, then scrolls, and shrinks back as lines go. A
  hidden one stays masked until you show it.
- **`AI_PROVIDERS`** opens a panel with one switch per provider, Claude and
  ChatGPT, and a link to **Settings → AI sign-ins**, whose switches change
  the same value. Turning every switch off is allowed: **Save** stores a
  blank value, which the row shows as *None*, and automation deploys with no
  provider on. As with any value, **Save** stores it and **Redeploy** sends
  it.
- **Kinds of message** are rows among the values, one per kind automation
  reads: `SIGNIN_ALERTS_SEND`, `GMAIL_DIGEST_SEND` and `OPENCLAW_CHAT_SEND`, each
  picking a route (**None**, your routes, or **Add route…**). Routes are
  built in Settings → Alerts → Routes. OpenClaw's owners are not picked on
  the page: they are ticked in the chat's inbox; see
  [Alerts](/docs/console/alerts/#owners-openclaw).
- Its values are checked when you save: whole numbers for user and group IDs
  and container ports, published ports from 1024 to 65535, absolute folder
  paths, the Claude token's form and its mint date (`YYYY-MM-DD`), the Google
  client JSON, each Gmail address, the author email and the qBittorrent
  user. A blank is always stored.

To update an app, change its image version value here, **Save**, then
**Redeploy**. Portainer deploys the new image.

## Updates

*Updates* in the menu compares each container's image with its registry and
lists every container: those that are behind, those that are current, and
those it could not check, including the containers of compose projects the
console did not create. It checks when you open it, not on a schedule. Images
built from a stack's own Dockerfile show as *built locally*. Filter by
*Stack*, by *Status* (update available, current, couldn't check, built
locally) and with the search box (*Search updates*, matching a container or
its image); the filters apply to Portainer's
own row too.

Portainer itself is listed first: the version running and, when a newer one
exists on its release track, that version with a *What's new* link to its
release notes. Only the running track counts: a newer patch of the running
line, or a newer LTS release when the running one is LTS. A newer short-term
(STS) release is never offered to an LTS install. The track is read from
GitHub's release names ("Release 2.45.6 LTS"); when it cannot be told, only
patches of the running line are compared, and the row says so.

The console never deploys Portainer, so there is no update button. Portainer
is installed by hand, outside any stack: upgrade it the same way, by
recreating its container from the new image (see
[Install Portainer](/docs/setup/portainer/)).

Portainer answers "nothing newer" both when it is current and when it could
not reach GitHub, so the console asks GitHub for Portainer's published
releases itself (at most once an hour) before saying *Current*. *Couldn't
check* means Portainer or GitHub did not answer, not that it is current. The
header shows only what is already known and never waits for GitHub.

Homepage containers are listed with the others. Each one's ⋯ has **Change
version**, which opens Homepages → Defaults on the gethomepage version, and
**Redeploy homepages**, which sends the saved version to each homepage still
behind, one at a time, through the rollout panel. More in
[The gethomepage version](/docs/console/apps-and-homepages/#the-gethomepage-version).

### Build bases

Containers the lab builds itself (repo-sync, the provisioners, Postgres,
OpenClaw) show as *built locally* in the list above, because no registry holds
their image. What can go out of date is the image each build **starts from**.
The **Build bases** section, under the containers, lists those:

- one row per `*_VERSION` value a stack passes to a build's `FROM` line, such
  as `ALPINE_VERSION`, `OPENCLAW_NODE_VERSION` or `POSTGRES_BASE_VERSION`;
- its **Version** (a version never saved shows the compose default with a
  *default* tag), the **Image** read from the stack's Dockerfile, and *Used by*
  with the stacks that build from it;
- **Newest**: the newest tag in the image's registry of the same shape as the
  version. A later major is shown under it as *new major: `<tag>`*, a choice
  rather than an update;
- **Registry**: *Update available*, *Current* or *Couldn't check*. *Couldn't
  check* says why under the newest tag: the Dockerfile could not be read, no
  repository is stored for the stack, no version is saved, the registry did
  not give all its tags, or it has no tag of that shape. A row is never called
  current when it was not checked.

To change one, choose **Change version** in the row's **⋯**. It opens the
shared value's panel, which lists the stacks the change reaches; a key held by
one stack only opens that stack's field. **Save**, then **Redeploy** the stacks
it names: a redeploy builds the stack again from the new base.

An empty section says *No build bases*: no stack passes a `*_VERSION` value to
a build. Taking Portainer's values ([Use Portainer's](#values-differ)) reads
the section again.
