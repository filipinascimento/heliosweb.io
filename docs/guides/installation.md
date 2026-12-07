# Installation And Bundling

This page collects the practical setup patterns for Helios applications. The
short version is: use ESM, keep the Helios Network and Helios Web packages on
matching versions, and prefer Vite unless your application already has a
bundler.

Use the 0.11 releases for `helios-network` and `helios-web`. The hosted
docs also stage browser bundles under
`https://heliosweb.io/docs/assets/vendor/helios/` for direct ESM examples.

## Browser With Vite

```bash
npm create vite@latest helios-app -- --template vanilla
cd helios-app
npm install helios-network helios-web
npm run dev
```

`package.json` should be ESM:

```json
{
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "helios-network": "^0.11.1",
    "helios-web": "^0.11.1"
  },
  "devDependencies": {
    "vite": "^6.4.6"
  }
}
```

`src/main.js`:

```js
import HeliosNetwork from "helios-network";
import { Helios } from "helios-web";

const network = await HeliosNetwork.create({ directed: false });
network.addNodes(2);
network.addEdges([[0, 1]]);

const helios = new Helios(network, {
  container: document.querySelector("#app"),
});

await helios.ready;
helios.frameNetwork({ animate: false });
```

## Node.js Data Scripts

Use Helios Network directly when there is no renderer:

```js
import HeliosNetwork from "helios-network";

const network = await HeliosNetwork.create({ directed: true });
network.addNodes(10);
await network.saveZXNet({ path: "graph.zxnet" });
```

Node.js scripts still need ESM:

```json
{ "type": "module" }
```

## CDN Or Static ESM

A static page can import prebuilt ESM bundles:

```html
<div id="app"></div>
<script type="module">
  import HeliosNetwork from "https://heliosweb.io/docs/assets/vendor/helios/helios-network.js";
  import { Helios } from "https://heliosweb.io/docs/assets/vendor/helios/helios-web.es.js";

  const network = await HeliosNetwork.create();
  network.addNodes(2);
  network.addEdges([[0, 1]]);
  new Helios(network, { container: document.querySelector("#app") });
</script>
```

For local docs and demos inside this checkout, `scripts/build_docs.py` stages
bundles under `docs/assets/vendor/helios/`. That keeps examples runnable without
depending on a public CDN while package names are finalized.

## Local Checkout Development

In the Helios Network checkout:

```bash
npm install
npm run build:wasm
npm run build
npm test
npm link
```

In the Helios Web checkout:

```bash
npm install
npm run build
npm test
npm link
```

Then rebuild in the heliosweb.io checkout:

```bash
npm run link:local
npm run build
```

For release-style docs, keep the npm package references in `package.json` and
run the normal build. For local website testing, run `npm link` in each local
package checkout, then run `npm run link:local` so `node_modules` resolves to
those local package links before `npm run build`.

## Common Problems

- **Blank canvas**: make sure the container has a width and height.
- **Duplicate network package**: ensure the visual package and app code import
  the same Helios Network version.
- **WASM asset 404**: let the bundler copy package assets, or use the staged
  heliosweb.io vendor bundles.
- **WebGPU unavailable**: Helios falls back to WebGL2. Use WebGPU-specific tests
  only on a browser/profile that exposes WebGPU.

## Keep an existing dashboard on its tested release

A project's lockfile records the exact version its author used. Run `npm ci` to reinstall it. To reproduce a dashboard built against 0.10.9, use `npm install --save-exact helios-web@0.10.9` in that project. The [release archive](https://github.com/filipinascimento/helios-web/releases) lists the other tagged versions.

Try the editable examples for [category colors](../examples/helios-web/category-colors.md), [click events](../examples/helios-web/interaction-labels.md#read-a-node-click), and [camera focus](../examples/helios-web/find-nodes.md).
