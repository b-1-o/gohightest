const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const curriculum = fs.readFileSync("course-data.js", "utf8");
const labs = fs.readFileSync("labs.js", "utf8");

const scriptStart = html.indexOf("<script>");
const scriptEnd = html.indexOf("</script>", scriptStart);
if (scriptStart < 0 || scriptEnd < 0) throw new Error("No inline script block found in index.html");
if (!html.includes('src="course-data.js"')) throw new Error("The course curriculum script is not loaded.");
if (!html.includes('src="labs.js"')) throw new Error("The connected labs module is not loaded.");
if (!html.includes('href="academy.css"')) throw new Error("The Academy stylesheet is not loaded.");

const inlineScript = html.slice(scriptStart + "<script>".length, scriptEnd);
new vm.Script(inlineScript, { filename: "index.inline.js" });
new vm.Script(curriculum, { filename: "course-data.js" });
new vm.Script(labs, { filename: "labs.js" });

console.log("Inline application JavaScript, curriculum data and hands-on labs syntax are valid.");
