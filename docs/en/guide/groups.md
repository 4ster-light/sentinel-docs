# Process Groups

Groups let you organize related processes and control them as a unit. Groups can also hold shared environment variables that are passed to all member processes.

## Creating a group

```bash
# Basic
sentinel group create workers

# With shared environment variables
sentinel group create production \
  --env "NODE_ENV=production" \
  --env "PORT=3000"
```

## Managing membership

```bash
# Add a process (by process ID)
sentinel group add workers 1

# Remove a process
sentinel group remove workers 1
```

## Listing

```bash
# All groups
sentinel group list

# Processes in a specific group
sentinel group list workers
```

## Group operations

```bash
sentinel group start workers
sentinel group stop workers
sentinel group restart workers
```

## Deleting

```bash
# Delete group — processes are unassigned but keep running
sentinel group delete workers

# Delete and stop all group processes
sentinel group delete workers --with-processes
sentinel group delete workers --stop  # alias
```

## Assigning at start time

You can assign a process to a group when you start it, without having to manually `group add` it afterwards:

```bash
sentinel run "python worker.py" --name worker1 --group workers
```

::: tip
Group environment variables (`--env`) are passed to processes at start time. Changing them on the group after a process is running has no effect until the process is restarted.
:::
