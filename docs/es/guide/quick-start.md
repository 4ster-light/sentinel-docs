# Inicio Rápido

Empieza en menos de un minuto.

## 1. Inicia un proceso

```bash
sentinel run "python api.py" --name api --restart
```

`--restart` indica a Sentinel que reinicie el proceso si falla. Sin el daemon en ejecución, los reinicios ocurren de forma lazy en la próxima llamada a `sentinel list` o `sentinel status`.

## 2. Añade más procesos

```bash
sentinel run "npm start" --name web --restart --group apps
sentinel run "python worker.py" --name worker --restart --group apps
```

## 3. Mira qué está corriendo

```bash
sentinel list
```

```
+----+--------+-------+---------+------+-------+--------+---------+-------+
| ID | NAME   |   PID | STATUS  |  CPU |   MEM | UPTIME | RESTART | GROUP |
+----+--------+-------+---------+------+-------+--------+---------+-------+
|  1 | api    | 12345 | running | 1.2% | 45 MB |  3m 5s |    ✓    |   -   |
|  2 | web    | 12350 | running | 0.5% | 120MB |  2m 1s |    ✓    |  apps |
|  3 | worker | 12355 | running | 0.3% |  30MB |  1m 8s |    ✓    |  apps |
+----+--------+-------+---------+------+-------+--------+---------+-------+
```

## 4. Inicia el daemon (opcional pero recomendado)

Para monitoreo continuo de reinicios sin ejecutar comandos CLI manualmente:

```bash
sentinel daemon start
```

## 5. Sigue los logs

```bash
sentinel logs api --follow
```

## 6. Para todo

```bash
sentinel stopall
```

## Siguientes pasos

- [Iniciar Procesos →](/es/guide/starting-processes) — todas las opciones de `sentinel run`
- [Reinicio Auto y Daemon →](/es/guide/auto-restart) — cómo funcionan los modos de reinicio
- [Grupos de Procesos →](/es/guide/groups) — organiza y controla procesos relacionados
