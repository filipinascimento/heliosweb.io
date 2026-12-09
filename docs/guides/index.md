# Build your first network

Helios Web is a JavaScript framework for building interactive network visualizations. You can embed a network in a web page or build your own exploration tool. If you already have a network file and want to explore it without writing code, [launch the Helios app](https://heliosweb.io/app/).

In this guide you’ll build a trail map. Each **node** is a place and each **edge** is a trail joining two places. You’ll store those connections with [helios-network](https://github.com/filipinascimento/helios-network) and draw a map you can pan and zoom with [helios-web](https://github.com/filipinascimento/helios-web).

## Import Helios and choose where to run it

The first two lines in the editor below import the graph store and the renderer. `HeliosNetwork` is a default import. `Helios` is a named import, so it uses braces.

The example runs here as written. For your own page, follow [Create a JavaScript project](installation.md). Choose [native browser modules](installation.md#cdn-or-static-esm) for a two-file page or [Vite](installation.md#browser-with-vite) to install the packages and build a deployable app.

## Connect four places

Create the network, add four nodes, and use the returned node indices as the endpoints of three edges. All three trails meet at Lake. The `name` attribute gives each node a label. Drag the background to move the view and scroll to zoom.

```javascript sidecode title="Connect four places" height=390
//@BODY learn_first_network
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [gate, lake, ridge, camp] = network.addNodes(4);
network.addEdges([[gate, lake], [lake, ridge], [lake, camp]]);
network.nodeAttribute('name', ['Gate', 'Lake', 'Ridge', 'Camp']);

const helios = new Helios(network, { container, mode: '2d' });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.legends({ enabled: false });
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
```

`await HeliosNetwork.create()` gives you the graph to populate. `new Helios(network, { container })` mounts its view. Wait for `helios.ready` before configuring labels. The editor provides `container` and calls your registered cleanup when you rerun it. In a standalone page you supply the element with `document.querySelector`.

## Change a connection

Replace `[lake, camp]` with `[ridge, camp]` and run the example. Camp is now one trail away from Ridge and two trails away from Lake. The layout can move the nodes when you change a connection. Follow the edges to check which places are linked.

### Read the topology

This diagram shows which trails exist in the starting network. The preview may arrange the places differently on screen.

```text
Gate —— Lake —— Ridge
         │
        Camp
```

`addNodes` returns the indices you pass to `addEdges`. Keep a reference to each index whenever you need to attach another relationship to the same place. Two nodes can sit close together in a layout even when there is no trail between them.

Continue with [creating a JavaScript project](installation.md), [choosing how to initialize the view](learn/initialize.md), or [adding attributes and importing a network](learn/network-data.md).

## API reference

[HeliosNetwork](../api/helios-network-js-wasm/HeliosNetwork.md) · [Helios](../api/helios-web/Helios.md)
