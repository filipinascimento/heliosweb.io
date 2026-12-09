# SelectedEdgeDirection

<div class="helios-api-kind">symbol</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>symbol</dd>
<dt>Source</dt>
<dd>src/apiValues.js:14</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Which edges inherit the selected style from their endpoints on directed networks. Both is the default. Outgoing tests the source node and Incoming tests the target.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
export const SelectedEdgeDirection = Object.freeze({ Both: 'both', Outgoing: 'outgoing', Incoming: 'incoming' });
```

</div>

## Notes

<div markdown="1" class="helios-api-template-section">
- `SelectedEdgeDirection.Both` = `'both'`
- `SelectedEdgeDirection.Outgoing` = `'outgoing'`
- `SelectedEdgeDirection.Incoming` = `'incoming'`
</div>
