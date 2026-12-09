# Measure connections

Two papers can each cite one other paper and receive very different numbers of citations. To see that difference, count edges by direction. An incoming edge ends at a paper that was cited. An outgoing edge starts at a paper that contains a reference.

## Set up a directed network

The examples run here. To follow along in your project, use the two packages from [your first network](../index.md). Give each paper a node and each reference an edge pointing **from the citing paper to the cited paper**. Reversing that convention reverses the meaning of the counts.

## Try counting incoming citations

The Header creates four papers. Birch cites Ash, Cedar cites Ash, and Dogwood cites both Ash and Birch. The Body asks Helios Network for the incoming degree of each paper. Change `'in'` to `'out'` and predict which paper will have a count of two.

```javascript sidecode title="Count citations by paper" render=false console=true height=240
//@HEADER citation_data
import HeliosNetwork from 'helios-network';

const network = await HeliosNetwork.create({ directed: true });
registerCleanup(() => network.dispose());
const [ash, birch, cedar, dogwood] = network.addNodes(4);
network.addEdges([[birch, ash], [cedar, ash], [dogwood, ash], [dogwood, birch]]);
network.nodeAttribute('title', ['Ash', 'Birch', 'Cedar', 'Dogwood']);

//@BODY learn_count_citations
const { nodeIndices, values } = network.measureDegree({ direction: 'in' });

for (const [row, id] of nodeIndices.entries()) {
  console.log(network.getNodeStringAttribute('title', id), values[row]);
}
```

## Size each paper by the result

A measurement can also write to a node attribute. Here the same incoming count controls node size. Ash should be the largest node. Switch the direction to `out` and rerun the example. Dogwood should now be largest. In your own app, recompute the attribute after adding or removing citations.

```javascript sidecode title="Draw the incoming citation counts" height=370
//@REF HEADER citation_data
//@HEADER citation_view
import { Helios } from 'helios-web';

network.nodeAttribute('_helios_visuals_position', [
  [0, 0, 0], [-70, 30, 0], [0, -60, 0], [70, 30, 0],
], { type: 'float', dimension: 3 });
const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.frameNetwork({ animate: false });
helios.labels({ mode: 'auto', source: 'title', minScreenRadiusPx: 0 });
helios.edgeDecoration('arrow');

//@BODY learn_map_citations
network.measureDegree({ direction: 'in', outNodeAttribute: 'citations' });
helios.nodeMapper.channel('size').from('citations')
  .linear([0, 3], [4, 14]).done();
```

## Give each link a weight

One paper might mention another in several passages. Suppose Birch mentions Ash twice, Cedar mentions Ash once, and Dogwood mentions Ash four times and Birch once. Ash still has three incoming links. If the question is how many mentions Ash received, sum their weights.

```javascript sidecode title="Compare citation counts and mentions" render=false console=true height=250
//@REF HEADER citation_data
//@BODY learn_strength_citations
network.edgeAttribute('mentions', [2, 1, 4, 1]);
const result = network.measureStrength({
  direction: 'in', edgeWeightAttribute: 'mentions', nodes: [ash],
});
console.log('Mentions of Ash:', result.values[0]);
```

Ash receives seven mentions. Add `measure: 'maximum'` to the options to find the most mentions from any one paper. The answer is four. On a graph of your own, decide whether the question calls for counting connections, summing weights, or finding the strongest connection.

Use a saved metric in a [filter](filters.md) to narrow the view. The [Helios Network methods reference](../../api/helios-network-js-wasm/section-methods.md) also covers measures such as betweenness centrality.
