---
title: "LEAP-Derived Hand Refit"
subtitle: "Domestic actuators, rebuilt structure, and a kinematic baseline"
date: 2024-05-10
summary: >-
  A ground-up hardware reconstruction of the open-source LEAP Hand with domestic
  motors, plus the D-H model, workspace analysis and URDF that became the lab's
  standard simulation baseline.
tags: ["Hardware", "Simulation"]
status: "Completed"
timeframe: "2024.05 – 2024.11"
role: "Undergraduate core member · mechanical and kinematic lead"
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

The lab needed a reliable, repairable multi-finger hand before it could do
serious manipulation research. Starting from the open-source LEAP Hand
architecture, I selected domestic actuator equivalents, redesigned the structure
around them, and delivered the kinematic and simulation models that later
projects (including the tactile hand) built on.

## What I did

- **Actuator substitution.** Matched torque/speed requirements with domestic
  motors and reworked mounts, transmission interfaces and cable paths.
- **Structural redesign.** Adapted parts for local manufacturing, tolerances and
  assembly access; completed the full mechanical build.
- **Electrical bring-up.** Wired and debugged the low-level drive electronics and
  communication chain.
- **Kinematics.** Derived forward and inverse D-H models, analyzed the reachable
  workspace, and validated the model against the physical hand.
- **Simulation hand-off.** Delivered a high-accuracy URDF used as the team's
  standard model for teleoperation experiments and controller development.

## Outcomes

- IEEE IRAC 2024 paper (co-first author) on the hand design and
  teleoperation-based performance evaluation.
- A working hardware platform and a simulation baseline reused by later
  tactile-sensing projects.
