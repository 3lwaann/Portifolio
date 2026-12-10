// Prints cv/cv.html to cv/Ali_Nadeer_Ezbayel_CV.pdf with headless Edge or Chrome.
// The PDF is not published on the site: it is sent by email on request.
// Usage: npm run cv
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const candidates = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Edge or Chrome found to print the CV.");
  process.exit(1);
}

const source = pathToFileURL(resolve("cv/cv.html")).href;
const out = resolve("cv/Ali_Nadeer_Ezbayel_CV.pdf");
const profile = mkdtempSync(join(tmpdir(), "cv-print-"));

execFileSync(browser, [
  "--headless",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--user-data-dir=${profile}`,
  `--print-to-pdf=${out}`,
  source,
]);
console.log(`Wrote ${out}`);
