# maranatha-web

The website of **Biserica Adventistă de Ziua a Șaptea Maranatha Timișoara** (maranathatm.ro).
A fresh start: it is being redesigned from what the current WordPress site offers. The API is
[`maranatha-api`](https://github.com/Maranatha-TM/maranatha-api).

- **Stack:** React 19 · Vite · TypeScript · Tailwind CSS 4 · react-router 7 · bun · oxlint
- **Hosting (planned):** the Adventist conference's Plesk server, as Speranța's site is
  ([speranta-web/deploy/plesk](https://github.com/speranta-tm/speranta-web/tree/main/deploy/plesk)).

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
