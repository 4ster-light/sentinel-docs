# Monitoreo y Estado

## Listar todos los procesos

```bash
sentinel list
```

La salida incluye: ID, nombre, PID, estado, CPU%, memoria, uptime, flag de reinicio, usuario, grupo y comando truncado.

::: tip Reinicio lazy
Ejecutar `sentinel list` (o `sentinel status`) activa automáticamente reinicios lazy para los procesos caídos con `--restart` habilitado — sin necesidad de daemon.
:::

## Estado detallado

```bash
# Por nombre
sentinel status myserver

# Por ID
sentinel status 1
```

## Detener y reiniciar

```bash
# Parada limpia (SIGTERM)
sentinel stop myserver
sentinel stop 1           # por ID

# Matar forzosamente (SIGKILL)
sentinel stop myserver --force

# Reiniciar (para + inicia, preserva la configuración)
sentinel restart myserver
```

## Limpiar procesos muertos

Elimina entradas del estado para procesos cuyos PIDs ya no existen, sin afectar los que están en ejecución:

```bash
sentinel clean
```
