# GML

Use GML to exchange a graph with a tool that reads Graph Modeling Language. GML preserves topology and common attributes. Helios may rename keys to make them valid, resolve key collisions, or skip values it cannot represent. Check the serialization warnings, and keep a ZXNet copy when you need full fidelity.

## Round-trip a small graph in JavaScript { #javascript }

Two stops share one directed trail. The example serializes the graph, reads the result, and checks the topology or labels in the console.

```javascript sidecode title="Write and read GML" console=true render=false height=365
//@HEADER gml_format_graph
import HeliosNetwork from 'helios-network';

const network = await HeliosNetwork.create({ directed: true });
registerCleanup(() => network.dispose());
const [start, finish] = network.addNodes(2);
network.addEdges([[start, finish]]);
network.nodeAttribute('label', ['Start', 'Finish']);

//@BODY gml_format_roundtrip
const text = await network.saveGML({ format: 'string' });
console.log(text);

const restored = await HeliosNetwork.fromGML(new Blob([text]));
registerCleanup(() => restored.dispose());
console.log(`Restored trails: ${restored.edgeCount}`);
console.log(`First label: ${restored.getNodeStringAttribute('label', 0)}`);
```

The browser reader accepts the in-memory text in a `Blob`. In a Node.js script, write the same graph to disk with `await network.saveGML({ path: './graph.gml' })`, then read it with `await HeliosNetwork.fromGML('./graph.gml')`. In a browser, pass your file input’s `File` or a fetch `Response` to the same reader. [Install Helios Network](../installation.md#nodejs-data-scripts)

## Helios Web

```js
await helios.loadNetwork(file, { format: "gml" });

const graphOnly = await helios.savePortableNetwork("gml", {
  output: "blob",
  includeVisualization: false,
});
```

Helios warns and exports a graph-only file if you request visualization state in GML. [Save the graph with its view](../advanced/sessions.md#send-a-network-with-its-view-settings) when the recipient needs the current Helios view.

## Python

```python
from helios_network import AttributeScope, AttributeType, Network, read_gml

network = Network(directed=True, node_capacity=2, edge_capacity=1)
nodes = network.add_nodes(2)
network.add_edges([(nodes[0], nodes[1])])
network.define_attribute(AttributeScope.Node, "label", AttributeType.String, 1)
network.nodes["label"] = ["source", "target"]

network.save_gml("graph.gml")
restored = read_gml("graph.gml")
print(restored.node_count(), restored.edge_count())  # 2 1
```

## Native C

```c
#include <helios/CXNetwork.h>
#include <helios/CXNetworkGML.h>

CXNetworkRef network = CXNewNetworkWithCapacity(CXTrue, 2, 1);
CXIndex nodes[2];
CXNetworkAddNodes(network, 2, nodes);
CXEdge edge = { nodes[0], nodes[1] };
CXNetworkAddEdges(network, &edge, 1, NULL);
CXNetworkWriteGML(network, "graph.gml");

CXNetworkRef restored = CXNetworkReadGML("graph.gml");
CXFreeNetwork(restored);
CXFreeNetwork(network);
```

After lossy reads or writes, check `CXNetworkSerializationLastWarningMessage()`
when warnings are important to the workflow.

## CLI

Use the session ID printed by `helios session start` in place of `SESSION_ID` below.

```bash
helios session start --network ./graph.gml
helios call SESSION_ID network.save --json '{"format":"zxnet","outputPath":"./graph.zxnet"}'
helios call SESSION_ID network.save --json '{"format":"gml","outputPath":"./roundtrip.gml"}'
```

GML is graph-only. Use a Helios-native format such as ZXNet when the saved file
must keep visualization state.

## API reference

[Python read_gml](../../api/helios-network-python/read_gml.md) · [Loading a network](../../api/helios-web/Helios.md#method-loadnetwork) · [Native C reader](../../api/helios-network-native-c/CXNetworkReadGML.md)
