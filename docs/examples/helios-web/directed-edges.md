# Show direction and edge types

In this build pipeline each edge points from a prerequisite to the step that uses it. Add arrowheads to see which way the work flows. Change `Diamond` to `Triangle` or `Bar` to compare heads. The scale controls the arrowhead independently of the shaft width.

```javascript sidecode title="Draw arrows at the destination" height=420
//@BODY directed_edges
import HeliosNetwork from 'helios-network';
import { EdgeArrowHead, EdgeDecoration, Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [build, test, packageStep, deploy] = network.addNodes(4);
network.addEdges([[build, test], [build, packageStep], [test, deploy], [packageStep, deploy]]);
network.nodeAttribute('name', ['Build', 'Test', 'Package', 'Deploy']);
network.nodeAttribute('_helios_visuals_position', [
  [-90, 0, 0], [0, 50, 0], [0, -50, 0], [90, 0, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
await helios.ready;
helios.frameNetwork({ animate: false });
helios.legends({ enabled: false });
helios.behavior.hover.update({ edgeHover: true });
helios.edgeWidthScale(1.6);
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
helios.edgeDecoration(EdgeDecoration.Arrow).edgeArrowHead(EdgeArrowHead.Diamond).edgeArrowScale(1.5);
```

Set `edgeArrowScale(0)` to hide just the heads. In the app, use **Appearance → Edges → Arrowhead** and **Arrowhead Scale**.

## Distinguish required and optional steps

Use a dashed arrow for an optional prerequisite. The four decoration values are `solid`, `dashed`, `arrow`, and `dashed-arrow`. Zoom in to see the dash spacing grow with the projected stroke width. You can pick an edge by its head or a painted dash. The gaps pass the pointer through.

```javascript sidecode title="Map a relationship to solid or dashed arrows" height=420
//@REF BODY directed_edges
//@BODY directed_decoration
network.edgeAttribute('optional', [0, 0, 0, 1]);
helios.edgeMapper.channel('decoration').from('optional')
  .categorical([0, 1], ['arrow', 'dashed-arrow']).default('arrow').done();
```

In **Mappers → Edges → Decoration**, use **Fixed value** for one style or select an edge attribute and assign each category a style. With a numeric attribute, **Ranges** gives each interval its own style. A value equal to an interval boundary starts the next interval. For an attribute that already contains decoration codes, use `.from('styleCode').passthrough().done()`. The codes 0 to 3 correspond to solid, dashed, arrow, and dashed arrow.

## Distinguish the kinds of steps

Use the node shape mapper to mark the two checks in the middle of the workflow. Change `diamond` to `triangle` to try another shape.

```javascript sidecode title="Map node roles to shapes" height=420
//@REF BODY directed_edges
//@REF BODY directed_decoration
//@BODY directed_shapes
network.nodeAttribute('check', [0, 1, 1, 0]);
helios.nodeMapper.channel('shape').from('check')
  .categorical([0, 1], ['circle', 'diamond']).default('circle').done();
```

Choose **Mappers → Nodes → Shape** to set one contour or assign categories and numeric ranges. The options are circle, square, diamond, triangle, cross, star, and wye (Y). Most use the area of the reference circle. The star uses 85% of its equal-area width and height. Arrows use the reference circle radius for trimming regardless of the contour.

In JavaScript you can use strings or named values such as `EdgeArrowHead.Diamond` and `NodeShape.Star`. Use `Object.values(EdgeArrowHead)` to populate an options menu. Named values are also available for routing, label modes, figure export, and other settings.

## Follow one direction on selection

Select Test and mark the connection to Deploy. Change `'outgoing'` to `'incoming'` to emphasize the connection from Build instead. Click any node to trace the next step in the chosen direction.

```javascript sidecode title="Style only outgoing edges from a selection" height=420
//@REF BODY directed_edges
//@REF BODY directed_decoration
//@REF BODY directed_shapes
//@BODY directed_selection
helios.behavior.selection.update({ selectedEdgeDirection: 'outgoing' });
helios.behavior.selection.setNodeSelected(test, true);
```

Next, [separate parallel edges and show loops](parallel-edges-and-loops.md).
