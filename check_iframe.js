const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('https://hjalmarmeza.github.io/horizonhub/');
  const iframes = await page.$$eval('iframe', frames => frames.length);
  const links = await page.$$eval('a', links => links.map(l => l.href));
  console.log("Iframes found:", iframes);
  console.log("Links:", links);
  await browser.close();
})();
