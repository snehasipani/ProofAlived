const axios = require("axios");
const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");

const TEMP_DIR = path.join(__dirname, "..", "..", "temp");

if (!fs.existsSync(TEMP_DIR)) {
  fs.mkdirSync(TEMP_DIR, { recursive: true });
}

/**
 * Detect frontend framework from HTML
 */
function detectFramework(html) {
  if (html.includes("__NEXT_DATA__")) return "nextjs";
  if (html.includes("data-reactroot") || html.includes("react")) return "react";
  if (html.includes("ng-version")) return "angular";
  if (html.includes("id=\"app\"") && html.includes("vue")) return "vue";
  return "static";
}

/**
 * Download assets (css/js/images)
 */
async function downloadAssets(page, baseUrl, folder) {
  const resources = await page.evaluate(() => {
    const urls = [];

    document.querySelectorAll("img").forEach(i => urls.push(i.src));
    document.querySelectorAll("script").forEach(s => s.src && urls.push(s.src));
    document.querySelectorAll("link").forEach(l => l.href && urls.push(l.href));

    return urls;
  });

  for (const resourceUrl of resources) {
    try {
      if (!resourceUrl) continue;

      const res = await axios({
        url: resourceUrl,
        method: "GET",
        responseType: "arraybuffer",
        timeout: 10000
      });

      const filename = path.basename(resourceUrl.split("?")[0]);
      const filepath = path.join(folder, filename);

      fs.writeFileSync(filepath, res.data);
    } catch (err) {
      // ignore failed assets
    }
  }
}

/**
 * Snapshot website
 */
async function snapshotWebsite(url) {

  const res = await axios.get(url, { timeout: 15000 });

  const framework = detectFramework(res.data);

  const folder = path.join(TEMP_DIR, `site-${Date.now()}`);
  fs.mkdirSync(folder);

  const htmlPath = path.join(folder, "index.html");

  if (framework === "static") {

    fs.writeFileSync(htmlPath, res.data);

    return folder;

  }

  // Dynamic site → render with Puppeteer

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();

  await page.goto(url, {
    waitUntil: "networkidle2",
    timeout: 30000
  });

  const content = await page.content();

  fs.writeFileSync(htmlPath, content);

  await downloadAssets(page, url, folder);

  await browser.close();

  return folder;
}

module.exports = {
  snapshotWebsite
};