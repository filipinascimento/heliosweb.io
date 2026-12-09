# XNet

Use XNet when you want to read or edit the graph in a text editor. Keep small fixtures under version control and compare changes to nodes, edges, or attributes in a diff. For compact files or exact graph IDs, use [BXNet or ZXNet](bxnet-zxnet.md).

## Round-trip a small graph in JavaScript { #javascript }

Two stops share one directed trail. The example serializes the graph, reads the result, and checks the topology or labels in the console.

```javascript sidecode title="Write and read XNet" console=true render=false height=365
//@HEADER xnet_format_graph
import HeliosNetwork from 'helios-network';

const network = await HeliosNetwork.create({ directed: true });
registerCleanup(() => network.dispose());
const [start, finish] = network.addNodes(2);
network.addEdges([[start, finish]]);
network.nodeAttribute('label', ['Start', 'Finish']);

//@BODY xnet_format_roundtrip
const text = await network.saveXNet({ format: 'string' });
console.log(text);

const restored = await HeliosNetwork.fromXNet(new Blob([text]));
registerCleanup(() => restored.dispose());
console.log(`Restored trails: ${restored.edgeCount}`);
console.log(`First label: ${restored.getNodeStringAttribute('label', 0)}`);
```

The browser reader accepts the in-memory text in a `Blob`. In a Node.js script, write the same graph to disk with `await network.saveXNet({ path: './graph.xnet' })`, then read it with `await HeliosNetwork.fromXNet('./graph.xnet')`. In a browser, pass your file input’s `File` or a fetch `Response` to the same reader. [Install Helios Network](../installation.md#nodejs-data-scripts)

## Helios Web

```js
await helios.loadNetwork(file, { format: "xnet" });

const blob = await helios.savePortableNetwork("xnet", {
  output: "blob",
  includeVisualization: true,
});
```

XNet is a good teaching and debugging format, but large production documents
should usually use ZXNet.

## Python

```python
from helios_network import AttributeScope, AttributeType, Network, read_xnet

network = Network(directed=False, node_capacity=2, edge_capacity=1)
nodes = network.add_nodes(2)
network.add_edges([(nodes[0], nodes[1])])
network.define_attribute(AttributeScope.Node, "label", AttributeType.String, 1)
network.nodes["label"] = ["A", "B"]

network.save_xnet("graph.xnet")
restored = read_xnet("graph.xnet")
print(restored.node_count(), restored.edge_count())  # 2 1
```

## Native C

```c
#include <helios/CXNetwork.h>
#include <helios/CXNetworkXNet.h>

CXNetworkRef network = CXNewNetworkWithCapacity(CXFalse, 2, 1);
CXIndex nodes[2];
CXNetworkAddNodes(network, 2, nodes);
CXEdge edge = { nodes[0], nodes[1] };
CXNetworkAddEdges(network, &edge, 1, NULL);
CXNetworkWriteXNet(network, "graph.xnet");

CXNetworkRef restored = CXNetworkReadXNet("graph.xnet");
CXFreeNetwork(restored);
CXFreeNetwork(network);
```

## CLI

Use the session ID printed by `helios session start` in place of `SESSION_ID` below.

```bash
helios inspect ./graph.xnet --json
helios session start --network ./graph.xnet
helios call SESSION_ID network.save --json '{"format":"zxnet","outputPath":"./graph.zxnet"}'
helios call SESSION_ID network.save --json '{"format":"xnet","outputPath":"./roundtrip.xnet"}'
```

Use XNet output from the CLI when the result should be reviewable in a pull
request or easy to paste into an issue. Use ZXNet for large durable files.

## Format Shape

Canonical XNet starts with:

```text
#XNET 1.0.0
#vertices <count>
#g "<graph-attribute>" <type>
#edges directed|undirected
<from> <to>
#v "<node-attribute>" <type>
...
#e "<edge-attribute>" <type>
...
```

Rules:

- Node and edge ids are zero-based integers.
- String values are quoted when needed and support `\n`, `\r`, `\t`, `\\`, and
  `\"` escapes.
- Numeric vectors are written on one line with space-separated components.
- Type tokens include `s`, `f`, `fN`, `i`, `iN`, `u`, `uN`, `I`, `IN`, `U`,
  `UN`, `c`, `cN`, `m`, and `mw`.
- Categorical dictionaries use `#vdict`, `#edict`, or `#gdict` immediately
  after the attribute declaration.
- Multi-category values are scalar sets. Weighted entries use
  `"label":<weight>`.
- `saveXNet()` compacts node ids and writes `_original_ids_` so callers can map
  back to pre-compaction ids.

Legacy XNet files may omit the version banner, include optional label lines
after `#vertices`, and encode edge weights directly in the edge list. Helios
readers normalize those payloads into regular attributes.

## API reference

[Python read_xnet](../../api/helios-network-python/read_xnet.md) · [Loading a network](../../api/helios-web/Helios.md#method-loadnetwork) · [Native C reader](../../api/helios-network-native-c/CXNetworkReadXNet.md)
