---
layout: home

hero:
  name: Sentinel
  text: Orquestación de procesos, bien hecha.
  tagline: Una CLI ligera y agnóstica al lenguaje para iniciar, monitorear, agrupar y reiniciar automáticamente tus procesos en segundo plano.
  image:
    src: /logo.svg
    alt: Sentinel
  actions:
    - theme: brand
      text: Empezar
      link: /es/guide/getting-started
    - theme: alt
      text: Ver en GitHub
      link: https://github.com/4ster-light/sentinel

features:
  - icon: ⚡
    title: Reinicio Automático
    details: Reinicio lazy con comandos CLI o monitoreo continuo cada 5 segundos. Nunca más babysittear un proceso.
  - icon: 📊
    title: Monitoreo en Tiempo Real
    details: CPU, memoria, uptime y estado en una sola tabla rica. Sabe exactamente qué está corriendo de un vistazo.
  - icon: 🫀
    title: Health Checks
    details: Checks HTTP y TCP con intervalos y umbrales configurables. Reinicia automáticamente en caso de fallo.
  - icon: 📁
    title: Grupos de Procesos
    details: Organiza procesos relacionados, comparte variables de entorno y controla grupos enteros con un solo comando.
  - icon: 📜
    title: Rotación de Logs
    details: Rotación basada en tamaño para stdout y stderr. Sigue logs en tiempo real con --follow.
  - icon: 💾
    title: Estado Persistente
    details: El registro de procesos sobrevive reinicios. Estado en ~/.sentinel/. Puertos preservados entre sesiones.
  - icon: 🔌
    title: Gestión de Puertos
    details: Asigna y rastrea puertos con nombre o aleatorios. Sin más sorpresas de "puerto en uso".
  - icon: 🚀
    title: Scripts de Inicio
    details: Genera unit files de systemd para cualquier proceso gestionado. Listo para producción en un comando.
---

<div style="text-align:center;padding:2rem 0 0;color:var(--vp-c-text-3);font-size:0.85rem;font-family:'JetBrains Mono',monospace">
  v0.2.1 · Licencia MIT · Python 3.14+ · <a href="https://github.com/4ster-light/sentinel" style="color:var(--vp-c-brand-1)">GitHub ↗</a>
</div>
