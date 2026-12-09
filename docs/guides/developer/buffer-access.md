# Read and write WASM-backed buffers

Use a chainable attribute writer when values come from ordinary rows. Use direct buffers when a large typed input already has a known schema, or when a bulk loop needs several columns. Views point into WASM memory. **Allocate first, view second.** A memory growth operation can invalidate a view, so keep views inside `withBufferAccess`.

## Setup

The Header tab supplies the graph. In your own importer, create the network and define your attribute schema before borrowing a typed view. [Install the JavaScript package](../installation.md) if you are running outside the browser examples.

## Use IDs to address a vector

Remove the middle station before writing coordinates. The active stations retain their IDs, so there is a gap. This attribute stores two Float values per node. The first component starts at twice the ID. In the Console you should see the first and third IDs with the corresponding input rows. Try a third component and adjust the offsets together.

```javascript sidecode title="Fill vector positions by node ID" console=true render=false height=450
//@HEADER sparse_station_graph
import HeliosNetwork, { AttributeType } from 'helios-network';

const network = await HeliosNetwork.create();
registerCleanup(() => network.dispose());
const [first, removed, last] = network.addNodes(3);
network.removeNodes([removed]);
//@BODY sparse_station_vectors
const readings = [[12, 48], [27, 52]];
network.defineNodeAttribute('coordinates', AttributeType.Float, 2);

network.withBufferAccess(() => {
  const { view, bumpVersion } = network.getNodeAttributeBuffer('coordinates');
  network.nodeIndices.forEach((id, ordinal) => {
    const offset = id * 2;
    const [x, y] = readings[ordinal];
    view[offset] = x;
    view[offset + 1] = y;
    console.log('Node', id, view[offset], view[offset + 1]);
  });
  bumpVersion();
}, { nodeIndices: true });
```

Defining attributes, changing topology, and requesting a serialization can allocate. Do those operations outside the buffer callback. Use the active ordinal to read the compact input rows and the ID to index the WASM-backed attribute. Bump the attribute version after the batch so downstream consumers can detect its update. If a result must outlive the callback, copy the specific values you need.

## Read a scalar result after releasing a view

You can compute a value inside the callback and return just that result. The buffer below never leaves the callback. Change `last` to `first` to calculate the distance for the other station.

```javascript sidecode title="Read a numeric result without retaining a view" console=true render=false height=330
//@REF HEADER sparse_station_graph
//@REF BODY sparse_station_vectors
//@BODY sparse_station_read
const distance = network.withBufferAccess(() => {
  const { view } = network.getNodeAttributeBuffer('coordinates');
  const offset = last * 2;
  return Math.hypot(view[offset], view[offset + 1]);
});

console.log('Last station’s distance from the origin:', distance.toFixed(1));
```

For writing both node and edge buffers in one pass, see the [bulk write workbook](../../examples/helios-network/buffer-access.md). For the callback contract, see [withBufferAccess](../../api/helios-network-js-wasm/withBufferAccess.md).
