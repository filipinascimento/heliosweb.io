# Find the ties across a karate club split

Wayne Zachary recorded social ties among 34 members of a karate club. The colors show which group each member joined after the club split. Turn on **Cross-group ties only** to see which friendships crossed that eventual split.

```javascript sidecode title="Filter a social network to the cross-group ties" height=460
//@HEADER karate_club_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const result = await fetch('/docs/assets/showcases/karate-club.json', { signal: context.signal });
if (!result.ok) throw new Error('Could not load the karate club');
const { nodes, edges } = await result.json();
const network = await HeliosNetwork.create({ directed: false });
network.addNodes(nodes.length);
network.addEdges(edges);
network
  .nodeAttribute('club', nodes.map(node => node.club))
  .nodeAttribute('label', (_value, id) => `Member ${id + 1}`)
  .nodeAttribute('_helios_visuals_position', nodes.map(node => node.position), {
    type: 'float', dimension: 3,
  });

const helios = new Helios(network, { container, ui: false, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.background([0.035, 0.07, 0.12, 1]);
helios.nodeSizeScale(1.35);
helios.labels({ source: 'label', mode: 'selected-only' });
helios.frameNetwork({ animate: false, paddingRatio: 0.16 });

container.style.position = 'relative';
const controls = document.createElement('label');
controls.style.cssText = 'position:absolute;top:1rem;left:1rem;z-index:5;display:flex;gap:.45rem;align-items:center;padding:.4rem .65rem;border-radius:.35rem;background:#162c44;color:#f1f7ff;font:14px system-ui';
const crossOnly = document.createElement('input');
crossOnly.type = 'checkbox';
crossOnly.autocomplete = 'off';
controls.append(crossOnly, 'Cross-group ties only');
container.append(controls);

//@BODY karate_club_filter
// Color members by the group they joined after the split.
network.categorizeNodeAttribute('club');
const { entries } = network.getNodeAttributeCategoryDictionary('club');
const colors = { 'Mr. Hi': '#60a5fa', Officer: '#fb923c' };
helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'club',
  domain: entries.map(entry => entry.id),
  range: entries.map(entry => colors[entry.label]),
});
helios.legends({ placements: { nodeColor: 'bottom-left' } });

// Mark each edge once using the group at each endpoint.
network.edgeAttribute('crossesSplit', edges.map(([a, b]) =>
  Number(nodes[a].club !== nodes[b].club)));

// A render filter keeps all 34 members in place while hiding same-group ties.
crossOnly.addEventListener('change', () => {
  helios.behavior.filters.replaceRules({
    scope: 'render',
    edgeRules: crossOnly.checked ? [{
      id: 'cross-group', scope: 'edge', type: 'numeric',
      attribute: 'crossesSplit', min: 1, max: 1,
    }] : [],
  });
});
```

With the filter applied, click a node to read its member number. Clear the filter to put their other ties back in context. The fixed positions make the two views easy to compare. See [Control the layout and filter the view](../guides/learn/filters.md) for the same filtering pattern on node attributes.

Data from Wayne W. Zachary (1977), adapted from NetworkX 3.4.2. The example uses unweighted edges and adds fixed spring-layout positions. [Original study](https://doi.org/10.1086/jar.33.4.3629752) · [NetworkX dataset](https://networkx.org/documentation/networkx-3.4/reference/generated/networkx.generators.social.karate_club_graph.html) · [NetworkX BSD license](../assets/showcases/LICENSE-NetworkX.txt)
