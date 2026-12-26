# DigiDev

A responsive, conversion-focused website for DigiDev, a web development agency. Built with React, Vite, and locally bundled fonts. The site includes a functional quote form, project filtering, accessible FAQ accordions, mobile navigation, and SEO/social metadata.

## Run locally

```sh
npm install
npm run dev
```

Vite listens on `0.0.0.0:5173` by default. To build and run the production site (including the contact API):

```sh
npm run build
npm start
```

The production server listens on `0.0.0.0:4173` by default; set `PORT` to change it. `npm run preview` also serves the build and the local contact API. Run `npm test` for validation and API tests, and `npm run test:e2e` for desktop/mobile browser and accessibility checks. The browser tests use a bundled Chromium and require no separate browser download.

## Contact details and lead delivery

Copy `.env.example` to `.env` and set your real business details before launch:

- `VITE_CONTACT_EMAIL`: the public email address. The default `hello@digidev.studio` is a placeholder, not a verified mailbox.
- `VITE_WHATSAPP_NUMBER`: international digits only, without `+`, spaces, or punctuation. With no number, the WhatsApp button opens a share/recipient chooser rather than a direct agency chat.
- `VITE_LINKEDIN_URL`, `VITE_INSTAGRAM_URL`, `VITE_FACEBOOK_URL`: replace the generic network links with your profiles.
- `LEAD_WEBHOOK_URL`: optional server-side URL for lead notifications or a CRM. Failed notifications are logged; the lead is still stored locally.
- `LEAD_STORAGE_PATH`: optional path for the local JSON Lines lead store (default `data/leads.jsonl`, ignored by Git). Make this persistent in production and restrict access to it.
- `VITE_CONTACT_ENDPOINT`: optional external form endpoint. By default, the site posts to its included `/api/contact` endpoint. Static-only hosting needs an external endpoint or a separately hosted API.

The API validates requests, ignores a spam honeypot, rate limits submissions, and stores leads without exposing them publicly. The website reports success only after the API accepts a request. Set up a notification destination or regularly check your lead store so inquiries do not go unnoticed. Rebuild after changing public `VITE_*` values; restart the server after changing server-only variables. Do not put secrets in `VITE_*` variables.

Portfolio cards and testimonials are explicitly labeled concepts/samples. Replace them with verified client work and permissioned testimonials when available. The hero dashboard is an illustration, not a claim of measured results. Add a canonical URL and sitemap once the production domain is known.
