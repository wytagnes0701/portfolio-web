# GitHub Pages deployment

[Overview](../README.md) · [Workflow](../.github/workflows/pages.yml) · [Actions](https://github.com/wytagnes0701/portfolio-web/actions)

```mermaid
flowchart LR
  Event["Push, PR or manual run"] --> Docs["Validate documentation"]
  Docs --> Decision{"Documentation only?"}
  Decision -->|Yes| Done["Finish"]
  Decision -->|No| Build["npm ci, lint and build"]
  Build --> Artifact["Copy SPA fallback and package dist"]
  Artifact -->|Main outside PRs| Pages["Deploy to Pages"]
```

Use GitHub Actions as the Pages source. Configure the web app values from [Installation](INSTALLATION.md) in repository Actions secrets and authorize the Pages hostname in Firebase. Restrict the optional YouTube browser key to approved referrers. Pull requests build without production configuration.

The build sets `VITE_BASE_PATH=/portfolio-web`. Vite normalizes the trailing slash. Use `publicUrl` for local media. The workflow copies `index.html` to `404.html` for direct live routes. GitHub Pages can return HTTP 404 with the SPA shell for those paths. The [sample](https://wytagnes0701.github.io/portfolio-web/demo.html) uses hash routes.

Documentation-only changes skip packaging and deployment. Changes to `public/`, workflows, application code or mixed paths require the full build. Manual runs force the full path. Use a manual run on main after changing configuration.

## Release check

Check the **deploy** job and open both entry points. Confirm the sample loads six cards and the live site presents sign-in. Compare the deployed revision with the most recent application change. If a release fails, revert the offending change in a new commit and check the replacement deployment. Never roll back to a build that contains retired credentials.
