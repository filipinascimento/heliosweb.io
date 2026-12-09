# Save a view and resume a session

Choose what the next reader should get. A visualization snapshot restores a view on a matching graph. A browser session can reopen ongoing work on the same browser. A portable network file can package the graph with visualization state for someone else to open.

## Setup

Start with a [Helios view](../index.md) and wait for it to be ready. The first example’s Header tab builds a four-node graph and chooses a static layout so it is easy to compare changes in selection and camera position.

## Save and restore a visualization snapshot

Select a node, click **Save view**, then select another node. **Restore view** returns to the saved selection and styling. Try changing the camera before saving, too. This example keeps its saved string in memory. An application can write that string to a file or store it with a stable network identifier.

```javascript sidecode title="Save and restore a view" height=420
//@HEADER sessions_graph
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [b, d]]);
network.nodeAttribute('name', ['Source', 'Hub', 'East', 'West']);
network.nodeAttribute('_helios_visuals_position', [
  [-60, 0, 0], [0, 0, 0], [58, 33, 0], [58, -33, 0],
], { type: 'float', dimension: 3 });
const helios = new Helios(network, {
  container, mode: '2d', layout: { type: 'static' }, session: false,
});
registerCleanup(() => helios.destroy());
await helios.ready;
helios.frameNetwork({ animate: false });
helios.labels({ source: 'name', mode: 'selected-only', minScreenRadiusPx: 0 });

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
  return control;
}
//@BODY sessions_snapshot
let snapshot;
const restore = button('Restore view', async () => {
  await helios.importVisualizationState(snapshot);
});
restore.disabled = true;
button('Save view', () => {
  snapshot = helios.exportVisualizationState({ format: 'string' });
  restore.disabled = false;
});
```

## Resume ongoing work in a browser

In the standalone app, keep the URL containing the session ID. Reopen it in the same browser to resume. An embedded view can opt in to browser sessions by passing storage and session settings when it constructs Helios.

```javascript
const helios = new Helios(network, {
  container,
  storage: { type: 'browser' },
  workspaceId: 'investigations',
  session: { id: 'trial-a', restore: true, restoreNetwork: true },
  networkPersistence: { enabled: true },
  positionPersistence: { enabled: true, autosave: true },
});
await helios.ready;
await helios.storage.sync({ includeNetwork: true, includePositions: true });
```

Use a workspace ID that stays the same across visits. Use a separate session ID for each run you intend to resume independently. State settings and network bytes have different lifecycles. For example, if the layout positions are part of the result, include position data in the sync as above. See the [persistence API guide](../persistence.md) for the constructor options and storage record structure.

## Send a network with its view settings

Export a ZXNet blob when the recipient needs the network and its portable visualization state. Save it as a `.zxnet` file and open it in Helios.

```javascript sidecode title="Download the graph with its visualization" height=420
//@REF HEADER sessions_graph
//@REF BODY sessions_snapshot
//@BODY sessions_portable
button('Download ZXNet', async () => {
  const blob = await helios.savePortableNetwork('zxnet', {
    output: 'blob', includeVisualization: true,
  });
  const url = URL.createObjectURL(blob);
  registerCleanup(() => URL.revokeObjectURL(url));
  const download = document.createElement('a');
  download.href = url;
  download.download = 'session-example.zxnet';
  download.click();
});
```

Open the downloaded network in the [standalone app](../../getting-started/open-a-network.md) and check that the network and its view are restored together. Use browser sessions when you need to pick up ongoing work in the same browser.

For a figure that readers can place in a document, [export the current view as PNG or SVG](../../examples/helios-web/persistence-export.md#export-the-view-as-a-png).
