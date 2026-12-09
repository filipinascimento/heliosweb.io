# Select and frame nodes

A selection marks nodes or edges so you can follow them as you explore. In this trail network, selecting a junction makes it easier to see the trails that meet there. Click a different junction to move the selection, or click empty space to clear it.

## Setup

The trail map lives in **Header**. Try clicking several labeled nodes. A normal click replaces the selection. Shift-click toggles a node without clearing the others.

## Select a known node

The variable `lake` holds the node index returned by `addNodes`. Pass that index to the selection behavior to start with Lake marked. Replace it with `camp` and run again.

```javascript sidecode title="Mark Lake in the trail network" height=390
//@HEADER learn_selection_node_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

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

//@BODY learn_selection_node
helios.behavior.selection.setNodeSelected(lake, true);
```

## Find matching nodes and bring them into view

Query the network to get the indices whose name matches. Replace the selection with those matches, then move the camera to frame them. Try `Camp` or an unknown name. An empty result clears the selection and leaves the camera where it is.

```javascript sidecode title="Find and frame a place by name" height=390
//@REF HEADER learn_selection_node_setup
//@BODY learn_selection_search
const matches = network.selectNodes('name == "Ridge"');
helios.behavior.selection.selectNodes(matches, { mode: 'replace' });
if (matches.length) helios.cameraTargetNodes(matches, { animate: true });
```

## Add and remove matches from a selection

Use `replace` for a new search, `add` to accumulate results and `remove` to subtract a group already selected. Change `add` to `remove` below to see how a query can refine an existing selection. The two branches of the trail network remain visible while you compare them.

```javascript sidecode title="Extend a selection to a second trail" height=390
//@REF HEADER learn_selection_node_setup
//@BODY learn_selection_modes
const selection = helios.behavior.selection;
selection.selectNodes([lake, ridge], { mode: 'replace' });
selection.selectNodes([ridge, falls], { mode: 'add' });
```

## Follow direction and select edges

On directed networks, configure `selectedEdgeDirection` as `'incoming'`, `'outgoing'` or `'both'` to control which connected edges the selection emphasizes. Use outgoing edges when tracing a dependency downstream. Use incoming edges when asking what feeds into the chosen node. Try both in the [tributaries example](../../examples/advanced/river-network.md).

To let readers select individual edges by clicking, set `helios.behavior.selection.update({ edgeClick: true })`. To select edges from code, use `selectEdges(edgeIds, { mode: 'replace' })`. Use `clearSelection()` to clear the current node and edge selections. See [SelectionBehavior](../../api/helios-web/SelectionBehavior.md) for the programmatic controls.

Use [filters](filters.md) when you want to hide graph elements outside your current question.
