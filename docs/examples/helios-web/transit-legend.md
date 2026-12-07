# Read a transit map by stop type

Where can a passenger change trains? On this fictional tram network, the blue stops serve one line, the orange stops connect lines, and the green stops are termini. Click **Interchange** in the legend to find the two transfer points. Hover over either one to see which lines meet there. Click the legend button again to bring every stop back.

```javascript sidecode title="Find the transfer points" console=true height=420
//@BODY transit_legend
import HeliosNetwork from 'helios-network';
import { Helios, EVENTS } from 'helios-web';

const stops = [
  // Name, stop type, lines, x, y
  ['Pier', 'Terminus', 'Harbor', -95, 0],
  ['Fish Market', 'Local', 'Harbor', -55, 0],
  ['Central', 'Interchange', 'Harbor and Park', -15, 0],
  ['Canal', 'Local', 'Harbor', 25, 0],
  ['East Gate', 'Interchange', 'Harbor and Ridge', 65, 0],
  ['Quay', 'Terminus', 'Harbor', 105, 0],
  ['Gardens', 'Terminus', 'Park', -55, 40],
  ['Stadium', 'Terminus', 'Park', 25, -40],
  ['Summit', 'Terminus', 'Ridge', 65, 50],
];
const network = await HeliosNetwork.create({ directed: false });
const ids = Array.from(network.addNodes(stops.length));
network.addEdges([[0,1], [1,2], [2,3], [3,4], [4,5], [6,2], [2,7], [4,8]]);
network.nodeAttribute('stopType', stops.map(stop => stop[1]), { type: 'string' });
network.categorizeNodeAttribute('stopType');
network.nodeAttribute('_helios_visuals_position', stops.map(stop => [stop[3], stop[4], 0]),
  { type: 'float', dimension: 3 });

container.style.position = 'relative';
const view = new Helios(network, {
  container, mode: '2d', layout: { type: 'static' }, ui: false, quickControls: false,
  labels: { mode: 'off' }, behaviors: { hover: { hoverLabel: false, nodeHover: false }, selection: { nodeClick: false } },
});
await view.ready;
view.enableNodePicking({ hoverEnabled: true });
view.legends(false);
view.frameNetwork({ animate: false });

const colors = new Map([['Local', '#307bb2'], ['Interchange', '#ca6624'], ['Terminus', '#40826e']]);
const { entries } = network.getNodeAttributeCategoryDictionary('stopType');
view.behavior.mappers.setChannelConfig('node', 'color', {
  type: 'categorical', attributes: 'stopType',
  domain: entries.map(entry => entry.id), range: entries.map(entry => colors.get(entry.label)),
});

const legend = document.createElement('div');
legend.style.cssText = 'position:absolute;inset:8px 8px auto;z-index:5;display:flex;gap:8px;flex-wrap:wrap;align-items:center;color:CanvasText;background:Canvas;padding:6px;font:14px system-ui';
const details = document.createElement('output');
details.setAttribute('aria-label', 'Stop details');
let currentType = null;
const serves = id => currentType === null || stops[id][1] === currentType;
const dimSlot = 3;
view.nodeStateStyle(dimSlot, { opacityMul: 0.14 });
for (const [type, color] of colors) {
  const button = document.createElement('button');
  button.textContent = type;
  button.style.borderBottom = '4px solid ' + color;
  button.setAttribute('aria-pressed', 'false');
  button.onclick = () => {
    currentType = currentType === type ? null : type;
    for (const item of legend.querySelectorAll('button')) {
      item.setAttribute('aria-pressed', String(item.textContent === currentType));
      item.style.fontWeight = item.textContent === currentType ? 'bold' : 'normal';
    }
    view.nodeState(ids.filter(serves), 1 << dimSlot, { mode: 'remove' });
    view.nodeState(ids.filter(id => !serves(id)), 1 << dimSlot, { mode: 'add' });
    details.textContent = '';
  };
  legend.append(button);
}
legend.append(details);
container.append(legend);
view.on(EVENTS.NODE_HOVER_IN, ({ detail: { index } }) => {
  details.textContent = serves(index) ? stops[index][0] + ' · ' + stops[index][2] : '';
});
view.on(EVENTS.NODE_HOVER_OUT, () => { details.textContent = ''; });
```

The dictionary supplies category IDs for the mapper. Looking up each color by its category label keeps the palette consistent when the rows arrive in a different order. The legend changes a separate opacity state, so the edges and the other lines remain visible for context. The hover handler uses the same stop-type check as the legend.
