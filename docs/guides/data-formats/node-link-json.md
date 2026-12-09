# Node-link JSON

Use node-link JSON when a web app, Python script, or external tool already exports an object with a list of nodes and a list of links. Save to [ZXNet](bxnet-zxnet.md) when you need exact graph attribute types or the portable Helios view.

## Shape

```json
{
  "directed": true,
  "multigraph": false,
  "graph": { "title": "Example" },
  "nodes": [
    { "id": "left", "label": "Left", "score": 1.5 },
    { "id": "right", "attributes": { "score": 2.0 } }
  ],
  "links": [
    { "source": "left", "target": "right", "weight": 3.5 }
  ]
}
```

Each link uses the two node IDs to describe its endpoints. A numeric ID such as `2` should use the same type in both arrays. Helios infers attribute types from the supplied values. NetworkX versions that emit an `edges` array are also accepted. [NetworkX node-link reference](https://networkx.org/documentation/stable/reference/readwrite/generated/networkx.readwrite.json_graph.node_link_data.html)

During load, `network` is accepted as an alias for `graph`, and `edges` is
accepted as an alias for `links`. External node IDs are preserved in the
`_original_ids_` node string attribute. Reserved keys such as `id`, `source`,
and `target` stay topology fields; non-reserved inline keys and nested
`attributes` objects become Helios attributes.

## Import and export in JavaScript { #javascript }

Read two stops and a trail. The imported graph has integer Helios node IDs, and `_original_ids_` keeps the external IDs as strings. Here the first node's external ID is `a`.

```javascript sidecode title="Import and export node-link JSON" console=true render=false height=325
//@HEADER node_link_format_imports
import HeliosNetwork from 'helios-network';

const data = {
  directed: true,
  nodes: [{ id: 'a', label: 'Start' }, { id: 'b', label: 'Finish' }],
  links: [{ source: 'a', target: 'b', weight: 3 }],
};

//@BODY node_link_format_roundtrip
const network = await HeliosNetwork.fromNodeLinkJSON(data);
registerCleanup(() => network.dispose());
console.log(`Imported stops: ${network.nodeCount}`);
console.log(`First external ID: ${network.getNodeStringAttribute('_original_ids_', 0)}`);

const json = await network.saveNodeLinkJSON({ format: 'string' });
console.log(`Links in exported JSON: ${JSON.parse(json).links.length}`);
```

In Node.js, pass a path to `fromNodeLinkJSON('./graph.json')` and save with `await network.saveNodeLinkJSON({ path: './roundtrip.json' })`. In a browser, you can pass a fetch `Response` or the `File` from a file input. [Install Helios Network](../installation.md#nodejs-data-scripts)

## Helios Web

Helios Web does not currently expose node-link JSON through
`loadNetwork(...)` or `savePortableNetwork(...)`. Convert node-link JSON through
Helios Network first, then pass the resulting network to the renderer:

```js
import HeliosNetwork from "helios-network";
import { Helios } from "helios-web";

const response = await fetch('./graph.json');
if (!response.ok) throw new Error(`Could not load graph.json: ${response.status}`);
const network = await HeliosNetwork.fromNodeLinkJSON(response);
const helios = new Helios(network, {
  container: document.querySelector('#app'),
  mode: '2d',
});
await helios.ready;
helios.labels({ source: 'label', mode: 'auto' });
helios.frameNetwork({ animate: false });
```

Use ZXNet or a Helios session envelope when UI state, mappers, filters, camera
position, or layout state must survive a round-trip.

## Python

```python
from helios_network import read_node_link_json

network = read_node_link_json("graph.json")
network.save_node_link_json("roundtrip.json")
print(network.node_count(), network.edge_count())
```

Save the example under **Shape** as `graph.json` to try this. Expect `2 1`.

## Native C

```c
#include <helios/CXNetwork.h>
#include <helios/CXNetworkNodeLinkJSON.h>

CXNetworkRef network = CXNewNetworkWithCapacity(CXTrue, 2, 1);
CXIndex nodes[2];
CXNetworkAddNodes(network, 2, nodes);
CXEdge edge = { nodes[0], nodes[1] };
CXNetworkAddEdges(network, &edge, 1, NULL);
CXNetworkWriteNodeLinkJSON(network, "graph.json");
CXFreeNetwork(network);
```

The current native surface writes node-link JSON. Use JS/WASM or Python when
you need object-oriented JSON loading.

## CLI

Convert the file before using it in the CLI. Install `helios-network` in the directory where you run this script, then save the script as `convert-node-link-to-zxnet.mjs`:

```js
import HeliosNetwork from 'helios-network';

const network = await HeliosNetwork.fromNodeLinkJSON('./graph.json');
await network.saveZXNet({ path: './graph.zxnet' });
network.dispose();
```

Run the script and open its output:

```bash
node convert-node-link-to-zxnet.mjs
helios session start --network ./graph.zxnet
```

## API reference

[Python read_node_link_json](../../api/helios-network-python/read_node_link_json.md) · [Native C writer](../../api/helios-network-native-c/CXNetworkWriteNodeLinkJSON.md)
