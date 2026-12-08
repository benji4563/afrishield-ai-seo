# AfriShield weekly site-health report — 2026-12-08

**Run:** local desktop routine, Tuesday 2026-12-08, started 08:01 local (on time). All ten checks ran in full, including check 7 (the build), which was skipped last week.
**Overall status: AMBER**

The site is healthy. All 18 routes return 200, and the feed is clean with no guid drift. All 81 sitemap URLs return 200, are indexable and canonicalise to themselves. The build compiles. The `site:` sample rose to 52 of 81. Publishing hit every slot this week. AMBER comes from three things:

1. **The queue is now under one week of posts.** `afrishield-blog-post` went to **7 posts a week (every day)** on 2026-12-07. There are **6 `queued` rows**, which is below the 7-row line. Recent top-up runs added only 3–4 rows each, which is less than the new rate of 7 a week, so the queue will run out unless the top-up adds more per run. Details are in check 3.
2. **The GEO audit has 4 new FAILs.** All four are `HTTP no response`, on `/ai-seo/yaounde` and three French blog posts. All four returned 200 on re-fetch, with their JSON-LD present (8–10 blocks each), so they are transient. The local connection was degraded during this run (see check 8).
3. **The performance totals are more than double the baseline.** TTFB is close to baseline (0.56–0.77s). Total transfer time on `/` was 1.1–2.1s. The control site, google.com, slowed by a similar amount, and earlier samples in this run timed out at 30s. So the local network is the likely cause, not the site. This is not proven, so it stays flagged.

## Checks

