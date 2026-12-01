---
layout: default
title: Getting started
nav_order: 4
---
# Getting started

BRein Studio organizes its workflow around the **File**, **Model**, **Verify**, **Train**, **Analyze** and **Deploy** menus.

## 1. Install the application

Choose your platform on the [Download page]({{ '/download.html' | relative_url }}). No separate Java or Maven installation is needed for the packaged distributions.

## 2. Open a B specification

Load an executable B machine (`.mch`). ProB initializes the model and makes its enabled operations available for animation and learning. A corresponding VisB visualization can be loaded to display states graphically.

## 3. Define rewards and objectives

Configure the reward mode, termination conditions and learning objectives for the chosen model. Consult the user guide for the supported reward and stochastic configuration options.

## 4. Verify and train

Explore the state space when required by the chosen method. Use the verification functions to investigate invariant preservation and reachability. Select a learning or planning algorithm and configure its hyperparameters.

## 5. Analyze and deploy

Evaluate the resulting fixed policy, inspect execution traces, compare algorithms or checkpoints, and export supported environments and policies.

## User guide

[Download the complete user guide (PDF)]({{ '/User-Guide.pdf' | relative_url }}){: .btn .btn-primary }

The manual discusses example environments; their model files are not included in the public distribution.
