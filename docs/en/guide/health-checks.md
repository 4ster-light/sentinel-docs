# Health Checks

Sentinel can periodically verify a process is healthy by polling an HTTP endpoint or TCP address. When the configured failure threshold is exceeded, the process is marked unhealthy and restarted (requires `--restart`).

## HTTP health check

```bash
sentinel run "python api.py" --name api \
  --restart \
  --health-http http://127.0.0.1:8000/health
```

Sentinel sends a `GET` request to the URL. Any 2xx response is healthy.

## TCP health check

```bash
sentinel run "python worker.py" --name worker \
  --restart \
  --health-tcp 127.0.0.1:9000 \
  --health-interval 10 \
  --health-failures 2
```

Sentinel attempts a TCP connection to the address. A successful connection is healthy.

## Options

| Flag | Default | Description |
|------|---------|-------------|
| `--health-interval` | `30` | Seconds between checks |
| `--health-failures` | `3` | Consecutive failures before marking unhealthy |

::: tip
Health checks require `--restart` to be effective — without it, Sentinel will mark the process unhealthy but won't automatically restart it.
:::
