#!/usr/bin/env node
/**
 * chengzicv-icons 索引完整性校验与合并脚本（零外部依赖）
 *
 * 用法：
 *   node scripts/verify-catalog.mjs          # 校验三份子索引、全量合并索引与 5,658 张 96x96 WebP 文件
 *   node scripts/verify-catalog.mjs --merge  # 校验并重新生成 catalog/merged-catalog.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const SUB_CATALOGS = [
  { key: "cn-schools", file: "catalog/cn-schools.json" },
  { key: "global-schools", file: "catalog/global-schools.json" },
  { key: "employers-certs", file: "catalog/employers-certs.json" },
];

const MERGED_FILE = path.join(REPO_ROOT, "catalog/merged-catalog.json");
const SLUG_RE = /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/;
const writeMerged = process.argv.includes("--merge");

function readWebpDimensions(buf) {
  if (
    buf.length < 30 ||
    buf.toString("ascii", 0, 4) !== "RIFF" ||
    buf.toString("ascii", 8, 12) !== "WEBP"
  ) {
    return null;
  }
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    const width = 1 + buf.readUIntLE(24, 3);
    const height = 1 + buf.readUIntLE(27, 3);
    return { width, height };
  }
  if (chunk === "VP8 ") {
    const width = buf.readUInt16LE(26) & 0x3fff;
    const height = buf.readUInt16LE(28) & 0x3fff;
    return { width, height };
  }
  if (chunk === "VP8L") {
    const bits = buf.readUInt32LE(21);
    const width = (bits & 0x3fff) + 1;
    const height = ((bits >> 14) & 0x3fff) + 1;
    return { width, height };
  }
  return null;
}

const errors = [];
const slugOwners = new Map();
const countsByOrigin = {};
const countsByCategory = {};
const mergedItems = [];
const referencedWebps = new Set();

for (const sub of SUB_CATALOGS) {
  const absPath = path.join(REPO_ROOT, sub.file);
  if (!fs.existsSync(absPath)) {
    errors.push(`Missing catalog file: ${sub.file}`);
    continue;
  }
  const list = JSON.parse(fs.readFileSync(absPath, "utf8"));
  if (!Array.isArray(list) || list.length === 0) {
    errors.push(`Invalid or empty array in ${sub.file}`);
    continue;
  }
  countsByOrigin[sub.key] = list.length;

  list.forEach((entry, idx) => {
    const loc = `${sub.file}[${idx}]`;
    const slug = String(entry.slug || "").trim();
    const name = String(entry.name || "").trim();
    const category = String(entry.category || "").trim();
    const webp = String(entry.webp || "").trim();

    if (!slug || !SLUG_RE.test(slug)) {
      errors.push(`${loc}: invalid slug "${slug}"`);
      return;
    }
    if (!name) {
      errors.push(`${loc} (${slug}): missing name`);
    }
    if (!category) {
      errors.push(`${loc} (${slug}): missing category`);
    }
    if (!webp || !webp.startsWith("webp/") || !webp.endsWith(".webp")) {
      errors.push(`${loc} (${slug}): invalid webp path "${webp}"`);
    } else {
      referencedWebps.add(webp);
      const absWebp = path.join(REPO_ROOT, webp);
      if (!fs.existsSync(absWebp)) {
        errors.push(`${loc} (${slug}): missing file "${webp}"`);
      } else {
        const buf = fs.readFileSync(absWebp);
        const dims = readWebpDimensions(buf);
        if (!dims || dims.width !== 96 || dims.height !== 96) {
          errors.push(
            `${loc} (${slug}): expected 96x96 WebP, got ${JSON.stringify(dims)}`
          );
        }
      }
    }

    if (entry.autoPattern) {
      try {
        new RegExp(entry.autoPattern, "i");
      } catch (err) {
        errors.push(`${loc} (${slug}): invalid autoPattern (${err.message})`);
      }
    }

    if (slugOwners.has(slug)) {
      errors.push(
        `Duplicate slug "${slug}" across ${slugOwners.get(slug)} and ${loc}`
      );
      return;
    }
    slugOwners.set(slug, loc);
    countsByCategory[category] = (countsByCategory[category] || 0) + 1;
    mergedItems.push({
      ...entry,
      originCatalog: sub.key,
    });
  });
}

for (const subDir of ["cn-schools", "global-schools", "employers-certs"]) {
  const dirAbs = path.join(REPO_ROOT, "webp", subDir);
  if (!fs.existsSync(dirAbs)) continue;
  for (const f of fs.readdirSync(dirAbs)) {
    if (!f.endsWith(".webp")) continue;
    const rel = `webp/${subDir}/${f}`;
    if (!referencedWebps.has(rel)) {
      errors.push(`Orphan unreferenced WebP file: ${rel}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`[FAIL] Found ${errors.length} error(s):`);
  for (const e of errors.slice(0, 40)) {
    console.error(`  - ${e}`);
  }
  process.exit(1);
}

if (writeMerged) {
  const payload = {
    schemaVersion: 1,
    totalCount: mergedItems.length,
    countsByOrigin,
    countsByCategory,
    items: mergedItems,
  };
  fs.writeFileSync(MERGED_FILE, JSON.stringify(payload, null, 2) + "\n", "utf8");
  console.log(
    `[OK] Wrote catalog/merged-catalog.json (${mergedItems.length} entries)`
  );
} else if (!fs.existsSync(MERGED_FILE)) {
  console.error("[FAIL] Missing catalog/merged-catalog.json (run with --merge)");
  process.exit(1);
} else {
  const existing = JSON.parse(fs.readFileSync(MERGED_FILE, "utf8"));
  if (existing.totalCount !== mergedItems.length) {
    console.error(
      `[FAIL] catalog/merged-catalog.json is out of sync (${existing.totalCount} vs ${mergedItems.length}); run with --merge`
    );
    process.exit(1);
  }
}

console.log(
  `[OK] Verified ${mergedItems.length} entries and ${referencedWebps.size} 96x96 WebP files.`
);
console.log("By catalog:", countsByOrigin);
console.log("By category:", countsByCategory);