| # | Check | Result | What was measured |
|---|-------|--------|-------------------|
| 1 | Live routes | **PASS** | All 18 paths returned 200. `http://afrishieldai.com/` and `https://www.afrishieldai.com/` both 308 to `https://afrishieldai.com/`. `http://www.` 308s to `https://www.`, which then 308s to the canonical host. |
| 2 | Publishing throughput | **PASS** | The newest `published` date in `lib/posts.ts` on `origin/master` (`91a0263`) is **2026-12-07**, 1 day ago. There are **56 posts**, up from 51. `afrishield-blog-post` is **`enabled`**. Its schedule is now **every day at 11:00** (raised from Mon/Tue/Thu/Fri by Ben on 2026-12-07). `lastRunAt` is 2026-12-07 10:01 UTC. **Runs since the last report:** Tue 12-01 ✓ `visibilite-google-opticien-yaounde` · Thu 12-03 ✓ `hotel-marketing-in-zanzibar` · Fri 12-04 ✓ `espace-coworking-douala-google-chatgpt` (the session stayed open until 12-05 08:57 UTC but succeeded) · Mon 12-07 ✓ `visibilite-google-cabinet-dentaire-douala`. **0 `failed` runs.** The run history lists 12-02 and 12-06 as `not_recorded`. Both were Wed/Sun, which were not slots under the old schedule, so they are not missed posts. The fifth new post, `indice-visibilite-ia-opticiens-cameroun-2026`, came from the one-off clinic-index release task. Today's daily slot (11:00) is the first under the new 7×/week rate. |
| 2b | Distribution (LinkedIn) | **PASS, not fully verified** | The newest entry (`visibilite-google-cabinet-dentaire-douala`) has a `linkedin` field. The 12-07 run summary does not say whether the LinkedIn post went out, and I did not open LinkedIn. The 12-03 and 12-04 runs both report the LinkedIn post as published. If 12-07 was not posted, the copy is in that entry's `linkedin` field in `lib/posts.ts`. |
| 3 | Queue depth | **AMBER** | There are **6 `queued` rows** in `content-queue.md` on `origin/master`, which is below one week at the new rate of 7 a week. Next three in line: **#83** `coworking space marketing in lagos: ai and google visibility`, **#84** `ai visibility for eye clinics in nairobi`, **#85** `hotel marketing in lagos: getting found on google and ai`. After those come #86, #87 and #88. `afrishield-queue-topup` is **`enabled`** (Thu 08:12). Its description now says it tops up below 14 queued rows. Its 12-03 run **succeeded** and took the queue from 6 to 9; the 11-26 run took it from 6 to 10. **The arithmetic:** the posts for today, Wednesday and Thursday (11:00) leave 3 rows. Before Thursday's post, the top-up runs at 08:12 with 4 rows in the queue. It has been adding 3–4 rows a week, and the blog now uses 7 a week. At that rate the queue runs out around 12-13 to 12-14. |
| 4 | Feed integrity | **PASS** | `/rss.xml` parses as XML. It has **56 items**, and the guid set matches the 56 slugs in `lib/posts.ts` exactly. Items are newest-first. All guids are unique and each one equals its link. **Guid drift: none.** All 51 guids from the 12-01 appendix are present and unchanged, plus 5 new ones. The autodiscovery `<link>` is in the `<head>` of `/` and of `/blog`. |
| 5 | Contact and conversion | **PASS** | A GET on `/api/contact` returns **405**. `/review` returns 200 and has 1 `<form>` with a `<textarea>`. |
| 6 | Entity signals | **PASS** | The homepage JSON-LD has `sameAs` on `Organization` (7 profiles) and `ProfessionalService` (7 profiles). `SITE.googleReviewUrl` is set, and `/review` shows the Google review button (`g.page/r/CYDNL9fSd3mLEBM`). **GBP:** a plain search for `"AfriShield AI" Douala Google reviews` returned Clutch, Facebook, The Manifest, the site itself, Sortlist, TechBehemoths, Instagram, GoodFirms and LinkedIn, but no Google Maps or Business Profile result. So the profile recorded in `business.json` still does not surface in ordinary search. |
| 7 | Build integrity | **PASS** | No build was running when this check started (a `next build` in `_score-funnel/` had just finished). `npx next build` from the marketing-site root printed **"✓ Compiled successfully"** and exited 0, with no errors. **All 56 blog slugs** in `lib/posts.ts` have a prerendered page in `.next/server/app/blog/`. The only warning is that Next ignored `C:\Users\hp\package-lock.json` because it sits outside the repo, which is harmless. Last clean build before this one: 2026-11-24. |
| 8 | Performance | **AMBER (likely local network)** | Final four samples per path. **`/`:** TTFB 0.56–0.77s, total 1.13–2.06s. **`/blog`:** TTFB 0.62–0.66s, total 1.06–1.80s. **`/pricing`:** TTFB 0.60–2.44s, total 0.79–4.19s. The baseline is about 0.4s TTFB and under 0.55s total, so the totals are more than double it. **Control:** google.com TTFB 0.60–0.71s (0.56s last week), vercel.com total 4.0–4.4s. The first round of samples in this run had `/` at 10–30s, hitting curl's 30s timeout, and single re-fetches during the audit took 6.1s. The connection here was clearly degraded, and the site's TTFB moved by about the same amount as google.com's. So this is probably the local network again, as it was on 11-24. Re-measure next week before acting on it. |
| 9 | GEO and technical audit | **AMBER (transient fails)** | `geo_audit.py`: **1241 pass, 12 warn, 6 fail across 81 pages**. Last report: 1213 / 11 / 3 across 76. I ran `--max-pages 90` instead of 80, because the sitemap now has 81 URLs and 80 would have dropped one. **Fails:** `/` `LocalBusiness fields — missing: geo coordinates` (standing). `/pricing` `missing: telephone or address, geo coordinates` (standing). **New, 4 × `HTTP no response`:** `/ai-seo/yaounde`, `/blog/visibilite-google-cabinet-dentaire-douala`, `/blog/visibilite-ia-coworking-yaounde`, `/blog/visibilite-google-opticien-douala`. Two re-fetches of each right after the audit returned **200** (0.87–6.1s), with 8–10 JSON-LD blocks present, so the fails are transient. The engine skipped its other checks on those four pages. Last week's transient fail on `/blog/best-seo-agency-in-nigeria` passes this week. **Warnings (12), 3 new:** `/` has 1 of 17 images without alt text (new). `/blog/indice-visibilite-ia-opticiens-cameroun-2026` (a new page) has a 164-char meta description and a 71-word definition block. Still open from before: `/` definition block 29 words. `/contact` title 61 chars, meta description 175 chars, definition block 23 words. `/case-studies` meta description 188 chars, definition block 32 words. `/privacy` definition block 17 words. `/blog/creer-sa-fiche-etablissement-google-au-cameroun` definition block 72 words. `/blog/agence-seo-cameroun` definition block 74 words. Two of last week's warnings (71 and 72 words) are on pages the engine could not fetch this time, so they are not counted, not fixed. There are **no fails on `robots.txt`, `sitemap.xml`, JSON-LD or raw-HTML content**, and **no money page or blog post lost its JSON-LD**. `local-seo/output/` was not committed. |
| 9b | NAP consistency | **PASS** | `business.json` phone: `+237-688-099-752`. Site: `+237 688 099 752`. Organization JSON-LD `telephone`: `+237688099752`. They agree. The US line `+1 (559) 543-5844` is still shown as a separately labelled second line, unchanged since 11-03. |
| 10 | Indexation coverage | **PASS (rising)** | One `site:afrishieldai.com` search at `limit: 60` (12 credits) returned 60 rows: **53 distinct URLs**, which are 52 sitemap URLs plus `/rss.xml`. **52 of 81 sitemap URLs are surfacing**, up from 46 of 71 on 11-24. The 12-01 count could not be measured. The sample is close to the 60-result cap, so the "absent" list below is partly a cap effect and does not mean those pages are deindexed. **Absent from the sample (29):** `/research`, `/resources/ai-visibility-checklist`, `/ai-seo/lagos`, `/ai-seo/yaounde`, `/ai-seo/buea`, and these blog posts: `visibilite-google-cabinet-dentaire-douala`, `espace-coworking-douala-google-chatgpt`, `hotel-marketing-in-zanzibar`, `indice-visibilite-ia-opticiens-cameroun-2026`, `visibilite-google-opticien-yaounde`, `coworking-space-marketing-in-nairobi`, `marketing-digital-clinique-cameroun`, `hotel-marketing-in-arusha`, `seo-for-safari-companies-in-tanzania`, `creer-sa-fiche-etablissement-google-au-cameroun`, `how-to-put-your-business-on-google-maps-in-nigeria`, `seo-company-in-kenya`, `marketing-agencies-in-nairobi`, `best-seo-agency-in-nigeria`, `seo-company-accra-ghana`, `seo-agency-nairobi-cost`, `agence-seo-cameroun`, `content-marketing-for-small-business`, `how-to-improve-google-ranking`, `seo-vs-google-ads`, `how-long-does-seo-take`, `google-business-profile-optimization`, `what-ai-seo-actually-does`, `what-seo-actually-costs`. **RED check:** all 81 sitemap URLs were fetched. Every one returns 200, none carries `noindex` in a meta tag or `X-Robots-Tag`, and every one canonicalises to itself. **No RED.** |

