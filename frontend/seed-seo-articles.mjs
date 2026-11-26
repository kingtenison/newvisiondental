import { posts as batchA } from "../plans/articles/batch-a.mjs";
import { posts as batchB } from "../plans/articles/batch-b.mjs";
import { posts as batchC } from "../plans/articles/batch-c.mjs";
import { posts as batchD } from "../plans/articles/batch-d.mjs";
import { posts as batchE } from "../plans/articles/batch-e.mjs";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ovcjagthpbeapizvjehv.supabase.co";
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SERVICE_KEY) {
  throw new Error("Set SUPABASE_SERVICE_ROLE_KEY in your environment before seeding. Never commit the service-role key.");
}

// Later batches override earlier ones, so corrected/rewritten articles win.
const posts = [...new Map([...batchA, ...batchB, ...batchC, ...batchD, ...batchE].map((post) => [post.slug, post])).values()];

console.log(`Preparing ${posts.length} SEO articles...`);
for (const post of posts) {
  const words = post.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const faqs = (post.content.match(/class="faq-q"/g) || []).length;
  console.log(`  ${post.slug}: ${words} words, ${faqs} FAQs`);
  if (faqs < 3) throw new Error(`Not enough FAQs for ${post.slug}`);
}

for (const post of posts) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/blogs?on_conflict=slug`, {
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
