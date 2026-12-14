#!/usr/bin/env node
// Zero-dependency: merges sections/*.md (sorted) into README.md
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const dir = path.join(root, "sections");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
const out = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8").trim()).join("\n\n") + "\n";
fs.writeFileSync(path.join(root, "README.md"), out);
console.log(`README.md built from ${files.length} sections.`);
