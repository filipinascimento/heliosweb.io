# Find and frame nodes

Find a junction in a trail network by its name, then pass the matching indices to the camera. Change the query from Lake to Camp and run it again. The camera moves to the other end of the trails.

```javascript sidecode title="Frame a node by name" height=420
//@BODY find_nodes
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [gate, lake, ridge, falls, camp] = network.addNodes(5);
network.addEdges([[gate, lake], [lake, ridge], [ridge, camp], [lake, falls], [falls, camp]]);
network.nodeAttribute('name', ['Gate', 'Lake', 'Ridge', 'Falls', 'Camp']);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
helios.labels({ mode: 'auto', source: 'name' });

const ids = network.selectNodes('name == "Lake"');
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

To hide nodes outside a range, [apply a render filter](layouts-filters.md#filter-by-visits).