### `local-seo/business.json` — still blank

Still blank: **`geo.lat` / `geo.lng`** (both `null`) and **`address.postal_code`**, which is empty on purpose. `address.street`, `opening_hours`, `gbp.review_link` and `gbp.profile_url` are filled in. The missing coordinates are the only cause of both standing audit fails. Nothing was filled in by this run.

## Action needed

1. **Decide how the queue keeps up with 7 posts a week.** There are 6 rows queued, and the top-up adds 3–4 a week, so the queue runs out around 12-13 to 12-14. Options: let Thursday's top-up add at least 10 rows, add an extra top-up day, or approve rows by hand. If nothing changes, the daily blog routine will find an empty queue next week.
2. **Supply AfriShield's office coordinates** (`geo.lat` / `geo.lng` in `business.json`). This is unchanged and is the only thing behind the two standing audit fails.
3. **Optional:** confirm the 12-07 Douala dentist post reached LinkedIn. Its copy is in the `linkedin` field of that entry in `lib/posts.ts`.

## Things to keep an eye on

- **Performance:** re-measure next Tuesday. If `/` totals are still over 1.1s while google.com is normal, it is a real regression. The 11-30 homepage refresh made `/` heavier (238 KB HTML).
- **Homepage:** one of the 17 images has no alt text (new this week), and the definition block is still 29 words. Both are worth fixing at the next homepage edit.
- **Indexation:** the `site:` sample is near its 60-result cap. Search Console (*Pages → Indexed*) is now the better measure of coverage.

## Appendix — feed guids at 2026-12-08 (baseline for next week's drift check)

All prefixed `https://afrishieldai.com`, newest first:

```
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
