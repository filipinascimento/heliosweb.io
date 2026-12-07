# Control the layout and filter the view

## Pause the layout

Return to the four web pages from the [size example](attributes-mappers.md). Click a node to stop the layout and hold its position. You can still pan, zoom, and select nodes.

```javascript sidecode title="Pause a running layout" height=420
//@BODY helios_web_layouts
import HeliosNetwork from 'helios-network';
import { EVENTS, Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [home, guide, api, faq] = network.addNodes(4);
network.addEdges([[home, guide], [guide, api], [guide, faq], [faq, home]]);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
helios.on(EVENTS.NODE_CLICK, () => helios.stopLayout());
```

Call `helios.startLayout()` to let the nodes move again.

## Filter by visits

Keep the same view and click handler. Reuse the sample visit counts and show pages with at least 50 visits. Guide and API remain connected. Lower `min` to 30 to include FAQ.

```javascript sidecode title="Filter by a numeric attribute" height=420
//@REF BODY helios_web_layouts
//@BODY helios_web_filters
network.nodeAttribute('visits', [20, 90, 50, 30]);
helios.behavior.filters.replaceRules({
  scope: 'render',
  nodeRules: [{ id: 'visits', scope: 'node', type: 'numeric', attribute: 'visits', min: 50 }],
});
```

A render filter changes which nodes you see. The network still contains all four.
