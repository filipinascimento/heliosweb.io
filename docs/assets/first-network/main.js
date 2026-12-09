import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

async function drawNetwork() {
  const network = await HeliosNetwork.create({ directed: false });
  const [gate, lake, ridge, camp] = network.addNodes(4);
  network.addEdges([[gate, lake], [lake, ridge], [lake, camp]]);
  network.nodeAttribute('name', ['Gate', 'Lake', 'Ridge', 'Camp']);

  const container = document.querySelector('#network');
  const helios = new Helios(network, { container, mode: '2d' });
  await helios.ready;
  helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
  helios.frameNetwork({ animate: false });
}

drawNetwork();
