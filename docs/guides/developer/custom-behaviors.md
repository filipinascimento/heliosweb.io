# Write a custom behavior

A custom behavior packages something your application does across views. Attach it when the view is ready and register cleanup with the same object. This example puts a node’s name in a readout when clicked. Selection and labels still use their built-in behaviors.

## Setup

Import `Behavior` alongside `Helios` in the same module. The Header tab makes a graph and readout after the view is ready. The Body defines, registers, and activates the behavior. [Set up a Helios view](../index.md).

## Attach to an event and clean up

Click a node, then click the background. `attach` receives the host context, which includes the current `helios` instance. `helios.on` returns an unsubscribe function. By passing it to `addCleanup`, the base `detach` releases the listener when Helios removes the behavior.

```javascript sidecode title="Listen for node clicks in a behavior" height=420
//@HEADER custom_click_setup
import HeliosNetwork from 'helios-network';
import { Behavior, EVENTS, Helios } from 'helios-web';

const network = await HeliosNetwork.create();
const [source, east, west] = network.addNodes(3);
network.addEdges([[source, east], [source, west]]);
network.nodeAttribute('name', ['Source', 'East', 'West']);
network.nodeAttribute('_helios_visuals_position', [
  [-60, 0, 0], [45, 35, 0], [45, -35, 0],
], { type: 'float', dimension: 3 });
const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.frameNetwork({ animate: false });
helios.labels({ source: 'name', mode: 'auto', minScreenRadiusPx: 0 });
container.style.position = 'relative';
const readout = document.createElement('output');
readout.style.cssText = 'position:absolute; top:12px; left:48px; right:12px; z-index:10; background:white; color:#222; padding:6px';
readout.textContent = 'Click a node';
container.append(readout);
//@BODY custom_click_listener
class NodeReadout extends Behavior {
  static id = 'node-readout';

  attach(context) {
    super.attach(context);
    const { helios } = context;
    const { readout } = this.options;
    this.addCleanup(helios.on(EVENTS.NODE_CLICK, event => {
      const name = helios.network.getNodeStringAttribute('name', event.detail.index);
      readout.textContent = 'Clicked ' + name;
    }));
    this.addCleanup(helios.on(EVENTS.GRAPH_CLICK, () => {
      readout.textContent = 'Click a node';
    }));
    return this;
  }
}
helios.registerBehavior(NodeReadout.id, NodeReadout);
helios.useBehavior(NodeReadout.id, { readout });
```

## Detach and reattach the listener

Click **Detach readout**, then click a node. Helios still selects the node and renders labels through its built-in behaviors, while the readout stays inactive. Reattach it and click again. The manager calls your behavior's inherited `detach()`, which runs all the cleanups registered in `attach()`.

```javascript sidecode title="Check cleanup by detaching and reattaching" height=420
//@REF HEADER custom_click_setup
//@REF BODY custom_click_listener
//@HEADER custom_detach_button
const toggle = document.createElement('button');
toggle.style.cssText = 'position:absolute; bottom:12px; left:48px; z-index:10; background:white; color:#222; padding:6px';
toggle.textContent = 'Detach readout';
//@BODY custom_click_detach
container.append(toggle);
toggle.addEventListener('click', () => {
  if (helios.behaviors.has(NodeReadout.id)) {
    helios.behaviors.detach(NodeReadout.id);
    readout.textContent = 'Readout is inactive';
    toggle.textContent = 'Attach readout';
  } else {
    helios.useBehavior(NodeReadout.id, { readout });
    readout.textContent = 'Click a node';
    toggle.textContent = 'Detach readout';
  }
});
```

## Keep options and application state scoped

Give the behavior a stable ID. Pass instance-specific dependencies such as a readout element through its constructor options. If the behavior participates in persistence, override `serialize()` and `restore(snapshot)` to keep only the settings that can be expressed as data. The base implementation serializes its options, so a behavior with DOM references should return a snapshot that omits those references.

Use the existing selection behavior for selection changes and keep the readout focused on displaying the event. See the [Behavior API](../../api/helios-web/Behavior.md) and the guide to [composing built-in behaviors](../advanced/behaviors.md).
