# createTooltipManager

<div class="helios-api-kind">function</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>function</dd>
<dt>Source</dt>
<dd>src/ui/controls/createTooltipManager.js:10</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Attach text tooltips to controls. The returned manager owns their event listeners.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
export function createTooltipManager(options = {}) {
```

</div>

## Parameters

<div class="helios-api-template-section">
<table class="helios-api-params">
<thead><tr><th>Name</th><th>Type</th><th>Attributes</th><th>Default</th><th>Description</th></tr></thead>
<tbody>
<tr><td class="helios-api-param-name"><code>options</code></td><td class="helios-api-param-type"><code>Object</code></td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Tooltip configuration.</td></tr>
<tr><td class="helios-api-param-name"><span class="helios-api-param-nested" title="options.compact"><span aria-hidden="true">|</span><code>compact</code></span></td><td class="helios-api-param-type"><code>boolean</code></td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"><code>false</code></td><td class="helios-api-param-description">Use a close-fitting, opaque tooltip for short icon names.</td></tr>
<tr><td class="helios-api-param-name"><span class="helios-api-param-nested" title="options.scheduler"><span aria-hidden="true">|</span><code>scheduler</code></span></td><td class="helios-api-param-type"><code>Object</code></td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Optional timer scheduler for delayed hiding.</td></tr>
</tbody>
</table>
</div>

## Returns

<div class="helios-api-template-section">
<div class="helios-api-return"><p>Attaching a tooltip returns its cleanup function. Destroy removes all tooltips.</p><span class="helios-api-return-type"><strong>Type</strong> {<code>attachTooltip</code>: (<code>element</code>: <code>HTMLElement</code>, <code>hint</code>: <code>string</code>) =&gt; (() =&gt; <code>void</code>), <code>destroy</code>: () =&gt; <code>void</code>}</span></div>
</div>
