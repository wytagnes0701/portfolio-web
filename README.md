# <img src="docs/images/logo.png" width="44" alt=""> Agnes Wong · Portfolio

**A Hong Kong software engineer’s digital notebook for interactive projects, Android apps and travel stories.**

[**Visit the live portfolio**](https://wytagnes0701.github.io/portfolio-web/) · [Sample projects](https://wytagnes0701.github.io/portfolio-web/demo.html) · [Architecture](ARCHITECTURE.md) · [Guides](#guides)

[![Pages checks](https://github.com/wytagnes0701/portfolio-web/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/wytagnes0701/portfolio-web/actions/workflows/pages.yml)
![React 19](https://img.shields.io/badge/React-19-375865)
![TypeScript](https://img.shields.io/badge/TypeScript-6-345a85)
![Vite](https://img.shields.io/badge/Vite-8-675789)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-347479)
![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-364451)
![Firebase](https://img.shields.io/badge/Firebase-Public%20RTDB-945d32)

[![Notebook homepage, project filters, case study and gallery using fictional examples](docs/images/demo.gif)](https://wytagnes0701.github.io/portfolio-web/demo.html)

The public tour uses six fictional projects and sample career entries. It runs without an account or Firebase configuration. The live site opens directly to real projects, career highlights and a travel channel. No account is required.

## Take a one-minute tour

| I want to… | Try this |
| --- | --- |
| Browse the notebook | [Home](https://wytagnes0701.github.io/portfolio-web/demo.html#/home) combines a profile, selected work, experience and education. |
| Find a project | [Filter by year or type](https://wytagnes0701.github.io/portfolio-web/demo.html#/projects). Choose **2023** and press **Search**. |
| Read a case study | Open [Harbour Walk](https://wytagnes0701.github.io/portfolio-web/demo.html#/project/0) and switch between the cover and gallery. |
| Explore the creator side | [Weekend Notes](https://wytagnes0701.github.io/portfolio-web/demo.html#/youtube) shows the channel layout. The live site adds videos and contact links. |

## Design and engineering

A Japanese stationery theme ties together paper textures, washi tape and Polaroid portraits. The same React components serve the sample and live routes. The live client reads a reviewed public snapshot from Firebase. The Android app keeps its private access controls.

![The notebook at desktop, tablet and phone widths](docs/images/responsive.png)

## Quick start

Use Node.js 22 and npm. The sample needs no environment file.

```sh
git clone https://github.com/wytagnes0701/portfolio-web.git
cd portfolio-web
npm ci
npm run dev
```

Open `/demo.html` on the URL Vite prints. For live development, follow [Installation](docs/INSTALLATION.md).

## Guides

- **Visitors** · [User guide](docs/USER_GUIDE.md) · [Design system](docs/DESIGN_SYSTEM.md) · [Background](docs/BACKGROUND.md)
- **Developers** · [Architecture](ARCHITECTURE.md) · [Data model](docs/DATA_MODEL.md) · [Development](DEVELOPMENT.md)
- **Maintainers** · [Deployment](docs/DEPLOYMENT.md) · [Verification](docs/VERIFICATION.md) · [Troubleshooting](docs/TROUBLESHOOTING.md)
- **Project** · [Changes](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md)
- **Policies** · [Privacy](PRIVACY.md) · [Report a vulnerability](SECURITY.md) · [Credits and rights](THIRD_PARTY_NOTICES.md)
