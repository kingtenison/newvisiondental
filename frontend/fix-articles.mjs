import { posts as rewritten } from "../plans/articles/batch-d.mjs";
import { posts as hub } from "../plans/articles/batch-e.mjs";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ovcjagthpbeapizvjehv.supabase.co";
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SERVICE_KEY) throw new Error("Set SUPABASE_SERVICE_ROLE_KEY in your environment.");

const headers = {
  apikey: SERVICE_KEY,
  Authorization: `Bearer ${SERVICE_KEY}`,
  "Content-Type": "application/json",
};

const imageMap = {
  "root-canal-signs-symptoms": ["/images/blog/root-canal-signs.jpg", "/images/services/root-canal-treatment.jpg", "Root canal treatment at New Vision Dental Clinic in Accra"],
  "prevent-tooth-decay-tips": ["/images/services/fluoride-therapy.jpg", "/images/services/fissure-sealing.jpg", "Preventive dental care for children in Accra"],
  "what-causes-bad-breath": ["/images/blog/bad-breath-causes.jpg", "/images/services/teeth-cleaning-scaling-polishing.jpg", "Professional teeth cleaning in Accra"],
  "when-should-child-first-visit-dentist": ["/images/blog/child-first-dentist.jpg", "/images/services/childrens-dentistry.jpg", "Children's dentistry at New Vision Dental Clinic"],
  "how-much-do-braces-cost-ghana": ["/images/services/braces.jpg", "/images/blog/dental-implants-comparison.jpg", "Braces and orthodontic treatment in Accra"],
  "dental-clinic-price-list-ghana-2026": ["/images/blog/dental-implants-cost.jpg", "/images/services/consultation.jpg", "Dental consultation in Accra, Ghana"],
  "how-much-does-teeth-whitening-cost-ghana": ["/images/blog/teeth-whitening-safety.jpg", "/images/services/professional-whitening.jpg", "Professional teeth whitening in Accra"],
  "how-much-do-veneers-cost-ghana": ["/images/services/dental-veneers.jpg", "/images/services/composite-restoration-v2.jpg", "Dental veneers at New Vision Dental Clinic"],
  "tooth-extraction-cost-ghana": ["/images/services/tooth-extraction.jpg", "/images/services/dental-x-ray.jpg", "Tooth extraction and dental X-ray in Accra"],
  "emergency-dentist-accra-what-to-do": ["/images/services/emergency-dentistry.jpg", "/images/services/consultation.jpg", "Emergency dental care in Accra"],
  "how-much-do-dental-implants-cost-ghana": ["/images/blog/dental-implants-cost.jpg", "/images/blog/dental-implants-comparison.jpg", "Dental implant cost breakdown in Ghana"],
  "is-teeth-whitening-safe": ["/images/blog/teeth-whitening-safety.jpg", "/images/services/professional-whitening.jpg", "Professional teeth whitening safety in Accra"],
  "signs-you-need-a-root-canal": ["/images/blog/root-canal-signs.jpg", "/images/services/root-canal-treatment.jpg", "Root canal treatment signs in Accra"],
  "how-often-should-you-visit-dentist": ["/images/blog/dental-visit-frequency.jpg", "/images/services/consultation.jpg", "Regular dental check-ups in Accra"],
  "dental-implants-vs-dentures-vs-bridges": ["/images/blog/dental-implants-comparison.jpg", "/images/services/dental-implants.jpg", "Tooth replacement options compared"],
  "root-canal-vs-tooth-extraction": ["/images/blog/root-canal-vs-extraction.jpg", "/images/services/tooth-extraction.jpg", "Root canal versus tooth extraction"],
  "how-to-fix-chipped-broken-tooth": ["/images/blog/broken-tooth-repair.jpg", "/images/services/composite-restoration-v2.jpg", "Repairing a chipped or broken tooth"],
  "how-to-treat-sensitive-teeth": ["/images/blog/sensitive-teeth.jpg", "/images/services/consultation.jpg", "Treatment for sensitive teeth"],
};

function fixContent(slug, content) {
  let out = content || "";

  if (slug === "how-much-do-dental-implants-cost-ghana") {
    out = out
      .replaceAll("GHS 3,000 — GHS 5,000", "GHS 3,500 — GHS 8,000")
      .replaceAll("GHS 800 — GHS 1,500", "GHS 1,000 — GHS 2,500")
      .replaceAll("GHS 2,000 — GHS 3,500", "GHS 2,500 — GHS 5,500")
      .replaceAll("Surgical placement fee: GHS 1,500 — GHS 2,500", "Imaging and planning: GHS 300 — GHS 1,200")
      .replaceAll("GHS 7,600 — GHS 13,000", "GHS 8,500 — GHS 18,000")
      .replaceAll("GHS 7,600 - GHS 13,000", "GHS 8,500 - GHS 18,000");
  }

  out = out.replace(
    /<a href="(https:\/\/newvisiondental\.dentalkingsoftware\.com\/book\/appointment)">\s*https?:\/\/[^<]+\s*<\/a>/g,
    '<a href="$1">Book a consultation</a>'
  );

  const images = imageMap[slug];
  if (images) {
    const imageCount = (out.match(/class="inline-article-image"/g) || []).length;
    if (imageCount === 0) {
      const firstH2 = out.match(/<h2[^>]*>[\s\S]*?<\/h2>/);
      if (firstH2) {
        const insertAt = firstH2.index + firstH2[0].length;
        const figure = `<figure class="inline-article-image"><img src="${images[0]}" alt="${images[2]}" width="1200" height="800" loading="lazy" /><figcaption>${images[2]}.</figcaption></figure>`;
        out = out.slice(0, insertAt) + figure + out.slice(insertAt);
      }
    }
    if (imageCount < 2) {
    const faqMatch = out.match(/<h2[^>]*>\s*Frequently asked questions\s*<\/h2>/i);
    const faqStart = out.indexOf('<h3 class="faq-q">');
    const lastH2 = out.lastIndexOf('<h2');
    const insertAt = faqMatch ? faqMatch.index : faqStart > 0 ? faqStart : lastH2 > 0 ? lastH2 : -1;
    if (insertAt > 0) {
      const figure2 = `<figure class="inline-article-image"><img src="${images[1]}" alt="${images[2]}" width="1200" height="800" loading="lazy" /></figure>`;
      out = out.slice(0, insertAt) + figure2 + out.slice(insertAt);
    }
    }
  }

  return out;
}

async function upsert(post) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/blogs?on_conflict=slug`, {
    method: "POST",
    headers: { ...headers, Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify(post),
  });
  if (!res.ok) console.error(`FAILED upsert ${post.slug}: ${await res.text()}`);
  else console.log(`Upserted: ${post.slug}`);
}

async function patch(id, content) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/blogs?id=eq.${id}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify({ content, updated_at: new Date().toISOString() }),
  });
  if (!res.ok) console.error(`FAILED patch ${id}: ${await res.text()}`);
}

for (const post of [...rewritten, ...hub]) await upsert(post);

const res = await fetch(`${SUPABASE_URL}/rest/v1/blogs?select=id,slug,content&status=eq.published`, { headers });
const posts = await res.json();
let patched = 0;
for (const post of posts) {
  const fixed = fixContent(post.slug, post.content);
  if (fixed !== post.content) {
    await patch(post.id, fixed);
    patched++;
    console.log(`Fixed content: ${post.slug}`);
  }
}
console.log(`Done. Patched ${patched} article(s).`);
