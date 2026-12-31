# Verification checklist

[Development](../DEVELOPMENT.md) · [Troubleshooting](TROUBLESHOOTING.md)

## Automated checks

Run from the repository root with Node.js 22, Python 3 and Google Chrome installed.

```sh
npm ci
python3 scripts/check_docs.py
python3 -m unittest discover -s scripts
npm run lint
VITE_BASE_PATH=/portfolio-web VITE_FIREBASE_DATABASE_URL=https://fixture.invalid npm run build
node scripts/smoke.mjs
```

The test serves the build on a temporary local port, intercepts database requests and closes Chrome when done. The fixture URL works only inside the test. CI runs the policy and Chrome checks through the [postbuild hook](../scripts/check-build.mjs).

## Release checks

1. Run `node scripts/smoke.mjs --deployed` after Pages deployment. It checks the live home, project reload, contacts, channel, retired entry redirects and network paths without sending messages.
2. Test navigation and overflow at phone, tablet and desktop widths. Use the keyboard to open the menu and dismiss a gallery dialog.
3. Filter by year, inspect the results, reset and open a project. Switch between gallery thumbnails.
4. Confirm contact links use the right destinations without sharing the values in logs. In development, deny the contact read and confirm the rest of the portfolio still loads.
5. Confirm the database root and private sources reject anonymous reads. Test denied visitor writes in an isolated environment.
6. Disable the YouTube key to check stored counts and videos. Verify topic selection and reset.
