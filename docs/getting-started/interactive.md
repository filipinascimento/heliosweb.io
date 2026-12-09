# Your first graph

Create a network, add its edges, and pass it to Helios. Try changing the last edge from `[b, d]` to `[c, d]`. Which node is now at the end of the chain?

```javascript sidecode title="Draw your first graph" height=420
//@BODY helios_web_first_visual_graph
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [b, d]]);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
```

The example supplies `container`, the element where Helios draws. In your own page, pass a DOM element with a width and height. [Set up your own page](../guides/installation.md) or [add attributes to this graph](../examples/helios-web/attributes-mappers.md).

## API reference

[HeliosNetwork](../api/helios-network-js-wasm/HeliosNetwork.md) · [Camera and view](../api/helios-web/Helios.md#api-camera-and-view)
