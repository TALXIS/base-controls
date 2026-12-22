const fs = require('fs')
const path = require('path')


const BASE = process.env.STORYBOOK_URL || 'http://localhost:6006'
const CONCURRENCY = Number(process.env.CONCURRENCY || 3)
const FILTER = process.env.FILTER ? new RegExp(process.env.FILTER) : null
const OUT = process.env.OUT || path.join(require('os').tmpdir(), 'play-demos')
const WIDTH = Number(process.env.WIDTH || 1440)
const DEMO_TIMEOUT = 90000
const OPEN_LAYERS = '.ms-Layer .ms-Callout, .ms-Layer .ms-Panel-main, .ms-Layer .ms-Dialog-main'

const storyUrl = id => `${BASE}/iframe.html?id=${id}&viewMode=story`

const openStory = async (page, id) => {
    await page.goto(storyUrl(id), { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {})
    //a dev server can still be bundling, or reload the page on another file's change
    for (let attempt = 0; attempt < 4 && !(await page.locator('section').count()); attempt++) {
        await page.waitForTimeout(4000)
        if (!(await page.locator('section').count())) {
            await page.reload({ waitUntil: 'networkidle', timeout: 60000 }).catch(() => {})
        }
    }
    await page.waitForTimeout(1500)
}

const playDemo = async (browser, id, index) => {
    const page = await browser.newPage({ viewport: { width: WIDTH, height: 1000 } })
    const pageErrors = []
    page.on('pageerror', error => pageErrors.push(error.message.slice(0, 200)))
    const name = `${id}__${index}`
    try {
        await openStory(page, id)
        const section = page.locator('section').nth(index)
        await section.scrollIntoViewIfNeeded()
        const title = await section.locator('h2').first().textContent().catch(() => null) ?? id
        await section.getByRole('button', { name: /^Play demo$/ }).click()
        const status = section.locator('[data-demo-overlay][role=status]')
        const start = Date.now()
        const captions = []
        let last = null
        let seen = false
        let error = null
        while (Date.now() - start < DEMO_TIMEOUT) {
            await page.waitForTimeout(400)
            //a heavy panel can block the caption for a while, so a short timeout reads it as gone
            const caption = await status.textContent({ timeout: 3000 }).catch(() => null)
            if (caption !== null) {
                seen = true
            }
            if (caption !== null && caption !== last) {
                captions.push(caption)
                await page.screenshot({ path: path.join(OUT, `${name}__${String(captions.length).padStart(2, '0')}.png`) }).catch(() => {})
            }
            if (caption !== null && await status.locator('.ms-MessageBar--error').count()) {
                error = caption
                break
            }
            if (caption === null && seen) {
                //a blocked page reads as no caption too
                const isPlaying = await section.getByRole('button', { name: /^Stop$/ }).count().catch(() => 1)
                if (!isPlaying) {
                    break
                }
                continue
            }
            last = caption
        }
        await page.waitForTimeout(1200)
        const openLayers = await page.locator(OPEN_LAYERS).count()
        await section.screenshot({ path: path.join(OUT, `${name}__end.png`) }).catch(() => {})
        const timedOut = !error && Date.now() - start >= DEMO_TIMEOUT
        const interrupted = !error && !timedOut && seen && await section.getByRole('button', { name: /^Play demo$/ }).count() > 0
        const result = error ? 'error' : timedOut ? 'timeout' : !seen ? 'never-started' : interrupted ? 'interrupted' : openLayers ? 'left-open' : 'ok'
        return { id, index, title, result, error, captions, openLayers, pageErrors, seconds: Math.round((Date.now() - start) / 1000) }
    } catch (error) {
        return { id, index, result: 'crash', error: error.message.slice(0, 200), pageErrors }
    } finally {
        await page.close().catch(() => {})
    }
}

const findDemos = async (browser, ids) => {
    const demos = []
    for (const id of ids) {
        const page = await browser.newPage()
        await openStory(page, id)
        const sections = page.locator('section')
        const count = await sections.count()
        for (let index = 0; index < count; index++) {
            if (await sections.nth(index).getByRole('button', { name: /^Play demo$/ }).count()) {
                demos.push([id, index])
            }
        }
        await page.close()
    }
    return demos
}

const main = async () => {
    fs.mkdirSync(OUT, { recursive: true })
    const index = await (await fetch(`${BASE}/index.json`)).json()
    const ids = Object.values(index.entries)
        .filter(entry => entry.type === 'story' && /^(fields|controls|customise|example-apps)/.test(entry.id))
        .map(entry => entry.id)
        .filter(id => !FILTER || FILTER.test(id))
    const { chromium } = require('@playwright/test')
    const browser = await chromium.launch()
    const demos = await findDemos(browser, ids)
    console.log(`${ids.length} pages, ${demos.length} demos`)
    const results = []
    let next = 0
    await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
        while (next < demos.length) {
            const [id, demoIndex] = demos[next++]
            let result = await playDemo(browser, id, demoIndex)
            for (let retry = 0; retry < 2 && ['interrupted', 'crash'].includes(result.result); retry++) {
                result = await playDemo(browser, id, demoIndex)
            }
            results.push(result)
            const notes = [result.openLayers ? `open:${result.openLayers}` : '', result.error ? `-> ${result.error}` : '', result.pageErrors?.length ? `page errors: ${result.pageErrors.join(' | ')}` : '']
            console.log(result.result.padEnd(13), `${id} #${demoIndex}`, result.title ?? '', `${result.seconds ?? '?'}s`, ...notes.filter(Boolean))
        }
    }))
    await browser.close()
    fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(results, null, 1))
    const failed = results.filter(result => result.result !== 'ok' || result.pageErrors?.length)
    console.log(`\nOK ${results.length - failed.length} / ${results.length}, screenshots in ${OUT}`)
    process.exitCode = failed.length ? 1 : 0
}

main()
