# Graphs and attributes

Create a graph, attach data to its nodes and edges, then read one value back. These examples run against the same WebAssembly-backed store Helios Web uses to draw a network.

## Create a graph { #create-a-wasm-backed-graph }

Four nodes form a directed chain. `addNodes` gives you the IDs to pass to `addEdges`. Use these IDs to refer to individual nodes even if you later delete some nodes.

```javascript sidecode title="Create a directed graph" console=true render=false height=260
//@HEADER import_network
import HeliosNetwork from 'helios-network';

//@BODY helios_network_js_creation
const network = await HeliosNetwork.create({ directed: true });
registerCleanup(() => network.dispose());
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [c, d]]);

console.log('Graph: directed');
console.log(`Nodes: ${network.nodeCount}`);
console.log(`Edges: ${network.edgeCount}`);
```

## Write attributes with chainable helpers

Give the four nodes scores and labels and the three edges weights. An array supplies values in active-node order by default. Use `{ indexBy: 'id' }` for an array keyed by node ID. A callback receives the current value, entity ID, and active ordinal.

```javascript sidecode title="Use chainable attributes" console=true render=false height=345
//@REF HEADER import_network
//@HEADER chain_setup
const network = await HeliosNetwork.create({ directed: true });
registerCleanup(() => network.dispose());
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [c, d]]);

//@BODY helios_network_attributes
network
  .nodeAttribute('score', [0.1, 0.4, 0.8, 0.7])
  .nodeAttribute('label', ['Start', 'North', 'South', 'Finish'])
  .edgeAttribute('weight', (_current, _id, row) => 0.25 * (row + 1))
  .networkAttribute('title', 'Trail network');

// A string getter reads the label for one node by ID.
console.log(network.getNetworkStringAttribute('title'));
console.log(`Third stop: ${network.getNodeStringAttribute('label', c)}`);
console.log(`Stops scoring 0.5 or higher: ${network.selectNodes('score >= 0.5').length}`);
```

Give North a score of `0.6` to include it in the last count. The helper defines each missing attribute, infers its type from the values, and marks the attribute as updated.

## Write multiple attributes together

When two values come from the same row, write them in one callback. Return an object keyed by attribute name or an array in the order you listed the names.

```javascript sidecode title="Write attributes from each row" console=true render=false height=315
//@REF HEADER import_network
//@REF HEADER chain_setup
//@BODY helios_network_multi_attributes
const stops = [
  { name: 'Start', elevation: 110 },
  { name: 'North', elevation: 140 },
  { name: 'South', elevation: 150 },
  { name: 'Finish', elevation: 130 },
];

network.nodeAttributes(['name', 'elevation'], (_current, _id, row) => stops[row]);

console.log(`Third stop: ${network.getNodeStringAttribute('name', c)}`);
console.log(`Stops at or above 140 m: ${network.selectNodes('elevation >= 140').length}`);
```

Next, [select and save a graph](selectors-serialization.md) or [map its attributes to visual styles](../helios-web/attributes-mappers.md).

## API reference

[Node attributes](../../api/helios-network-js-wasm/nodeAttribute.md) · [Edge attributes](../../api/helios-network-js-wasm/edgeAttribute.md) · [Attribute types](../../api/helios-network-js-wasm/AttributeType.md)
