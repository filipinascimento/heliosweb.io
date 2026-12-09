# Show where nodes concentrate

A density overlay adds a smooth field to the view. Each visible node contributes around its position. `weightScale` sets the color intensity of the resulting field. Use the field when points overlap and you want to see where they concentrate. This example uses two groups of connected sampling stations. The group on the left contains more stations.

## Setup

The sample network has two groups of sampling stations in a static 2D layout. **Header** creates their coordinates, links and sample counts. The Body configures the density overlay.

## See where stations concentrate

`bandwidth` controls how broadly each point contributes. Try reducing it from 28 to 12 to separate nearby hotspots, then increase it to 50 to see small areas merge.

```javascript sidecode title="Show concentrations of sampling stations" height=390
//@HEADER learn_density_count_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const stations = network.addNodes(90);
const links = Array.from(stations.slice(1), (station, index) => [stations[index], station]);
network.addEdges(links.filter(([, station]) => station !== stations[60]));
const positions = Array.from({ length: 90 }, (_, index) => {
  const angle = index * 2.39996;
  const radius = 7 * Math.sqrt(index % 60);
  const center = index < 60 ? -77 : 77;
  return [center + radius * Math.cos(angle), radius * Math.sin(angle), 0];
});
network.nodeAttribute('_helios_visuals_position', positions, { type: 'float', dimension: 3 });
network.nodeAttribute('samples', positions.map((_, index) => index < 60 ? 1 : 6));
network.nodeAttribute('west', positions.map((_, index) => Number(index < 60)));
network.nodeAttribute('east', positions.map((_, index) => Number(index >= 60)));

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.legends({ showNodeColor: false, showDensity: true });
helios.frameNetwork({ animate: false });

helios.nodeMapper.channel('size').constant(2).done();
helios.nodeMapper.channel('color').constant('#354455').done();
helios.edgeOpacityScale(0.08);

//@BODY learn_density_count
helios.density({ enabled: true, bandwidth: 28, weightScale: 3, colormap: 'interpolateViridis' });
```

## Weight the field by a node attribute

Every station on the right collected six samples, while every station on the left collected one. Set `property` to `samples` to see where sampling effort concentrates. Compare this field with the unweighted view.

```javascript sidecode title="Weight density by sample count" height=390
//@REF HEADER learn_density_count_setup
//@BODY learn_density_weight
helios.density({ enabled: true, bandwidth: 28, property: 'samples', weightScale: 3, colormap: 'interpolateViridis' });
```

## Compare two measurements

One weighted field answers where a single quantity concentrates. When you have two attributes, compare their fields with `compareProperty`. Difference compares accumulated weights. Normalize each group first when you want to compare spatial patterns independently of total weight. A log-ratio map can show which group is more concentrated relative to its overall prevalence.

For example, compare weekday and weekend counts from the same set of stations. Use equivalent measurement windows if the size of the difference should represent a change in total activity. The [density comparison guide](../advanced/density.md) shows the same data as counts, differences and log ratios.

Here the two attributes describe station membership. The log ratio compares each side with the groups’ overall mix. Swap the properties to flip the sign of the ratio. The color scale runs from −2 to +2, with zero where the two local densities are equal. Areas with little support fade.

```javascript sidecode title="Compare the eastern and western station fields" height=390
//@REF HEADER learn_density_count_setup
//@BODY learn_density_compare
helios.density({
  enabled: true, bandwidth: 28, weightScale: 5,
  property: 'west', compareProperty: 'east',
  comparisonMode: 'logRatio',
  logRatioRange: 2,
  epsilon: 0.0001,
  logRatioSupportCorrection: true,
});
```

Density follows the current view. In the app, open **Mappers → Density** for the weight attribute and color scale. To preserve the rendered density in a figure, use [PNG or hybrid SVG](export.md).

## API reference

[Density options](../../api/helios-web/Helios.md#method-density) · [Comparison modes](../../api/helios-web/DensityComparisonMode.md)
