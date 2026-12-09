# Position nodes with a layout

A layout decides where each node sits. On a map of a website, two pages might appear close together because they link to each other, because they share neighbors, or because you gave them nearby coordinates. The line between the pages tells you whether a link exists.

## Set up the network

Each example uses the same six pages. **Guide** links to **API** and **FAQ**. **News** and **Archive** link to each other and form a separate pair. With no link joining the two groups, you can see which settings act along an edge and which act across the whole drawing.

The **Header** tab contains the network, labels, and preview controls. The **Body** tab contains the layout code. Drag a slider or focus it and use the arrow keys. Run the example again to restore its starting settings.

## Pause the layout and inspect a link { #pause-and-resume-a-force-layout }

Follow Guide’s three incident edges as the layout moves. Choose **Pause** and zoom in to read the labels. Choose **Resume** to let the pages move again. Zoom changes your view of those positions. Pausing holds the positions themselves.

```javascript sidecode title="Pause and resume the website network" height=380
//@HEADER learn_layout_graph
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [home, guide, api, faq, news, archive] = network.addNodes(6);
network.addEdges([
  [home, guide], [guide, api], [guide, faq], [faq, home],
  [news, archive], [archive, news],
]);
network.nodeAttribute('name', ['Home', 'Guide', 'API', 'FAQ', 'News', 'Archive']);

const stage = document.createElement('div');
stage.className = 'helios-layout-example';
const viewport = document.createElement('div');
const controls = document.createElement('div');
controls.className = 'helios-layout-controls';
stage.append(viewport, controls);
container.append(stage);

async function openView(layout) {
  const view = new Helios(network, { container: viewport, mode: '2d', layout, ui: false, quickControls: false });
  registerCleanup(() => view.destroy());
  await view.ready;
  view.legends(false);
  view.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
  return view;
}

function button(name, action) {
  const button = document.createElement('button');
  button.textContent = name;
  button.addEventListener('click', action);
  controls.append(button);
}

//@BODY learn_layout_pause
const helios = await openView({ type: 'gpu-force' });
button('Pause', () => helios.stopLayout());
button('Resume', () => helios.startLayout());
```

In your own tool, pass the layout when you create the view, for example `new Helios(network, { container, mode: '2d', layout: { type: 'gpu-force' } })`. Once the view is ready, `helios.behavior.layout` lets you change the forces in place. The following examples keep the zoom fixed as you adjust a force so you can see how far the nodes move.

## Give neighboring pages more room { #tune-spacing-in-a-live-layout }

Find **API** and **FAQ**. Guide links to both of them. There is no edge from API to FAQ. Raise **Repulsion** and watch the space between those two labels. Nearby nodes push apart even when they have no direct link. The links back to Guide keep the group together.

```javascript sidecode title="Spread nearby pages apart" height=380
//@REF HEADER learn_layout_graph
//@HEADER learn_layout_sliders
const helios = await openView({ type: 'gpu-force' });
const layout = helios.behavior.layout;

function slider(name, key, { min, max, step }, change) {
  const label = document.createElement('label');
  const input = document.createElement('input');
  input.type = 'range';
  input.setAttribute('aria-label', name);
  Object.assign(input, { min, max, step, value: layout.parameter(key) });
  const output = document.createElement('output');
  output.value = input.value;
  input.addEventListener('input', () => {
    helios.cameraControls({ autoFit: false });
    output.value = input.value;
    change(input.valueAsNumber);
  });
  label.append(name, input, output);
  controls.append(label);
}
//@BODY learn_layout_repulsion
slider('Repulsion', 'kRepulsion', { min: 1, max: 12, step: 0.5 }, value => {
  layout.parameter('kRepulsion', value);
  layout.start();
});
```

Try moving from 1 to 8 and back to 1. The same links remain, but the pages can settle in a different arrangement. In a larger network, try increasing repulsion when several neighbors around a hub are hard to distinguish.

## Set the preferred length of a link

