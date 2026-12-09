# Build your first network

Helios Web is a JavaScript framework for building interactive network visualizations. You can embed a network in a web page or build your own exploration tool. If you already have a network file and want to explore it without writing code, [launch the Helios app](https://heliosweb.io/app/).

In this guide you’ll build a trail map. Each **node** is a place and each **edge** is a trail joining two places. You’ll use Helios Network to store those connections and Helios Web to draw a map you can pan and zoom.

## Setup

The examples run here in the browser. The **Header** contains the package imports, and the **Body** is where you build and draw the network. Edit the Body and use **Run** to rerun the example.

## Connect four places

Create the network, add four nodes, and use the returned node indices as the endpoints of three edges. All three trails meet at Lake. The `name` attribute gives each node a label. Drag the background to move the view and scroll to zoom.

```javascript sidecode title="Connect four places" height=390
//@HEADER first_network_imports
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

//@BODY learn_first_network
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

## Put the example in your own page

Open the example’s **Header** tab for both imports. Install [Helios Network and Helios Web](installation.md) and add an element with a height, such as `<div id="network" style="height: 400px"></div>`. Define `container` as `document.querySelector('#network')` before creating the view. Sidecode provides `container` and `registerCleanup` in these examples. In your application, call `helios.destroy()` when you remove the view. By default, this also disposes of its network.

Next, [add attributes and import a network](learn/network-data.md).
