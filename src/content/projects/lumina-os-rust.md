---
title: "Lumina OS Rust"
description: "A monolithic operating system kernel implemented in Rust, exploring bootloaders and memory management."
pubDate: "2025-08-31"
tags: ["Rust", "OS Development", "x86_64", "Assembly"]
githubUrl: "https://github.com/ColderCube/Lumina_OS_RUST"
featured: true
heroImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
---

**Lumina OS Rust** is an exploratory project into the depths of operating system development, utilizing the safety and performance of **Rust** alongside custom assembly.

## Overview

Building an OS from scratch requires interacting directly with hardware without the safety net of a standard library. This project involves:
- **Bootstrapping**: Writing early boot code and interfacing with standard bootloaders.
- **Memory Management**: Implementing a physical frame allocator and setting up virtual memory paging for `x86_64`.
- **Interrupts**: Handling CPU exceptions and hardware interrupts (like keyboard input) via the IDT (Interrupt Descriptor Table).

The goal of Lumina OS is to solidify my understanding of RTOS concepts, system architecture, and bare-metal programming.
