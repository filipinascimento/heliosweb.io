# CXNetworkPrepareEdgeLanes

<div class="helios-api-kind">function</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Network Native C API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>function</dd>
<dt>Source</dt>
<dd>src/native/include/helios/CXNetwork.h:247</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Build the optional pair index on first use, then flush only edited groups. Signed float lanes follow the endpoint array. Returns 1 if parallel pairs exist, 0 otherwise, or -1 if allocation failed. Borrow views after preparation.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
CX_WASM_EXPORT int CXNetworkPrepareEdgeLanes(CXNetworkRef network);
```

</div>
