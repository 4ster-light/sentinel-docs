# Roadmap

**Objetivo:** Un orquestador de procesos ligero y agnóstico al lenguaje con funciones avanzadas para desarrolladores y DevOps. **Meta:** v1.0 en Q4 2026.

## v0.1.x — Núcleo pulido ✅

| Versión | Funciones |
|---------|-----------|
| v0.1.1 | Grupos de procesos, soporte de archivos `.env` |
| v0.1.2 | Reinicio automático con modo daemon |
| v0.1.3 | Rotación de logs, health checks HTTP/TCP |
| v0.1.4 | Timeouts de inicio, prioridad nice/ionice |
| v0.1.5 | Ejecutar como usuario específico, corrección de bugs |

## v0.2.x — Escalabilidad e Integración (actual)

| Versión | Funciones | Estado |
|---------|-----------|--------|
| v0.2.1 | Modo cluster multi-instancia, scripts systemd | ✅ Hecho |
| v0.2.2 | Gestión remota via SSH, exportación de métricas | 🔲 Planificado |
| v0.2.3 | Dependencias de procesos, modo cluster mejorado | 🔲 Planificado |
| v0.2.4 | Servicios `init.d` y Windows, integración Prometheus | 🔲 Planificado |

## v0.3.x — Funciones Avanzadas

| Versión | Funciones |
|---------|-----------|
| v0.3.1 | Dashboard web básico, autoescalado por CPU/memoria |
| v0.3.2 | Integración con Docker, archivo de configuración YAML/TOML |
| v0.3.3 | Dashboard web en tiempo real, políticas de escalado personalizadas |
| v0.3.4 | Límites de recursos con cgroups, gestión de secretos |

## v1.0 — Estable y Listo para Producción

- Cobertura de tests ≥ 80%
- Documentación completa de API/CLI
- Interfaz CLI estable y congelada
- Verificación en producción

## Contribuir

¿Tienes ideas? [Abre un issue](https://github.com/4ster-light/sentinel/issues) o [inicia una discusión](https://github.com/4ster-light/sentinel/discussions) en GitHub.
