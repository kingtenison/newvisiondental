# SEO + AEO Growth Report — New Vision Dental Clinic

Date: 2026-11-26 · Sources: live GA4 (last 7 days), live Google Search Console (last 3 months, 25 Aug–24 Nov 2026), repository audit, web research.

## Executive summary

- 🟢 **Cost content is the engine.** The single implant-cost article drives **246 clicks / 8,880 impressions** in Search Console — more than the homepage (122 clicks). Search demand around "price/cost in Ghana" is the strongest signal we have.
- 🟢 **High impression, low click gaps are the fastest wins.** "dental clinic price list in Ghana" has **1,199 impressions and 0.7% CTR**; "how much does it cost to remove a tooth in ghana" has **189 impressions and 0 clicks**. These queries are already being shown — they just need a better landing page.
- 🟢 **AEO basics are already in place.** `app/robots.ts` explicitly allows GPTBot, PerplexityBot, ClaudeBot, Google-Extended and Applebot; `llms.txt` / `llms-full.txt` exist; FAQPage, MedicalProcedure, LocalBusiness and BlogPosting schema are present.
- 🟡 **The blog template was leaking authority.** View counts were being reset to `0` on every load, featured images were ignored in metadata/schema, and no FAQPage schema was generated for articles. All three are now fixed in `app/blog/[slug]/page.tsx`.
- 🟡 **Image filenames are mostly not optimised** (camera names, spaces, numbered heroes). See the naming audit below.

---

## 1. Analytics baseline (verified)

### GA4 — last 7 days
| Metric | Value | Change |
|---|---|---|
| Active users | 67 | −15.2% |
| Views | 152 | −5.6% |
| Events | 394 | flat |
| Sessions from organic search | 50 | +9.1% |
| Sessions from direct | 26 | +25.7% |
| Sessions from AI Assistant (ChatGPT) | 3 | +50% |
| Ghana share | 49 users (Accra 42, Kumasi 7) | — |

Top pages by views: homepage 51, implant-cost article 24, services 16, about 12, orthodontics 7, whitening 4.

**Implication:** AI assistant referrals are small but real. Keep answer-first content so those referrals keep coming.

### Search Console — last 3 months
| Metric | Value |
|---|---|
| Clicks | 449 |
| Impressions | 16,400 |
| Average CTR | 2.7% |
| Average position | 6.4 |
| Indexed pages | 33 (7 not indexed) |

Top clicks: brand queries (`new vision dental clinic` 64), `permanent teeth replacement price in ghana` 10, `dental clinic near me` 9, `dental clinic price list in ghana` 8, `artificial teeth price in ghana` 7, `dental implant cost in ghana` 5.

Top page: `/blog/how-much-do-dental-implants-cost-ghana` — **246 clicks / 8,880 impressions / position 5.2**.

---

## 2. Keyword gaps worth owning

Derived from the live query table (960 queries) plus Google autocomplete research.

| Target query | Impressions | Clicks | Position | Action |
|---|---:|---:|---:|---|
| dental clinic price list in ghana | 1,199 | 8 | 8.9 | New comprehensive price-list guide |
| how much does it cost to remove a tooth in ghana | 189 | 0 | 9.3 | New extraction-cost guide |
| best dental clinic in accra | 91 | 0 | 11.1 | Buyer's guide / strengthen location pages |
| list of dental procedures and prices in ghana | 70 | 1 | 8.8 | Covered by new price-list guide |
| how much is teeth whitening in ghana | 33 | 0 | 13.1 | New whitening-cost guide |
| how much is veneers teeth in ghana | 25 | 0 | 8.4 | New veneers-cost guide |
| how much is braces in ghana | 22 | 0 | 9.2 | New braces-cost guide |
| how much is tooth extraction in ghana | 39 | 0 | 10.6 | Covered by extraction guide |
| root canal accra ghana | 14 | 0 | 34.2 | Add cost + answer block to service page |
| emergency dentist near me | 10 | 0 | 24.2 | New emergency guide |

**Theme:** nearly every gap is a *cost* or *comparison* query. This mirrors the implant article's success and the web research finding that competitors either refuse to publish numbers or publish stale ones.

---

## 3. SEO + AEO actions

### Already correct (no action)
- AI crawlers allowed in `app/robots.ts` (GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Applebot, Google-Extended, CCBot).
- Canonical URLs on all main templates; `en_GH` locale; `max-snippet:-1`, `max-image-preview:large`.
- `llms.txt` and `llms-full.txt` present with NAP, prices, services and Q&As.
- FAQPage schema on `/faq`, service pages and location pages; MedicalProcedure/Offer schema on services; LocalBusiness graph globally.

### Fixed in this pass
1. **View counting** — was writing `views: 0` on every load; now increments the stored value. Located in `app/blog/[slug]/page.tsx`.
2. **Article imagery** — schema and OpenGraph used a non-existent `image_url` field; now falls back to `featured_image`.
3. **FAQPage schema for articles** — questions/answers marked with `class="faq-q"` / `class="faq-a"` in article HTML are now converted into FAQPage JSON-LD automatically. This is the single highest-leverage AEO change because AI engines extract Q&A pairs directly.
4. **Internal linking** — blog posts now show a "Related guides" block with three other published articles.

