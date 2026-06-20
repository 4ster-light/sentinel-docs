# Introducción

Sentinel es un orquestador de procesos CLI ligero y agnóstico al lenguaje, escrito en Python. Gestiona procesos en segundo plano con reinicio automático, monitoreo en tiempo real, grupos de procesos, health checks y estado persistente.

El estado vive en `~/.sentinel/` y sobrevive reinicios. Todos los comandos aceptan el nombre o ID numérico del proceso indistintamente.

## Lo que Sentinel no es

Sentinel **no** reemplaza a `systemd`, `supervisor` ni `pm2` en despliegues de producción a gran escala — es una herramienta orientada al desarrollador que hace que gestionar procesos locales sea tan fácil como ejecutar un comando de shell. Piénsalo como un `&` más inteligente con memoria.

## Requisitos

- Python **3.14+**
- Cualquier SO con señales POSIX (Linux, macOS)

## Siguientes pasos

- **[Instalación →](/es/guide/installation)** — Nix (recomendado) o pip/uv
- **[Inicio Rápido →](/es/guide/quick-start)** — tu primer proceso en 60 segundos
- **[Todos los comandos →](/es/reference/commands)** — referencia completa
