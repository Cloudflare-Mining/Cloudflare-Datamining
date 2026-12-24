# @cloudflare/artifacts

TypeScript, Effect v4 and React SDK for Cloudflare Artifacts: commit logs,
file trees, files, branches and tags, commit and branch diffs, tokens, and a
Worker handler that proxies it all to the browser behind your own `authorize`.

```sh
npm install @cloudflare/artifacts
```

| Entry point | For |
|---|---|
| `@cloudflare/artifacts` | Promise client, read-only loaders (`createArtifactsLoaders`), browser-safe transports (proxy, token), diff helpers, types |
| `@cloudflare/artifacts/react` | `ArtifactsProvider`, `useArtifactsLoaders`, and hooks (`useRefs`, `useCommits`, `useFile`, `useCompareBranches`, …) |
| `@cloudflare/artifacts/store` | The hooks' query cache without React (for Vue, Solid, Svelte or plain code), and query and mutation definitions for TanStack Query or any other cache |
| `@cloudflare/artifacts/effect` | Effect v4 services and layers |
| `@cloudflare/artifacts/server` | Server only: `createArtifactsHandler` and read-only `handleArtifacts` for Workers, Node and any `Request → Response` host, the binding and API-token transports, and the REST wire types for a custom transport (a type-only import of those is fine in browser code) |
| `@cloudflare/artifacts/mock` | In-memory transport for tests and demos |

## Quickstart

A browser cannot call Artifacts directly: there is no CORS, and tokens must
stay on the server. Serve the handler from your Worker:

```ts
import { createArtifactsHandler } from '@cloudflare/artifacts/server';

// One handler per binding, built once: on the local simulator it reuses its refs()
// read tokens. It has no object cache; every other request is forwarded.
const handlers = new WeakMap<Env['ARTIFACTS'], (request: Request) => Promise<Response>>();

export default {
  fetch(request: Request, env: Env) {
    let handler = handlers.get(env.ARTIFACTS);
    if (!handler) {
      handler = createArtifactsHandler({
        namespaces: { 'my-namespace': env.ARTIFACTS },
        basePath: '/api/artifacts',
        // Required: your own access check, a rule for each route and method, run
        // before every request. Anything not listed is refused, and a route a later
        // SDK adds is a type error here until you decide. These allow reads only.
        authorize: {
          namespaces: false, namespace: false, tokens: false, fork: false, import: false, 'from-template': false,
          repos: { GET: canAccess, POST: false },
          repo: { GET: canAccess, DELETE: false },
          log: { GET: canAccess }, refs: { GET: canAccess }, paths: { GET: canAccess }, commit: { GET: canAccess },
          tree: { GET: canAccess }, blob: { GET: canAccess }, file: { GET: canAccess }, raw: { GET: canAccess },
        },
      });
      handlers.set(env.ARTIFACTS, handler);
    }
    return handler(request);
  },
};
```

Then read from React:

```tsx
import { createArtifactsClient } from '@cloudflare/artifacts';
import { ArtifactsProvider, useCommits } from '@cloudflare/artifacts/react';

const client = createArtifactsClient({ baseUrl: '/api/artifacts' });

function Commits() {
  const log = useCommits({ repo: 'my-repo', limit: 10 });
  return <ul>{log.data?.items.map((c) => <li key={c.hash}>{c.message.split('\n')[0]}</li>)}</ul>;
}

export const App = () => (
  <ArtifactsProvider client={client} namespace="my-namespace">
    <Commits />
  </ArtifactsProvider>
);
```

To try it without an account, use
`createArtifactsClient({ transport: createMockArtifactsTransport() })` from
`@cloudflare/artifacts/mock`.

## Docs

The package ships its docs next to this file:

- [`llms.txt`](llms.txt) for coding agents.
- [Quickstart](docs/quickstart.md), then the guides: [Proxy from a Worker](docs/guides/proxy-worker.md),
  [Use with the Kumo Artifacts block](docs/guides/kumo-block.md),
  [Build a diff view](docs/guides/diff-view.md), [Start from a template](docs/guides/templates.md),
  [Use the Effect client](docs/guides/effect-client.md), [Read-only clients](docs/guides/read-only.md), [Use the store without React](docs/guides/store.md),
  [Run against the local simulator](docs/guides/local-simulator.md).
- [How the real Artifacts API behaves](docs/artifacts-api.md).

## Requirements

- Node 20 or later, or any runtime with `fetch` and Web Streams (Workers,
  browsers, Bun, Deno). CI runs on Node 24, and also installs the packed
  package on Node 20 and imports every entry point. Node 18 is past its end
  of life.
- React 18 or 19, for `/react` only (an optional peer). CI runs the packed
  package's hook test on React 19 and on React 18.3.

## Versioning

The package follows [Semantic Versioning](https://semver.org).

- In 0.x, a minor release (0.1 → 0.2) can change the API and a patch
  (0.1.0 → 0.1.1) can't. The default `^0.1.0` range takes patches only.
- Every API change comes with a changeset that shows code before and after.
- A renamed option fails with "`old` is now `new`" for at least one minor
  release after the rename, rather than being ignored.
- From 1.0, the API changes only in a major release, and anything removed is
  marked `@deprecated` in a minor release first.

## License

Apache-2.0. See `LICENSE`, `NOTICE` and `THIRD_PARTY_NOTICES.md`.
