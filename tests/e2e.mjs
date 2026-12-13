// E2E: misconception path, mastery path, transfer, screenshots.
// Run: cd ~/workspace/shiseioko-home && CHROME_PATH=$HOME/.cache/ms-playwright/chromium-*/chrome-linux64/chrome node ~/workspace/constructed-2026/tests/e2e.mjs
import { createRequire } from 'node:module'
import assert from 'node:assert'
const { chromium } = createRequire(process.env.HOME + '/workspace/shiseioko-home/package.json')('playwright-core')

const url = 'file://' + process.env.HOME + '/workspace/constructed-2026/index.html'
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] })

async function runPath(page, picks) {
  for (const [ans, why] of picks) {
    await page.click(`button[data-kind="ans"][data-i="${ans}"]`)
    await page.click(`button[data-kind="why"][data-i="${why}"]`)
    await page.click('#next')
  }
}

// Path A: confidently adding across everywhere it is offered
let page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('pageerror', e => errors.push(String(e)))
await page.goto(url)
await page.screenshot({ path: process.env.HOME + '/workspace/constructed-2026/screenshots/desktop-hero.png' })
await runPath(page, [[1,1],[1,1],[1,1],[2,2],[1,1],[1,1],[1,1],[2,2]])
let text = await page.textContent('#map-panel')
assert.match(text, /Adding across/, 'top fault should be Adding across')
assert.match(await page.textContent('#quiz-panel'), /Repair/, 'should reach repair phase')
await page.screenshot({ path: process.env.HOME + '/workspace/constructed-2026/screenshots/desktop-diagnosis.png' })
await page.click('#to-transfer')
await page.click('button[data-kind="transfer"][data-i="0"]')
await page.click('#finish')
assert.match(await page.textContent('#quiz-panel'), /transferred/)
console.log('path A (misconception -> repair -> transfer pass): OK')

// Path B: all correct
await page.click('#restart')
await runPath(page, Array(8).fill([0,0]))
text = await page.textContent('#map-panel')
assert.match(text, /No signal/)
console.log('path B (mastery, no fault signal): OK')

// Mobile viewport + no horizontal overflow
const mob = await browser.newPage({ viewport: { width: 390, height: 844 } })
await mob.goto(url)
const overflow = await mob.evaluate(() => document.documentElement.scrollWidth - innerWidth)
assert.ok(overflow <= 0, 'mobile horizontal overflow: ' + overflow)
await mob.screenshot({ path: process.env.HOME + '/workspace/constructed-2026/screenshots/mobile-hero.png' })
console.log('mobile 390px, overflow', overflow, ': OK')
assert.deepEqual(errors, [], 'page errors: ' + errors.join('; '))
await browser.close()
console.log('ALL E2E PASS')
