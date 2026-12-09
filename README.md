# Palaparthi Anusha’s portfolio

A Next.js App Router portfolio for a K L University Computer Science Engineering student specializing in Data Engineering for AI.

## Run locally

On a fresh checkout, run `npm ci` with Node.js 22 and npm. Then run `npm run dev` and open [localhost:3000](http://localhost:3000).

## Check a production build

```sh
npm run lint
npm run build
npm start
```

## Deploy from GitHub

The GitHub repository lists a Vercel deployment. Use the existing Vercel project, with `Anusha-2005/Portfolio` connected in its Git settings, the Next.js preset, the repository root as the project directory, and `npm run build` as the build command. A push to the configured production branch deploys the portfolio. Pull requests can be reviewed through Vercel preview deployments.

## Update content

The page order lives in `src/app/page.tsx`. Section content lives in `src/components`, and site-wide styles and search and social metadata live in `src/app`. Project images and the downloadable résumé live in `public`. Replace `public/resume.pdf` to update the résumé preview and download links.

The contact form opens a prefilled draft in the visitor’s configured email application. The visitor reviews and sends the draft there. The email address is also visible for visitors who use webmail. No mail credentials or backend setup are required.
