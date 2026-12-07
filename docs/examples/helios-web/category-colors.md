# Color nodes by category

In this small food web, each link goes from food to consumer. Use one color for plants (group 0) and another for animals (group 1). Try changing the plant color in `range`. Grass and clover change together.

```javascript sidecode title="Map group IDs to colors" height=420
//@BODY category_colors
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [grass, clover, rabbit, vole, fox] = network.addNodes(5);
network.addEdges([[grass, rabbit], [clover, rabbit], [grass, vole], [rabbit, fox], [vole, fox]]);
network.nodeAttribute('name', ['Grass', 'Clover', 'Rabbit', 'Vole', 'Fox']);
network.nodeAttribute('group', [0, 0, 1, 1, 1]);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
helios.labels({ mode: 'auto', source: 'name' });
helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'group',
  domain: [0, 1], range: ['#43835c', '#e79442'],
});
```

## Select a group from the legend

Helios draws a legend from the color mapper. Set its click action to `select`, then click the entry for group 0. Grass and clover become selected.

```javascript sidecode title="Select a category" height=420
//@REF BODY category_colors
//@BODY category_legend
helios.legends({ legendClickAction: 'select' });
```

## Use category names from a file

If the group column contains strings, convert it to a category attribute. The dictionary pairs each stored ID with its text label. Choose the color by label so the palette still works when the data arrives in a different order.

```javascript sidecode title="Map a text category" height=420
//@REF BODY category_colors
//@BODY named_categories
network.nodeAttribute('kind', ['Plant', 'Plant', 'Animal', 'Animal', 'Animal']);
network.categorizeNodeAttribute('kind');
const { entries } = network.getNodeAttributeCategoryDictionary('kind');
const colors = { Plant: '#43835c', Animal: '#e79442' };

helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'kind',
  domain: entries.map(entry => entry.id),
  range: entries.map(entry => colors[entry.label]),
});
```

Next, [select a node and show its name](interaction-labels.md).
