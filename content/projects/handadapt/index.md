---
title: "HandAdapt Co-Design"
subtitle: "Evolving hand morphology and manipulation policy together"
date: 2026-02-10
summary: >-
  A co-design framework that adapts link proportions and control policy jointly,
  instead of fixing the morphology and training a policy afterwards.
tags: ["Simulation"]
status: "Under review"
timeframe: "2025.11 – present"
role: "Co-author · optimization and simulation"
cover: "images/projects/handadapt.svg"
cover_alt: "Evolutionary loop between hand morphology and control policy in simulation"
gallery:
  - image: "images/projects/handadapt.svg"
    caption: "Joint morphology–policy search loop."
links:
  - name: "Manuscript"
    url: "/publications/handadapt-2027/"
featured: false
---
## Overview

Hand design and control are usually optimised in sequence: pick a morphology,
then train a policy for it. HandAdapt closes the loop, searching over link
proportions while the manipulation policy is adapted inside the same evaluation,
so that a morphological change is rewarded only if the resulting hand can
actually be controlled.

## My contribution

- Formulated the morphology parameterisation and the simulation evaluation loop.
- Worked on the evolutionary search setup and the policy adaptation schedule.
- Co-wrote the manuscript, currently under review at IEEE ICRA 2027.

## Status

Manuscript submitted to IEEE ICRA 2027. Code and supplementary material will be
released with the camera-ready version.
