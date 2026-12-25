---
title: First launch and sign-in
description: Claiming a new console with the default key, pairing your authenticator, and signing in after that.
sidebar:
  order: 1
---

## First launch: claim the console

A new console has no owner. Until someone claims it, every page leads to
**Set up this console** and nothing else works.

1. Open `http://<your-nas>:<CONSOLE_HOST_PORT>` from your home network.
2. Sign in with the default key: username `admin`, password `admin`.
3. **Who owns this console:** choose your username and email. Use the same ones
   as in the apps you sign in to, so they can be linked later. Nothing is ever
   emailed to you.
4. **Pair your authenticator:** scan the code with any authenticator app (or
   type the setup key, which is the same thing). Write down the **recovery
   code**. Enter the six-digit code the app shows and choose **Finish setup**.

You are now the **super admin**: full access, always, and you cannot be deleted
or demoted. The default key stops working for good.

Setup makes one group, `admins`, and puts you in it. The super admin always
stays in `admins`. Add other groups later, under
[Groups](/docs/console/users-groups-personas/#groups).

Things to know:

- **Do it straight away.** Until it is done, anyone on your network who knows
  the default key could claim the console first.
- **30-minute window.** Setup opens only in the first 30 minutes after the
  console starts, and for one browser at a time. Missed it? Restart the console
  stack in Portainer to open it again.
- **On a rebuild this login is temporary.** Restoring a backup replaces it with
  the login the backup holds.

## Signing in after that

- Enter your **username** and the **six-digit code** from your authenticator.
  There is no password. The browser remembers your username, so usually it asks
  only for the code (*Not you?* forgets it).
- **Five wrong codes** lock that username for 15 minutes. The screen says when
  to try again. The recovery code still gets you in.
- If you belong to more than one group, you choose who to sign in as. See
  [personas](/docs/console/users-groups-personas/).
- Managing the lab needs an **admin session**, which lasts 12 hours. When it
  ends, the console asks for one fresh code, not a full sign-in.

## The recovery code

- It is the only way in if you lose your authenticator, and it unlocks you
  after five wrong codes.
- It works **once**. Signing in with it takes you straight to pairing a new
  authenticator, which gives you the next recovery code.
- It is shown once and stored only in a form nobody can read back. Keep it in a
  password manager.

## Changing your own sign-in

*Settings* → *Your sign-in* lets you:

- **Pair new** (a new authenticator). The current one keeps working until a code from
  the new one is accepted.
- **New code** (a new recovery code). Makes a new one; the old one stops working at once.
- **Sign out.**

Both changes ask for a code from your current authenticator first. What each
change did is said in a toast at the bottom of the screen; a wrong code is a
red toast, and its box empties for the next code. A new recovery code stays in
the panel until you press **Written down**.

Your **username and email** are changed elsewhere: *Users* → your own row →
**Edit**, with a code from your current authenticator. You stay signed in.
This device remembers the new username; on other devices, type it.

## The addresses the console takes changes at

A web page open in your browser could point a name of its own at the NAS and
send the console changes as you (DNS rebinding). *Settings* → *Console
addresses* closes that: with addresses listed, the console takes changes only
at them. It matters most in the first 30 minutes after install, while the setup
sign-in is still admin/admin.

- **Add address** opens a field for one address, as the browser's address bar
  shows it, such as `nas.example.ts.net:<CONSOLE_HTTPS_PORT>`: a name or IP and its port, no
  `https://` and no path. **Enter** saves it.
- Each address's **⋯** menu has **Edit** and **Remove**.
- **Known addresses** lists the ones the console knows it answers at (this
  page's own, and the ones networking's values name) that are not on the list
  yet; each is added with one click.
- An empty list means the check is off: the Settings row and the panel say so
  as a warning.
- While an old `CONSOLE_HOSTS` value in the console's stack in Portainer
  holds addresses the list does not, the panel offers them, one click each or
  **Add all**. Once they are all on the list it stops asking Portainer. If
  Portainer cannot be reached while the list is empty, it says so.
- The first address you add also adds the one this page is open at, first,
  and the message says so: a list without it would stop this page changing
  anything.
- Removing the last address asks first, because it turns the check off.
- A change applies at once, with no restart. A list that leaves out the address
  you are using is refused, so you cannot lock yourself out with it.
- After upgrading from a console that read `CONSOLE_HOSTS`, open this panel and
  add the addresses you use.
