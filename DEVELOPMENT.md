# Development

[Setup](docs/INSTALLATION.md) · [Architecture](ARCHITECTURE.md) · [Verification](docs/VERIFICATION.md)

Use Node.js 22.x from 22.12.0, npm and Python 3. Install Google Chrome for browser checks. Use `npm ci` for a clean install. When changing dependencies, include the matching lockfile update.

## Local workflow

| Command | Result |
| --- | --- |
| `npm run dev` | Starts Vite with the [development database](docs/INSTALLATION.md). |
| `npm run lint` | Runs Oxlint. |
| `npm run build` | Type-checks the app and builds `dist/`. Local builds skip the Actions-only test hook. |
| `npm run preview` | Serves the last build. Rebuild after changing browser configuration. |

For a normal interactive preview, build with your development URL and the default base path. The [automated test build](docs/VERIFICATION.md#automated-checks) uses a URL that only works inside the test.

## Where to make changes

| Change | Start here |
| --- | --- |
| Shared route | [Route definitions](src/portfolioRoutes.tsx) and [scroll behavior](src/hooks/ScrollOnRouteChange.tsx) |
| Text or tokens | [Strings](src/data/strings.ts) and [CSS](src/index.css) |
| Reusable UI | [Primitives](src/components/ui.tsx) and [sections](src/components/sections.tsx) |
| Data contract | [Provider](src/data/PortfolioContext.tsx), [types](src/data/types.ts) and [contact parser](src/data/contacts.ts) |
| Covers | [Resource mapping](src/data/portfolio-images.ts) and `public/images/portfolio/` |

Keep browser tests independent of production credentials. Capture public pages without contact details. Document behavior changes alongside code. Run `python3 scripts/check_docs.py` to check local links, images, headings and common credential patterns.
