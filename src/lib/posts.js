import fm from "front-matter";

// Load every markdown post at build time (no API, no database).
const postModules = import.meta.glob("../content/posts/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

function toPost(path, raw) {
  const slug = path.split("/").pop().replace(/\.md$/, "");
  const { attributes, body } = fm(raw);
  return {
    slug,
    title: attributes.title || slug,
    date: attributes.date || null,
    tags: Array.isArray(attributes.tags) ? attributes.tags : [],
    excerpt: attributes.excerpt || "",
    content: body,
  };
}

const allPosts = Object.entries(postModules)
  .map(([path, raw]) => toPost(path, raw))
  .sort((a, b) => new Date(b.date) - new Date(a.date));

export function getAllPosts() {
  return allPosts;
}

export function getPostBySlug(slug) {
  return allPosts.find((post) => post.slug === slug) || null;
}

export function formatDate(date) {
  if (!date) return "";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return String(date);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
