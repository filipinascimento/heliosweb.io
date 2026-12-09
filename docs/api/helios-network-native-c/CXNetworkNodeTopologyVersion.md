# CXNetworkNodeTopologyVersion

<div class="helios-api-kind">function</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Network Native C API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>function</dd>
<dt>Source</dt>
<dd>src/native/include/helios/CXNetwork.h:1053</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Returns the node topology version (increments on topology edits and repacks).
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
CX_WASM_EXPORT uint64_t CXNetworkNodeTopologyVersion(CXNetworkRef network);
```

</div>
