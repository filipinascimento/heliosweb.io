# EdgeRouting

<div class="helios-api-kind">symbol</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>symbol</dd>
<dt>Source</dt>
<dd>src/apiValues.js:91</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Parallel-edge routing modes for helios.edgeRouting(). Accepts the same strings directly.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
export const EdgeRouting = Object.freeze({ Off: 'off', Offset: 'offset', Curved: 'curved', Clockwise: 'clockwise' });
```

</div>

## Notes

<div markdown="1" class="helios-api-template-section">
- `EdgeRouting.Off` = `'off'`
- `EdgeRouting.Offset` = `'offset'`
- `EdgeRouting.Curved` = `'curved'`
- `EdgeRouting.Clockwise` = `'clockwise'` (every directed edge bends clockwise in the view)
</div>
