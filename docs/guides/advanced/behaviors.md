# Compose interaction behaviors

Use [events](../../api/helios-web/Helios.md) to react to a click or a hover. Use a built-in behavior to change the interaction state. This lets a click, a search result, and a session restore all update the same selection and labels.

## Setup

The Header tab defines a four-node directed pipeline and initializes Helios. Use the matching [setup in your own page](../index.md), then apply each behavior after the view is ready.

## Keep a selected label visible

Click Build or Test. Hover describes where the pointer is right now. Selection gives you a target that stays active when the pointer moves away. The labels behavior reads the selection and displays those names. Click the background to clear it.

```javascript sidecode title="Label nodes through selection" height=420
//@HEADER behavior_graph
import HeliosNetwork from 'helios-network';
import { EVENTS, Helios, SelectedEdgeDirection } from 'helios-web';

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
helios.labels({ source: 'name', mode: 'selected-only', minScreenRadiusPx: 0 });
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

## React to a hover without changing the selection

Hover a node while Test stays selected. The status shows where the pointer is now. When the pointer leaves the node, the status clears and Test remains selected. This pattern also works for a sidebar that looks up additional details by node ID.

```javascript sidecode title="Show hover details beside a selected node" height=420
//@REF HEADER behavior_graph
//@REF BODY behavior_labels
//@HEADER behavior_hover_output
function makeReadout() {
  container.style.position = 'relative';
  const output = document.createElement('output');
  output.style.cssText = 'position:absolute; top:12px; left:48px; z-index:10; background:white; color:#222; padding:6px';
  output.textContent = 'Hover a node';
  container.append(output);
  return output;
}
//@BODY behavior_hover_details
const status = makeReadout();

registerCleanup(helios.on(EVENTS.NODE_HOVER_IN, event => {
  const node = event.detail.index;
  status.textContent = network.getNodeStringAttribute('name', node);
}));
registerCleanup(helios.on(EVENTS.NODE_HOVER_OUT, () => {
  status.textContent = 'Hover a node';
}));
```

## Choose where to put an interaction

- A details panel that changes on hover can subscribe to `EVENTS.NODE_HOVER_IN` and `EVENTS.NODE_HOVER_OUT`. Hover updates as moving nodes pass under a stationary pointer.
- A search result should call the selection behavior so it gets the same labels and styles as a clicked node. [Find and select nodes](../../examples/helios-web/find-nodes.md).
- An interaction shared by several embeds can attach and clean up its own handlers in a [custom behavior](../developer/custom-behaviors.md).
