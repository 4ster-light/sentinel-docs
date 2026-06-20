# Grupos de Procesos

Los grupos te permiten organizar procesos relacionados y controlarlos como una unidad. Los grupos también pueden tener variables de entorno compartidas que se pasan a todos los procesos miembros.

## Crear un grupo

```bash
# Básico
sentinel group create workers

# Con variables de entorno compartidas
sentinel group create production \
  --env "NODE_ENV=production" \
  --env "PORT=3000"
```

## Gestionar membresía

```bash
# Añadir un proceso (por ID de proceso)
sentinel group add workers 1

# Quitar un proceso
sentinel group remove workers 1
```

## Listar

```bash
# Todos los grupos
sentinel group list

# Procesos de un grupo específico
sentinel group list workers
```

## Operaciones de grupo

```bash
sentinel group start workers
sentinel group stop workers
sentinel group restart workers
```

## Eliminar

```bash
# Eliminar grupo — los procesos se desasignan pero siguen corriendo
sentinel group delete workers

# Eliminar y detener todos los procesos del grupo
sentinel group delete workers --with-processes
sentinel group delete workers --stop  # alias
```

## Asignar al iniciar

Puedes asignar un proceso a un grupo al iniciarlo, sin necesidad de `group add` después:

```bash
sentinel run "python worker.py" --name worker1 --group workers
```

::: tip
Las variables de entorno del grupo (`--env`) se pasan a los procesos en el momento de inicio. Cambiarlas en el grupo después de que un proceso esté corriendo no tiene efecto hasta que se reinicie el proceso.
:::
