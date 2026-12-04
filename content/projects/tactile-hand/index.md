---
title: "Full-Hand Tactile Sensing Platform"
subtitle: "From 15 piezoresistive contact regions to a 620-unit FPC array"
date: 2025-09-15
summary: >-
  Two generations of tactile dexterous hands: a 15-region piezoresistive skin with
  a 1,400-trial grasp-stability dataset, and a 620-unit flexible array with a
  calibrated MuJoCo model for sim-to-real experiments.
tags: ["Hardware", "Embedded", "Simulation"]
status: "Completed"
timeframe: "2024.11 – 2026.07"
role: "Undergraduate research lead · sensing integration and simulation"
cover: "images/projects/tactile-hand.svg"
cover_alt: "Robotic hand with a dense tactile array and a signal acquisition board"
gallery:
  - image: "images/projects/tactile-hand.svg"
    caption: "Sensing layout and acquisition chain for the 16-DoF tactile hand."
links:
  - name: "CLAWAR 2025 paper"
    url: "/publications/clawar-2025/"
  - name: "WRC SARA 2026 paper"
    url: "/publications/wrc-sara-2026/"
featured: true
---
## Overview

Tactile sensing is where dexterous hands become useful: contact location,
pressure distribution and slip tell a controller what vision cannot. This project
built the sensing stack for the lab's 16-DoF hand across two hardware
generations, and the experimental pipeline that turns grasp trials into data a
learning model can use.

## Generation 1 — 15-region piezoresistive skin

- Integrated flexible piezoresistive units and custom acquisition electronics
  over the thumb, index and palm (15 contact regions).
- Completed drive-control and sensing bring-up on the 16-DoF hand.
- Ran precision pinch and enveloping grasps on **18 everyday and standard
  objects**, collecting **1,400 multimodal grasp trials**.
- The dataset supported a graph neural network for grasp-stability assessment
  (CLAWAR 2025, co-first author).

## Generation 2 — 620-unit FPC array

- Supported the next-generation hand built around a **620-unit flexible
  printed-circuit piezoresistive array**.
- Built and calibrated a high-fidelity URDF so that every tactile unit has a
  known pose in the MuJoCo model; this is the substrate for sim-to-real tactile
  registration.
- Contributed to the experiment design, writing and revision of the WRC SARA 2026
  paper (Best Student Paper Finalist).

## Why the URDF matters

A tactile array is only useful in simulation if each sensor's pose is known.
Small link-length errors accumulate into large contact-position errors at the
fingertip. I calibrated link geometry against measured marker positions and
encoded the sensor frames directly in the URDF, so that a contact reported by
sensor $i$ maps to a unique patch on the simulated hand:

$$
{}^{W}\mathbf{p}_{i} = {}^{W}T_{L(i)} \, {}^{L(i)}\mathbf{p}_{i}
$$

This made it possible to compare real and simulated contact maps without
hand-tuned offsets.

## Outcomes

- CLAWAR 2025 (Springer) — co-first author.
- WRC SARA 2026 — third author, Best Student Paper Finalist.
- A reusable sensing + simulation baseline for subsequent lab projects.
