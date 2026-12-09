# graph-tool GT

Use GT to exchange a graph with graph-tool. Helios reads plain `.gt` and detects Zstandard compression in `.gt.zst`. Helios writes plain `.gt`. Compress that file with a Zstandard tool if the recipient expects `.gt.zst`. [graph-tool documentation](https://graph-tool.skewed.de/static/docs/stable/quickstart.html#graph-io)

Helios imports compatible graph, vertex, and edge property maps as network, node, and edge attributes. Check import and export warnings for skipped or lossy property maps before relying on the converted data.

## Round-trip a small graph in JavaScript { #javascript }

Two stops share one directed trail. The example serializes the graph, reads the result, and checks the topology or labels in the console.

```javascript sidecode title="Write and read graph-tool GT" console=true render=false height=280
//@HEADER gt_format_graph
import HeliosNetwork from 'helios-network';

const network = await HeliosNetwork.create({ directed: true });
registerCleanup(() => network.dispose());
const [start, finish] = network.addNodes(2);
network.addEdges([[start, finish]]);
network.nodeAttribute('label', ['Start', 'Finish']);

//@BODY gt_format_roundtrip
const bytes = await network.saveGT({ format: 'uint8array' });
const restored = await HeliosNetwork.fromGT(bytes);
registerCleanup(() => restored.dispose());
console.log(`Restored stops: ${restored.nodeCount}`);
console.log(`Restored trails: ${restored.edgeCount}`);
console.log(`First label: ${restored.getNodeStringAttribute('label', 0)}`);
```

In a Node.js script, write the same graph to disk with `await network.saveGT({ path: './graph.gt' })`, then read it with `await HeliosNetwork.fromGT('./graph.gt')`. In a browser, pass your file input’s `File` or a fetch `Response` to the same reader. [Install Helios Network](../installation.md#nodejs-data-scripts)

## Helios Web

```js
await helios.loadNetwork(file, { format: "gt" });

const gtBlob = await helios.savePortableNetwork("gt", {
  output: "blob",
  includeVisualization: false,
});
```

GT is graph-only in Helios Web. Use ZXNet when saving a Helios document with
visualization state.

## Python

```python
from helios_network import Network, read_gt

network = Network(directed=False, node_capacity=2, edge_capacity=1)
network.add_nodes(2)
network.add_edges([(0, 1)])

network.save_gt("graph.gt")
payload = network.to_gt_bytes()

from_gt = read_gt("graph.gt")
print(from_gt.node_count(), from_gt.edge_count())  # 2 1
```

## Native C

```c
#include <helios/CXNetwork.h>
#include <helios/CXNetworkGT.h>

CXNetworkRef network = CXNewNetworkWithCapacity(CXFalse, 2, 1);
CXIndex nodes[2];
CXNetworkAddNodes(network, 2, nodes);
CXEdge edge = { nodes[0], nodes[1] };
CXNetworkAddEdges(network, &edge, 1, NULL);
CXNetworkWriteGT(network, "graph.gt");

CXNetworkRef restored = CXNetworkReadGT("graph.gt");
CXFreeNetwork(restored);
CXFreeNetwork(network);
```

## CLI

Use the session ID printed by `helios session start` in place of `SESSION_ID` below.

```bash
helios inspect ./graph.gt --format gt --json
helios session start --network ./graph.gt
helios call SESSION_ID network.save --json '{"format":"zxnet","outputPath":"./graph.zxnet"}'
helios call SESSION_ID network.save --json '{"format":"gt","outputPath":"./roundtrip.gt"}'
```

## API reference

[Python read_gt](../../api/helios-network-python/read_gt.md) · [Loading a network](../../api/helios-web/Helios.md#method-loadnetwork) · [Native C reader](../../api/helios-network-native-c/CXNetworkReadGT.md)
