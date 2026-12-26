---
title: console
description: The lab's control centre. Created once in Portainer, then it creates everything else.
sidebar:
  label: 'Overview'
  order: 0
---

## What this stack is for

The console stores every stack's settings and deploys the stacks for you
through Portainer. It also handles users, groups, homepages, backups and
putting the NAS on your tailnet. How to use it is in [The console](/docs/console/);
this section covers deploying and reaching it.

## Containers

| Container | What it does | Reachable at |
|---|---|---|
| [console](/docs/stacks/console/console/) | The console web app and its settings store | `http://<your-nas>:<CONSOLE_HOST_PORT>`, later `https://<your-nas>.<your-tailnet>.ts.net:<CONSOLE_HTTPS_PORT>` |
| [homepage-folders](/docs/stacks/console/homepage-folders/) | Prepares the homepages' folder, its icons folder and its backgrounds folder, then exits | Not reachable: internal only |

The homepages themselves are not in this stack. The console deploys each
homepage as a stack of its own, `homepage-<homepage name>`, with one container.
Groups pick a homepage, and groups that pick the same one share its container.

## Versions

The console's versions live **in git**, because the stack is created with no
environment variables. Its Node version is `NODE_VERSION` at the top of
`site/Dockerfile`, used by both build stages; move it together with
`package.json`'s `engines`. Commit the change and Portainer redeploys the
console.

## Depends on

Only [Portainer](/docs/setup/portainer/), installed by hand, to deploy it. It
makes the lab's networks itself, through Portainer, once their names are saved
in **Settings → Lab networks**. It is **step 2** of the
[setup order](/docs/setup/order/), right after Portainer. Every later stack is
created through it.

## How it is deployed

**Created once in Portainer's own screens, with its two start-up values**
(`HOMELAB_ROOT`, `CONSOLE_HOST_PORT`; its container port and host have
defaults, and the rest are filled on its own stack page), on its own stack's
default network. Saving the network names then makes `homelab-net` (required)
and, if you name it for the automation stack, `automation-net` (optional) if
they are missing and joins the console to each, with no redeploy; it joins again each time it starts. It
is the only stack you add in Portainer by hand; see the
[console container](/docs/stacks/console/console/) for the steps. From then on
the console creates and updates every other stack itself, and edits and
redeploys its own stack's values from its own page; it never deletes or stops
itself.
