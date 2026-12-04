# Portfolio Web

Public portfolio website for job applications.

## Direction

This site uses a Product Console Portfolio / Engineering Ledger theme.

The first public version should include:

- Home
- Implementation Evidence / Case Studies
- Engineering Changelog
- AI Workflow
- Skills
- About
- Public Resume page

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Cloudflare Workers (static assets)

## Local Workflow

```bash
npm ci
npm run dev
```

## Verification

```bash
npm run precommit:verify
```

The combined check runs:

```bash
npm run lint
npm run test
npm run build
npm run check:public-safety
npm run check:routes
```

## Deployment

Deploy to Cloudflare Workers as a static export.

- Production URL: https://portfolio.pixellogic.app
- Worker name: `portfolio-web` (`wrangler.jsonc`, custom domain route)
- Deploy command: `npm run deploy` (`next build` then `wrangler deploy`)
- The site is built with `output: 'export'`, so pages must stay static.
- No environment variables are required.
