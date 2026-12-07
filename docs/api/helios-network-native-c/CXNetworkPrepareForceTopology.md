# CXNetworkPrepareForceTopology

<div class="helios-api-kind">function</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Network Native C API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>function</dd>
<dt>Source</dt>
<dd>src/native/include/helios/CXNetwork.h:232</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Packs bidirectional, non-self adjacency in active edge order. Null selectors use the current native active indices.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
CX_WASM_EXPORT CXBool CXNetworkPrepareForceTopology(CXNetworkRef network, CXNodeSelectorRef nodes, CXEdgeSelectorRef edges, CXBool includeEdgeIds, double umapEpochs, CXAttributeRef edgeWeight, CXAttributeRef nodeMass);
```

</div>
