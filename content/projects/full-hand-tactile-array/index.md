---
title: "Full-Hand Tactile Array Hand"
subtitle: "A 16-DoF direct-drive hand with a dense, high-sensitivity tactile array covering the whole hand"
date: 2026-08-21
weight: 20
summary: >-
  The second-generation tactile platform: a 620-unit flexible piezoresistive array
  covering the whole hand, with higher sensor density, sensitivity and readout rate
  than the key-region hand. This is the platform behind the WRC SARA 2026 paper.
tags: ["Hardware", "Embedded"]
status: "Completed"
role: "Undergraduate research lead · tactile integration and simulation"
cover: "images/projects/tactile-hand.svg"
cover_alt: "Robotic hand with a dense tactile array and a signal acquisition board"
gallery:
  - image: "images/projects/tactile-hand.svg"
    caption: "Dense tactile layout and acquisition chain for the 16-DoF hand."
links:
  - name: "WRC SARA 2026 paper"
    url: "/publications/wrc-sara-2026/"
  - name: "CLAWAR 2025 paper"
    url: "/publications/clawar-2025/"
featured: true
---
## Overview

This project is the second step in the lab's effort to cover a direct-drive hand
with tactile sensing everywhere, not only at a few grasp points. Building on the
key-region hand from CLAWAR 2025, it replaces the sparse sensing layout with a
dense array that spans the fingers and palm.

The platform is the subject of the **WRC SARA 2026** paper, where it is used for
high-rate tactile perception and sim-to-real object recognition.

## What changed

- **Density.** A **620-unit flexible printed-circuit piezoresistive array** covers
  the hand surface, replacing the 15 discrete contact regions of the first
  generation.
- **Sensitivity and readout.** The acquisition chain provides stable high-rate
  tactile signals at **300 Hz**, preserving contact transients that the earlier
  low-channel setup could not capture.
- **Simulation.** A calibrated URDF and ray-normal taxel registration align the
  physical array with a MuJoCo hand model, so real and simulated contact maps can
  be compared directly.
- **Learning.** A multi-patch tactile classifier is trained on simulated data and
  evaluated on real grasps, then fine-tuned with a small real dataset.

## My contribution

- Integrated the dense array and acquisition electronics into the 16-DoF hand and
  supported the full-system bring-up.
- Built and calibrated the URDF used for MuJoCo tactile registration and
  sim-to-real experiments.
- Contributed to experiment design, data collection, writing and revision.

## Outcomes

- IEEE WRC SARA 2026 paper (Best Student Paper Finalist).
- A reusable dense tactile platform and calibrated simulation model for later
  manipulation work.
