# Brutal SEO / AEO / Content Audit — Deployed Site

Date: 2026-11-26 · Method: live browser inspection of `www.newvisiondentalclinic.com`, live GA4 + Search Console, Lighthouse via connected Chrome, Google SERP checks, Google autocomplete research.

**Limitations (stated up front):** Perplexity required sign-in to show sources; ChatGPT citation testing not verified. PageSpeed Insights API returned 429 (quota), so no field Core Web Vitals are included; Lighthouse run here reports SEO / accessibility / best-practices only, not performance. Ranking observations are from one automated SERP session and can vary by location/personalisation.

---

## Verdict

The site is **technically tidy on the surface and messy underneath**. Lighthouse gives SEO 100/100, robots.txt is excellent, AI bots are allowed, and the new FAQ schema works. But the entity/authority layer has contradictions that actively undermine trust: conflicting implant prices across schema and three articles, a mismatched contact email, broken author attribution, two published stub articles, stale AEO files, and zero citation links in the most important new guide. Fix the P0 items before writing anything else.

---

## P0 — Fix now (trust / correctness)

| # | Finding | Evidence | Impact | Fix |
|---|---|---|---|---|
| 1 | **Canonical points to a URL that 301-redirects.** Every page declares `https://newvisiondentalclinic.com/...`; the live, indexed URL is `https://www.newvisiondentalclinic.com/...`. | Live canonical on homepage and all 18 articles; requesting the non-www URL redirects to www. | Splits canonical signals and tells Google the canonical is a redirect. Undermines every ranking page. | Set `siteUrl = https://www.newvisiondentalclinic.com` and update all hardcoded canonicals, `robots.ts` Host/Sitemap, `sitemap.xml` route, OG URLs and `llms*.txt`. |
| 2 | **Two published articles are literally stubs.** `/blog/root-canal-signs-symptoms` = "Root canal treatment is often misunderstood, but it is actually a pain-relieving procedure..." (~13 words). `/blog/prevent-tooth-decay-tips` ~19 words. | Live DOM `.prose` innerText; both are indexed. | Thin YMYL content drags site quality and wastes crawl budget. | Expand to 1,200+ words with FAQ, or noindex/redirect into the real root-canal and prevention guides. |
| 3 | **Implant price contradicts itself in three places.** Schema Offer: **GHS 2,500**. Old implant article: **GHS 7,600–13,000**. New price-list article: **GHS 8,500–18,000**. Schema `priceRange` caps at **GHS 5,000**. | Live JSON-LD `hasOfferCatalog` + live article text. | Google sees conflicting Offer markup; AI engines cannot decide which number to cite. Patients lose trust. | One source of truth: make schema Offer "from" price explicit, set a realistic `priceRange`, and align all articles; treat ranges as *planning* ranges with a dated source. |
| 4 | **Contact email differs between schema and page.** Schema: `info@newvisiondental.com`. Footer: `newvisiondentalclinic@gmail.com`. | Live JSON-LD vs live footer text. | NAP/entity inconsistency harms local SEO and AI entity resolution. | Use one monitored practice email everywhere; update Organization schema, footer and `llms*.txt`. |
| 5 | **Author attribution is broken.** Stub article byline says **Dr. Abena Serwaa**, but its JSON-LD says **Dr. Felix Govina**. The template reads `post.author_name`, a field that does not exist in the DB, so the fallback always wins. Sidebar shows "Author: Dr." (first-name-only truncation). | Live byline vs live BlogPosting schema; code in `app/blog/[slug]/page.tsx`. | E-E-A-T failure on medical content. False attribution is worse than none. | Use `post.author`, add `jobTitle`/credentials and a `Person` node, and render the full byline in the sidebar. |

---

## P1 — High impact

