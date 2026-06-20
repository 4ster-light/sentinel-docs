# Configuración

## Directorio de estado

Todos los datos de Sentinel viven en `~/.sentinel/`:

| Ruta | Contenido |
|------|-----------|
| `~/.sentinel/state.json` | Registro de procesos y asignaciones de puertos |
| `~/.sentinel/logs/` | Archivos de log stdout y stderr |
| `~/.sentinel/daemon.pid` | Archivo PID del daemon de reinicio |
| `~/.sentinel/.env` | Variables de entorno globales para todos los procesos |

## Orden de carga de variables de entorno

Sentinel carga archivos de entorno en este orden (los posteriores sobreescriben los anteriores):

1. `~/.sentinel/.env` — global, se aplica a todos los procesos
2. `./.env` — directorio de trabajo actual
3. Cualquier archivo pasado con `--env-file <ruta>`

## Usuario del proceso

```bash
# Por nombre de usuario
sentinel run "python worker.py" --name worker --user deploy

# Por UID
sentinel run "python worker.py" --name worker --user 1001
```

::: warning
Cambiar a otro usuario generalmente requiere privilegios de root. Sin root, los procesos se ejecutan como el usuario actual independientemente del flag `--user`.
:::
