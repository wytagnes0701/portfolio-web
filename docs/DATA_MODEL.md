# Live data model

[Architecture](../ARCHITECTURE.md) · [Parser](../src/data/snapshot.ts) · [Types](../src/data/types.ts)

## Shared records

The main portfolio comes from `/publicPortfolio.json`. The table lists its children. Coordinate changes with the Android client before renaming fields. Preserve numeric IDs and ordering. Adding optional fields is safer than reusing existing IDs.

| Path | Fields and conversion |
| --- | --- |
| `Portfolio` | Numeric `ID` or `Id`, `Title`, `BasicInfo`, `Description`, `Cover`, `ImgURL`, `TagIndex`, `VidURL` and `TypeID`. Numeric keys determine display order. Routes look up the record ID. |
| `WorkingExperience` | `Id`, `Year` and `Title` lists, plus `Description`. The [sorter](../src/data/experience.ts) orders roles and assigns categories. |
| `Education` | `Id`, `Year`, `Title`, `Subtitle` and `Description`. Higher IDs appear first. |
| `YoutubeChannel` | `Handle`, `ChannelId`, channel copy, counts, `Pillars`, `Tags` and `Videos`. Each video needs an `Id`. |

The [scheduled publisher](DEPLOYMENT.md#publish-content-independently-of-pages) excludes Contact, collaboration fields and external project links. New records require explicit opt-in. Keep exam results private. Never add private descendants to the public node.

## Public contacts

The browser fetches `/publicContacts.json` independently. The [contact parser](../src/data/contacts.ts) accepts the following optional fields. Missing or invalid links are omitted.

| Group | Keys |
| --- | --- |
| Developer | `Email`, `WhatsApp`, `LinkedIn`, `Web` |
| Creator | `CollabEmail`, `ChannelUrl`, `InstagramHandle`, `InstagramUrl`, `FacebookHandle`, `FacebookUrl` |

Use an international number with country code and HTTPS links. GitHub and the YouTube handle provide fallback links. In development, use reserved addresses such as `hello@example.org`. See [contact publication](DEPLOYMENT.md#publish-contact-details).

## Development fixture

```json
{
  "Portfolio": [{
    "ID": 0, "Title": "Test record", "BasicInfo": "Date: 2023",
    "Description": ["Test description"], "TypeID": 1,
    "TagIndex": [1, 5], "Cover": "portfolio_1_cover",
    "ImgURL": ["portfolio_1_1"], "VidURL": []
  }],
  "WorkingExperience": [{"Id": 0, "Year": ["2023"], "Title": ["Example studio"], "Description": "Field notes"}],
  "Education": [{"Id": 0, "Year": "2021", "Title": "Example school"}],
  "YoutubeChannel": {"ChannelName": "Example channel", "Handle": "@example", "Videos": []}
}
```

Use only in an isolated development database. Resource stems resolve through the [cover map](../src/data/portfolio-images.ts). Unknown images are omitted. Text may contain escaped line breaks. Year filters search BasicInfo. Type and skill indices refer to [the catalog](../src/data/skills.ts).

## Channel enrichment

The public handle supplies a fallback channel link. The [YouTube adapter](../src/data/youtube.ts) optionally overlays counts and up to 50 recent uploads, filtering out durations at or below three minutes. Matching video IDs retain tags. New uploads appear in the unfiltered list. Missing keys, request errors and hidden subscriber counts fall back to database values where available.
