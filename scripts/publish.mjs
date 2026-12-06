import { addPageMetadata, renderReviews } from "./page-metadata.mjs";
import { createHash } from "node:crypto";
import { rm, cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
const files = (await readdir(".")).filter(
  (file) =>
    /\.html$/.test(file) ||
    [
      "assets",
      "styles.css",
      "navigation.css",
      "navigation.js",
      "script.js",
      "config.js",
      "robots.txt",
      "sitemap.xml",
    ].includes(file),
);
await mkdir("dist/thank-you", { recursive: true });
await rm("dist/assets", {recursive:true, force:true});
for (const file of files) await cp(file, "dist/" + file, { recursive: true });
const homepage = await readFile("index.html", "utf8");
const common = [
  /<header class="site-header">[\s\S]*?<\/header>/,
  /<footer class="site-footer">[\s\S]*?<\/footer>/,
  /<aside\s+id="cookie-settings"[\s\S]*?<\/aside>/,
];
for (const file of files.filter(
  (name) => name.endsWith(".html") && name !== "index.html",
)) {
  let page = await readFile(file, "utf8");
  for (const pattern of common)
    page = page.replace(pattern, () => homepage.match(pattern)[0]);
  await writeFile("dist/" + file, page);
}
const reviews = JSON.parse(await readFile("research/reviews.json", "utf8"));
for (const file of files.filter(name => name.endsWith(".html"))) {
  const path = "dist/" + file;
  let markup = await readFile(path, "utf8");
  if (file === "index.html") {
    markup = markup.replace(/<article class="slide"[\s\S]*?(?=<div class="slide-controls">)/, () => renderReviews(reviews) + "\n");
  }
  await writeFile(path, addPageMetadata(markup, file));
}
if (process.env.PUBLIC_API_URL)
  await writeFile(
    "dist/config.js",
    "window.OLLENNU_API = " +
      JSON.stringify(process.env.PUBLIC_API_URL) +
      ";\n",
  );
const receipt = await readFile("dist/thank-you.html", "utf8");
await writeFile(
  "dist/thank-you/index.html",
  receipt.replace("<head>", '<head><base href="../">'),
);
await writeFile("dist/.nojekyll", "");

// Version shared styles and scripts so upgrades appear on repeat visits.
const resources = new Map();
for (const name of ["assets/fonts.css", "styles.css", "navigation.css", "navigation.js", "config.js", "script.js"]) {
  const bytes = await readFile("dist/" + name);
  resources.set(name, createHash("sha256").update(bytes).digest("hex").slice(0, 12));
}
for (const page of [...files.filter(name => name.endsWith(".html")), "thank-you/index.html"]) {
  const file = "dist/" + page;
  let markup = await readFile(file, "utf8");
  for (const [name, version] of resources) markup = markup.replaceAll('"'+name+'"','"'+name+'?v='+version+'"');
  await writeFile(file, markup);
}
