# Troubleshooting

[Installation](INSTALLATION.md) · [Deployment](DEPLOYMENT.md)

## Diagnose the first load

Open the browser Network panel and reload. Inspect the status and shape of `publicPortfolio.json` locally. Remove URLs, contact values and keys before sharing diagnostics.

| Observation | Next step |
| --- | --- |
| No database request | Check `VITE_FIREBASE_DATABASE_URL`, restart Vite or rebuild the deployed app. |
| Access denied | Confirm the database instance and the child read rule in [Installation](INSTALLATION.md). Keep the root restricted. |
| HTTP 200 with `null` or an incomplete object | Check the import level and [minimum valid snapshot](DATA_MODEL.md#minimum-valid-snapshot). |
| Request to `fixture.invalid` outside a test | Rebuild with the development database URL. Only the smoke test intercepts that hostname. |
| Portfolio loads but contacts fail | Inspect `publicContacts.json` separately. The main snapshot can succeed on its own. |

## Other symptoms

| Symptom | Check |
| --- | --- |
| A direct project link returns HTTP 404 | Pages can serve the app through `404.html`. If the screen stays blank, verify the fallback file and asset base in [Deployment](DEPLOYMENT.md). |
| Older content | Check the latest private sync run and publication flags, then reload. A failed background read leaves the last result visible with a retry button. |
| Missing contact links | Check the separate public directory, email format, country code and HTTPS domains. The scheduled sync does not publish contacts. |
| Blank project image | Check the stem, letter case, local file and cover map. Use `publicUrl` with the repository base path. |
| Empty project results | Remove active chips. Year matching uses BasicInfo. |
| Channel counts look old | Check the optional API key restrictions and quota. Stored counts are expected when enrichment fails. |
| Pages content is stale | Check whether the last change only touched documentation. Inspect the most recent deployment job, then verify the correct Pages source. |
| Build works locally only | Reproduce with Node 22.12+ in the 22.x series, `npm ci` and the Pages base from [Verification](VERIFICATION.md). |
| Chrome cannot launch | Install Google Chrome on the test machine. The script requests the Chrome channel through Playwright Core. |
| Only the deployed test fails | Compare current published records with the [live test assumptions](VERIFICATION.md#release-checks). |
