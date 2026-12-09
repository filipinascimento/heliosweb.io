# Getting Started

Helios is split into two layers:

- **Helios Network** is the graph data layer. It creates graphs, owns typed
  attributes, runs selectors and queries, and reads/writes graph formats.
- **Helios Web** is the visual layer. It renders a Helios Network graph with
  WebGPU or WebGL2 and adds camera controls, layouts, mappers, labels, legends,
  filtering, persistence, export, and a system of behaviors for managing features such as selection and labels.

Start with [your first network](../guides/index.md) and [create a project using native browser modules or Vite](../guides/installation.md). Most browser applications use both layers. Create or load a `HeliosNetwork`,
then pass it to `new Helios(network, options)`.

## What To Install

Use the 0.12 releases across the renderer, graph core, and CLI.

For a visual browser app:

```bash
npm install helios-network helios-web
```

For data-only JavaScript or Node.js scripts:

```bash
npm install helios-network
```

For Python workflows:

```bash
pip install helios-network
```

The hosted docs and app stage the same npm package bundles under
`https://heliosweb.io/docs/assets/vendor/helios/` for browser-only examples.

## Runtime Requirements

- A modern browser with WebGL2. WebGPU is used when available and falls back to
  WebGL2.
- Node.js 18 or newer for local builds, Vite examples, and docs tooling.
- For npm projects, a bundler such as Vite. A static page can load the hosted modules directly.
- Python and native C users can use Helios Network without the browser renderer.

## Minimal Browser App

[Open the four-place trail network](../assets/first-network/index.html) or [edit it in the first guide](../guides/index.md). The first guide shows both imports, creates the graph, mounts the view in a DOM element, and waits for `helios.ready`.

## Vite Setup

Follow [Run it with Vite](../guides/installation.md#browser-with-vite) for the npm commands, worker configuration, development server, and production build.

## Import Styles

The [native browser modules example](../guides/installation.md#cdn-or-static-esm) uses an HTML import map to resolve the package names to hosted JavaScript modules. The Vite project uses the same `main.js` with npm dependencies.

## Which Path Should I Use?

- Use **Helios Web** when users need to see, inspect, select, filter, lay out,
  label, or export a graph.
- Use **Helios Network** when the task is graph construction, format conversion,
  attributes, selectors, measurements, or Python/native integration.
- Use **Helios CLI** when automation or file conversion should run outside the
  browser.
- Use **Helios Widget** for notebooks.
- Use **Helios Desktop** for local document workflows.

Continue with the [first visual graph](interactive.md), then use the
[Visual Examples](../examples/helios-web/index.md) for rendering/UI workflows or the
[Data/API Examples](../examples/helios-network/index.md) for graph-data workflows.

## API reference

[Helios](../api/helios-web/Helios.md) · [HeliosNetwork](../api/helios-network-js-wasm/HeliosNetwork.md)
