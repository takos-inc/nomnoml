#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "dist-static");
fs.rmSync(out, { recursive: true, force: true });

function copy(srcRel, dstRel = srcRel) {
  const src = path.join(root, srcRel);
  const dst = path.join(out, dstRel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

copy("index.html");
copy("nomnoml.css");
copy("favicon.png");
copy("icon.svg");
copy("dist/webapp.js");
copy("img/interaction-tutorial.svg");
copy("codemirror/codemirror.css");
copy("codemirror/solarized.nomnoml.css");
copy("codemirror/codemirror-compressed.js");
copy("codemirror/nomnoml.codemirror-mode.js");
copy("node_modules/react/umd/react.production.min.js", "vendor/react.production.min.js");
copy("node_modules/react-dom/umd/react-dom.production.min.js", "vendor/react-dom.production.min.js");
copy("node_modules/jszip/dist/jszip.min.js", "vendor/jszip.min.js");

console.log("Built static nomnoml bundle into dist-static/");
