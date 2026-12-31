# Portfolio architecture

[Overview](README.md) · [Data contract](docs/DATA_MODEL.md) · [Deployment](docs/DEPLOYMENT.md)

## Two entry points

```mermaid
flowchart TD
  A["index.html"] --> B["BrowserRouter under Vite base"]
  B --> E["PortfolioProvider reads publicPortfolio"]
  E --> F["PortfolioLayout"]
  F --> G["Shared portfolio routes"]
  H["demo.html"] --> I["HashRouter and sample context"]
  I --> G
  G --> J["Pages, sections and UI primitives"]
  G --> K["ScrollOnRouteChange"]
```

[App](src/App.tsx) renders [PortfolioProvider](src/data/PortfolioContext.tsx) on every direct visit. A single anonymous REST request supplies all sections. The browser sends no credentials to the database. The provider mounts routes after parsing the response, including on deep links.

The [sample entry](src/demo.tsx) supplies its own in-memory context. It never mounts the live provider. Its fragment routes survive static hosting without a server rewrite. Both entries render [the same pages](src/portfolioRoutes.tsx). The scroll helper watches location changes alongside the routes.

## Live data flow

```mermaid
flowchart LR
  Android["Separate Android app"] --> DB[(Realtime Database)]
  DB --> Review["Private scheduled sync filters approved records"] --> Public["publicPortfolio"] --> Parser["Parse and order records"]
  Parser --> State["React context"]
  Local["Local cover map"] --> State
  API["Optional YouTube API"] --> Merge["Merge by video ID"]
  State --> Merge
  Merge --> UI["Channel and latest videos"]
  State --> Pages["Projects, timeline and contact"]
```

Each read times out after 15 seconds. A first failure offers retry and the sample. A later failure keeps the last loaded view with a warning. Visible tabs refresh every five minutes and when returning to the tab. YouTube enrichment runs independently. See [publication](docs/DEPLOYMENT.md) for the 15-minute sync schedule.

## Route map

| Route | Responsibility |
| --- | --- |
| `/` and `/login` | Homepage and legacy redirect |
| `/home` | Sections for about, work, experience, education, videos and contact |
| `/projects` | Year and type filters |
| `/project/:itemId` and `/gallery/:itemId` | Lookup by numeric ID, media and enlargement |
| `/experience` and `/education` | Career tabs and study timeline |
| `/youtube` | Channel, tag selection and player |
| `/more`, `/about` and `/contact` | Secondary navigation and profile |

Unknown live routes return home. Unknown sample routes return to sample home. See [UI composition](docs/DESIGN_SYSTEM.md).
