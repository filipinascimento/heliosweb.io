# Fixed and live UMAP views

## Inspect a fitted embedding

Each dot below is one of 150 iris flowers. Python fitted the embedding from four standardized measurements. The browser reads the saved coordinates. Blue points are setosa, orange are versicolor and green are virginica. Toggle the neighborhood edges to see which flowers UMAP connected.

```javascript sidecode title="Inspect the iris embedding" console=true height=420
//@BODY umap_fixed_embedding
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const file = await fetch('/docs/assets/umap/iris-embedding.zxnet');
const graph = await HeliosNetwork.fromZXNet(file);
graph.categorizeNodeAttribute('species');
const colors = { setosa: '#4584c4', versicolor: '#d98545', virginica: '#4a997a' };
const { entries } = graph.getNodeAttributeCategoryDictionary('species');
container.style.position = 'relative';
const view = new Helios(graph, {
  container, mode: '2d', layout: { type: 'static' }, ui: false, quickControls: false,
});
await view.ready;
view.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'species',
  domain: entries.map(e => e.id), range: entries.map(e => colors[e.label]),
});
view.nodeSizeScale(0.08);
view.edgeOpacityScale(0);
view.frameNetwork({ animate: false });

view.legends(false);
const label = document.createElement('label');
label.style.cssText = 'position:absolute;top:8px;left:8px;z-index:5;background:Canvas;color:CanvasText;padding:5px';
const edges = document.createElement('input');
edges.type = 'checkbox';
edges.onchange = () => view.edgeOpacityScale(edges.checked ? 0.35 : 0);
label.append(edges, ' Show neighborhood edges');
container.append(label);
```

[Recreate the file in Python](../../guides/umap-python.md). The **static** layout keeps the fitted positions. Pan or zoom to inspect one neighborhood.

## Run the layout from the weighted graph

This sample starts with a different file. It contains 200 observations, their weighted neighborhood edges and UMAP parameters. The GPU force layout reads those parameters and computes positions. Color identifies the eight groups that generated the data.

```javascript sidecode title="Explore the weighted UMAP graph" console=true height=440
//@BODY umap_live_graph
import HeliosNetwork from 'helios-network';
import { Helios, colormapToScheme } from 'helios-web';

const file = await fetch('/docs/assets/vendor/helios/assets/umap/gaussian-200.zxnet');
const graph = await HeliosNetwork.fromZXNet(file);
container.style.position = 'relative';
const view = new Helios(graph, {
  container, mode: '2d', layout: { type: 'gpu-force' }, ui: false, quickControls: false,
  labels: { source: 'label' },
});
await view.ready;
view.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'test_cluster',
  domain: [0,1,2,3,4,5,6,7], range: colormapToScheme('category18', 8),
});
view.legends(false);
const button = document.createElement('button');
button.style.cssText = 'position:absolute;top:8px;left:8px;z-index:5';
button.textContent = 'Pause layout';
button.onclick = () => {
  const pause = button.textContent === 'Pause layout';
  if (pause) view.stopLayout();
  else view.startLayout();
  button.textContent = pause ? 'Resume layout' : 'Pause layout';
};
container.append(button);
```

Pause the layout to inspect individual points. For the layout and mapper panels, [open this graph in the full app](https://heliosweb.io/app/?dataset=umap&nodes=200&mode=2d&session=0).
