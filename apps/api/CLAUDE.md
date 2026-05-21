---
description: Use Bun instead of Node.js, npm, pnpm, or vite.
globs: "*.ts, *.tsx, *.html, *.css, *.js, *.jsx, package.json"
alwaysApply: false
---

Default to using Bun instead of Node.js.

- Use `bun <file>` instead of `node <file>` or `ts-node <file>`
- Use `bun test` instead of `jest` or `vitest`
- Use `bun build <file.html|file.ts|file.css>` instead of `webpack` or `esbuild`
- Use `bun install` instead of `npm install` or `yarn install` or `pnpm install`
- Use `bun run <script>` instead of `npm run <script>` or `yarn run <script>` or `pnpm run <script>`
- Use `bunx <package> <command>` instead of `npx <package> <command>`
- Bun automatically loads .env, so don't use dotenv.

## APIs

- `bun:sqlite` for SQLite. Don't use `better-sqlite3`.
- `Bun.redis` for Redis. Don't use `ioredis`.
- `WebSocket` is built-in. Don't use `ws`.
- Prefer `Bun.file` over `node:fs`'s readFile/writeFile
- Bun.$`ls` instead of execa.

## Testing

Use `bun test` to run tests.

```ts#index.test.ts
import { test, expect } from "bun:test";

test("hello world", () => {
  expect(1).toBe(1);
});
```

## Frontend

Use HTML imports with `Bun.serve()`. Don't use `vite`. HTML imports fully support React, CSS, Tailwind.

Server:

```ts#index.ts
import index from "./index.html"

Bun.serve({
  routes: {
    "/": index,
    "/api/users/:id": {
      GET: (req) => {
        return new Response(JSON.stringify({ id: req.params.id }));
      },
    },
  },
  // optional websocket support
  websocket: {
    open: (ws) => {
      ws.send("Hello, world!");
    },
    message: (ws, message) => {
      ws.send(message);
    },
    close: (ws) => {
      // handle close
    }
  },
  development: {
    hmr: true,
    console: true,
  }
})
```

HTML files can import .tsx, .jsx or .js files directly and Bun's bundler will transpile & bundle automatically. `<link>` tags can point to stylesheets and Bun's CSS bundler will bundle.

```html#index.html
<html>
  <body>
    <h1>Hello, world!</h1>
    <script type="module" src="./frontend.tsx"></script>
  </body>
</html>
```

With the following `frontend.tsx`:

```tsx#frontend.tsx
import React from "react";
import { createRoot } from "react-dom/client";

// import .css files directly and it works
import './index.css';

const root = createRoot(document.body);

export default function Frontend() {
  return <h1>Hello, world!</h1>;
}

root.render(<Frontend />);
```

Then, run index.ts

```sh
bun --hot ./index.ts
```

For more information, read the Bun API docs in `node_modules/bun-types/docs/**.mdx`.

## Project Architecture

### Layered Architecture

Three layers, in dependency order:

- **Repository Layer** — data access only, lives in `/src/repositories`
- **Service Layer** — business logic, lives in `/src/services`
- **Controller Layer** — HTTP handling, lives in `/src/infra/http/controllers`

### Folder Structure

```
src/
├── services/
├── repositories/
├── exceptions/
└── infra/
    └── http/
        ├── index.ts          # Express initialization
        ├── controllers/
        ├── validators/
        ├── routes/
        └── middlewares/
```

### File Naming

All files use kebab-case with a layer postfix:

| Layer      | Postfix       | Example                        |
|------------|---------------|--------------------------------|
| Service    | `.service`    | `user-profile.service.ts`      |
| Repository | `.repository` | `user-profile.repository.ts`   |
| Controller | `.controller` | `user-profile.controller.ts`   |
| Validator  | `.validator`  | `user-profile.validator.ts`    |
| Interface  | `.interface`  | `user-profile.interface.ts`    |
| Exception  | `.error`      | `not-found.error.ts`           |

### Casing Conventions

- **File names**: kebab-case
- **Classes**: PascalCase
- **JSON keys / request bodies / DB column names**: camelCase

### Class & DI Pattern

Services, Repositories, and Controllers are classes. Dependencies are injected via constructor:

```ts
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}
}
```
