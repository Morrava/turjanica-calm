# Camp Turjanica

Website for Izletište Camp Turjanica (Branešci, Čelinac, Bosnia and Herzegovina), available in 8 languages with one-click WhatsApp booking.

## Stack

- Vite, React, TypeScript
- Tailwind CSS, shadcn/ui

## Development

```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # production build in dist/
npm test         # unit tests
```

## Content

- Prices and booking message: `src/lib/pricing.ts`
- Texts in all languages: `src/i18n/translations.ts` and `src/i18n/booking.ts`
- Photos: `src/assets/`
- Logo and favicons: `src/assets/logo-badge.png`, `public/`

## Deployment

The site is deployed on Vercel. Pushing to `main` triggers a production build.
