---
title: smartctl-exporter
description: The SMART reader - reads each hard disk's temperature and health counters straight from the disk.
sidebar:
  order: 7
---

## What it does

smartctl-exporter, the **SMART reader**, reads SMART data from each SATA hard
disk in the NAS: its temperature, and the counters that warn a disk is
failing (reallocated sectors, wear). Prometheus collects these numbers, and
Grafana shows the temperatures in **Lab — containers and drives**, in the
panel *Drive temperatures — the HDDs (SMART)*.

node-exporter cannot show these disks: the NAS's kernel does not load the
`drivetemp` module, so the hard disks never appear among its temperature
sensors. Its panel, *Temperatures — CPU, NVMe, NIC (not the HDDs)*, sits
beside this one. The SMART reader asks the disks themselves instead, the way
UGOS's own storage page does.

It is an ordinary container in the monitoring stack, managed from the console
like the rest. **Nothing is changed on the NAS by hand**: no module, no
script, no scheduled job.

## Reach it

Not reachable: internal only. It publishes no port on the NAS and has no Caddy
site; Prometheus reads it on the monitoring stack's own network.

## Before you deploy

| Variable | Meaning |
|---|---|
| `SMARTCTL_EXPORTER_VERSION` | The image tag of `prometheuscommunity/smartctl-exporter` to run. Required. |
| `SMARTCTL_EXPORTER_CONTAINER_PORT` | The port it serves its numbers on inside the stack's network. Defaults to the image's port, `9633`; you rarely change it. |

## What it is allowed to do

Reading SMART needs raw access to a disk, so this container gets the least
that works, and nothing in it is privileged:

- it runs as root, because the disk device files belong to root;
- it drops every Linux capability except the one that lets it send SMART
  commands to a disk (`SYS_RAWIO`);
- it may open SATA and SCSI disks only, and only to read; the NVMe drive and
  any USB stick stay closed to it;
- it sees the NAS's `/dev` read-only, so it finds however many disks there are
  without naming them;
- it scans SATA disks only.

## First-time setup

Nothing to do.

## Check it works

- In Prometheus, the `smartctl-exporter` target is **UP**.
- In Grafana, **Lab — containers and drives** shows one line per hard disk in
  *Drive temperatures — the HDDs (SMART)*.

## Good to know

- A disk that does not answer SMART over SATA shows no line. The NVMe drive is
  not read here; its temperature is in node-exporter's panel.
- Temperature over months is the useful view: a disk that runs steadily hotter
  than its neighbours is worth watching.
- The alert *A disk is above 55 C* reads this exporter: it fires when a hard
  disk stays above 55 °C for 10 minutes. The alert *A temperature sensor is
  above 80 C* reads node-exporter's sensors, not the hard disks.
