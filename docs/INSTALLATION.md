# Local installation

[Overview](../README.md) · [Data model](DATA_MODEL.md) · [Troubleshooting](TROUBLESHOOTING.md)

## Choose a setup

For automated checks without a database, go straight to [Verification](VERIFICATION.md#automated-checks). For interactive development, use an isolated Firebase Realtime Database with fictional records. No production account or access to the private publisher is needed.

## Install dependencies

Use Node.js 22.12.0 or later in the 22.x series and npm. Run these commands from the cloned repository root in a POSIX shell.

```sh
node --version
npm ci
cp -n .env.example .env.local
```

The copy preserves an existing local file. Review its database URL before starting Vite.

## Prepare an isolated database

1. Create an empty Realtime Database in a development project. Start with locked rules. Copy its HTTPS database URL from the Firebase console.
2. In the Data tab, create the `publicPortfolio` child and import the [development fixture](DATA_MODEL.md#development-fixture) there. The four collections belong directly under this child. Importing at the root can replace unrelated data.
3. Optionally add [fictional contacts](DATA_MODEL.md#public-contacts) as a sibling named `publicContacts`.
4. For this empty development instance only, publish the following rules in the Rules tab. Never replace a shared database’s rules with this example.

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "publicPortfolio": { ".read": true },
    "publicContacts": { ".read": true }
  }
}
```

Anyone can read every descendant of either public child. Keep private data elsewhere. In the rules simulator, check that an anonymous read of the root fails, a read of each public child succeeds and visitor writes fail. See [Firebase rule inheritance](https://firebase.google.com/docs/database/security/core-syntax).

## Configure and start Vite

| Variable | Where to set it | Value |
| --- | --- | --- |
| `VITE_FIREBASE_DATABASE_URL` | `.env.local` | HTTPS database root without a child path, query or `.json` suffix |
| `VITE_YOUTUBE_API_KEY` | `.env.local`, optional | Leave empty for stored videos and counts. For live data, restrict the browser key by API and referrer. |
| `VITE_BASE_PATH` | Shell environment, optional | Defaults to `/`. The [Vite config](../vite.config.ts) reads this from the process environment. |

Run `npm run dev` and open the address Vite prints. Visit `/projects` and look for **Test record**. Open it and check that the URL ends in `/project/0`. Restart Vite after environment changes.

Treat [Vite client variables](https://vite.dev/guide/env-and-mode) as public. Keep credentials and administrative keys out of these values. Before committing, check that `.env.local` remains ignored with `git check-ignore .env.local`.
