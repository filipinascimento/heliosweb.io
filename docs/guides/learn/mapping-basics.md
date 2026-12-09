# Map data to visual properties

A **mapping** connects a network attribute to something you can see. On a website network, each page is a node and each link is an edge. If a page has a numeric `visits` attribute, you can draw busy pages larger, give them a different color, or do both with the same data.

Read the chain `helios.nodeMapper.channel('size').from('visits')` as “size each node by its visits.” The **channel** is the visual property you want to change. The **source** is the attribute you read. The **scale** tells Helios how to translate values into sizes or colors. To make heavily used links wider, you would use the edge mapper, the width channel, and a traffic attribute stored on the edges.

## Setup

The sample website has one numeric `visits` attribute per page. The examples share a static layout so changes in size and color are easy to compare. The layout and attributes are in **Header**.

## Size nodes by visits

The **domain** is the data interval. The **range** is the corresponding visual interval. This linear scale maps 20 visits to a size of 4 and 90 visits to a size of 12. Pages between those values get an intermediate size. Try reducing the upper size to 8.

```javascript sidecode title="Size pages by visits" height=390
//@HEADER learn_map_size_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [home, guide, api, faq] = network.addNodes(4);
network.addEdges([[home, guide], [guide, api], [guide, faq], [faq, home]]);
network.nodeAttribute('name', ['Home', 'Guide', 'API', 'FAQ']);
network.nodeAttribute('visits', [20, 90, 50, 30]);
network.nodeAttribute('_helios_visuals_position', [
  [-85, 0, 0], [0, 0, 0], [80, 48, 0], [80, -48, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.legends({ showNodeColor: false, showNodeSize: true });
helios.frameNetwork({ animate: false });
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });

//@BODY learn_map_size
helios.behavior.mappers.setChannelConfig('node', 'size', {
  type: 'linear',
  attributes: 'visits',
  domain: [20, 90],
  range: [4, 12],
});
```

## Give every node the same size

A constant mapper is useful when size carries no data. Use the fluent mapper API to give every page a size of 8. Compare this view with the linear example above. The pages have the same connections in both views.

```javascript sidecode title="Set one size for all pages" height=390
//@REF HEADER learn_map_size_setup
//@BODY learn_map_constant
helios.nodeMapper.channel('size').constant(8).done();
```

## Add a second channel with a continuous color scale

Size is useful for comparing a few objects. A sequential color scale works well when you want a consistent node size with lighter and darker values. Here both channels use the same numeric domain. Remove the size mapper in the Body to compare the color scale on its own.

```javascript sidecode title="Color pages with a sequential scale" height=390
//@REF HEADER learn_map_size_setup
//@BODY learn_map_colormap
helios.nodeMapper.channel('color').from('visits')
  .colormap('interpolateViridis', { domain: [20, 90], clamp: true }).done();
helios.nodeMapper.channel('size').from('visits').linear([20, 90], [5, 11]).done();
helios.legends({ showNodeColor: true, showNodeSize: true });
```

Home (20 visits) takes the purple end of Viridis and Guide (90 visits) takes the yellow end. The built-in name is `interpolateViridis`. [Compare all supported colormaps on this network](colormaps.md).

Use the same domain across multiple views when equal values should look equal. Choose [categories](mapping-categories.md) for named groups and [density](density.md) for concentrations of points.

## Turn numeric values into bands

Use a threshold mapper when a change in treatment should happen at a specific value. The boundaries below make Home and FAQ small, API medium, and Guide large. A value equal to a boundary enters the interval on its right. The range has one output per interval, including both open ends.

```javascript sidecode title="Create three traffic bands" height=390
//@REF HEADER learn_map_size_setup
//@BODY learn_map_threshold
helios.nodeMapper.channel('size').from('visits')
  .threshold([40, 80], [5, 8, 12]).default(5).done();
```

For the object and fluent APIs, see [MappersBehavior](../../api/helios-web/MappersBehavior.md) and [Mapper](../../api/helios-web/Mapper.md).

In the app, open **Mappers**, choose **Nodes**, and select a channel such as **Size**. Choose a fixed value or pick an attribute to map.

Next, [color nodes by category](mapping-categories.md).
