# Inspect neighborhoods in an Iris embedding

Each point is one of 150 iris flowers. Color records its known species. Position comes from a UMAP embedding of four sepal and petal measurements. Look for the boundary between *versicolor* and *virginica*, then turn on **Show neighborhood edges** to see which samples the input graph connects.

```javascript sidecode title="Compare species and UMAP neighborhood edges" height=460
//@HEADER iris_neighborhood_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const file = await fetch('/docs/assets/umap/iris-embedding.zxnet', { signal: context.signal });
if (!file.ok) throw new Error('Could not load the Iris embedding');
const network = await HeliosNetwork.fromZXNet(file);
const helios = new Helios(network, { container, ui: false, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.background([0.035, 0.07, 0.12, 1]);
helios.nodeSizeScale(0.035);
helios.frameNetwork({ animate: false, paddingRatio: 0.11 });

container.style.position = 'relative';
const controls = document.createElement('label');
controls.style.cssText = 'position:absolute;top:1rem;left:1rem;z-index:5;display:flex;gap:.45rem;align-items:center;padding:.4rem .65rem;border-radius:.35rem;background:#162c44;color:#f1f7ff;font:14px system-ui';
const showEdges = document.createElement('input');
showEdges.type = 'checkbox';
showEdges.autocomplete = 'off';
controls.append(showEdges, 'Show neighborhood edges');
container.append(controls);

//@BODY iris_neighborhood_showcase
// Species is a recorded class. It was attached after fitting the embedding.
network.categorizeNodeAttribute('species');
const { entries } = network.getNodeAttributeCategoryDictionary('species');
const colors = { setosa: '#60a5fa', versicolor: '#fbbf24', virginica: '#f472b6' };
helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'species',
  domain: entries.map(entry => entry.id),
  range: entries.map(entry => colors[entry.label]),
});
helios.legends({ placements: { nodeColor: 'bottom-left' } });

// Change edge visibility while retaining the fitted positions and graph.
helios.edgeOpacityScale(0);
showEdges.addEventListener('change', () => {
  helios.edgeOpacityScale(showEdges.checked ? 0.4 : 0);
});
```

Setosa sits apart from the other species in this view. A visible edge identifies a connection in the input graph. Pairs that are close on screen can also appear close because the embedding compresses four measurements into two coordinates.

To watch the same flowers arrange themselves from neighborhood weights, try the [live Iris UMAP](../guides/embeddings/umap.md). To build a ZXNet file from your own feature matrix, follow the [Python UMAP guide](../guides/umap-python.md).

Data from R. A. Fisher (1936), via scikit-learn. Helios fits the embedding, exports its weighted neighborhood graph, and adds the species labels to ZXNet. [Iris dataset](https://doi.org/10.24432/C56C76) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
