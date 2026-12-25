#!/bin/zsh
# Build the hero sim into teardown-out/dist/hero-build.html. The plates are inlined as data URLs (plates/plates.js),
# because a file:// page cannot load sibling images into WebGL. Run from design/hero-build.
set -e
K=~/.claude/skills/teardown
node -e '
const fs = require("fs");
const edge = "plates/plate-edge.jpg";
const out = "export const PLATE_COLOR = " + JSON.stringify("data:image/jpeg;base64," + fs.readFileSync("plates/plate-color.jpg").toString("base64")) +
  ";\nexport const PLATE_EDGE = " + JSON.stringify("data:image/jpeg;base64," + fs.readFileSync(edge).toString("base64")) + ";\n";
fs.writeFileSync("plates/plates.js", out);
'
node $K/sims/build.mjs ./
