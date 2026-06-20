# Logs

Sentinel captures stdout and stderr to separate log files in `~/.sentinel/logs/`. Log rotation happens automatically when a file exceeds **10 MB**, keeping up to 3 backup files (`.1`, `.2`, `.3`).

## Viewing logs

```bash
# Last 50 lines (default)
sentinel logs myserver

# Last 100 lines
sentinel logs myserver --lines 100

# Follow in real-time (like tail -f)
sentinel logs myserver --follow

# Only stdout
sentinel logs myserver --stream stdout

# Only stderr
sentinel logs myserver --stream stderr

# Clear log files
sentinel logs myserver --clear
```

## Log file locations

Log paths are shown by `sentinel status <name>`:

```
Stdout:    /home/user/.sentinel/logs/myserver.stdout.log
Stderr:    /home/user/.sentinel/logs/myserver.stderr.log
```

Rotation backup files appear as `myserver.stdout.log.1`, `.2`, `.3`.

## Rotation behavior

| Trigger | Behavior |
|---------|----------|
| File exceeds 10 MB | Rotated automatically |
| Maximum backup files | 3 per stream |
| Rotation naming | `.log` → `.log.1` → `.log.2` → `.log.3` |
| When `.3` exists | It is overwritten on the next rotation |
