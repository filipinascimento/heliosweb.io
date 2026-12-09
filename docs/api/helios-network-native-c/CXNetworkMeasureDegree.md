# CXNetworkMeasureDegree

<div class="helios-api-kind">function</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Network Native C API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>function</dd>
<dt>Source</dt>
<dd>src/native/include/helios/CXNetwork.h:687</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Measures node degree for every node index (inactive nodes receive 0). Output buffer length must be at least `CXNetworkNodeCapacity(network)`.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
CX_WASM_EXPORT CXBool CXNetworkMeasureDegree( CXNetworkRef network, CXNeighborDirection direction, float *outNodeDegree );
```

</div>
