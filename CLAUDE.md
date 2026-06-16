# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is the [Expo](https://expo.dev) monorepo — the Expo SDK, CLI, routing library, documentation, and supporting tooling for building cross-platform (iOS, Android, Web) React Native apps. It is a Yarn workspace monorepo with three major areas:

- `packages/` — 115+ SDK packages published under `expo` or `@expo/*` namespaces
- `apps/` — test/demo apps (`bare-expo`, `test-suite`, `native-component-list`, `expo-go`, `docs`)
- `tools/` — the internal `expotools` CLI (`et`) used for release/changelog automation

Development environment does **not** support Windows natively — use WSL if on Windows.

## Key Commands

### Root (monorepo-wide)

```bash
yarn install          # Install all workspace dependencies
yarn lint             # ESLint entire repo
yarn lint --fix       # Auto-fix ESLint violations
```

### Per SDK package (run from `packages/<package>/`)

```bash
yarn build            # Compile TypeScript → build/ via SWC (watch mode by default)
yarn typecheck        # TypeScript type-check without emitting
yarn lint             # ESLint
yarn lint --fix
yarn test             # Run Jest (multi-platform: iOS, Android, web, Node)
yarn test:tsd         # Run TypeScript definition tests (jest-runner-tsd)
yarn test:rsc         # React Server Component tests (expo-router only)
```

To run a single test file or filter by name:
```bash
yarn test path/to/test-file.ts
yarn test --testNamePattern="my test name"
```

During `yarn test` interactive mode, press `X` to select a specific platform (iOS, Android, web, Node) to test.

### CLI package (`packages/@expo/cli/`)

```bash
yarn build            # Taskr + SWC compilation
yarn prepare          # Optimized release build
yarn test             # Unit tests
yarn test:e2e         # Jest-based E2E tests
yarn test:playwright  # Playwright browser tests
```

### Apps (`apps/bare-expo/`, etc.)

```bash
yarn ios              # Build/run on iOS simulator
yarn android          # Build/run on Android emulator
yarn start            # Start Expo dev server
yarn test:ios         # Run E2E test suite on iOS
yarn test:android     # Run E2E test suite on Android
yarn edit:ios         # Open in Xcode
yarn edit:android     # Open in Android Studio
```

### Docs (`apps/docs/` or `docs/`)

```bash
yarn                  # Install (uses Node version from volta in docs/package.json)
yarn dev              # Start Next.js dev server on port 3002
```

### ExpoTools CLI (`et`)

```bash
node ./tools/bin/expotools.js <command>   # or `et` if on PATH via .envrc
et generate-docs-api-data -p <package-name>   # Regenerate API docs for a package
et add-changelog                               # Interactive changelog entry helper
```

## Architecture

### Build system

All packages compile TypeScript to `build/` using either:
- **`expo-module build`** — wrapper from `expo-module-scripts` used by most SDK packages
- **Taskr + SWC** — used by `@expo/cli` (see `packages/@expo/cli/taskfile-swc.js`)

**The `build/` directory is committed.** CI and app workspaces depend on pre-built output so nobody needs to rebuild every package on checkout.

Per-package `tsconfig.json` files extend `expo-module-scripts/tsconfig.base` (or `tsconfig.node` for Node-only code) and emit to `./build`.

### Testing architecture

Tests use `jest-expo` presets with **multi-platform project configuration**. Each test run spawns separate Jest projects for iOS, Android, web, and Node. Platform-specific test files use extension suffixes:

| Suffix | Platforms |
|---|---|
| `.test.ts` | All |
| `.test.ios.ts` | iOS only |
| `.test.android.ts` | Android only |
| `.test.native.ts` | iOS + Android |
| `.test.web.ts` | Web only |
| `.test.node.ts` | Node only |

Unit tests live in `src/__tests__/` and follow the `*-test.ts` or `*-test.tsx` naming convention. New native bridged functions must be added to `packages/jest-expo/src/preset/expoModules.js` for proper mocking.

E2E tests live in `apps/test-suite/tests/` and are run via `bare-expo`. When adding a new test file, register it in `apps/test-suite/TestUtils.js` and, if it can run automatically, in `apps/bare-expo/e2e/TestSuite-test.native.js`.

### Package structure

```
packages/expo-<name>/
├── src/
│   ├── __tests__/         # Unit tests
│   ├── index.ts           # Public entry point
│   └── *.ios.ts / *.android.ts / *.web.ts   # Platform-specific implementations
├── build/                 # Compiled output (committed)
├── expo-module.config.json
├── jest.config.js
└── tsconfig.json
```

### Expo Router

`packages/expo-router` is the file-based routing solution built on React Navigation. It uses a non-standard jest config (multi-platform projects + TSD type tests) — see `packages/expo-router/jest.config.js`. Run `yarn test:tsd` to validate generated route types. RSC (React Server Component) tests are in `src/__rsc_tests__/`.

### Native modules

Native module platforms are declared in `expo-module.config.json`:
```json
{ "platforms": ["apple", "android"], "apple": { "modules": ["..."] }, "android": { "modules": ["..."] } }
```

The monorepo forks React Native at `react-native-lab/react-native` with minimal Expo-specific patches. It diverges as little as possible from the upstream version declared in its `package.json`.

### State management (Expo Go app)

`apps/expo-go/src/redux/` uses Redux with separate Actions/Reducer files per domain (`History`, `Session`, `Settings`). Custom hooks live in `redux/Hooks.ts`. The API layer splits into Apollo Client (GraphQL) and `APIV2Client.ts` (REST).

## Code Conventions

### Linting & formatting

ESLint (`eslint-config-universe/native`, `/node`, `/web`) combined with Prettier handles all formatting. Prettier runs as part of ESLint — `yarn lint --fix` reformats code. Settings in `.prettierrc`: 100-char print width, 2-space indent, single quotes, `es5` trailing commas.

Never use `/* eslint-disable */` — adjust the config instead.

### Commit messages

Format: `[platform][api] Title`  
Example: `[ios][video] Fixed black screen bug that appears on older devices`

### Changelogs

Every user-facing change needs a `CHANGELOG.md` entry in the affected package under the `Unpublished` section. Categories:
- **🛠 Breaking changes** — triggers major version bump
- **🎉 New features** — triggers at least minor bump
- **🐛 Bug fixes**
- **⚠️ Notices** — deprecations, subtle behavior changes
- **💡 Others** — internal/non-user-facing

Entries must be concise, contain links to the PR and author GitHub profile (the expo-bot will suggest these in code review), and use only plain text + links (no nested markdown).

Use `et add-changelog` to interactively create entries.

### Before submitting a PR

1. Run `yarn build` in any modified package
2. Run `yarn lint --fix` and ensure `yarn lint` passes cleanly
3. Run `yarn test` to verify all platforms
4. Update `CHANGELOG.md`
5. Remove all `console.log`s and commented-out code blocks
6. If a package's public API changed, regenerate docs with `et generate-docs-api-data -p <package-name>`

## Setup Notes

- **direnv** is required — run `direnv allow` after cloning to activate `.envrc` (sets Ruby version, Android SDK, git hooks)
- **Ruby 3.3** is required for iOS tooling
- **git-lfs** must be installed
- For Android: JDK 17 (zulu17 recommended), `ANDROID_SDK_ROOT` must be set
- For native iOS development: latest Xcode + command line tools
- Use `apps/bare-expo` for SDK development (not Expo Go, which requires API tokens)