### Still to do (prioritised)
| Priority | Action | Why | Owner |
|---|---|---|---|
| P1 | Publish the 6 new cost/comparison articles (see §5) | Captures the exact queries already generating impressions | Content |
| P1 | Add concrete price ranges to `/services/orthodontics-braces` and `/services/root-canal-treatment` | Both have impressions but no numbers; schema Offer also has no price for braces | Web |
| P1 | Fix the 7 "not indexed" pages in Search Console → Pages report | Wasted crawl and likely thin/duplicate pages | Web |
| P2 | Add `HowTo` schema to the emergency and aftercare guides | No HowTo schema exists anywhere; process queries favour it | Web |
| P2 | Add `FAQPage` + answer-first blocks to the 10 existing seed articles | None has an FAQ section; all are 430–640 words and thin vs 2,000-word competitors | Content |
| P1 | Rotate the Supabase **service role key** and move it to an environment variable | `seed-blogs.mjs` and `seed-blog-posts.ps1` commit a service-role key in plain text. Anyone with repo access has full database write access. The new publishing script reads the key from `seed-blogs.mjs` only to avoid duplicating it; it does not add a third copy | Eng |
| P2 | Reconcile conflicting seed scripts (`seed-blogs.mjs` vs `seed-blog-posts.ps1`) | Same 10 slugs with different content; whichever runs last wins | Eng |
| P3 | Link Search Console is already verified in GA4 — complete the in-UI link | Unlocks query-level landing-page reporting inside GA4 | Marketing |
| P3 | Add `dateModified` updates when articles are edited | Recency is an AI citation signal | Eng |

---

## 4. Image naming audit

### Optimised (keep)
- `public/images/blog/*` — all lowercase kebab-case and descriptive (`dental-implants-cost.jpg`, `root-canal-vs-extraction.jpg`).
- `public/images/locations/*` — consistent `branch-clinic.jpg` pattern.
- `public/images/team/` partially: `dr-akosua.jpg`, `dr-fatima.jpg`, `dr-keith.jpg`, `about-team.jpg`.

### Not optimised (recommended renames)
| Current | Problem | Suggested |
|---|---|---|
| `images/clinic/IMG_6673.jpg`, `IMG_7129.jpg`, `IMG_7302.jpg`, `IMG_7574.jpg`, `IMG_7878.jpg`, `IMG_8089.jpg`, `IMG_8125.jpg`, `IMG_8160.jpg` | Camera names, no keywords, 1–4 MB each | Describe subject, e.g. `clinic-reception.jpg`, `clinic-treatment-room.jpg` |
| `images/hero/hero-1.jpg` … `hero-11.jpg`, `hero-m1.jpg` … `hero-m6.jpg` | Numbered, no subject; `hero-11.jpg` is 15 MB | `hero-patient-smile-01.jpg` etc.; compress to <400 KB |
| `images/gallery/dental bacccccc.png` | Space, typo, no keyword | `smile-transformation-gallery.png` |
| `images/gallery/Picture1.png` | Generic, uppercase, numbered | `gallery-patient-result.png` |
| `images/team/CEO.jpg`, `Clinic_Photo.jpg` | Uppercase/underscore | `dr-felix-govina.jpg`, `clinic-interior.jpg` |
| `images/team/dr 2.jpg`, `dr 3.jpg`, `dr4.jpg` | Spaces/number-only; spaces break raw URLs | `dr-<name>.jpg` |
| `images/services/*-v2.jpg` duplicates and `.jpg`/`.png` twins | Duplicate assets, mixed formats | Keep one descriptive file per service |
| `images/insurance/logo.webp` | Generic | `<insurer>-logo.webp` |

**General rules to adopt:** lowercase, hyphens (never spaces), subject + service + location keywords, no camera prefixes, WebP/optimized JPEG under ~300 KB for web, and always pair with descriptive `alt` text (filename alone is a weak ranking signal).

---

## 5. New articles produced

All six are written with answer-first openings, dated GHS price tables, named sources (WHO 2022, NHIS tariff 2022, International Dental Journal 2021), 6 FAQs each marked for FAQPage schema, internal links, and a booking CTA.

| Slug | Target query | Why |
|---|---|---|
| `how-much-do-braces-cost-ghana` | how much do braces cost in Ghana | Proven cost intent; no dedicated article exists |
| `dental-clinic-price-list-ghana-2026` | dental clinic price list in Ghana | 1,199 impressions, 0.7% CTR |
| `how-much-does-teeth-whitening-cost-ghana` | how much does teeth whitening cost in Ghana | Multiple zero-click cost queries |
| `how-much-do-veneers-cost-ghana` | how much do veneers cost in Ghana | 95+ impressions across variants, low competition |
| `tooth-extraction-cost-ghana` | how much does tooth extraction cost in Ghana | 189 impressions, 0 clicks |
| `emergency-dentist-accra-what-to-do` | emergency dentist Accra | Competitors give no prices or advice |

Draft files: `plans/articles/batch-a.mjs`, `batch-b.mjs`, `batch-c.mjs`. Publishing script: `frontend/seed-seo-articles.mjs`.

---

## 6. Monitoring

- Weekly: check the six target queries in Perplexity and ChatGPT with web search; log whether New Vision is cited.
- Weekly: Search Console → Performance → filter "Search type: Web" and watch the new articles' impressions/CTR.
- Monthly: compare AI Assistant sessions in GA4 (currently 3 in 7 days) and organic-search sessions (50 in 7 days).
- After 6 weeks: expect the price-list and extraction pages to move from position ~9 to ~4–6 if the internal links and schema are picked up. If not, check indexation first.
