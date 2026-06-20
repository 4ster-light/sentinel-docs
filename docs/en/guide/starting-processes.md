# Starting Processes

`sentinel run` starts a command as a managed background process and registers it in the state file.

## Basic usage

```bash
# Minimal — command only
sentinel run "python server.py"

# Give it a name
sentinel run "python server.py" --name myserver

# Auto-restart on crash or exit
sentinel run "npm start" --name frontend --restart

# Multiple instances with derived names
sentinel run "python worker.py" --name worker --instances 3
# Creates: worker-1, worker-2, worker-3

# Assign to a group
sentinel run "python worker.py" --name worker1 --group workers

# Load env from a file
sentinel run "node app.js" --name app --env-file .env

# Run as a specific user
sentinel run "python worker.py" --name worker --user deploy
sentinel run "python worker.py" --name worker --user 1001  # by UID

# Startup timeout (seconds before declaring the process failed to start)
sentinel run "python slow.py" --name slow --startup-timeout 30

# CPU scheduling priority (nice value)
sentinel run "python task.py" --name task --nice 10
```

::: warning
Switching to another user generally requires root privileges. If you run Sentinel without root, use your current user.
:::

## Health checks

```bash
# HTTP health check
sentinel run "python api.py" --name api \
  --restart \
  --health-http http://127.0.0.1:8000/health

# TCP health check
sentinel run "python worker.py" --name worker \
  --restart \
  --health-tcp 127.0.0.1:9000 \
  --health-interval 10 \
  --health-failures 2
```

See [Health Checks →](/en/guide/health-checks) for the full reference.

## All `run` flags

| Flag | Description |
|------|-------------|
| `--name` | Name for the process (used in all other commands) |
| `--restart` | Auto-restart on crash or exit |
| `--group` | Add to an existing process group |
| `--instances N` | Start N instances with names `<name>-1`, `<name>-2`, etc. |
| `--env-file <path>` | Load environment variables from file |
| `--user <name\|uid>` | Run as a specific system user |
| `--startup-timeout <s>` | Seconds to wait for the process to start |
| `--nice <n>` | CPU scheduling priority (`-20` to `19`) |
| `--ionice <class>` | I/O scheduling class and priority |
| `--health-http <url>` | HTTP endpoint for health checks |
| `--health-tcp <host:port>` | TCP address for health checks |
| `--health-interval <s>` | Seconds between health checks (default: `30`) |
| `--health-failures <n>` | Failures before marking unhealthy (default: `3`) |
