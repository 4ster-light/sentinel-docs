# Auto-Restart & Daemon

Sentinel has two restart modes. You can use either, or both together.

## Mode 1: Lazy restart

No setup required. When you run `sentinel list` or `sentinel status`, Sentinel checks for dead processes and restarts any flagged with `--restart`.

```bash
# Start with restart flag
sentinel run "python worker.py" --name worker --restart

# If the process crashes, the next list call restarts it
sentinel list
# → Auto-restarted worker (old_pid: 12345, new_pid: 12350)
```

**Pros:** zero setup, works out of the box.  
**Cons:** restarts only happen when you run a CLI command.

## Mode 2: Daemon (continuous monitoring)

The daemon runs in the background and checks for crashed processes every **5 seconds**, restarting them without any manual interaction.

```bash
# Start
sentinel daemon start
# → Started daemon (pid: 54321)

# Check status
sentinel daemon status
# → Daemon is running (pid: 54321)

# Stop
sentinel daemon stop
# → Stopped daemon (pid: 54321)
```

::: warning
If you use `--restart` without the daemon running, Sentinel prints a warning:

```
Warning: Restart flag set but daemon is not running. Restarts will only happen
when you run other sentinel commands.
  Run 'sentinel daemon start' for continuous monitoring.
```
:::

## Recommendation

Use lazy restart during development — it's fine for ad-hoc use. Start the daemon when you need your processes to stay up between CLI interactions, or when you leave something running overnight.

The daemon PID file lives at `~/.sentinel/daemon.pid`.
