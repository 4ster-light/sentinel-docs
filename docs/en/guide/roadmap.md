# Roadmap

**Goal:** A lightweight, language-agnostic process orchestrator with advanced features for developers and DevOps. **Target:** v1.0 by Q4 2026.

## v0.1.x — Core Polish ✅

| Version | Features |
|---------|----------|
| v0.1.1 | Process groups, `.env` file support |
| v0.1.2 | Auto-restart with daemon mode |
| v0.1.3 | Log rotation, HTTP/TCP health checks |
| v0.1.4 | Startup timeouts, nice/ionice priority |
| v0.1.5 | Run as specific user, bug fixes |

## v0.2.x — Scalability & Integration (current)

| Version | Features | Status |
|---------|----------|--------|
| v0.2.1 | Multi-instance cluster mode, systemd startup scripts | ✅ Done |
| v0.2.2 | Remote management via SSH, metrics export (HTTP/file) | 🔲 Planned |
| v0.2.3 | Process dependencies & ordering, improved cluster mode | 🔲 Planned |
| v0.2.4 | `init.d` and Windows services, Prometheus integration | 🔲 Planned |

## v0.3.x — Advanced Features

| Version | Features |
|---------|----------|
| v0.3.1 | Basic web dashboard, CPU/memory-based auto-scaling |
| v0.3.2 | Docker integration, YAML/TOML configuration file |
| v0.3.3 | Real-time web dashboard, custom scaling policies |
| v0.3.4 | cgroups/resource limits, secrets management |

## v1.0 — Stable & Production-Ready

- Full test coverage ≥ 80%
- Complete API/CLI documentation
- Stable, frozen CLI interface
- Production verification

## Contributing

Have ideas? [Open an issue](https://github.com/4ster-light/sentinel/issues) or [start a discussion](https://github.com/4ster-light/sentinel/discussions) on GitHub.
