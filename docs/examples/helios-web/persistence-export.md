# Save a view and export a figure

## Restore a selection { #save-and-restore-state }

Return to the [first four-node graph](basic.md). Select B, save the view, then clear the selection. Importing the saved state selects B again. Run it once with the last line commented out to see the difference.

```javascript sidecode title="Restore a selection" height=420
//@HEADER persistence_plot
const { createExamplePlot } = await import(new URL('/docs/assets/javascripts/example-plot.js', document.baseURI));
const { viewport, controls } = createExamplePlot(container);
//@BODY helios_web_persistence
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [a, b, c, d] = network.addNodes(4);
network.addEdges([[a, b], [b, c], [b, d]]);

const helios = new Helios(network, { container: viewport, mode: '2d' });
await helios.ready;
helios.behavior.selection.setNodeSelected(b, true);
const state = helios.exportVisualizationState({ format: 'string' });

helios.behavior.selection.clearSelection();
await helios.importVisualizationState(state);
```

## Export the view as a PNG

The saved state can be reopened in Helios. To share the current view as an image, export a PNG instead. The preview below shows the restored selection.

```javascript sidecode title="Export a PNG" height=420
//@REF HEADER persistence_plot
//@REF BODY helios_web_persistence
//@BODY helios_web_exporter
const blob = await helios.exportFigurePreviewBlob({ format: 'png', width: 960, height: 540 });
const preview = new Image();
preview.className = 'helios-export-preview';
preview.src = URL.createObjectURL(blob);
viewport.append(preview);
```

## Export editable SVG

Choose vector geometry to edit a node or edge individually in a vector editor. The image here previews the same SVG you can download. Helios keeps node contours, curved edges, loops, arrowheads, and dash patterns as geometry. Graph objects carry their network IDs in `data-node-id` or `data-edge-id` attributes.

```javascript sidecode title="Preview and download an editable SVG" height=420
//@REF HEADER persistence_plot
//@REF BODY helios_web_persistence
//@BODY helios_web_export_svg
helios.edgeDecoration('dashed-arrow');
const svg = await helios.exportFigureBlob({
  format: 'svg',
  svgMode: 'vector',
  width: 960,
  height: 540,
  includeLabels: true,
  includeLegends: true,
});
const url = URL.createObjectURL(svg);

const image = new Image();
image.className = 'helios-export-preview';
image.alt = 'Preview of the editable graph figure';
image.src = url;

const download = document.createElement('a');
download.className = 'helios-export-download';
download.textContent = 'Download editable SVG';
download.download = 'helios-figure.svg';
download.href = url;
viewport.append(image);
controls.append(download);
```

In the app, open **Data → Figure**, choose **SVG**, then use **SVG content** to choose how the graph is drawn.

| SVG content | When to use it |
| --- | --- |
| **Automatic** (`svgMode: 'auto'`) | Uses editable geometry for 2D views with up to 10,000 visible nodes and edges combined. Larger graphs and 3D views use an image with vector overlays. |
| **Editable vectors** (`svgMode: 'vector'`) | Keeps nodes and edges editable, including for 3D views. In 3D, Helios stacks whole objects by depth. Edges that cross several depths can overlap differently from the live view. |
| **Image with vector overlays** (`svgMode: 'hybrid'`) | Preserves the GPU-rendered graph as an image. Labels and legends can remain editable overlays. Use this for effects like density, lighting, and ambient occlusion. |

Filter the graph before exporting to include only the visible elements. Hover over or focus the warning icon beside **SVG content** to see which active effects editable vectors cannot reproduce. The figure preview holds its previous image while you pan, zoom, or adjust controls. It refreshes after you pause, and at most once every five seconds while a layout runs unattended.

See [Persistence](../../guides/persistence.md) to resume work across browser visits.
