---
title: node-exporter
description: Measures the NAS itself - disks, load, memory and temperatures.
sidebar:
  order: 6
---

## What it does

node-exporter measures the NAS itself: disk use and how long the system waits on
its disks, CPU load, memory and swap, and temperature sensors. Prometheus
collects these numbers for the dashboard's host panels and the alerts.

## Reach it

Not reachable: internal only.

## Before you deploy

Nothing to set.

## First-time setup

Nothing to do.

## Check it works

- In Prometheus, the `node-exporter` target is **UP**.
- The dashboard's load, memory and temperature panels show data.

## Good to know

Which temperature sensors appear depends on your NAS hardware. A missing sensor
does not trigger an alert. The hard disks are not among them, because the
NAS's kernel does not load the `drivetemp` module: their temperatures come
from the [SMART reader](/docs/stacks/monitoring/smartctl-exporter/) instead.
Grafana's **Node Exporter Full** dashboard shows everything node-exporter
collects.
