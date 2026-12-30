---
title: Backups
description: An encrypted copy of the whole console, pushed to a private repository off the NAS, and how to restore it.
sidebar:
  order: 7
---

No stack keeps a `.env` in Git, so **the console holds the only copy of every
value in the lab**. The backup is what makes that safe.

A backup is an encrypted copy of the **whole console database**. It holds:

- people, their authenticators and recovery codes, and their sessions;
- groups, their members and the apps each may open;
- the app catalogue and widget keys;
- homepages: their apps, looks, raw config, which group picks which, and the shared
  defaults;
- every stack's values;
- Git credentials, set kinds and their sets (secrets included), and which set
  each stack chooses;
- alert bots (tokens included), people, groups, servers and inboxes, the
  routes, and each stack's route picks;
- the Portainer key, the Tailscale auth key and this backup repository's token;
- the console's settings;
- the activity record and the sign-in log.

It is pushed to a private GitHub repository of its own, so it survives losing
the NAS. Custom icons are files in the homepage folder, not in the database,
so a backup does not carry them.

## Set it up

*Settings* → *Backups* opens a summary: when the last backup ran (or why it
failed), the repository, branch and file backups go to (or *Not set up*), the
actions **Snapshot**, **Back up** and **Set up**, and the restore points.
Each action's panel has its own address, so a link or the browser's Back finds
it: `#settings/backups/target/setup`, `#settings/backups/now/backup`, and
`#settings/backups/<commit>/restore` or `/name` for a restore point.

Choose **Set up**. A panel opens on top of the summary:

1. **Backup repository (GitHub)**: a private repository that is **not** one of
   the lab's stacks, such as `https://github.com/<your-org>/<backup-repo>`.
2. **Branch**: where backup commits land. Blank uses the repository's default
   branch.
3. **Credential set**: what the backup pushes with, chosen the way
   [Create a stack](/docs/console/stacks-and-values/#create-a-stack) chooses
   a set. The choices are the stored
   [Git credential sets](/docs/console/credentials/#git-credentials), by name,
   and **Own token**; the line under them names the default set when it is
   picked. With no sets stored, only *Own token* is offered, with an **Add a
   set** link to *Settings* → *Git credentials*.
   - **A set**: the *Token* field is hidden. The backup keeps only which set it
     uses; Back up, Restore and Name it read that set's token at the moment
     they run, so a token replaced under *Settings* → *Git credentials* is used
     from then on. The set's token needs *Contents: write* on the backup
     repository. Picking a set drops an own token the backup held.
   - **Own token**: the **Token** field, as before: a GitHub fine-grained
     personal access token with *Contents: write* on this one repository, and
     nothing else. A backup set up before credential sets keeps its own token
     and opens on *Own token*.
4. Choose **Save**. The panel closes and a message says it was saved.

If GitHub refuses the push because the token cannot write there, the red
message names the set (or the backup's own token) and says it needs
*Contents: write* on the repository. GitHub answers a repository the token
cannot see the same way as one that does not exist, so then the message says
the token cannot write to, or cannot see, the repository. If the set the backup
uses is no longer stored (only possible in a store restored from elsewhere),
Back up, Restore and Name it say so and ask for your own token or another set
under **Set up**.

A new backup repository gets the file `console/console-backup.enc`.

## Back up

Choose **Back up** (it waits until the repository is set up). In its panel,
enter the **passphrase** and choose **Back up**. The panel closes when the
backup is pushed, and a message says how it went. The summary then shows when
the last backup ran, or why it failed.

- The passphrase is used for that backup and **never stored**, so the backup
  stays unreadable to anyone who has only the NAS.
- **It cannot be recovered.** Keep it in a password manager. Anyone with both a
  backup and the passphrase holds every secret in the lab.
- Back up after any change you would not want to redo. On a fresh setup, back
  up as soon as the values are in.

**Snapshot** saves an unencrypted copy on the console's own data volume
instead, at once, with no passphrase. It never leaves the NAS and holds every
secret, so treat it with care. The newest five are kept.

## The data volume

Everything the console holds is one database on the `console-data` volume,
in `/data/console/`: `console.db` and, while the console is busy, two files
beside it, `console.db-wal` (recent writes) and `console.db-shm`.

- **Never copy `console.db` alone.** Recent writes can sit entirely in the
  `-wal` file, so a copy of the main file opens cleanly and is missing them.
  The only safe copy is a **Snapshot** (above), written by the console itself
  to `/data/console/snapshots/`.
- **A missing `console.db` is refused, not recreated**, unless the folder is
  new (empty): the console stops and names the folder. To recover, put a
  snapshot back as `console.db`, or empty the folder for a fresh start.
- **To look inside it**, stop the console stack first (it then folds the
  `-wal` file into `console.db`), or open a snapshot, which is one file.

## Restore

Each backup is a commit in the repository, so each one is a restore point.

The console looks for restore points at the backup file.

A backup made by another console version is refused, never upgraded, and the
store you have is kept. Its store is refused with "This console.db was
written by another console version (schema `<n>`). This console opens only a
store it created: start from an empty data folder."; a backup in another
format with "That backup was made by an earlier console (format `<n>`), which
this console does not read." ("a newer console" for a later one).

1. In the restore points table, choose a point, or **Restore** from its **⋯**
   menu. **Name it**, in the same menu, keeps a label on one you may want later.
2. In the panel that opens, enter the passphrase that backup was made with.
3. Choose **Restore**.

Restoring **replaces the whole console database**, including who can sign in.
Afterwards, sign in with the authenticator from when that backup was taken.
Every homepage's files are written again from the restored database. What is
deployed does not change until you apply or create stacks.

On a new machine, also [connect Portainer](/docs/console/connect-portainer/)
again after restoring. If the backup repository's token was changed after that
backup was taken, enter the current one again under **Set up**.

To take one stack's values from a backup without restoring the whole database,
use **Import** on that stack's page: it fills only the empty fields (see
[Import from a backup](/docs/console/stacks-and-values/#import-from-a-backup)).
