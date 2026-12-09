# Separate parallel edges and show loops

Two warehouses send shipments in both directions. There are two routes from West to East and one return route. The last pair has a single route. Set routing to `off` to see the three routes overlap, or switch to `curved` to spread them farther apart near the middle.

```javascript sidecode title="Give each route its own lane" height=420
//@BODY parallel_routes
import HeliosNetwork from 'helios-network';
import { EdgeRouting, Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [west, east, depot, port] = network.addNodes(4);
network.addEdges([[west, east], [west, east], [east, west], [depot, port], [east, east], [east, east]]);
network.nodeAttribute('name', ['West', 'East', 'Depot', 'Port']);
network.nodeAttribute('_helios_visuals_position', [
  [-95, 36, 0], [95, 36, 0], [-95, -45, 0], [95, -45, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
await helios.ready;
helios.frameNetwork({ animate: false });
helios.legends({ enabled: false });
helios.behavior.hover.update({ edgeHover: true });
helios.nodeSizeScale(2.4);
helios.edgeWidthScale(1.8);
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
helios.edgeDecoration('arrow').edgeRouting(EdgeRouting.Offset);
```

Routing is off by default. In **Appearance → Edges → Parallel edges**, choose **Straight offsets** or **Curved**. A lone edge stays straight in either mode.

## Read direction from a curve

**Clockwise (directed)** bends parallel, reciprocal, and lone directed edges. The two West-to-East arrows bend above the nodes, and the East-to-West arrow bends below them. Hover over each path to pick it. The direction convention also applies when you rotate a 3D view. Undirected graphs draw straight edges in this mode.

```javascript sidecode title="Curve edges clockwise from source to target" height=420
//@REF BODY parallel_routes
//@BODY clockwise_routes
helios.edgeRouting(EdgeRouting.Clockwise);
```

## Draw routes that return to the same node

Two East-to-East routes represent trips inside the warehouse campus. Enable loops to see both. Repeated loops fan out around their node and can be picked separately. This works with every routing mode.

```javascript sidecode title="Show both loops at East" height=420
//@REF BODY parallel_routes
//@REF BODY clockwise_routes
//@BODY route_loops
helios.edgeSelfLoops(true);
```

In the app, use **Appearance → Edges → Show self-loops**. Loops are hidden by default. In a routed view, adding or removing an edge updates the lanes and schedules a redraw even while the layout is idle.

Next, [style outgoing or incoming edges on selection](../../guides/behaviors.md#select-incoming-or-outgoing-edges).
