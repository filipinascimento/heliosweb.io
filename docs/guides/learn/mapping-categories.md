# Map categories to colors and shapes

Use distinct colors for groups such as plants and animals. In this food web, each edge goes from a food source to a consumer. Grass and clover belong to one group. Rabbit, vole, and fox belong to the other.

## Setup

The food web has five nodes and two groups. **Header** creates the network and sets up the labels. Edit the domain or range in **Body** to change the encoding.

## Color each group

A categorical mapper pairs each entry in the domain with the color at the same position in the range. Try replacing the first color. Grass and clover change together.

```javascript sidecode title="Map food-web groups to color" height=390
//@HEADER learn_map_category_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [grass, clover, rabbit, vole, fox] = network.addNodes(5);
network.addEdges([[grass, rabbit], [clover, rabbit], [grass, vole], [rabbit, fox], [vole, fox]]);
network.nodeAttribute('name', ['Grass', 'Clover', 'Rabbit', 'Vole', 'Fox']);
network.nodeAttribute('group', [0, 0, 1, 1, 1]);
network.nodeAttribute('_helios_visuals_position', [
  [-90, 45, 0], [-90, -45, 0], [0, -45, 0], [0, 45, 0], [90, 0, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.frameNetwork({ animate: false });
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });

//@BODY learn_map_category
helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical',
  attributes: 'group',
  domain: [0, 1],
  range: ['#43835c', '#e79442'],
});
```

## Keep a palette tied to category names

When your input contains strings, categorize the attribute and read its dictionary. Build the palette using the dictionary labels so each kind keeps its color if the assigned category IDs change. Click **Plant** in the legend to select both plants.

```javascript sidecode title="Use category names in a clickable legend" height=390
//@REF HEADER learn_map_category_setup
//@BODY learn_map_named_category
network.nodeAttribute('kind', ['Plant', 'Plant', 'Animal', 'Animal', 'Animal']);
network.categorizeNodeAttribute('kind');
const { entries } = network.getNodeAttributeCategoryDictionary('kind');
const colors = { Plant: '#43835c', Animal: '#e79442' };

helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical',
  attributes: 'kind',
  domain: entries.map(entry => entry.id),
  range: entries.map(entry => colors[entry.label]),
});
helios.legends({ legendClickAction: 'select' });
```

## Give groups different shapes

Shape can distinguish plants and animals even when the figure appears in grayscale. Use the group ID from the first example. Set a common color and map plants to diamonds and animals to circles. Try changing `diamond` to `triangle`.

```javascript sidecode title="Distinguish groups by shape" height=390
//@REF HEADER learn_map_category_setup
//@BODY learn_map_category_shape
helios.nodeMapper.channel('color').constant('#427b72').done();
helios.nodeMapper.channel('shape').from('group')
  .categorical([0, 1], ['diamond', 'circle']).done();
```

## Keep a category readable as data changes

Choose the domain order deliberately when the same groups appear across several networks. A numeric code can be convenient on a single graph. A dictionary lets the mapping retain its meaning when a new import gives that group a different code. For a defined fallback, add another map entry for an `Unknown` category, or use `.default(value)` for values outside the domain. An accessible palette and shape pair can carry the same distinction when color is difficult to read.

Use the legend to check that the graph and its key agree. Click a category again to see how the selection responds. To change the legend's behavior, see [LegendsBehavior](../../api/helios-web/LegendsBehavior.md).

Next, [style the connections themselves](mapping-edges.md).
