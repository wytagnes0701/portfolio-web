# Local installation

[Overview](../README.md) · [Verification](VERIFICATION.md) · [Troubleshooting](TROUBLESHOOTING.md)

## Run the site

Use Node.js 22 and npm. From the repository root, run `npm ci` and copy `.env.example` to `.env.local`.

1. Set `VITE_FIREBASE_DATABASE_URL` to the HTTPS root of an isolated development Realtime Database.
2. Load the [development fixture](DATA_MODEL.md#development-fixture) under `/publicPortfolio`. Add optional, non-personal [contact fields](DATA_MODEL.md#public-contacts) under `/publicContacts`.
3. Permit anonymous reads only on those two children. Deny visitor writes.
4. Run `npm run dev` and open the URL Vite prints. Restart Vite after changing the environment file.

The optional `VITE_YOUTUBE_API_KEY` enables live channel statistics. Restrict it by API and referrer. Every browser environment value can be inspected by visitors.

## Verify without a database

Install Google Chrome and follow [Verification](VERIFICATION.md). The automated browser test intercepts database requests with isolated test records. It needs no Google account, credentials or production data.
