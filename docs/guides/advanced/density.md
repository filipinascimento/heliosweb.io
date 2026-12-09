# See density and compare groups

A density map accumulates a smooth contribution around each point in the current view. It exposes concentrations when drawing individual nodes would hide overlap. This example uses three synthetic clouds. The left and right clouds contain different mixtures of the two groups, and the middle cloud contains equal counts. The sample network links nearby points within each cloud. Its edges are hidden to make the density easier to see.

## Setup

The Header tab builds a static 2D view and writes two numeric membership attributes, one per group. For your own observations, [load a graph with point positions](../learn/network-data.md), then call `helios.density` once the view is ready. The same setup powers all three maps below.

## Start with a count map

With `property: 'Uniform'`, each node contributes equally. The `weight` setting scales the intensity of the whole map. Edit `bandwidth` and run again. A smaller bandwidth exposes local pockets. A larger one merges nearby concentrations. A node attribute can also supply a nonnegative weight for each point.

```javascript sidecode title="Show concentrations of points" height=420
//@HEADER density_points
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const counts = [[95, 16], [48, 48], [22, 72]];
const points = [];
let seed = 38;
function random() {
  seed = (1664525 * seed + 1013904223) >>> 0;
  return seed / 2 ** 32;
}
for (const [cloud, groups] of counts.entries()) {
  for (const [group, count] of groups.entries()) {
    for (let i = 0; i < count; i++) {
      const x = (random() + random() + random() - 1.5) * 43;
      const y = (random() + random() + random() - 1.5) * 52;
      points.push({ position: [(cloud - 1) * 75 + x, y, 0], group });
    }
  }
}
const ids = network.addNodes(points.length);
const cloudOffsets = [0, 1, 2].map(cloud => counts.slice(0, cloud)
  .reduce((sum, [a, b]) => sum + a + b, 0));
const edges = [];
for (let i = 0; i < counts.length; i++) {
  const start = cloudOffsets[i];
  const end = cloudOffsets[i + 1] ?? points.length;
  for (let a = start; a < end; a++) {
    const [ax, ay] = points[a].position;
    for (let b = start; b < a; b++) {
      const [bx, by] = points[b].position;
      if (Math.hypot(ax - bx, ay - by) < 8) edges.push([ids[a], ids[b]]);
    }
  }
}
network.addEdges(edges);
network.nodeAttribute('_helios_visuals_position', points.map(p => p.position), {
  type: 'float', dimension: 3,
});
network.nodeAttribute('Group A', points.map(p => p.group === 0 ? 1 : 0));
network.nodeAttribute('Group B', points.map(p => p.group === 1 ? 1 : 0));

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.edgeOpacityScale(0);
helios.nodeSizeScale(0.35).nodeOpacityScale(0.28);
helios.frameNetwork({ animate: false });
//@BODY density_count
helios.density({ enabled: true, property: 'Uniform', bandwidth: 10, weight: 25, qualityScale: 0.45 });
```

## Compare absolute concentration

Set two attributes to compare. Each group's indicator is 1 for a member and 0 for every other point. With these settings, difference uses B minus A, so the A-rich left cloud falls on the negative side of the scale. The center mixes the groups, so much of that area nearly cancels. Set `normalizeVs: true` to compare the groups after scaling their total weights separately.

```javascript sidecode title="Subtract one group from the other" height=420
//@REF HEADER density_points
//@REF BODY density_count
//@BODY density_difference
helios.density({
  property: 'Group A',
  compareProperty: 'Group B',
  comparisonMode: 'difference',
  normalizeVs: false,
});
```

## Compare relative concentration with a log ratio

Log ratio first normalizes each group's weights by its total. Then at each pixel it computes the natural log of the primary density divided by the comparison density, adding `epsilon` (0.0001 here) to each density so the ratio stays finite when either group is absent. With A as the primary density, the A-rich left cloud now falls on the positive side of the scale. Equal local densities yield zero, a 2-to-1 ratio yields about +0.69, and reversing the groups flips the signs.

With A and B as the two possible classes, the density ratio estimates how the local A-to-B odds compare with the overall A-to-B odds. The field is smoothed and regularized. An area can favor B relative to that baseline even if it has equal counts of A and B because A is more common overall in this example. The color scale runs from −2 to +2. The low-support correction fades areas with little combined density. Change `bandwidth` and compare how the boundaries move.

```javascript sidecode title="Compare against the overall group mix" height=420
//@REF HEADER density_points
//@REF BODY density_count
//@REF BODY density_difference
//@BODY density_log_ratio
helios.density({
  comparisonMode: 'logRatio',
  logRatioRange: 2,
  epsilon: 0.0001,
  logRatioSupportCorrection: true,
});
```

In the app, open **Mappers → Density** to choose the primary property, comparison property, and comparison mode. Compare at the same zoom when using screen-space bandwidth. A density contrast describes where groups fall in the displayed view. To assess a pattern quantitatively, go back to the underlying observations and sample sizes.

## API reference

[Density options](../../api/helios-web/Helios.md#method-density) · [Comparison modes](../../api/helios-web/DensityComparisonMode.md)
