# Tune forces and layout temperature

A layout computes the positions of graph nodes. A GPU force layout updates them as forces act on the graph. A static layout holds positions supplied with the graph, which is useful for coordinates from a fitted [embedding](../embeddings/umap.md) or a fixed diagram.

## Setup

The Header tab supplies one small network for all the views. In the first Body tab, try changing the constructor’s `layout.options`. Later steps use the layout behavior so the viewer can adjust those same settings while the graph is open.

## Balance attraction and repulsion

In an ordinary GPU force layout, connected nodes attract each other and repulsion spreads nearby nodes apart. Gravity pulls nodes toward the center and helps limit drift. Here two rings are joined by a bridge. Let the rings settle, then use the presets below to change one force setting at a time. Watch the gaps inside each ring as well as the gap across the bridge.

```javascript sidecode title="Run a layout on two linked rings" height=420
//@HEADER layout_graph
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const nodes = Array.from(network.addNodes(24));
network.addEdges([
  ...nodes.map((id, i) => [id, nodes[i - i % 12 + (i + 1) % 12]]),
  [nodes[0], nodes[12]],
]);
network.nodeAttribute('ring', (_, id) => id < 12 ? 0 : 1);
function makeLayoutControls(container) {
  container.style.position = 'relative';
  const controls = document.createElement('div');
  controls.style.cssText = 'position:absolute; top:12px; left:48px; right:12px; z-index:10; display:flex; gap:6px; flex-wrap:wrap';
  container.append(controls);

  return (label, onClick) => {
    const button = document.createElement('button');
    button.textContent = label;
    button.style.cssText = 'background:white; color:#222; border:1px solid #888; border-radius:4px; padding:5px';
    button.addEventListener('click', onClick);
    controls.append(button);
  };
}
//@BODY layout_start
const forces = { kAttraction: 0.62, kRepulsion: 1, kGravity: 0.001, linkDistance: 1 };
const helios = new Helios(network, {
  container, mode: '2d',
  layout: { type: 'gpu-force', options: forces },
});
registerCleanup(() => helios.destroy());
await helios.ready;
helios.nodeMapper.channel('color').from('ring')
  .categorical([0, 1], ['#5b50a5', '#bd5420']).done();
```

```javascript sidecode title="Compare attraction, repulsion, gravity, and link distance" height=420
//@REF HEADER layout_graph
//@REF BODY layout_start
//@BODY layout_compare
const layout = helios.behavior.layout;
const button = makeLayoutControls(container);
function tryForces(patch = {}) {
  layout.parameters({ ...forces, ...patch });
  layout.start();
}
button('More repulsion', () => tryForces({ kRepulsion: 2.5 }));
button('More attraction', () => tryForces({ kAttraction: 1.8 }));
button('More gravity', () => tryForces({ kGravity: 0.025 }));
button('Longer links', () => tryForces({ linkDistance: 7 }));
button('Reset forces', () => tryForces());
```

| Setting | What to look for |
| --- | --- |
| Repulsion (`kRepulsion`) | Higher values push nearby nodes farther apart. |
| Attraction (`kAttraction`) | Higher values strengthen the pull between connected nodes when the links are stretched. |
| Gravity (`kGravity`) | Higher values draw the graph toward its center more strongly. |
| Link distance (`linkDistance`) | Sets the spring’s resting length. Other forces still affect the final edge lengths. |

For a graph with hubs, use **Normalize by** to see how rescaling attraction by degree or weighted strength affects their neighborhoods. Set `edgeWeightAttribute` in `layout.options` to supply an edge attribute for the ordinary force model. For a graph that oscillates, lower **Eta** to scale down the force update, lower **Velocity retention** (`damping`) so motion dies away faster, or lower **Max step** to cap each update. **Min distance** limits how rapidly the force grows when two nodes are close. On large graphs, the layout estimates repulsion by sampling nodes. **Samples** controls the number examined and **Sample churn** controls how quickly that sample changes.

## Cool a layout, then heat it again

Temperature, called **alpha** in code, controls the size of updates. It changes as the layout runs. Each step moves alpha toward `alphaTarget`. A higher `alphaDecay` gets there faster. With target zero and **Stop at min temp** enabled, the GPU force layout stops at the minimum temperature. A target above the minimum lets it keep making adjustments.

![Two cooling curves start at alpha 1. The 0.07 curve reaches 0.02 in 54 updates and the 0.025 curve in 155 updates.](../../assets/guides/layout-cooling.png)

The horizontal axis counts layout updates. How that translates into elapsed time depends on the renderer and the graph. The dots mark where cooling reaches the minimum and auto-stop takes effect.

Try **Reheat and run** after the layout settles. Heating increases the size of updates from the current positions. **Pause** holds the current positions until you start the layout again. Press **Cool faster** and compare how long the layout continues moving after a reheat.

```javascript sidecode title="Pause, reheat, and change cooling speed" height=420
//@REF HEADER layout_graph
//@REF BODY layout_start
//@BODY layout_temperature
const layout = helios.behavior.layout;
const button = makeLayoutControls(container);
layout.parameters({ alphaDecay: 0.025, alphaTarget: 0, alphaMin: 0.02 });
button('Pause', () => layout.stop());
button('Reheat and run', () => {
  layout.reheat();
  layout.start();
});
button('Cool faster', () => {
  layout.parameter('alphaDecay', 0.07);
  layout.reheat();
  layout.start();
});
```

In the app, **Layout** exposes the active algorithm's own parameters. Toggle **Stop at min temp** off (`autoStopAtAlphaMin: false`) to keep the layout running when it reaches the minimum. The GPU force settings above apply to ordinary networks. A [live UMAP layout](../embeddings/umap.md#run-the-weighted-graph-in-the-browser) uses the exported neighborhood weights and a UMAP force model.

## Try a worker layout on the same graph

Helios also supports the D3 force simulation in a web worker. Try its `linkDistance` setting on the same two rings. Run once at 30 and again at 60. The distance is the link force’s preferred separation. Other forces can still pull a particular pair closer together or farther apart.

```javascript sidecode title="Change link distance in a D3 worker layout" height=420
//@REF HEADER layout_graph
//@BODY layout_d3_worker
const helios = new Helios(network, {
  container, mode: '2d',
  layout: { type: 'd3-force-3d', options: { settings: { linkDistance: 30 } } },
});
registerCleanup(() => helios.destroy());
await helios.ready;
helios.nodeMapper.channel('color').from('ring')
  .categorical([0, 1], ['#5b50a5', '#bd5420']).done();
```

The D3 worker supports 2D and 3D. Change the view mode above to `'3d'` and drag to rotate the network. Choose a [static layout](../learn/layout.md) for supplied coordinates, a GPU force layout for interactive force tuning, or the [D3 worker layout](../../api/helios-web/D3Force3DLayout.md) when you need its force model.
