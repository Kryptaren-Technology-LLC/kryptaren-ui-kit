# Kryptaren UI Kit

![Kryptaren UI Kit. Graphite surfaces, a Sapphire primary action, and a compact component preview.](assets/ui-kit-preview.svg)

We built Kryptaren UI Kit for software people use every day: dashboards, data views, account flows, and the controls that connect them. React and Vue use the same graphite surfaces, Safir accents, and light and dark tokens.

This first preview is for testing integrations. Build and install checks cover the shipped packages; the Docs and Playground are still being refined. We aren't tagging this release as `latest`.

## Get the preview

- [UI Kit package](releases/v0.5.8-preview.5/kryptaren-ui-kit-0.5.8-preview.5.tgz)
- [CLI package](releases/v0.5.8-preview.5/kryptaren-ui-kit-cli-0.1.4-preview.1.tgz)
- [SHA-256 checksums](releases/v0.5.8-preview.5/SHA256SUMS)

Download the archive you need and install it from your project:

```sh
npm install ./kryptaren-ui-kit-0.5.8-preview.5.tgz
```

When using npmjs, install the `preview` tag rather than relying on the default tag.

## Use a component

Import the stylesheet once at your application entry point. Put `data-kr-theme="light"` or `data-kr-theme="dark"` on the app root.

```ts
import '@kryptaren/ui-kit/styles.css'
import { Button } from '@kryptaren/ui-kit/react'
```

For Vue or Nuxt, import `KryptarenButton` from `@kryptaren/ui-kit/vue`. The package's React and Vue entry points also include navigation, charts, forms, and data-view components.

The separate CLI scaffolds project files. The `kryptaren-ui-mcp` command supplied by the UI package runs locally over stdio and answers component and icon lookups. It doesn't open a public server.

## Commercial license

Public download does not grant the right to integrate or ship the Kit. Product, client, and production use require a written license from Kryptaren Technology LLC. See [LICENSE](LICENSE). Third-party fonts and flags retain their own notices.


## Source code

- [UI Kit source](packages/ui-kit/src): React and Vue components, styles, and type definitions.
- [CLI source](packages/ui-kit-cli/bin): the executable that sets up the kit in a project.
- [MCP source](packages/ui-kit/scripts/kryptaren-mcp.mjs): the local component discovery server.

Run the source tests with `node --test packages/ui-kit/test/*.test.mjs`. To regenerate the Safir CSS tokens and embedded SVGs after editing the source assets, run `node packages/ui-kit/scripts/generate.mjs`.

The source is visible for review. Its use remains subject to the [commercial license](LICENSE).
