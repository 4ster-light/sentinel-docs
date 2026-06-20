# Operaciones Masivas

Controla todos los procesos gestionados a la vez.

```bash
# Detener todos (SIGTERM)
sentinel stopall

# Matar todos forzosamente (SIGKILL)
sentinel stopall --force

# Iniciar todos los procesos detenidos
sentinel startall

# Reiniciar todos los procesos
sentinel restartall
```

Para operaciones masivas a nivel de grupo, ver [Grupos de Procesos →](/es/guide/groups).
