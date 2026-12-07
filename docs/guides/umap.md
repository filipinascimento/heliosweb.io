# Explore a UMAP

Each point represents one row of your feature matrix. UMAP builds a weighted graph of nearby rows in feature space. A strong edge means the two observations are close neighbors according to that graph. Start by inspecting local neighborhoods. The distance between two isolated clusters on screen is a poor measure of how different their samples are.

## Try the sample in the app

[Open the 200-point sample in 2D](https://heliosweb.io/app/?dataset=umap&nodes=200&mode=2d&session=0). These are synthetic observations with 16 features and eight known groups. The file contains the neighborhood graph. Helios computes its layout in the browser.

- Zoom into a group, hover over a point, then click it to keep its name visible. Use **Labels → Auto** to show more names.
- Open **Layout** to pause the layout while you inspect a neighborhood. In **Mappers**, color nodes by the numeric `test_cluster` attribute to compare the layout with the known groups.
- Try the [2,000-point sample](https://heliosweb.io/app/?dataset=umap&nodes=2000&mode=2d&session=0) with the same controls.

## Choose a fixed or live view

Use a **fixed embedding** to show coordinates from an existing fit, for example when a reader should see the same points in the same positions as a published figure. Use a **live layout** to explore the weighted UMAP graph and watch its positions change. Its final coordinates can differ from the Python fit.

[Compare both interactive examples](../examples/helios-web/umap.md) or [export your own data from Python](umap-python.md).

For the effect of neighborhood size and minimum distance, see the [UMAP parameter guide](https://umap-learn.readthedocs.io/en/latest/parameters.html).
