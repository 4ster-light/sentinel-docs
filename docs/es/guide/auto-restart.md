# Reinicio Automático y Daemon

Sentinel tiene dos modos de reinicio. Puedes usar uno, el otro, o ambos juntos.

## Modo 1: Reinicio lazy

Sin configuración previa. Cuando ejecutas `sentinel list` o `sentinel status`, Sentinel verifica los procesos muertos y reinicia los que tienen `--restart`.

```bash
# Iniciar con flag de reinicio
sentinel run "python worker.py" --name worker --restart

# Si el proceso falla, el próximo list lo reinicia
sentinel list
# → Auto-restarted worker (old_pid: 12345, new_pid: 12350)
```

**Ventajas:** sin configuración, funciona de entrada.  
**Desventajas:** los reinicios solo ocurren cuando ejecutas un comando CLI.

## Modo 2: Daemon (monitoreo continuo)

El daemon corre en segundo plano y verifica los procesos caídos cada **5 segundos**, reiniciándolos sin interacción manual.

```bash
# Iniciar
sentinel daemon start
# → Started daemon (pid: 54321)

# Ver estado
sentinel daemon status
# → Daemon is running (pid: 54321)

# Detener
sentinel daemon stop
# → Stopped daemon (pid: 54321)
```

::: warning
Si usas `--restart` sin el daemon en ejecución, Sentinel muestra una advertencia:

```
Warning: Restart flag set but daemon is not running. Restarts will only happen
when you run other sentinel commands.
  Run 'sentinel daemon start' for continuous monitoring.
```
:::

## Recomendación

Usa el reinicio lazy durante el desarrollo — está bien para uso puntual. Inicia el daemon cuando necesites que tus procesos se mantengan activos sin intervención manual, o cuando dejes algo corriendo durante la noche.

El archivo PID del daemon vive en `~/.sentinel/daemon.pid`.
