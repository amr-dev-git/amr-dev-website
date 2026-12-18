# Deployment

1. Import `amr-dev-git/amr-dev-website` into Vercel.
2. Select the Next.js framework preset.
3. Build command: `npm run build`.
4. Set `NEXT_PUBLIC_SITE_URL=https://amr-dev-website.vercel.app` if needed.
5. Deploy, then verify desktop/mobile layouts and all project links.

Keep provider API keys server-side. Add validation, rate limiting and abuse controls before exposing API execution features.