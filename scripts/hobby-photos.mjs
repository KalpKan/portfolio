#!/usr/bin/env node
// Make the Hobbies window's pictures: public/images/hobbies/<slug>.webp, 4:3,
// at most 960x720, WebP, under 200 KB.
//
// Kalp's own photos: drop them in ~/Desktop/eportfolio-photos named by the
// hobby's slug (swimming, tennis, sim-racing, clash-royale, reselling) with any
// of .jpg .jpeg .png .webp .heic, e.g. ~/Desktop/eportfolio-photos/tennis.jpg.
// Then run this and add the `photo` line to that hobby in lib/site.ts.
//
// Without his own Clash Royale photo, clash-royale.webp is cut from the Emote
// Detector screenshot (his own app, public/images/projects/emotes/hero.webp).
//
// Usage: env -u NODE_OPTIONS node scripts/hobby-photos.mjs [source-dir]
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(root, "public", "images", "hobbies");
const srcDir = process.argv[2] ?? path.join(os.homedir(), "Desktop", "eportfolio-photos");
const SLUGS = ["swimming", "tennis", "sim-racing", "clash-royale", "reselling"];
const EXTS = [".jpg", ".jpeg", ".png", ".webp", ".heic", ".JPG", ".JPEG", ".PNG", ".HEIC"];
const LIMIT = 200 * 1024;

mkdirSync(outDir, { recursive: true });

/** sharp has no HEIC decoder here; macOS sips turns it into a JPEG first. */
function readable(file) {
  if (!/\.heic$/i.test(file)) return file;
  const tmp = path.join(mkdtempSync(path.join(os.tmpdir(), "hobby-")), "photo.jpg");
  execFileSync("sips", ["-s", "format", "jpeg", file, "--out", tmp], { stdio: "ignore" });
  return tmp;
}

async function write(input, out, { crop, width = 960, height = 720 } = {}) {
  let img = sharp(input).rotate();
  if (crop) img = img.extract(crop);
  for (const quality of [82, 74, 66, 58]) {
    await img.clone().resize(width, height, { fit: "cover", position: "attention", withoutEnlargement: true }).webp({ quality }).toFile(out);
    if (statSync(out).size <= LIMIT) break;
  }
  console.log(`${path.relative(root, out)}  ${Math.round(statSync(out).size / 1024)} KB`);
}

for (const slug of SLUGS) {
  const own = EXTS.map((e) => path.join(srcDir, slug + e)).find((f) => existsSync(f));
  const out = path.join(outDir, `${slug}.webp`);
  if (own) {
    await write(readable(own), out);
  } else if (slug === "clash-royale") {
    const hero = path.join(root, "public", "images", "projects", "emotes", "hero.webp");
    await write(hero, out, { crop: { left: 240, top: 0, width: 800, height: 600 }, width: 800, height: 600 });
  }
}
