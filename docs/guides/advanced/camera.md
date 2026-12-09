# Frame, focus, and follow a graph

Framing fits all visible nodes or a subset into the viewport. Focusing moves to a target once. Following keeps a moving target centered as the layout updates. Try the buttons below, then drag the graph to take over the camera.

## Setup

In your own embed, create a view and await `helios.ready` before controlling its camera. The Header tab builds the graph and view for each example. The Body tab contains the camera calls. [Set up a Helios view](../index.md).

## Frame an overview or a neighborhood

This graph has two rings joined by a bridge. The **Frame left ring** button passes only its node IDs to `frameNetwork`. The right ring stays part of the graph and you can pan back to it. Increase `paddingRatio` to leave more space around the framed nodes.

```javascript sidecode title="Frame an overview and a subset" height=420
//@HEADER camera_graph
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const nodes = Array.from(network.addNodes(12));
const links = nodes.map((id, i) => [id, nodes[i - i % 6 + (i + 1) % 6]]);
network.addEdges([...links, [nodes[0], nodes[9]]]);
network.nodeAttribute('_helios_visuals_position', nodes.map((_, i) => {
  const angle = i * Math.PI / 3;
  return [(i < 6 ? -60 : 60) + 26 * Math.cos(angle), 26 * Math.sin(angle), 0];
}), { type: 'float', dimension: 3 });

async function buildView(type) {
  const view = new Helios(network, { container, mode: '2d', layout: { type } });
  registerCleanup(() => view.destroy());
  await view.ready;
  container.append(controls);
  return view;
}
container.style.position = 'relative';
const controls = document.createElement('div');
controls.style.cssText = 'position:absolute; top:12px; left:48px; right:12px; z-index:10; display:flex; gap:6px; flex-wrap:wrap';
function button(label, onClick) {
  const control = document.createElement('button');
  control.textContent = label;
  control.style.cssText = 'background:white; color:#222; border:1px solid #888; border-radius:4px; padding:5px';
  control.addEventListener('click', onClick);
  controls.append(control);
}
//@BODY camera_frame
const helios = await buildView('static');
const overview = () => helios.frameNetwork({ animate: true, paddingRatio: 0.12 });
button('Frame graph', overview);
button('Frame left ring', () => {
  helios.frameNetwork({
    nodeIndices: nodes.slice(0, 6), animate: true, paddingRatio: 0.18,
  });
});
overview();
```

## Bookmark the current view

Pan or zoom, then save the pose. Move again and restore it. `cameraPose()` captures a serializable pose you can store alongside a network ID. Restore it after `helios.ready` so the camera exists.

```javascript sidecode title="Save and restore a camera pose" height=420
//@REF HEADER camera_graph
//@REF BODY camera_frame
//@BODY camera_bookmark
let bookmark = helios.cameraPose();
button('Bookmark view', () => { bookmark = helios.cameraPose(); });
button('Restore bookmark', () => helios.setCameraPose(bookmark));
```

## Stay with a moving node

Run the force layout to see the rings shift. **Follow bridge node** tracks one endpoint. **Stop following** keeps your current framing. Direct panning or zooming also releases follow. Use `cameraTargetNodes(ids, { animate: true })` to focus once.

```javascript sidecode title="Follow a node while the layout runs" height=420
//@REF HEADER camera_graph
//@BODY camera_follow
const helios = await buildView('gpu-force');
helios.frameNetwork({ animate: false });
button('Follow bridge node', () => {
  helios.cameraFollowNodes([nodes[0]], { zoomScale: 1.25 });
});
button('Stop following', () => helios.cameraFollowNodes([], { frame: false }));
```

For a graph that changes size as it settles, `helios.cameraControls({ enabled: true, autoFit: true, autoFitIntervalMs: 1500 })` enables periodic fitting. Choose a slower interval if frequent reframing makes it hard to inspect the layout. Use [layout controls](layout.md) to pause movement at a useful position.
