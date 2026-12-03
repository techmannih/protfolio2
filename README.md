# Manish Chaudhary — Portfolio

Software engineering portfolio built with Next.js, React and TypeScript. Includes work experience, SupportDesk and HookRelay case studies, live demos, achievements, a contribution archive and a downloadable résumé.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Production checks

```sh
npm run build
npm run typecheck
npm start
```

## Deploy on Vercel

1. Import `techmannih/protfolio2` into Vercel.
2. Select **Next.js**, keep the root directory at the repository root, and use Node.js **22.x**.
3. Keep the build command as `npm run build` and the output directory at the Next.js default.
4. Deploy the `main` branch. Future pushes can deploy through the Vercel GitHub integration.

No database or API credentials are needed. The live portfolio is [techmannih.vercel.app](https://techmannih.vercel.app). Sitemap and metadata use this public domain by default. To change it, set `NEXT_PUBLIC_SITE_URL` to the full HTTPS URL and redeploy.

## Content

- `src/data/portfolio.ts`: profile, experience, projects and links.
- `src/data/github-stats.json` and the contribution archive: dated contribution snapshots.
- `src/data/career-highlights.ts`: achievements and recognition.
- `public/resume.pdf` and `public/resume-preview.png`: downloadable résumé and matching preview.
- `public/projects/`: project homepage screenshots.

The contact section opens email. The optional ChatGPT/Claude actions open a prepared profile prompt; there is no AI backend or API key.

## License

Based on [Ansh Grover's MIT-licensed portfolio](https://github.com/Anshgrover23/portfolio). The original copyright and license notices are retained in `LICENSE.md` and `public/LICENSE.txt`. Manish's profile, work descriptions, résumé and project screenshots provide the personal content.
