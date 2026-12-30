---
title: Helper containers
description: The three containers in the media stack beside the media servers - repo-sync, the mount helper and the provisioner.
sidebar:
  order: 9
---

Three containers work around Jellyfin and Emby:

- **repo-sync** runs once on each deploy and exits.
- **mount-helper** keeps running. Jellyfin and Emby wait until its first pass
  is done.
- **provisioner** runs once on each deploy, after the apps start, and exits.

In Portainer, repo-sync and the provisioner show as **exited** with code `0`;
that is their normal state.

## repo-sync

### What it does

Copies the stack's files from git into Jellyfin's, Emby's and the mount
helper's folders under `HOMELAB_ROOT`, creates their config and cache folders,
and gives them to the lab's group so both servers can write there.

### Reach it

Not reachable: it runs once and exits.

### Before you deploy

| Variable | Required? | Meaning |
|---|---|---|
| `HOMELAB_ROOT` | required | Folder on the NAS where the lab keeps each stack's config and data. |
| `PGID` | required | Group ID on the NAS that will own the media servers' folders, for example `1000`. |

### First-time setup

Nothing to do.

### Check it works

It exits with code `0`. Any other code means the media servers will not start;
its log says which step failed.

## mount-helper

### What it does

Mounts each folder listed in `MEDIA_LIBRARIES` as a library that Jellyfin and
Emby see at `/media/<Name>`, writable. It also binds optional remote media
shares that your NAS's own system has already connected over the tailnet, each
into its own folder under `REMOTE_SHARE_ROOT`.

It keeps running. When it starts, and every 5 minutes after, it:

1. binds each `REMOTE_SHARES` entry onto `REMOTE_SHARE_ROOT/<name>`, and
   unbinds shares no longer listed;
2. mounts each listed folder under `HOMELAB_ROOT/media-libraries/<Name>`,
   unless it is already mounted;
3. unmounts every library no longer listed;
4. starts or restarts Jellyfin or Emby, once, if its `/media` is missing a
   library.

That last step is what brings the libraries back after a NAS reboot: Docker
starts every container at once, so an app can come up before its libraries.
The helper mounts them, then fixes the app with one start or restart.

Entries are checked one by one. A bad entry (see the rules under
[media libraries](/docs/stacks/media/#media-libraries)) or a missing folder is
logged and skipped, and the other libraries still mount. Remote shares are
handled one by one too: a share that is not connected leaves its folder empty,
and a refused entry is logged and keeps whatever bind its name already has. The
stack still starts either way.

The helper runs privileged and in the host's process space, because it mounts
folders on the host and restarts the apps through the host's own `docker`
command. That is why it accepts only absolute paths inside the allowed roots.

### Reach it

Not reachable: internal only.

### Before you deploy

| Variable | Required? | Meaning |
|---|---|---|
| `HOMELAB_ROOT` | required | The libraries are mounted under `HOMELAB_ROOT/media-libraries`. |
| `MEDIA_LIBRARIES` | required | Your media folders, as `Name=/path` entries separated by `;`. See [media libraries](/docs/stacks/media/#media-libraries). |
| `MEDIA_LIBRARY_ROOTS` | required | The folders a library path must sit inside, separated by `:`, for example `/volume1:/volume2:/volume3:/volume4`. |
| `REMOTE_SHARE_ROOT` | required · may be saved blank | The folder the remote shares are bound into, each as `<root>/<name>`, for example `/volume1/remote`. It must sit inside `MEDIA_LIBRARY_ROOTS` but not be a whole root, and outside `HOMELAB_ROOT`, checked again with symlinks followed. Blank skips shares. |
| `REMOTE_SHARES` | required · may be saved blank | One `name=user@host/share` entry per share, separated by `;` or newlines: the username, tailnet address and share name the NAS used to connect it, for example `family=user@100.x.x.x/media server`. Each appears at `REMOTE_SHARE_ROOT/<name>`. Blank skips shares. |
| `PUID` | required | User ID on the NAS that owns the connected shares, for example `1000`. |

### First-time setup

If you use remote shares, connect each one in your NAS's own system first,
then list it in `REMOTE_SHARES` and deploy. To see a share, or a folder inside
it, as a library, add a `MEDIA_LIBRARIES` entry for it, for example
`Family Movies=/volume1/remote/family/Movies`. Your NAS keeps the connections
and their passwords; the list only says which connections to bind. Otherwise
nothing to do.

Upgrading from the single share (`REMOTE_TAILSCALE_IP`, `REMOTE_CIFS_USER`,
`REMOTE_CIFS_TARGET`): follow media's README, "Upgrading from one remote
share".

### Check it works

`docker logs media_mount_helper`. On start it logs one line per entry, for
example `✓ Movies ← /volume1/media/Movies (mounted)` or
`✗ Kids: /volume2/kids is missing; skipped`, then a count. After that it logs
only what changes (a library unmounted, mounted again, an app restarted), so a
quiet log means nothing moved.

## provisioner

### What it does

Sets up Jellyfin and Emby through their own APIs on every deploy, then exits.
It waits up to 10 minutes for each app to answer, then runs these steps:

| Step | What it adds |
|---|---|
| `jellyfin wizard` | Completes Jellyfin's setup wizard, if not done, with the admin from `JELLYFIN_ADMIN_USER` / `JELLYFIN_ADMIN_PASSWORD`. |
| `jellyfin sso repository` | The SSO-Auth plugin's repository. |
| `jellyfin sso plugin` | The SSO-Auth plugin, then one restart of Jellyfin to load it. |
| `jellyfin sso config` | An `authentik` sign-in provider from the `JELLYFIN_OIDC_*` values, if the plugin has none. |
| `jellyfin library <Name>` | One library per mounted `MEDIA_LIBRARIES` entry. |
| `emby wizard` | Completes Emby's setup wizard, if not done, with `EMBY_ADMIN_USER` / `EMBY_ADMIN_PASSWORD`. |
| `emby library <Name>` | The same libraries in Emby. |

It reads first and adds only what is missing. It never changes, removes,
reorders or re-scans what an app already has, so your own settings survive
any number of deploys. Each library it adds is scanned on its own; existing
libraries are not scanned again. At the end it signs out of both apps.

It holds only the two apps' admin logins, runs as a non-root user with no
extra rights, and publishes no port.

### Reach it

Not reachable: it runs once and exits.

### Before you deploy

Nothing beyond the values on the [jellyfin](/docs/stacks/media/jellyfin/) and
[emby](/docs/stacks/media/emby/) pages. The admin passwords are made by
**Generate** in each key's **⋯** menu.

### Check it works

Its steps appear under the stack's row in the console's Rollout panel, as
**Provisioner steps**. To read them yourself: `docker logs media_provisioner`.
It writes one line per step, then a result:

```
[step] jellyfin wizard: added
[step] jellyfin sso repository: added
[step] jellyfin sso plugin: added
[step] jellyfin sso config: skipped: no client
[step] jellyfin library Movies: added
[step] jellyfin library TV Shows: added
[step] emby wizard: added
[step] emby library Movies: added
[step] emby library TV Shows: added
[result] ok: 8 added, 0 already there, 1 skipped, 0 failed
```

A second run reports `already there` for each. Each step ends in one of:

- `added`: it was missing, and the step created it;
- `already there`: nothing to do;
- `skipped: <why>`: the step could not apply, for example `no client` before
  the Authentik application exists, `can't sign in` when the stored admin
  password is not the app's, or `folder not mounted`. Nothing changed, and the
  run still succeeds;
- `failed: <why>`: the step tried and did not finish. The run fails, and the
  Rollout panel offers a retry.
