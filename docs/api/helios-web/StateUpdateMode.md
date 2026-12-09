# StateUpdateMode

<div class="helios-api-kind">symbol</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>symbol</dd>
<dt>Source</dt>
<dd>src/apiValues.js:446</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
How `nodeState()` and `edgeState()` combine a bit mask with existing state bits.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
export const StateUpdateMode = Object.freeze({
```

</div>

## Notes

<div markdown="1" class="helios-api-template-section">
- `StateUpdateMode.Replace` = `'replace'`
- `StateUpdateMode.Add` = `'add'`
- `StateUpdateMode.Remove` = `'remove'`
- `StateUpdateMode.Toggle` = `'toggle'`
</div>
