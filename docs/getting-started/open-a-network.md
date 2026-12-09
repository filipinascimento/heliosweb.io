# Open your network

Use your own graph file or [download the Iris embedding](../assets/umap/iris-embedding.zxnet) to try the steps with 150 flowers.

1. [Launch Helios](https://heliosweb.io/app/).
2. Open the **Data** panel and choose **Load**. Select the file and confirm the replacement if prompted. Helios accepts ZXNet, BXNet, XNet, GML, GT, and GT.ZST. For Node-link JSON, [convert the file first](../guides/data-formats/node-link-json.md#cli).
3. Drag the background to pan or scroll to zoom. Hover over a node to read its label when one is configured. Use **Labels** to choose an attribute as the label source. In the Iris file, choose `species` to identify the flowers.
4. Open **Mappers** to choose the attribute that supplies node color or size. To take the graph and its view settings with you, return to **Data**, choose **ZXNET**, and click **Save**.

See [Choose a graph file format](../guides/data-formats/index.md) if you need to exchange files with another tool. To build the view into your own site, continue to [Build your first network](../guides/index.md).

## API reference

[Loading a network file](../api/helios-web/Helios.md#method-loadnetwork) · [Supported network formats](../api/helios-web/NetworkFormat.md)
