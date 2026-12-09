# Add depth cues and blend overlapping edges

In a crowded 3D view, nodes closer to the camera can overlap nodes farther away. Lighting shades each shape to suggest its surface. Ambient occlusion darkens areas near occluding geometry in the current view. Try lighting on a spherical mesh and occlusion on a close-packed stack, then compare how translucent edges combine on a route map.

## Setup

Start from a [Helios view](../index.md). The lighting and occlusion examples use `mode: '3d'`. The edge comparison uses a fixed 2D view. Open the Header tab for each graph and camera setup.

## Shade 3D nodes

Click **Toggle lighting** and drag the graph to rotate it. Look at the highlights and dark sides of individual nodes. Edit the three components of the light direction to turn the light around the graph. The header builds a small spherical mesh with a fixed layout. Its edges are hidden to emphasize the spheres. The editable code changes the way Helios draws that arrangement.

```javascript sidecode title="Switch lighting on and off" height=420
//@HEADER effects_graph
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const count = 90;
const nodes = Array.from(network.addNodes(count));
const positions = nodes.map((_, i) => {
  const z = 1 - 2 * (i + 0.5) / count;
  const angle = i * Math.PI * (3 - Math.sqrt(5));
  const radius = Math.sqrt(1 - z * z);
  return [38 * radius * Math.cos(angle), 38 * radius * Math.sin(angle), 38 * z];
});
network.nodeAttribute('_helios_visuals_position', positions, { type: 'float', dimension: 3 });
const edges = [];
positions.forEach(([ax, ay, az], a) => {
  for (let b = 0; b < a; b++) {
    const [bx, by, bz] = positions[b];
    if (Math.hypot(ax - bx, ay - by, az - bz) < 16) edges.push([nodes[a], nodes[b]]);
  }
});
network.addEdges(edges);
const helios = new Helios(network, { container, mode: '3d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.edgeOpacityScale(0);
helios.nodeSizeScale(1.7);
helios.frameNetwork({ animate: false });

container.style.position = 'relative';
const controls = document.createElement('div');
controls.style.cssText = 'position:absolute; top:12px; left:48px; right:12px; z-index:10; display:flex; gap:6px; flex-wrap:wrap';
container.append(controls);
function button(label, onClick) {
  const control = document.createElement('button');
  control.textContent = label;
  control.style.cssText = 'background:white; color:#222; border:1px solid #888; border-radius:4px; padding:5px';
  control.addEventListener('click', onClick);
  controls.append(control);
}
//@BODY effects_lighting
helios.shadedEnabled(true)
  .shadedNodes(true)
  .shadedEdges(false)
  .shadedLightDirection([0.5, 0.7, 1]);
button('Toggle lighting', () => helios.shadedEnabled(!helios.shadedEnabled()));
```

## Bring out overlaps

The four layers below fit together like stacked marbles. Look at the pockets between balls in the middle of the stack, then uncheck **Ambient occlusion**. The light and camera stay fixed so you can see where the extra shading was. Drag to inspect the pockets from another angle.

```javascript sidecode title="Compare ambient occlusion" height=420
//@HEADER packed_occlusion_graph
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const diameter = 10;
const positions = [];
for (let layer = 0; layer < 4; layer++) {
  const columns = 7 - layer;
  const rows = 6 - layer;
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      // Each ball in an upper layer sits in the hollow between four below it.
      positions.push([
        (column - (columns - 1) / 2) * diameter,
        (layer - 1.5) * diameter / Math.sqrt(2),
        (row - (rows - 1) / 2) * diameter,
      ]);
    }
  }
}
// Edges record contacts between balls; the preview only draws their surfaces.
const ids = network.addNodes(positions.length);
const contacts = [];
for (let a = 0; a < positions.length; a++) {
  const [x, y, z] = positions[a];
  for (let b = 0; b < a; b++) {
    const [u, v, w] = positions[b];
    if (Math.hypot(x - u, y - v, z - w) < diameter * 1.001) contacts.push([ids[a], ids[b]]);
  }
}
network.addEdges(contacts);
network.nodeAttribute('_helios_visuals_position', positions, { type: 'float', dimension: 3 });

const stage = document.createElement('div');
stage.className = 'helios-layout-example';
const viewport = document.createElement('div');
const controls = document.createElement('label');
const checkbox = document.createElement('input');
checkbox.type = 'checkbox';
checkbox.checked = true;
controls.append(checkbox, ' Ambient occlusion');
stage.append(viewport, controls);
container.append(stage);

const helios = new Helios(network, {
  container: viewport, mode: '3d', layout: { type: 'static' }, ui: false, quickControls: false,
});
registerCleanup(() => helios.destroy());
await helios.ready;
helios.edgeOpacityScale(0);
helios.background('#25313c');
helios.nodeMapper.channel('color').constant('#b4c5cf').done();
helios.nodeMapper.channel('size').constant(diameter).done();
helios.legends(false);
helios.shadedEnabled(true).shadedNodes(true).shadedLightDirection([0.5, 0.7, 1])
  .shadedAmbientStrength(0.55).shadedDiffuseStrength(0.65).shadedSpecularStrength(0.12);
helios.cameraControls({ autoFit: false, orbit: false });
// Start above one corner so the rows on the top and sides are both visible.
helios.setCameraPose({ rotation: [-0.22, -0.25, 0.06, 0.94] });
helios.frameNetwork({ animate: false, resetOrientation: false, paddingRatio: 0.15 });

//@BODY effects_occlusion
helios.ambientOcclusionEnabled(true)
  .ambientOcclusionNodes(true)
  .ambientOcclusionRadius(18)
  .ambientOcclusionStrength(1.3);

checkbox.addEventListener('change', () => {
  helios.ambientOcclusionEnabled(checkbox.checked);
});
```

