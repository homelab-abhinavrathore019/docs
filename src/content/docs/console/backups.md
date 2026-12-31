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
the NAS. Custom icons and background pictures are files in the homepage
folder, not in the database, so a backup does not carry them.

## Set it up

*Settings* → *Backups* opens a summary: the key backups encrypt to (or *No
key yet*), when the last backup ran (or why it failed), the repository, branch
and file backups go to (or *Not set up*), the actions **Snapshot**, **Back
up**, **Key** and **Set up**, and the restore points. Each action's panel has
its own address, so a link or the browser's Back finds it:
`#settings/backups/target/setup`, `#settings/backups/now/backup`, and
`#settings/backups/<commit>/restore` or `/name` for a restore point.

Setting up takes two steps: make the [backup key](#the-backup-key), and tell
the console where to push.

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

## The backup key

Backups are encrypted to a **key pair**. The console keeps only the public
half, so it can back up by itself with nothing typed. The private half opens a
backup and is **never stored** in the console.

1. Choose **Key**. The *Backup key* panel says which key backups use now, or
   *No key yet: nothing is backed up until one is set.*
2. Choose **Generate**. The panel shows the **Private key**, this once, with
   **Copy** and **Download** (a file named `console-backup-key-<fingerprint>.pem`).
3. Save it in your password manager.
4. In **Paste the private key back**, paste it or choose **Load file** and pick
   the file you downloaded. This proves you saved it.
5. Choose **Use key**. A message says *Backups now encrypt to key
   `<fingerprint>`*.

- **Lose the private key and no backup can be opened.** There is no other way
  in. Anyone with a backup and the private key holds every secret in the lab.
- **Making a new key** encrypts backups from then on. Backups made before
  still open only with the old private key, so keep it as long as you may need
  them.
- **The encryption protects the copy that leaves the NAS**, not the NAS
  itself: someone with access to the NAS can read the console's values there.

## Back up

Once the key and the repository are set, **the console backs up by itself**:

- **After a redeploy**: half a minute after redeploys stop. A rollout that
  redeploys several stacks one after another is one backup, not one per stack.
- **After other changes**: once no change has come for five minutes, at most
  once an hour.
- **If changes have waited a day**, the next check pushes without waiting for
  quiet.

The console checks once a minute whether anything worth keeping changed. **What
does not count** as a change: sign-ins and sessions, failed sign-ins, the
history and the sign-in log, rollout progress, when a Git credential was last
used, how a homepage's last deploy went, and the backup's own record of its
attempts. Using the console does not make a backup; configuring it does.

The summary says *Changes since `<time>` are not backed up yet.* while a backup
is waiting. After a day it says *the automatic backup is not working*. A failed
automatic backup shows on the summary every time, and goes into
[History](/docs/console/activity/) once for each different reason, as
*Automatic backup failed · `<reason>`*. No key, or no repository, is a
failure, never a skip.

To back up at once, choose **Back up** (it waits until the repository and the
key are set). Its panel says where the backup goes and which key it is
encrypted to; there is nothing to type. Choose **Back up**. The panel closes
when the backup is pushed, and a message says how it went.

**Snapshot** saves an unencrypted copy on the console's own data volume
instead, at once, with no key. It never leaves the NAS and holds every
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
2. In the panel that opens, paste the **Private key** of the key that backup
   was made with, or choose **Load file** and pick its `.pem` file. It is used
   for this request only, then dropped.
3. Choose **Restore**.

Restoring **replaces the whole console database**, including who can sign in.
Afterwards, sign in with the authenticator from when that backup was taken.
Every homepage's files are written again from the restored database. What is
deployed does not change until you apply or create stacks.

**A restore keeps the backup key the console has now**, so it never brings
back a key you have replaced. A fresh console with no key takes the backup's
key. If the current key could not be kept, the message says so and the
backup's key is in use: make yours again under **Key**.

On a new machine, also [connect Portainer](/docs/console/connect-portainer/)
again after restoring. If the backup repository's token was changed after that
backup was taken, enter the current one again under **Set up**.

To take one stack's values from a backup without restoring the whole database,
use **Import** on that stack's page: it fills only the empty fields (see
[Import from a backup](/docs/console/stacks-and-values/#import-from-a-backup)).
