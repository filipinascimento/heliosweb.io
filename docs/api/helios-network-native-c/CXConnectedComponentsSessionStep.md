# CXConnectedComponentsSessionStep

<div class="helios-api-kind">function</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Network Native C API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>function</dd>
<dt>Source</dt>
<dd>src/native/include/helios/CXNetwork.h:864</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Advances the session by at most `budget` node-visits (best effort).
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
CX_WASM_EXPORT CXConnectedComponentsPhase CXConnectedComponentsSessionStep( CXConnectedComponentsSessionRef session, CXSize budget );
```

</div>
