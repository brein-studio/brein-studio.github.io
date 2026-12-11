---
layout: default
title: Getting started
nav_order: 4
---
# Getting started

BRein Studio organizes its workflow around the **File**, **Model**, **Verify**, **Train**, **Analyze** and **Deploy** menus.

## 1. Install the application

Choose your platform on the [Download page]({{ '/download.html' | relative_url }}). No separate Java or Maven installation is needed for the packaged distributions.

## 2. Get the TaxiDriver reference benchmark

The [TaxiDriver reference benchmark](https://github.com/brein-studio/brein-studio/tree/main/TaxiDriver) is publicly available in the BRein Studio GitHub repository. It includes 5×5, 10×10 and 30×30 environments for experimenting with formal models and reinforcement learning.

Clone the public repository:

```bash
git clone https://github.com/brein-studio/brein-studio.git
cd brein-studio/TaxiDriver
```

Alternatively, download the repository as a [ZIP archive](https://github.com/brein-studio/brein-studio/archive/refs/heads/main.zip) and extract it. Keep each example directory intact so that its B specification and companion resources remain together.

## 3. Open a B specification

Start BRein Studio and choose **File → Open B / Event-B Machine**. To follow the user guide, open `TaxiDriver/5x5/TaxiDriver_5x5_Stochastic_MultiInit.mch` from the downloaded repository. ProB initializes the model and makes its enabled operations available for animation and learning. The companion VisB visualization displays states graphically, and the SimB configuration describes stochastic outcomes.

## 4. Define rewards and objectives

Configure the reward mode, termination conditions and learning objectives for the chosen model. Consult the user guide for the supported reward and stochastic configuration options.

## 5. Verify and train

Explore the state space when required by the chosen method. Use the verification functions to investigate invariant preservation and reachability. Select a learning or planning algorithm and configure its hyperparameters.

## 6. Analyze and deploy

Evaluate the resulting fixed policy, inspect execution traces, compare algorithms or checkpoints, and export supported environments and policies.

## User guide

[Download the complete user guide (PDF)]({{ '/User-Guide.pdf' | relative_url }}){: .btn .btn-primary }

The manual uses the public TaxiDriver reference benchmark for its step-by-step tutorials, including Q-learning, SARSA, policy evaluation from multiple initial states, policy comparison and C/Python exports. The benchmark is available separately from the application installers.
