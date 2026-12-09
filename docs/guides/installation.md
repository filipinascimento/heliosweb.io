# Create a JavaScript project

Start with an empty folder. You’ll draw four places joined by three trails. Both versions use the same `main.js`. On a static page the browser looks up the imports in an **import map**. In a Vite project, Vite resolves those imports from **node_modules**. [Open the finished page](../assets/first-network/index.html).

## Write the graph and initialize the view

Save this file as **main.js** in your project folder. [Open the JavaScript source](../assets/first-network/main.js).

```javascript
--8<-- "first-network/main.js"
```

`HeliosNetwork` is the default export of [helios-network](https://github.com/filipinascimento/helios-network). `await HeliosNetwork.create()` initializes the WebAssembly graph store. Use the indices returned by `addNodes` when adding edges. Here, the place named Lake is the common endpoint of three trails.

`Helios` is a named export of [helios-web](https://github.com/filipinascimento/helios-web). Its constructor takes the network and a DOM element with a height. `await helios.ready` waits for the view to initialize before you configure its labels and frame the network. In a component-based app, keep the instance and call `helios.destroy()` when you remove the component. By default this also disposes of its network. If your application owns and reuses that network, pass `disposeNetworkOnDestroy: false` when constructing the view.

## Run it with native browser modules { #cdn-or-static-esm }

Save **index.html** next to `main.js`. The import map gives the browser the URLs for the two package names used in your JavaScript. Put it before the module script. The graph element takes up 70% of the viewport height.

```html
--8<-- "first-network/index.html"
```

Serve the folder over HTTP. For example, with Python installed, run this in the folder:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. You should see Gate, Lake, Ridge, and Camp. Drag the background to pan and scroll to zoom. This two-file project uses the hosted Helios modules, which follow the website release. For worker-based layouts, serve worker assets from your application's origin. The Vite setup below bundles them with your app.

## Run it with Vite { #browser-with-vite }

Keep the same **main.js**. In the project folder, initialize npm, install the two Helios packages, and add Vite as a development dependency. These versions reproduce this guide.

```sh
npm init -y
npm pkg set type=module scripts.dev=vite "scripts.build=vite build" "scripts.preview=vite preview"
npm install --save-exact helios-network@0.12.1 helios-web@0.12.0
npm install --save-dev --save-exact vite@6.4.6
```

Use this **index.html**. Vite resolves the bare imports in `main.js`, so the HTML only needs the graph container and a module entry.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My first Helios network</title>
</head>
<body>
  <div id="network" style="height: 70vh"></div>
  <script type="module" src="./main.js"></script>
</body>
</html>
```

Save **vite.config.js** alongside it. Excluding the two packages from development prebundling keeps their module-relative worker URLs pointed at the installed package assets.

```javascript
import { defineConfig } from 'vite';

export default defineConfig({
  optimizeDeps: { exclude: ['helios-network', 'helios-web'] },
});
```

Run `npm run dev` and open the local URL Vite prints. To check what you’ll deploy, stop the development server and run:

```sh
npm run build
npm run preview
```

Open the preview URL and check that Lake connects to the other three places. Deploy the contents of `dist/` to your static host. Commit `package-lock.json` so your next install can reproduce these versions with `npm ci`.

## Choose a browser renderer

For the first network, leave the renderer at its default. Helios asks for WebGPU and uses WebGL2 when the browser has no WebGPU adapter. Serve your deployed app over HTTPS so WebGPU can run in browsers that support it. Localhost works for development.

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

Continue with [initializing a view with your choice of panels, buttons, and renderer](learn/initialize.md), [defining your own network](learn/network-data.md), [mapping categories](learn/mapping-categories.md), or [handling a click](learn/interactions.md).

## API reference

[Helios constructor](../api/helios-web/Helios.md) · [HeliosNetwork](../api/helios-network-js-wasm/HeliosNetwork.md)
