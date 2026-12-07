# Trace the inputs to a build artifact

What goes into a release archive? This graph reads from left to right. Source files feed intermediate products, which feed the archive. Click **release.zip** to inspect its direct inputs. Type **css** and press **Enter** to frame both stylesheets. Clearing the search restores the whole build.

```javascript sidecode title="Inspect a build dependency graph" console=true height=450
//@BODY build_dependencies
import HeliosNetwork from 'helios-network';
import { Helios, EVENTS } from 'helios-web';

const artifacts = [
  { name: 'main.ts', x: -95, y: 40, inputs: [] },
  { name: 'theme.css', x: -95, y: 0, inputs: [] },
  { name: 'fonts.css', x: -95, y: -40, inputs: [] },
  { name: 'app.js', x: -25, y: 40, inputs: [0] },
  { name: 'styles.bundle', x: -25, y: -20, inputs: [1, 2] },
  { name: 'index.html', x: 40, y: 20, inputs: [3, 4] },
  { name: 'manifest.json', x: 40, y: -35, inputs: [3] },
  { name: 'release.zip', x: 105, y: 0, inputs: [5, 6] },
];
const network = await HeliosNetwork.create({ directed: true });
const ids = Array.from(network.addNodes(artifacts.length));
network.addEdges(artifacts.flatMap((file, output) => file.inputs.map(input => [input, output])));
network.nodeAttribute('Name', artifacts.map(file => file.name));
network.nodeAttribute('_helios_visuals_position', artifacts.map(file => [file.x, file.y, 0]),
  { type: 'float', dimension: 3 });

container.style.position = 'relative';
const view = new Helios(network, {
  container, mode: '2d', layout: { type: 'static' }, ui: false, quickControls: false,
  labels: { mode: 'auto', source: 'Name' },
  behaviors: { selection: { nodeClick: false } },
});
await view.ready;
view.legends(false);
view.frameNetwork({ animate: false });
const dimSlot = 3;
view.nodeStateStyle(dimSlot, { opacityMul: 0.18 });

const form = document.createElement('form');
form.style.cssText = 'position:absolute;inset:8px 8px auto;z-index:5;display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:Canvas;color:CanvasText;padding:6px;font:14px system-ui';
const search = document.createElement('input');
search.type = 'search';
search.placeholder = 'Find a file';
search.setAttribute('aria-label', 'Find a file');
const frame = document.createElement('button');
frame.textContent = 'Frame matches';
const status = document.createElement('output');
form.append(search, frame, status);
container.append(form);

const matches = id => artifacts[id].name.includes(search.value.trim().toLowerCase());
function updateSearch() {
  const found = ids.filter(matches);
  view.nodeState(found, 1 << dimSlot, { mode: 'remove' });
  view.nodeState(ids.filter(id => !matches(id)), 1 << dimSlot, { mode: 'add' });
  // Limit regular labels to matching files while searching.
  view.labels({ source: id => matches(id) ? artifacts[id].name : '' });
  frame.disabled = found.length === 0;
  status.textContent = found.length + (found.length === 1 ? ' file' : ' files');
  if (!search.value.trim()) view.frameNetwork({ animate: false });
}
search.oninput = updateSearch;
form.onsubmit = event => {
  event.preventDefault();
  const found = ids.filter(matches);
  if (found.length) view.cameraTargetNodes(found, { animate: true, zoomScale: 1.15 });
};
updateSearch();

view.on(EVENTS.NODE_CLICK, ({ detail: { index } }) => {
  if (!matches(index)) return;
  const file = artifacts[index];
  const inputs = file.inputs.map(id => artifacts[id].name);
  status.textContent = inputs.length ? file.name + ' uses ' + inputs.join(', ') : file.name + ' is a source file';
  view.cameraTargetNodes([index], { animate: true, zoomScale: 1.25 });
});
```

Search controls emphasis without removing nodes from the graph. The click handler checks the same predicate before moving the camera. To exclude nonmatching nodes from both drawing and picking, use a [render filter](layouts-filters.md).
