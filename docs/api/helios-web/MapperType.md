# MapperType

<div class="helios-api-kind">symbol</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>symbol</dd>
<dt>Source</dt>
<dd>src/apiValues.js:770</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Mapping rule for a visual channel, such as a constant color, a scaled attribute or a value taken from an edge endpoint.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
export const MapperType = Object.freeze({
```

</div>

## Notes

<div markdown="1" class="helios-api-template-section">
- `MapperType.Constant` = `'constant'`
- `MapperType.Linear` = `'linear'`
- `MapperType.Threshold` = `'threshold'` for numeric intervals
- `MapperType.Categorical` = `'categorical'`
- `MapperType.Colormap` = `'colormap'`
- `MapperType.Passthrough` = `'passthrough'`
- `MapperType.NodeAttribute` = `'nodeAttribute'`
- `MapperType.NodeToEdge` = `'nodeToEdge'`
</div>
