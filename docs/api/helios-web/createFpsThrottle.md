# createFpsThrottle

<div class="helios-api-kind">function</div>

<p class="helios-api-back"><a href="index.md">Back to Helios Web API</a></p>

<dl class="helios-api-definition-list">
<dt>Kind</dt>
<dd>function</dd>
<dt>Source</dt>
<dd>src/ui/controls/createFpsThrottle.js:32</dd>
</dl>

## Description

<div markdown="1" class="helios-api-template-section">
Limit how often a control calls its handler while retaining the latest pending arguments.
</div>

## Signature

<div markdown="1" class="helios-api-template-section">

```text
export function createFpsThrottle(callback, fps = DEFAULT_UI_SLIDER_FPS, options = {}) {
```

</div>

## Parameters

<div class="helios-api-template-section">
<table class="helios-api-params">
<thead><tr><th>Name</th><th>Type</th><th>Attributes</th><th>Default</th><th>Description</th></tr></thead>
<tbody>
<tr><td class="helios-api-param-name"><code>callback</code></td><td class="helios-api-param-type">(...<code>args</code>: <code>Args</code>) =&gt; <code>void</code></td><td class="helios-api-param-attributes"></td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Handler to throttle.</td></tr>
<tr><td class="helios-api-param-name"><code>fps</code></td><td class="helios-api-param-type"><code>number</code>|{<code>fps</code>?: <code>number</code>, <code>maxFps</code>?: <code>number</code>, <code>scheduler</code>?: <code>Object</code>}</td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Maximum updates per second or scheduling options. Zero disables throttling.</td></tr>
<tr><td class="helios-api-param-name"><code>options</code></td><td class="helios-api-param-type">{<code>scheduler</code>?: <code>Object</code>}</td><td class="helios-api-param-attributes">optional</td><td class="helios-api-param-default"></td><td class="helios-api-param-description">Scheduling options when fps is a number.</td></tr>
</tbody>
</table>
</div>

## Returns

<div class="helios-api-template-section">
<div class="helios-api-return"><p>Flush invokes the pending handler immediately. Cancel discards it.</p><span class="helios-api-return-type"><strong>Type</strong> ((...<code>args</code>: <code>Args</code>) =&gt; <code>void</code>) &amp; {<code>flush</code>: () =&gt; <code>void</code>, <code>cancel</code>: () =&gt; <code>void</code>}</span></div>
</div>
