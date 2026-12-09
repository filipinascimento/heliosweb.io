# Explore a UMAP embedding

Watch 150 iris flowers settle into a two-dimensional layout. Each point is one specimen. Its position comes from four measurements, and its color identifies the species. Click a flower to see its name, or turn on **Show neighbor links** to inspect its neighborhood. Choose **Refit layout** to start the same graph from fresh positions.

<iframe class="iris-live-example" src="/docs/assets/umap/live.html" title="Live UMAP of 150 iris specimens"></iframe>

[Open the live example on its own](../../assets/umap/live.html)

## From measurements to neighbors

The four inputs are sepal length, sepal width, petal length, and petal width. Each column was standardized before computing neighborhoods. Species names were left out of the fit. Look for the setosa group, then inspect the area where versicolor and virginica meet. [Fisher’s Iris dataset, UCI Machine Learning Repository](https://doi.org/10.24432/C56C76). [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

UMAP first builds a weighted neighborhood graph from the feature matrix. An edge weight expresses how strongly the two rows are connected in that graph. A layout then gives each point coordinates in two dimensions. Start with close neighbors when interpreting the picture. The distances between separated clusters depend heavily on the layout.

## Setup

The examples are ready to run. To use an export locally, [set up Helios Web](../installation.md), serve the ZXNet file alongside your page, and load it with Helios Network. The Header tab contains the shared file loader. The first few bodies run a fresh layout or add one way to read it.

--8<-- "umap.html"

## Run the weighted graph in the browser

This file holds neighborhood connections and metadata for the UMAP force model. Helios computes positions in the browser while you pan or zoom. The edges are hidden initially so you can see the point cloud form. Use **Pause layout** on the canvas to hold it still.

```javascript sidecode title="Run a UMAP layout from neighborhood weights" height=420
//@HEADER iris_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

async function loadIris(filename) {
  const response = await fetch('/docs/assets/umap/' + filename);
  if (!response.ok) throw new Error('Could not load the Iris ZXNet file.');
  const network = await HeliosNetwork.fromZXNet(response);
  const labels = Array.from({ length: network.nodeCount }, (_, id) =>
    network.getNodeStringAttribute('species', id) + ' · sample ' + (id + 1));
  network.nodeAttribute('label', labels);
  return network;
}
//@BODY iris_live
const network = await loadIris('iris-neighbors.zxnet');
const helios = new Helios(network, {
  container, mode: '2d', layout: { type: 'gpu-force' },
});
registerCleanup(() => helios.destroy());
await helios.ready;
helios.edgeOpacityScale(0);
```

## Compare the species after the fit

Map the `species` attribute to color. `categorizeNodeAttribute` gives each name a category ID. Build the palette from the dictionary so the colors stay tied to names even if the IDs change. Open the **Header** tab to see how the names and colors are paired. Look for the relatively separate setosa group and the places where versicolor and virginica are near one another. Color provides a separate observation you can compare with the layout.

```javascript sidecode title="Color the live UMAP by species" height=420
//@REF HEADER iris_setup
//@REF BODY iris_live
//@HEADER iris_palette
function applySpeciesColors(helios, network, colors) {
  network.categorizeNodeAttribute('species');
  const { entries } = network.getNodeAttributeCategoryDictionary('species');
  helios.nodeMapper.channel('color').from('species')
    .categorical(entries.map(entry => entry.id), entries.map(entry => colors[entry.label]))
    .done();
  helios.legends({ legendClickAction: 'select' });
}
const speciesColors = { setosa: '#168476', versicolor: '#c26815', virginica: '#6452a3' };
//@BODY iris_species
applySpeciesColors(helios, network, speciesColors);
```

## Identify a point and inspect its connections

Click a point to keep its species and sample number visible. Reveal faint edges and let the selection emphasize the selected sample’s neighbors. Inspect a point where two colors mix and see which samples the graph connects to it.

```javascript sidecode title="Read a selected point and its neighbor links" height=420
//@REF HEADER iris_setup
//@REF BODY iris_live
//@REF HEADER iris_palette
//@REF BODY iris_species
//@BODY iris_neighbors
helios.labels({ mode: 'selected-only', source: 'label', minScreenRadiusPx: 0 });
helios.behavior.selection.update({ selectedConnectedEdges: true });
helios.edgeOpacityScale(0.22);
```

## Keep coordinates from a Python fit

Switch to a file with precomputed positions and choose a static layout. Pan, zoom, and select points while the fitted coordinates stay in place. Use this for a published figure or a comparison where every reader should see the same arrangement. The live and fixed exports start from the same standardized measurements and UMAP settings, and their respective pipelines can produce slightly different neighbor edges and positions.

```javascript sidecode title="Display saved UMAP coordinates" height=420
//@REF HEADER iris_setup
//@REF HEADER iris_palette
//@BODY iris_fixed
const network = await loadIris('iris-embedding.zxnet');
const helios = new Helios(network, {
  container, mode: '2d', layout: { type: 'static' },
});
registerCleanup(() => helios.destroy());
await helios.ready;
applySpeciesColors(helios, network, speciesColors);
helios.nodeSizeScale(0.08);
helios.edgeOpacityScale(0.22);
helios.labels({ mode: 'selected-only', source: 'label', minScreenRadiusPx: 0 });
helios.frameNetwork({ animate: false });
```

## Export your own measurements

Use [the Python recipe](../umap-python.md) with a numeric matrix containing one row per observation. Use `fit_network` when Python should compute the final coordinates and `fit_graph_network` when the browser should compute the layout from exported weights. The latter sets the `umap` network flag and includes the edge weights in `umap_weight`. Keep display labels as attributes alongside the features that participate in the fit.

For the examples above, the inputs were the corrected Iris measurements as distributed by scikit-learn. Both exports used two dimensions, 15 neighbors, minimum distance 0.1, and seed 42. [Download the fitted coordinates](../../assets/umap/iris-embedding.zxnet) or [download the neighborhood graph](../../assets/umap/iris-neighbors.zxnet). The graph-only export used Helios Network 0.12.1 with `compatibility_layout=True`. Change the distance metric or neighborhood size in Python to change which rows count as neighbors.

For an example with text data, see the [Helios embedding example on GitHub](https://github.com/filipinascimento/helios-embedding-example). Its Python script turns sentence embeddings into a weighted neighborhood graph that Helios Web lays out in the browser.

## API reference

[Building UMAP networks in Python](../../api/helios-network-python/HeliosUMAP.md) · [Fixed coordinates](../../api/helios-web/StaticLayout.md) · [Live force layout](../../api/helios-web/GpuForceLayout.md)
