# NODE_SHAPES

<div class="helios-api-kind">symbol</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>symbol</dd>
<dt>Source</dt>
<dd>src/rendering/engine/shaders/nodeContour.js:7</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
The array index is the stored shape code. Append new variants to preserve existing codes.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
export const NODE_SHAPES = Object.freeze(Object.values(NodeShape).filter(shape => shape !== NodeShape.ById));
```

</div>
