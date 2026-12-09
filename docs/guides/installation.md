# Installation And Bundling

Install Helios Web 0.12.0 and Helios Network 0.12.1 for a browser app. You can also import the hosted ESM bundles directly from a static page.

If you want to see the result before setting up a project, [run the first network in your browser](index.md). The Vite app below draws two nodes joined by an edge.

## Create a browser app with Vite { #browser-with-vite }

```bash
npm create vite@6 helios-app -- --template vanilla
cd helios-app
npm install helios-network helios-web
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
    "helios-network": "^0.12.1",
    "helios-web": "^0.12.0"
  },
  "devDependencies": {
    "vite": "^6.4.6"
  }
}
```

In `vite.config.js`, keep the two packages out of Vite's development prebundler so their module workers resolve beside the installed bundles.

```js
import { defineConfig } from 'vite';

export default defineConfig({
  optimizeDeps: { exclude: ['helios-network', 'helios-web'] },
});
```

Replace the generated `index.html` with a container and module entry:

```html
<div id="app" style="width: 100vw; height: 100vh"></div>
<script type="module" src="/src/main.js"></script>
```

Replace `src/main.js`:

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

Start the app with `npm run dev`.

## Choose a browser renderer

Helios prefers WebGPU and uses WebGL2 when the browser has no WebGPU adapter. A browser can also report an adapter and then fail to create a device. If the app shows a device error at startup, [open it with WebGL2](https://heliosweb.io/app/?renderer=webgl). This keeps the same graph controls and editable SVG export.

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
<div id="app" style="width: 100vw; height: 100vh"></div>
<script type="module">
  import HeliosNetwork from "https://heliosweb.io/docs/assets/vendor/helios/helios-network.js";
  import { Helios } from "https://heliosweb.io/docs/assets/vendor/helios/helios-web.es.js";

  const network = await HeliosNetwork.create();
  network.addNodes(2);
  network.addEdges([[0, 1]]);
  new Helios(network, { container: document.querySelector("#app") });
</script>
```

Serve the static page over HTTP so the browser can load the modules and workers. The hosted bundle URLs above track the Helios website. Use the npm packages and a lockfile to keep an application on a specific release.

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

Continue with [defining your own network](learn/network-data.md), [mapping categories](learn/mapping-categories.md), or [handling a click](learn/interactions.md).
