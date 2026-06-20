# All Commands

Full reference for every `sentinel` command.

## Process lifecycle

| Command | Description |
|---------|-------------|
| `sentinel run <cmd>` | Start a background process |
| `sentinel stop <name\|id>` | Stop a process (SIGTERM, or SIGKILL with `--force`) |
| `sentinel restart <name\|id>` | Stop and restart a process |
| `sentinel clean` | Remove dead processes from state |

## Visibility

| Command | Description |
|---------|-------------|
| `sentinel list` | List all processes with status table |
| `sentinel status <name\|id>` | Detailed info for one process |
| `sentinel logs <name\|id>` | View or follow process logs |

## Bulk

| Command | Description |
|---------|-------------|
| `sentinel stopall` | Stop all processes (`--force` for SIGKILL) |
| `sentinel startall` | Start all stopped processes |
| `sentinel restartall` | Restart all processes |

## Daemon

| Command | Description |
|---------|-------------|
| `sentinel daemon start` | Start the restart monitor daemon |
| `sentinel daemon stop` | Stop the daemon |
| `sentinel daemon status` | Check if daemon is running |

## Groups

| Command | Description |
|---------|-------------|
| `sentinel group create <name>` | Create a process group |
| `sentinel group list [name]` | List groups or group members |
| `sentinel group add <group> <id>` | Add a process to a group |
| `sentinel group remove <group> <id>` | Remove a process from a group |
| `sentinel group start <name>` | Start all processes in group |
| `sentinel group stop <name>` | Stop all processes in group |
| `sentinel group restart <name>` | Restart all processes in group |
| `sentinel group delete <name>` | Delete a group (`--with-processes` to also stop) |

## Ports

| Command | Description |
|---------|-------------|
| `sentinel port allocate` | Allocate a random or `--port N` specific port |
| `sentinel port list` | List all port allocations |
| `sentinel port free <port>` | Free a port allocation |

## Startup

| Command | Description |
|---------|-------------|
| `sentinel startup systemd` | Generate a systemd unit file |

## Getting help

```bash
sentinel --help
sentinel run --help
sentinel daemon --help
sentinel group --help
sentinel port --help
```
