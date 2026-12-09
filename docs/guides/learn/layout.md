# Position nodes with a layout

A layout assigns coordinates to nodes. It determines where you see each node, while edges still join the same endpoints. Use a force layout to explore relationships when you only have topology. Supply coordinates when position represents something specific, such as geography or a fitted embedding.

## Setup

The examples draw the same four-page website as a directed network. **Header** supplies the data and the preview controls. You can compare a force layout and fixed coordinates while keeping the links the same.

## Pause and resume a force layout

A force layout updates positions as it runs. Use **Pause force layout** to hold the current positions, then use **Resume force layout** to let the nodes move again. You can still pan and zoom with the layout paused.

```javascript sidecode title="Pause a running layout" height=390
//@HEADER learn_layout_pause_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [home, guide, api, faq] = network.addNodes(4);
network.addEdges([[home, guide], [guide, api], [guide, faq], [faq, home]]);
network.nodeAttribute('name', ['Home', 'Guide', 'API', 'FAQ']);

const helios = new Helios(network, { container, mode: '2d', quickControls: false });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.legends({ enabled: false });
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });

container.style.position = 'relative';
const toggle = document.createElement('button');
toggle.className = 'helios-export-download';
toggle.textContent = 'Pause force layout';
container.append(toggle);

//@BODY learn_layout_pause
let running = true;
toggle.addEventListener('click', () => {
  if (running) helios.stopLayout();
  else helios.startLayout();
  running = !running;
  toggle.textContent = running ? 'Pause force layout' : 'Resume force layout';
});
```

## Preserve coordinates with a static layout

A static layout uses the coordinates supplied on the network. The example starts from the same web-page links. Change API's vertical coordinate from `48` to `85` and run again. The API node moves farther from FAQ, and its link to Guide remains.

```javascript sidecode title="Draw at supplied coordinates" height=390
//@HEADER learn_layout_static_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [home, guide, api, faq] = network.addNodes(4);
network.addEdges([[home, guide], [guide, api], [guide, faq], [faq, home]]);
network.nodeAttribute('name', ['Home', 'Guide', 'API', 'FAQ']);

async function prepareView(helios) {
  registerCleanup(() => helios.destroy());
  await helios.ready;
  helios.legends({ enabled: false });
  helios.frameNetwork({ animate: false });
  helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
}

//@BODY learn_layout_static
network.nodeAttribute('_helios_visuals_position', [
  [-85, 0, 0], [0, 0, 0], [80, 48, 0], [80, -48, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
await prepareView(helios);
```

The position attribute has three components per node. In 2D, use `0` for the third component. Call `frameNetwork` to fit the resulting arrangement into the view.

## Choose how position should behave

| Use case | Layout choice |
| --- | --- |
| Explore a network where only links are known | Start with a force layout. Pause it before inspecting a dense junction. |
| Reproduce a diagram exactly | Use a static layout with the diagram coordinates. Frame the result once. |
| Compare two variants of the same graph | Use fixed coordinates if you need to separate changes in edges from movement. |
| Visualize coordinates calculated from measurements | Load the fitted positions, then use a static layout. |

### Tune spacing in a live layout

In the GPU force layout, `kAttraction` draws linked nodes together and `kRepulsion` spreads nearby nodes apart. Start with the defaults and change one at a time. If the layout has settled, reheat it to see how the new forces behave from the current positions. The [force tuning guide](../advanced/layout.md) has a live comparison and shows how to configure cooling.

Pan, zoom and `frameNetwork` adjust the camera. They leave the layout coordinates available for export and later use.

Try changing the repulsion from 2.5 to 1 in this example. The simulation starts from the same website network. Inspect the gap between the two pages connected to Guide.

```javascript sidecode title="Spread pages with stronger repulsion" height=390
//@REF HEADER learn_layout_static_setup
//@BODY learn_layout_repulsion
const helios = new Helios(network, {
  container, mode: '2d',
  layout: { type: 'gpu-force', options: { kAttraction: 0.62, kRepulsion: 2.5 } },
});
await prepareView(helios);
```

For coordinates computed from a dataset, continue with [UMAP embeddings](../embeddings/umap.md). Next in this guide, [map data to size](mapping-basics.md).
