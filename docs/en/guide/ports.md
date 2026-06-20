# Port Management

Sentinel tracks port allocations so you know which ports your processes own.

## Allocate a port

```bash
# Allocate a random available port
sentinel port allocate
# → Allocated port 8234 (default)

# Allocate a specific port
sentinel port allocate --port 8000

# Allocate with a name
sentinel port allocate --name myapp
# → Allocated port 9123 (myapp)
```

## List allocations

```bash
sentinel port list
```

```
+-------+---------+------------------+
|  PORT | NAME    | ALLOCATED        |
+-------+---------+------------------+
|  8000 | myapp   | 2024-01-15 10:30 |
|  8234 | default | 2024-01-15 10:35 |
+-------+---------+------------------+
```

## Free a port

```bash
sentinel port free 8000
```

Port allocations are persisted in `~/.sentinel/state.json` and survive reboots.
