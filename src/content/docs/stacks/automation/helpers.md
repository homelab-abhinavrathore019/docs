---
title: Helper containers
description: repo-sync, which prepares folders at each deploy, and chromium-cdp-proxy, which lets the coding agent drive the browser.
sidebar:
  order: 4
---

## repo-sync

### What it does

Runs once at each deploy: creates the folders on the NAS that Chromium and OpenClaw keep
their data in, then exits. The other containers wait for it to finish. Seeing it as
**stopped** (exited without error) in Portainer is normal.

### Reach it

Not reachable: internal only.

### Before you deploy

- `HOMELAB_ROOT`: the folder on the NAS that holds app data.
- `CHROMIUM_ROOT`: the folder for the browser's Desktop and Downloads.

### Check it works

In Portainer, `automation_repo_sync` has exited with code 0, and the other containers
are running.

## chromium-cdp-proxy

### What it does

Chromium only lets programs on its own machine control it. This tiny relay sits beside
the browser and passes the `coder` agent's commands through, so the agent can open
pages and click in the shared [Chromium](/docs/stacks/automation/chromium/) browser.

### Reach it

Not reachable: internal only.

### Before you deploy

Nothing to set.

### Check it works

`chromium-cdp-proxy` is running in Portainer, and asking the `coder` agent to open a page
shows that page in the Chromium window.
