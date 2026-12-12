# Xenon Digital Solutions

Premium multi-page website for Xenon Digital Solutions, built with Next.js, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form (demo mode)

The inquiry form validates on the client and posts to `POST /api/contact`.

- Without `CONTACT_WEBHOOK_URL`, the API returns `{ demo: true }`. The UI states clearly that nothing was delivered to a live inbox.
- Set `CONTACT_WEBHOOK_URL` to a CRM, email, or serverless webhook to enable production delivery.
- Optional: `NEXT_PUBLIC_CALENDLY_URL` for consultation booking, `NEXT_PUBLIC_CONTACT_EMAIL` for a public inbox, and social URLs.

Do not submit sensitive data on a demo deployment.

## SEO

- Per-page metadata and Open Graph image
- `sitemap.xml` and `robots.txt`
- Organization/ProfessionalService JSON-LD on the root layout

Set `NEXT_PUBLIC_SITE_URL` to the production domain before launch.
