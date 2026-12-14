# nomnoml (Takosumi Edge Static Edition)

A fast, self-contained browser UML and architecture diagram editor powered by [skanaar/nomnoml](https://github.com/skanaar/nomnoml). Write concise plain-text diagram definitions and see live canvas/SVG diagrams update as you type, with SVG, PNG, and multi-file ZIP export.

## Features

- Live split-pane CodeMirror editor with syntax highlighting and instant UML rendering
- Pan and zoom canvas with customizable directives (`#direction`, `#spacing`, `#fill`, custom styles)
- Built-in interactive syntax reference sidebar and multi-file browser storage
- One-click export to SVG, PNG, source file, and ZIP archive
- 100% offline static bundle with zero external CDN or analytics dependencies

## Deployment

This repository packages a zero-script static-only `StaticAssetBundle/1.0.0` OpenTofu module at `deploy/takoform-edge-v1/` for Takosumi / Takoserver Edge.

```bash
npm install
npm run lib
npm run webapp
node scripts/build-static.mjs
```

## Upstream Attribution & License

- **Upstream project**: [skanaar/nomnoml](https://github.com/skanaar/nomnoml) (`v1.7.0`)
- **Upstream copyright**: Copyright (c) 2020 Daniel Kallin
- **Verified SPDX license**: `MIT` (see [LICENSE](LICENSE))
- **Bundled runtime libraries**: `graphre` (`MIT`), `react` & `react-dom` (`MIT`), `jszip` (`MIT`), `codemirror` (`MIT`).
- **Offline modifications**: Replaced external CDN script references with locally bundled `react`, `react-dom`, and `jszip` production bundles and removed third-party analytics beacon (`additionals.js`).
