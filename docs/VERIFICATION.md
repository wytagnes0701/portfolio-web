# Verification checklist

[Development](../DEVELOPMENT.md) · [Troubleshooting](TROUBLESHOOTING.md)

Run from a clean checkout with Node.js 22 and Python 3.

```sh
npm ci
python3 scripts/check_docs.py
npm run lint
VITE_BASE_PATH=/portfolio-web npm run build
npm run preview -- --base /portfolio-web/
```

1. Open `/portfolio-web/demo.html` under the printed origin without an environment file. Expect six cards and no Firebase network requests.
2. Apply the year 2023. Expect Harbour Walk and Night Ferry. Remove the chip, open a project, enlarge a thumbnail and dismiss it.
3. At 390, 820 and 1360 CSS pixels, check navigation, text wrapping, focus order and horizontal overflow. Test the menu and home section links.
4. With a separate test backend, check rejected credentials, denied database reads, authorized reads, logout and protected-route refresh. Verify the database rejects unauthorized requests independently of the client.
5. Disable the YouTube key and check fallback counts. Test an empty tag and switching back to all videos.
6. Confirm a documentation-only push skips build and deploy. An application change must build and deploy on main. A PR must never deploy.

CI covers the document check, lint and production compilation. Browser, permission and fallback scenarios above are manual acceptance checks. Do not attach login details or private data to reports.
