# Write a custom behavior

A custom behavior packages something your application does across views. Give the behavior an ID, register its type on each view that uses it, and let the view’s behavior manager own the active instance. This example puts a node’s name in a readout when clicked. Selection and labels still use their built-in behaviors.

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
const stage = document.createElement('div');
stage.className = 'helios-layout-example';
const viewport = document.createElement('div');
const controls = document.createElement('div');
controls.className = 'helios-layout-controls';
stage.append(viewport, controls);
container.append(stage);
const helios = new Helios(network, { container: viewport, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.frameNetwork({ animate: false });
helios.labels({ source: 'name', mode: 'auto', minScreenRadiusPx: 0 });
const readout = document.createElement('output');
readout.textContent = 'Click a node';
controls.append(readout);
//@BODY custom_click_listener
class NodeReadout extends Behavior {
  static id = 'node-readout';

  constructor(readout, options) {
    super(options);
    this.readout = readout;
  }

  attach(context) {
    super.attach(context);
    const { helios } = context;
    const readout = this.readout;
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
// Each attachment gets a fresh instance bound to this view’s output element.
helios.registerBehavior(NodeReadout.id, options => new NodeReadout(readout, options));
helios.useBehavior(NodeReadout.id);
```

## Detach and reattach the listener

Click **Detach readout**, then click a node. Helios still selects the node and renders labels through its built-in behaviors, while the readout stays inactive. Reattach it and click again. The manager calls your behavior's inherited `detach()`, which runs all the cleanups registered in `attach()`.

```javascript sidecode title="Check cleanup by detaching and reattaching" height=420
//@REF HEADER custom_click_setup
//@REF BODY custom_click_listener
//@HEADER custom_detach_button
const toggle = document.createElement('button');
toggle.textContent = 'Detach readout';
//@BODY custom_click_detach
controls.append(toggle);
toggle.addEventListener('click', () => {
  if (helios.behaviors.has(NodeReadout.id)) {
    helios.behaviors.detach(NodeReadout.id);
    readout.textContent = 'Readout is inactive';
    toggle.textContent = 'Attach readout';
  } else {
    helios.useBehavior(NodeReadout.id);
    readout.textContent = 'Click a node';
    toggle.textContent = 'Detach readout';
  }
});
```

## Keep options and application state scoped

The registry factory closes over the output element for this view. `NodeReadout` keeps the element as an instance field. The base class serializes `this.options`, so its snapshot contains ordinary configuration data and you can detach and reattach the readout without saving a DOM object.

If your behavior owns additional state, implement `serialize()` and `restore(snapshot)` as a pair. To expose individual settings to Helios’s state manager, implement `stateEntries()` with the defaults, getters, and setters for those settings. At attachment the behavior manager registers them under `behaviors.<id>`. At detachment it unregisters them and calls `detach()`. Destroying the view detaches all active behaviors.

See the [Behavior base class](../../api/helios-web/Behavior.md), [BehaviorManager](../../api/helios-web/BehaviorManager.md), and [working with built-in behaviors](../advanced/behaviors.md).
