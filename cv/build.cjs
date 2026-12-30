// Renders cv/resume.html to src/assets/CV/resume.pdf (one A4 page).
// Usage: node cv/build.cjs   (needs Playwright with Chromium installed)
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const root = path.join(__dirname, '..');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(__dirname, 'resume.html'), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  // A4 is 297mm = 1122.5 CSS px tall.
  const height = await page.evaluate(() => document.body.getBoundingClientRect().height);
  if (height > 1122) console.warn(`Warning: the CV is ${Math.round(height - 1122)}px taller than one A4 page`);
  await page.pdf({
    path: path.join(root, 'src/assets/CV/resume.pdf'),
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  });
  await browser.close();
  console.log('Wrote src/assets/CV/resume.pdf');
})();
