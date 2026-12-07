# Prepare a UMAP in Python

Install the optional UMAP dependencies in your Python environment.

```bash
python -m pip install 'helios-network[umap]==0.11.1'
```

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

If you only need the weighted graph, replace `model.fit_network(features)` with `model.fit_graph_network(features)`. This skips the Python coordinate optimization. Load that file with the GPU force layout to compute positions interactively. A smaller `n_neighbors` emphasizes smaller neighborhoods. Changing it requires rebuilding the graph from the features.
