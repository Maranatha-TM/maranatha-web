# maranatha-web

The website of **Biserica Adventistă de Ziua a Șaptea Maranatha Timișoara** (maranathatm.ro).
A fresh start: it is being redesigned from what the current WordPress site offers (its pages, theme and
content are in the private [`maranatha-legacy`](https://github.com/Maranatha-TM/maranatha-legacy)). The API is
[`maranatha-api`](https://github.com/Maranatha-TM/maranatha-api).

- **Stack:** React 19 · Vite · TypeScript · Tailwind CSS 4 · react-router 7 · bun · oxlint
- **Hosting:** the conference's Plesk server, in the church's subscription. Merge to `main` →
  staging (https://stage.maranathatm.ro, stage API); a GitHub Release `vX.Y.Z` → production
  (https://maranathatm.ro, prod API; see [deploy/plesk/README.md](deploy/plesk/README.md) before
  the first one). Each PR from this repo gets a preview on Cloudflare Pages (stage API), linked in a
  PR comment.

## Running it

```bash
bun install
bun run dev        # http://localhost:5174
```

`/api/*` is proxied to a local `maranatha-api` on port 5282 (see its README). Point it elsewhere
with `MARANATHA_API_PROXY=https://… bun run dev`.

```bash
bun run lint       # oxlint
bun run build      # tsc + vite build
```

## Calling the API

Everything goes through `src/lib/api/client.ts`. Its paths, parameters and responses are typed from
maranatha-api's contract (its committed `openapi/v1.json`), so calling an endpoint that doesn't exist,
or reading a field the API doesn't send, fails the build:

```ts
import { api, unwrap, type Schema } from '../lib/api/client'

const info = unwrap(await api.GET('/'))                  // typed as Schema<'ServiceInfo'>
const item = unwrap(await api.GET('/announcements/{slug}', { params: { path: { slug } } }))
```

`unwrap` returns the data or throws an `ApiError` (status, the API's problem title, and per-field
messages from a validation problem). Never hand-write a type the API already describes: use
`Schema<'Name'>`.

When the API changes:

```bash
bun run api:types                                        # take the contract on maranatha-api's main
bun run api:types --from ../maranatha-api/openapi/v1.json  # or a local API branch, before it merges
```

It rewrites `src/lib/api/openapi.json` and `src/lib/api/schema.d.ts`; commit both. CI
(`bun run api:check`) fails when the types don't match the committed contract, and warns when the
API's main has a newer contract than this branch.
