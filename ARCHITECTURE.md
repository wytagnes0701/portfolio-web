# Portfolio architecture

[Overview](README.md) · [Data contract](docs/DATA_MODEL.md) · [Deployment](docs/DEPLOYMENT.md)

## Application architecture diagram

```mermaid
flowchart LR
  Source["Private portfolio records"] --> Sync["Scheduled field selection"]
  Sync --> Portfolio[("publicPortfolio")]
  Editor["Approved contact directory"] --> Contacts[("publicContacts")]
  Portfolio --> Parser["Parse projects, career and channel"]
  Contacts --> Validate["Validate email, phone and web links"]
  Parser --> State["React context"]
  Validate --> State
  Media["Local cover map"] --> Parser
  API["Optional YouTube API"] --> State
  State --> Pages["Home, projects, career, channel and contact"]
```

[App](src/App.tsx) uses BrowserRouter under the Vite base. [PortfolioProvider](src/data/PortfolioContext.tsx) starts two independent anonymous REST reads. The main snapshot enables the [routes](src/portfolioRoutes.tsx). Contact loading and YouTube enrichment can finish later. The browser sends no database credentials.

## Loading and refresh

| Request | Behaviour on failure |
| --- | --- |
| Portfolio, 15 seconds | Offer retry on first load. Keep the last view and show a warning if a later refresh fails. |
| Contacts, 10 seconds | Clear the directory. GitHub and the channel link remain available from other public data. |
| YouTube enrichment | Use published video metadata and counts. |

Visible pages refresh Firebase data every five minutes and when the tab becomes visible. The [15-minute publisher](docs/DEPLOYMENT.md#publish-content-independently-of-pages) updates the portfolio only. The contact directory has its own review process.

## Route map

| Route | Purpose |
| --- | --- |
| `/`, `/home` | Notebook, selected work and section links |
| `/projects` | Filter by year and type |
| `/project/:itemId`, `/gallery/:itemId` | Numeric project ID, media and enlargement |
| `/experience`, `/education` | Industry tabs and qualifications |
| `/youtube` | Travel tags, player and collaboration links |
| `/more`, `/about`, `/contact` | Navigation, profile and contacts |

GitHub Pages serves a copy of the application shell as `404.html` for deep links. Unknown routes return to the homepage. See the [design system](docs/DESIGN_SYSTEM.md).
