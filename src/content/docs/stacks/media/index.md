---
title: media
description: Jellyfin and Emby, the media servers that stream your movies and TV shows.
sidebar:
  label: 'Overview'
  order: 0
---

## What this stack is for

Streams your movie and TV library to browsers, phones and TVs. It runs two media
servers, Jellyfin and Emby, over the same media folders, so you can use either.
New downloads from the `downloaders` stack land in those folders and show up in
both.

## Containers

| Container | What it does | Reachable at |
|---|---|---|
| [jellyfin](/docs/stacks/media/jellyfin/) | Free, open-source media server | `https://<your-nas>.<your-tailnet>.ts.net:<JELLYFIN_HTTPS_PORT>` |
| [emby](/docs/stacks/media/emby/) | Media server, an alternative to Jellyfin | `https://<your-nas>.<your-tailnet>.ts.net:<EMBY_HTTPS_PORT>` |
| [repo-sync](/docs/stacks/media/helpers/#repo-sync) | Prepares the media servers' folders, then stops | Not reachable: runs once |
| [mount-helper](/docs/stacks/media/helpers/#mount-helper) | Keeps your media folders mounted as libraries, and repairs them after a reboot | Not reachable: internal only |
| [provisioner](/docs/stacks/media/helpers/#provisioner) | Sets up Jellyfin and Emby through their APIs on each deploy, then stops | Not reachable: runs once |

The addresses above use the HTTPS ports, `JELLYFIN_HTTPS_PORT` and
`EMBY_HTTPS_PORT`. Those two are set in `networking`, because only
Caddy reads them. The apps' own ports, `JELLYFIN_HOST_PORT` and `EMBY_HOST_PORT`,
are shared values `networking` uses too, so Caddy follows. See [ports and access](/docs/setup/ports-and-access/).

## Media libraries

`MEDIA_LIBRARIES` lists your media folders, each with a name, separated by `;`:

```
MEDIA_LIBRARIES=Movies=/volume1/media/Movies;TV Shows=/volume1/media/TV Shows;Kids=/volume2/kids
```

Each entry appears in Jellyfin and Emby as `/media/<Name>`, and the
[provisioner](/docs/stacks/media/helpers/#provisioner) adds it as a library.
The folders can sit on different disks. To add a library, add an entry and
redeploy; to drop one, remove its entry and redeploy, and its mount goes.

The rules, each checked on every pass:

- **Names**: 1 to 64 letters, digits, spaces and `_ - . , ( ) & + '`, not
  starting with a dot, each used once. A name listed twice refuses every entry
  that uses it.
- **Paths**: absolute, with no `.` or `..` part, inside one of the allowed
  roots in `MEDIA_LIBRARY_ROOTS` (for example `/volume1:/volume2:/volume3:/volume4`,
  separated by `:`), but not a whole root, and never inside your
  `HOMELAB_ROOT`.
- An entry that breaks a rule, or whose folder is missing, is skipped and
  logged. The other libraries still mount.

The library type comes from the name: a name with *movie* or *film* becomes a
movie library, *tv*, *show* or *series* a TV library, *music* a music library,
and anything else a mixed one.

**Libraries are writable.** Jellyfin and Emby can save artwork and NFO files
next to your media and delete media from their own screens. The `/media`
folder that holds them is read-only, so the apps cannot add a folder there.
This split uses the compose setting `recursive: writable`, which needs Docker
Engine 25 or later.

**Libraries come back after a reboot.** The mount helper keeps running: it
mounts everything again on start, then starts or restarts Jellyfin or Emby
once if they came up before their libraries.

If you use `downloaders`, it mounts the same libraries from
`HOMELAB_ROOT`/`MEDIA_LIBRARIES_DIR` (a shared value), and its
`SONARR_LIBRARIES` and `RADARR_LIBRARIES` pick among these entries by name.
For example, with `Movies=/volume1/media/Movies;TV Shows=/volume1/media/TV Shows`
here, set `RADARR_LIBRARIES=Movies` and `SONARR_LIBRARIES=TV Shows` there.

## Versions

The image tags are `JELLYFIN_VERSION` and `EMBY_VERSION`, changed **in the
console**: set the value on this stack's page and apply. Compose has no
fallback, so a stack missing one refuses to deploy and names it.

## Depends on and deploy order

- Jellyfin and Emby join the lab's shared network (`homelab-net`), so homepages
  can show their widgets. The console makes sure of that network before it
  creates or updates the stack, so there is nothing to deploy first for it.
- The Caddy addresses need `networking`, and Jellyfin's Authentik sign-in needs
  `auth`.
- Seerr in `downloaders` reaches Jellyfin over `homelab-net`, so deploy `media`
  before `downloaders`.

It is step 8 of [the setup order](/docs/setup/order/).

## Deployed by the console

Create and deploy this stack from [the console](/docs/console/), on its own
or as part of the **Deploy missing** run. You set only the required values:

| Variable | Required? | Meaning |
|---|---|---|
| `HOMELAB_ROOT` | required | Folder on the NAS where the lab keeps each stack's config and data. |
| `TAILSCALE_MACHINE_NAME`, `TAILSCALE_DOMAIN` | required | Your NAS's tailnet name in two parts, for example `nas` and `example.ts.net`. Shared values, held by `networking` too. |
| `HOST_IP` | required | Your NAS's LAN address, for example `192.168.1.20`. |
| `MEDIA_LIBRARIES` | required | Your media folders (see [media libraries](#media-libraries)). |

Everything else is required too: the lab's values are in the stack's
`.env.example`, or the console generates them. A few (sign-in clients not made
yet, remote shares) may be saved blank. Each
container's page lists its values.