Change the radius to see how far the shading spreads around a contact. Change the strength to adjust how dark it gets.

## Compare how translucent edges overlap

This schematic shows routes through three colored corridors. Each route has the same width and opacity. In **Blend mode**, switch from **Alpha** to **Smooth** and watch the central crossings. With Alpha, whichever edge is drawn later contributes more of its color. Smooth mixes contributions with less dependence on drawing order. Then try **Additive** to make dense crossings brighter, or **Max** to see the strongest color channels without summing them.

```javascript sidecode title="Compare edge blend modes at the same crossings" height=420
//@HEADER blend_route_graph
import HeliosNetwork from 'helios-network';
import { EdgeTransparencyMode, Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const positions = [];
const routes = [];
const edges = [];
const halfSpan = 84;
for (const [corridor, angle] of [0, Math.PI / 3, 2 * Math.PI / 3].entries()) {
  const tangent = [Math.cos(angle), Math.sin(angle)];
  const normal = [-tangent[1], tangent[0]];
  for (let lane = -3; lane <= 3; lane++) {
    const first = positions.length;
    positions.push(
      [-halfSpan * tangent[0] + lane * 9 * normal[0], -halfSpan * tangent[1] + lane * 9 * normal[1], 0],
      [halfSpan * tangent[0] - lane * 6 * normal[0], halfSpan * tangent[1] - lane * 6 * normal[1], 0],
    );
    edges.push([first, first + 1]);
    routes.push(corridor);
  }
}
network.addNodes(positions.length);
network.addEdges(edges);
network.nodeAttribute('_helios_visuals_position', positions, { type: 'float', dimension: 3 });
network.edgeAttribute('corridor', routes);

const stage = document.createElement('div');
stage.className = 'helios-layout-example';
const viewport = document.createElement('div');
const controls = document.createElement('label');
controls.textContent = 'Blend mode ';
const select = document.createElement('select');
controls.append(select);
const status = document.createElement('output');
status.setAttribute('aria-live', 'polite');
controls.append(status);
stage.append(viewport, controls);
container.append(stage);

const helios = new Helios(network, {
  container: viewport, mode: '2d', layout: { type: 'static' }, ui: false, quickControls: false,
});
registerCleanup(() => helios.destroy());
await helios.ready;
helios.background('#111b2e');
helios.legends({ enabled: false });
helios.edgeAdaptiveQuality({ enabled: false });
helios.edgeMapper.channel('color').from('corridor')
  .categorical([0, 1, 2], ['#ea6795', '#64cfeb', '#f8bb63']).done();
helios.edgeMapper.channel('width').constant(10).done();
helios.edgeMapper.channel('opacity').constant(0.36).done();
helios.nodeSizeScale(0.9);
helios.frameNetwork({ animate: false, paddingRatio: 0.12 });

//@BODY effects_edge_blending
const modes = [
  ['Alpha', EdgeTransparencyMode.Alpha],
  ['Smooth', EdgeTransparencyMode.Weighted],
  ['Additive', EdgeTransparencyMode.Additive],
  ['Screen', EdgeTransparencyMode.Screen],
  ['Max', EdgeTransparencyMode.Max],
  ['Additive (normalized)', EdgeTransparencyMode.AdditiveNormalized],
  ['Additive (tonemapped)', EdgeTransparencyMode.AdditiveTonemapped],
  ['Additive (normalized bright)', EdgeTransparencyMode.AdditiveNormalizedBright],
];
for (const [label, mode] of modes) select.add(new Option(label, mode));

helios.edgeTransparencyMode(EdgeTransparencyMode.Alpha);
select.addEventListener('change', () => {
  const requested = select.value;
  helios.edgeTransparencyMode(requested);
  const active = helios.edgeTransparencyMode();
  select.value = active;
  status.textContent = active === requested ? '' : 'Using ' + active;
});
```

| Mode | What to look for |
| --- | --- |
| Alpha | Translucent layers build up as they draw over each other. |
| Smooth (`weighted`) | Blends colors by contribution weight and reduces drawing-order artifacts. |
| Additive | Adds contributions to the background. Repeated overlaps can saturate. |
| Screen | Lightens crossings while approaching white more gradually than a simple sum. |
| Max | Keeps the maximum of each color channel. Repeated copies of the same color do not keep brightening it. |
| Additive (normalized) | Uses the same weighted accumulation and normalization as Smooth in the current renderer. |
| Additive (tonemapped) | Compresses the resolved colors to keep the result within the display range. |
| Additive (normalized bright) | Boosts normalized color in areas of strong overlap, then compresses the output. |

Try the same modes in **Scene → Blend Mode**. The Smooth and additive variants that resolve an accumulation buffer require renderer support for that buffer. A renderer that lacks it uses Alpha for those choices. Fast edge rendering also draws with Alpha, so use full-quality edges when comparing modes. Blending applies to drawn pixels. The routes and their saved opacity attributes stay the same.

Choose image output or **Image with vector overlays** for SVG export to preserve the GPU-rendered lighting, occlusion, and compositing. [Compare figure export modes](../../examples/helios-web/persistence-export.md#export-editable-svg).
