# Prepare a UMAP in Python

Start with a table of measurements and finish with a network you can open in Helios. This walkthrough uses 150 iris flowers. Each row has four measurements and a species label. You can try the [finished interactive plot](embeddings/umap.md) before fitting your own.

## Set up Python

Install the optional UMAP dependencies in your Python environment.

```bash
python -m pip install 'helios-network[umap]==0.12.1'
```

## Fit an embedding and save the positions

This example uses four flower measurements per observation. Replace `data.data` with your own numeric matrix, with one row per sample. Choose scaling and a distance metric appropriate for those features.

```python
from helios_network import AttributeScope, AttributeType, HeliosUMAP
from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler

data = load_iris()
features = StandardScaler().fit_transform(data.data)
model = HeliosUMAP(n_neighbors=15, min_dist=0.1, n_components=2, random_state=42)
graph = model.fit_network(features)
graph.define_attribute(AttributeScope.Node, "species", AttributeType.String, 1)
graph.nodes["species"] = [str(data.target_names[i]) for i in data.target]
graph.save_zxnet("iris-embedding.zxnet")
```

The export includes the fitted positions, neighborhood edges and their `umap_weight` values. [Download the result](../assets/umap/iris-embedding.zxnet) or [open the fixed-coordinate example](../examples/helios-web/umap.md). To display the positions in your own page, use `layout: { type: 'static' }` and `mode: '2d'`.

## Export a graph for the live layout

Use the same feature matrix and model as above. This time, build just the neighborhood graph. Helios Web will compute positions as you explore.

```python
graph = model.fit_graph_network(features)
graph.define_attribute(AttributeScope.Node, "label", AttributeType.String, 1)
graph.nodes["label"] = [f"Sample {i}" for i in range(len(features))]
graph.save_zxnet("neighbors.zxnet")
```

Put `neighbors.zxnet` in your web app’s public directory. In the [live layout tutorial](../examples/helios-web/live-umap.md), replace the sample URL with `/neighbors.zxnet`. The label step works with the `label` attribute above. For group colors, use a category attribute from your own data.

## Try the workflow on your own table

Keep an identifier for each row so you can look up a point after export. Build the matrix from measurement columns, and write labels and categories as separate node attributes in that same row order. Drop or impute missing values before fitting. Scale columns when different units would otherwise dominate the distance calculation.

To change which samples count as neighbors, rebuild the graph with a different `n_neighbors` or metric in Python. Zooming and recoloring in the browser keep those neighborhoods intact.

## API reference

[HeliosUMAP](../api/helios-network-python/HeliosUMAP.md) · [Python Network](../api/helios-network-python/Network.md)
