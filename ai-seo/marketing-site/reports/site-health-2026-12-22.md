# AfriShield weekly site-health report — 2026-12-22

**Run:** local desktop routine, Tuesday 2026-12-22, started 08:33 local. All ten checks ran.
**Overall status: AMBER**

The site is healthy: every route returns 200, the feed is clean, the build compiles, and Google has 90 of the 94 sitemap pages indexed or showing in search. AMBER comes from the publishing routines:

1. **The blog queue has 3 rows left.** At one post a day they cover 22, 23 and 24 December. Thursday's top-up is the only refill before 25 December, and recent top-ups added 3–4 rows.
2. **The daily blog post missed 5 days since the last report:** 8, 9, 10, 11 and 19 December. The causes are usage limits and lost internet, not the site.
3. **There was no health report on 15 December.** All four attempts failed with `ENOTFOUND` (no DNS or internet), so this report covers two weeks.
4. **Page load totals are still about double the October baseline**, for the second report running.

## Checks

| # | Check | Result | What was measured |
|---|-------|--------|-------------------|
| 1 | Live routes | **PASS** | All 18 paths returned 200. `http://` and `https://www.` 308 to `https://afrishieldai.com/`. `http://www.` 308s to `https://www.` first, then to the canonical host. |
| 2 | Publishing throughput | **AMBER** | Newest `published` date on `origin/master` (`29c58e1`) is **2026-12-21**, 1 day ago, which passes on freshness. **69 posts**, up from 56. `afrishield-blog-post` is **enabled** (daily, 11:02), `lastRunAt` 2026-12-21 10:02 UTC. AMBER is for failed runs and missed slots; see "Blog runs" below. |
| 2b | Distribution (LinkedIn) | **PASS** | The newest entry (`afficher-prix-chambres-hotel-douala-kribi`) has a `linkedin` field. Its run and the 12-21 daily run both report the LinkedIn post as published. LinkedIn itself was not opened. |
| 3 | Queue depth | **AMBER** | **3 `queued` rows** on `origin/master`, below the 7-row line. All three: **#93** `hotel marketing in accra: getting found on google and ai`, **#94** `coworking space marketing in kampala: ai and google visibility`, **#95** `gorilla trekking tour operators in kampala: getting recommended by ai`. `afrishield-queue-topup` is **enabled** and next runs Thu 12-24 08:12. Its last run (12-17, after one `ENOTFOUND` failure that day) **succeeded**, taking the queue from 2 to 6. The run before (12-12) added 3. The 12-17 run said its next paid keyword pass is allowed from 12-26, and that DataForSEO's balance is below zero, so Thursday's run can only use free checks. |
| 4 | Feed integrity | **PASS** | `/rss.xml` parses, has **69 items** matching the 69 slugs, newest first, every guid unique and equal to its link. **Guid drift: none.** All 56 guids from 12-08 are unchanged, plus 13 new. Autodiscovery `<link>` is in the `<head>` of `/` and `/blog`. |
| 5 | Contact and conversion | **PASS** | GET `/api/contact` returns **405**. `/review` returns 200 with its form. No test lead was submitted. |
| 6 | Entity signals | **PASS** | Homepage JSON-LD has `sameAs` on `Organization` (7) and `ProfessionalService` (7). `/review` shows the Google review button. **GBP:** a plain web search returned TechBehemoths, The Manifest and GoodFirms, but no Google Business Profile result. |
| 7 | Build integrity | **PASS** | No other build was running. `npx next build` compiled and exited 0. All **69** blog slugs were emitted. Only warning: Next ignored a `package-lock.json` outside the repo (harmless). |
| 8 | Performance | **AMBER** | Four samples each. **`/`:** TTFB 0.55–0.77s, total 0.94–1.31s. **`/blog`:** TTFB 0.49–0.63s, total 0.86–1.34s. **`/pricing`:** TTFB 0.51–0.74s, total 0.71–1.02s. Baseline: about 0.4s TTFB, under 0.55s total. **Control:** google.com TTFB 0.54–0.77s, total 0.71–0.96s. TTFB matches the control, so the server does not look slow. `/` and `/blog` are 238 KB and 228 KB of HTML against 89 KB for `/pricing`, so page weight on this connection probably explains the rest. That is not proven. |
| 9 | GEO and technical audit | **PASS** | `geo_audit.py`: **1513 pass, 15 warn, 2 fail across 94 pages** (12-08: 1241 / 12 / 6 across 81). Both fails are standing: missing geo coordinates on `/` and `/pricing` (`/pricing` also lacks telephone or address). The four `HTTP no response` fails from 12-08 are gone. No fails on `robots.txt`, `sitemap.xml`, JSON-LD or raw HTML, and every sitemap page has JSON-LD. Warnings are listed below. The audit ran as five parallel parts covering all 94 URLs, with the same engine and money paths, and the totals were added up. |
| 9b | NAP consistency | **PASS** | `business.json`, the site and the Organization JSON-LD all carry `+237 688 099 752`. The US line `+1 (559) 543-5844` still appears on the homepage as well. |
| 10 | Indexation coverage | **PASS (rising)** | One `site:` search at `limit: 60` returned **59 of 94** sitemap URLs plus `/rss.xml`, up from 52 of 81. That is the 60-result cap, so the count can no longer measure coverage. I therefore checked the 35 absent URLs in Search Console: **31 are "Submitted and indexed"** and 4 are "URL is unknown to Google". **RED check:** all 94 sitemap URLs return 200, none is `noindex`, all canonicalise to themselves. |

