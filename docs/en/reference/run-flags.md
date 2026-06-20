# `sentinel run` Flags

Full flag reference for the `sentinel run` command.

```bash
sentinel run <command> [flags]
```

## Flags

| Flag | Type | Default | Description |
|------|------|---------|-------------|
| `--name` | string | — | Name to assign. Used to reference the process in all other commands. |
| `--restart` | bool | `false` | Auto-restart on crash or normal exit. |
| `--group` | string | — | Assign to an existing process group. |
| `--instances` | int | `1` | Run N instances. Names become `<name>-1`, `<name>-2`, etc. |
| `--env-file` | path | — | Load environment from a `.env` file. |
| `--user` | string | — | Run as a specific system user (name or UID). Requires root. |
| `--startup-timeout` | int | — | Seconds to wait for the process to start before marking it failed. |
| `--nice` | int | — | CPU scheduling priority. Range: `-20` (highest) to `19` (lowest). |
| `--ionice` | string | — | I/O scheduling class (`idle`, `best-effort`, `realtime`) and priority. |
| `--health-http` | URL | — | HTTP endpoint to poll for health. Any 2xx = healthy. |
| `--health-tcp` | host:port | — | TCP address to connect to for health. |
| `--health-interval` | int | `30` | Seconds between health check attempts. |
| `--health-failures` | int | `3` | Consecutive failures before the process is marked unhealthy. |

## Examples

```bash
# Start an API server with auto-restart and HTTP health check
sentinel run "uvicorn main:app --host 0.0.0.0 --port 8000" \
  --name api \
  --restart \
  --health-http http://127.0.0.1:8000/health \
  --health-interval 15 \
  --health-failures 2

# Start 4 worker instances in the workers group
sentinel run "python worker.py" \
  --name worker \
  --instances 4 \
  --restart \
  --group workers \
  --env-file .env.production

# Run a low-priority background job as a specific user
sentinel run "python batch.py" \
  --name batch \
  --user processuser \
  --nice 15 \
  --restart
```
