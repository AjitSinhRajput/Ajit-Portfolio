# Ajit Sinh Rajput Portfolio

Personal software engineering portfolio built with React, TypeScript, and Vite.

## Tech Stack

- React 18
- TypeScript
- Vite
- Formspree contact form
- Static HTML generation with React hydration
- Native theme controls and self-hosted Manrope
- GitHub Pages deployment

## Local Development

```bash
npm ci
npm run dev
```

The app runs locally with the GitHub Pages base path:

```text
http://localhost:5173/Ajit-Portfolio/
```

If that port is busy, Vite will choose the next available port.

## Quality Checks

Run these before deploying:

```bash
npm run lint
npm run build
```

The build renders the same React components to HTML, then adds interactivity in the browser. Check the production output with `npm run preview`. The site uses the /Ajit-Portfolio/ base path.

## Public configuration

The browser sends contact messages to Formspree. The form ID is public. Never include credentials in frontend variables, source files or public assets. Review the downloadable resume before publishing. The production content security policy lives in prerender.mjs.

## Deployment

This project deploys to GitHub Pages from the generated `dist` folder using the `gh-pages` package.

Full instructions are in [DEPLOYMENT.md](./DEPLOYMENT.md).

## Permanent portfolio identity

The AR monogram in [public/images/logo.svg](public/images/logo.svg) is the permanent portfolio logo. Keep its geometry intact across future redesigns, including the header and favicon. Only change the mark at Ajitsinh’s explicit request.
