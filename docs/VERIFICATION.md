# Verification checklist

[Development](../DEVELOPMENT.md) · [Troubleshooting](TROUBLESHOOTING.md)

## Automated checks

Run from the repository root in a POSIX shell with Node.js 22.x from 22.12.0, npm, Python 3 and Google Chrome installed. These commands replace local dependencies and build output. For a documentation-only change, run just `python3 scripts/check_docs.py`.

```sh
npm ci
python3 scripts/check_docs.py
python3 -m unittest discover -s scripts
npm run lint
VITE_BASE_PATH=/portfolio-web VITE_FIREBASE_DATABASE_URL=https://fixture.invalid VITE_YOUTUBE_API_KEY= npm run build
node scripts/smoke.mjs
```

The test serves the build on a temporary local port, intercepts database requests and closes Chrome when done. The fixture URL works only inside the test. CI runs the policy and Chrome checks through the [postbuild hook](../scripts/check-build.mjs).

## What the checks cover

| Check | Scope and limits |
| --- | --- |
| [Documentation](../scripts/check_docs.py) | Checks tracked Markdown, local targets, heading fragments, fences and common credential patterns. Stage new Markdown files before running it. External links and Git history need separate review. |
| [Python tests](../scripts/test_public_data.py) | Exercise the legacy projection and rule generator. They do not verify the private sync job or deployed database permissions. |
| [Local smoke test](../scripts/smoke.mjs) | Simulates an initial failure and retry, reloads a project, checks redirects and tests contact layout at 320, 390, 820 and 1360 pixels. |

A successful local run ends with a message beginning **Passed public contacts**. Run a regular development build again before using interactive preview.

## Release checks

The deployed test targets the original Pages site. It expects **SoePay** at project ID `0`, two email links on Contact, WhatsApp, Web CV, LinkedIn, GitHub, Instagram and Facebook, plus email and WhatsApp on the channel page. If approved content changes, review the assertions before treating a failure as a regression. Never republish withdrawn details just to satisfy a test.

1. Run `node scripts/smoke.mjs --deployed` after Pages deployment. It checks the live home, project reload, contacts, channel, retired entry redirects and network paths without sending messages.
   With Lykos published, run `node scripts/smoke.mjs --deployed --lykos` to check featured order, both categories, the GitHub destination, skill icons and gallery at four widths. The local run always exercises these checks against fixtures.
2. Test navigation and overflow at phone, tablet and desktop widths. Use the keyboard to open the menu and dismiss a gallery dialog.
3. Filter by year, inspect the results, reset and open a project. Switch between gallery thumbnails.
4. Confirm contact links use the right destinations without sharing the values in logs. In development, deny the contact read and confirm the rest of the portfolio still loads.
5. Confirm the database root and private sources reject anonymous reads. Test denied visitor writes in an isolated environment.
6. Disable the YouTube key to check stored counts and videos. Verify topic selection and reset.
