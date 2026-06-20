---
layout: home

hero:
  name: Sentinel
  text: Process orchestration done right.
  tagline: A lightweight, language-agnostic CLI to start, monitor, group, and auto-restart your background processes.
  image:
    src: /logo.svg
    alt: Sentinel
  actions:
    - theme: brand
      text: Get Started
      link: /en/guide/getting-started
    - theme: alt
      text: View on GitHub
      link: https://github.com/4ster-light/sentinel

features:
  - icon: ⚡
    title: Auto-Restart
    details: Lazy restart on CLI commands or continuous daemon monitoring every 5 seconds. Never babysit a process again.
  - icon: 📊
    title: Real-time Monitoring
    details: CPU, memory, uptime, and status in a single rich table. Know exactly what's running at a glance.
  - icon: 🫀
    title: Health Checks
    details: HTTP and TCP health checks with configurable intervals and failure thresholds. Auto-restarts on unhealthy.
  - icon: 📁
    title: Process Groups
    details: Organize related processes, share environment variables, and control entire groups with one command.
  - icon: 📜
    title: Log Rotation
    details: Size-based rotation for stdout and stderr. Follow logs in real-time with --follow. Never lose output.
  - icon: 💾
    title: Persistent State
    details: Process registry survives reboots. State stored in ~/.sentinel/. Port allocations preserved across sessions.
  - icon: 🔌
    title: Port Management
    details: Allocate and track named or random ports. No more "port already in use" surprises.
  - icon: 🚀
    title: Startup Scripts
    details: Generate minimal systemd unit files for any managed process. Production-ready in one command.
---

<div style="text-align:center;padding:2rem 0 0;color:var(--vp-c-text-3);font-size:0.85rem;font-family:'JetBrains Mono',monospace">
  v0.2.1 · MIT License · Python 3.14+ · <a href="https://github.com/4ster-light/sentinel" style="color:var(--vp-c-brand-1)">GitHub ↗</a>
</div>
