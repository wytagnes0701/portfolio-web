# GitHub Pages deployment

[Overview](../README.md) · [Workflow](../.github/workflows/pages.yml) · [Actions](https://github.com/wytagnes0701/portfolio-web/actions)

```mermaid
flowchart LR
  Event["Push, PR or manual run"] --> Docs["Validate documentation"]
  Docs --> Decision{"Documentation only?"}
  Decision -->|Yes| Done["Finish"]
  Decision -->|No| Build["Policy tests, lint, build and Chrome checks"]
  Build --> Artifact["Copy SPA fallback and package dist"]
  Artifact -->|Main outside PRs| Pages["Deploy to Pages"]
```

The existing workflow runs `npm run build`. Its [postbuild check](../scripts/check-build.mjs) runs policy tests and Chrome smoke tests before packaging. Pull requests use a fictional database URL. The web client ignores legacy Firebase Auth variables.

Use GitHub Actions as the Pages source. Set `VITE_FIREBASE_DATABASE_URL` and optionally `VITE_YOUTUBE_API_KEY` in repository Actions secrets. See [Installation](INSTALLATION.md). Restrict the optional YouTube browser key to approved referrers. Pull requests build without production configuration.

The build sets `VITE_BASE_PATH=/portfolio-web`. Vite normalizes the trailing slash. Use `publicUrl` for local media. The workflow copies `index.html` to `404.html` for direct live routes. GitHub Pages can return HTTP 404 with the SPA shell for those paths.

Documentation-only changes skip packaging and deployment. Changes to `public/`, workflows, application code or mixed paths require the full build. Manual runs force the full path. Use a manual run on main after changing configuration.

## Deploying an authorized fork

1. Review [reuse permissions](../COPYRIGHT.md). Replace personal data, branding, media and hard-coded profile links with approved material before publishing.
2. Configure your own [database and public fields](INSTALLATION.md). The private sync job belongs to the original site and is not included in a clone.
3. In repository settings, select [GitHub Actions as the Pages source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Add your own Actions secrets listed above. No Firebase Auth settings are needed by the current client.
4. For a project site, set the workflow base to `/<repository-name>`. Use `/` for a site served at the domain root. Update the matching base and deployed origin in [smoke.mjs](../scripts/smoke.mjs), its content assertions, the [verification command](VERIFICATION.md) and public links in the guides.
5. If the default branch differs from `main`, update the push trigger and both deployment conditions. Run the workflow manually and check a direct project URL after deployment.

## Which change needs a deployment?

| Change | How it reaches visitors |
| --- | --- |
| Application, local images or build settings | Build and deploy Pages. Changing an Actions secret alone requires a manual run. |
| Approved portfolio text | The private sync updates the public snapshot, then the browser refreshes it. |
| Contact information | A maintainer edits the separate directory. Refresh the page to verify. |
| Markdown or documentation screenshots | The repository displays the update. The workflow skips the site build for recognized documentation-only changes. |

## Release check

Check the **deploy** job and run the [release checks](VERIFICATION.md#release-checks). Compare the deployed revision with the most recent application change. If a release fails, revert the offending change in a new commit and check the replacement deployment. Never roll back to a build that contains retired credentials.

## Publish content independently of Pages

A scheduled GitHub Actions job in the private repository checks the approved source fields every 15 minutes. GitHub can delay scheduled runs. The job uses short-lived credentials and replaces only the public document when it changes. Pages builds do not receive publishing credentials.

- Existing approved IDs continue to sync. Use stable IDs and review edits before saving them.
- For a new project, set `Public` to the JSON boolean `true` after checking text and media. Omitted and string flags do not opt new records in.
- Set `Public` to `false` or `Private` to `true` to withdraw a record. Deleting it also removes it on the next successful sync.
- Contact details and collaboration fields stay outside the scheduled sync. Keep personal data out of public descriptions.

Maintainers can use **Sync public portfolio → Run workflow** on the private default branch for immediate publication. **Unchanged** means no write was needed. **Updated and verified** confirms a replacement and read-back. On failure, inspect the job and correct the source or permissions. Check the previous public data until a sync succeeds. For urgent withdrawal, disable the job and revoke public reads at the database child.

The production rules are managed separately from this repository. The original manual publisher and rule generator are legacy development tools. Do not use them against production.

Reload the live page to see the published result. Returning to a tab or waiting five minutes while visible also refreshes the snapshot. New image files still require a Pages deployment.

## Publish contact details

An authorized maintainer edits only the approved [directory fields](DATA_MODEL.md#public-contacts) under `/publicContacts` in the Firebase console. Every value in that node is public. Review the full directory before saving. Do not put drafts, credentials or unrelated fields there.

The scheduled portfolio job does not copy changes from private contacts. To withdraw a link, remove its public field and refresh the site. To withdraw the entire directory, remove the public data and its read rule. Check the original Contact path remains private. Previously downloaded copies can persist.
