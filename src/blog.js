import { parse as parseYaml } from "yaml";

// Full-width separator line shared by every tab.
export const rule =
  "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";

// Blog posts are Markdown files in /posts (repo root), written by hand or by
// the Sveltia CMS admin at /admin. Each file starts with YAML front matter:
//
//   ---
//   title: My post
//   date: 2026-12-19
//   description: One-line summary shown in the post list
//   tags: [ai, rag]
//   draft: false
//   ---
//   Markdown body...
//
// The file name (minus .md) is the post's URL slug: /blog/<slug>.
const files = import.meta.glob("/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const FRONT_MATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

const parsePost = (path, raw) => {
  const slug = path.split("/").pop().replace(/\.md$/, "");
  const match = raw.match(FRONT_MATTER_RE);
  let data = {};
  let body = raw;
  if (match) {
    try {
      data = parseYaml(match[1]) || {};
    } catch (err) {
      console.warn(`Bad front matter in ${path}:`, err);
    }
    body = match[2];
  }
  return {
    slug,
    title: data.title ? String(data.title) : slug,
    // Keep just YYYY-MM-DD whether the CMS wrote a date or a full datetime.
    date: data.date ? String(data.date).slice(0, 10) : "",
    description: data.description ? String(data.description) : "",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: Boolean(data.draft),
    body,
  };
};

// Newest first. Drafts show up in `npm run dev` but never in the built site.
export const posts = Object.entries(files)
  .map(([path, raw]) => parsePost(path, raw))
  .filter((post) => !post.draft || import.meta.env.DEV)
  .sort((a, b) => b.date.localeCompare(a.date));

export const findPost = (slug) => posts.find((post) => post.slug === slug);
