/**
 * Finds unfilled <Todo> placeholders in the legal pages (Privacy Policy and
 * Caret Terms).
 *
 * Runs before every build (see "prebuild"). By default it only warns, so
 * unrelated deploys are never blocked while the policy is still being filled
 * in. Once it is complete, set STRICT_PLACEHOLDERS=1 in the build environment
 * (Netlify: Site configuration > Environment variables) and any placeholder
 * that slips back in will fail the build instead of reaching the public site.
 */
import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import process from "node:process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const FILES = ["Privacy.jsx", "Terms.jsx"];

// Matches the real usages, `<Todo>...</Todo>`, but not the component's own
// `function Todo(` definition or its doc comment (in LegalBits.jsx).
const matches = [];
for (const name of FILES) {
  const source = await readFile(join(__dirname, "..", "src", "pages", name), "utf8");
  for (const m of source.matchAll(/<Todo>([\s\S]*?)<\/Todo>/g)) {
    matches.push({ file: name, text: m[1].replace(/\s+/g, " ").trim() });
  }
}

if (matches.length === 0) {
  console.log("Legal page placeholders: none left.");
  process.exit(0);
}

const strict = process.env.STRICT_PLACEHOLDERS === "1";
const label = strict ? "ERROR" : "WARNING";
console.warn(
  `[${label}] ${matches.length} unfilled placeholder(s) in the legal pages:`,
);
for (const { file, text } of matches) console.warn(`  - ${file}: ${text}`);

if (strict) {
  console.error("STRICT_PLACEHOLDERS=1 is set, so the build is stopped.");
  process.exit(1);
}
