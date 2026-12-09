# LogSliderControls

<div class="helios-api-kind">class</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>class</dd>
<dt>Source</dt>
<dd>src/ui/controls/LogSliderControls.js:38</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
A logarithmic slider paired with a numeric input. Append `element` to a panel and call `destroy()` when removing the control.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
export class LogSliderControls {
```

</div>

## Lifecycle { #api-lifecycle .helios-api-section-title }

<p class="helios-api-section-description">Creation, initialization, prewarming, cleanup, and renderer lifetime.</p>

<a id="method-destroy" class="helios-api-member-anchor"></a>

### `destroy()`

<div class="helios-api-member-detail">

<p class="helios-api-source">Source: <code>src/ui/controls/LogSliderControls.js:161</code></p>
<p>Manages destroy for the current instance.</p>
</div>

## Configuration { #api-configuration .helios-api-section-title }

<p class="helios-api-section-description">General configuration setters and compatibility helpers.</p>

<a id="method-setvalue" class="helios-api-member-anchor"></a>

### `setValue(nextValue)` &rarr; &#123;this&#125;

<div class="helios-api-member-detail">

<p class="helios-api-source">Source: <code>src/ui/controls/LogSliderControls.js:151</code></p>
<p>Set the value setting.</p>
<h4>Parameters</h4>
<table class="helios-api-params">
<thead><tr><th>Name</th><th>Type</th><th>Attributes</th><th>Default</th><th>Description</th></tr></thead>
<tbody>
<tr><td class="helios-api-param-name"><code>nextValue</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Value passed to <code>setValue</code>.</td></tr>
</tbody>
</table>
<h4>Returns</h4>
<div class="helios-api-return"><p>This instance.</p><span class="helios-api-return-type"><strong>Type</strong> <code>this</code></span></div>
</div>

## Utilities { #api-utilities .helios-api-section-title }

<p class="helios-api-section-description">Additional public helpers that do not belong to a narrower API area.</p>

<a id="method-clampexp" class="helios-api-member-anchor"></a>

### `clampExp(exp)`

<div class="helios-api-member-detail">

<p class="helios-api-source">Source: <code>src/ui/controls/LogSliderControls.js:137</code></p>
<p>Configures or reads clamp exp.</p>
<h4>Parameters</h4>
<table class="helios-api-params">
<thead><tr><th>Name</th><th>Type</th><th>Attributes</th><th>Default</th><th>Description</th></tr></thead>
<tbody>
<tr><td class="helios-api-param-name"><code>exp</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Value passed to <code>clampExp</code>.</td></tr>
</tbody>
</table>
</div>

<a id="method-expfromvalue" class="helios-api-member-anchor"></a>

### `expFromValue(value)` &rarr; &#123;Object|this&#125;

<div class="helios-api-member-detail">

<p class="helios-api-source">Source: <code>src/ui/controls/LogSliderControls.js:141</code></p>
<p>Read or set the exp from value setting.</p>
<h4>Parameters</h4>
<table class="helios-api-params">
<thead><tr><th>Name</th><th>Type</th><th>Attributes</th><th>Default</th><th>Description</th></tr></thead>
<tbody>
<tr><td class="helios-api-param-name"><code>value</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">New exp from value value. Omit this argument to read the current value.</td></tr>
</tbody>
</table>
<h4>Returns</h4>
<div class="helios-api-return"><p>Current exp from value value when called without arguments; otherwise this instance for chaining.</p><span class="helios-api-return-type"><strong>Type</strong> <code>Object</code>|<code>this</code></span></div>
<h4>Example</h4>
<pre class="helios-api-example"><code>
helios.expFromValue(1);
</code></pre>
</div>

<a id="method-valuefromexp" class="helios-api-member-anchor"></a>

### `valueFromExp(exp)`

<div class="helios-api-member-detail">

<p class="helios-api-source">Source: <code>src/ui/controls/LogSliderControls.js:147</code></p>
<p>Configures or reads value from exp.</p>
<h4>Parameters</h4>
<table class="helios-api-params">
<thead><tr><th>Name</th><th>Type</th><th>Attributes</th><th>Default</th><th>Description</th></tr></thead>
<tbody>
<tr><td class="helios-api-param-name"><code>exp</code></td><td class="helios-api-param-type"></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Value passed to <code>valueFromExp</code>.</td></tr>
</tbody>
</table>
</div>
