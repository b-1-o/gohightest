const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const match = html.match(/<script>([\\s\\S]*?)<\\/script>/i);

if (!match) {
  throw new Error("No inline script block found in index.html");
}

new vm.Script(match[1], { filename: "index.inline.js" });
console.log("Inline JavaScript syntax is valid.");
