# Live data model

[Architecture](../ARCHITECTURE.md) · [Parser](../src/data/snapshot.ts) · [Types](../src/data/types.ts)

## Minimum valid snapshot

The [parser](../src/data/snapshot.ts) expects a JSON object with the following records in the same response.

- `Portfolio` contains at least one project with a numeric `ID` or `Id`.
- `WorkingExperience` contains at least one role with a numeric `Id` or `ID`.
- `Education` contains at least one qualification with a numeric `Id` or `ID`.
- `YoutubeChannel.Handle` is present and non-empty.

Numeric strings also work for IDs. Use unique IDs within each collection. The project lookup returns the first matching ID. An empty collection or a collection with no valid IDs fails the whole snapshot. Contacts, videos and a YouTube API key are optional.

## Shared records

The main portfolio comes from `/publicPortfolio.json`. The table lists its children. Coordinate changes with the Android client before renaming fields. Preserve numeric IDs and ordering. Adding optional fields is safer than reusing existing IDs.

| Path | Fields and conversion |
| --- | --- |
| `Portfolio` | Numeric `ID` or `Id`, `Title`, `BasicInfo`, `Description`, `Cover`, `ImgURL`, `TagIndex`, `VidURL`, `TypeID` and optional `Featured`. The client preserves numeric key order within each featured group. Routes look up the record ID. |
| `WorkingExperience` | `Id`, `Year` and `Title` lists, plus `Description`. The [sorter](../src/data/experience.ts) orders roles and assigns categories. |
| `Education` | `Id`, `Year`, `Title`, `Subtitle` and `Description`. Higher IDs appear first. |
| `YoutubeChannel` | `Handle`, `ChannelId`, channel copy, counts, `Pillars`, `Tags` and `Videos`. Each video needs an `Id`. |

The [scheduled publisher](DEPLOYMENT.md#publish-content-independently-of-pages) excludes Contact, collaboration fields and external project links. New records require explicit opt-in. Keep exam results private. Never add private descendants to the public node.

## Project discovery

- `TypeID` accepts a single number or an array. Lykos uses `[9, 10]` for Software Development and Agentic Coding. Legacy IDs 1–8 keep their meanings.
- The client extracts distinct four-digit years from `BasicInfo` and lists them newest first. A selected year and type must both match.
- Only boolean `Featured: true` moves a project to the front. The home page takes the first six sorted records. Featuring never grants publication.
- Lykos uses record ID `42`, artwork prefix `portfolio_43_` and skill indices `[42, 7, 43, 44, 45, 46, 47]`. The [detail page](../src/pages/ProjectDetailPage.tsx) maps approved IDs to fixed GitHub destinations. The publisher excludes `FurtherInfo` and rejects free-text URLs.

## Public contacts

The browser fetches `/publicContacts.json` independently. The [contact parser](../src/data/contacts.ts) accepts the following optional fields. Missing or invalid links are omitted.

| Group | Keys |
| --- | --- |
| Developer | `Email`, `WhatsApp`, `LinkedIn`, `Web` |
| Creator | `CollabEmail`, `ChannelUrl`, `InstagramHandle`, `InstagramUrl`, `FacebookHandle`, `FacebookUrl` |

Use strings for all fields. WhatsApp accepts 8–15 digits after whitespace removal, with an optional leading `+`. Include the country code. URLs must use HTTPS and contain no embedded credentials. LinkedIn, YouTube, Instagram and Facebook URLs must use the corresponding service domain or a subdomain. Supply both a handle and a URL for each Instagram or Facebook entry.

Example for the separate `/publicContacts` child

```json
{
  "Email": "hello@example.org",
  "CollabEmail": "video@example.org",
  "Web": "https://example.org/cv"
}
```

GitHub and the YouTube handle provide fallback links. In development, use reserved addresses such as `hello@example.org`. See [contact publication](DEPLOYMENT.md#publish-contact-details).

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

The public handle supplies a fallback channel link. The [YouTube adapter](../src/data/youtube.ts) optionally overlays counts and up to 50 recent uploads, filtering out videos at or below three minutes when duration data is available. If the duration request fails, the list can include short videos. Matching video IDs retain tags. New uploads appear in the unfiltered list. Missing keys, request errors and hidden subscriber counts fall back to database values where available.
