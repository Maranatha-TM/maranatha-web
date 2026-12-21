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
