# Choose a graph file format

Start with what the recipient needs. Pick **ZXNet** to reopen the same graph in Helios, **XNet** to inspect it as text, or the format required by the other tool.

| Format | Choose it when | What to check |
| --- | --- | --- |
| [ZXNet](bxnet-zxnet.md) · `.zxnet` | You want a compressed Helios snapshot | Graph IDs, typed attributes, and optional Helios view state |
| [BXNet](bxnet-zxnet.md) · `.bxnet` | You want an uncompressed binary snapshot | Same graph representation as ZXNet |
| [XNet](xnet.md) · `.xnet` | You want a readable, editable text fixture | Writing compacts node IDs. Use `_original_ids_` to trace them back |
| [GML](gml.md) · `.gml` | Another graph tool expects GML | Key renaming and attributes that could not be converted |
| [graph-tool GT](gt.md) · `.gt`, `.gt.zst` | You are exchanging a graph with graph-tool | Unsupported property maps. Helios reads both extensions and writes plain `.gt` |
| [Node-link JSON](node-link-json.md) · `.json` | You are exchanging a graph with D3, NetworkX, or a web service | Inferred attribute types and stringified external node IDs. Convert before loading into Helios Web or CLI |

## Open a file in the app

[Download the Iris embedding](../../assets/umap/iris-embedding.zxnet), then [open it in Helios](../../getting-started/open-a-network.md). The graph contains 150 flowers. Explore how its stored coordinates and species labels are used in the [Iris showcase](../../showcases/iris-neighborhoods.md).

The app can open and save native Helios formats, GML, and plain GT, and it can open compressed GT. For Node-link JSON, use Helios Network to convert the graph to ZXNet or pass the imported network directly to a Helios Web view.

## Save the graph or save the view with it

A graph file stores things such as your nodes, edges, labels, weights, and coordinates attached as graph attributes. A Helios view includes the camera, visual mappings, filters, and other settings you set while exploring. Helios Web can pack its portable view state into ZXNet, BXNet, or XNet. GML, GT, and Node-link JSON are for graph exchange.

To save from an app you are building, see [Save a view and resume a session](../advanced/sessions.md). To write files in scripts, use each format's round-trip example, with JavaScript, Python, C, and CLI usage below it.

## API reference

[Supported network formats](../../api/helios-web/NetworkFormat.md) · [Loading a network](../../api/helios-web/Helios.md#method-loadnetwork) · [Graph serialization in C](../../api/helios-network-native-c/section-serialization.md)
