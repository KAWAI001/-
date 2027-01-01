import { chromium } from 'playwright'

const origin = 'http://127.0.0.1:4173'
const baseUrl = origin + '/-/'
const failures = []
const browser = await chromium.launch({ headless: true })

try {
  const page = await browser.newPage()
  page.on('pageerror', error => failures.push(`Runtime error: ${error.message}`))
  page.on('console', message => {
    if (message.type() === 'error') {
      const location = message.location()
      if (!location.url || location.url.startsWith(origin)) {
        failures.push(`Console error: ${message.text()}`)
      }
    }
  })
  page.on('response', response => {
    if (response.url().startsWith(origin) && response.status() >= 400) {
      failures.push(`HTTP ${response.status()}: ${response.url()}`)
    }
  })
  page.on('requestfailed', request => {
    if (request.url().startsWith(origin)) {
      failures.push(`Request failed: ${request.url()} — ${request.failure()?.errorText ?? 'unknown'}`)
    }
  })

  const response = await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  if (!response || !response.ok()) {
    throw new Error(`Preview page did not load successfully: ${response?.status() ?? 'no response'}`)
  }

  await page.locator('#root .intro').waitFor({ state: 'visible', timeout: 15000 })
  await page.locator('.enter-button').click()
  await page.locator('.hero-main').waitFor({ state: 'visible', timeout: 10000 })
  for (const selector of ['#agents', '#story', '#duo', '#mood', '#music', '#letter']) {
    await page.locator(selector).waitFor({ state: 'attached', timeout: 5000 })
  }

  if (failures.length) {
    throw new Error(failures.join('\n'))
  }

  console.log('PASS: React mounted, intro interaction worked, all main sections rendered, and no same-origin asset/network or browser runtime errors were detected.')
} finally {
  await browser.close()
}
