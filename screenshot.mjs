import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

const url = process.argv[2] || "http://localhost:3000";
const label = process.argv[3] || "";

const dir = "./temporary_screenshots";
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

// Find next available index
const existing = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
const indices = existing
  .map((f) => {
    const m = f.match(/screenshot(?:-[^-]+)?-(\d+)\.png$/);
    return m ? parseInt(m[1]) : 0;
  })
  .filter(Boolean);
const next = indices.length ? Math.max(...indices) + 1 : 1;

const filename = label
  ? `screenshot-${label}-${next}.png`
  : `screenshot-${next}.png`;
const outPath = path.join(dir, filename);

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
await page.goto(url, { waitUntil: "networkidle2" });
await page.screenshot({ path: outPath, fullPage: true });
await browser.close();

console.log(`Screenshot saved: ${outPath}`);
