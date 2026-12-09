# Work with Helios behaviors

In Helios Web, a behavior owns the state and operations for one feature of a view. App code and built-in panels can call the same behavior, including in an embed where the panels are hidden. For example, the selection behavior keeps track of the selected node and edge IDs. The labels behavior reads those states and draws the names. A toolbar button and a search box can both use the same selection instance.

## How a view gets its behaviors

When you call `new Helios(network, options)`, Helios creates a **registry** of behavior types and a **manager** for that view’s active instances. By default it attaches these ten built-ins:

| Area | Behavior IDs | What they manage |
| --- | --- | --- |
| Drawing and movement | `appearance`, `layout` | Rendering settings and the active layout |
| Visual encodings | `mappers`, `labels`, `legends` | Attribute mappings, node labels, and their legends |
| Exploration | `selection`, `hover`, `filters` | Selected elements, the current pointer target, and graph filters |
| Application tools | `interface`, `exporter` | Controls and panels, and figure export |

To set initial options for a built-in, pass them under its ID. This example starts with labels for selected nodes:

```js
const helios = new Helios(network, {
  container,
  behaviors: { labels: { mode: 'selected-only', source: 'name' } },
});
await helios.ready;
```

`helios.behavior.labels` and `helios.getBehavior('labels')` resolve the registered behavior and attach it if necessary. Use `helios.behaviors.get('labels')` when you only want to inspect what is attached. It returns the active instance or `null`. `helios.behaviors.entries()` lists the attached IDs and instances. To skip eager attachment at construction, pass `behaviors: false` for the default set or `behaviors: { hover: false }` for a single behavior. Its type stays registered and later code can still resolve it.

## Keep a selected label visible

Click Build or Test. Hover describes where the pointer is right now. Selection gives you a target that stays active when the pointer moves away. The labels behavior reads the selection and displays those names. Click the background to clear it.

```javascript sidecode title="Label nodes through selection" height=420
//@HEADER behavior_graph
import HeliosNetwork from 'helios-network';
import { Helios, SelectedEdgeDirection } from 'helios-web';

const network = await HeliosNetwork.create({ directed: true });
const [build, test, pack, deploy] = network.addNodes(4);
network.addEdges([[build, test], [build, pack], [test, deploy], [pack, deploy]]);
network.nodeAttribute('name', ['Build', 'Test', 'Package', 'Deploy']);
network.nodeAttribute('_helios_visuals_position', [
  [-90, 0, 0], [0, 48, 0], [0, -48, 0], [90, 0, 0],
], { type: 'float', dimension: 3 });

const helios = new Helios(network, { container, mode: '2d', layout: { type: 'static' } });
registerCleanup(() => helios.destroy());
await helios.ready;
helios.edgeDecoration('arrow');
helios.frameNetwork({ animate: false });
//@BODY behavior_labels
const labels = helios.behavior.labels;
labels.update({ source: 'name', mode: 'selected-only', minScreenRadiusPx: 0 });
helios.behavior.selection.setNodeSelected(test, true);
```

## Follow a dependency in one direction

In this pipeline arrows go from prerequisites to their consumers. Select **Test** with `Outgoing` and follow the emphasized edge toward **Deploy**. Edit `Outgoing` to `Incoming` and run again to trace back to **Build**. `Both` follows both endpoints. Direction applies to connected edges emphasized through node selection. Undirected graphs use both endpoints.

```javascript sidecode title="Highlight downstream or upstream steps" height=420
//@REF HEADER behavior_graph
//@REF BODY behavior_labels
//@BODY behavior_direction
helios.behavior.selection.update({
  selectedConnectedEdges: true,
  selectedEdgeDirection: SelectedEdgeDirection.Outgoing,
});
```

In the app, use **Selection → Interaction → Connected Edges** and change **Edge direction**. Use a render filter when you want to hide other nodes and edges. See [layout and filtering](../../examples/helios-web/layouts-filters.md).

## Save and restore one behavior’s settings

Select a node so you can see its label. The example saves the labels behavior’s settings, switches to automatic labels, then restores the saved settings. Comment out the final line and run the example again to see the automatic mode. The graph and its selection are shared across these changes.

```javascript sidecode title="Restore the labels behavior’s settings" height=420
//@REF HEADER behavior_graph
//@REF BODY behavior_labels
//@BODY behavior_restore
const saved = labels.serialize();
labels.update({ mode: 'auto' });
labels.restore(saved);
```

For several behaviors, `helios.behaviors.serialize()` returns an object keyed by ID. `helios.behaviors.restore(snapshot)` passes each entry to the matching behavior, attaching a registered type if needed. These snapshots hold behavior state. To save the network and reopen a whole view, see [sessions and persistence](sessions.md).

## Attach an application-specific behavior

Register a constructor or factory with `helios.registerBehavior(id, factory)`, then call `helios.useBehavior(id, options)` to create and attach its instance. Calling `useBehavior` again with options updates the active instance. `helios.behaviors.detach(id)` runs its cleanup and removes that instance. Its registered type remains available for the next attachment.

For a one-off response to a node click, subscribe with `helios.on(EVENTS.NODE_CLICK, handler)`. To give a feature its own attach/detach lifecycle, follow [Write a custom behavior](../developer/custom-behaviors.md). The example there lets you detach a click readout while the ordinary selection behavior keeps working.

[Behavior manager source for 0.12.0](https://github.com/filipinascimento/helios-web/blob/v0.12.0/src/behaviors/BehaviorManager.js) · [Built-in registry](https://github.com/filipinascimento/helios-web/blob/v0.12.0/src/behaviors/index.js)

## API reference

[Behavior lifecycle](../../api/helios-web/Behavior.md) · [Behavior manager](../../api/helios-web/BehaviorManager.md) · [Behavior registry](../../api/helios-web/BehaviorRegistry.md)
