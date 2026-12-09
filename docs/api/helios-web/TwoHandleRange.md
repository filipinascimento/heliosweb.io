# TwoHandleRange

<div class="helios-api-kind">class</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>class</dd>
<dt>Source</dt>
<dd>src/ui/controls/TwoHandleRange.js:8</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
A slider with separate lower and upper bounds. Drag either handle, or drag the selected interval when range dragging is enabled.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
export class TwoHandleRange {
```

</div>

## Parameters

<div class="helios-api-template-section">
<table class="helios-api-params">
<thead><tr><th>Name</th><th>Type</th><th>Attributes</th><th>Default</th><th>Description</th></tr></thead>
<tbody>
<tr><td class="helios-api-param-name"><code>options</code></td><td class="helios-api-param-type"><code>Object</code></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Range, step and change handlers.</td></tr>
<tr><td class="helios-api-param-name"><span class="helios-api-param-nested" title="options.min"><span aria-hidden="true">|</span><code>min</code></span></td><td class="helios-api-param-type"><code>number</code></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Smallest allowed value.</td></tr>
<tr><td class="helios-api-param-name"><span class="helios-api-param-nested" title="options.max"><span aria-hidden="true">|</span><code>max</code></span></td><td class="helios-api-param-type"><code>number</code></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Largest allowed value.</td></tr>
<tr><td class="helios-api-param-name"><span class="helios-api-param-nested" title="options.value"><span aria-hidden="true">|</span><code>value</code></span></td><td class="helios-api-param-type">[<code>number</code>,<code>number</code>]</td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Initial lower and upper bounds.</td></tr>
<tr><td class="helios-api-param-name"><span class="helios-api-param-nested" title="options.step"><span aria-hidden="true">|</span><code>step</code></span></td><td class="helios-api-param-type"><code>number</code></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Increment between adjacent values.</td></tr>
<tr><td class="helios-api-param-name"><span class="helios-api-param-nested" title="options.onChange"><span aria-hidden="true">|</span><code>onChange</code></span></td><td class="helios-api-param-type">((<code>range</code>: [<code>number</code>, <code>number</code>]) =&gt; <code>void</code>)</td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Receives the range while dragging.</td></tr>
<tr><td class="helios-api-param-name"><span class="helios-api-param-nested" title="options.onCommit"><span aria-hidden="true">|</span><code>onCommit</code></span></td><td class="helios-api-param-type">((<code>range</code>: [<code>number</code>, <code>number</code>]) =&gt; <code>void</code>)</td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Receives the final range.</td></tr>
<tr><td class="helios-api-param-name"><span class="helios-api-param-nested" title="options.allowRangeDrag"><span aria-hidden="true">|</span><code>allowRangeDrag</code></span></td><td class="helios-api-param-type"><code>boolean</code></td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Allow dragging both handles together.</td></tr>
<tr><td class="helios-api-param-name"><span class="helios-api-param-nested" title="options.scheduler"><span aria-hidden="true">|</span><code>scheduler</code></span></td><td class="helios-api-param-type"><code>Object</code>|<code>null</code></td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Optional timer scheduler.</td></tr>
<tr><td class="helios-api-param-name"><code>min</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Value passed to <code>constructor</code>.</td></tr>
<tr><td class="helios-api-param-name"><code>max</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Value passed to <code>constructor</code>.</td></tr>
<tr><td class="helios-api-param-name"><code>value</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">New constructor value. Omit this argument to read the current value.</td></tr>
<tr><td class="helios-api-param-name"><code>step</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Value passed to <code>constructor</code>.</td></tr>
<tr><td class="helios-api-param-name"><code>onChange</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Value passed to <code>constructor</code>.</td></tr>
<tr><td class="helios-api-param-name"><code>onCommit</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Value passed to <code>constructor</code>.</td></tr>
<tr><td class="helios-api-param-name"><code>allowRangeDrag</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"><code>true</code></td><td class="helios-api-param-description">Value passed to <code>constructor</code>.</td></tr>
<tr><td class="helios-api-param-name"><code>scheduler</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"><code>null }</code></td><td class="helios-api-param-description">Value passed to <code>constructor</code>.</td></tr>
</tbody>
</table>
</div>

## Lifecycle { #api-lifecycle .helios-api-section-title }

<p class="helios-api-section-description">Creation, initialization, prewarming, cleanup, and renderer lifetime.</p>

<a id="method-destroy" class="helios-api-member-anchor"></a>

### `destroy()`

<div class="helios-api-member-detail">

<p class="helios-api-source">Source: <code>src/ui/controls/TwoHandleRange.js:203</code></p>
<p>Manages destroy for the current instance.</p>
</div>
