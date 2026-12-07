# CXNetworkCategorizeAttribute

<div class="helios-api-kind">function</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Network Native C API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>function</dd>
<dt>Source</dt>
<dd>src/native/include/helios/CXNetwork.h:556</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Converts a string attribute into category ids using the requested sort policy.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
CX_WASM_EXPORT CXBool CXNetworkCategorizeAttribute(CXNetworkRef network, CXAttributeScope scope, const CXString name, CXCategorySortOrder sortOrder, const CXString missingLabel);
```

</div>
