# heliosweb.io

Standalone source for the Helios website and documentation.

- Homepage: https://heliosweb.io/
- App: https://heliosweb.io/app/
- Docs: https://heliosweb.io/docs/

## Build

```sh
python3 -m pip install -r requirements.txt
npm install
python3 scripts/build_docs.py
```

The release build installs `helios-network@0.12.1` and `helios-web@0.12.1`.
The current website runtime, examples, and `/app/` route are staged from the
installed `helios-network` and `helios-web` npm packages. API reference
generation reads Helios Web and Helios Network source checkouts so generated
reference pages come from the repositories, not from generated bundles.

For local website work against checkout builds, use npm links by package name:

```sh
cd <helios-network checkout>
npm run build
npm link

cd <helios-web checkout>
npm run build
npm link

cd <heliosweb.io checkout>
npm run link:local
npm run build
```

`package.json` still keeps real npm package references for release builds; the
local link only changes what `node_modules` resolves to on this machine.

For a local source override, set `HELIOS_WEB_SOURCE` or
`HELIOS_NETWORK_SOURCE`. If a checkout is not present, Helios Web can fall back
to `node_modules/helios-web/src`; Helios Network still needs the source checkout
for Python and native C reference pages.

## Interactive example controls

Put lesson buttons, sliders, selectors, and download actions in a row below the plot. In a Sidecode Header, use `createExamplePlot(container)` from `docs/assets/javascripts/example-plot.js`. Pass its `viewport` to Helios and add actions through `button(label, handler)` or append inputs to `controls`. The row wraps on narrow screens and reserves its own height. See [the force layout guide](docs/guides/advanced/layout.md) for an example.

## Versioned Docs

The docs version follows Helios Web. The website has its own patch version. To publish a versioned snapshot of the 0.12.1 docs, run:

```sh
mike deploy --push --update-aliases 0.12.1 latest
```

## Publishing a blog post

Add a Markdown file to `docs/blog/posts/` with a title heading and YAML front matter for `date`, `slug`, and `description`. An optional `cover` points to an image under `/docs/assets/`. Put `<!-- more -->` after the opening paragraph to end the excerpt. The build generates the blog index and shows the three newest published posts on the homepage. Set `draft: true` to keep a post unpublished.
