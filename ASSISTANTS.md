# Assistant Guide

TypeOnly uses TypeScript declarations to validate data at runtime. The monorepo uses npm workspaces and Turbo.

Use Node.js 26. The ANTLR parser build also needs a JVM. Workspace setup installs dependencies and builds the packages. There is no dev server or port allocation.

## Verification

Run these commands from the repository root:

- `npm run build` — build all packages in [dependency order](docs/build-system.md).
- `npm test` — run workspace script tests, then [package tests](docs/testing.md#running-tests) through Turbo, which handles their build dependencies.
- `npm run lint` — check code and Markdown without rewriting files.
