# Health Checks

Sentinel puede verificar periódicamente que un proceso esté sano sondeando un endpoint HTTP o una dirección TCP. Cuando se supera el umbral de fallos configurado, el proceso se marca como no sano y se reinicia (requiere `--restart`).

## HTTP health check

```bash
sentinel run "python api.py" --name api \
  --restart \
  --health-http http://127.0.0.1:8000/health
```

Sentinel envía una solicitud `GET` a la URL. Cualquier respuesta 2xx es sana.

## TCP health check

```bash
sentinel run "python worker.py" --name worker \
  --restart \
  --health-tcp 127.0.0.1:9000 \
  --health-interval 10 \
  --health-failures 2
```

## Opciones

| Flag | Por defecto | Descripción |
|------|-------------|-------------|
| `--health-interval` | `30` | Segundos entre verificaciones |
| `--health-failures` | `3` | Fallos consecutivos antes de marcar como no sano |

::: tip
Los health checks requieren `--restart` para ser efectivos — sin él, Sentinel marcará el proceso como no sano pero no lo reiniciará automáticamente.
:::
