# AfriShield weekly site-health report — 2026-12-01

**Run:** local desktop routine, Tuesday 2026-12-01. It was due at 08:01 local but started at 12:16 local (11:16 UTC). Eight checks ran in full. **Check 7 (build) was skipped on purpose**, and **the surfacing count in check 10 could not be measured.**
**Overall status: AMBER**

The site is healthy. All 18 routes return 200 and the feed is clean. Every one of the 76 sitemap URLs is 200, indexable and self-canonical. Performance is back near baseline. Publishing hit every slot this week with no failed runs, and last week's DNS failures did not come back. AMBER is set by three things, all about measurement, not site faults:

1. **Check 7 was skipped.** The `afrishield-blog-post` run for today's slot was running during this report (started 11:16 UTC), so it was building too. The rule is to skip rather than race it.
2. **Check 10's surfacing count was not measured.** `firecrawl_search` for `site:afrishieldai.com` returned 0 results twice and charged 0 credits. A normal query a minute earlier returned 10 results, so the `site:` operator is failing inside the tool. This is **not** deindexation. The RED part of check 10 did run, and it is clean.
3. **The GEO audit has one new FAIL,** `HTTP no response` on `/blog/best-seo-agency-in-nigeria`. It is transient: three re-fetches right after the audit all returned 200 in about 0.8s. This is the same pattern as last week's one-off on `/blog/referencement-naturel-douala`.

## Checks

| # | Check | Result | What was measured |
|---|-------|--------|-------------------|
| 1 | Live routes | **PASS** | All 18 paths returned 200. `http://afrishieldai.com/` and `https://www.afrishieldai.com/` both 308 to `https://afrishieldai.com/`. |
| 2 | Publishing throughput | **PASS** | The newest `published` date in `lib/posts.ts` on `origin/master` (`02fb0b9`) is **2026-11-30**, 1 day ago. There are **51 posts**, up from 47. `afrishield-blog-post` is **`enabled`** (Mon/Tue/Thu/Fri 11:00), with `lastRunAt` 2026-12-01 11:16 UTC. **Runs since the last report:** Tue 11-24 ✓ `seo-for-safari-companies-in-tanzania` (the run stayed open until 22:57 UTC but succeeded) · Thu 11-26 ✓ `hotel-marketing-in-arusha` · Fri 11-27 ✓ `marketing-digital-clinique-cameroun` · Mon 11-30 ✓ `coworking-space-marketing-in-nairobi` · Tue 12-01 still **running** at report time. **0 `failed` runs and no empty slots.** No `ENOTFOUND` failures this week. |
| 2b | Distribution (LinkedIn) | **PASS, not fully verified** | The newest entry (`coworking-space-marketing-in-nairobi`) has a `linkedin` field. The 11-30 run summary does not say whether the LinkedIn post went out, and I did not open LinkedIn. If it was not posted, the copy is in that entry's `linkedin` field in `lib/posts.ts`. |
| 3 | Queue depth | **PASS** | There are **7 `queued` rows** in `content-queue.md` on `origin/master`. Next three in line: **#80** `visibilité google pour opticien à yaoundé`, **#74** `hotel marketing in zanzibar for direct bookings`, **#81** `espace de coworking à douala : être trouvé sur google et chatgpt`. `afrishield-queue-topup` is **`enabled`**. Its 11-26 run **succeeded** and took the queue from 6 to 10 (`f89e173`). The queue is under 8 again, but the top-up ran and succeeds, so this is not AMBER. Its next run is Thu 12-03. Today's post will leave 6. |
| 4 | Feed integrity | **PASS** | `/rss.xml` parses as XML. It has **51 items**, and the guid set matches the 51 slugs in `lib/posts.ts` exactly. Items are newest-first. All guids are unique and each one equals its link. **Guid drift: none.** All 47 guids from the 11-24 appendix are present and unchanged, plus 4 new ones. The autodiscovery `<link>` is in the `<head>` of `/` and of `/blog`. |
| 5 | Contact and conversion | **PASS** | A GET on `/api/contact` returns **405**. `/review` returns 200 and has 1 `<form>` with a `<textarea>`. |
| 6 | Entity signals | **PASS** | The homepage JSON-LD has `sameAs` on `Organization` (7 profiles) and `ProfessionalService` (7 profiles). `SITE.googleReviewUrl` is set, and `/review` shows the Google review button (`g.page/r/CYDNL9fSd3mLEBM`). **GBP:** a plain search for `"AfriShield AI" Douala Google reviews` returned Clutch, The Manifest, Sortlist, GoodFirms, TechBehemoths and social profiles, but no Google Maps or Business Profile result. So the profile recorded in `business.json` still does not surface in ordinary search. |
| 7 | Build integrity | **NOT PERFORMED** | **Skipped on purpose.** The `afrishield-blog-post` run for today was running during this report, and that routine builds. Two concurrent `next build` runs hang each other, so the rule is to skip. This is **not a pass**. Last verified clean build: 2026-11-24. The new posts since then went live through the blog routine's own build, and all four are served 200 (see check 10). |
| 8 | Performance | **PASS** | Four samples per path. **`/`:** TTFB 0.38–0.44s, total 0.64–0.83s. **`/blog`:** TTFB 0.38–0.48s, total 0.57–0.85s. **`/pricing`:** TTFB 0.37–0.40s, total 0.46–0.53s. TTFB is back at the ~0.4s baseline. Totals on `/` and `/blog` are 1.2–1.5× the 0.55s baseline, which is under the 2× flag. `/` is a little heavier since the 11-30 homepage refresh (`02fb0b9`). For reference: google.com TTFB 0.56s, vercel.com 1.56s. Last week's regression was the local network. |
| 9 | GEO and technical audit | **AMBER (transient fail)** | `geo_audit.py`: **1213 pass, 11 warn, 3 fail across 76 pages**. Last report: 1137 / 9 / 3 across 71. **Fails:** `/` `LocalBusiness fields — missing: geo coordinates` (standing). `/pricing` `missing: telephone or address, geo coordinates` (standing). **New:** `/blog/best-seo-agency-in-nigeria` `HTTP no response`. Three re-fetches right after the audit returned 200 (0.74–0.86s), so it is transient. Last week's transient fail on `/blog/referencement-naturel-douala` passes this week. **Warnings (11), 2 new:** `/` definition block is 29 words (new, after the 11-30 homepage refresh). `/privacy` definition block is 17 words (new, and low-value on a legal page). Still open from before: `/contact` title is 61 chars, its meta description is 175 chars and its definition block is 23 words. `/case-studies` meta description is 188 chars and its definition block is 32 words. Definition blocks just over 70 words: `/blog/visibilite-ia-coworking-yaounde` (71), `/blog/visibilite-google-opticien-douala` (72), `/blog/creer-sa-fiche-etablissement-google-au-cameroun` (72), `/blog/agence-seo-cameroun` (74). There are **no fails on `robots.txt`, `sitemap.xml`, JSON-LD or raw-HTML content**, and **no money page or blog post lost its JSON-LD.** All 7 named AI crawlers are allowed. `local-seo/output/` is git-ignored and was not committed. |
| 9b | NAP consistency | **PASS** | `business.json` phone: `+237-688-099-752`. Site: `+237 688 099 752`. Organization JSON-LD `telephone`: `+237688099752`. They agree. The US line `+1 (559) 543-5844` is still shown as a separately labelled second line, unchanged since 11-03. |
| 10 | Indexation coverage | **PARTIAL: count not measured, RED check clean** | **Surfacing count: not measured.** One `site:afrishieldai.com` search at `limit: 60` returned 0 results, and one retry also returned 0. Both charged 0 credits. A normal query in the same session returned results, so the operator failed inside the tool. No change since last week can be reported. **RED check:** the sitemap lists **76 URLs** (51 of them blog posts), and all 76 were fetched. Every one returns 200, none carries `noindex` in a meta tag or `X-Robots-Tag`, and every one canonicalises to itself. **No RED.** |

