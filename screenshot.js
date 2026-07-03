const { chromium } = require('playwright');

(async () => {
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  // Pipe console logs and page errors from browser to terminal
  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
  page.on('pageerror', err => console.error('BROWSER ERROR:', err.message));

  await page.setViewportSize({ width: 1280, height: 900 });
  
  console.log('Navigating to http://localhost:8080 ...');
  try {
    await page.goto('http://localhost:8080', { waitUntil: 'networkidle', timeout: 15000 });
    
    console.log('Waiting 10 seconds for visual inspection...');
    await page.waitForTimeout(10000);
    
    const screenshotPath = 'C:\\Users\\Vivek\\.gemini\\antigravity\\brain\\16c84091-f38b-4f67-9cb7-19e445ab4073\\local_preview.png';
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log('Screenshot updated!');
  } catch (e) {
    console.error('Error:', e.message);
  } finally {
    await browser.close();
  }
})();
