# Getting Started

Sentinel is a lightweight, language-agnostic process orchestrator CLI written in Python. It manages background processes with automatic restart, real-time monitoring, process groups, health checks, and persistent state.

State lives in `~/.sentinel/` and survives reboots. Every command accepts a process name or numeric ID interchangeably.

## What Sentinel is not

Sentinel is **not** a replacement for `systemd`, `supervisor`, or `pm2` in large production deployments — it's a developer-first tool that makes managing local processes as easy as running a shell command. Think of it as a smarter `&` with memory.

## Requirements

- Python **3.14+**
- Any OS with POSIX signals (Linux, macOS)

## Next steps

- **[Installation →](/en/guide/installation)** — Nix (recommended) or pip/uv
- **[Quick Start →](/en/guide/quick-start)** — running your first process in 60 seconds
- **[All Commands →](/en/reference/commands)** — the full command reference
