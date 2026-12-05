---
title: "16-DoF Direct-Drive Hand Refit"
subtitle: "Rebuilding LEAP Hand with domestic motors and a low-latency visual teleoperation stack"
date: 2024-11-29
weight: 40
summary: >-
  A ground-up reconstruction of the open-source LEAP Hand with domestic motors,
  plus the D-H model, workspace analysis and URDF that became the lab's standard
  simulation baseline, and a low-latency vision-based teleoperation system.
tags: ["Hardware", "Simulation", "Software"]
status: "Completed"
role: "Undergraduate core member · mechanical, kinematic and teleoperation work"
cover: "images/projects/leap-refit.svg"
cover_alt: "A multi-finger hand next to a kinematic skeleton and coordinate frames"
gallery:
  - image: "images/projects/leap-refit.svg"
    caption: "Hardware reconstruction and the derived D-H frame assignment."
links:
  - name: "IRAC 2024 paper"
    url: "/publications/irac-2024/"
featured: true
---
## Overview

The lab needed a reliable, repairable 16-DoF hand before it could do serious
manipulation research. Starting from the open-source LEAP Hand architecture, I
selected domestic actuator equivalents, redesigned the structure around them, and
delivered the kinematic, simulation and teleoperation stack that later projects
built on.

## Hardware reconstruction

- **Actuator substitution.** Matched torque/speed requirements with domestic
  motors and reworked mounts, transmission interfaces and cable paths.
- **Structural redesign.** Adapted parts for local manufacturing, tolerances and
  assembly access; completed the full mechanical build.
- **Electrical bring-up.** Wired and debugged the low-level drive electronics and
  communication chain.

## Kinematic baseline

- Derived forward and inverse D-H models, analyzed the reachable workspace, and
  validated the model against the physical hand.
- Delivered a high-accuracy URDF used as the team's standard model for
  teleoperation experiments and controller development.

## Low-latency visual teleoperation

A single RGB camera observes the operator's hand. Hand pose is extracted with
MediaPipe and FrankMocap, retargeted to the 16-DoF hand, filtered to remove
jitter, and streamed as joint commands over ROS to the bus-servo drivers. The
system was evaluated by reproducing a set of human gestures on the physical hand.

## Outcomes

- IEEE IRAC 2024 paper (co-first author) on the hand design and
  teleoperation-based performance evaluation.
- A working hardware platform, simulation baseline and teleoperation stack reused
  by later tactile-sensing projects.
