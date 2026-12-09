# Field To Clove Garlic

A B2B website for red garlic sourcing, processing, packaging and distribution.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://field-to-clove-garlic.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/210f7477-d4a5-41f2-8fbe-3e4bc113af5f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Website configuration

- Update business identity, phone, email, international WhatsApp number and map embed URL in `src/lib/business.ts`.
- Update products, available packs and representative gallery images in `src/lib/garlic-content.ts`.
- Set `VITE_SITE_URL` to the production origin when changing the deployment domain. Update the sitemap URL in `public/robots.txt` at the same time.
- Optionally set `VITE_GOOGLE_SITE_VERIFICATION` and `VITE_GA_MEASUREMENT_ID` for Search Console and Analytics.
- The inquiry form validates and prepares a browser-local draft. A configured business email enables the visitor to open that draft in an email client.
