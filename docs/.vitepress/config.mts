import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Sentinel',
  description: 'A lightweight process orchestrator CLI',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#3fb950' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Sentinel — Process Orchestrator CLI' }],
    ['meta', { property: 'og:description', content: 'A lightweight, language-agnostic process orchestrator CLI.' }],
  ],

  locales: {
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Guide', link: '/en/guide/getting-started' },
          { text: 'Reference', link: '/en/reference/commands' },
          {
            text: 'v0.2.1',
            items: [
              { text: 'Changelog', link: 'https://github.com/4ster-light/sentinel/releases' },
              { text: 'Roadmap', link: '/en/guide/roadmap' },
            ]
          }
        ],
        sidebar: {
          '/en/': [
            {
              text: 'Guide',
              items: [
                { text: 'Getting Started', link: '/en/guide/getting-started' },
                { text: 'Installation', link: '/en/guide/installation' },
                { text: 'Quick Start', link: '/en/guide/quick-start' },
                { text: 'Roadmap', link: '/en/guide/roadmap' },
              ]
            },
            {
              text: 'Process Management',
              items: [
                { text: 'Starting Processes', link: '/en/guide/starting-processes' },
                { text: 'Monitoring & Status', link: '/en/guide/monitoring' },
                { text: 'Logs', link: '/en/guide/logs' },
                { text: 'Auto-Restart & Daemon', link: '/en/guide/auto-restart' },
                { text: 'Bulk Operations', link: '/en/guide/bulk-operations' },
              ]
            },
            {
              text: 'Advanced',
              items: [
                { text: 'Process Groups', link: '/en/guide/groups' },
                { text: 'Port Management', link: '/en/guide/ports' },
                { text: 'Health Checks', link: '/en/guide/health-checks' },
                { text: 'Startup Scripts', link: '/en/guide/startup-scripts' },
                { text: 'Configuration', link: '/en/guide/configuration' },
              ]
            },
            {
              text: 'Reference',
              items: [
                { text: 'All Commands', link: '/en/reference/commands' },
                { text: 'run flags', link: '/en/reference/run-flags' },
              ]
            },
            {
              text: 'Contributing',
              items: [
                { text: 'Contributing Guide', link: '/en/contributing' },
              ]
            }
          ]
        }
      }
    },
    es: {
      label: 'Español',
      lang: 'es',
      link: '/es/',
      themeConfig: {
        nav: [
          { text: 'Inicio', link: '/es/' },
          { text: 'Guía', link: '/es/guide/getting-started' },
          { text: 'Referencia', link: '/es/reference/commands' },
          {
            text: 'v0.2.1',
            items: [
              { text: 'Changelog', link: 'https://github.com/4ster-light/sentinel/releases' },
              { text: 'Roadmap', link: '/es/guide/roadmap' },
            ]
          }
        ],
        sidebar: {
          '/es/': [
            {
              text: 'Guía',
              items: [
                { text: 'Introducción', link: '/es/guide/getting-started' },
                { text: 'Instalación', link: '/es/guide/installation' },
                { text: 'Inicio Rápido', link: '/es/guide/quick-start' },
                { text: 'Roadmap', link: '/es/guide/roadmap' },
              ]
            },
            {
              text: 'Gestión de Procesos',
              items: [
                { text: 'Iniciar Procesos', link: '/es/guide/starting-processes' },
                { text: 'Monitoreo y Estado', link: '/es/guide/monitoring' },
                { text: 'Logs', link: '/es/guide/logs' },
                { text: 'Reinicio Auto y Daemon', link: '/es/guide/auto-restart' },
                { text: 'Operaciones Masivas', link: '/es/guide/bulk-operations' },
              ]
            },
            {
              text: 'Avanzado',
              items: [
                { text: 'Grupos de Procesos', link: '/es/guide/groups' },
                { text: 'Gestión de Puertos', link: '/es/guide/ports' },
                { text: 'Health Checks', link: '/es/guide/health-checks' },
                { text: 'Scripts de Inicio', link: '/es/guide/startup-scripts' },
                { text: 'Configuración', link: '/es/guide/configuration' },
              ]
            },
            {
              text: 'Referencia',
              items: [
                { text: 'Todos los comandos', link: '/es/reference/commands' },
                { text: 'Flags de run', link: '/es/reference/run-flags' },
              ]
            },
            {
              text: 'Contribuir',
              items: [
                { text: 'Guía de contribución', link: '/es/contributing' },
              ]
            }
          ]
        }
      }
    }
  },

  themeConfig: {
    logo: { src: '/logo.svg', width: 24, height: 24, link: '/en/' },
    siteTitle: false,

    socialLinks: [
      { icon: 'github', link: 'https://github.com/4ster-light/sentinel' }
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Built by <a href="https://github.com/4ster-light">4ster-light</a>'
    },

    search: {
      provider: 'local'
    },

    editLink: {
      pattern: 'https://github.com/4ster-light/sentinel/edit/main/website/docs/:path',
      text: 'Edit this page on GitHub'
    }
  }
})
