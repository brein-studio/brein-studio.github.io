---
layout: default
title: Features
nav_order: 3
---
# Features

## Formal modelling and verification

- Load, edit and animate executable B specifications using ProB.
- Visualize states using VisB and configure supported stochastic models using SimB.
- Explore the reachable state space, verify invariants and investigate reachability.

The environment exposes the actions enabled by the current formal state. This does not by itself guarantee that a learned policy is optimal or will reach its goal; the model, verification results and policy evaluation must be considered separately.

## Learning and planning

| Online reinforcement learning | Dynamic programming |
|:--|:--|
| Q-Learning | Value Iteration (VI) |
| SARSA | Policy Iteration (PI) |
| Dyna-Q | Modified Policy Iteration (MPI) |
| Dyna-Q+ | IVI (shuffled state-batch updates) |
| | Prioritized Value Iteration (PVI) |

Online algorithms interact with the environment without requiring a complete exploration in advance. Dynamic programming operates on a suitable explored finite transition model.

## Policy evaluation

- **Exhaustive evaluation:** on supported finite models, evaluate a fixed policy and compare it with a numerical optimal reference over initial states.
- **Simulation-based evaluation:** estimate discounted returns, goal attainment, episode lengths and variability across runs.
- **Benchmark and comparison:** analyze convergence, policy stability, state coverage and computation costs, with exportable figures and data.

## Deployment

Generate supported finite environments and policies for C and Python/Gymnasium. This makes it possible to use the formal environment outside BRein Studio, subject to the applicable conditions and supported model semantics.

[Read the complete user guide (PDF)]({{ '/User-Guide.pdf' | relative_url }}){: .btn .btn-primary }
