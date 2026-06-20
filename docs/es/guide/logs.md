# Logs

Sentinel captura stdout y stderr en archivos de log separados en `~/.sentinel/logs/`. La rotación ocurre automáticamente cuando un archivo supera **10 MB**, manteniendo hasta 3 archivos de respaldo (`.1`, `.2`, `.3`).

## Ver logs

```bash
# Últimas 50 líneas (por defecto)
sentinel logs myserver

# Últimas 100 líneas
sentinel logs myserver --lines 100

# Seguir en tiempo real (como tail -f)
sentinel logs myserver --follow

# Solo stdout
sentinel logs myserver --stream stdout

# Solo stderr
sentinel logs myserver --stream stderr

# Limpiar archivos de log
sentinel logs myserver --clear
```

## Rotación de logs

| Disparador | Comportamiento |
|------------|----------------|
| Archivo supera 10 MB | Rotación automática |
| Máximo de archivos de respaldo | 3 por stream |
| Nomenclatura | `.log` → `.log.1` → `.log.2` → `.log.3` |
| Cuando existe `.3` | Se sobreescribe en la siguiente rotación |