| # | Finding | Evidence | Fix |
|---|---|---|---|
| 6 | **4 pages "Crawled – currently not indexed"**: `what-causes-bad-breath`, `prevent-tooth-decay-tips`, `when-should-child-first-visit-dentist`, `importance-of-braces`. | Search Console → Page indexing (last update 11/23/26). Others: login/register noindex (fine), `/book` redirect (fine). | Expand/consolidate thin pages; request validation after fixing. `importance-of-braces` should be merged into the new braces guide with a 301. |
| 7 | **`llms.txt` is stale.** It has no mention of any of the six new cost guides; "Key Links" points only to the blog index. | Live `llms.txt` (6,205 chars), searched for braces cost / price list. | Add a "Cost guides (2026)" section with the six exact URLs and one-line answer-style summaries. Cheapest AEO win available. |
| 8 | **No `HowTo` schema anywhere**, and **zero inline images in all 18 article bodies** (`images: 0` for every post). | Live DOM audit of all articles; repo-wide schema scan. | Add HowTo to the emergency triage and step-by-step guides; add 2–3 original diagrams/photos per article with descriptive alt text. |
| 9 | **The same 15 generic FAQs are repeated on all 15 service pages.** On the braces page the first FAQ is "How often should I visit the dentist?" | Live FAQPage schema + visible headings on `/services/orthodontics-braces`. | Replace with 5–6 service-specific Q&As per page. Note Google now limits FAQ rich results to authoritative government/health sites, so this is mainly an AEO-extractability play, not a rich-result play. |
| 10 | **Keyword cannibalisation risk.** The new price-list hub contains braces, whitening, veneers, extraction and implant price tables that duplicate the four dedicated cost articles almost verbatim. | Live text of `/blog/dental-clinic-price-list-ghana-2026` vs dedicated guides. | Make the hub a true index: one-line ranges + "read the full guide" links. Keep detailed tables only on the dedicated pages. |
| 11 | **The new articles are not visible for their target queries yet.** Google for "how much do braces cost in Ghana" returns Omabod, Bethel, TikTok, Reddit, Akcess — no New Vision, no AI Overview. For "dental clinic price list in Ghana", the old implant article ranks, not the new price-list page. | Live SERP inspection. | Expected for day-one pages, but do not assume publication = traffic. Build links from service pages, location pages, FAQ and the homepage; submit URL inspection / request indexing. |
| 12 | **PAA questions we do not answer.** "Is 25 too late for braces?", "Are teeth braces painful?", "What is the cheapest price for braces?", "How much are braces for teeth in Ghana?" | Live People Also Ask boxes for target queries. | Add those exact questions to the braces FAQ and answer them in the first sentence. Same exercise for whitening/veneers/extraction. |
| 13 | **YMYL E-E-A-T is thin.** No visible "last reviewed" date, no named clinician reviewer, no author bio/credentials, and the two most important new articles name WHO/NHIS but do not link the sources. | Live article pages; `.prose a` in braces article = 6 links, all internal/booking, zero external citations. | Add "Reviewed by Dr. Felix Govina, BDS, MPH, MSc — November 2026", a compact author block, and real hyperlinks for WHO/NHIS/journal sources. |

---

## P2 — Medium / cleanup

| # | Finding | Evidence | Fix |
|---|---|---|---|
| 14 | **Lighthouse accessibility 0.82 (homepage) / 0.85 (article)**; failures: `button-name`, `heading-order`, `link-name`, `select-name`, `target-size`, `color-contrast` (article). | Lighthouse run on live pages. | Fix control labels, contrast and heading order. Indirect but real: accessibility defects correlate with poor crawl/AI extraction. |
| 15 | **7 images on the homepage have empty/missing alt text.** | Live DOM: 44 images, 7 with no usable alt. | Add descriptive alt to content images; keep empty alt only for genuinely decorative images. |
| 16 | **H1 is JS-rotated** ("One of the Best" / "Ghana's Leading" / "Accra's Premier" / "A Top-Rated"). Crawlers see one variant, users another. | `EditorialHero.tsx` SwipeText + live H1. | Keep a stable server-rendered H1 and animate a separate decorative line. |
| 17 | Raw booking URL is shown as anchor text in article bodies. | `https://newvisiondental.dentalkingsoftware.com/book/appointment` rendered as link text. | Use CTA text ("Book a braces consultation"). |
| 18 | `<html lang="en">` while OG locale is `en_GH`. | Live DOM vs metadata. | Set `en-GH`. |
| 19 | Two conflicting seed scripts, plus live orphan posts not in either script (`root-canal-signs-symptoms`, `prevent-tooth-decay-tips`, `importance-of-braces`). | Supabase list vs `seed-blogs.mjs` / `seed-blog-posts.ps1`. | Pick one canonical seed file, reconcile DB, document it. |
| 20 | **Service-role Supabase key committed in plain text** in both seed scripts. | Repo scan (already flagged in previous report). | Rotate; move to env var. Not an SEO issue, but a serious site risk. |

---

## What is genuinely good

- `robots.txt` explicitly allows GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Applebot, Google-Extended and CCBot. 🟢
- `llms.txt` / `llms-full.txt` exist with NAP, services and Q&As (but stale — see #7). 🟢
- Article FAQPage schema now renders correctly: 6 Q&As verified on the braces guide. 🟢
- Sitemap regenerated after deploy: 18 blog URLs including all six new guides. 🟢
- Lighthouse SEO 100 and Best Practices 100 on homepage and article. 🟢
- GA4 shows 3 AI-assistant sessions in 7 days and 50 organic-search sessions. Small, but the channel exists. 🟢

---

## Ordered action list

1. Fix canonicals to www everywhere (#1).
2. Align the implant price across schema + all articles (#3) and the email (#4).
3. Fix author attribution and add reviewer/credentials (#5, #13).
4. Expand or remove the two stubs and the four non-indexed pages (#2, #6).
5. Update `llms.txt` with the six new guides (#7).
6. Make the price-list page a hub, not a duplicate table dump (#10), and add the missing PAA answers (#12).
7. Add service-specific FAQs and one HowTo schema (#8, #9).
8. Accessibility + alt text cleanup (#14, #15) and `lang` fix (#18).
9. Rotate the service-role key (#20).

Do #1–#5 before spending more on content volume. Right now, more articles would amplify the same contradictions.
