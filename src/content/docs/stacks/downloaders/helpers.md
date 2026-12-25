---
title: Helper containers
description: repo-sync, arr-auth-patcher and the provisioner, which run once at each deploy and then stop.
sidebar:
  order: 9
---

Three containers in this stack do a job at deploy time and then exit. Seeing them as
**stopped** (exited without error) in Portainer is normal.

## repo-sync

### What it does

Copies the stack's settings files from its git repository into the app folders on the
NAS, gives the download and media folders the right owner, and writes qBittorrent's
starting settings (download folders and web login). The other apps wait for it to finish
before they start.

It also seeds the API keys. For Sonarr, Radarr, Prowlarr, Bazarr and Seerr:

- An app with no config yet gets one holding only the key the console generated. The
  app fills in the rest on its first start, so it starts with a key the provisioner
  and the automation stack already know.
- An app that already has a config is never touched. Its log line says whether the
  app's key **matches** the console's or **differs** from it. If it differs, the app
  keeps its own key: set the console's value on this stack to the key in the app's
  **Settings → General** and apply.

### Reach it

Not reachable: internal only.

### Before you deploy

| Variable | Required? | Meaning |
|---|---|---|
| `HOMELAB_ROOT` | required | The folder on the NAS that holds every app's settings. |
| `DOWNLOADS_ROOT` | required | Your downloads folder. |
| `MEDIA_LIBRARIES_DIR` | required | The folder under `HOMELAB_ROOT` where media's mount helper mounts your libraries, for example `media-libraries`. |
| `PUID`, `PGID` | required | The NAS user and group that should own them, for example `1000`. |
| `QBITTORRENT_WEBUI_USER` | required | Written into qBittorrent's settings, for example `qbitadmin`. |
| `QBITTORRENT_WEBUI_PASSWORD` | generated | Written into qBittorrent's settings. |
| `SONARR_API_KEY`, `RADARR_API_KEY`, `PROWLARR_API_KEY`, `BAZARR_API_KEY` | generated | Each app's API key, seeded once. A shared value, used by the automation stack too. |
| `SEERR_API_KEY` | generated | Seerr's API key, seeded once into its `settings.json`. A shared value, used by the automation stack too. |

### Check it works

In Portainer, `downloaders_repo_sync` has exited with code 0, and the other apps are
running. `docker logs downloaders_repo_sync` has one `[arr-keys]` line per app.

## arr-auth-patcher

### What it does

Sonarr, Radarr and Prowlarr would each ask for their own password, on top of the
Authentik sign-in in front of them. This helper switches their own login off, so you sign
in once, then restarts the three apps and exits.

### Reach it

Not reachable: internal only.

### Before you deploy

Nothing to set beyond `HOMELAB_ROOT`.

### Check it works

`arr-auth-patcher` has exited with code 0, and opening Sonarr, Radarr or Prowlarr after
the Authentik sign-in goes straight to the app with no second login.

## provisioner

### What it does

Links the apps to each other through their own APIs on every deploy, then exits. It
starts after arr-auth-patcher, waits up to 10 minutes for each app to answer, and calls
each app by its container name:

| Step | What it adds, if missing |
|---|---|
| `qbittorrent web login` | Nothing: it checks that qBittorrent's web user is the stored one. repo-sync writes the login. |
| `sonarr download client qBittorrent` | qBittorrent (`qbittorrent:<QBITTORRENT_CONTAINER_PORT>`, the stored login) as Sonarr's download client, with Sonarr's default category `tv-sonarr`. |
| `sonarr root folder /media/TV Shows` | Sonarr's root folder. |
| `radarr download client qBittorrent` | The same in Radarr, with its default category `radarr`. |
| `radarr root folder /media/Movies` | Radarr's root folder. |
| `prowlarr application Sonarr` / `Radarr` | Sonarr and Radarr as Prowlarr apps, so indexers sync to both. |
| `bazarr link Sonarr` / `Radarr` | Bazarr's links to Sonarr and Radarr, only if never configured. A link you switched off stays off. |
| `seerr jellyfin` | On a fresh Seerr, signs in as media's Jellyfin admin, which makes that admin Seerr's admin and links Jellyfin. |
| `seerr libraries` | Enables every Jellyfin library, if none is enabled. |
| `seerr server Sonarr` / `Radarr` | Sonarr and Radarr as Seerr's default servers, with the root folders above and the HD-1080p profile. |
| `seerr setup complete` | Marks Seerr's setup done, only when every Seerr step worked. |

It reads first and adds only what is missing. Any existing link of the right kind
counts, whatever its name or address, and is never changed. It is tested, though: a
link that no longer reaches its app fails the step with
`failed: existing link doesn't reach <app> (<host>:<port>); point it at <container>:<port>`.
Fix that link in the app and redeploy.

It holds only this stack's keys, qBittorrent's login and Jellyfin's admin login, runs as
a non-root user, and publishes no port.

### Reach it

Not reachable: internal only.

### Before you deploy

Nothing beyond the values above. `JELLYFIN_ADMIN_USER` and `JELLYFIN_ADMIN_PASSWORD` are
shared values the media stack uses too; without the password, the Seerr steps are
skipped.

### Check it works

Its steps appear under the stack's row in the console's Rollout panel, as **Provisioner steps**. To read them yourself:
`docker logs downloaders_provisioner`. It writes one `[step] <step>: <outcome>` line per
step, then `[result] ok: …` or `[result] failed: …`. Each outcome is `added`,
`already there`, `skipped: <why>` (nothing changed, the run still succeeds) or
`failed: <why>` (the run fails). `skipped: key refused` means the stored key is not that
app's own; `skipped: <app> key refused` means the same for an app the step links to. Fix
the key in the console and redeploy.
