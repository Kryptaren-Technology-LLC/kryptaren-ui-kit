# Kryptaren UI Kit

A proprietary UI kit by **Kryptaren Technology LLC** for building readable, responsive product interfaces with React/Next.js and Vue/Nuxt. The visual system uses graphite surfaces, Sapphire accents, and coordinated light and dark themes.

> **Release status:** This repository is the public home for release notes and approved downloads. The first public preview has not been released yet.

## What the kit covers

- Theme tokens, layout primitives, typography, and original icons.
- Form controls, navigation, dialogs, alerts, badges, and animated security shields.
- Data grids, Kanban, galleries, calendars, timelines, metrics, and charts.
- A separate project CLI and a local, read-only MCP tool for component discovery.

Release notes will distinguish shipped features and tested examples from work in progress.

## Quick start

After a preview is published, and once you have the appropriate license:

```sh
npm install @kryptaren/ui-kit@preview
```

Import the kit stylesheet once at your application entry point. Then import components from the public framework entry point:

```ts
// React / Next.js
import '@kryptaren/ui-kit/styles.css'
import { Button } from '@kryptaren/ui-kit/react'
```

```ts
// Vue / Nuxt
import '@kryptaren/ui-kit/styles.css'
import { KryptarenButton } from '@kryptaren/ui-kit/vue'
```

## Docs, Playground, and developer tools

The Docs and Playground will show real package components with synthetic examples. They do not use customer data or expose the MCP tool as a network service. CLI and MCP setup instructions will accompany the preview.

## Commercial license

**This is not an open-source project.** The repository and release packages may be publicly visible; visibility does not grant permission to integrate or ship the kit. Product, client, or production use requires a separate written license from Kryptaren Technology LLC. See [LICENSE](./LICENSE). Third-party materials keep their own licenses and notices.