### `local-seo/business.json` — still blank

Still blank: **`geo.lat` / `geo.lng`** (both `null`) and **`address.postal_code`**, which is empty on purpose. `address.street`, `opening_hours`, `gbp.review_link` and `gbp.profile_url` are filled in. The missing coordinates are the only cause of both standing audit fails. Nothing was filled in by this run.

## Action needed

1. **Supply AfriShield's office coordinates** (`geo.lat` / `geo.lng` in `business.json`). This is unchanged and is the only thing behind the two standing audit fails.
2. **Optional: check indexation in Search Console** (*Pages → Indexed*). The `site:` sample was unavailable this week, and last week's sample had dipped to 46 of 71. If any of `/ai-seo/lagos`, `/blog/what-seo-actually-costs` or `/blog/small-business-seo` is not indexed, it is worth a URL Inspection.
3. **Optional:** confirm the 11-30 Nairobi coworking post reached LinkedIn. Its copy is in the `linkedin` field of that entry in `lib/posts.ts`.

## Things to keep an eye on

- **Scheduler backlog:** this report started over 4 hours late. At report time, `afrishield-clinic-index-release-2026-12-01` (due 09:30, approved by Ben on 11-26) was still `waiting: global_limit` and had not run. If the Clinic AI Visibility Index is not live by the end of today, it needs a manual run.
- **Build:** check 7 should run next Tuesday. If the blog routine overlaps again, consider moving this routine earlier in the morning so that it actually runs at 08:00.
- **Homepage definition block (29 words)** appeared with the 11-30 visual refresh. It is worth a one-line expansion at the next homepage edit.

## Appendix — feed guids at 2026-12-01 (baseline for next week's drift check)

All prefixed `https://afrishieldai.com`, newest first:

```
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
