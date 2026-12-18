# Project Structure

```text
amr-dev-website/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── site.tsx
├── data/
│   └── catalog.ts
├── public/
│   ├── favicon.svg
│   ├── manifest.webmanifest
│   └── robots.txt
├── .env.example
├── .gitignore
├── package.json
├── next.config.ts
└── tsconfig.json
```

Future extension points: `app/api/` for server-side API routes, `lib/` for provider clients and validation, and a database for persisted user data.