---
layout: default
title: Home
nav_order: 1
---

## Specification-Driven Safe Reinforcement Learning

![]({{ '/assets/policy.png' | relative_url }}){: .hero-automaton }

### What is BRein Studio?

BRein Studio enables reinforcement learning agents to be trained
directly on formal B specifications.

Rather than manually implementing the environment dynamics,
users simply provide a B specification. The agent interacts
with the formal model through the ProB animator and model
checker. The specification defines the state space and enabled
operations, while the reward function defines the learning
objective.

BRein Studio supports both model-free reinforcement learning
through direct interaction with the formal model and model-based
planning over explored finite state spaces, together with policy
evaluation and code generation for supported models.

### From specification to deployment

| **Model** | Edit B specifications, animate formal models with ProB and VisB, and configure stochastic dynamics with SimB. |
| **Verify** | Explore reachable states, check invariants and investigate reachability properties. |
| **Train** | Learn policies using model-free reinforcement learning and model-based planning algorithms. |
| **Analyze** | Evaluate learned policies, inspect decisions, compare learning algorithms and benchmark performance. |
| **Deploy** | Generate standalone reinforcement learning environments and export trained policies for C and Python for supported models. |

[Explore the features]({{ '/features.html' | relative_url }}){: .btn }
[Getting started]({{ '/getting_started.html' | relative_url }}){: .btn }
[Download]({{ '/download.html' | relative_url }}){: .btn .btn-primary }

### Research and education

BRein Studio is developed at Université Grenoble Alpes.
It is distributed as a standalone application for macOS,
Windows and Linux, free of charge for non-commercial
academic research and education under its
[Academic Use License]({{ '/license.html' | relative_url }}).

BRein Studio relies on the
[ProB Animator and Model Checker](https://prob.hhu.de/).
See [Acknowledgements]({{ '/acknowledgements.html' | relative_url }})
for scientific references and third-party licensing information.