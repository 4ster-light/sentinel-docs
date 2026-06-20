# Gestión de Puertos

Sentinel rastrea las asignaciones de puertos para que sepas qué puertos usan tus procesos.

## Asignar un puerto

```bash
# Puerto aleatorio disponible
sentinel port allocate
# → Allocated port 8234 (default)

# Puerto específico
sentinel port allocate --port 8000

# Puerto con nombre
sentinel port allocate --name myapp
# → Allocated port 9123 (myapp)
```

## Listar asignaciones

```bash
sentinel port list
```

## Liberar un puerto

```bash
sentinel port free 8000
```

Las asignaciones de puertos se persisten en `~/.sentinel/state.json` y sobreviven reinicios.
