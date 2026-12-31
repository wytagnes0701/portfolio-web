# Live data model

[Architecture](../ARCHITECTURE.md) · [Parser](../src/data/PortfolioContext.tsx) · [Types](../src/data/types.ts)

## Shared records

The web app reads five paths after sign-in. Coordinate changes with the Android client before renaming fields. Preserve numeric IDs and ordering. Adding optional fields is safer than reusing existing IDs.

| Path | Fields and conversion |
| --- | --- |
| `Portfolio` | Numeric `ID` or `Id`, `Title`, `BasicInfo`, `Description`, `FurtherInfo`, `Cover`, `ImgURL`, `TagIndex`, `VidURL` and `TypeID`. Numeric keys determine display order. Routes look up the record ID. |
| `WorkingExperience` | `Id`, `Year` and `Title` lists, plus `Description`. The [sorter](../src/data/experience.ts) orders roles and assigns categories. |
| `Education` | `Id`, `Year`, `Title`, `Subtitle` and `Description`. Higher IDs appear first. |
| `YoutubeChannel` | `Handle`, `ChannelId`, channel copy, counts, `Pillars`, `Tags` and `Videos`. Each video needs an `Id`. |
| `Contact` | Optional `Email`, `WhatsApp`, `LinkedIn` and `Web`. Only populate fields approved for display. |

## Fictional development fixture

```json
{
  "Portfolio": [{
    "ID": 0, "Title": "Sample walk", "BasicInfo": "Date: 2023",
    "Description": ["A sample map"], "TypeID": 1,
    "TagIndex": [1, 5], "Cover": "portfolio_1_cover",
    "ImgURL": ["portfolio_1_1"], "VidURL": []
  }],
  "WorkingExperience": [{"Id": 0, "Year": ["2023"], "Title": ["Example studio"], "Description": "Field notes"}],
  "Education": [{"Id": 0, "Year": "2021", "Title": "Example school"}],
  "YoutubeChannel": {"ChannelName": "Example channel", "Videos": []},
  "Contact": {"Email": "hello@example.org"}
}
```

Use only in an isolated development database. Resource stems resolve through the [cover map](../src/data/portfolio-images.ts). Unknown images are omitted. Text may contain escaped line breaks. Year filters search BasicInfo. Type and skill indices refer to [the catalog](../src/data/skills.ts).

## Channel enrichment

Remote Config supplies public `youtube_social` links. The [YouTube adapter](../src/data/youtube.ts) optionally overlays counts and up to 50 recent uploads, filtering out durations at or below three minutes. Matching video IDs retain tags. New uploads appear in the unfiltered list. Missing keys, request errors and hidden subscriber counts fall back to database values where available.
