# Flags de `sentinel run`

Referencia completa de flags para el comando `sentinel run`.

```bash
sentinel run <comando> [flags]
```

## Flags

| Flag | Tipo | Por defecto | Descripción |
|------|------|-------------|-------------|
| `--name` | string | — | Nombre a asignar. Usado para referenciar el proceso en todos los demás comandos. |
| `--restart` | bool | `false` | Reinicio automático al fallar o terminar normalmente. |
| `--group` | string | — | Asignar a un grupo de procesos existente. |
| `--instances` | int | `1` | Ejecutar N instancias. Los nombres pasan a ser `<nombre>-1`, `<nombre>-2`, etc. |
| `--env-file` | ruta | — | Cargar variables de entorno desde un archivo `.env`. |
| `--user` | string | — | Ejecutar como usuario específico del sistema (nombre o UID). Requiere root. |
| `--startup-timeout` | int | — | Segundos para esperar el inicio del proceso antes de marcarlo como fallido. |
| `--nice` | int | — | Prioridad de planificación CPU. Rango: `-20` (máxima) a `19` (mínima). |
| `--ionice` | string | — | Clase de planificación de I/O (`idle`, `best-effort`, `realtime`) y prioridad. |
| `--health-http` | URL | — | Endpoint HTTP para sondear. Cualquier 2xx = sano. |
| `--health-tcp` | host:puerto | — | Dirección TCP a conectar para verificar salud. |
| `--health-interval` | int | `30` | Segundos entre intentos de health check. |
| `--health-failures` | int | `3` | Fallos consecutivos antes de marcar el proceso como no sano. |

## Ejemplos

```bash
# Servidor API con reinicio y health check HTTP
sentinel run "uvicorn main:app --host 0.0.0.0 --port 8000" \
  --name api \
  --restart \
  --health-http http://127.0.0.1:8000/health \
  --health-interval 15 \
  --health-failures 2

# 4 instancias de worker en el grupo workers
sentinel run "python worker.py" \
  --name worker \
  --instances 4 \
  --restart \
  --group workers \
  --env-file .env.production

# Job de baja prioridad como usuario específico
sentinel run "python batch.py" \
  --name batch \
  --user processuser \
  --nice 15 \
  --restart
```
