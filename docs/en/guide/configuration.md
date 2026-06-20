# Configuration

## State directory

All Sentinel data lives in `~/.sentinel/`:

| Path | Contents |
|------|----------|
| `~/.sentinel/state.json` | Process registry and port allocations |
| `~/.sentinel/logs/` | Process stdout and stderr log files |
| `~/.sentinel/daemon.pid` | PID file for the restart daemon |
| `~/.sentinel/.env` | Global environment variables for all processes |

## Environment variable loading order

Sentinel auto-loads environment files in this order (later files override earlier ones):

1. `~/.sentinel/.env` — global, applies to all processes
2. `./.env` — current working directory
3. Any file passed with `--env-file <path>`

## Process user

```bash
# By username
sentinel run "python worker.py" --name worker --user deploy

# By UID
sentinel run "python worker.py" --name worker --user 1001
```

::: warning
Switching to another user generally requires root privileges. Running without root means processes run as your current user, regardless of the `--user` flag.
:::
