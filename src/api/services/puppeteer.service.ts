import puppeteer from 'puppeteer';
import path from 'path';

// https://pptr.dev/guides/screenshots

export const takeScreenshot = async (url: string, id: string): Promise<string> => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: 'networkidle2' });
  await page.click('.ytp-play-button').catch(() => {});
  await new Promise(r => setTimeout(r, 2000));

  const screenshotPath = path.resolve('screenshots', `${id}.png`);
  await page.screenshot({ path: screenshotPath });
  await browser.close();

  return screenshotPath;
};
