# Find and frame nodes

Search a node attribute and pass the matching indices to the camera. Change the query from B to D and run it again to focus on the other node.

```javascript sidecode title="Frame a node by name" height=420
//@BODY find_nodes
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [b, d]]);
network.nodeAttribute('name', ['A', 'B', 'C', 'D']);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
helios.labels({ mode: 'auto', source: 'name' });

const ids = network.selectNodes('name == "B"');
if (ids.length) helios.cameraTargetNodes(ids, { animate: true });
```

## Select the matches

The camera chooses what is in view. To mark the result as well, pass the same IDs to the selection behavior.

```javascript sidecode title="Select the search result" height=420
//@REF BODY find_nodes
//@BODY select_matches
helios.behavior.selection.selectNodes(ids, { mode: 'replace' });
```

## Focus when a match is clicked

Keep the query result. Check the clicked index before moving the camera. The same check works inside a hover handler when you want to show details only for matches.

```javascript sidecode title="Focus a matching node on click" height=420
//@REF BODY find_nodes
//@BODY focus_match
import { EVENTS } from 'helios-web';

helios.frameNetwork({ animate: false });
helios.on(EVENTS.NODE_CLICK, ({ detail }) => {
  if (ids.includes(detail.index)) helios.cameraTargetNodes([detail.index]);
});
```

To hide nodes outside a range, [apply a render filter](layouts-filters.md#filter-by-score).
