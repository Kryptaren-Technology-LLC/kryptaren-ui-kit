# Kryptaren integrations

This package follows the useful integration shape of modern UI kits while keeping the implementation original. The integrations below are the supported first wave.

## Gemini CLI

Run Gemini in the package or monorepo workspace. `GEMINI.md` is already included and points the agent to the original-source, Nuxt-first contract. Gemini can use the same workspace MCP definition in `.agents/mcp_config.json`.

```sh
gemini
```

## Google Antigravity

Antigravity reads workspace MCP servers from `.agents/mcp_config.json`. Open the project as a workspace, refresh MCP servers, then use the `kryptaren-ui` tools. The server is local and read-only: it discovers Kryptaren adapters and icons and returns local CLI commands; it does not fetch or copy reference-library code.

## Codex MCP

Codex can use the project-scoped `.codex/config.toml`. From the package root:

```sh
codex mcp list
```

The local server exposes `search_components`, `search_icons`, and `list_components`. Component changes still happen through an explicit CLI command or a reviewed source edit.

## Monorepo

Keep the kit in `packages/kryptaren-ui-kit` and consume it from apps through the workspace package name. Applications should import public contracts only:

```ts
import { KryptarenAppShell } from '@kryptaren/ui-kit/vue'
import { iconPath } from '@kryptaren/ui-kit/icons'
```

Do not deep-import another package's private files. Each app owns its Nuxt/Next entry and adds `@kryptaren/ui-kit/styles.css` once at the application boundary. Run tests from the kit package before publishing a workspace change.

## Nuxt 3

Add the global stylesheet once in `nuxt.config.ts`:

```ts
export default defineNuxtConfig({ css: ['@kryptaren/ui-kit/styles.css'] })
```

Use the Vue entry in pages or components. The kit does not install Nuxt, register a plugin, persist theme state, or perform navigation/permission checks. See `integrations/nuxt/`.

## Vue 3 / Vite

Import the global stylesheet once from `main.ts`, then import components from `@kryptaren/ui-kit/vue`. Keep `KryptarenAppShell` inside the app root so the theme attribute scopes the interface. See `integrations/vue/`.

## Next.js

For App Router, import the stylesheet from `app/layout.tsx`; for Pages Router, import it from `pages/_app.tsx`. Use React components from `@kryptaren/ui-kit/react`. No provider is required. See `integrations/next/`.

## Nuxt 3

Install the package in the Nuxt application, then add the global stylesheet once in `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  css: ['@kryptaren/ui-kit/styles.css'],
})
```

Use the Vue entry in pages or components. The kit does not install Nuxt, register a plugin, persist theme state, or perform navigation/permission checks. See `integrations/nuxt/` for a minimal app configuration and shell example.

## Vue 3 / Vite

Import the global stylesheet once from `main.ts` or the application root:

```ts
import '@kryptaren/ui-kit/styles.css'
```

Then import components from `@kryptaren/ui-kit/vue`. Keep `KryptarenAppShell` inside the app root so the theme attribute scopes the complete interface. See `integrations/vue/`.

## Next.js

For App Router, import the stylesheet from `app/layout.tsx`; for Pages Router, import it from `pages/_app.tsx`. Use React components from `@kryptaren/ui-kit/react`. The package has no provider requirement, so Server Components can render logos and static UI while interactive shield motion remains a client concern. See `integrations/next/` for both router snippets.
