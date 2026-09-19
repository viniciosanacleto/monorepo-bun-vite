# Turborepo starter

This Turborepo starter is maintained by the Turborepo core team.

## Using this example

Run the following command:

```sh
npx create-turbo@latest
```

## What's inside?

This Turborepo includes the following packages/apps:

### Apps and Packages

- `docs`: a [Next.js](https://nextjs.org/) app
- `web`: another [Next.js](https://nextjs.org/) app
- `@repo/ui`: a stub React component library shared by both `web` and `docs` applications
- `@repo/eslint-config`: `eslint` configurations (includes `eslint-config-next` and `eslint-config-prettier`)
- `@repo/typescript-config`: `tsconfig.json`s used throughout the monorepo

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This Turborepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting

### Build

To build all apps and packages, run the following command:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo build
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo build
bun dlx turbo build
bun exec turbo build
```

You can build a specific package by using a [filter](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters):

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo build --filter=docs
```

Without global `turbo`:

```sh
npx turbo build --filter=docs
bun exec turbo build --filter=docs
bun exec turbo build --filter=docs
```

### Develop

To develop all apps and packages, run the following command:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo dev
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo dev
bun exec turbo dev
bun exec turbo dev
```

You can develop a specific package by using a [filter](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters):

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo dev --filter=web
```

Without global `turbo`:

```sh
npx turbo dev --filter=web
bun exec turbo dev --filter=web
bun exec turbo dev --filter=web
```

### Remote Caching

> [!TIP]
> Vercel Remote Cache is free for all plans. Get started today at [vercel.com](https://vercel.com/signup?utm_source=remote-cache-sdk&utm_campaign=free_remote_cache).

Turborepo can use a technique known as [Remote Caching](https://turborepo.dev/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

By default, Turborepo will cache locally. To enable Remote Caching you will need an account with Vercel. If you don't have an account you can [create one](https://vercel.com/signup?utm_source=turborepo-examples), then enter the following commands:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo login
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo login
bun exec turbo login
bun exec turbo login
```

This will authenticate the Turborepo CLI with your [Vercel account](https://vercel.com/docs/concepts/personal-accounts/overview).

Next, you can link your Turborepo to your Remote Cache by running the following command from the root of your Turborepo:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo link
```

Without global `turbo`:

```sh
npx turbo link
bun exec turbo link
bun exec turbo link
```

## Versioning

This project's dependencies are periodically bumped to the latest stable release available for each package. The table below tracks the most recent pass.

### 2026-09-19

All workspaces (`root`, `apps/api`, `apps/front`) were updated to the latest stable versions available on npm at the time.

| Package | Workspace | Before | After |
|---|---|---|---|
| `prettier` | root | `^3.7.4` | `^3.9.8` |
| `turbo` | root | `^2.9.14` | `^2.11.2` |
| `typescript` | root | `5.9.2` | `5.9.3` |
| `knex` | api | `^3.2.10` | `^3.3.0` |
| `pg` | api | `^8.21.0` | `^8.23.0` |
| `zod` | api | `^4.4.3` | `^4.6.5` |
| `@types/pg` | api | `^8.20.0` | `^8.23.1` |
| `react` / `react-dom` | front | `^19.2.6` | `^19.3.0` |
| `@types/react` / `@types/react-dom` | front | `^19.2.14` / `^19.2.3` | `^19.3.0` |
| `@types/node` | front | `^24.12.3` | `^26.6.2` |
| `@vitejs/plugin-react` | front | `^6.0.1` | `^6.1.1` |
| `eslint` | front | `^10.3.0` | `^10.11.0` |
| `eslint-plugin-react-refresh` | front | `^0.5.2` | `^0.5.7` |
| `globals` | front | `^17.6.0` | `^17.12.0` |
| `typescript` | front | `~6.0.2` | `~6.0.3` |
| `typescript-eslint` | front | `^8.59.2` | `^8.70.0` |
| `vite` | front | `^8.0.12` | `^8.3.0` |

`cors`, `express`, `@types/cors`, `@types/express`, `@eslint/js` and `eslint-plugin-react-hooks` were already on their latest stable release and required no change.

**Held back on purpose:** `typescript` was **not** bumped to the newly released `7.0.2` in any workspace. `typescript-eslint@8.70.0` (used by `apps/front`) currently only supports `typescript` `>=4.8.4 <6.1.0`, so upgrading would have broken linting. `typescript` stays on the latest `5.x`/`6.0.x` line until `typescript-eslint` adds v7 support.

**Codebase changes required by this update:**

- `apps/api`: `knex@3.3.0` introduced a new `mariadb` dialect. Since `mariadb` isn't a project dependency, `bun build` tried to bundle it and failed with `Could not resolve: "mariadb/callback"`. Fixed by adding `--external mariadb` to the `build` script in `apps/api/package.json`, alongside the other optional DB drivers that were already externalized (`better-sqlite3`, `tedious`, `oracledb`, `mysql`, `mysql2`, `sqlite3`).

No other source code changes were needed — `apps/front` builds and lints cleanly against the new versions.

**Known pre-existing gap (unrelated to this update):** `apps/api`'s `lint` script invokes `eslint`, but the package has no `eslint` dependency or `eslint.config.js`, so `bun run lint` fails with `eslint: command not found`. This predates this changelog entry and was not introduced by it.

## Useful Links

Learn more about the power of Turborepo:

- [Tasks](https://turborepo.dev/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.dev/docs/crafting-your-repository/caching)
- [Remote Caching](https://turborepo.dev/docs/core-concepts/remote-caching)
- [Filtering](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters)
- [Configuration Options](https://turborepo.dev/docs/reference/configuration)
- [CLI Usage](https://turborepo.dev/docs/reference/command-line-reference)
