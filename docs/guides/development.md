# Development And Contributing

This guide replaces the old top-level Reference pages. It collects the practical
development workflow for people editing this checkout, rebuilding generated
artifacts, and keeping heliosweb.io in sync with source annotations.

## Repository Shape

Clone the repositories you need into the same parent directory. Each has its own build and test commands.

- [helios-network](https://github.com/filipinascimento/helios-network) contains the graph store, JavaScript and Python bindings, and native C headers.
- [helios-web](https://github.com/filipinascimento/helios-web) contains the renderer, layouts, behaviors, UI, and figure export.
- [heliosweb.io](https://github.com/filipinascimento/heliosweb.io) builds this website and stages the browser packages used by the examples.
- [helios-cli](https://github.com/filipinascimento/helios-cli) provides the terminal command published on npm as `helios-web-cli`.
- [helios-web-builder-skill](https://github.com/filipinascimento/helios-web-builder-skill) contains the starter projects and instructions for coding agents.

## Local Build Order

When native/network code changes:

```bash
cd helios-network
npm install
npm run build:wasm
npm run build
npm test
```

When web renderer, UI, examples, or docs runtime code changes:

```bash
cd helios-web
npm install
npm run build
npm test
```

When heliosweb.io pages or generated API references change:

```bash
cd heliosweb.io
python3 scripts/build_docs.py
```

`scripts/build_docs.py` stages local Helios bundles into
`docs/assets/vendor/helios/`, regenerates API reference Markdown, and runs
MkDocs in strict mode.

## Local Preview And Sharing

For a local-only preview:

```bash
cd heliosweb.io
python3 scripts/build_docs.py
python3 -m http.server 8111 --directory site
```

Open `http://localhost:8111/`. This serves the already-built static site, so it
matches the generated artifacts exactly.

For live editing, use MkDocs directly after dependencies are installed:

```bash
cd heliosweb.io
mkdocs serve --dev-addr 127.0.0.1:8111
```

Use a host-network tunnel or LAN binding only when the machine should be
reachable from another device:

```bash
cd heliosweb.io
python3 -m http.server 8111 --bind 0.0.0.0 --directory site
```

The docs examples load staged bundles from `docs/assets/vendor/helios/`. Normal
release builds stage the npm-installed packages. During local work, run
`npm link` in each local package checkout, then run `npm run link:local` in
`heliosweb.io` and use the normal build. The build logs report whether each
runtime bundle came from an npm-installed package or an npm-linked local package.

## API Documentation Contract

API reference pages are generated from source:

- Helios Web: public exports in `src/index.js` plus JSDoc in implementation
  files.
- Helios Network JS/WASM: public JS exports and JSDoc in
  `src/js/HeliosNetwork.js`.
- Python: `helios_network.__all__` and docstrings.
- Native C: `CX_EXTERN` and `CX_WASM_EXPORT` declarations and Doxygen comments in public headers.

Do not hand-edit generated API Markdown as the source of truth. Fix the source
annotation or the generator, then rebuild heliosweb.io.

`helios-web/src/index.d.ts` is a downstream declaration surface. Run
`npm run types:generate` in the Helios Web checkout after changing the source
annotations. Use `npm run types:check` to check the generated output and type tests.

When adding public API, update the owning source annotation first:

1. Add a summary that explains what the symbol is for.
2. Add parameter and return descriptions for public methods.
3. Add `@remarks` when there is lifecycle, memory, renderer, or persistence
   behavior that is not obvious from the signature.
4. Add a short `@example` when the API is commonly called directly.
5. Rebuild heliosweb.io and confirm the symbol appears in the expected API
   group.

For Helios Network buffer APIs, document memory lifetime explicitly. WASM typed
array views can become invalid after allocation or memory growth, so docs should
explain whether an API returns a view, copies data, allocates, or must be called
inside `withBufferAccess(...)`.

## Website Link Checks

MkDocs strict mode catches missing files in navigation, but not every generated
runtime path. After API generator changes, check representative section links:

```bash
cd heliosweb.io
python3 scripts/build_docs.py
python3 -m http.server 8111 --directory site
```

Then verify paths like:

```text
http://localhost:8111/docs/api/helios-web/section-mappers/
http://localhost:8111/docs/api/helios-web/Mapper/
```

Section cards should link to sibling symbol pages, not nested URLs such as
`section-mappers/Mapper/`.

## Public URLs And Release Builds

This repo owns the public website, app, and docs URLs:

- The live application URL is configured under `extra.helios.public_urls.app`
  in `mkdocs.yml`.
- The docs URL is configured under `extra.helios.public_urls.docs`.
- Package examples use the public names `helios-network` and `helios-web`.
- Runnable docs examples use the staged npm package bundles from
  `docs/assets/vendor/helios`.

When release artifacts change, update these places together:

1. Installation and Getting Started guides.
2. Data-format load/save examples where package imports are shown.
3. `mkdocs.yml` public URLs and sidecode import map if examples should load
   from published bundles.
4. App integration pages that reference CLI, Widget, or Desktop package names.
5. Generated API package version labels by rebuilding from the released package
   metadata.

## Visual Example QA

The docs include rendered examples. After changing examples, renderer behavior,
or staged bundles, run:

```bash
cd heliosweb.io
npx playwright install
npm run test:examples
npm run test:guides
```

The example checks render the showcase graphs in Chromium. The guide checks run the lesson panels, exercise the desktop and mobile navigation, and verify that long console values wrap in Chromium, Firefox, and WebKit.

## Versioning Notes

Docs versions follow package releases. Keep examples written with package-style
imports and tag this repository with the matching release tag, such as
`v0.12.0`.

Record documentation-impacting changes in the package changelog when a public
API, supported file format, import path, persistence envelope, or generated
declaration surface changes. If the change only expands prose or examples, a
changelog entry is usually unnecessary unless it corrects a published mistake.

## API reference

[Helios Web API](../api/helios-web/index.md) · [JavaScript graph API](../api/helios-network-js-wasm/index.md) · [Python graph API](../api/helios-network-python/index.md) · [Native C API](../api/helios-network-native-c/index.md)
