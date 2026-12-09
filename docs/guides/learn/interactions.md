# Respond to clicks and hover

Pan and zoom to explore the view. Use events when your application needs to react to an action, such as showing information about a clicked node. The examples use the trail network from [the first guide](../index.md) with a second route to Camp.

## Setup

The trail map and its labels are defined in **Header**. Use the render panel to act on the graph, then open **Console** to see the events your code handled.

## Click a node and read its name

Click Lake, then Camp. Open the output’s **Console** tab to compare the names. A `NODE_CLICK` event carries the node index in `detail.index`. Use it to read the name from the network.

```javascript sidecode title="Read a place name on click" height=390 console=true
//@HEADER learn_click_setup
import HeliosNetwork from 'helios-network';
import { EVENTS, Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [gate, lake, ridge, falls, camp] = network.addNodes(5);
network.addEdges([[gate, lake], [lake, ridge], [ridge, camp], [lake, falls], [falls, camp]]);
network.nodeAttribute('name', ['Gate', 'Lake', 'Ridge', 'Falls', 'Camp']);
network.nodeAttribute('_helios_visuals_position', [
  [-120, 0, 0], [-55, 0, 0], [0, 45, 0], [0, -45, 0], [85, 0, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.legends({ enabled: false });
helios.frameNetwork({ animate: false });
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });

//@BODY learn_click
helios.on(EVENTS.NODE_CLICK, ({ detail }) => {
  console.log(network.getNodeStringAttribute('name', detail.index));
});
```

## Inspect a node as the pointer enters it

`NODE_HOVER_IN` fires as the pointer moves onto a node. Move from Lake to Ridge, then open the **Console** tab to see the transitions. Use this event for transient details, such as a tooltip. Pair it with `NODE_HOVER_OUT` to clear those details when the pointer leaves.

```javascript sidecode title="Read a place name on hover" height=390 console=true
//@REF HEADER learn_click_setup
//@BODY learn_hover
helios.on(EVENTS.NODE_HOVER_IN, ({ detail }) => {
  console.log('Entering', network.getNodeStringAttribute('name', detail.index));
});
helios.on(EVENTS.NODE_HOVER_OUT, () => console.log('Leaving node'));
```

## Listen for an edge click

Use edge picking when a reader needs details about the relationship itself. This example enables edge interaction and reports the edge index. Try clicking between Lake and Ridge. Enable edge selection when the relationship should stay marked after a click.

```javascript sidecode title="Read clicks on trail links" height=390 console=true
//@REF HEADER learn_click_setup
//@BODY learn_edge_click
helios.behavior.hover.update({ edgeHover: true });
helios.behavior.selection.update({ edgeClick: true });
helios.on(EVENTS.EDGE_CLICK, ({ detail }) => {
  console.log('Trail edge:', detail.index);
});
```

Use `GRAPH_CLICK` to handle clicks across nodes, edges and the background in one handler. Its `detail.kind` is `'node'`, `'edge'` or `null`. Store the handler's unsubscribe function if you need to remove it while the view remains mounted. See [EVENTS](../../api/helios-web/EVENTS.md) for the event names.

For touch settings, see [Touch controls and behaviors](../../examples/helios-web/mobile-custom.md). Next, [select and frame nodes](selection.md).
