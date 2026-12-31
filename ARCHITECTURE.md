# Portfolio architecture

[Overview](README.md) · [Data contract](docs/DATA_MODEL.md) · [Deployment](docs/DEPLOYMENT.md)

## Two entry points

```mermaid
flowchart TD
  A["index.html"] --> B["BrowserRouter under Vite base"]
  B --> C["Splash and email sign-in"]
  C --> D["Firebase Authentication"]
  D --> E["PortfolioProvider loads five database paths"]
  E --> F["ProtectedLayout"]
  F --> G["Shared portfolio routes"]
  H["demo.html"] --> I["HashRouter and sample context"]
  I --> G
  G --> J["Pages, sections and UI primitives"]
  G --> K["ScrollOnRouteChange"]
```

The signed-in entry uses [App](src/App.tsx) and [PortfolioProvider](src/data/PortfolioContext.tsx). The splash signs out before opening login. Direct visits to protected routes require a ready in-memory snapshot. Refreshing clears that snapshot. A failed initial database read signs the user back out.

The [sample entry](src/demo.tsx) supplies its own in-memory context. It never mounts the live provider. Its fragment routes survive static hosting without a server rewrite. Both entries render [the same pages](src/portfolioRoutes.tsx). The scroll helper watches location changes alongside the routes.

## Live data flow

```mermaid
flowchart LR
  Android["Separate Android app"] --> DB[(Realtime Database)]
  DB --> Parser["Parse and order records"]
  Parser --> State["React context"]
  RC["Remote Config social links"] --> State
  Local["Local cover map"] --> State
  API["Optional YouTube API"] --> Merge["Merge by video ID"]
  State --> Merge
  Merge --> UI["Channel and latest videos"]
  State --> Pages["Projects, timeline and contact"]
```

The clients share content. They have separate navigation and release cycles. Reads run in parallel with a 20-second timeout. YouTube enrichment runs after the snapshot is ready. A load counter discards stale results after logout. Database rules must enforce access independently of React.

## Route map

| Route | Responsibility |
| --- | --- |
| `/` and `/login` | Live entry and sign-in |
| `/home` | Sections for about, work, experience, education, videos and contact |
| `/projects` | Year and type filters |
| `/project/:itemId` and `/gallery/:itemId` | Lookup by numeric ID, media and enlargement |
| `/experience` and `/education` | Career tabs and study timeline |
| `/youtube` | Channel, tag selection and player |
| `/more`, `/about` and `/contact` | Secondary navigation and profile |

Unknown live routes return to splash. Unknown sample routes return to sample home. See [UI composition](docs/DESIGN_SYSTEM.md).
