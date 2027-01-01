# <img src="docs/images/logo.png" width="46" alt=""> Agnes Wong · Portfolio

**macOS utilities, Android apps, interactive installations and Japan travel videos by Agnes Wong, a software engineer based in Hong Kong.**

[**Open the portfolio ↗**](https://wytagnes0701.github.io/portfolio-web/) · [Screenshots](#screenshots) · [Engineering](#engineering) · [Quick start](#quick-start) · [Documentation](#documentation)

[![Pages checks](https://github.com/wytagnes0701/portfolio-web/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/wytagnes0701/portfolio-web/actions/workflows/pages.yml)
[![License: All Rights Reserved](https://img.shields.io/badge/License-All%20Rights%20Reserved-7d5966)](LICENSE)
![React 19](https://img.shields.io/badge/React-19-375865)
![TypeScript](https://img.shields.io/badge/TypeScript-6-345a85)
![Vite](https://img.shields.io/badge/Vite-8-675789)
![Firebase](https://img.shields.io/badge/Firebase-RTDB-945d32)

## Screenshots

### Browse projects on desktop and mobile

Filter by year or project type, then open a card to see the work behind it. The same collection appears in a three-column grid on desktop and a single column on a phone.

<p align="center">
  <a href="docs/images/projects.png"><img src="docs/images/projects.png" width="69%" alt="Desktop project grid with Lykos featured ahead of SoePay and PayServer"></a>
  <a href="docs/images/mobile.png"><img src="docs/images/mobile.png" width="29%" alt="Mobile project list with Lykos featured above SoePay"></a>
</p>

[Browse all projects ↗](https://wytagnes0701.github.io/portfolio-web/projects) · [View the full screenshot guide](docs/USER_GUIDE.md)

### Featured project · Lykos for macOS

Agnes built [Lykos](https://github.com/wytagnes0701/lykos) for Apple silicon Macs. Its Dry-Run report estimates reclaimable space and identifies protected files and active processes before cleanup. The menu bar shows system activity at a glance.

[![Lykos case study with a product tour, development notes and seven technology icons](docs/images/lykos.png)](docs/images/lykos.png)

[Watch the 50-second tour and read the case study ↗](https://wytagnes0701.github.io/portfolio-web/project/42) · [See Clean, Dry-Run and the menu bar ↗](https://wytagnes0701.github.io/portfolio-web/gallery/42) · [View source on GitHub ↗](https://github.com/wytagnes0701/lykos)

### Project details and career history

| [AURALBOOK for Android ↗](https://wytagnes0701.github.io/portfolio-web/project/2) | [Working experience ↗](https://wytagnes0701.github.io/portfolio-web/experience) |
| --- | --- |
| [![AURALBOOK case study with app artwork, project dates and Android and Java icons](docs/images/project-detail.png)](docs/images/project-detail.png) | [![Fintech tab showing mobile development roles and responsibilities at Spectra Technologies](docs/images/experience.png)](docs/images/experience.png) |
| Explore the music education app, Agnes’s responsibilities and the [image gallery](https://wytagnes0701.github.io/portfolio-web/gallery/2). | Switch industries to compare roles, or explore [education and qualifications](https://wytagnes0701.github.io/portfolio-web/education). |

### YouTube channel · 乾物女-Ting-

Agnes shares Japan travel guides on [乾物女-Ting-](https://www.youtube.com/@TING.CHANNEL.777). Use the topic tags in the portfolio to find videos about itineraries, accommodation, transport and travel costs.

<p align="center">
  <a href="docs/images/youtube.png"><img src="docs/images/youtube.png" width="640" alt="乾物女-Ting- channel profile with audience statistics and Japan travel topic filters"></a>
</p>

[Browse videos by topic ↗](https://wytagnes0701.github.io/portfolio-web/youtube) · [Watch on YouTube ↗](https://www.youtube.com/@TING.CHANNEL.777) · [Contact Agnes for software enquiries or collaborations](https://wytagnes0701.github.io/portfolio-web/contact)

## Engineering

The web app shares project IDs, media names and display order with the original Android portfolio. Each project has a direct URL that visitors can bookmark or share.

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

[Agnes Wong](https://github.com/wytagnes0701) adapted her Android portfolio for the web through **Vibe Coding** with **Grok** in **Cursor**. See [third-party notices](THIRD_PARTY_NOTICES.md) for libraries, fonts and media.

## License and reuse

Copyright © 2026–2027 Agnes Wong. [**All Rights Reserved**](LICENSE).

This portfolio is public for viewing and review. For permission to reuse original code, documentation, designs or media, see [Copyright and reuse](COPYRIGHT.md). [Third-party materials](THIRD_PARTY_NOTICES.md) retain their own terms.
