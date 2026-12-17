const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const curriculum = fs.readFileSync("course-data.js", "utf8");

const match = html.match(/<script>([\\s\\S]*?)<\\/script>/i);
if (!match) throw new Error("No inline script block found in index.html");
if (!html.includes('src="course-data.js"')) throw new Error("The course curriculum script is not loaded.");
if (!html.includes('href="academy.css"')) throw new Error("The academy stylesheet is not loaded.");

new vm.Script(match[1], { filename: "index.inline.js" });
new vm.Script(curriculum, { filename: "course-data.js" });

console.log("Inline application JavaScript and curriculum data syntax are valid.");
