---
layout: default
title: Home
nav_order: 1
---

# Reinforcement learning with formal methods

![A B specification and ProB provide a transition system; a policy selects actions, illustrated by an orange path through the states.]({{ '/assets/policy-automaton.svg' | relative_url }}){: .hero-automaton }

## What is BRein Studio?


BRein Studio is a novel tool for Specification-Driven Safe Reinforcement Learning. It connects formal verification with ProB, and RL agents in a single environment.

Instead of implementing environment dynamics manually, an agent can interact with a formal B specification through the ProB animator and model-checker. The specification defines the states and enabled operations; rewards and learning parameters determine the policy to be learned.

BRein Studio supports both online reinforcement learning and planning on explored finite state spaces, as well as policy evaluation and code generation for supported models.

## From specification to deployment

| Stage | Capabilities |
|:--|:--|
| **Model** | Edit B specifications, animate states with ProB and VisB, configure supported stochastic dynamics with SimB. |
| **Verify** | Explore reachable states, check invariants and investigate reachability. |
| **Train** | Learn policies with online RL and dynamic programming algorithms. |
| **Analyze** | Evaluate fixed policies, inspect decisions, compare learning histories and benchmark performance. |
| **Deploy** | Export supported finite environments and policies for C and Python/Gymnasium. |

[Explore the features]({{ '/features.html' | relative_url }}){: .btn }
[Getting started]({{ '/getting_started.html' | relative_url }}){: .btn }

## Research and education

BRein Studio is developed at Université Grenoble Alpes. It is distributed as a standalone application for macOS, Windows and Linux under its [Academic Use License]({{ '/license.html' | relative_url }}).

The tool relies on the [ProB Animator and Model Checker](https://prob.hhu.de/). See [Acknowledgements]({{ '/acknowledgements.html' | relative_url }}) for references and third-party licensing information.
