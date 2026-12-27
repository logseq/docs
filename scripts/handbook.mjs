import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { load } from "cheerio";
import guide from "../src/guide.json" with { type: "json" };

const { site, base, groups, popular } = guide;
const prefix = base + "/";
const page = key => load(readFileSync("dist/" + key + "index.html"));
const home = page("");
const sidebar = new Map(home("#desktop-sidebar a[href]").toArray().map(a =>
  [home(a).attr("href"), home(a).text().trim()]));
const navigation = [...sidebar.keys()];
const keys = new Set();
const references = new Set(popular);

function topic(key) {
  assert.match(key, /^[a-z][a-z-]*\/[a-z][a-z-]*$/);
  const $ = page(key + "/");
  const article = $("article.docs-content");
  const title = $("h1").text();
  const description = $('meta[name="description"]').attr("content");
  assert(title && description && article.length === 1, key);
  keys.add(key);
  const aliases = [...new Set([sidebar.get(prefix + key + "/"), ...(guide.aliases[key] ?? [])])];
  assert(aliases.every(tag => typeof tag === "string" && tag.trim()), key);
  if (key.startsWith("examples/")) {
    const launch = article.find(".practice");
    assert.equal(launch.length, 1, key);
    assert.equal(launch.find("a").attr("href"), "logseq://handbook/" + key);
    // The native reader offers the import directly, without a link back to itself.
    launch.remove();
  }
  const anchors = article.find("h2, h3").toArray().map(h => $(h).attr("id"));
  assert(anchors.every(Boolean) && new Set(anchors).size === anchors.length, key);
  article.find("video, img").each((_, media) => {
    const element = $(media);
    const src = element.attr("src");
    assert(src.startsWith(prefix) && existsSync("dist/" + src.slice(prefix.length)), src);
    if (media.name === "video") {
      assert(element.attr("aria-label") && element.attr("controls") !== undefined);
      assert(article.find('a[href="' + src + '"]').length, "Provide a direct video link");
      element.parent().remove();
    } else {
      assert(element.attr("alt")?.trim(), key);
      element.attr("src", site + src);
    }
  });
  article.find("a").each((_, a) => {
    const href = $(a).attr("href");
    if (href.startsWith(prefix + "media/")) $(a).attr("href", site + href);
    else if (href.startsWith(prefix)) {
      const target = href.slice(prefix.length).replace(/\/$/, "");
      references.add(target);
      $(a).attr("href", "@" + target);
    } else assert(href.startsWith("https://"), href);
  });
  article.find("*").each((_, n) => {
    assert(["p","ol","ul","li","h2","h3","strong","em","code","a","img","br"].includes(n.name), key + " " + n.name);
  });
  return { key, title, aliases, description, content: article.html().trim() };
}

const children = groups.map(({ directory, label, ...metadata }) => {
  const folder = "src/content/docs/" + directory;
  const paths = readdirSync(folder).map(name => directory + "/" + name.replace(/\.mdx$/, ""));
  const order = key => navigation.indexOf(prefix + key + "/");
  assert(paths.length && paths.every(key => order(key) >= 0), directory);
  return { key: directory, title: label, ...metadata,
    children: paths.sort((a,b) => order(a) - order(b)).map(topic) };
});
for (const key of Object.keys(guide.aliases)) assert(keys.has(key), "Unknown alias target " + key);
for (const key of references) assert(keys.has(key), "Unknown topic " + key);

function edn(value) {
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) return "[" + value.map(edn).join("\n") + "]";
  return "{" + Object.entries(value).map(([k,v]) => ":" + k + " " + edn(v)).join(" ") + "}";
}

writeFileSync("dist/handbooks.edn", edn({ title: "logseq Handbook", "popular-topics": popular, children }) + "\n");
console.log("Built " + keys.size + " Handbook topics");

const linked = new Set(home("article a[href]").toArray().map(a => home(a).attr("href")));
for (const key of keys) assert(linked.has(prefix + key + "/"), "Missing home link for " + key);
for (const key of ["", ...Array.from(keys, key => key + "/")]) {
  const $ = page(key);
  assert.equal($('link[rel="canonical"]').attr("href"), site + prefix + key);
  for (const el of $("[href], [src], [poster]")) {
    for (const attr of ["href", "src", "poster"]) {
      const ref = $(el).attr(attr);
      if (!ref?.startsWith("/")) continue;
      assert(ref.startsWith(prefix), "Path outside the guide on " + key + " " + ref);
      const path = new URL(ref, site).pathname.slice(prefix.length);
      assert(existsSync("dist/" + path + (ref.endsWith("/") ? "index.html" : "")), ref);
    }
  }
}
