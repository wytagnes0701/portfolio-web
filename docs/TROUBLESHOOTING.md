# Troubleshooting

[Installation](INSTALLATION.md) · [Deployment](DEPLOYMENT.md)

| Symptom | Check |
| --- | --- |
| Root shows a configuration error | Check the database URL in `.env.local` and restart Vite. |
| Live data fails | Confirm that the development URL serves the [complete public snapshot](DATA_MODEL.md) under `/publicPortfolio.json`. Keep parent paths restricted. |
| Older content | Check the latest private sync run and publication flags, then reload. A failed background read leaves the last result visible with a retry button. |
| Missing contact links | Check the separate public directory, email format, country code and HTTPS domains. The scheduled sync does not publish contacts. |
| Blank project image | Check the stem, letter case, local file and cover map. Use `publicUrl` with the repository base path. |
| Empty project results | Remove active chips. Year matching uses BasicInfo. |
| Channel counts look old | Check the optional API key restrictions and quota. Stored counts are expected when enrichment fails. |
| Pages content is stale | Check whether the last change only touched documentation. Inspect the most recent deployment job, then verify the correct Pages source. |
| Build works locally only | Reproduce with Node 22, `npm ci` and the Pages base from [Verification](VERIFICATION.md). |
