# Map label appearance

In this trail map, make busier junctions easier to find. The name supplies the text and the visits attribute controls its size. Change the upper end of the font-size range to see it affect Camp first.

```javascript sidecode title="Size trail names by visits" height=420
//@BODY mapped_labels
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [gate, ridge, camp] = network.addNodes(3);
network.addEdges([[gate, ridge], [ridge, camp]]);
network.nodeAttribute('name', ['Gate', 'Ridge', 'Camp']);
network.nodeAttribute('visits', [10, 25, 50]);
network.nodeAttribute('overnight', [0, 0, 1]);
network.nodeAttribute('_helios_visuals_position', [
  [-75, -35, 0], [0, 35, 0], [75, -35, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
await helios.ready;
helios.frameNetwork({ animate: false });
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
helios.labelMapper.channel('size').from('visits').linear([10, 50], [12, 26]).done();
```

## Give overnight stops their own style

Use a categorical mapping to draw Camp in bold italics. The mapper sets the font before Helios measures the text and places the labels.

```javascript sidecode title="Mark overnight stops in bold italics" height=420
//@REF BODY mapped_labels
//@BODY mapped_label_fonts
helios.labelMapper.channel('weight').from('overnight')
  .categorical([0, 1], [400, 700]).done();
helios.labelMapper.channel('style').from('overnight')
  .categorical([0, 1], ['normal', 'italic']).done();
```

## Follow the node palette and keep an outline

Use the mapped node color as the label fill. Give the letters a contrasting outline so that both light and dark fills remain legible. Light text gets a black outline and dark text gets a white one.

```javascript sidecode title="Match the text to the node color" height=420
//@REF BODY mapped_labels
//@REF BODY mapped_label_fonts
//@BODY mapped_label_contrast
helios.nodeMapper.channel('color').from('overnight')
  .categorical([0, 1], ['#165351', '#efb53f']).done();
helios.labelMapper.channel('color').from('color').passthrough().done();
helios.labelMapper.channel('outline').constant(2).done();
helios.labelMapper.channel('outlineColor').constant('auto-contrast').done();
```

In **Mappers → Labels**, choose a channel and assign an attribute or a fixed value. Text and outline color also offer **Node color**, which inherits the node fill and its opacity. For an opaque black or white outline based on the final text fill, choose **Contrast with text color**. A hover or selection style can change the fill before the contrast is computed. An explicit outline from a state style takes precedence.

To key text color directly to an attribute, use a categorical or continuous color mapping and enable its legend with `helios.legends({ enabled: true, showLabelColor: true })`. Choose **Label settings** and apply, or set `.constant(null).done()` on a channel, to return to the shared label style. These appearance settings work independently of label visibility and the text source, and carry through to PNG and SVG.

Next, [find and frame matching nodes](find-nodes.md) or [export these styles in an editable figure](persistence-export.md#export-editable-svg).
