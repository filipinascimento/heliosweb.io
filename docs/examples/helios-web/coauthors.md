# Search a coauthorship network

In this small dashboard, color identifies a research field. Searching for **Mary** keeps two authors in view, each in her field’s color. Checking **Engineering** narrows the match to Mary Chen. Clear the search and checkboxes to see everyone again.

## Give each field a color

If your column contains strings, convert it to categories once, then match colors to the dictionary labels. The dictionary supplies the numeric IDs the mapper reads. This keeps Engineering blue even when the input rows arrive in a different order.

```javascript
network.nodeAttribute('field', fields, { type: 'string' });
network.categorizeNodeAttribute('field');
const { entries } = network.getNodeAttributeCategoryDictionary('field');
const palette = new Map([['Engineering', '#438cca'], ['Medicine', '#cb7040']]);
await view.ready;
view.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'field',
  domain: entries.map(entry => entry.id),
  range: entries.map(entry => palette.get(entry.label) ?? '#858585'),
});
```

## Combine a legend, search and picking

Try searching, then hover over an active node to see its field. Click it to center the camera. Other nodes stay in the graph at lower opacity so you can still follow their connections. The source below includes the graph, controls and event handlers.

```javascript sidecode title="Search authors and inspect their connections" console=true height=460
//@BODY coauthor_dashboard
import HeliosNetwork from 'helios-network';
import { Helios, EVENTS } from 'helios-web';

const names = ['Mary Chen', 'Mary Jones', 'Luis Costa', 'Mei Park', 'Ali Shah', 'Jo Lee'];
const fields = ['Engineering', 'Medicine', 'Engineering', 'Medicine', 'History', 'History'];
const colors = new Map([['Engineering', '#438cca'], ['Medicine', '#cb7040'], ['History', '#769947']]);
const network = await HeliosNetwork.create({ directed: false });
const ids = Array.from(network.addNodes(names.length));
network.addEdges([[0,1], [0,2], [1,3], [1,4], [2,5], [4,5]]);
network.nodeAttribute('Name', names);
network.nodeAttribute('field', fields, { type: 'string' });
network.categorizeNodeAttribute('field');
network.nodeAttribute('_helios_visuals_position',
  [[-65,20,0], [5,20,0], [-78,-25,0], [52,45,0], [55,-15,0], [-6,-42,0]],
  { type: 'float', dimension: 3 });

container.style.position = 'relative';
const view = new Helios(network, {
  container, mode: '2d', layout: { type: 'static' }, ui: false, quickControls: false,
  behaviors: { hover: { hoverLabel: false, nodeHover: false }, selection: { nodeClick: false } },
});
await view.ready;
view.enableNodePicking({ hoverEnabled: true });
view.legends(false);
view.nodeSizeScale(2);
view.frameNetwork({ animate: false });
const { entries } = network.getNodeAttributeCategoryDictionary('field');
view.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'field',
  domain: entries.map(e => e.id), range: entries.map(e => colors.get(e.label)),
});
// Slot 3 is the first custom node state. It changes only opacity.
const dimSlot = 3;
const dimMask = 1 << dimSlot;
view.nodeStateStyle(dimSlot, { opacityMul: 0.14 });

const controls = document.createElement('div');
controls.style.cssText = 'position:absolute;inset:6px 6px auto;z-index:5;background:Canvas;color:CanvasText;padding:6px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;font:14px system-ui';
const search = document.createElement('input');
search.type = 'search';
search.placeholder = 'Search authors';
search.setAttribute('aria-label', 'Search authors');
controls.append(search);
const groups = new Set();
const result = document.createElement('output');
const info = document.createElement('output');
info.setAttribute('aria-label', 'Author details');
function active(i) {
  return (!groups.size || groups.has(fields[i]))
    && names[i].toLowerCase().includes(search.value.trim().toLowerCase());
}
function update() {
  view.nodeState(ids.filter(active), dimMask, { mode: 'remove' });
  view.nodeState(ids.filter(i => !active(i)), dimMask, { mode: 'add' });
  info.textContent = '';
  const count = ids.filter(active).length;
  result.textContent = count + (count === 1 ? ' matching author' : ' matching authors');
}
for (const field of colors.keys()) {
  const label = document.createElement('label');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.onchange = () => {
    if (box.checked) groups.add(field);
    else groups.delete(field);
    update();
  };
  label.append(box, field);
  controls.append(label);
}
search.oninput = update;
controls.append(result, info);
container.append(controls);
update();

view.on(EVENTS.NODE_HOVER_IN, ({ detail: { index } }) => {
  info.textContent = active(index) ? names[index] + ' · ' + fields[index] : '';
});
view.on(EVENTS.NODE_HOVER_OUT, () => { info.textContent = ''; });
view.on(EVENTS.NODE_CLICK, ({ detail: { index } }) => {
  if (active(index)) view.cameraTargetNodes([index], { animate: true, zoomScale: 1.35 });
});
```

The field drives **color**. The search and legend drive **opacity**, and the same predicate guards the tooltip and camera. If hidden nodes should also disappear from picking, use a [render filter](layouts-filters.md) instead. Existing listeners can still use `EVENTS.NODE_HOVER` and inspect `detail.state` for `'in'` or `'out'`.
