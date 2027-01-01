# <img src="docs/images/logo.png" width="46" alt=""> Agnes Wong · Portfolio

**Explore Android apps, interactive installations and travel videos by a Hong Kong software engineer.**

Agnes Wong adapted her Android portfolio for the web through **Vibe Coding** with **Grok** in **Cursor**. Each project has a shareable URL. The site keeps the Android collection’s project IDs, media names and display order.

[**Open the portfolio**](https://wytagnes0701.github.io/portfolio-web/) · [Features](#features) · [Engineering](#engineering) · [Quick start](#quick-start) · [Documentation](#documentation) · [Credits](#credits)

[![Pages checks](https://github.com/wytagnes0701/portfolio-web/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/wytagnes0701/portfolio-web/actions/workflows/pages.yml)
[![License: All Rights Reserved](https://img.shields.io/badge/License-All%20Rights%20Reserved-7d5966)](LICENSE)
![React 19](https://img.shields.io/badge/React-19-375865)
![TypeScript](https://img.shields.io/badge/TypeScript-6-345a85)
![Vite](https://img.shields.io/badge/Vite-8-675789)
![Firebase](https://img.shields.io/badge/Firebase-RTDB-945d32)

[![Project browser with Android apps and interactive games](docs/images/projects.png)](https://wytagnes0701.github.io/portfolio-web/projects)

## Features

| I want to… | Where to go |
| --- | --- |
| Find a project | [Projects](https://wytagnes0701.github.io/portfolio-web/projects) filters work by year and project type. |
| See how an app was built | [AURALBOOK](https://wytagnes0701.github.io/portfolio-web/project/2) shows responsibilities, technologies and a screenshot gallery. |
| Review career highlights | [Working experience](https://wytagnes0701.github.io/portfolio-web/experience) groups roles by industry. [Education](https://wytagnes0701.github.io/portfolio-web/education) lists qualifications. |
| Plan a trip | [YouTube](https://wytagnes0701.github.io/portfolio-web/youtube) groups Japan travel videos by topic. |
| Get in touch | [Contact](https://wytagnes0701.github.io/portfolio-web/contact) separates software enquiries from creator collaborations. |

## Engineering

| Layer | Technology | Design choice |
| --- | --- | --- |
| Interface | React 19, TypeScript 6, Tailwind CSS 4 | Shared notebook components adapt to phone and desktop layouts. |
| Navigation | React Router 7 | Stable project IDs keep links usable when the collection is reordered. |
| Content | Firebase Realtime Database REST API | The browser reads two public paths. A contact outage leaves projects accessible. |
| Delivery | Vite 8, GitHub Actions and Pages | Static files ship with the site. Published text can change without a rebuild. |
| Checks | Oxlint, Python unittest, Playwright Core | Chrome tests simulate a failed first request and verify that retry recovers the page. |

See the [architecture diagram](ARCHITECTURE.md#application-architecture-diagram) for the data flow and [background](docs/BACKGROUND.md) for the Android adaptation.

## Quick start

**Explore the site** on [GitHub Pages](https://wytagnes0701.github.io/portfolio-web/) without an account. On a phone, tap **Menu** to jump to a section.

**Run automated checks without Firebase** using the [verification commands](docs/VERIFICATION.md#automated-checks). Chrome intercepts the data requests only during the test.

**Run the interactive site locally** with Node.js 22.x (22.12.0 or later), npm and an isolated Firebase Realtime Database. Follow [Installation](docs/INSTALLATION.md) to import the sample records and configure read access. An empty database will fail the first load.

```sh
git clone https://github.com/wytagnes0701/portfolio-web.git
cd portfolio-web
npm ci
cp -n .env.example .env.local
# Set VITE_FIREBASE_DATABASE_URL in .env.local before starting Vite.
npm run dev
```

## Project structure

| Location | Contents |
| --- | --- |
| [src/pages](src/pages) and [routes](src/portfolioRoutes.tsx) | Page components and shareable URLs |
| [src/components](src/components) and [styles](src/index.css) | Reusable controls, layout and design tokens |
| [src/data](src/data) | Snapshot parsing, contacts, media mapping and YouTube integration |
| [public](public) | Icons, photographs and project artwork shipped with every build |
| [scripts](scripts) | Documentation checks, browser tests and legacy publication utilities |
| [Pages workflow](.github/workflows/pages.yml) | Build, test and deployment jobs |

## Documentation

- [User guide](docs/USER_GUIDE.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) · [Privacy](PRIVACY.md)
- [Architecture diagram](ARCHITECTURE.md#application-architecture-diagram) · [Data model](docs/DATA_MODEL.md) · [Design system](docs/DESIGN_SYSTEM.md)
- [Development](DEVELOPMENT.md) · [Verification](docs/VERIFICATION.md) · [Deployment and publication](docs/DEPLOYMENT.md)
- [Changes](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

## Credits

Created by [Agnes Wong](https://github.com/wytagnes0701). See [third-party notices](THIRD_PARTY_NOTICES.md) for libraries, fonts and media.

## License and reuse

Copyright © 2026–2027 Agnes Wong. [**All Rights Reserved**](LICENSE).

This portfolio is public for viewing and review. For permission to reuse original code, documentation, designs or media, see [Copyright and reuse](COPYRIGHT.md). [Third-party materials](THIRD_PARTY_NOTICES.md) retain their own terms.
