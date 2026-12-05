const fs = require("fs");
const path = require("path");
const out = path.join(__dirname, "..", "www", "lib");
fs.mkdirSync(out, { recursive: true });
const nm = path.join(__dirname, "..", "node_modules");

function copy(src, name) {
  if (!fs.existsSync(src)) throw new Error("Fichier introuvable : " + src);
  fs.copyFileSync(src, path.join(out, name));
  console.log("OK  " + name + " <- " + path.relative(nm, src));
}

copy(path.join(nm, "jspdf/dist/jspdf.umd.min.js"), "jspdf.umd.min.js");
copy(path.join(nm, "jspdf-autotable/dist/jspdf.plugin.autotable.min.js"), "jspdf.plugin.autotable.min.js");

// docx : on cherche le bundle navigateur (UMD)
const dpkg = JSON.parse(fs.readFileSync(path.join(nm, "docx/package.json"), "utf8"));
const cands = [];
if (typeof dpkg.unpkg === "string") cands.push(dpkg.unpkg);
if (typeof dpkg.browser === "string") cands.push(dpkg.browser);
cands.push("build/index.umd.js", "build/index.js", "dist/index.umd.cjs", "build/index.umd.cjs");
const found = cands.map(c => path.join(nm, "docx", c)).find(p => fs.existsSync(p));
if (!found) throw new Error("Bundle docx introuvable");
copy(found, "docx.js");
