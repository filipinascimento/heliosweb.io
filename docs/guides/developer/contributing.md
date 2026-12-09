# Contribute to Helios

Start in the package that owns the behavior you want to change. A change to graph data may need checks in both the graph library and its renderer. A change to an example can often be verified in the docs site alone.

| Change | Start in | Verify |
| --- | --- | --- |
| Graph schema, topology, queries, or binary formats | [helios-network](https://github.com/filipinascimento/helios-network) | The package’s tests and a round trip through any file formats you changed |
| Rendering, layout, interaction, or behaviors | [helios-web](https://github.com/filipinascimento/helios-web) | Unit and browser tests, plus the affected examples |
| Tutorial, navigation, or showcase | [heliosweb.io](https://github.com/filipinascimento/heliosweb.io) | Strict site build, internal links, and the interactions described on the page |
| CLI commands and session automation | [helios-cli](https://github.com/filipinascimento/helios-cli) | CLI tests and the affected command |
| Agent instructions or starter projects | [helios-web-builder-skill](https://github.com/filipinascimento/helios-web-builder-skill) | Build and run the affected template |
| Public API descriptions | The owning package’s source annotations | Regenerate the site reference and open the affected symbol pages |

Use [the build and test commands](../development.md) for local setup and package linking. For a change that spans Network and Web, rebuild the graph package first and link it locally before testing the renderer. The build logs identify the bundles that the documentation examples loaded.

## Prepare a change for review

Include how to reproduce a bug or observe the new behavior, and point to the test or example that checks it. For a new public option, update the owning source annotation and add an example with the expected result. Follow [the API documentation pipeline](../api-docs-pipeline.md) to regenerate reference pages.

When reviewing a runnable lesson, use its Header and Body tabs and run it from a fresh page. Perform the same interactions the lesson describes, then repeat after one edit. Check the Console and verify that a rerun replaces the previous view. Use the [visual example validator](../development.md#visual-example-qa) for the maintained browser checks.

## API reference

[Helios Web API](../../api/helios-web/index.md) · [Helios Network JS/WASM API](../../api/helios-network-js-wasm/index.md) · [Native C API](../../api/helios-network-native-c/index.md)