### Blog runs since 2026-12-08

| Day | Result |
|---|---|
| 12-08 | **Missed.** Failed: 5-hour usage limit |
| 12-09 | **Missed.** Failed: `ENOTFOUND` |
| 12-10, 12-11 | **Missed.** No run is listed for either day |
| 12-12 | Published. A duplicate run started a minute later and stopped itself |
| 12-13 | Published after 2 `ENOTFOUND` failures. A second run that day also published the Lagos hotel post and two French Q&A posts overnight |
| 12-14, 12-15 | Published |
| 12-16, 12-17 | Published after 3 `ENOTFOUND` failures each day |
| 12-18 | Published |
| 12-19 | **Missed.** Failed: weekly usage limit |
| 12-20 | Published late, on 12-21 at 08:32 |
| 12-21 | Published, plus one Q&A post |

That is 11 failed runs: 9 from lost connection and 2 from usage limits. The connection retries worked on 12-13, 12-16 and 12-17.

### Pages absent from the `site:` sample

**Unknown to Google (4):**
- `/blog/visibilite-google-opticien-yaounde`: published 12-01, so three weeks without being discovered. This one needs attention.
- `/blog/afficher-prix-chambres-hotel-douala-kribi`, `/blog/ai-visibility-for-eye-clinics-in-kampala`, `/blog/coworking-space-marketing-in-arusha`: all published 12-21, so this is expected.

**Seen in the 12-08 sample but not this one (11), all confirmed indexed in Search Console:** `/for-lodges-hotels`, `/geo-services`, `/ai-seo/abuja`, `/ai-seo/accra`, `/ai-seo/douala`, and the posts `ai-search-visibility-study`, `ai-search-visibility-study-october-2026`, `how-long-does-seo-take-in-nigeria`, `how-much-does-seo-cost-in-nigeria`, `how-to-appear-on-google-maps-in-lagos`, `how-to-get-a-safari-company-recommended-by-ai`. None has been deindexed.

**Other absent pages, also confirmed indexed (20):** `/ai-seo/lagos`, `/ai-seo/yaounde`, and the posts `ai-visibility-for-dental-clinics-in-arusha`, `coworking-space-marketing-in-zanzibar`, `visibilite-google-ia-hotel-yaounde`, `ai-visibility-for-eye-clinics-in-arusha`, `visibilite-google-cabinet-dentaire-yaounde`, `attirer-clients-restaurant-douala-yaounde-fetes`, `plus-de-clientes-salon-coiffure-institut-douala-yaounde`, `hotel-marketing-in-lagos`, `ai-visibility-for-eye-clinics-in-nairobi`, `coworking-space-marketing-in-lagos`, `visibilite-google-cabinet-dentaire-douala`, `espace-coworking-douala-google-chatgpt`, `indice-visibilite-ia-opticiens-cameroun-2026`, `coworking-space-marketing-in-nairobi`, `hotel-marketing-in-arusha`, `best-seo-agency-in-nigeria`, `seo-vs-google-ads`, `how-long-does-seo-take`.

### GEO audit warnings (15)

- `/`: 1 of 17 images without alt text; definition block 29 words (target 40–70)
- `/case-studies`: meta description 188 chars; definition block 32 words
- `/contact`: title 61 chars; meta description 175 chars; definition block 23 words
- `/privacy`: definition block 17 words
- `/blog/visibilite-google-ia-hotel-yaounde`: definition block 76 words (**new page**)
- `/blog/indice-visibilite-ia-opticiens-cameroun-2026`: meta description 164 chars; definition block 71 words
- Definition block slightly long: `/blog/visibilite-ia-coworking-yaounde` (71), `/blog/visibilite-google-opticien-douala` (72), `/blog/creer-sa-fiche-etablissement-google-au-cameroun` (72), `/blog/agence-seo-cameroun` (74)

