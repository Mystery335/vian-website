# Vian Chen's portfolio

The source of [vianchen.tech](https://vianchen.tech): an isometric building you can walk around, with small games based on my projects and jobs.

Built with React, Vite and plain CSS. The drawings are SVG, projected in `src/iso.js`.

## Run it

```sh
pnpm install
pnpm dev
```

`pnpm build` writes the site to `dist/`, and `pnpm lint` checks the code.

## Edit it

- Text lives in `src/content.js`.
- My Life photos go in `src/assets/life/`, named as listed under "MY LIFE" in `src/content.js`.

## Deploy it

Cloudflare Workers serves `dist/` using `wrangler.jsonc`. Build command: `pnpm build`. Deploy command: `npx wrangler deploy`.
