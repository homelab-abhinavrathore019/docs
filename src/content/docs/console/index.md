---
title: What the console does
description: The console that stores every stack's settings, deploys them through Portainer, and decides who can open which app.
sidebar:
  order: 0
---

The console is the web app that runs the lab. Its name is Console by default;
you can rename it under [general settings](#general-settings). It lives in the
[console stack](/docs/stacks/console/) and is reached at
`http://<your-nas>:<CONSOLE_HOST_PORT>`, or `https://<your-nas>.<your-tailnet>.ts.net:<CONSOLE_HTTPS_PORT>`
once [networking](/docs/stacks/networking/) is up.

## What it does for you

- **Holds every stack's settings.** No stack keeps a `.env` in Git. The console
  stores the values and sends them to Portainer whenever it creates or updates a
  stack. See [stacks and values](/docs/console/stacks-and-values/).
- **Creates and redeploys stacks** through Portainer, so after the first setup
  you never type into Portainer again. See
  [connect Portainer](/docs/console/connect-portainer/).
- **Deploys the whole lab in one run** with **Deploy missing** on the Stacks
  list: it creates the missing stacks in order, waits for each stack's
  provisioner as it sets the apps up, and ends with the sign-ins only you can
  do, all in the Rollout side panel. See
  [Deploy missing](/docs/setup/order/#steps-4-to-11-in-one-run-deploy-missing).
- **Generates the lab's secrets when you ask**: database and admin passwords,
  signing keys and API keys, each made by **Generate** in the key's **⋯** menu
  and kept once stored; the console never makes one on its own. See
  [stacks and values](/docs/console/stacks-and-values/#required-generated).
- **Decides who can open what.** People sign in with an authenticator. Each
  group keeps its own list of the apps its people may open. See
  [users, groups and personas](/docs/console/users-groups-personas/).
- **Builds homepages** from a catalogue of apps. Each homepage runs in its own
  container, and each group picks one, or none. See
  [apps and homepages](/docs/console/apps-and-homepages/).
- **Keeps the lab's shared secrets**: Git credentials, and sets of keys that
  go together, which stacks choose instead of typing them. See
  [credentials](/docs/console/credentials/).
- **Decides where each kind of message goes**: Telegram and Discord bots,
  people and inboxes, and one route per kind of message (sign-in alerts, Grafana
  alerts, the Gmail digest, OpenClaw's chat) that every stack follows. See
  [alerts](/docs/console/alerts/).
- **Backs itself up**, encrypted, to a private repository off the NAS. See
  [backups](/docs/console/backups/).
- **Puts the NAS on your tailnet**, without reading container logs. See
  [Tailscale](/docs/console/tailscale/).
- **Records what it did**, so you can see and undo a change. See
  [activity and logs](/docs/console/activity/).

## The screens

The menu on the left holds:

| Screen | What it shows |
|---|---|
| Overview | Counts of stacks, services, unset secrets and failing stacks; deploys over the last 7 days; what needs attention. |
| Stacks | Every compose project on the endpoint with a health dot, and a *Source* column: *Console* (a stack the console deploys), *External* (one Portainer did not create) or *Foundation* (a project holding Portainer itself, which the console never changes; normally none, since Portainer is installed outside any stack). The console's own stack is a Console stack, which it will not delete or stop; saving its values asks first. Open a Console stack to see its services and edit its values; External and Foundation stacks show their containers. |
| Variables | Every variable the console keeps, in one list: each stack's values (secrets masked) and the shared values. Each says its stack, its value, how it is shared and, for a secret, whether it is set. Filter by stack and by kind (*All*, *Secrets*, *Shared*), and search by name. Kind *Shared* is where shared values are added and changed. |
| Updates | Which containers are behind the image in their registry. The *Updated* column is when each container was last created; an update or a redeploy recreates it. Filter by stack and by status (update available, current, couldn't check, built locally), and search by container or image. Under the list, *Build bases*: the image each of the lab's own builds starts from (`ALPINE_VERSION` and the like), the stacks using it and whether its registry has a newer tag. |
| Drift | Stacks whose values in the console differ from Portainer's, one row each with its counts, opening to the keys (secrets masked). Empty means *In step*. Choose which side to keep on the stack's page; see [Values differ](/docs/console/stacks-and-values/#values-differ). |
| Deploy | One run that creates the stacks the lab is missing, in order, with each stack's progress, its provisioner's steps and the closing checklist of sign-ins. |
| Activity | Two tabs. *Changes*: what the console applied to stacks. *Sign-ins*: sign-ins, wrong codes, lockouts and changes to how people sign in. |
| Users | Everyone who can sign in. |
| Groups | Groups of people, and so the personas they can sign in as; what each may open and which homepage it picks. |
| Apps | The app catalogue every homepage takes its apps from. |
| Homepages | Every homepage: its apps, look and icon, and which groups pick it. |
| Settings | One table in four groups, each row saying its state now and opening its own side panel (`#settings/<section>`). *Console*: General (name, default branch and lab address). The lab layout itself (stacks, menus, tables) comes from the console's build and has no editor. *Security*: Your sign-in, Console addresses (the addresses the console takes changes at; empty means the check is off), Backups. *Connections*: Tailnet, Git credentials, Lab networks (each lab network's name; saving them makes and joins the networks, and a failed join shows on the row), Set kinds (kinds of keys that go together, such as a mail relay's password and host, and their sets), AI sign-ins (Claude and ChatGPT: each one's **On** switch, status, **Check**, ChatGPT's **Connect** and Claude's sign-in form, where its setup token and the day it was made are saved; the row turns red when an enabled provider needs you, see [AI sign-ins](/docs/stacks/automation/openclaw/#ai-sign-ins)). *Alerts*: Telegram (its **Bots**, **People**, **Groups** and **Inboxes** tabs: the bots that send, the people they reach, the group chats, and the places a bot talks in), Discord (its **Bots**, **People**, **Servers** and **Inboxes** tabs, the same with servers and their channels; an inbox in a server always names a channel) and Routes (named routes, each a name and an inbox, which each stack's kinds of message pick on its page), see [Alerts](/docs/console/alerts/). |
| Documentation | These pages. |

A **Create a stack** button sits on every screen.

The Stacks and Variables lists (and the stacks on Overview) show 25 rows a page.
A stack's page names the page you reached it from above the title
(*← Variables › auth*); that name goes back there as the browser's Back would,
with its filters as you left them. A stack page opened from a link or a
bookmark names *Stacks* instead.
Page controls under the list show which rows you are looking at
(*Showing 26–50 of 112*) and take you to the previous, next or a numbered page.
They are there however long the list is: a list that fits one page shows page 1
with previous and next disabled, and an empty one shows *Showing 0 of 0*, with
page 1 shown as current.
Ticked rows stay ticked on other pages, and the bar counts all of them.

The top bar shows whether Portainer is reachable (with its version), **Read
the lab again** to refresh what is on screen, the light and dark switch, and
your name, which opens the
[persona menu](/docs/console/users-groups-personas/#the-persona-menu).

The list screens share one pattern: a **⋯** menu on each row or card, side
panels for actions with fields, and actions by the heading (**Create** for
people and groups, **Import** and **Add link** for apps, **Add homepage** and
**Defaults** for homepages) that open side panels.
See [how the screens work](/docs/console/users-groups-personas/#how-the-screens-work).

## General settings

The *General* row, first in *Settings*, opens a panel holding the console's own
values. While the lab address is not set, the row says *Lab address not set*
with a dot that needs you.

- **Console name**: shown in the sidebar, the browser tab and the sign-in
  screens. One line, up to 40 characters. These docs keep calling it the
  console.
- **Default deploy branch**: the branch *Create a stack* fills in, for example
  `<deploy-branch>`. Stacks that already exist keep the branch they deploy
  from. **Deploy missing** uses the branch the console itself was deployed
  from, and this setting only when that cannot be read.
- **Lab address**: typed, one of two kinds.
  - `https://` and the NAS's tailnet name, for example
    `https://nas.example.ts.net`: links go through Caddy, behind sign-in, at
    each app's HTTPS port.
    A name leaves `HOST_IP` alone: it is its own shared value, typed once.
  - `http://` and the NAS's IP, for example `http://192.168.1.20`: links go
    straight to each app's own port on the NAS (its host port), with no Caddy
    and no sign-in. An app with no host port known, or one published on the
    NAS only, gets no link. Each
    homepage opens at its own port, and the Console tile at the console's
    published port. Guarded apps still work through Caddy on the tailnet
    name, which networking's values give.

    The IP is the lab's `HOST_IP`, held once as a shared value. **Save** writes
    it there: it makes `HOST_IP` when the lab has none, or changes it, and links
    every stack holding `HOST_IP` to it. General keeps only that the address is
    an IP and reads it as `http://<HOST_IP>`, so changing `HOST_IP` on a stack's
    page or on **Variables** changes the lab address too, and the homepages
    follow. Save deploys nothing: when it changed `HOST_IP`, General offers
    **Redeploy N stacks** for the running stacks using it.
  - `http://localhost` (or `http://127.0.0.1`, `http://[::1]`), for testing
    the console on the machine it runs on: links go to each app's own port
    there, as for an IP, and apps published on loopback only get links too.
    Homepages stay bound to loopback. It is never offered as a suggestion.
    It is for a console running on the same machine as your browser, such as
    a local dev server. **Test** asks a loopback address on the device your
    browser runs on, never the NAS, so from another device it gets no answer,
    and the reason says to use the NAS IP or tailnet name instead.

  Any other name over `http://` is refused. Under the box, a single-choice group
  offers two options, **Tailnet** and **NAS IP**, each showing only its name
  and its address in mono. Tailnet is networking's tailnet name over https;
  NAS IP is networking's `HOST_IP`, else the IP this page was opened on,
  else Portainer's IP, over http, with the note "Direct to each app's own
  port, no sign-in." Networking's tailnet
  name and IP come from its stored values only. An option nothing was
  detected for is not shown, and with nothing detected there is no group.
  Picking one fills the box and unselects the other; picking the chosen one
  again unselects it and clears the box; typing your own address unselects
  both. **Save** stores the panel, and a toast at the bottom of the screen
  says so; a value refused is said under its own box, any other refusal in a
  red toast. **Test**, beside the
  box, checks from your browser whether the console itself answers at that
  address (`CONSOLE_HTTPS_PORT` on https, `CONSOLE_HOST_PORT` under an IP), so
  it needs no homepage: it
  turns into a tick when it does, or a cross with
  the address asked and the reason in a toast when it does not (an https
  name also notes that Caddy answers there, so networking must be deployed;
  a loopback name, that it is the browser's own device), and is plain
  **Test** again once the address changes. It saves nothing. On https every homepage sits behind
  it, on port `HOMEPAGE_HTTPS_PORT`, and apps without a link of their own open there, on
  their HTTPS port. Until it is set, those apps have no link, guarded apps
  stay closed and people stay in the console after signing in. A homepage's
  **Open** stays held until it is set, and its ⓘ offers **Settings**, which
  brings you here; *Add link* links here too. A group persona goes to its homepage after signing in once the
  address is set and that homepage is deployed.

### What to put there, and when

| Where the lab stands | Lab address |
|---|---|
| Only the console is running; networking is not deployed yet | The NAS's LAN IP over http, if you want homepages and app links before networking. Otherwise leave it empty. |
| Networking is deployed | The NAS's LAN IP over http, for example `http://192.168.1.20`. Never `http://127.0.0.1` or `http://localhost`: those mean each person's own device. |
| On the lab's host, with Tailscale up | The tailnet name over https, for example `https://nas.example.ts.net`, or the NAS IP suggestion. |

**Test** runs in your browser, not in the console: the address is for
people's devices, and a container cannot always reach its own host's LAN IP
(Docker Desktop does not route it). The console only says which address and
port to ask; any reply counts as an answer. It stores nothing, and **Save**
works whether Test answered or not.

Test asks the address typed in the box, saved or not, so you can test an
address before you save it.

| Address | Test asks |
|---|---|
| `http://` and an IP | The console's own port on that IP, for example `http://192.168.1.20:<CONSOLE_HOST_PORT>`. It works on a fresh install, before any homepage or networking. |
| `https://` and a name or IP | The console through Caddy (`CONSOLE_HTTPS_PORT`), so it answers once networking is deployed; a failed test says so. |

When the port Test would ask is known to neither networking nor its compose
file, Test asks nothing and a red toast names that key. A failed Test names
the address and port it asked and whether it timed out or failed at once
(refused, unreachable or a certificate error: a browser does not tell these
apart).

The console's own ports and the homepage address's port
(`CONSOLE_HTTPS_PORT`, `CONSOLE_HOST_PORT`, `HOMEPAGE_HTTPS_PORT`) come
from networking's values; none has a compose default. When networking
holds none, the console names the key wherever it is needed, for example
"HOMEPAGE_HTTPS_PORT is not known: networking holds no value for it. Set it
on networking’s page." Signing in to guarded apps keeps working; only the redirect to the
console's sign-in waits for `CONSOLE_HTTPS_PORT`.

The two suggestions under the box come from networking's stored values:
**Tailnet** from `TAILSCALE_MACHINE_NAME` and `TAILSCALE_DOMAIN`, **NAS IP**
from `HOST_IP`. On a test machine whose store holds the real lab's values,
they show the real lab's addresses: do not save them there.
