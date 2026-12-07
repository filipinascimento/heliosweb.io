# Name and size nodes

## Label from an attribute

Start with the [four-node graph](basic.md). Add a string for each node, in creation order. Set the label source to the name of that attribute.

```javascript sidecode title="Read labels from a node attribute" height=420
//@BODY helios_web_loading_building
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [b, d]]);
network.nodeAttribute('name', ['A', 'B', 'C', 'D']);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
helios.labels({ mode: 'auto', source: 'name' });
```

## Map a number to size

Keep the names and edges. Add a score for each node and map it to size. B has the highest score and should be the largest. Change D’s score to `9` and run the example again.

```javascript sidecode title="Map score to node size" height=420
//@REF BODY helios_web_loading_building
//@BODY helios_web_mappers_legends
network.nodeAttribute('score', [2, 9, 5, 3]);
helios.behavior.mappers.setChannelConfig('node', 'size', {
  type: 'linear', attributes: 'score',
  domain: [2, 9], range: [4, 12],
});
```

The domain gives the data values at the two ends of the size range.

## Map an edge attribute

Keep the node sizes. Give the three edges a weight in the order they were added. The edge from B to D gets the greatest width.

```javascript sidecode title="Map weight to edge width" height=420
//@REF BODY helios_web_loading_building
//@REF BODY helios_web_mappers_legends
//@BODY edge_width
network.edgeAttribute('weight', [1, 2, 3]);
helios.behavior.mappers.setChannelConfig('edge', 'width', {
  type: 'linear', attributes: 'weight', domain: [1, 3], range: [1, 4],
});
```

Next, [use color for categories](category-colors.md).
