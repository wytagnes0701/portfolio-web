# Local installation

[Overview](../README.md) · [Verification](VERIFICATION.md)

Use Node.js 22 and npm from the repository root. Run `npm ci` followed by `npm run dev`. Open the printed origin with `/demo.html` appended. The six illustrated examples work without cloud credentials. The root page requires configuration.

## Authenticated development

1. Create an isolated Firebase development project, register a web app and enable email/password sign-in. Add localhost to authorized domains and provision a test user.
2. Create a Realtime Database. Restrict reads to authorized test users and deny client writes. Seed only [fictional records](DATA_MODEL.md). Verify access with the Firebase emulator or Rules Playground before use.
3. Run `cp .env.example .env.local` once. Copy the web app settings into the matching fields. Restart Vite after edits.
4. Configure public social links in Remote Config if needed. Test sign-in, loading, logout and a refresh. Never use shared passwords.

| Environment variable | Purpose |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Firebase web client identifier |
| `VITE_FIREBASE_AUTH_DOMAIN` | Authentication domain |
| `VITE_FIREBASE_DATABASE_URL` | Development database URL |
| `VITE_FIREBASE_PROJECT_ID` | Development project |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Sender identifier from web configuration |
| `VITE_FIREBASE_APP_ID` | Web app identifier |
| `VITE_YOUTUBE_API_KEY` | Optional public browser key restricted to approved origins and the YouTube Data API |

Every referenced `VITE_*` value can appear in a browser build. Keep private keys and account credentials out of the frontend. Gallery images are local files. No Storage bucket is needed.
