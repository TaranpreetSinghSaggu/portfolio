# Taranpreet Singh Saggu — Portfolio

Personal portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4. Professional content and project destinations match the supplied resume.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Validate and run production

```sh
npm run lint
npm run build
npm start
```

## Content and styling

- `app/portfolio-data.ts`: project descriptions, implementation details, destinations, and skill groups.
- `app/page.tsx`: biography, experience, education, and contact details.
- `app/globals.css`: shared container, responsive grids, spacing, and theme tokens.
- `app/theme-toggle.tsx`: theme switching. The initial theme follows a saved preference or the system preference; storage is optional.
- `app/layout.tsx`: page metadata and initialization before paint.
- `public/Taranpreet-Singh-Saggu-Resume.pdf`: the downloadable resume. Replace this file to update every resume link.

The site includes keyboard-accessible project disclosures, skip navigation, visible focus states, and reduced-motion support. Contact actions use email and phone links; no form or email service is configured.

## Deployment

Deploy `portfolio/frontend` as the project root with the Next.js preset. Build command: `npm run build`. No environment variables are required. The canonical URL is https://thetaran.dev.

The local redesign does not change the deployed website until the deployment is published.
