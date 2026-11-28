import { chromium } from 'playwright';

const baseURL = 'http://localhost:5173';

const viewports = [
  { name: 'Mobile', width: 375, height: 812 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Small Laptop', width: 1024, height: 768 },
  { name: 'Desktop', width: 1440, height: 900 },
];

const routes = [
  '/',
  '/scholarships',
  '/saved',
  '/tracker',
  '/login',
  '/register',
  '/admin',
];

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
let failures = 0;

try {
  for (const viewport of viewports) {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    });

    console.log(`\n=== ${viewport.name}: ${viewport.width}x${viewport.height} ===`);

    for (const route of routes) {
      try {
        const response = await page.goto(`${baseURL}${route}`, {
          waitUntil: 'networkidle',
        });

        const result = await page.evaluate(() => ({
          viewportWidth: window.innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          contentVisible: document.body.innerText.trim().length > 0,
        }));

        const hasOverflow =
          result.documentWidth > result.viewportWidth ||
          result.bodyWidth > result.viewportWidth;

        const passed =
          response?.ok() &&
          result.contentVisible &&
          !hasOverflow;

        console.log(
          `${passed ? 'PASS' : 'FAIL'} ${route} | ` +
          `viewport=${result.viewportWidth}px | ` +
          `document=${result.documentWidth}px | ` +
          `body=${result.bodyWidth}px`
        );

        if (!passed) failures++;
      } catch (error) {
        failures++;
        console.log(`FAIL ${route} | ${error.message}`);
      }
    }
  }
} finally {
  await browser.close();
}

console.log(`\nResponsive test finished: ${failures} failure(s).`);
process.exitCode = failures > 0 ? 1 : 0;
