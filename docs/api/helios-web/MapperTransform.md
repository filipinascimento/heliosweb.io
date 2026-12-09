# MapperTransform

<div class="helios-api-kind">symbol</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>symbol</dd>
<dt>Source</dt>
<dd>src/apiValues.js:467</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Built-in transform for numeric mapper inputs. Percentile and Quantile use the rank of the input.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
export const MapperTransform = Object.freeze({
```

</div>

## Notes

<div markdown="1" class="helios-api-template-section">
- `MapperTransform.Linear` = `'linear'`
- `MapperTransform.Log` = `'log'`
- `MapperTransform.Log1p` = `'log1p'`
- `MapperTransform.Logit` = `'logit'`
- `MapperTransform.Power` = `'power'`
- `MapperTransform.Percentile` = `'percentile'`
- `MapperTransform.Quantile` = `'quantile'`
</div>
