# Kryptaren UI Kit
Proprietary React/Next and Vue/Nuxt components, Safir/Graphite design tokens, layouts and assets by Kryptaren Technology LLC.

This is a prerelease. A public download does not grant the right to integrate or ship the Kit. See [LICENSE](LICENSE). Third-party flag and font notices are included under assets.

## Install the preview

Once this version is available on npm: `npm install @kryptaren/ui-kit@preview`. For the GitHub download, install the downloaded archive with `npm install ./kryptaren-ui-kit-0.5.8-preview.5.tgz`.

Import `@kryptaren/ui-kit/styles.css` once. React imports named components from `@kryptaren/ui-kit/react` (e.g. `Button`). Vue imports named components from `@kryptaren/ui-kit/vue` (e.g. `KryptarenButton`). Set `data-kr-theme="light"` or `data-kr-theme="dark"` at the application root.

For a local, read-only stdio MCP server after installation, run `./node_modules/.bin/kryptaren-ui-mcp`. The CLI is a separate distribution: `@kryptaren/ui-kit-cli`. No public MCP service is required.

See the [public release repository](https://github.com/Kryptaren-Technology-LLC/kryptaren-ui-kit) for status.
