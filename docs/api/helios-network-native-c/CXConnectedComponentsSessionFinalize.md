# CXConnectedComponentsSessionFinalize

<div class="helios-api-kind">function</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Network Native C API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>function</dd>
<dt>Source</dt>
<dd>src/native/include/helios/CXNetwork.h:886</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Finalizes a completed session, copying per-node component ids into `outNodeComponent` (length >= nodeCapacity).
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
CX_WASM_EXPORT CXBool CXConnectedComponentsSessionFinalize( CXConnectedComponentsSessionRef session, uint32_t *outNodeComponent, CXSize outNodeComponentCount, uint32_t *outComponentCount, uint32_t *outLargestComponentSize );
```

</div>
