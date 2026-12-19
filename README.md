# Salim El Khishin

Sales and business development portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS and Framer Motion. The homepage includes the full portfolio. Individual sections also have dedicated links at /projects/, /about/, /experience/ and /contact/.

## Local development

Use Node.js 22 or 24. Run `npm ci` and `npm run dev:next` to start Next.js. Run `npm run typecheck` for TypeScript checks and `npm run build` for the static export. Deploy the contents of `out/` at the root of a static host, or import this repository into Vercel as a Next.js project.

## Editing

- Project outcomes, career milestones, skills and links live in `components/content.ts`.
- Homepage copy and the recommendation appear in `components/Sections.tsx`. The counters, header, dialogs and skill controls are in `components/Interactive.tsx`.
- The SVG in `components/Portrait.tsx` frames this specific photo. Adjust the outline when replacing the headshot.
- Keep the résumé PDF filename in sync with the download link. Only assets intended for public viewing belong in `public/`.
- The two sales figures describe separate contributions. Do not sum them or attribute closing to the lead setter.
