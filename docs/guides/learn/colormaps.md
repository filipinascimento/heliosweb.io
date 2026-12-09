# Choose a colormap

A colormap turns a number into a color. Here each node is a page on a website. Home has 20 visits and Guide has 90. With Viridis, Home takes the dark purple at the start of the ramp and Guide takes the yellow at the end. The other pages fall between them.

## Try the built-in palettes

Pick a smooth ramp to color pages by visit count. Pick a striped swatch to color them by website section. With a striped swatch, Guide and API share a color because both belong to Documentation. Node size still shows visits in either view. Search for `viridis`, `blues`, or a collection such as `cmasher`. The name above the search box is the string to pass to `.colormap()` in your own code.

```javascript sidecode title="Compare colormaps on the same four pages" height=530
//@HEADER learn_palette_explorer_setup
import HeliosNetwork from 'helios-network';
import { Helios, colormaps, colormapToScheme } from 'helios-web';
const { createPaletteExplorer } = await import(
  new URL('/docs/assets/javascripts/colormap-explorer.js', document.baseURI).href
);

const network = await HeliosNetwork.create({ directed: true });
const [home, guide, api, faq] = network.addNodes(4);
network.addEdges([[home, guide], [guide, api], [guide, faq], [faq, home]]);
network.nodeAttribute('name', ['Home', 'Guide', 'API', 'FAQ']);
network.nodeAttribute('visits', [20, 90, 50, 30]);
network.nodeAttribute('section', ['Landing', 'Documentation', 'Documentation', 'Help']);
network.categorizeNodeAttribute('section');
const sections = network.getNodeAttributeCategoryDictionary('section').entries.map(entry => entry.id);
network.nodeAttribute('_helios_visuals_position', [
  [-85, -48, 0], [0, 0, 0], [80, 48, 0], [80, -48, 0],
], { type: 'float', dimension: 3 });

const initial = 'interpolateViridis';
const palettes = Object.assign({}, ...Object.values(colormaps));
const { viewport, list } = createPaletteExplorer(container, colormaps, initial, sections.length);
const helios = new Helios(network, {
  container: viewport, mode: '2d', layout: { type: 'static' }, ui: false, quickControls: false,
});
registerCleanup(() => helios.destroy());
await helios.ready;
helios.nodeMapper.channel('size').from('visits').linear([20, 90], [5, 11]).done();
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
helios.cameraControls({ autoFitPaddingRatio: 0.12 });
helios.frameNetwork({ animate: false });
helios.legends({ showNodeColor: true, showNodeSize: false });

//@BODY learn_palette_explorer
function colorPages(name) {
  if (palettes[name].isScheme) {
    const colors = colormapToScheme(name, sections.length).slice(0, sections.length);
    helios.nodeMapper.channel('color').from('section').categorical(sections, colors).done();
    return;
  }
  helios.nodeMapper.channel('color').from('visits')
    .colormap(name, { domain: [20, 90], clamp: true }).done();
}

colorPages(initial);
list.addEventListener('change', event => colorPages(event.target.value));
```

## Choose a scale for the question

- **How many visits?** Try `interpolateViridis` or `interpolateBlues`. Follow the ramp from low to high in the legend.
- **How far above or below a reference?** Try `interpolateRdBu`. For a change in visits, a domain of `[-50, 50]` puts zero at the middle color.
- **Which group?** Give each category its own swatch. For example, `colormapToScheme('schemeTableau10', 10)` supplies colors for a categorical mapper. See [map categories to colors and shapes](mapping-categories.md).

Compare `interpolateBlues` and `schemeBlues`. The first gives each visit count a position along a blue ramp. The second assigns one blue to each section. In 0.12.0, passing a ColorBrewer scheme such as `schemeBlues` directly to a numeric `.colormap()` can yield invalid RGB values. Use its `interpolateBlues` counterpart for a continuous ramp.

## Find the names in JavaScript

Helios Web 0.12.0 ships 150 continuous ramps and 40 discrete schemes. You can list the exact names from your installed version.

| Collection | Ramps | Schemes | Example names |
| --- | ---: | ---: | --- |
| D3 | 38 | 38 | `interpolateViridis`, `schemeTableau10` |
| CET | 59 | 0 | `CET_L08-NeonBurst` |
| CMasher | 53 | 0 | `cmasher_amber` |
| Helios | 0 | 2 | `category18`, `helios_DualTone18` |

```javascript
import { colormaps } from 'helios-web';

for (const [collection, palettes] of Object.entries(colormaps)) {
  console.log(collection, Object.keys(palettes));
}
```

In Helios Web 0.12.0, use the registered name, including its prefix. For example, D3’s Viridis is `interpolateViridis`. The lookup ignores letter case.

## API reference

[Built-in colormaps](../../api/helios-web/colormaps.md) · [Continuous color scales](../../api/helios-web/createColormapScale.md) · [Categorical palettes](../../api/helios-web/colormapToScheme.md)
