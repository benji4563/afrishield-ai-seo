# Dan Martell — ingestion ledger

Tracks processed videoIds so nothing is re-ingested. Verdicts:
`ingested` / `skipped-off-niche` / `skipped-nothing-new` / `skipped-backlog`
(older than 60 days and not reached). Depth: `deep` (full
transcript) / `shallow` (title+description fallback).

| Date | videoId | Title | Verdict | Depth |
|---|---|---|---|---|
| 2026-07-29 | l8nwqbZNvdo | I don't care about grades or a report card | skipped-off-niche | shallow |
| 2026-07-29 | vd3uw10S8vo | The best success habits for a young entrepreneur | skipped-off-niche | shallow |
| 2026-07-29 | EdMkn1aNK2o | If you're using this AI tool, use it for... | skipped-nothing-new | shallow |
| 2026-08-05 | UvDgL8ShgXs | You're only 6 months away from changing your entire life | skipped-off-niche | deep |
| 2026-08-05 | xj5gZq159lM | If I Wanted to Make My First $100K/Month, I'd Do This | ingested | deep |
| 2026-08-05 | Bm84BAtOfQw | You're Not Behind (Yet): How to Build Your First AI Agent (Full Guide) | ingested | deep |
| 2026-10-12 | wtaRjOFqdyU | How to Make AI Sound EXACTLY Like you | ingested | deep |
| 2026-10-12 | 8R4rmc9NYpA | Brutal Life Lessons I Wish I Knew in My 20s | skipped-off-niche | shallow |
| 2026-10-12 | aPSbZbOzB4s | These Are the Best AI Tools in 2026 | skipped-off-niche | shallow |
| 2026-10-12 | 4_urJ17Rx8s | Give me 57 sec... I'll DELETE your need for perfection | skipped-off-niche | shallow |
| 2026-10-12 | _rBsOP658YA | You're only 6 months away from living your dream life | skipped-off-niche | shallow |
| 2026-10-12 | gfSVNJZgbOo | Change Your Entire Life In 20 Minutes (with AI) | skipped-off-niche | shallow |
| 2026-11-28 | ZoklIEHm9K8 | 10 things that will dramatically improve the quality of your life (under $100) | skipped-off-niche | shallow |
| 2026-11-28 | TSr_qLZ-8YY | It took me 30 harsh years to learn what I'll teach you in just 27 minutes | skipped-off-niche | shallow |
| 2026-11-28 | nsFKkeQg-V0 | If you only watch one sales video, make it this one | ingested | deep |
| 2026-11-28 | SJywU4UQryQ | How to Build an AI Agent for Every Part of Your Life | skipped-off-niche | shallow |
| 2026-11-28 | 9Cf416w4JJI | Copy This Strategy to 10X Your Business (Fast) | skipped-off-niche | shallow |
| 2026-11-28 | Hgd1rxrIYGM | How to make more money with AI (for every income level) | skipped-off-niche | shallow |
| 2026-12-05 | 71sy24VxYDA | Give me 28 minutes, and I'll save you 30 years of business mistakes | skipped-off-niche | shallow |
| 2026-12-05 | YD8uRumP8cM | How to Build a 1-Person Business with AI Agents | ingested | deep |
| 2026-12-12 | goojKkAct_U | I'm Launching Something HUGE | skipped-off-niche | shallow |
| 2026-12-26 | N66luPetsOA | I Built a 1-Person Content Engine with AI | skipped-nothing-new | deep |
| 2026-12-26 | pkek7RCaRfE | How to make 2027 the best year of your life | skipped-off-niche | shallow |

Note (2026-07-29, shallow pass): the environment's network policy blocked
direct access to youtube.com, so no auto-transcript could be fetched;
judgment was made from the RSS title + description (fetched via Firecrawl).
That run's 3 newest uploads were short-form clips: one on parenting/education
(off-niche), one generic "success habits" motivational short (off-niche per
the routine's own filter), and one AI-tool short whose description was just
the title repeated back with no extractable detail — no wiki update that run.

Note (2026-08-05, deep pass): full transcripts were available this run. The 3
newest uploads had moved on from the prior run's short-form clips to
longer-form business/AI-leverage content — first wiki update logged this run.

Note (2026-10-12): `wtaRjOFqdyU` read in full from yt-dlp `en-orig` captions and kept because it bears on producing content for this service. The other five are motivation or tool round-ups.

Note (2026-11-28): `nsFKkeQg-V0` read in full from captions because it bears on selling this service. `YD8uRumP8cM` (1-person business with AI agents, 18 Nov) was not reached and is left unlogged for the next run.

Note (2026-12-05): `YD8uRumP8cM` read in full from captions because it bears on running this service with agents. `71sy24VxYDA` is a general business-lessons video like `TSr_qLZ-8YY`, off-niche from the title.

Note (2026-12-12): the one new upload is a one-minute launch teaser. Nothing read.

Note (2026-12-26): `N66luPetsOA` read in full from a Firecrawl transcript (yt-dlp was refused with a sign-in check). It is about clipping short videos; its transferable points (approve in stages, feed corrections back into the instructions) are already in the 2026-08-05 and 2026-12-05 entries. The other upload is motivation, judged from the title.
