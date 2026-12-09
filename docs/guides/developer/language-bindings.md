# Move a network between language bindings

Choose the binding that fits where the data already lives. Build a network in Python when you start from data frames or numeric arrays. Use JavaScript when users load graphs into a browser or when a Node.js script owns the import. Embed the C core when a native application needs direct access to topology and attributes.

## Setup

Install [helios-network](https://github.com/filipinascimento/helios-network) with pip in the Python environment producing the data. In the web app, install the JavaScript package and import its default `HeliosNetwork` export. Native projects can start with the headers and lifecycle functions in the [C API reference](../../api/helios-network-native-c/section-network-lifecycle.md). [JavaScript and browser setup](../installation.md).

## Hand off a graph from Python to the browser

Save the network in Python after adding the attributes the browser will use. In this example, `species` was saved alongside the Iris graph. The browser can read that attribute and map it to colors after opening the file.

```python
from helios_network import read_zxnet

graph = read_zxnet("iris-neighbors.zxnet")
print(graph.node_count(), graph.edge_count())
graph.save_zxnet("exploration.zxnet")
```

Copy `exploration.zxnet` into your web app’s public directory, then read it from the app. Check that the console counts agree before mapping attributes or starting a layout.

```javascript
import HeliosNetwork from 'helios-network';

const response = await fetch('/exploration.zxnet');
if (!response.ok) throw new Error('Could not load exploration.zxnet');
const graph = await HeliosNetwork.fromZXNet(response);
console.log(graph.nodeCount, graph.edgeCount);
```

Try this with [the Iris files and embedding lesson](../embeddings/umap.md), or [build the same small graph in Python and native C](../../examples/helios-network/language-bindings.md).

## Open the same snapshot from C

In a project linked against the Helios graph core, include `helios/CXNetwork.h` and read the same file from disk. Check the return value before accessing the network. The app owns the returned network and releases it when it is finished.

```c
#include <helios/CXNetwork.h>
#include <stdio.h>

int main(void) {
    CXNetwork *network = CXNetworkReadZXNet("exploration.zxnet");
    if (!network) return 1;

    printf("%zu nodes, %zu edges\n",
        (size_t)CXNetworkNodeCount(network),
        (size_t)CXNetworkEdgeCount(network));

    CXFreeNetwork(network);
    return 0;
}
```

## Choose a format and confirm the data

| Boundary | Format | Check before processing |
| --- | --- | --- |
| Python, JavaScript, native C, or a Helios app | [BXNet or ZXNet](../data-formats/bxnet-zxnet.md) | Counts, directedness, and attribute names |
| JavaScript tool expecting JSON arrays | [Node-Link JSON](../data-formats/node-link-json.md) | Node IDs, endpoints, and attributes supported by both tools |
| An existing GML-consuming tool | [GML](../data-formats/gml.md) | Any renamed attribute keys or unsupported types |

Use the [Python API](../../api/helios-network-python/index.md) for analysis and data import, the [JS/WASM API](../../api/helios-network-js-wasm/index.md) for the browser or Node.js, and the [C API](../../api/helios-network-native-c/index.md) for native integration. In C, release selectors before freeing their network. In JavaScript, dispose the network when the last owner is finished. A Helios Web view normally disposes its network when destroyed.
