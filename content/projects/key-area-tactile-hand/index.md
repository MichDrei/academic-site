---
title: "Key-Region Piezoresistive Tactile Hand"
subtitle: "A 16-DoF direct-drive hand with piezoresistive sensing on key contact regions"
date: 2025-09-20
weight: 30
summary: >-
  The lab's first attempt at full-hand tactile coverage: a 16-DoF direct-drive
  hand with flexible piezoresistive units on 15 key contact regions, a 1,400-trial
  grasp dataset, and a GCN-based grasp-stability assessment. Published at CLAWAR
  2025.
tags: ["Hardware", "Embedded"]
status: "Completed"
role: "Undergraduate research lead · sensing integration"
cover: "images/projects/key-area-tactile-hand.svg"
cover_alt: "Dexterous hand with fifteen highlighted contact regions on the thumb, index and palm"
gallery:
  - image: "images/projects/key-area-tactile-hand.svg"
    caption: "Key-region sensing layout and contact map."
links:
  - name: "CLAWAR 2025 paper"
    url: "/publications/clawar-2025/"
  - name: "IRAC 2024 paper"
    url: "/publications/irac-2024/"
featured: true
---
## Overview

This project started from the 16-DoF direct-drive hand developed for the IRAC
2024 teleoperation work. The goal was the lab's first step toward full-hand
tactile coverage: instrument the regions that matter most during grasping without
rebuilding the entire hand.

The result is a hybrid hardware/software platform: flexible piezoresistive
sensors on the thumb, index and palm, a custom acquisition board, and a learned
model that assesses grasp stability from whole-hand contact signals.

## What we built

- **15 contact regions.** Flexible piezoresistive units were integrated over the
  thumb, index and palm and connected to a dedicated acquisition board.
- **Grasp dataset.** We ran precision pinch and enveloping grasps on **18 everyday
  and standard objects**, collecting **1,400 multimodal grasp trials**.
- **Learning.** The dataset supported a graph convolutional network that predicts
  grasp stability from the distributed contact signals.
- **Experiments.** Compared the key-region layout with conventional fingertip-only
  sensing and identified where coverage matters most.

## What it taught us

The key-region design showed that palm and proximal-finger contacts carry useful
stability information, but also exposed the coverage/wiring trade-off. That
directly motivated the next project: a dense, high-rate array covering the whole
hand.

## Outcomes

- CLAWAR 2025 paper (co-first author).
- The sensing and dataset foundation reused by the WRC SARA 2026 dense-array work.
