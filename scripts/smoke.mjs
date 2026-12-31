import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const deployed = process.argv.includes('--deployed')
const base = '/portfolio-web/'
const browser = await chromium.launch({ channel: 'chrome' })
let server
try {
  if (!deployed) server = await preview({ base, preview: { host: '127.0.0.1', port: 0 } })
  const site = deployed ? 'https://wytagnes0701.github.io' + base
    : 'http://127.0.0.1:' + server.httpServer.address().port + base
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  page.setDefaultTimeout(15000)
  const violations = []
  const errors = []
  page.on('pageerror', error => errors.push(error.name))
  let reads = 0
  let unavailable = !deployed
  await page.route('**/*', route => {
    const request = route.request()
    const url = new URL(request.url())
    if (/identitytoolkit|securetoken|firebaseremoteconfig/.test(url.hostname)) violations.push('auth')
    if (/firebaseio\.com$|firebasedatabase\.app$|fixture\.invalid$/.test(url.hostname)) {
      if (url.pathname !== '/publicPortfolio.json' || request.method() !== 'GET' ||
          url.search || request.headers().authorization) violations.push('unexpected database request')
      reads++
      if (!deployed) return route.fulfill({
        status: unavailable ? 503 : 200,
        headers: { 'access-control-allow-origin': '*' },
        json: unavailable ? null : {
          Portfolio: [{ ID: 0, Title: 'Example project', Cover: 'portfolio_1_cover' }],
          WorkingExperience: [{ Id: 1, Title: ['Example studio'] }],
          Education: [{ Id: 1, Title: 'Sample school' }],
          YoutubeChannel: { Handle: '@example', ChannelName: 'Example channel' },
        },
      })
      return route.continue()
    }
    if (url.origin !== new URL(site).origin && !deployed) return route.abort()
    return route.continue()
  })
  const visit = path => page.goto(site + path, { waitUntil: 'domcontentloaded' })
  await visit('demo.html')
  await page.getByText('Harbour Walk', { exact: true }).first().waitFor()
  assert.equal(reads, 0)
  await visit('')
  if (!deployed) {
    await page.getByRole('alert').waitFor()
    unavailable = false
    await page.getByRole('button', { name: 'Try again' }).click()
  }
  const title = deployed ? 'SoePay' : 'Example project'
  await page.getByText(title, { exact: true }).first().waitFor()
  assert.ok(reads > 0)
  assert.equal(await page.locator('input[type=password], a[href^="mailto:"], a[href*="wa.me"]').count(), 0)
  assert.doesNotMatch(await page.locator('body').innerText(), /\b(log(in|out)|sign in|WhatsApp)\b/i)
  await page.getByText(title, { exact: true }).first().click()
  await page.waitForURL('**/project/0', { waitUntil: 'domcontentloaded' })
  await page.setViewportSize({ width: 1360, height: 850 })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText(title, { exact: true }).first().waitFor()
  await visit('login')
  await page.waitForURL(site, { waitUntil: 'domcontentloaded' })
  await page.getByText(title, { exact: true }).first().waitFor()
  assert.deepEqual(violations, [])
  assert.deepEqual(errors, [])
  console.log('Passed sample, public home, project reload, legacy login redirect and request isolation')
} finally {
  await browser.close()
  await server?.close()
}
