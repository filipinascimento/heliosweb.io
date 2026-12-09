# Filter what you see

A filter shows the part of a network that passes a rule. On this website map, filter visits to see how the most-viewed pages connect. You can clear the filter and return to the whole network.

## Setup

The example defines four pages with visit counts and four links with click counts. The same network powers each view. Open **Header** for the data and initial layout.

## Keep pages above a threshold

Keep pages with 50 to 90 visits. In this dataset, 90 is the highest count. Guide and API remain visible. Lower `min` to 30 to bring FAQ and its link back.

```javascript sidecode title="Show pages with at least 50 visits" height=390
//@HEADER learn_filter_nodes_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [home, guide, api, faq] = network.addNodes(4);
network.addEdges([[home, guide], [guide, api], [guide, faq], [faq, home]]);
network.nodeAttribute('name', ['Home', 'Guide', 'API', 'FAQ']);
network.nodeAttribute('visits', [20, 90, 50, 30]);
network.nodeAttribute('_helios_visuals_position', [
  [-85, 0, 0], [0, 0, 0], [80, 48, 0], [80, -48, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.legends({ enabled: false });
helios.frameNetwork({ animate: false });
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });

//@BODY learn_filter_nodes
helios.behavior.filters.replaceRules({
  scope: 'render',
  nodeRules: [{ id: 'popular', scope: 'node', type: 'numeric', attribute: 'visits', min: 50, max: 90 }],
});
```

## Filter the relationships too

An edge rule tests an attribute on each link. Keep links with 10 to 15 clicks. Guide’s links to API and FAQ remain visible. All four pages still pass the node filter because this example supplies only an edge rule. `replaceRules({})` clears both rule lists.

```javascript sidecode title="Show links with at least ten clicks" height=390
//@REF HEADER learn_filter_nodes_setup
//@BODY learn_filter_edges
network.edgeAttribute('clicks', [5, 10, 15, 5]);
helios.behavior.filters.replaceRules({
  scope: 'render',
  edgeRules: [{ id: 'popularLinks', scope: 'edge', type: 'numeric', attribute: 'clicks', min: 10, max: 15 }],
});
```

## Combine a query with an edge rule

For a more specific question, filter pages by name and links by click count together. Only edges that pass their own rule and connect surviving endpoints can appear. The example keeps Guide and FAQ and the popular link between them. Change FAQ to API to inspect the other popular link.

```javascript sidecode title="Combine a page query with link traffic" height=390
//@REF HEADER learn_filter_nodes_setup
//@BODY learn_filter_combined
network.edgeAttribute('clicks', [5, 10, 15, 5]);
helios.behavior.filters.replaceRules({
  scope: 'render',
  nodeRules: [{ type: 'query', scope: 'node', query: 'name IN ("Guide", "FAQ")' }],
  edgeRules: [{ type: 'numeric', scope: 'edge', attribute: 'clicks', min: 10, max: 15 }],
});
```

Choose a numeric range for quantities, a categorical rule for named groups, a string rule for text matching or a query for a condition that combines attributes. Use `helios.behavior.filters.clear()` to reset the view. Filters change what you see while preserving the original graph for other queries and exports. See [FilterBehavior](../../api/helios-web/FilterBehavior.md) and [HeliosFilter](../../api/helios-web/HeliosFilter.md).

## Choose whether filtering affects the layout

Use `scope: 'render'` when you want to hide items while keeping their contribution to a running force layout. Use `scope: 'render+layout'` to compute forces using only the filtered graph. With a static layout, the surviving nodes keep their supplied positions in either scope.

Next, [control which names appear](labels.md).
