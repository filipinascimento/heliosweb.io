# Guides

## Visualize a feature matrix

[Explore a UMAP](umap.md) in the browser or [prepare your own embedding in Python](umap-python.md). The [live UMAP tutorial](../examples/helios-web/live-umap.md) shows how to run the layout, label points and compare groups in code.

## Application Setup

- [Installation and bundling](installation.md) covers package installation,
  `package.json`, Vite, ESM imports, CDN-style imports, local checkout bundles,
  and common asset/runtime mistakes.
- [Development and contributing](development.md) covers local builds, heliosweb.io
  generation, generated API pages, versioning notes, and how to keep package
  artifacts synchronized.

## Helios Web Concepts

- [Behaviors](behaviors.md) covers reusable application logic for selection,
  hover, labels, legends, mappers, filters, layout, export, and interface state.
- [Persistence](persistence.md) covers `helios.states`, `helios.storage`,
  sessions, portable network state, and host storage integration.

## Graph Data

- [Data formats](data-formats/index.md) explains BXNet, ZXNet, XNet, GML, graph-tool
  GT/GT.ZST, node-link JSON, and load/save examples across JS/WASM, Helios Web,
  Python, native C, and CLI.

## Documentation And API Surface

- [API documentation pipeline](api-docs-pipeline.md) defines the source-first
  contract for generated reference pages and future declaration generation.
- [Apps and integrations](../apps/index.md) covers Helios CLI, Widget, and
  Desktop host surfaces.
