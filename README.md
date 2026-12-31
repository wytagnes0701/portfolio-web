# <img src="docs/images/logo.png" width="46" alt=""> Agnes Wong · Portfolio

**Explore Android apps, interactive installations and travel videos by a Hong Kong software engineer.**

This web adaptation of the Android portfolio was developed in **Cursor** with AI assistance from **Grok**.

[**Open the portfolio**](https://wytagnes0701.github.io/portfolio-web/) · [Features](#features) · [Quick start](#quick-start) · [Documentation](#documentation) · [Credits](#credits)

[![Pages checks](https://github.com/wytagnes0701/portfolio-web/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/wytagnes0701/portfolio-web/actions/workflows/pages.yml)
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

## Quick start

**Visitors** can [open the notebook](https://wytagnes0701.github.io/portfolio-web/) on a phone or desktop without an account. On a phone, tap **Menu** to jump to a section.

**Developers** need Node.js 22, npm and a development Realtime Database. See [Installation](docs/INSTALLATION.md) for the two public data paths and an isolated test option.

```sh
git clone https://github.com/wytagnes0701/portfolio-web.git
cd portfolio-web
npm ci
cp .env.example .env.local
# Set VITE_FIREBASE_DATABASE_URL in .env.local before starting Vite.
npm run dev
```

## Documentation

- [User guide](docs/USER_GUIDE.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) · [Privacy](PRIVACY.md)
- [Architecture diagram](ARCHITECTURE.md#application-architecture-diagram) · [Data model](docs/DATA_MODEL.md) · [Design system](docs/DESIGN_SYSTEM.md)
- [Development](DEVELOPMENT.md) · [Verification](docs/VERIFICATION.md) · [Deployment and publication](docs/DEPLOYMENT.md)
- [Changes](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

## Credits

Created by [Agnes Wong](https://github.com/wytagnes0701). The site adapts the Android portfolio into a stationery-inspired notebook. Read the [background](docs/BACKGROUND.md) and [third-party notices](THIRD_PARTY_NOTICES.md).
