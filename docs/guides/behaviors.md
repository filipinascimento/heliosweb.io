# Behaviors

Helios Web behaviors are reusable units of application logic that sit above the renderer and below UI panels. They are the public path for selection, hover, labels, legends, layout, mappers, filters, appearance, export, interface state, and persistence-aware workflows.

The API reference is generated from the public `helios-web/src/index.js` export surface. Authored behavior guides should use only symbols exported there.

Common public entry points include `Behavior`, `BehaviorRegistry`, `BehaviorManager`, `SelectionBehavior`, `HoverBehavior`, `LabelsBehavior`, `LegendsBehavior`, `LayoutBehavior`, `AppearanceBehavior`, and `createDefaultBehaviorRegistry`.

## Select incoming or outgoing edges

A selected node can emphasize its connected edges. On directed networks, choose whether the selection follows edges leaving the node, entering the node, or both. In the app, open **Selection → Interaction → Connected Edges** and change **Edge direction**.

```js
import { SelectedEdgeDirection } from 'helios-web';

helios.behavior.selection.update({
  selectedConnectedEdges: true,
  selectedEdgeDirection: SelectedEdgeDirection.Outgoing,
});
```

Use `'outgoing'`, `'incoming'`, or `'both'` (the default) directly if you prefer. Direction applies to the edges styled through node selection. You can also select an individual edge directly. Undirected networks use both endpoints. [Try switching direction in a build pipeline](../examples/helios-web/directed-edges.md#follow-one-direction-on-selection).

## Hover and follow a moving node

Leave the pointer still while a layout runs. Hover tracks the node or edge that moves underneath it, then resumes at the resting pointer after a mouse drag or trackpad zoom. Subscribe to `EVENTS.NODE_HOVER_IN` and `EVENTS.NODE_HOVER_OUT` to update a details view as the hovered node changes. See [Label selected nodes](../examples/helios-web/interaction-labels.md) for an event handler.

Double-click a node to keep it centered while the layout runs. The first click identifies the target even if the node moves before the second click. Pan or zoom to stop following. To start following in code, call `helios.cameraFollowNodes([nodeId])`. For graph-wide camera automation, `helios.cameraControls({ autoFitIntervalMs: 1500 })` sets the base interval for sampling bounds during a moving layout.

## API reference

[Selection behavior](../api/helios-web/SelectionBehavior.md) · [Hover behavior](../api/helios-web/HoverBehavior.md) · [Camera and view](../api/helios-web/Helios.md#api-camera-and-view)
