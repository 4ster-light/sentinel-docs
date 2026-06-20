# Monitoring & Status

## List all processes

```bash
sentinel list
```

Output includes: ID, name, PID, status, CPU%, memory, uptime, restart flag, user, group, and truncated command.

```
+----+----------+-------+---------+------+-------+--------+---------+---------+-------+-----------+
| ID | NAME     |   PID | STATUS  |  CPU |   MEM | UPTIME | RESTART | USER    | GROUP | COMMAND   |
+----+----------+-------+---------+------+-------+--------+---------+---------+-------+-----------+
|  1 | api      | 12345 | running | 1.2% | 45 MB |  5m 3s |    ✓    |    -    |   -   | python ...|
|  2 | web      | 12346 | running | 0.5% | 120MB |  2m 1s |    ✓    | deploy  | apps  | npm start |
+----+----------+-------+---------+------+-------+--------+---------+---------+-------+-----------+
```

::: tip Lazy restart
Running `sentinel list` (or `sentinel status`) automatically triggers lazy restarts for any crashed processes with `--restart` enabled — no daemon required.
:::

## Detailed status

```bash
# By name
sentinel status myserver

# By ID
sentinel status 1
```

```
myserver (id: 1)
  PID:       12345
  Status:    running
  CPU:       2.1%
  Memory:    45.2MB
  Uptime:    5m 32s
  Restart:   no
  User:      default
  Group:     none
  CWD:       /home/user/project
  Command:   python server.py
  Stdout:    /home/user/.sentinel/logs/myserver.stdout.log
  Stderr:    /home/user/.sentinel/logs/myserver.stderr.log
```

## Stop & Restart

```bash
# Graceful stop (SIGTERM)
sentinel stop myserver
sentinel stop 1           # by ID

# Force kill (SIGKILL)
sentinel stop myserver --force

# Restart (stop + start, preserving config)
sentinel restart myserver
```

## Clean up dead processes

Remove state entries for processes whose PIDs no longer exist, without affecting running ones:

```bash
sentinel clean
```
