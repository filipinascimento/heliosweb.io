# Character network

In this network, two characters are connected if they appear together in *Les Misérables*. Larger nodes have more neighbors. Colors group characters whose parts of the story overlap. The layout is fixed so you can compare the same neighborhood at different zoom levels. [NetworkX dataset](https://networkx.org/documentation/stable/reference/generated/networkx.generators.social.les_miserables_graph.html)

Valjean starts selected. Hover over a small node to read its name, or zoom in on a cluster with the mouse wheel or a Mac trackpad pinch. Change the label mode below to `selected-only` and run the example to keep just the selected names in view. You can still hover to identify another character.

```javascript sidecode title="Explore the characters in Les Misérables" console=true height=480
//@BODY character_label_showcase
import HeliosNetwork from "helios-network";
import { Helios } from "helios-web";

const response = await fetch('/docs/assets/blog/les-miserables.json');
if (!response.ok) throw new Error('Could not load the character network');
// Each record contains a name, a community, a degree, and a saved position.
const { nodes, edges } = await response.json();
const network = await HeliosNetwork.create({ directed: false });
network.addNodes(nodes.length);
network.addEdges(edges);
network.nodeAttribute('Name', nodes.map(n => n.name));
network.nodeAttribute('degree', nodes.map(n => n.degree));
network.nodeAttribute('group', nodes.map(n => n.group));
network.nodeAttribute('_helios_visuals_position', nodes.map(n => n.position), {
  type: 'float', dimension: 3,
});

// Keep the saved layout so zooming changes the view while characters stay in place.
const helios = new Helios(network, {
  container, ui: false, mode: '2d', layout: { type: 'static' },
  labels: { mode: 'auto', source: 'Name', maxVisible: 12, minScreenRadiusPx: 0 },
});
await helios.ready;
helios.background([0.035, 0.07, 0.12, 1]);
// Color separates communities. Size shows how many other characters each one meets.
helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'colormap', attributes: 'group', colormap: 'interpolateSpectral', domain: [-1.5, 8.5],
});
helios.behavior.mappers.setChannelConfig('node', 'size', {
  type: 'linear', attributes: 'degree', domain: [1, 36], range: [3, 10],
});
helios.legends(false);
helios.nodeSizeScale(1.8);
// Find Valjean by name so the selection works even if the rows are reordered.
helios.behavior.selection.setNodeSelected(nodes.findIndex(n => n.name === 'Valjean'), true);
helios.frameNetwork({ animate: false, paddingRatio: 0.08 });
```

The selected-only mode keeps Valjean’s name on screen. In automatic mode, selected nodes get first choice of the available space, followed by highlighted nodes. Explicit selection colors persist when you change the canvas background.
