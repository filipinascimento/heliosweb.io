# Label selected nodes

Use the same names as in the [attribute example](attributes-mappers.md). This time, set the label mode to `selected-only` and select B. Click another node to change the selection, or hover over a node to read its name temporarily.

```javascript sidecode title="Show the name of the selected node" height=420
//@BODY helios_web_selection_labels
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [b, d]]);
network.nodeAttribute('name', ['A', 'B', 'C', 'D']);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
helios.labels({ mode: 'selected-only', source: 'name' });
helios.behavior.selection.setNodeSelected(b, true);
```

## Read a node click

The click event carries the node index. Use it to read the name from the network. Click two different nodes and compare the console output.

```javascript sidecode title="Read an attribute on click" height=420 console=true
//@REF BODY helios_web_selection_labels
//@BODY node_click
import { EVENTS } from 'helios-web';

helios.on(EVENTS.NODE_CLICK, ({ detail }) => {
  console.log(network.getNodeStringAttribute('name', detail.index));
});
```

For hover details, subscribe to `EVENTS.NODE_HOVER_IN` in the same handler. Next, [find and frame matching nodes](find-nodes.md).
