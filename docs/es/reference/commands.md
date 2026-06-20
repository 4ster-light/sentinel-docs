# Todos los comandos

Referencia completa de todos los comandos de `sentinel`.

## Ciclo de vida de procesos

| Comando | Descripción |
|---------|-------------|
| `sentinel run <cmd>` | Iniciar un proceso en segundo plano |
| `sentinel stop <nombre\|id>` | Detener un proceso (SIGTERM, o SIGKILL con `--force`) |
| `sentinel restart <nombre\|id>` | Detener y reiniciar un proceso |
| `sentinel clean` | Eliminar procesos muertos del estado |

## Visibilidad

| Comando | Descripción |
|---------|-------------|
| `sentinel list` | Listar todos los procesos con tabla de estado |
| `sentinel status <nombre\|id>` | Información detallada de un proceso |
| `sentinel logs <nombre\|id>` | Ver o seguir los logs del proceso |

## Masivos

| Comando | Descripción |
|---------|-------------|
| `sentinel stopall` | Detener todos los procesos (`--force` para SIGKILL) |
| `sentinel startall` | Iniciar todos los procesos detenidos |
| `sentinel restartall` | Reiniciar todos los procesos |

## Daemon

| Comando | Descripción |
|---------|-------------|
| `sentinel daemon start` | Iniciar el daemon de monitoreo de reinicios |
| `sentinel daemon stop` | Detener el daemon |
| `sentinel daemon status` | Verificar si el daemon está en ejecución |

## Grupos

| Comando | Descripción |
|---------|-------------|
| `sentinel group create <nombre>` | Crear un grupo de procesos |
| `sentinel group list [nombre]` | Listar grupos o miembros de un grupo |
| `sentinel group add <grupo> <id>` | Añadir un proceso a un grupo |
| `sentinel group remove <grupo> <id>` | Quitar un proceso de un grupo |
| `sentinel group start <nombre>` | Iniciar todos los procesos del grupo |
| `sentinel group stop <nombre>` | Detener todos los procesos del grupo |
| `sentinel group restart <nombre>` | Reiniciar todos los procesos del grupo |
| `sentinel group delete <nombre>` | Eliminar un grupo (`--with-processes` para también detener) |

## Puertos

| Comando | Descripción |
|---------|-------------|
| `sentinel port allocate` | Asignar puerto aleatorio o específico (`--port N`) |
| `sentinel port list` | Listar todas las asignaciones de puertos |
| `sentinel port free <puerto>` | Liberar una asignación de puerto |

## Inicio del sistema

| Comando | Descripción |
|---------|-------------|
| `sentinel startup systemd` | Generar un archivo de unidad systemd |

## Ayuda

```bash
sentinel --help
sentinel run --help
sentinel daemon --help
sentinel group --help
sentinel port --help
```
