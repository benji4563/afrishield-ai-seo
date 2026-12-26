# Koray Tuğberk Gübür — ingestion ledger

Tracks processed videoIds so nothing is re-ingested. Verdicts:
`ingested` / `skipped-off-niche` / `skipped-nothing-new` / `skipped-backlog`
(older than 60 days and not reached). Depth: `deep` (full
transcript) / `shallow` (title+description fallback).

| Date | videoId | Title | Verdict | Depth |
|---|---|---|---|---|
| 2026-07-29 | AlHiLfYah74 | How to Rank in AI Search with Semantic SEO and Topical Authority (Navneet interview) | ingested | shallow |
| 2026-07-29 | Mq0umjlnnUM | Topical Authority for AI SEO: Rankings for LLMs (Jesper Nissen interview) | skipped-nothing-new | shallow |
| 2026-08-05 | mD51uM8v_bw | Topical Authority and Semantic SEO for Local Rankings (Law and Beyond) | ingested | shallow |
| 2026-08-05 | AlHiLfYah74 | How to Rank in AI Search with Semantic SEO and Topical Authority (Navneet interview) | skipped-nothing-new | shallow |
| 2026-08-05 | WrU25krFCtk | Topical Authority with 1 Page Exact Match Domain: 8,000 Clicks a Day - Learn Visual Semantics | ingested | deep |
| 2026-10-12 | Af9rvlVPQCQ | Google's Ranking Secret? Julian Goldie Interviews Koray Tugberk Gubur on Visual Semantics | ingested | deep |
| 2026-10-12 | VLDa_RoczYI | Topical Authority and Answer Engine Optimization: How LLMs Actually Retrieve Content | ingested | deep |
| 2026-11-28 | JjRqqRKjdkA | How Google Judges Your Page Before It Even Crawls It | ingested | deep |
| 2026-11-28 | D9vOo4ZrkR4 | How Many Pages Per Day Before Google Kills Your Site? | ingested | deep |
| 2026-12-05 | YoF3RpV_jCg | He Built a $2M SEO Course With $0 Marketing | skipped-off-niche | shallow |
| 2026-12-05 | zmBPOI9k7r8 | Why the Same Content Ranks Differently: Visual Semantics | ingested | deep |
| 2026-12-05 | dEUHYzBRI0w | How Google and LLMs Decide Which Page Deserves the Query | ingested | deep |
| 2026-12-12 | D7P6-b1XtxE | How to Get Cited by AI: External Topical Maps Explained | ingested | deep |
| 2026-12-26 | OrznVZZdKLo | The Man Who Lost 3,000 Sites & Created "Topical Authority" | ingested | deep |

Note: `Mq0umjlnnUM` is already listed as a source in `wiki/koray-gubur.md` from
an earlier (pre-ledger) seeding pass — logged here now so it isn't re-flagged
as new on a future run.

Note (dedup, 2026-08-05 run): `WrU25krFCtk` was first logged 2026-07-29 at
`shallow` depth (`ingested`); the 2026-08-05 run re-read it at `deep` depth
and produced a materially richer wiki entry, so the deep entry above is what's
kept and the shallow duplicate was dropped.

Note (unresolved disagreement, not deduped): `AlHiLfYah74` was judged
`ingested` on 2026-07-29 and `skipped-nothing-new` on 2026-08-05 — both at
`shallow` depth, so neither reading has the deeper evidence to override the
other. Both rows are kept as-is; the 2026-07-29 verdict is what the existing
wiki entry for this video reflects. A future `deep` pass on this video would
be the tiebreaker.

Note (2026-10-12): both videos read in full from yt-dlp `en-orig` captions. The Firecrawl scrape of each watch URL returned a cached page with the chapter list but no transcript. Each video mixes usable ideas with tactics recorded in the wiki as `not adopted: manipulative`.

Note (2026-11-28): both read in full from yt-dlp `en-orig` captions, no Firecrawl. `zmBPOI9k7r8`, `dEUHYzBRI0w` and `D7P6-b1XtxE` (17-31 Oct, on-niche) were not reached under the 2-per-advisor cap and are left unlogged for the next run.

Note (2026-12-05): `zmBPOI9k7r8` and `dEUHYzBRI0w` read in full from yt-dlp `en-orig` captions (the two newest on-niche videos left over from 2026-11-28). `YoF3RpV_jCg` is an interview about marketing an SEO course, judged off-niche from the title. `D7P6-b1XtxE` (external topical maps, 17 Oct) is still not reached under the 2-per-advisor cap and stays unlogged.

Note (2026-12-12): `D7P6-b1XtxE` read in full from yt-dlp `en-orig` captions (the on-niche video left unlogged since 2026-11-28). It is an interview; most of the tactics discussed are recorded as `not adopted: manipulative` in the wiki. No other new upload.

Note (2026-12-26): `OrznVZZdKLo` read in full from yt-dlp `en-orig` captions. A 93-minute career interview; most of it repeats earlier entries, and several tactics are recorded in the wiki as `not adopted: manipulative`.
