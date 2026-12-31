# Development

[Setup](docs/INSTALLATION.md) · [Architecture](ARCHITECTURE.md) · [Verification](docs/VERIFICATION.md)

Use Node.js 22, npm and Python 3. Keep package-lock.json in sync. Run `npm run dev` for Vite, `npm run lint` for Oxlint and `npm run build` for TypeScript and Vite. Preview the generated dist directory with `npm run preview`.

| Change | Start here |
| --- | --- |
| Shared route | [Route definitions](src/portfolioRoutes.tsx) and [scroll behavior](src/hooks/ScrollOnRouteChange.tsx) |
| Text or tokens | [Strings](src/data/strings.ts) and [CSS](src/index.css) |
| Reusable UI | [Primitives](src/components/ui.tsx) and [sections](src/components/sections.tsx) |
| Data contract | [Provider](src/data/PortfolioContext.tsx), [types](src/data/types.ts) and [contact parser](src/data/contacts.ts) |
| Covers | [Resource mapping](src/data/portfolio-images.ts) and `public/images/portfolio/` |

Keep browser tests independent of production credentials. Capture public pages without contact details. Document behavior changes alongside code. Run `python3 scripts/check_docs.py` to check local links, images, headings and common credential patterns.
