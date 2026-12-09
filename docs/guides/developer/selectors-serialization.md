# Query graph data and serialize a snapshot

A query identifies records in an existing graph. A serialized snapshot is a file or byte array with independent lifetime. Use a query to inspect which nodes and edges qualify, then choose what the snapshot needs to carry.

## Setup

The Header tab creates a four-node station network. In your own JavaScript project, [install Helios Network](../installation.md) and load or build a graph before applying the query.

## Check which edges remain in a filtered subgraph

The station gate connects to two platforms and an office. Filter for stations with at least 200 daily visitors. An edge remains only if both of its endpoints pass the node filter. Raise the threshold to 300 and look for the platform that disappears from the result.

```javascript sidecode title="Check the nodes and edges in a query" console=true render=false height=370
//@HEADER station_graph
import HeliosNetwork from 'helios-network';

const network = await HeliosNetwork.create();
registerCleanup(() => network.dispose());
const [gate, north, south, office] = network.addNodes(4);
network.addEdges([[gate, north], [gate, south], [north, office]]);
network.nodeAttribute('name', ['Gate', 'North', 'South', 'Office'])
  .nodeAttribute('visitors', [620, 430, 235, 15]);
//@BODY station_query
const matches = network.filterSubgraph({ nodeQuery: 'visitors >= 200' });
const names = Array.from(matches.nodeIndices, id => network.getNodeStringAttribute('name', id));
console.log('Matching stations:', names);
console.log('Edges between those stations:', matches.edgeIndices.length);
console.log('Original graph:', network.nodeCount, 'nodes');
```

The result contains ID arrays. The original graph and its attributes are still available for other queries. For selectors that you can compose and use in neighborhood queries, see the [selector workbook](../../examples/helios-network/selectors-serialization.md#select-nodes-and-edges-with-queries). Call `dispose()` when you finish with a selector.

## Keep only the attributes a recipient needs

This export keeps the station names and all original nodes and edges. `allowAttributes` takes attribute names grouped by scope. The query above does not affect which records are written. Compare the attributes on the source and restored graphs in the Console.

```javascript sidecode title="Write a ZXNet snapshot with selected columns" console=true render=false height=330
//@REF HEADER station_graph
//@BODY station_snapshot
const bytes = await network.saveZXNet({
  format: 'uint8array',
  allowAttributes: { node: ['name'] },
});
const restored = await HeliosNetwork.fromZXNet(bytes);
registerCleanup(() => restored.dispose());

console.log('Source columns:', network.getNodeAttributeNames());
console.log('Snapshot columns:', restored.getNodeAttributeNames());
console.log('Restored counts:', restored.nodeCount, restored.edgeCount);
```

In a browser, use `format: 'blob'` to offer a download. In Node.js, pass a file path. To keep view settings such as the selection and styling alongside the graph, use Helios Web’s [portable network export](../advanced/sessions.md#send-a-network-with-its-view-settings). The [data formats guide](../data-formats/index.md) covers interoperability formats.

## API reference

[Node selectors](../../api/helios-network-js-wasm/NodeSelector.md) · [Edge selectors](../../api/helios-network-js-wasm/EdgeSelector.md) · [Graph serialization in C](../../api/helios-network-native-c/section-serialization.md)
