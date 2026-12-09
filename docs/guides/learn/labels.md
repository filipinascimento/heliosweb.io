# Label nodes for exploration

Choose a node attribute for the text, then decide when names appear. Use automatic labels for a small view where names fit. If many nodes compete for space, start with labels on selected nodes.

## Setup

The trail network has a string `name` attribute. **Header** sets up the view and fixed coordinates. The Body decides when labels appear and how they look.

## Label the selected node

The labels read the `name` attribute on the trail network. Lake starts selected. Click a different place to see its name.

```javascript sidecode title="Label the selected trail junction" height=390
//@HEADER learn_label_selected_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [gate, lake, ridge, falls, camp] = network.addNodes(5);
network.addEdges([[gate, lake], [lake, ridge], [ridge, camp], [lake, falls], [falls, camp]]);
network.nodeAttribute('name', ['Gate', 'Lake', 'Ridge', 'Falls', 'Camp']);
network.nodeAttribute('_helios_visuals_position', [
  [-120, 0, 0], [-55, 0, 0], [0, 45, 0], [0, -45, 0], [85, 0, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.legends({ enabled: false });
helios.frameNetwork({ animate: false });

//@BODY learn_label_selected
helios.labels({ mode: 'selected-only', source: 'name' });
helios.behavior.selection.setNodeSelected(lake, true);
```

## Size automatic labels using an attribute

Set `mode: 'auto'` to let Helios place labels when they fit. The font size below grows with the visit count, making Camp's name the largest. Try reducing the upper size from 24 to 18.

```javascript sidecode title="Give busier junctions larger labels" height=390
//@REF HEADER learn_label_selected_setup
//@BODY learn_label_size
network.nodeAttribute('visits', [10, 30, 20, 25, 60]);
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
helios.labelMapper.channel('size').from('visits').linear([10, 60], [12, 24]).done();
```

## Give hover its own text

A short name can stay legible when selected. Supply a separate attribute for the name plus a field note on hover. Ridge starts selected. Point at Camp to see the overnight note, then move to empty space to return to Ridge’s short label.

```javascript sidecode title="Show field notes on hover" height=390
//@REF HEADER learn_label_selected_setup
//@BODY learn_label_hover_details
network.nodeAttribute('fieldNote', [
  'Gate — trail entrance', 'Lake — two routes', 'Ridge — exposed crossing',
  'Falls — steep descent', 'Camp — overnight stop',
]);
helios.labels({ mode: 'selected-only', source: 'name' });
helios.behavior.selection.setNodeSelected(ridge, true);
helios.behavior.hover.update({ hoverLabel: true, hoverLabelSource: 'fieldNote' });
```

Use the label mapper for appearance channels such as size, weight and color. Longer labels compete for space in automatic mode, so reserve detail for hover or selection when the map gets crowded. See [LabelsBehavior](../../api/helios-web/LabelsBehavior.md) for visibility and style options.

## Carry node colors into labels

Use a passthrough when the label should use the node’s existing fill. A two-pixel outline with automatic contrast keeps light and dark text readable. Give Camp a heavier italic label so the overnight stop also stands out in grayscale.

```javascript sidecode title="Style labels with node colors and contrasting outlines" height=390
//@REF HEADER learn_label_selected_setup
//@BODY learn_label_contrast
network.nodeAttribute('overnight', [0, 0, 0, 0, 1]);
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
helios.nodeMapper.channel('color').from('overnight')
  .categorical([0, 1], ['#165351', '#efb53f']).done();
helios.labelMapper.channel('color').from('color').passthrough().done();
helios.labelMapper.channel('outline').constant(2).done();
helios.labelMapper.channel('outlineColor').constant('auto-contrast').done();
helios.labelMapper.channel('weight').from('overnight')
  .categorical([0, 1], [400, 700]).done();
helios.labelMapper.channel('style').from('overnight')
  .categorical([0, 1], ['normal', 'italic']).done();
```

The label mapper supports `color`, `size`, `weight`, `style`, `outline` and `outlineColor`. Set these channels independently of the text source and visibility mode. In the app, choose **Mappers → Labels** to edit them. Next, [see where nodes concentrate](density.md).
