import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "./node_modules/.portfolio-ssr/App.js";

const template = await readFile("dist/index.html", "utf8");
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) throw new Error("Missing root element");
const html = renderToString(createElement(App));
const policy =
  "default-src 'self'; base-uri 'none'; object-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self' https://formspree.io; form-action https://formspree.io";
const document = template.replace(
  "<head>",
  '<head><meta http-equiv="Content-Security-Policy" content="' + policy + '">',
);
await writeFile(
  "dist/index.html",
  document.replace(placeholder, () => '<div id="root">' + html + "</div>"),
);
