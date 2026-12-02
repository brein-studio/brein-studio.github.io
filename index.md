---
layout: default
title: Home
nav_order: 1
---

# Specification-Driven Safe RL

![]({{ '/assets/policy.png' | relative_url }}){: .hero-automaton }

## What is BRein Studio?


BRein Studio enables reinforcement learning agents to be trained directly on formal B specifications.

Rather than manually implementing the environment dynamics, users simply provide a B specification. The agent interacts with the formal model through the ProB animator and model checker. The specification defines the state space and enabled operations, while rewards and learning parameters guide the learning process.

BRein Studio supports both online reinforcement learning and planning over explored finite state spaces, together with policy evaluation and code generation (for supported models).

## From specification to deployment

| **Model** | Edit B specifications, animate states with ProB and VisB, configure supported stochastic dynamics with SimB. |
| **Verify** | Explore reachable states, check invariants and investigate reachability. |
| **Train** | Learn policies with online RL and dynamic programming algorithms. |
| **Analyze** | Evaluate fixed policies, inspect decisions, compare learning histories and benchmark performance. |
| **Deploy** | Export supported finite environments and policies for C and Python. |

[Explore the features]({{ '/features.html' | relative_url }}){: .btn }
[Getting started]({{ '/getting_started.html' | relative_url }}){: .btn }

## Research and education

BRein Studio is developed at Université Grenoble Alpes. It is distributed as a standalone application for macOS, Windows and Linux under its [Academic Use License]({{ '/license.html' | relative_url }}).

The tool relies on the [ProB Animator and Model Checker](https://prob.hhu.de/). See [Acknowledgements]({{ '/acknowledgements.html' | relative_url }}) for references and third-party licensing information.
