# StringFilterOperator

<div class="helios-api-kind">symbol</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>symbol</dd>
<dt>Source</dt>
<dd>src/apiValues.js:826</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Matching operation for a string filter. Regex treats the pattern as a regular expression.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
export const StringFilterOperator = Object.freeze({
```

</div>

## Notes

<div markdown="1" class="helios-api-template-section">
- `StringFilterOperator.Contains` = `'contains'`
- `StringFilterOperator.StartsWith` = `'starts_with'`
- `StringFilterOperator.EndsWith` = `'ends_with'`
- `StringFilterOperator.Regex` = `'regex'`
</div>
