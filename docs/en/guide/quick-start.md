# Quick Start

Get up and running in under a minute.

## 1. Start a process

```bash
sentinel run "python api.py" --name api --restart
```

`--restart` tells Sentinel to bring the process back up if it crashes. Without the daemon running, restarts happen lazily on the next `sentinel list` or `sentinel status` call.

## 2. Add more processes

```bash
sentinel run "npm start" --name web --restart --group apps
sentinel run "python worker.py" --name worker --restart --group apps
```

## 3. See what's running

```bash
sentinel list
```

```
+----+--------+-------+---------+------+-------+--------+---------+-------+
| ID | NAME   |   PID | STATUS  |  CPU |   MEM | UPTIME | RESTART | GROUP |
+----+--------+-------+---------+------+-------+--------+---------+-------+
|  1 | api    | 12345 | running | 1.2% | 45 MB |  3m 5s |    ✓    |   -   |
|  2 | web    | 12350 | running | 0.5% | 120MB |  2m 1s |    ✓    |  apps |
|  3 | worker | 12355 | running | 0.3% |  30MB |  1m 8s |    ✓    |  apps |
+----+--------+-------+---------+------+-------+--------+---------+-------+
```

## 4. Start the daemon (optional but recommended)

For continuous restart monitoring without running any CLI commands manually:

```bash
sentinel daemon start
```

## 5. Watch logs

```bash
sentinel logs api --follow
```

## 6. Stop everything

```bash
sentinel stopall
```

## What's next

- [Starting Processes →](/en/guide/starting-processes) — all `sentinel run` options
- [Auto-Restart & Daemon →](/en/guide/auto-restart) — how restart modes work
- [Process Groups →](/en/guide/groups) — organize and control related processes
