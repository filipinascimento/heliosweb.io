# Control the layout and filter the view

## Pause the layout

Start with the same four-node graph. Click a node to stop the layout and hold its position. You can still pan, zoom, and select nodes.

```javascript sidecode title="Pause a running layout" height=420
//@BODY helios_web_layouts
import HeliosNetwork from 'helios-network';
import { EVENTS, Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [b, d]]);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
helios.on(EVENTS.NODE_CLICK, () => helios.stopLayout());
```

Call `helios.startLayout()` to let the nodes move again.

## Filter by score

Keep the same view and click handler. Give the nodes the scores from the size example, then show only nodes with a score of at least five. B and C remain connected. Lower `min` to 3 to include D.

```javascript sidecode title="Filter by a numeric attribute" height=420
//@REF BODY helios_web_layouts
//@BODY helios_web_filters
network.nodeAttribute('score', [2, 9, 5, 3]);
helios.behavior.filters.replaceRules({
  scope: 'render',
  nodeRules: [{ id: 'score', scope: 'node', type: 'numeric', attribute: 'score', min: 5 }],
});
```

A render filter changes which nodes you see. The network still contains all four.
