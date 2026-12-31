// Pages runs npm run build before packaging dist. Fail that step on any regression.
import { execFileSync } from 'node:child_process'

if (process.env.GITHUB_ACTIONS === 'true') {
  execFileSync('python3', ['-m', 'unittest', 'discover', '-s', 'scripts'], { stdio: 'inherit' })
  if (process.env.GITHUB_EVENT_NAME !== 'pull_request' && !process.env.VITE_FIREBASE_DATABASE_URL) {
    throw new Error('Missing public database URL for deployment')
  }
  await import('./smoke.mjs')
}
