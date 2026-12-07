# Color nodes by category

Use the same four nodes. Give each one a group and assign a color to each group ID. A and C share a color. Change C’s group from `0` to `1` and rerun.

```javascript sidecode title="Map group IDs to colors" height=420
//@BODY category_colors
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [b, d]]);
network.nodeAttribute('group', [0, 1, 0, 1]);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'group',
  domain: [0, 1], range: ['#3478b5', '#e79442'],
});
```

## Select a group from the legend

Helios draws a legend from the color mapper. Set its click action to `select`, then click the entry for group 0. Both nodes in that group become selected.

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
network.nodeAttribute('kind', ['One', 'Two', 'One', 'Two']);
network.categorizeNodeAttribute('kind');
const { entries } = network.getNodeAttributeCategoryDictionary('kind');
const colors = { One: '#3478b5', Two: '#e79442' };

helios.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'kind',
  domain: entries.map(entry => entry.id),
  range: entries.map(entry => colors[entry.label]),
});
```

Next, [select a node and show its name](interaction-labels.md).
