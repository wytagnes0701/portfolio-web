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
      if (!['/publicPortfolio.json', '/publicContacts.json'].includes(url.pathname) || request.method() !== 'GET' ||
          url.search || request.headers().authorization) violations.push('unexpected database request')
      reads++
      if (!deployed) return route.fulfill({
        status: unavailable ? 503 : 200,
        headers: { 'access-control-allow-origin': '*' },
        json: unavailable ? null : url.pathname === '/publicContacts.json' ? {
          Email: 'hello@example.org', WhatsApp: '+1 2025550123', CollabEmail: 'video@example.org',
          LinkedIn: 'https://www.linkedin.com/in/long-profile-name-for-mobile-wrapping', Web: 'https://example.org/cv',
          InstagramUrl: 'https://www.instagram.com/example/', InstagramHandle: '@example',
          FacebookUrl: 'https://www.facebook.com/example/', FacebookHandle: 'example',
        } : {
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
  await visit('')
  if (!deployed) {
    await page.getByRole('alert').waitFor()
    unavailable = false
    await page.getByRole('button', { name: 'Try again' }).click()
  }
  const title = deployed ? 'SoePay' : 'Example project'
  await page.getByText(title, { exact: true }).first().waitFor()
  assert.ok(reads > 0)
  async function checkContacts() {
    await page.locator('a[href^="https://wa.me/"]').first().waitFor()
    assert.equal(await page.locator('a[href^="mailto:"]').count(), 2)
    for (const label of ['WhatsApp', 'Web CV', 'LinkedIn', 'GitHub', 'Instagram', 'Facebook']) {
      assert.ok(await page.getByRole('link', { name: new RegExp(label, 'i') }).count(), label)
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      'Contact links must fit the viewport')
    assert.equal(await page.locator('input[type=password]').count(), 0)
    assert.doesNotMatch(await page.locator('body').innerText(), /\b(log(in|out)|sign in)\b/i)
  }
  await checkContacts()
  await page.getByText(title, { exact: true }).first().click()
  await page.waitForURL('**/project/0', { waitUntil: 'domcontentloaded' })
  await page.setViewportSize({ width: 1360, height: 850 })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText(title, { exact: true }).first().waitFor()
  for (const width of [320, 390, 820, 1360]) {
    await page.setViewportSize({ width, height: 844 })
    await visit('contact')
    await checkContacts()
  }
  await visit('youtube')
  await page.locator('a[href^="mailto:"]').first().waitFor()
  assert.equal(await page.locator('a[href^="https://wa.me/"]').count(), 1)
  await visit('demo.html#/projects')
  await page.waitForURL(site, { waitUntil: 'domcontentloaded' })
  await page.getByText(title, { exact: true }).first().waitFor()
  await visit('login')
  await page.waitForURL(site, { waitUntil: 'domcontentloaded' })
  await page.getByText(title, { exact: true }).first().waitFor()
  assert.deepEqual(violations, [])
  assert.deepEqual(errors, [])
  console.log('Passed public contacts, retired entry redirect, home, project reload, legacy login redirect and request isolation')
} finally {
  await browser.close()
  await server?.close()
}
