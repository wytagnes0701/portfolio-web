# Local installation

[Overview](../README.md) · [Verification](VERIFICATION.md)

Use Node.js 22 and npm from the repository root. Run `npm ci` followed by `npm run dev`. Open the printed origin with `/demo.html` appended. The six illustrated examples work without cloud credentials. The root page requires configuration.

## Live development

1. Copy `.env.example` to `.env.local`. Set `VITE_FIREBASE_DATABASE_URL` to the HTTPS root URL of an isolated development database.
2. Put the [fictional fixture](DATA_MODEL.md) under `/publicPortfolio` and permit anonymous reads of that child alone. Keep client writes disabled.
3. Restart Vite and open the root. The optional `VITE_YOUTUBE_API_KEY` enables channel statistics. Restrict it by API and referrer. Browser variables are public.
4. For [verification](VERIFICATION.md), install Google Chrome. The smoke test uses Playwright with the installed Chrome binary.

The browser needs no sign-in, Firebase SDK or administrative credentials. Only maintainers publishing data need the Firebase CLI.
