# Name and size nodes

## Label from an attribute

Use the same `addNodes` and `addEdges` calls as in [Draw a graph](basic.md). Here each node is a web page and each edge is a link. Give the pages names in creation order.

```javascript sidecode title="Read labels from a node attribute" height=420
//@BODY helios_web_loading_building
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [home, guide, api, faq] = network.addNodes(4);
network.addEdges([[home, guide], [guide, api], [guide, faq], [faq, home]]);
network.nodeAttribute('name', ['Home', 'Guide', 'API', 'FAQ']);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
helios.labels({ mode: 'auto', source: 'name' });
```

## Map a number to size

Which page gets the most visits? Give each page a sample visit count and map it to size. Guide starts out largest. Change FAQ’s count from 30 to 90 and run it again.

```javascript sidecode title="Map visits to node size" height=420
//@REF BODY helios_web_loading_building
//@BODY helios_web_mappers_legends
network.nodeAttribute('visits', [20, 90, 50, 30]);
helios.behavior.mappers.setChannelConfig('node', 'size', {
  type: 'linear', attributes: 'visits',
  domain: [20, 90], range: [4, 12],
});
```

The domain gives the data values at the two ends of the size range.

## Map an edge attribute

Keep the node sizes. Give each link a click count in the order it was added. The most-used link, from Guide to FAQ, gets the greatest width.

```javascript sidecode title="Map clicks to edge width" height=420
//@REF BODY helios_web_loading_building
//@REF BODY helios_web_mappers_legends
//@BODY edge_width
network.edgeAttribute('clicks', [5, 10, 15, 5]);
helios.behavior.mappers.setChannelConfig('edge', 'width', {
  type: 'linear', attributes: 'clicks', domain: [5, 15], range: [1, 4],
});
```

## Read visual values from node endpoints

Edges inherit node colors by default. To color the entire edge from its source, call `helios.edgeMapper.channel('color').nodeAttribute('color', 'source').done()`. Pass `'destination'` for the target or `'both'` to sample each endpoint. The renderer reads inherited color, width, opacity, and endpoint size from node storage. For a custom color source, supply a four-component Float node attribute with RGBA values. Width, opacity, and endpoint size take scalar Float attributes.

In the app, the Mappers panel has icons for **Nodes**, **Edges**, **Labels**, and **Density**. Hover over a target or focus it with the keyboard to see its name.

Next, [use color for categories](category-colors.md).
