# Iniciar Procesos

`sentinel run` inicia un comando como proceso gestionado en segundo plano y lo registra en el archivo de estado.

## Uso básico

```bash
# Mínimo — solo el comando
sentinel run "python server.py"

# Con nombre
sentinel run "python server.py" --name myserver

# Reinicio automático al fallar o terminar
sentinel run "npm start" --name frontend --restart

# Múltiples instancias con nombres derivados
sentinel run "python worker.py" --name worker --instances 3
# Crea: worker-1, worker-2, worker-3

# Asignar a un grupo
sentinel run "python worker.py" --name worker1 --group workers

# Cargar variables de entorno desde archivo
sentinel run "node app.js" --name app --env-file .env

# Ejecutar como usuario específico
sentinel run "python worker.py" --name worker --user deploy
sentinel run "python worker.py" --name worker --user 1001  # por UID

# Timeout de inicio (segundos)
sentinel run "python slow.py" --name slow --startup-timeout 30

# Prioridad de planificación CPU
sentinel run "python task.py" --name task --nice 10
```

::: warning
Cambiar a otro usuario generalmente requiere privilegios de root. Sin root, los procesos se ejecutan como el usuario actual.
:::

## Health checks

```bash
# HTTP health check
sentinel run "python api.py" --name api \
  --restart \
  --health-http http://127.0.0.1:8000/health

# TCP health check
sentinel run "python worker.py" --name worker \
  --restart \
  --health-tcp 127.0.0.1:9000 \
  --health-interval 10 \
  --health-failures 2
```

Ver [Health Checks →](/es/guide/health-checks) para la referencia completa.

## Todos los flags de `run`

| Flag | Descripción |
|------|-------------|
| `--name` | Nombre del proceso (usado en el resto de comandos) |
| `--restart` | Reinicio automático al fallar o terminar |
| `--group` | Añadir a un grupo de procesos existente |
| `--instances N` | Iniciar N instancias con nombres `<name>-1`, `<name>-2`, etc. |
| `--env-file <ruta>` | Cargar variables de entorno desde archivo |
| `--user <nombre\|uid>` | Ejecutar como usuario específico del sistema |
| `--startup-timeout <s>` | Segundos para esperar el inicio del proceso |
| `--nice <n>` | Prioridad de planificación CPU (`-20` a `19`) |
| `--ionice <clase>` | Clase y prioridad de planificación de I/O |
| `--health-http <url>` | Endpoint HTTP para health checks |
| `--health-tcp <host:puerto>` | Dirección TCP para health checks |
| `--health-interval <s>` | Segundos entre verificaciones (por defecto: `30`) |
| `--health-failures <n>` | Fallos consecutivos antes de marcar como no sano (por defecto: `3`) |
