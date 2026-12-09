# Initialize a Helios Web view

A graph in an article may need only pan and zoom. In a tool for exploring data, readers may also need to change colors, adjust the layout, or select nodes. Both can start from the same network. The constructor options control which interface opens, which renderer draws the graph, and where the nodes appear.

## Start with four nodes

Drag the background to pan, or use the **+** and **−** buttons to zoom. This view has Helios’s compact toolbar and no settings panels. The default force layout arranges the nodes. Pass `mode` explicitly when you want a flat view. Each example on this page starts with the same four nodes and five edges so you can compare what each option changes.

```javascript sidecode title="Open a 2D view with navigation buttons" height=390
//@HEADER init_graph
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [c, a], [b, d], [c, d]]);

//@BODY init_toolbar
const helios = new Helios(network, { container, mode: '2d', ui: false });
registerCleanup(() => helios.destroy());
await helios.ready;
```

The **Header** tab shows the imports and graph setup. The **Body** creates the view. In your own page, pass a DOM element with a height, such as `container: document.querySelector('#network')`. Wait for `helios.ready` before calling methods on the view. The editor calls `registerCleanup` handlers when you rerun an example. In your app, call `helios.destroy()` when you remove the view. [Create a JavaScript project](../installation.md).

## Embed the graph without panels or buttons

Try scrolling over the graph or selecting a node. The gestures still work. Use this setup for an article, or when your application already has its own controls.

```javascript sidecode title="Embed a graph without buttons" height=350
//@REF HEADER init_graph
//@BODY init_bare
const helios = new Helios(network, {
  container, mode: '2d',
  ui: false,
  quickControls: false,
});
registerCleanup(() => helios.destroy());
await helios.ready;
```

`ui` controls the settings panels. `quickControls` controls the separate toolbar with the Helios menu, automatic framing, layout, and zoom. To keep readers on the supplied network when they drop a file on the view, also pass `fileDrop: false`.

### Keep just the navigation you need

Here the toolbar keeps the Helios menu and the two zoom buttons. Try changing `layout` to `true` and rerun the example. The pause button now appears alongside zoom.

```javascript sidecode title="Keep the zoom buttons" height=350
//@REF HEADER init_graph
//@BODY init_zoom
const helios = new Helios(network, {
  container, mode: '2d', ui: false,
  quickControls: { autoFit: false, layout: false, zoom: true },
});
registerCleanup(() => helios.destroy());
await helios.ready;
```

## Let readers change the view

Open **Mappers** to change how the graph looks, or **Layout** to adjust how it moves. This setup asks for those two panels and turns off the debug tools. The compact toolbar stays hidden so you can see which controls belong to the panels.

```javascript sidecode title="Open the mapping and layout panels" height=460
//@REF HEADER init_graph
//@BODY init_panels
const helios = new Helios(network, {
  container, mode: '2d', debug: false,
  ui: { panels: ['mappers', 'layout'] },
  quickControls: false,
});
registerCleanup(() => helios.destroy());
await helios.ready;
```

Replace the `ui` line with `ui: true,` and run it again for the standard exploration interface. It adds data, metrics, legends, filters, camera, and selection panels. For a different subset, give `panels` the names your tool needs. The panel choice is independent of whether the tool [saves a session](../advanced/sessions.md).

## Choose the renderer

With `renderer: 'auto'` (the default), Helios requests WebGPU first and uses WebGL2 when no WebGPU adapter is available. To test how your visualization looks in WebGL2, pass **`'webgl'`**. Try the same pan and zoom gestures in this example.

```javascript sidecode title="Render with WebGL2" console=true height=350
//@REF HEADER init_graph
//@BODY init_webgl
const helios = new Helios(network, {
  container, mode: '2d', ui: false,
  renderer: 'webgl',
});
registerCleanup(() => helios.destroy());
await helios.ready;
```

Change that line to `renderer: 'webgpu'` to require WebGPU. Run it on HTTPS or localhost with a WebGPU-capable browser and adapter. If Helios cannot get an adapter, initialization fails and the editor shows the error in **Console**. Use `'auto'` for a page intended to work on either backend.

## Open saved positions in 3D

A renderer can draw either a 2D or 3D view. Here the network supplies an XYZ position for each node. The static layout keeps those coordinates while you drag to rotate the graph. Watch the node nearest you move in front of the triangle. Try changing `mode` to `'2d'` and rerun to see it as a flat drawing.

```javascript sidecode title="Rotate a graph with fixed coordinates" height=390
//@REF HEADER init_graph
//@BODY init_static
network.nodeAttribute('_helios_visuals_position', [
  [-65, -40, 0], [65, -40, 0], [0, 65, 0], [0, 0, 75],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, {
  container, mode: '3d', layout: { type: 'static' },
  ui: false, quickControls: false,
});
registerCleanup(() => helios.destroy());
await helios.ready;
```

Use a static layout for geographic coordinates, fitted embeddings, or positions saved in a network file. For a moving 3D graph, keep `mode: '3d'` and use `layout: { type: 'gpu-force' }`. [Explore layouts](layout.md) or [frame and follow a network](../advanced/camera.md).

## Mount a view in an existing application

By default, destroying a view also disposes of its network. If a parent component owns the graph and needs it again after the view closes, pass `disposeNetworkOnDestroy: false`. The parent then calls `network.dispose()` after the last view or data operation finishes.

```javascript
const helios = new Helios(network, {
  container, mode: '2d', ui: false, quickControls: false,
  disposeNetworkOnDestroy: false,
});
await helios.ready;

// When the graph component unmounts:
helios.destroy();
```

For a persistent workspace, choose a stable session ID and decide whether to save the network or just its view settings. [Set up a browser session](../advanced/sessions.md). For the full constructor and lifecycle API, see the [Helios API reference](../../api/helios-web/Helios.md) and the [constructor source on GitHub](https://github.com/filipinascimento/helios-web/blob/v0.12.1/src/Helios.js#L2917).
