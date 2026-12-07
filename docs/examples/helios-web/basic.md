# Draw a graph

Connect four nodes with three edges. The node at the junction has three neighbors. Drag the background to pan or scroll to zoom.

```javascript sidecode title="Draw four connected nodes" height=420
//@BODY helios_web_basic_rendering
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [b, d]]);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
```

The example supplies `container`, the element where Helios draws. In your own page, pass a DOM element with a width and height.

Next, [give these nodes names and sizes](attributes-mappers.md).
