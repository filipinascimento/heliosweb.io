# Explore a UMAP

Each point represents one row of your feature matrix. UMAP builds a weighted graph of nearby rows in feature space. A strong edge means the two observations are close neighbors according to that graph. Start by inspecting local neighborhoods. The distance between two isolated clusters on screen is a poor measure of how different their samples are.

## Try the sample in the app

[Open the 200-point sample in 2D](https://heliosweb.io/app/?dataset=umap&nodes=200&mode=2d&session=0). These are synthetic observations with 16 features and eight known groups. The file contains the neighborhood graph. Helios computes its layout in the browser.

- Zoom into a group, hover over a point, then click it to keep its name visible. Use **Labels → Auto** to show more names.
- Open **Layout** to pause the layout while you inspect a neighborhood. In **Mappers**, color nodes by the numeric `test_cluster` attribute to compare the layout with the known groups.
- Try the [2,000-point sample](https://heliosweb.io/app/?dataset=umap&nodes=2000&mode=2d&session=0) with the same controls.

## Choose a fixed or live view

Use a **fixed embedding** to show coordinates from an existing fit, for example when a reader should see the same points in the same positions as a published figure. Use a **live layout** to explore the weighted UMAP graph and watch its positions change. Its final coordinates can differ from the Python fit.

| What you have | What to do |
| --- | --- |
| A feature matrix, one row per observation | [Export a graph in Python](umap-python.md). Use `fit_network` to save fitted coordinates or `fit_graph_network` to compute just the neighborhood graph. |
| Saved coordinates in a Helios UMAP export | [Use a static layout](../examples/helios-web/umap.md). Turn the edges on to inspect a neighborhood without moving the points. |
| A weighted UMAP graph | [Follow the live layout tutorial](../examples/helios-web/live-umap.md). Load the graph, label selected points, then compare groups with color. |

### What a live layout reads

The Helios export sets the network-level `umap` flag and supplies an edge weight for each neighbor connection, normally in `umap_weight`. The GPU force layout uses these to choose the UMAP force model. If a file opens as an ordinary force layout, check that the export contains both the flag and the named edge attribute. To preserve coordinates from an existing fit, explicitly choose the static layout.

For the effect of neighborhood size and minimum distance, see the [UMAP parameter guide](https://umap-learn.readthedocs.io/en/latest/parameters.html).

## API reference

[HeliosUMAP](../api/helios-network-python/HeliosUMAP.md) · [Live force layout](../api/helios-web/GpuForceLayout.md)