The Yaoundé coworking and Douala optician warnings are not new. The engine could not fetch those pages on 12-08.

### `local-seo/business.json` — still blank

`geo.lat` / `geo.lng`, and `address.postal_code` (empty on purpose). Street, opening hours, review link and profile URL are filled in. This run filled in nothing.

## Action needed

1. **Refill the blog queue before 25 December.** Approve or add at least 7 rows, or accept a thinner schedule over the holidays. Thursday's top-up alone has been adding 3–4.
2. **Request indexing for `/blog/visibilite-google-opticien-yaounde`** in Search Console (URL Inspection → Request indexing).
3. **Supply the office coordinates** (`geo.lat` / `geo.lng`). Standing item, and part of both audit fails.
4. **Decide whether missed blog days matter.** Two of the five were usage limits, which no retry inside the same window can fix.

## Appendix — feed guids at 2026-12-22 (baseline for next week's drift check)

All prefixed `https://afrishieldai.com`, newest first:

```
/blog/afficher-prix-chambres-hotel-douala-kribi
/blog/ai-visibility-for-eye-clinics-in-kampala
/blog/coworking-space-marketing-in-arusha
/blog/ai-visibility-for-dental-clinics-in-arusha
/blog/coworking-space-marketing-in-zanzibar
/blog/visibilite-google-ia-hotel-yaounde
/blog/ai-visibility-for-eye-clinics-in-arusha
/blog/visibilite-google-cabinet-dentaire-yaounde
/blog/attirer-clients-restaurant-douala-yaounde-fetes
/blog/plus-de-clientes-salon-coiffure-institut-douala-yaounde
/blog/hotel-marketing-in-lagos
/blog/ai-visibility-for-eye-clinics-in-nairobi
/blog/coworking-space-marketing-in-lagos
/blog/visibilite-google-cabinet-dentaire-douala
/blog/espace-coworking-douala-google-chatgpt
/blog/hotel-marketing-in-zanzibar
/blog/indice-visibilite-ia-opticiens-cameroun-2026
/blog/visibilite-google-opticien-yaounde
/blog/coworking-space-marketing-in-nairobi
/blog/marketing-digital-clinique-cameroun
/blog/hotel-marketing-in-arusha
/blog/seo-for-safari-companies-in-tanzania
/blog/ai-visibility-for-opticians-in-lagos
/blog/visibilite-ia-coworking-yaounde
/blog/visibilite-google-opticien-douala
/blog/africa-safari-hotel-ai-visibility-index-2026
/blog/creer-sa-fiche-etablissement-google-au-cameroun
/blog/how-to-put-your-business-on-google-maps-in-nigeria
/blog/seo-company-in-kenya
/blog/marketing-agencies-in-nairobi
/blog/agence-marketing-digital-douala
/blog/digital-marketing-vs-seo-for-nigerian-businesses
/blog/best-seo-agency-in-nigeria
/blog/why-is-my-business-not-showing-on-google-maps-nigeria
/blog/seo-company-accra-ghana
/blog/how-to-check-if-chatgpt-recommends-your-business-in-africa
/blog/how-to-get-a-safari-company-recommended-by-ai
/blog/seo-agency-nairobi-cost
/blog/agence-seo-cameroun
/blog/referencement-naturel-douala
/blog/barometre-ia-cameroun-2026
/blog/ai-search-visibility-study-october-2026
/blog/how-long-does-seo-take-in-nigeria
/blog/how-to-get-more-google-reviews-in-nigeria
/blog/how-to-appear-on-google-maps-in-lagos
/blog/how-much-does-seo-cost-in-nigeria
/blog/top-geo-ai-seo-agencies-africa-2026
/blog/enterprise-geo-launch-africa
/blog/ai-search-visibility-study
/blog/content-marketing-for-small-business
/blog/how-to-get-more-website-traffic
/blog/how-to-appear-on-google-maps
/blog/how-to-improve-google-ranking
/blog/how-to-do-keyword-research
/blog/seo-vs-google-ads
/blog/local-seo-for-small-business
/blog/how-long-does-seo-take
/blog/is-seo-worth-it
/blog/how-to-rank-on-chatgpt
/blog/google-business-profile-optimization
/blog/how-to-get-hotel-cited-by-chatgpt
/blog/how-to-reduce-ota-commission
/blog/what-is-schema-markup
/blog/how-to-get-my-business-on-google
/blog/small-business-seo
/blog/answer-engine-optimization
/blog/what-ai-seo-actually-does
/blog/what-seo-actually-costs
/blog/ai-seo-vs-traditional-seo
```
