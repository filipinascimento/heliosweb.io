# Run a live UMAP layout

## Load a weighted graph

Start with a ZXNet file exported by `HeliosUMAP.fit_graph_network`. Each node is an observation, and each edge has a neighborhood weight. The GPU force layout reads the UMAP settings from the file and moves the points in the browser. Pan or zoom while it runs.

```javascript sidecode title="Run the weighted layout" height=420
//@BODY umap_live_graph
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const file = await fetch('/docs/assets/vendor/helios/assets/umap/gaussian-200.zxnet');
const network = await HeliosNetwork.fromZXNet(file);

const helios = new Helios(network, {
  container, mode: '2d', layout: { type: 'gpu-force' },
});
await helios.ready;
```

## Pause to inspect a point

To pause while exploring, press **Pause layout** on the canvas. You can also pause from code. This example pauses when you click the graph. Press **Run layout** to resume, or call `helios.startLayout()` in your own application.

```javascript sidecode title="Pause and resume the layout" height=420
//@REF BODY umap_live_graph
//@BODY umap_live_pause
import { EVENTS } from 'helios-web';

helios.on(EVENTS.GRAPH_CLICK, () => helios.stopLayout());
```

## Identify points

Keep the running layout and use the file’s `label` attribute for names. Click a point to keep its label visible as it moves.

```javascript sidecode title="Label selected points" height=420
//@REF BODY umap_live_graph
//@BODY umap_live_labels
helios.labels({ source: 'label', mode: 'selected-only' });
```

## Compare groups with color

Keep the labels and color the same points by their group ID. The eight colors let you inspect whether observations from the same group have settled near one another. Coloring points leaves the layout weights alone.

```javascript sidecode title="Color the live layout by group" height=420
//@REF BODY umap_live_graph
//@REF BODY umap_live_labels
//@BODY umap_live_groups
import { colormapToScheme } from 'helios-web';

helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'test_cluster',
  domain: [0, 1, 2, 3, 4, 5, 6, 7], range: colormapToScheme('category18', 8),
});
```

To inspect the layout at rest, use the Layout panel in the [full app](https://heliosweb.io/app/?dataset=umap&nodes=200&mode=2d&session=0). To use your own observations, [export a weighted graph in Python](../../guides/umap-python.md#export-a-graph-for-the-live-layout).
