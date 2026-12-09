# Follow the characters in Les Misérables

Two of the 77 characters are connected when they appear together in the story. Node size shows how many other characters each one meets. Color shows groups with many connections among themselves.

Valjean starts selected. Click another character to keep their label visible, or hover over a small node to identify it. Change `selected-only` to `auto` to see more of the cast as you zoom in.

```javascript sidecode title="Color, size, and label the character network" height=460
//@HEADER character_network_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const response = await fetch('/docs/assets/blog/les-miserables.json', { signal: context.signal });
if (!response.ok) throw new Error('Could not load the character network');
const { nodes, edges } = await response.json();
const network = await HeliosNetwork.create({ directed: false });
const ids = network.addNodes(nodes.length);
network.addEdges(edges);
network
  .nodeAttribute('name', nodes.map(node => node.name))
  .nodeAttribute('degree', nodes.map(node => node.degree))
  .nodeAttribute('group', nodes.map(node => node.group))
  .nodeAttribute('_helios_visuals_position', nodes.map(node => node.position), {
    type: 'float', dimension: 3,
  });

const helios = new Helios(network, { container, ui: false, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.background([0.035, 0.07, 0.12, 1]);
helios.frameNetwork({ animate: false, paddingRatio: 0.1 });

//@BODY character_label_showcase
// Use one visual channel for each attribute.
const mappers = helios.behavior.mappers;
mappers.setChannelConfig('node', 'color', {
  type: 'colormap', attributes: 'group', colormap: 'interpolateSpectral', domain: [-1.5, 8.5],
});
mappers.setChannelConfig('node', 'size', {
  type: 'linear', attributes: 'degree', domain: [1, 36], range: [3, 10],
});
helios.legends(false);
helios.nodeSizeScale(3);

// Find Valjean by name and use the node ID to select him.
const valjean = ids[nodes.findIndex(node => node.name === 'Valjean')];
helios.behavior.selection.setNodeSelected(valjean, true);
helios.labels({ source: 'name', mode: 'selected-only', minScreenRadiusPx: 0 });
```

The saved positions stay fixed as you zoom, and the size and color mappings read directly from graph attributes. See [Color nodes by category](../guides/learn/mapping-categories.md) and [Map label styles](../guides/learn/labels.md) for single-feature lessons.

The co-appearance data comes from Donald Knuth’s *The Stanford GraphBase*, via NetworkX. The demo adds community assignments and layout coordinates. [NetworkX dataset](https://networkx.org/documentation/stable/reference/generated/networkx.generators.social.les_miserables_graph.html)
