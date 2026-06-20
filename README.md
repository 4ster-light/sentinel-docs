# sentinel-docs

Documentation site for [Sentinel](https://github.com/4ster-light/sentinel) — a lightweight, language-agnostic process orchestrator CLI.

Built with [VitePress](https://vitepress.dev/). Available in **English** and **Spanish**.

## Development

**Requirements:** Node.js 18+

```bash
git clone https://github.com/4ster-light/sentinel-docs
cd sentinel-docs
npm install
npm run docs:dev
```

Open [http://localhost:5173/en/](http://localhost:5173/en/) in your browser.

## Commands

| Command | Description |
|---|---|
| `npm run docs:dev` | Start local dev server with hot reload |
| `npm run docs:build` | Build for production (outputs to `docs/.vitepress/dist/`) |
| `npm run docs:preview` | Preview the production build locally |

## Structure

```
docs/
├── .vitepress/
│   ├── config.mts        # Site config, nav, sidebar, i18n
│   └── theme/
│       ├── index.ts      # Theme entry (extends default)
│       └── custom.css    # Custom styles (JetBrains Mono, terminal palette)
├── public/
│   ├── logo.svg          # Site logo
│   └── favicon.svg       # Favicon
├── index.md              # Root redirect → /en/
├── en/                   # English content
│   ├── index.md          # EN home page
│   ├── guide/            # Getting started, installation, usage guides
│   └── reference/        # CLI commands and flags reference
└── es/                   # Spanish content (mirrors en/)
    ├── index.md          # ES home page
    ├── guide/
    └── reference/
```

## Adding Content

1. Create a `.md` file under `docs/en/` (and a matching one under `docs/es/` for Spanish)
2. Register it in the `sidebar` section of `docs/.vitepress/config.mts` for both locales
3. The dev server picks up changes instantly — no restart needed

## License

MIT — see [LICENSE](./LICENSE)
