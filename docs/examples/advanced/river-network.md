# Trace tributaries at a confluence

Which streams feed the junction you clicked? Start at Fork. Pine Creek and Alder Run flow into it. Click Mill to move one step downstream and see its two incoming branches. Darker blue marks greater flow in this fictional river system.

```javascript sidecode title="Select a junction and its incoming streams" height=460
//@BODY trace_tributaries
import HeliosNetwork from 'helios-network';
import { EVENTS, Helios } from 'helios-web';

// An edge points downstream, from a tributary to the next junction.
const network = await HeliosNetwork.create({ directed: true });
const [pine, alder, fork, birch, mill, mouth] = network.addNodes(6);
network.addEdges([[pine, fork], [alder, fork], [fork, mill], [birch, mill], [mill, mouth]]);
network.nodeAttribute('name', ['Pine Creek', 'Alder Run', 'Fork', 'Birch Brook', 'Mill', 'Mouth']);

// In this example the two branches carry 3 and 2 units of water into Fork.
network.nodeAttribute('flow', [3, 2, 5, 4, 9, 9]);

// A schematic keeps the headwaters at the top and the outlet at the bottom.
// Each [x, y, z] belongs to the corresponding node in creation order.
network.nodeAttribute('_helios_visuals_position', [
  [-70, 65, 0], [0, 65, 0], [-30, 20, 0],
  [65, 20, 0], [10, -25, 0], [10, -75, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
await helios.ready;
// Read color from the flow measurements and labels from the stream names.
helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'colormap', attributes: 'flow', colormap: 'interpolateBlues', domain: [0, 10],
});
// The lower-left corner is empty on this map, leaving the headwater labels clear.
helios.legends({ placements: { nodeColor: 'bottom-left' } });
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
helios.frameNetwork({ animate: false });

// Ask for incoming neighbors to trace one step against the flow.
// Replace the old selection so each click shows just this junction and its inputs.
function traceUpstream(node) {
  const tributaries = network.getNeighbors(node, { direction: 'in', includeEdges: false });
  helios.behavior.selection.selectNodes([node, ...tributaries], { mode: 'replace' });
}

traceUpstream(fork);
helios.on(EVENTS.NODE_CLICK, ({ detail }) => traceUpstream(detail.index));
```

Change `direction` to `'out'` and click Fork again. Mill now lights up because it receives water from Fork. Clicking Mouth in that version selects only Mouth, which has no downstream neighbor in this graph.
