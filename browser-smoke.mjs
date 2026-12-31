import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';

const browser = await chromium.launch({channel: 'chrome'});
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('http://127.0.0.1:8100/');
  for (const width of [1360, 375]) {
    await page.setViewportSize({width, height: 850});
    const nav = page.locator('nav a');
    assert.equal(await nav.count(), 9);
    for (let i=0; i<9; ++i) {
      await nav.nth(i).click();
      await nav.nth(i).and(page.locator('[aria-current]')).waitFor();
      assert.ok((await nav.nth(i).innerText()).includes(await page.locator('h2').innerText()));
      assert.equal(await page.locator('#plate svg').count(), 1);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (!i) await page.screenshot({path:`preview-${width}.png`, fullPage:true});
    }
    await page.locator('#language').click();
    await page.locator(width===1360?'html[lang=zh-CN]':'html[lang=en]').waitFor();
    assert.equal(await page.locator('h2').innerText(), 'SplitProbe');
  }
  await page.click('#notes');
  await page.locator('.story').first().waitFor();
  assert.equal(await page.locator('.story').count(), 4);
  for(const slug of ['dataforge','leasequeue','ragcheck','splitprobe']) {
    await page.goto(`http://127.0.0.1:8100/blog/${slug}.html#zh`);
    await page.locator('html[lang^=zh]').waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.click('#language');
    await page.locator('html[lang=en]').waitFor();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
