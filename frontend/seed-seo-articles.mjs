import fs from "fs";
import { posts as batchA } from "../plans/articles/batch-a.mjs";
import { posts as batchB } from "../plans/articles/batch-b.mjs";
import { posts as batchC } from "../plans/articles/batch-c.mjs";

// Reuse the credentials already present in seed-blogs.mjs rather than duplicating them here.
const source = fs.readFileSync(new URL("./seed-blogs.mjs", import.meta.url), "utf8");
const SUPABASE_URL = source.match(/const SUPABASE_URL = "([^"]+)"/)[1];
const SERVICE_KEY = source.match(/const SERVICE_KEY = "([^"]+)"/)[1];

const posts = [...batchA, ...batchB, ...batchC];

console.log(`Preparing ${posts.length} SEO articles...`);
for (const post of posts) {
  const words = post.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const faqs = (post.content.match(/class="faq-q"/g) || []).length;
  console.log(`  ${post.slug}: ${words} words, ${faqs} FAQs`);
  if (faqs < 3) throw new Error(`Not enough FAQs for ${post.slug}`);
}

for (const post of posts) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/blogs`, {
    method: "POST",
    headers: {
      apikey: SERVICE_KEY,
      Authorization: `Bearer ${SERVICE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify(post),
  });
  if (res.ok) {
    console.log(`Published: ${post.slug}`);
  } else {
    console.error(`FAILED ${post.slug}: ${await res.text()}`);
  }
}

console.log("Done.");
