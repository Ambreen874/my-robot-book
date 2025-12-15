---
id: chapter2
title: Chapter 2 — ROS 2 Fundamentals
sidebar_position: 3
---

# Chapter 2 — ROS 2 Fundamentals

In this chapter, we introduce the Robot Operating System 2 (ROS 2) — the middleware that powers modern robotic systems.

## What Is ROS 2?

ROS 2 is a flexible robotics framework that connects sensors, controllers, and processing logic via a distributed network of software modules called *nodes*. It handles communication, coordination, and abstraction so you can focus on building intelligent robot behaviors rather than low-level plumbing. :contentReference[oaicite:0]{index=0}

## Core Concepts

- **Nodes:** Independent processes that perform computation and exchange data.  
- **Topics:** Publish/Subscribe messaging for sensor data and control signals.  
- **Services:** Request/response communication patterns.  
- **Actions:** Long-running tasks with status feedback and preemption.  
- **URDF:** Robot Description Format used to define robot structure (joints, links, sensors). :contentReference[oaicite:1]{index=1}  

### Sensors in Physical AI
![Sensors Overview](/img/sensors.svg)

### Actuators in Robotics
![Actuators Overview](/img/actuators.svg)

### The Core Control Loop
![Robot Control Loop](/img/control_loop.svg)

## Tools in ROS 2

- **rclpy:** Python client library for writing ROS 2 nodes.  
- **Launch files:** Used to start multiple nodes with parameters and configurations.  
- **Gazebo integration:** Simulation of real-world physics and sensors. :contentReference[oaicite:2]{index=2}

Understanding ROS 2 is foundational for controlling robots, simulating environments, and integrating AI perception and planning modules.

