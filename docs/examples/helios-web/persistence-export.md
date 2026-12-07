# Save a view and export a figure

## Restore a selection { #save-and-restore-state }

Return to the [first four-node graph](basic.md). Select B, save the view, then clear the selection. Importing the saved state selects B again. Run it once with the last line commented out to see the difference.

```javascript sidecode title="Restore a selection" height=420
//@BODY helios_web_persistence
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [b, d]]);

const helios = new Helios(network, { container, mode: '2d' });
await helios.ready;
helios.behavior.selection.setNodeSelected(b, true);
const state = helios.exportVisualizationState({ format: 'string' });

helios.behavior.selection.clearSelection();
await helios.importVisualizationState(state);
```

## Export the view as a PNG

The saved state can be reopened in Helios. To share the current view as an image, export a PNG instead. The preview below shows the restored selection.

```javascript sidecode title="Export a PNG" height=420
//@REF BODY helios_web_persistence
//@BODY helios_web_exporter
const blob = await helios.exportFigurePreviewBlob({ format: 'png', width: 960, height: 540 });
const preview = new Image();
preview.className = 'helios-export-preview';
preview.src = URL.createObjectURL(blob);
container.append(preview);
```
