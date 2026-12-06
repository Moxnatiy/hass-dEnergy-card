#!/usr/bin/env node
// Bundle src/ into one file, dist/deye-station-card.js, with no tools to
// install: the card is written as plain ES modules that follow two rules,
//   import { a, b } from "./relative.js";   one line, named imports only
//   export function / async function / class / const / let   named exports
// and each module becomes a function scope that returns its exports. One file
// is what Home Assistant loads as a dashboard resource and what HACS installs;
// it also avoids stale modules in the browser cache after an update.
//
//   node tools/build.mjs          build
//   node tools/build.mjs --check  build to memory and fail if dist/ differs

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ENTRY = join(ROOT, "src", "deye-station-card.js");
const OUT = join(ROOT, "dist", "deye-station-card.js");

const IMPORT = /^import\s*\{([^}]*)\}\s*from\s*"(\.{1,2}\/[^"]+)";?\s*$/;
const EXPORT = /^export\s+(?:async\s+)?(function\*?|class|const|let)\s+([A-Za-z_$][\w$]*)/;

function load(file, seen, order) {
  if (seen.has(file)) return;
  seen.add(file);
  const source = readFileSync(file, "utf8");
  const deps = [];
  const body = [];
  const exports = [];
  for (const line of source.split("\n")) {
    if (/^import\s/.test(line)) {
      const m = IMPORT.exec(line);
      if (!m) throw new Error(`${relative(ROOT, file)}: unsupported import: ${line}`);
      const dep = resolve(dirname(file), m[2]);
      deps.push(dep);
      const names = m[1].split(",").map((s) => s.trim()).filter(Boolean);
      for (const n of names) if (/\sas\s/.test(n)) throw new Error(`${relative(ROOT, file)}: "as" imports are not supported`);
      body.push(`const { ${names.join(", ")} } = __m[${JSON.stringify(key(dep))}];`);
      continue;
    }
    if (/^export\s/.test(line)) {
      const m = EXPORT.exec(line);
      if (!m) throw new Error(`${relative(ROOT, file)}: unsupported export: ${line}`);
      exports.push(m[2]);
      body.push(line.replace(/^export\s+/, ""));
      continue;
    }
    body.push(line);
  }
  for (const dep of deps) load(dep, seen, order);
  order.push({ file, body: body.join("\n"), exports });
}

const key = (file) => relative(ROOT, file);

export function build() {
  const order = [];
  load(ENTRY, new Set(), order);
  const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
  const parts = order.map(
    ({ file, body, exports }) =>
      `// ---- ${key(file)}\n__m[${JSON.stringify(key(file))}] = (() => {\n${body.trimEnd()}\nreturn { ${exports.join(", ")} };\n})();\n`
  );
  return (
    `/*! deye-station-card ${pkg.version} | built from src/ by tools/build.mjs, do not edit */\n` +
    `(() => {\n"use strict";\nconst __m = {};\n${parts.join("\n")}})();\n`
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = build();
  if (process.argv.includes("--check")) {
    let current = "";
    try {
      current = readFileSync(OUT, "utf8");
    } catch {
      /* not built yet */
    }
    if (current !== out) {
      console.error("dist/deye-station-card.js is out of date: run node tools/build.mjs");
      process.exit(1);
    }
    console.log("dist/ is up to date");
  } else {
    mkdirSync(dirname(OUT), { recursive: true });
    writeFileSync(OUT, out);
    console.log(`${relative(ROOT, OUT)}: ${(out.length / 1024).toFixed(1)} KiB`);
  }
}
