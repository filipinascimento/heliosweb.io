# Use Helios from another tool

Start with the same network in each tool. For example, [download the Iris network](../assets/umap/iris-embedding.zxnet) and [open it in the browser app](../getting-started/open-a-network.md). The file contains the flowers, their neighborhood edges, and their saved coordinates. You can also inspect that file from a terminal, load it in Python, or put it in a web page.

## Choose where to work

| What you want to do | Where to start |
| --- | --- |
| Let someone explore a graph on your website | [Install Helios Web in a browser app](../guides/installation.md) |
| Inspect files, automate repeated steps, or export figures from a script | [Helios CLI](helios-cli.md) |
| Work with a network alongside your Python analysis | [Helios Widget for Jupyter](helios-widget.md) |
| Open, edit, and save local network documents in a desktop host | [Helios Desktop](helios-desktop.md) |
| Have a coding agent build a standalone visualization | [Builder Skill](helios-web-builder-skill.md) |

## Inspect the same file from the terminal

Follow the [CLI setup](helios-cli.md#basic-commands), open a terminal in your downloads folder, and run the following command.

```sh
helios inspect iris-embedding.zxnet --json
```

Look for 150 nodes. A file inspection reads the graph without starting a visualization session. To work with it interactively, start one.

```sh
helios session start --network iris-embedding.zxnet
```

Use the returned session ID to [frame the network, export a figure, or stop the session](helios-cli.md#basic-commands).

## Carry work between tools

A graph attribute such as `species` travels in the ZXNet file. A color palette or camera pose belongs to the visualization. When someone else should see the same view, [save a graph with its view settings](../guides/advanced/sessions.md). The CLI can keep local sessions on disk. In a notebook, the Python network remains available for analysis after you close the visualization.

An agent can also [operate an existing CLI session](helios-cli.md#agentic-skill) or use the [Builder Skill](helios-web-builder-skill.md) to create an application someone else can run.

## API reference

[Web visualization](../api/helios-web/Helios.md) · [Python graph data](../api/helios-network-python/Network.md)
