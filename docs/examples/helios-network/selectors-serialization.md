# Selectors And Serialization

Selectors make graph queries explicit. They can be built from query strings,
lists of ids, or neighborhood operations, and they are useful for analysis,
filtering, exporting subsets, and handoff into visualization workflows.

Serialization preserves the graph and its attributes so data workflows can move
between browser sessions, Node scripts, Python, native code, and Helios Web.
For the complete format matrix and cross-language examples, see the
[data formats guide](../../guides/data-formats/index.md).

## Select Nodes And Edges With Queries

This example writes a numeric `score` attribute with the chainable writer API,
then selects nodes and edges with query expressions. Query expressions can refer
to node attributes, edge attributes, and endpoint attributes.

```javascript sidecode title="Select Nodes And Edges With Queries" console=true render=false height=345
//@HEADER selector_example_graph
import HeliosNetwork from 'helios-network';

const network = await HeliosNetwork.create({ directed: true });
registerCleanup(() => network.dispose());
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [c, d]]);
network
  .nodeAttribute('label', ['Start', 'North', 'South', 'Finish'])
  .nodeAttribute('score', [0.1, 0.4, 0.8, 0.7]);

//@BODY helios_network_selectors
// Match scores on nodes, then use the source score to match an edge.
const highScoreNodes = network.selectNodes('score >= 0.5');
const outgoingFromHighScore = network.selectEdges('$src.score >= 0.5');
const labelOf = id => network.getNodeStringAttribute('label', id);
console.log(`Stops scoring 0.5 or higher: ${Array.from(highScoreNodes, labelOf).join(', ')}`);
console.log(`Trails leaving those stops: ${outgoingFromHighScore.length}`);

// Start at North and follow one outgoing trail.
const north = network.createNodeSelector([b]);
const next = north.neighbors({ mode: 'out', includeEdges: true });
console.log(`Next stop from North: ${Array.from(next.nodes, labelOf).join(', ')}`);
north.dispose();
```

## Round Trip A Network Snapshot

ZXNet is the compact Helios network format. This example saves a graph to a
byte array, restores it, and then exports Node-Link JSON for interoperability.

```javascript sidecode title="Round Trip A Network Snapshot" console=true render=false height=315
//@REF HEADER selector_example_graph
//@BODY helios_network_serialization
// Save the graph to bytes and load a fresh copy.
const bytes = await network.saveZXNet({ format: 'uint8array', compressionLevel: 3 });
const restored = await HeliosNetwork.fromZXNet(bytes);
registerCleanup(() => restored.dispose());
console.log(`Restored: ${restored.nodeCount} stops and ${restored.edgeCount} trails`);
console.log(`Restored label at node ${c}: ${restored.getNodeStringAttribute('label', c)}`);

// Node-Link JSON exposes the same trails in its links array.
const nodeLink = await restored.saveNodeLinkJSON({ format: 'string' });
console.log(`Trails in Node-Link JSON: ${JSON.parse(nodeLink).links.length}`);
```

## Handoff Into Helios Web

The Network and Web packages meet at the `Helios` constructor. A Network example
becomes visual when the graph object is passed to Helios Web.

```javascript
import HeliosNetwork from "helios-network";
import { Helios } from "helios-web";

const network = await HeliosNetwork.fromZXNet(file);
const helios = new Helios(network, {
  container: document.querySelector('#app'),
  mode: '2d',
});
await helios.ready;
```

See [Helios Web basic rendering](../helios-web/basic.md) for the rendered
version of this workflow.
