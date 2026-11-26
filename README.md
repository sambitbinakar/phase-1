# Sambit Binakar — Portfolio (Phase 1: Coming Soon)

Static Next.js landing page for [sambitbinakar.site](https://sambitbinakar.site), configured with `output: "export"` for deployment on **Cloudflare Workers (Static Assets)** or **Cloudflare Pages**.

## Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview locally.

## Static Build

```bash
npm run lint
npm run build
```

This generates the production static site in `./out` (`index.html`, `404.html`, `robots.txt`, `sitemap.xml`, and static assets).

## Deploy to Cloudflare Workers / Pages

### Option 1: Cloudflare Workers (Static Assets via `wrangler.jsonc`)

1. Build the static output:
   ```bash
   npm run build
   ```
2. Deploy with Wrangler:
   ```bash
   npx wrangler deploy
   ```
3. Attach custom domain `sambitbinakar.site` in the Cloudflare Dashboard under **Workers & Pages → sambitbinakar-portfolio → Settings → Domains & Routes**.

### Option 2: Cloudflare Pages (Git Integration)

- **Build command**: `npm run build`
- **Build output directory**: `out`
- **Custom domain**: `sambitbinakar.site`
