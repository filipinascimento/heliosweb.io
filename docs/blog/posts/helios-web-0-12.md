---
date: 2026-12-09
slug: helios-web-0-12
description: Give directed edges, repeated connections, and self-loops room to be read, then export the view as an editable figure.
cover: /docs/assets/blog/helios-0-12-geometry.png
---

# Drawing relationships with Helios Web 0.12

A network can have several relationships between the same two nodes. When they all occupy one line, a return connection can disappear beneath an outgoing one. Helios Web 0.12 gives those edges separate paths, adds arrowheads and self-loops, and can export the resulting view as an editable SVG.

<!-- more -->

![Helios rendering of four pairs of differently shaped nodes. The first pair has three directed connections and two self-loops; other pairs show solid and dashed edges and arrowheads.](../../assets/blog/helios-0-12-geometry.png)

## Give each connection a path

In the example above, the first pair has two connections going one way and one coming back. Straight offsets place them in separate lanes. Curved routing bends the lanes apart. The two loops belong to the node on the left. Arrowheads show direction, and dashed lines distinguish another relationship.

[Try the network in Helios](/app/?dataset=parallel-edges&loops=1&mode=2d&session=0). Under **Appearance → Edges**, switch **Parallel edges** from **Straight offsets** to **Curved**, then try the arrowhead options. Enable **Selection → Interaction → Edge Hover** to highlight each path as you move the pointer. The [parallel edges and loops guide](../../examples/helios-web/parallel-edges-and-loops.md) explains the settings and their JavaScript equivalents.

The example also uses different node shapes. Shape and edge decoration can be mapped from attributes, so the same visual rule can apply throughout a dataset. For instance, a relationship category can choose between a solid line, a dashed line, an arrow, and a dashed arrow. See [directed edges and styles](../../examples/helios-web/directed-edges.md) for a mapping example.

## Take the view into a figure

Open **Data → Figure** in the example and choose **SVG → Editable vectors**. The export keeps nodes, curves, loops, arrowheads, and dash patterns as editable geometry. You can include labels and legends as well. [Label mappings](../../examples/helios-web/mapped-labels.md) let you vary label size and style by node attributes. Each node and edge carries its network ID in the SVG, making it easier to find an element in a vector editor.

For a figure that needs the live renderer's shading or density effects, choose **Image with vector overlays** instead. That places the rendered graph in the SVG as an image while keeping labels and legend text editable. The [figure export guide](../../examples/helios-web/persistence-export.md) covers both choices.
