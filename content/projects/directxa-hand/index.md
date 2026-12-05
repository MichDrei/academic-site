---
title: "DirectXa Hand"
subtitle: "A high-DoF, fully-actuated, whole-hand 3D force-sensitive dexterous hand for embodied AI"
date: 2026-08-01
weight: 10
summary: >-
  A 16-degree-of-freedom direct-drive hand with whole-hand 3D force-sensitive
  sensing, designed from an optimization model and built as a self-contained
  platform for embodied manipulation.
tags: ["Hardware", "Simulation"]
status: "Ongoing"
role: "Research Assistant · project lead for mechanical integration"
cover: "images/projects/directxa-hand.svg"
cover_alt: "Exploded view of a 16-DoF direct-drive dexterous hand with joint modules and finger assemblies"
gallery:
  - image: "images/projects/directxa-hand.svg"
    caption: "Concept layout: 16 direct-drive joint modules, four fingers and an opposed thumb."
links:
  - name: "ICCA 2026 paper"
    url: "/publications/icca-2026/"
  - name: "Patent (CN 202610300934.X)"
    url: ""
featured: true
---
<!-- TODO: add the three project innovations here when provided. -->

## Overview

DirectXa is a 16-DoF, fully-actuated dexterous hand built around a simple premise:
the hand's geometry should be *designed for the manipulation task*, not inherited
from an open-source morphology and tuned afterwards. The project couples a
parameterized kinematic model, a task-driven optimization loop, and a compact
direct-drive joint module that fits inside a human-scale finger.

The final hand is a self-contained platform for embodied manipulation research:
it mounts on a dual-arm mobile manipulator, runs over a single communication and
power bus, and integrates whole-hand 3D force-sensitive tactile coverage.

## My contribution

- **Optimization model.** I built the parameterized forward-kinematic model and
  the physical-feasibility bounds (joint limits, self-collision, link interference),
  and defined two task metrics: manipulation-workspace volume and collision-free
  reachability of demonstrated grasp motions.
- **Search.** Together with the team I ran CMA-ES over hand topology and phalanx
  proportions, then extended the formulation to co-optimise in-hand rotation
  behavior. This line of work became the ICCA 2026 paper and the filed patent.
- **Mechanical integration.** I owned the internal electromechanical layout of the
  16-DoF hand: micro joint-module placement, load paths, part splitting for
  assembly, fastener access, and cable routing. Core parts were CNC-machined and
  metal-printed; outer shells were FDM-printed.
- **Bring-up.** Full-hand assembly, single-bus communication and power bring-up,
  and the mechanical/electrical interface to the dual-arm mobile robot.

## Design pipeline

The optimization treats the hand as a kinematic chain with design vector
$\mathbf{x} = (\ell_1,\dots,\ell_n, \alpha_1,\dots,\alpha_m)$, where $\ell_i$ are
phalanx lengths and $\alpha_j$ are joint-axis placements. For each candidate we
sample grasp poses on a object set and evaluate:

$$
J(\mathbf{x}) = w_1 \frac{V(\mathbf{x})}{V_0}
\;-\; w_2 \, C_{\text{collision}}(\mathbf{x})
\;+\; w_3 \, R_{\text{reach}}(\mathbf{x})
$$

Candidates that violate joint limits or manufacturability constraints are
discarded before simulation. The surviving designs are ranked and passed to the
structural layout stage.

## Outcomes

- IEEE ICCA 2026 paper on the two-stage optimization framework.
- Chinese invention patent application (No. 202610300934.X), preliminary
  examination passed.
- A fully assembled 16-DoF prototype, demonstrated live at the China Hi-Tech Fair.
- Follow-up work on morphology–policy co-design submitted to ICRA 2027.

<!-- TODO: add prototype photographs here, e.g.
![The assembled 16-DoF hand](/images/projects/directxa-photo.jpg)
-->
