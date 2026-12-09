import HeliosNetwork from '../vendor/helios/helios-network.js';
import { Helios } from '../vendor/helios/helios-web.es.js';

async function showIris() {
  const file = await fetch(new URL('iris-neighbors.zxnet', import.meta.url));
  if (!file.ok) throw new Error(`Could not load the Iris graph (HTTP ${file.status}).`);
  const network = await HeliosNetwork.fromZXNet(file);
  network.nodeAttribute('label', Array.from({ length: network.nodeCount }, (_, id) =>
    `${network.getNodeStringAttribute('species', id)} · sample ${id + 1}`));
  network.categorizeNodeAttribute('species');

  // The export contains UMAP weights. Helios computes the coordinates here.
  const helios = new Helios(network, {
    container: document.querySelector('#view'), mode: '2d', ui: false,
    layout: { type: 'gpu-force' },
  });
  await helios.ready;
  const entries = network.getNodeAttributeCategoryDictionary('species').entries;
  const colors = { setosa: '#60a5fa', versicolor: '#fbbf24', virginica: '#f472b6' };
  helios.background('#111820');
  helios.nodeMapper.channel('color').from('species')
    .categorical(entries.map(entry => entry.id), entries.map(entry => colors[entry.label])).done();
  helios.labels({ source: 'label', mode: 'selected-only', minScreenRadiusPx: 0 });
  helios.legends({ showNodeSize: false });
  helios.edgeOpacityScale(0);

  document.querySelector('#refit').addEventListener('click', () => {
    helios.behavior.layout.reset({ positionAttribute: '$random', start: true });
    helios.frameNetwork({ animate: false });
  });
  document.querySelector('#edges').addEventListener('change', event => {
    helios.edgeOpacityScale(event.target.checked ? 0.35 : 0);
  });
  document.querySelector('fieldset').disabled = false;
  document.querySelector('#status').hidden = true;
}

showIris().catch(error => {
  document.querySelector('#status').textContent = `Could not open the live UMAP. ${error.message}`;
  console.error(error);
});
