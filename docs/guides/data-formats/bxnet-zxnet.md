# BXNet and ZXNet

Save a graph you plan to open in Helios again. BXNet stores Helios’s binary graph directly. ZXNet compresses the same graph with BGZF, making it the default choice for sharing and archiving. Both preserve node and edge IDs, including gaps from deleted rows, and the graph’s typed attributes.

## Round-trip a small graph in JavaScript { #javascript }

Two stops share one directed trail. The example serializes the graph, reads the result, and checks the topology or labels in the console.

```javascript sidecode title="Write and read BXNet and ZXNet" console=true render=false height=280
//@HEADER bxnet_zxnet_format_graph
import HeliosNetwork from 'helios-network';

const network = await HeliosNetwork.create({ directed: true });
registerCleanup(() => network.dispose());
const [start, finish] = network.addNodes(2);
network.addEdges([[start, finish]]);
network.nodeAttribute('label', ['Start', 'Finish']);

//@BODY bxnet_zxnet_format_roundtrip
const bxnet = await network.saveBXNet({ format: 'uint8array' });
const zxnet = await network.saveZXNet({ format: 'uint8array' });
const fromBXNet = await HeliosNetwork.fromBXNet(bxnet);
const fromZXNet = await HeliosNetwork.fromZXNet(zxnet);
registerCleanup(() => { fromBXNet.dispose(); fromZXNet.dispose(); });

console.log(`BXNet stops: ${fromBXNet.nodeCount}`);
console.log(`ZXNet stops: ${fromZXNet.nodeCount}`);
console.log(`ZXNet first label: ${fromZXNet.getNodeStringAttribute('label', start)}`);
```

In Node.js, use `await network.saveZXNet({ path: './graph.zxnet' })` and `await HeliosNetwork.fromZXNet('./graph.zxnet')`. Use the corresponding BXNet methods for `.bxnet`. In a browser, pass your file input’s `File` or a fetch `Response` to the same reader. [Install Helios Network](../installation.md#nodejs-data-scripts)

## Helios Web

```js
import { Helios } from "helios-web";

const helios = new Helios(network, { container: "#app", fileDrop: true });
await helios.ready;

await helios.loadNetwork(file, { format: "zxnet" });

const blob = await helios.savePortableNetwork("zxnet", {
  output: "blob",
  includeVisualization: true,
});
```

`includeVisualization: true` stores Helios visualization state in the portable
network payload. Use it for user-facing documents; omit it for graph-only data
exchange.

## Python

```python
from helios_network import AttributeScope, AttributeType, Network, read_bxnet, read_zxnet

network = Network(directed=True, node_capacity=3, edge_capacity=2)
nodes = network.add_nodes(3)
network.add_edges([(nodes[0], nodes[1]), (nodes[1], nodes[2])])
network.define_attribute(AttributeScope.Node, "label", AttributeType.String, 1)
network.nodes["label"] = ["left", "middle", "right"]

network.save_zxnet("graph.zxnet", 6)
network.save_bxnet("graph.bxnet")

from_zx = read_zxnet("graph.zxnet")
from_bx = read_bxnet("graph.bxnet")
print(from_zx.node_count(), from_bx.node_count())  # 3 3
```

## Native C

```c
#include <helios/CXNetwork.h>
#include <helios/CXNetworkBXNet.h>

CXNetworkRef network = CXNewNetworkWithCapacity(CXTrue, 3, 2);
CXIndex nodes[3];
CXNetworkAddNodes(network, 3, nodes);
CXEdge edges[2] = {{ nodes[0], nodes[1] }, { nodes[1], nodes[2] }};
CXNetworkAddEdges(network, edges, 2, NULL);

CXNetworkWriteZXNet(network, "graph.zxnet", 6);
CXNetworkWriteBXNet(network, "graph.bxnet");

CXNetworkRef restored = CXNetworkReadZXNet("graph.zxnet");
CXFreeNetwork(restored);
CXFreeNetwork(network);
```

## CLI

Use the session ID printed by `helios session start` in place of `SESSION_ID` below.

```sh
helios inspect ./graph.zxnet --json
helios session start --network ./graph.zxnet
helios call SESSION_ID network.save --json '{"outputPath":"./graph.zxnet","includeVisualization":true}'
```

## Format Layout

All multi-byte values are little-endian. The file contains:

```text
64 byte header
ordered chunk stream
512 byte footer
```

The header starts with `ZXNETFMT`, records semantic format version `1.0.0`, a
codec id (`0` for BXNet, `1` for ZXNet), directedness flags, active node/edge
counts, and node/edge capacities.

Every chunk has a 16 byte header:

```text
uint32 chunk id
uint32 flags
uint64 payload byte length
```

The current chunk order is fixed:

| Chunk | Purpose |
| --- | --- |
| `META` | Directed flag, counts, capacities, and attribute counts |
| `NODE` | Node activity bitmap |
| `EDGE` | Edge activity bitmap plus `from`/`to` endpoint table |
| `NATT` | Node attribute declarations |
| `EATT` | Edge attribute declarations |
| `GATT` | Network/graph attribute declarations |
| `NVAL` | Node attribute values |
| `EVAL` | Edge attribute values |
| `GVAL` | Network/graph attribute values |

Chunk payloads are built from blocks stored as `uint64 byte_length` followed by
raw bytes. Attribute declarations store the UTF-8 name, `CXAttributeType`,
dimension, storage width, capacity, flags, and optional categorical dictionary.
Numeric, boolean, categorical, BigInteger, and multi-category attributes are
supported. Multi-category values use a CSR-like payload with offsets, category
ids, and optional float weights.

The footer starts with `ZXFOOTER`, contains a chunk directory, mirrors graph and
attribute counts, and stores a CRC32 over the header plus chunk stream. A
compatible reader should validate magic strings, version, chunk order, lengths,
and CRC before trusting offsets.

## API reference

[Python read_bxnet](../../api/helios-network-python/read_bxnet.md) · [Python read_zxnet](../../api/helios-network-python/read_zxnet.md) · [Portable network export](../../api/helios-web/Helios.md#method-saveportablenetwork)
