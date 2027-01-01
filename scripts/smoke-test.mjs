import { chromium } from 'playwright'

const origin = 'http://127.0.0.1:4173'
const baseUrl = origin + '/-/'
const failures = []
const browser = await chromium.launch({ headless: true })

function recordBrowserErrors(page) {
  page.on('pageerror', error => failures.push('Runtime error: ' + error.message))
  page.on('console', message => {
    if (message.type() === 'error') {
      const location = message.location()
      if (!location.url || location.url.startsWith(origin)) {
        failures.push('Console error: ' + message.text())
      }
    }
  })
  page.on('response', response => {
    if (response.url().startsWith(origin) && response.status() >= 400) {
      failures.push('HTTP ' + response.status() + ': ' + response.url())
    }
  })
  page.on('requestfailed', request => {
    if (request.url().startsWith(origin)) {
      failures.push('Request failed: ' + request.url() + ' — ' + (request.failure()?.errorText ?? 'unknown'))
    }
  })
}

async function assertImageLoaded(page, selector, label) {
  await page.waitForFunction(sel => {
    const image = document.querySelector(sel)
    return !!image && image.complete && image.naturalWidth > 0
  }, selector, { timeout: 15000 }).catch(() => {
    throw new Error('Image did not load: ' + label)
  })
}

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
  recordBrowserErrors(page)

  const response = await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  if (!response || !response.ok()) {
    throw new Error('Preview page did not load: ' + (response?.status() ?? 'no response'))
  }

  await page.locator('#root .intro').waitFor({ state: 'visible', timeout: 15000 })
  await page.locator('.enter-button').click()
  await page.locator('.hero-main').waitFor({ state: 'visible', timeout: 10000 })
  for (const selector of ['#cute', '#agents', '#duo', '#mood', '#music', '#letter']) {
    await page.locator(selector).waitFor({ state: 'attached', timeout: 5000 })
  }
  if (await page.locator('#story').count()) throw new Error('The removed Story Archive section is still present.')
  if (await page.locator('a[href="#story"]').count()) throw new Error('Navigation still points to the removed Story Archive.')

  await assertImageLoaded(page, '.hero-art img', 'hero JETT portrait')
  await page.getByRole('button', { name: /拆開第一張/ }).click()
  const firstPraise = await page.locator('.praise-note > p').textContent()
  await page.getByRole('button', { name: /再看一張/ }).click()
  await page.waitForFunction(previous => document.querySelector('.praise-note > p')?.textContent !== previous, firstPraise)
  const agentNames = ['FADE', 'JETT', 'OMEN', 'REYNA', 'SAGE']
  for (let i = 0; i < agentNames.length; i++) {
    await page.locator('.agent-tab').nth(i).click()
    await page.locator('.agent-copy h3').waitFor()
    await page.waitForFunction(name => document.querySelector('.agent-copy h3')?.textContent?.trim() === name, agentNames[i], { timeout: 7000 })
    await assertImageLoaded(page, '.agent-art img', agentNames[i] + ' portrait')
  }

  await page.locator('.duo-sage img').scrollIntoViewIfNeeded()
  await assertImageLoaded(page, '.duo-sage img', 'SAGE duo portrait')
  await assertImageLoaded(page, '.duo-jett img', 'JETT duo portrait')
  await page.getByRole('button', { name: 'SAGE，使用復活' }).click()
  await page.getByRole('button', { name: /保證不再亂跑/ }).click()
  await page.getByRole('button', { name: /再開一局/ }).waitFor()
  await page.getByRole('button', { name: /再開一局/ }).click()
  await page.getByRole('button', { name: 'SAGE，使用復活' }).click()
  await page.getByRole('button', { name: /請 CHAMBER 幫忙打圓場/ }).click()
  await page.getByRole('button', { name: /再開一局/ }).waitFor()
  await page.getByRole('button', { name: /再開一局/ }).click()
  await page.getByRole('button', { name: 'SAGE，使用復活' }).click()
  await page.getByRole('button', { name: /先跟 SAGE 道歉/ }).click()
  await page.getByRole('button', { name: /再開一局/ }).waitFor()

  await page.getByRole('button', { name: /今天很開心/ }).click()
  const firstMoodNote = await page.locator('.mood-note p').textContent()
  await page.getByRole('button', { name: /再給我一句/ }).click()
  await page.waitForFunction(previous => document.querySelector('.mood-note p')?.textContent !== previous, firstMoodNote)

  await page.locator('#music').scrollIntoViewIfNeeded()
  await page.locator('.music-artist-frame iframe').waitFor({ state: 'attached' })
  if (await page.locator('.music-track').count() !== 7) throw new Error('Expected seven XXXTENTACION track choices.')
  if (!(await page.locator('.music-track').first().getAttribute('aria-pressed') === 'true')) throw new Error('Moonlight should be the default selected track.')
  await page.getByRole('button', { name: /SAD!/ }).click()
  if (!(await page.locator('.music-track').nth(1).getAttribute('aria-pressed') === 'true')) throw new Error('Track selection did not update.')
  await page.getByRole('button', { name: /開啟 Spotify 播放器/ }).click()
  await page.locator('.spotify-embed iframe').waitFor({ state: 'visible' })
  if (!(await page.locator('.spotify-embed iframe').getAttribute('src'))?.includes('3ee8Jmje8o58CHK66QrVC2')) throw new Error('Spotify embed did not switch to the selected SAD! track.')
  await page.getByRole('button', { name: /收起(?: Spotify)? 播放器/ }).click()
  if (await page.locator('.spotify-embed iframe').count()) throw new Error('Spotify iframe did not close.')
  await page.locator('.music-stamp').waitFor({ state: 'visible' })

  await page.getByRole('button', { name: /慢慢打開/ }).click()
  await page.locator('.letter-body').waitFor({ state: 'visible' })

  await page.keyboard.press('x')
  await page.keyboard.press('x')
  await page.keyboard.press('x')
  await page.getByRole('dialog').waitFor({ state: 'visible' })
  await page.getByRole('dialog').locator('h2').click()
  if (!(await page.getByRole('dialog').isVisible())) throw new Error('Clicking the secret reveal content incorrectly closed the easter egg.')
  await page.getByRole('button', { name: /關閉彩蛋/ }).click()
  await page.getByRole('dialog').waitFor({ state: 'detached' })
  if (await page.getByRole('dialog').count()) throw new Error('Easter egg close action failed.')
  await page.keyboard.press('x')
  await page.keyboard.press('x')
  await page.keyboard.press('x')
  await page.getByRole('dialog').waitFor({ state: 'visible' })
  await page.getByRole('link', { name: /去音樂區聽一首歌/ }).click()
  await page.getByRole('dialog').waitFor({ state: 'detached' })
  if (new URL(page.url()).hash !== '#music') throw new Error('Music-themed easter egg link did not navigate to the music section.')

  if (failures.length) throw new Error(failures.join('\n'))

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  recordBrowserErrors(mobile)
  await mobile.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  await mobile.locator('.enter-button').click()
  await mobile.locator('.hero-main').waitFor({ state: 'visible' })
  await mobile.locator('.menu-toggle').click()
  if (!(await mobile.locator('.site-header nav').evaluate(node => node.classList.contains('nav-open')))) {
    throw new Error('Mobile navigation did not open.')
  }
  await mobile.getByRole('link', { name: '雙排現場' }).click()
  if (await mobile.locator('.site-header nav').evaluate(node => node.classList.contains('nav-open'))) {
    throw new Error('Mobile navigation did not close after selecting a section.')
  }
  const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)
  if (overflow) throw new Error('Horizontal overflow detected at 390px viewport width.')
  if (!await mobile.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    throw new Error('Reduced-motion preference was not respected by the browser context.')
  }
  await mobile.keyboard.press('x')
  await mobile.keyboard.press('x')
  await mobile.keyboard.press('x')
  await mobile.getByRole('dialog').waitFor({ state: 'visible' })
  const reducedDuration = await mobile.locator('.secret-star').evaluate(node => getComputedStyle(node).animationDuration)
  if (parseFloat(reducedDuration) > 0.001) throw new Error('Reduced-motion CSS did not shorten the easter egg animation.')

  if (failures.length) throw new Error(failures.join('\n'))
  console.log('PASS: React render, removed Story Archive, all five agent images and switching, duo branches, mood notes, Spotify toggle, letter, easter egg, mobile navigation/layout, reduced-motion preference, and same-origin browser/network checks.')
} finally {
  await browser.close()
}