Now follow the single connection from **Guide** to **API**. Think of it as a spring. **Link distance** changes the length the spring tries to reach. Increase the distance from 1 to 6, leaving **Attraction** alone. Then keep that distance and change attraction. Attraction controls how strongly linked pages pull toward their preferred separation. A third page pulling on Guide can keep the link from settling at that exact length.

```javascript sidecode title="Compare link distance and attraction" height=410
//@REF HEADER learn_layout_graph
//@REF HEADER learn_layout_sliders
//@BODY learn_layout_springs
slider('Link distance', 'linkDistance', { min: 1, max: 8, step: 0.5 }, value => {
  layout.parameter('linkDistance', value);
  layout.start();
});
slider('Attraction', 'kAttraction', { min: 0.02, max: 2.02, step: 0.02 }, value => {
  layout.parameter('kAttraction', value);
  layout.start();
});
```

Try a low attraction while the pages are crowded. Repulsion can now push linked pages farther apart. Return link distance to 1, then turn attraction back up and watch the stretched links shorten. These distances are in layout units. Zooming in makes the links look longer without changing their preferred length.

## Bring separate groups closer with gravity

Find **News** and **Archive**. Attraction can bring those two pages together, but there is no spring connecting them to Guide’s group. **Gravity** pulls nodes toward the layout center. Increase it from 0.001 to 0.08 and watch the gap between the groups. Their separation can shrink without adding a link. Lower gravity again to give the groups more room.

```javascript sidecode title="Pull both groups toward the center" height=380
//@REF HEADER learn_layout_graph
//@REF HEADER learn_layout_sliders
//@BODY learn_layout_gravity
slider('Gravity', 'kGravity', { min: 0.001, max: 0.1, step: 0.001 }, value => {
  layout.parameter('kGravity', value);
  layout.start();
});
```

On your own graph, start with the problem you can see. If neighbors pile up around a hub, try **repulsion**. If connected pairs need longer edges, try **link distance**. If whole groups spread too far across the canvas, try **gravity**. Change one setting at a time and give the layout a moment to respond.

## Use the settings in your own tool

Suppose the two groups are too far apart, but their labels crowd together when you turn up gravity. Try a little more repulsion as well. Pass the values you want to keep in the constructor so each new view starts with them.

```javascript
const helios = new Helios(network, {
  container,
  mode: '2d',
  layout: { type: 'gpu-force', options: { kGravity: 0.02, kRepulsion: 4 } },
});
await helios.ready;
```

For an existing view, apply the same settings together with `helios.behavior.layout.parameters({ kGravity: 0.02, kRepulsion: 4 })`. Call `helios.startLayout()` if the view is paused. You can keep using the same network and camera.

## Keep supplied coordinates fixed { #preserve-coordinates-with-a-static-layout }

Sometimes a position is part of the data. Here the four documentation pages occupy the left side of a hand-drawn diagram and News and Archive occupy the right. Choose a static layout to preserve that arrangement. In the Body, change API’s vertical coordinate from 48 to 85 and run again. Only its supplied position changes. Its link to Guide follows it.

```javascript sidecode title="Draw the same pages at chosen coordinates" height=380
//@REF HEADER learn_layout_graph
//@BODY learn_layout_static
network.nodeAttribute('_helios_visuals_position', [
  [-100, 0, 0], [-55, 0, 0], [-10, 48, 0], [-10, -48, 0],
  [75, 20, 0], [110, -20, 0],
], { type: 'float', dimension: 3 });

const helios = await openView({ type: 'static' });
helios.frameNetwork({ animate: false });
```

Provide one `[x, y, z]` triple per node. In 2D, use zero for `z`. This also works for a [saved embedding](../embeddings/umap.md). When comparing two versions of a graph, reuse the same coordinates and camera to make changes in the connections easier to spot.

Next, [map a page attribute to node size or color](mapping-basics.md). To explore why a moving layout settles, continue with [forces, cooling, and reheating](../advanced/layout.md).
