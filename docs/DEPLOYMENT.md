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

The build sets `VITE_BASE_PATH=/portfolio-web`. Vite normalizes the trailing slash. Use `publicUrl` for local media. The workflow copies `index.html` to `404.html` for direct live routes. GitHub Pages can return HTTP 404 with the SPA shell for those paths. The [sample](https://wytagnes0701.github.io/portfolio-web/demo.html) uses hash routes.

Documentation-only changes skip packaging and deployment. Changes to `public/`, workflows, application code or mixed paths require the full build. Manual runs force the full path. Use a manual run on main after changing configuration.

## Release check

Check the **deploy** job and open both entry points. Confirm the sample loads six cards and the live site opens directly. Compare the deployed revision with the most recent application change. If a release fails, revert the offending change in a new commit and check the replacement deployment. Never roll back to a build that contains retired credentials.

## Publish content independently of Pages

Use a trusted workstation with Python 3 and the Firebase CLI signed in to the intended project. The publisher targets its default database. Keep previews out of Git, logs and public CI. Check the project ID, then run the preview locally.

```sh
python3 scripts/publish.py --project PROJECT_ID
python3 scripts/publish.py --project PROJECT_ID --approve REVIEWED_SHA256
```

Review the entire preview before using its digest. Check free text, dates, media rights, tags and reused IDs. Edit the [allowlist](../scripts/public_data.py) for new IDs. A record marked `Private: true` or `Public: false` is omitted. The publisher reads only the four source collections and administrative rules, skips Contact, and rejects unexpected structures. A changed preview requires a fresh review.

On first setup only, append `--initialize` to the approval command. This requires an empty target, an existing owner-only root read rule and disabled writes. It installs only the public child exception while preserving the owner rule. The script verifies the rules, replaces the public child in one operation and compares the result. Run one publisher at a time.

Private edits stay private until approved. After publication the next page load, tab return or five-minute refresh picks up changes without a Pages build. To withdraw an item, remove its ID and republish. For emergency withdrawal, disable public reads in the Firebase console and remove the public snapshot. Previously downloaded copies may persist.
