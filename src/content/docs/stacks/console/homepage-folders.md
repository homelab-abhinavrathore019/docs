---
title: homepage-folders
description: Helper that prepares the homepages' folder, its custom icons folder and its background pictures folder before the console starts.
sidebar:
  order: 2
---

## What it does

A small helper that runs on every deploy of the console stack, before the
console starts. It makes sure the homepages' folder exists and that only the
console can write to it, then exits. The console waits for it to finish.

Inside that folder the console keeps one folder per homepage, named by the
homepage's id. Each homepage's container mounts its own folder and no other.

The helper also makes two shared folders there:

- `icons`, where the console keeps custom icons;
- `backgrounds`, where it keeps uploaded background pictures.

Every homepage reads both (read-only), and the helper never touches the files
in them, so they survive every redeploy.

## Reach it

Not reachable: internal only. It has no web page and stops once it is done.

## Before you deploy

Set `HOMELAB_ROOT`, the same required value as the
[console](/docs/stacks/console/console/) (the lab uses `/volume1/docker`); the
stack does not deploy without it. Under it:

- the homepages' folder is `homepage`;
- each homepage's folder is `homepage/<homepage id>`;
- the icons folder is `homepage/icons`;
- the background pictures folder is `homepage/backgrounds`.

## First-time setup

None.

## Check it works

- In Portainer, the `console` stack shows this container as **exited** with
  code 0, and the console container running.
- If it failed, the console does not start; check this container's log in
  Portainer.
