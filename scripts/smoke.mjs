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
          Portfolio: [
            { ID: 0, Title: 'Example project', Cover: 'portfolio_1_cover', TypeID: 1, BasicInfo: '2023' },
            { ID: 42, Title: 'Lykos (macOS)', Cover: 'portfolio_43_cover', Featured: true,
              TypeID: [9, 10], BasicInfo: 'Date: Dec 2026', TagIndex: [42, 7, 43, 44, 45, 46, 47],
              ImgURL: ['portfolio_43_1', 'portfolio_43_2', 'portfolio_43_3'] },
          ],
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
  if (!deployed || process.argv.includes('--lykos')) {
    const lykos = 'Lykos (macOS)'
    for (const width of [320, 390, 820, 1360]) {
      await page.setViewportSize({ width, height: 844 })
      await visit('')
      await page.getByText(lykos, { exact: true }).first().waitFor()
      assert.equal(await page.locator('#work h3').first().innerText(), lykos)
      await visit('projects')
      await page.getByText(lykos, { exact: true }).waitFor()
      for (const type of ['9', '10', '1']) {
        await page.getByRole('button', { name: 'Filter' }).click()
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        const selects = page.locator('select')
        if (!deployed) assert.deepEqual(await selects.first().locator('option').allTextContents().then(a => a.slice(1)), ['2026', '2023'])
        await selects.first().selectOption(type === '1' ? '' : '2026')
        await selects.last().selectOption(type)
        await page.getByRole('button', { name: 'SEARCH' }).click()
        assert.equal(await page.getByText(lykos, { exact: true }).count(), type === '1' ? 0 : 1)
        if (type === '1' && !deployed) await page.getByText(title, { exact: true }).waitFor()
      }
      await visit('project/42')
      await page.getByRole('link', { name: /View on GitHub/ }).waitFor()
      assert.equal(await page.locator('a.btn-ink').getAttribute('href'), 'https://github.com/wytagnes0701/lykos')
      for (const label of ['macOS', 'Swift', 'SwiftUI', 'AppKit', 'SceneKit', 'C', 'Agentic Coding']) {
        await page.getByAltText(label, { exact: true }).evaluate(async img => img.decode())
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      const tour = page.locator('video[aria-label="Lykos product tour"]')
      assert.equal(await tour.getAttribute('src'), 'https://wytagnes0701.github.io/lykos/tour.mp4')
      assert.ok(await tour.evaluate(v => v.paused && v.playsInline && !v.muted && !v.autoplay))
      await page.getByRole('button', { name: 'Screenshots', exact: true }).click()
      assert.equal(await tour.count(), 0)
      await page.locator('img[src*="portfolio_43_"]').nth(3).waitFor({ state: 'attached' })
      await page.getByRole('button', { name: 'Video', exact: true }).click()
      await page.getByRole('button', { name: 'Play Lykos tour with sound' }).waitFor()
      await visit('gallery/42')
      const images = page.locator('img[src*="portfolio_43_"]')
      await images.nth(3).waitFor()
      assert.equal(await images.count(), 4)
      await images.evaluateAll(items => Promise.all(items.map(img => img.decode())))
      await page.getByRole('button', { name: 'Enlarge Lykos (macOS) image 4' }).click()
      await images.nth(4).waitFor()
    }
  }
  assert.deepEqual(violations, [])
  assert.deepEqual(errors, [])
  console.log('Passed public contacts, retired entry redirect, home, project reload, legacy login redirect and request isolation')
} finally {
  await browser.close()
  await server?.close()
}
