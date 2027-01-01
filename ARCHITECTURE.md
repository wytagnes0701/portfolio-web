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

## What changes independently

The [Pages workflow](.github/workflows/pages.yml) packages the React application and local media. The [private publisher](docs/DEPLOYMENT.md#publish-content-independently-of-pages) runs outside this repository. It can update a description without shipping JavaScript. A new cover needs a deployed file and a [media mapping](src/data/portfolio-images.ts) before the published record references it.

```mermaid
sequenceDiagram
  participant B as Browser
  participant D as Realtime Database
  participant Y as YouTube
  par Required snapshot
    B->>D: GET /publicPortfolio.json
    D-->>B: Projects, career, education and channel
  and Optional directory
    B->>D: GET /publicContacts.json
    D-->>B: Approved contact fields
  end
  opt Channel available and browser key configured
    B->>Y: Request statistics and uploads
    Y-->>B: Available channel data
  end
```

The first valid [snapshot](docs/DATA_MODEL.md#minimum-valid-snapshot) unlocks navigation immediately. Contact and video requests never block it. YouTube enrichment runs when the handle or channel ID changes, including initial load. The five-minute timer refreshes only the two database paths.

## Loading and refresh

| Request | Behaviour on failure |
| --- | --- |
| Portfolio, 15 seconds | Offer retry on first load. Keep the last view and show a warning if a later refresh fails. |
| Contacts, 10 seconds | Clear the directory. GitHub and the channel link remain available from other public data. |
| YouTube enrichment | Use published video metadata and counts. |

Visible pages refresh Firebase data every five minutes and when the tab becomes visible. Each request omits credentials and bypasses the browser HTTP cache. A failed refresh keeps the last valid portfolio in memory until a successful update or page reload.

## Project order and links

The [snapshot parser](src/data/snapshot.ts) normalizes scalar and array categories, extracts years and places featured projects first with a stable sort. Both the home page and the project list use the same ordered collection. Filters keep the original IDs, so galleries and approved repository links remain attached to their projects. See [project discovery](docs/DATA_MODEL.md#project-discovery).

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
