# The Helios Network library

Use [helios-network](https://github.com/filipinascimento/helios-network) to build or import a graph, attach attributes, query it, and write a file. The JavaScript package stores topology and attributes in WebAssembly. Helios Web can draw the same network object. Its labels, mappers, and filters read the attributes you wrote.

## Inspect a network before opening a view

Install `helios-network` if you are working outside these examples. This sample loads a graph of iris measurements. Run it and read the Console for the graph size, one specimen’s species, and the fields stored alongside the topology. The package returns the same graph object whether the bytes come from a browser request or a Node.js script.

```javascript sidecode title="Inspect a prepared graph" console=true render=false height=330
//@HEADER graph_library_import
import HeliosNetwork from 'helios-network';
//@BODY graph_library_inspect
const response = await fetch('/docs/assets/umap/iris-neighbors.zxnet');
if (!response.ok) throw new Error('Could not load the Iris sample.');
const graph = await HeliosNetwork.fromZXNet(response);
registerCleanup(() => graph.dispose());

console.log('Nodes and edges:', graph.nodeCount, graph.edgeCount);
console.log('First specimen:', graph.getNodeStringAttribute('species', 0));
console.log('Node attributes:', graph.getNodeAttributeNames());
```

## Follow one attribute from data to the view

A campus map might store buildings as nodes, paths as edges, and one attribute per field you want to show or query. Store the building name as a string node attribute, daily visitors as a numeric node attribute, and path length as a numeric edge attribute. Once the data is in the graph, you can label buildings by name, size them by visitor count, and query paths by length.

Work through [Inspect and update attributes](../../examples/helios-network/graphs-attributes.md) to add those fields and read them back. Then try [mapping attributes to a rendered network](../../examples/helios-web/attributes-mappers.md). Use the graph library directly for an import or analysis job that produces a data file. Add Helios Web when someone needs to explore the result interactively.

## Match the API to the work

| Task | Start here |
| --- | --- |
| Build or update a browser or Node.js graph | [JavaScript and WASM API](../../api/helios-network-js-wasm/index.md) |
| Prepare data from a notebook or job | [Python API](../../api/helios-network-python/index.md) |
| Embed the graph store in a native application | [Native C API](../../api/helios-network-native-c/index.md) |
| Query graph records and hand off a snapshot | [Selectors and serialization](selectors-serialization.md) |
| Fill large numeric columns from typed data | [Low-level buffer access](buffer-access.md) |

Use [language bindings](language-bindings.md) to choose a file when one tool produces the network and another opens it.
