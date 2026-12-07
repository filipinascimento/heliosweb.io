---
date: 2026-12-07
slug: helios-web-0-11
description: Follow Valjean through a network of 77 characters with Mac trackpad zoom and the new label system.
cover: /docs/assets/blog/helios-0-11-labels.png
---

# Reading a crowded graph with Helios Web 0.11

Valjean is linked to 36 other characters in the *Les Misérables* network. Zoom out far enough to see the whole cast and it’s easy to lose track of him. In Helios Web 0.11 you can keep his name on screen while you explore the rest of the graph.

<!-- more -->

![Helios rendering of the Les Misérables character network, with Valjean selected in bold among the surrounding names.](../../assets/blog/helios-0-11-labels.png)

[Explore the character network](../../showcases/character-network.md)

## Zoom in where you’re looking

Put the pointer over a cluster and spread two fingers on a Mac trackpad. In a 2D view, that spot stays under the pointer as the surrounding nodes move apart. Pinch back to see where the cluster fits in the rest of the network. This works in Safari and Chrome. In 3D, pinching moves the camera closer or farther away. The mouse wheel and two-finger scrolling both still work.

## Whose name stays visible?

In the example, Valjean is already selected. His name is a little larger and bold. We’ve given the graph room for twelve regular labels. Helios gives selected characters first choice, followed by highlighted ones, and uses the remaining space for other visible characters. As you move around, it keeps names in place where it can and makes room when they crowd together.

Try changing the example’s label mode to `selected-only`. Valjean’s name stays visible. Hover over one of his neighbors and that character’s name appears too, just long enough to read it. This is handy when you’re following a few people through a network and occasionally want to know who else is nearby.

If you embed Helios, the example uses `helios.labels({ mode: 'auto', source: 'Name', maxVisible: 12 })`. Switch the mode to `'selected-only'` to follow your selection. These modes replace the older `enabled` and `selectionMode` options.

## Where the renderer spends less time

Changing the color of a density map used to make Helios calculate the density again, even when every node was still in the same place. Now it can reuse that calculation. In a WebGPU test with a million stationary nodes, the renderer went from about 1.5 to 61 completed frames per second while editing the density style. Moving the nodes changes the density itself, so those edits still require fresh work.

We also changed how WebGL updates positions. It keeps the space it has already allocated for a graph’s attributes. In a separate million-node position-edit test, that cut the time per completed frame by about 8%. [Measurements and test conditions](https://github.com/filipinascimento/helios-web/blob/v0.11.0/docs/rendering-performance-recheck-2026-10-30.md)
