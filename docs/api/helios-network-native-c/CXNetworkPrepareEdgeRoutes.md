# CXNetworkPrepareEdgeRoutes

<div class="helios-api-kind">function</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Network Native C API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>function</dd>
<dt>Source</dt>
<dd>src/native/include/helios/CXNetwork.h:250</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Opt in to parallel (bit 0) and loop (bit 1) indexing. Result flags report parallel groups, repeated loops and any loop, respectively; -1 on failure.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
CX_WASM_EXPORT int CXNetworkPrepareEdgeRoutes(CXNetworkRef network, unsigned mode);
```

</div>
