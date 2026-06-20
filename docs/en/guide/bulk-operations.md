# Bulk Operations

Control all managed processes at once.

```bash
# Stop all processes (SIGTERM)
sentinel stopall

# Force kill all (SIGKILL)
sentinel stopall --force

# Start all stopped processes
sentinel startall

# Restart all processes
sentinel restartall
```

For group-level bulk operations, see [Process Groups →](/en/guide/groups).
