# Define and import network data

The **topology** is the set of nodes and edges. **Attributes** attach values to a node, edge, or the network itself. On a trail map, the path from Gate to Lake is topology. The names of the two places and the length of the trail are attributes.

## Setup

Use the [first network](../index.md) as a starting point. These examples use one small trail network for attributes and a stream network for imported data. Open **Header** to see how each view is initialized.

## Give your nodes names

For a new network, add attributes in the same order you created their nodes or edges. The first string below names Gate. The first distance describes the Gate–Lake trail.

```javascript sidecode title="Add names and trail lengths" height=390
//@HEADER learn_network_attributes_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [gate, lake, camp] = network.addNodes(3);
network.addEdges([[gate, lake], [lake, camp]]);

const helios = new Helios(network, { container, mode: '2d' });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.legends({ enabled: false });

//@BODY learn_network_attributes
network.nodeAttribute('name', ['Gate', 'Lake', 'Camp']);
network.edgeAttribute('distanceKm', [1.2, 3.4]);
helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
```

## Import external IDs and direction

Use a **directed** network when an edge has a meaningful source and target. A stream flows from its source toward its mouth. A two-way hiking trail can use an undirected edge. In node-link JSON, `source` and `target` refer to the input node IDs. Helios creates its own indices and retains the external IDs in the `_original_ids_` node attribute.

The example imports a stream network and explicitly draws arrows at the targets. Directedness belongs to the data. Arrowheads are a visual setting you can change later.

```javascript sidecode title="Import directed stream data" height=390
//@HEADER learn_network_import_setup
import HeliosNetwork from 'helios-network';
import { Helios } from 'helios-web';

async function drawStreams(network) {
  const helios = new Helios(network, { container, mode: '2d' });
  registerCleanup(() => helios.destroy());
  await helios.ready;
  helios.legends({ enabled: false });
  helios.labels({ mode: 'auto', source: 'name', minScreenRadiusPx: 0 });
  helios.edgeDecoration('arrow').edgeArrowScale(1.5);
}

//@BODY learn_network_import
const data = {
  directed: true,
  nodes: [{ id: 'pine', name: 'Pine' }, { id: 'alder', name: 'Alder' }, { id: 'fork', name: 'Fork' }],
  links: [
    { source: 'pine', target: 'fork', flow: 2 },
    { source: 'alder', target: 'fork', flow: 3 },
  ],
};

const network = await HeliosNetwork.fromNodeLinkJSON(data);
await drawStreams(network);
```

## Decide what belongs in the data

| What your input says | Helios representation | Example |
| --- | --- | --- |
| An entity exists | Node | Pine stream |
| Two entities are related | Edge | Pine flows into Fork |
| A fact about one entity | Node attribute | Name of the stream |
| A fact about one relationship | Edge attribute | Flow measured where two streams join |
| A fact about the collection | Network attribute | Survey title or date |

Use one node per entity you want to identify, then refer to the same node index or external ID on every edge. Multiple relationships can join the same pair of nodes. A self-loop describes a relationship that starts and ends at one node. See [edge routing](mapping-edges.md#separate-parallel-edges-and-self-loops) for how to make those cases visible.

When values come from a file, preserve the original identifiers if another dataset or application needs to match the nodes later. With a graph you construct yourself, keep IDs in a dedicated string attribute. A display name can change and can be shared by more than one node.

## Choose a format for your file

Use **ZXNet** when you want a compact snapshot of the graph and its typed attributes. **BXNet** holds the same graph model without compression. Choose **XNet** for readable fixtures, **GML** for exchange with graph tools, **GT** for graph-tool data, or **node-link JSON** when another script already produces nodes and links as objects.

Call `await helios.loadNetwork(file, { format: 'zxnet' })` to replace the network in an existing view with a ZXNet file. For node-link JSON, use `HeliosNetwork.fromNodeLinkJSON` as above and pass its result to Helios Web. See [Data formats](../data-formats/index.md) for the complete format and API matrix.

Next, [decide where to place the nodes](layout.md).

## API reference

[Node attributes](../../api/helios-network-js-wasm/nodeAttribute.md) · [Edge attributes](../../api/helios-network-js-wasm/edgeAttribute.md) · [Loading a network](../../api/helios-web/Helios.md#method-loadnetwork)
