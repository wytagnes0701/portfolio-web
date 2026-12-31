# Verification checklist

[Development](../DEVELOPMENT.md) · [Troubleshooting](TROUBLESHOOTING.md)

Run from a clean checkout with Node.js 22 and Python 3.

```sh
npm ci
python3 scripts/check_docs.py
npm run lint
python3 -m unittest discover -s scripts
VITE_BASE_PATH=/portfolio-web VITE_FIREBASE_DATABASE_URL=https://fixture.invalid npm run build
node scripts/smoke.mjs
npm run preview -- --base /portfolio-web/
```

1. Open `/portfolio-web/demo.html` under the printed origin without an environment file. Expect six cards and no Firebase network requests.
2. Apply the year 2023. Expect Harbour Walk and Night Ferry. Remove the chip, open a project, enlarge a thumbnail and dismiss it.
3. At 390, 820 and 1360 CSS pixels, check navigation, text wrapping, focus order and horizontal overflow. Test the menu and home section links.
4. Confirm that a clean browser opens the live home and that the old login URL redirects there. With a test backend, deny a refresh and confirm the retry option. Verify private reads and client writes are denied.
5. Disable the YouTube key and check fallback counts. Test an empty tag and switching back to all videos.
6. Confirm a documentation-only push skips build and deploy. An application change must build and deploy on main. A PR must never deploy.

CI checks documentation, the publisher policy, lint, compilation and [Chrome smoke tests](../scripts/smoke.mjs) with mocked requests. Run `node scripts/smoke.mjs --deployed` for a read-only production check after deployment. Verify database permissions separately.
