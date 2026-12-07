# Interaction and labels

In this network, two characters are connected if they appear together in *Les Misérables*. Larger nodes have more neighbors. Colors group characters whose parts of the story overlap. The layout is fixed so you can compare the same neighborhood at different zoom levels. [NetworkX dataset](https://networkx.org/documentation/stable/reference/generated/networkx.generators.social.les_miserables_graph.html)

Valjean starts selected. Hover over a small node to read its name, or zoom in on a cluster with the mouse wheel or a Mac trackpad pinch. Switch on **Selected labels only** to keep just the selected names in view. You can still hover to identify another character.

```javascript sidecode title="Explore the characters in Les Misérables" console=true height=480
//@BODY helios_web_selection_labels
import HeliosNetwork from "helios-network";
import { Helios } from "helios-web";

const response = await fetch('/docs/assets/blog/les-miserables.json');
if (!response.ok) throw new Error('Could not load the character network');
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

const helios = new Helios(network, {
  container, ui: false, mode: '2d', layout: { type: 'static' },
  labels: { mode: 'auto', source: 'Name', maxVisible: 12, minScreenRadiusPx: 0 },
});
await helios.ready;
helios.background([0.035, 0.07, 0.12, 1]);
helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'colormap', attributes: 'group', colormap: 'interpolateSpectral', domain: [-1.5, 8.5],
});
helios.behavior.mappers.setChannelConfig('node', 'size', {
  type: 'linear', attributes: 'degree', domain: [1, 36], range: [3, 10],
});
helios.legends(false);
helios.nodeSizeScale(1.8);
helios.behavior.selection.setNodeSelected(nodes.findIndex(n => n.name === 'Valjean'), true);
helios.frameNetwork({ animate: false, paddingRatio: 0.08 });

const control = document.createElement('label');
control.style.cssText = 'position:absolute;left:12px;bottom:12px;z-index:4;color:white;background:#142435;padding:5px 10px;border-radius:4px;font:13px system-ui;';
const toggle = document.createElement('input');
toggle.type = 'checkbox';
toggle.addEventListener('change', () => {
  helios.labels({ mode: toggle.checked ? 'selected-only' : 'auto' });
});
control.append(toggle, ' Selected labels only');
container.append(control);
```

The control changes the label mode while preserving the selection. In automatic mode, selected nodes get first choice of the available space, followed by highlighted nodes. Explicit selection colors persist when you change the canvas background.
