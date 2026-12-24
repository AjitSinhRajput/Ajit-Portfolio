import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App, { projects } from "./node_modules/.portfolio-ssr/ssr.js";

const template = await readFile("dist/index.html", "utf8");
const root = '<div id="root"></div>';
if (!template.includes(root)) throw Error("Missing app container");
// Restore the palette before first paint, permitting only this exact inline script.
const palette = template.match(/<script id="palette">([^<]+)<\/script>/)[1];
const digest = createHash("sha256").update(palette).digest("base64");
const policy =
  "default-src 'self'; base-uri 'none'; object-src 'none'; script-src 'self' 'sha256-" + digest + "'; style-src 'self'; img-src 'self' data:; connect-src 'self' https://formspree.io; form-action https://formspree.io";
const base = "https://ajitsinhrajput.github.io/Ajit-Portfolio/";
const urls = [base];
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
for (const project of [null, ...projects]) {
  const slug = project?.slug ?? "";
  const path = slug ? "work/" + slug + "/" : "";
  const body = renderToString(createElement(App, { slug }));
  let page = template.replace(
    "<head>",
    '<head><meta http-equiv="Content-Security-Policy" content="' +
      policy +
      '">',
  );
  if (project) {
    const url = base + path;
    urls.push(url);
    const title = project.title + (project.independent ? " | WordPress and Elementor" : " at " + project.owner) + " | Ajitsinh Rajput";
    const schema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description: project.description,
      url,
      author: { "@type": "Person", name: "Ajitsinh Rajput", url: base },
      about: { "@type": "Organization", name: project.independent ? project.title : project.owner },
    };
    page = page
      .replace(/<title>.*?<\/title>/, "<title>" + escape(title) + "</title>")
      .replaceAll('"' + base + '"', '"' + url + '"')
      .replace(
        /(property="og:title" content=")[^"]+/,
        (_, prefix) => prefix + escape(title),
      )
      .replace(
        /((?:name="description"|property="og:description")\s+content=")[^"]+/g,
        (_, prefix) => prefix + escape(project.description),
      )
      .replace('content="profile"', 'content="article"')
      .replace(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
        () =>
          '<script type="application/ld+json">' +
          JSON.stringify(schema).replaceAll("<", "\\u003c") +
          "</script>",
      );
  }
  await mkdir("dist/" + path, { recursive: true });
  await writeFile(
    "dist/" + path + "index.html",
    page.replace(
      root,
      () => '<div id="root" data-project="' + slug + '">' + body + "</div>",
    ),
  );
}
await writeFile(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((url) => "  <url><loc>" + url + "</loc></url>").join("\n") +
    "\n</urlset>\n",
);
