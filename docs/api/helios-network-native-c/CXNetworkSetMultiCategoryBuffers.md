# CXNetworkSetMultiCategoryBuffers

<div class="helios-api-kind">function</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Network Native C API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>function</dd>
<dt>Source</dt>
<dd>src/native/include/helios/CXNetwork.h:595</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Replaces the packed offset/id/weight buffers for a multi-category attribute.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
CX_WASM_EXPORT CXBool CXNetworkSetMultiCategoryBuffers( CXNetworkRef network, CXAttributeScope scope, const CXString name, const uint32_t *offsets, CXSize offsetCount, const uint32_t *ids, CXSize idCount, const float *weights );
```

</div>
