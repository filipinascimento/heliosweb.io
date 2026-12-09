# Export a network figure

Frame the view, set the label and legend visibility, then export what you want readers to see. Use PNG for slides and reports. Use SVG when you want to edit the figure in a vector editor.

## Setup

The example uses a labeled trail map with a fixed layout. Pan or zoom before exporting. Shared download code and the initial view are in **Header**.

## Download a PNG

`exportFigureBlob` produces the image at the requested pixel dimensions. The button below exports the current camera view. Try zooming in on Lake before clicking **Download PNG**.

```javascript sidecode title="Download the current view as PNG" height=390
//@HEADER learn_export_png_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [gate, lake, ridge, falls, camp] = network.addNodes(5);
network.addEdges([[gate, lake], [lake, ridge], [ridge, camp], [lake, falls], [falls, camp]]);
network.nodeAttribute('name', ['Gate', 'Lake', 'Ridge', 'Falls', 'Camp']);
network.nodeAttribute('_helios_visuals_position', [
  [-120, 0, 0], [-55, 0, 0], [0, 45, 0], [0, -45, 0], [85, 0, 0],
], { type: 'float', dimension: 3 });

const { createExamplePlot } = await import(new URL('/docs/assets/javascripts/example-plot.js', document.baseURI));
const { viewport, button } = createExamplePlot(container);
const helios = new Helios(network, { container: viewport, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.legends({ enabled: false });
helios.frameNetwork({ animate: false });
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });

function downloadButton(label, filename, exportBlob) {
  button(label, async () => {
    const url = URL.createObjectURL(await exportBlob());
    registerCleanup(() => URL.revokeObjectURL(url));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
  });
}

//@BODY learn_export_png
downloadButton('Download PNG', 'trails.png', () =>
  helios.exportFigureBlob({ format: 'png', width: 960, height: 540 })
);
```

## Keep graph geometry editable in SVG

Set `svgMode: 'vector'` to export nodes and edges as SVG geometry. Include the labels if you want editable text alongside the trails.

```javascript sidecode title="Download editable SVG" height=390
//@REF HEADER learn_export_png_setup
//@BODY learn_export_svg
downloadButton('Download SVG', 'trails.svg', () => helios.exportFigureBlob({
  format: 'svg', svgMode: 'vector', width: 960, height: 540, includeLabels: true,
}));
```

The default, `svgMode: 'auto'`, produces editable vectors in 2D when the visible nodes and edges total at most 10,000. Larger views and 3D views default to hybrid output. You can still choose vectors explicitly. For 3D, the exporter orders whole objects by depth, so a long edge can cross a node differently than it does onscreen.

Use `svgMode: 'hybrid'` to preserve rendered effects such as density and shading as an image while keeping overlays such as labels editable. In the app, look for these options under **Data → Figure → SVG content**.

## Save the network so someone can reopen it

Use a portable ZXNet when the recipient needs the nodes, edges, attributes and view settings for further work. Try downloading this network, then open it in [the Helios app](../../getting-started/open-a-network.md).

```javascript sidecode title="Download a portable Helios network" height=390
//@REF HEADER learn_export_png_setup
//@BODY learn_export_network
downloadButton('Download ZXNet', 'trails.zxnet', () =>
  helios.savePortableNetwork('zxnet', { output: 'blob', includeVisualization: true })
);
```

| Deliverable | Use it when you want to… |
| --- | --- |
| PNG | Share how the view looks in a fixed-size image. |
| Editable SVG | Refine node and edge geometry in a vector editor. |
| Hybrid SVG | Keep GPU effects and edit overlay text or legends. |
| ZXNet | Continue exploring the graph and its portable view settings. |
| Browser session | Resume work with saved positions and the associated session settings. |

A figure captures the view for sharing. To reopen and continue working with the data, [save a network or session](../advanced/sessions.md).

## API reference

[Figure export](../../api/helios-web/Helios.md#api-figure-export) · [SVG modes](../../api/helios-web/FigureSvgMode.md) · [Saving a portable network](../../api/helios-web/Helios.md#method-saveportablenetwork)
