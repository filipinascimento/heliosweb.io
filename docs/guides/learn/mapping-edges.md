# Map edge width and direction

An edge attribute describes a relationship. In a build pipeline, an edge connects a prerequisite to a step that uses it. Give each edge an average wait time so you can spot bottlenecks without reading a table.

## Setup

The directed pipeline has four edges, entered in prerequisite-to-dependent order. **Header** sets fixed positions so you can compare the same links across visual styles.

## Widen the longest waits

The first wait time belongs to the link from Build to Test. The widest line leads from Build to Package. Change `12` to `4` and run again to see that line narrow.

```javascript sidecode title="Map wait time to edge width" height=390
//@HEADER learn_map_edge_width_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [build, test, bundle, deploy] = network.addNodes(4);
network.addEdges([[build, test], [build, bundle], [test, deploy], [bundle, deploy]]);
network.nodeAttribute('name', ['Build', 'Test', 'Package', 'Deploy']);
network.nodeAttribute('_helios_visuals_position', [
  [-90, 0, 0], [0, 50, 0], [0, -50, 0], [90, 0, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.legends({ showNodeColor: false, showEdgeWidth: true });
helios.frameNetwork({ animate: false });
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });

//@BODY learn_map_edge_width
network.edgeAttribute('waitMinutes', [3, 12, 5, 8]);
helios.edgeMapper.channel('width').from('waitMinutes').linear([3, 12], [1, 5]).done();
```

## Use arrows for direction and dashes for an optional step

The arrowhead marks the target. Dashes distinguish the optional prerequisite between Package and Deploy. The category domain pairs `0` with a solid arrow and `1` with a dashed arrow.

```javascript sidecode title="Distinguish optional dependencies" height=390
//@REF HEADER learn_map_edge_width_setup
//@BODY learn_map_edge_decoration
network.edgeAttribute('optional', [0, 0, 0, 1]);
helios.edgeMapper.channel('decoration').from('optional')
  .categorical([0, 1], ['arrow', 'dashed-arrow']).default('arrow').done();
helios.edgeArrowScale(1.7);
```

## Inherit color from an endpoint

If source nodes identify ownership, an edge can take its entire color from the source. Change `source` to `destination` to identify the receiving step or to `both` to interpolate between endpoint colors.

```javascript sidecode title="Color each edge by its source" height=390
//@REF HEADER learn_map_edge_width_setup
//@BODY learn_map_edge_source
helios.edgeMapper.channel('color').nodeAttribute('color', 'source').done();
helios.edgeDecoration('arrow');
```

Inherited color uses the node visual color. When supplying a custom node attribute for this purpose, use a four-component Float RGBA attribute. Width, opacity and endpoint size accept scalar Float node attributes.

## Separate parallel edges and self-loops

When different edges share endpoints, give them their own lanes with `edgeRouting('offset')` or `edgeRouting('curved')`. These routing modes leave lone edges straight. A clockwise routing mode bends directed edges according to their source and target order. If a node links to itself, call `edgeSelfLoops(true)` to draw that loop. The [parallel edges example](../../examples/helios-web/parallel-edges-and-loops.md) lets you compare these options on the same network.

The example adds a second Build → Package dependency and a retry loop at Test. Change routing from `curved` to `off` and look at the parallel link.

```javascript sidecode title="Separate a second route and draw a retry loop" height=390
//@REF HEADER learn_map_edge_width_setup
//@BODY learn_map_edge_routing
network.addEdges([[build, bundle], [test, test]]);
helios.edgeDecoration('arrow').edgeRouting('curved').edgeSelfLoops(true);
```

Next, [respond to actions in the view](interactions.md).

## API reference

[Mapper](../../api/helios-web/Mapper.md) · [Edge decorations](../../api/helios-web/EdgeDecoration.md) · [Edge routing](../../api/helios-web/EdgeRouting.md)
