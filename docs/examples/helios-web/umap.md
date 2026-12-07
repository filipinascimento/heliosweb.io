# Display a fitted embedding

Load the coordinates saved in a ZXNet file and use a static layout to keep them in place. This example draws the 150 points from the [Python guide](../../guides/umap-python.md). The points are close together in the original coordinate system, so it scales their sizes down.

```javascript sidecode title="Keep the fitted coordinates" height=420
//@BODY umap_fixed_embedding
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const file = await fetch('/docs/assets/umap/iris-embedding.zxnet');
const network = await HeliosNetwork.fromZXNet(file);

const helios = new Helios(network, {
  container, mode: '2d', layout: { type: 'static' },
});
await helios.ready;
helios.nodeSizeScale(0.08);
helios.edgeOpacityScale(0);
helios.frameNetwork({ animate: false });
```

## Reveal the neighborhood edges

The file also contains the edges used to fit the embedding. Increase their opacity to see which points are connected. Pan or zoom in either view to inspect a neighborhood.

```javascript sidecode title="Show neighborhood edges" height=420
//@REF BODY umap_fixed_embedding
//@BODY umap_show_edges
helios.edgeOpacityScale(0.35);
```

Next, [compute the positions in the browser](live-umap.md).
