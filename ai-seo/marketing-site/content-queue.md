# Content queue — afrishieldai.com blog

> ## ⚠️ Editorial rule (2026-09-24, GEOGRAPHIC PIVOT — supersedes the 2026-08-10 ratio)
>
> **Every queued keyword must carry African commercial or local intent.** Generic global
> informational keywords are retired as a strategy. This is not a preference — it is what
> 90 days of Google Search Console data forced.
>
> **The evidence (GSC, sc-domain:afrishieldai.com, 2026-06-24 → 2026-09-21):**
>
> | Metric | Value |
> |---|---|
> | Total impressions | 667 |
> | Total clicks | **2** |
> | Average position | **61.9** |
>
> Impressions by country — the whole problem in one table:
>
> | Market | Impressions | Avg position |
> |---|---|---|
> | United Kingdom | 81 | 74.1 |
> | Australia | 65 | 66.5 |
> | India | 46 | 63.0 |
> | Canada | 38 | 66.6 |
> | Netherlands | 14 | 41.7 |
> | **Kenya** | **3** | **17.3** |
> | **Cameroon** | **3** | **3.7** (1 of the site's 2 clicks) |
> | **Ghana** | **2** | **7.0** |
> | **Nigeria** | **1** | **31.0** |
>
> Africa is **~9 of 667 impressions — 1.3%**. An African AI-SEO agency was getting 98.7% of
> its search visibility from markets it does not serve. Top queries included
> `bli synlig på google maps` (Swedish), `google rankings verbeteren` (Dutch),
> `ai seo warrendale` (Pennsylvania) and `how long does law firm seo take`.
>
> **The critical detail: when an African searcher does see this site, it ranks 3rd–17th.**
> Cameroon 3.7, Ghana 7.0, Kenya 17.3 — against the UK's 74.1. The site is not weak. It is
> aimed at the wrong country. The two highest-impression pages
> (`how-to-appear-on-google-maps`, 233 impressions at position 69;
> `how-long-does-seo-take`, 181 at 74.7) are generic global posts competing with Ahrefs,
> Semrush and Moz — unwinnable for a domain with no backlink profile, and worthless even if
> won, because the searcher is in Manchester.
>
> **Rules that follow from this:**
> 1. A keyword with no African geographic or market qualifier does **not** go in this queue.
>    "how long does seo take" is retired; "how long does seo take in nigeria" is the shape.
> 2. **Localise the proven performers first.** Where a generic post already earns impressions
>    (cost, timeline, Google Maps, GBP), the African-qualified cut of that same topic is the
>    highest-confidence row available — topical relevance is already demonstrated, only the
>    geography is wrong.
> 3. **Francophone Cameroon is the priority market, not an afterthought.** It has the site's
>    best position (3.7), one of its two clicks, and by far the thinnest competition. French
>    commercial terms in this market are close to uncontested.
> 4. Commercial and decision intent outrank informational volume. A 10-volume term that ends
>    in a call is worth more than a 2,000-volume term that ends in Manchester.
>
> **Vetting sources, and an honest note on them.** DataForSEO was *not* reachable in the
> 2026-09-24 session, so no row below claims a DataForSEO volume it does not have. Two
> alternative evidence grades are used and are marked per row:
> - `gsc-evidenced` — Search Console shows this site already taking impressions on this term
>   or its direct generic parent. This is *first-party proof of real demand touching this
>   exact domain*, which is stronger evidence than a third-party volume estimate.
> - `serp-verified` — the live SERP was inspected on 2026-09-24 and the ranking competition
>   is local agencies and directories (e.g. Lagos: TAGET Media, Nive Digital, Crank Digital;
>   Nairobi: SEO Smart, SEO Kenya, Kwetu), not Ahrefs/Semrush-class domains. Winnable.
> - `needs-volume` — plausible and on-strategy, but confirm with DataForSEO before writing.
>
> The old 2026-08-10 rule (60% tourism / 40% general) is **superseded**. Tourism remains a
> strong vertical, but the axis that was actually costing money was geography, not sector.

The **blog auto-poster** (scheduled cloud routine) consumes this file. Each run it
takes the **top `queued` keyword**, writes the post, then marks it `claimed`.

Why this file exists: the cloud routine has **no keyword research tooling**, so it
cannot do keyword research itself. Research is done in an interactive session with
AfriShield's keyword engine (the `keyword-finder` skill; DataForSEO is retired for
keyword research as of 2026-10-09), and the vetted keywords are dropped here as a
queue. The **weekly queue-keeper routine** appends *candidate* rows and audits
depth, but only a keyword-engine pass (a human/agent in an interactive session)
promotes a candidate to `vetted`. **Do not let the poster invent keywords.**

Rules for the poster:
- Take the **first row whose status is `queued`**. One keyword per post, ever.
- Cross-check `used-keywords.md` first; if already claimed there, mark this row
  `claimed` without writing and move to the next `queued` row.
- After publishing, set the row to `claimed` here **and** append to `used-keywords.md`.
- If **no** `queued` rows remain, do nothing and report "queue empty" — never invent
  a keyword or republish an existing one.
- Write with the locked-in humor reference
  `afrishieldai-seo/skills/humor-writing/SKILL.md` (distilled from the
  hireawriter.us humor article): 3–5 dry, industry-aimed touches per post, none
  in the ShortAnswer, H2 opener sentences, FAQ answers, or metadata.
- **Differentiation angle check (board review, 2026-08-04):** an un-claimed keyword
  can still restate a live post in miniature once the site has enough published
  content. Before writing, skim the `cardTitle`/`description` of every entry in
  `lib/posts.ts` and confirm this row's angle doesn't duplicate one. See the
  `afrishield-blog` skill's step 1 for the full check. Row 1 below carries the
  board's recommended angle as an example of the format to use going forward.
- **Geographic-intent check (2026-09-24 pivot — blocking).** Before writing, confirm the
  row names an African market or is written for one. If a keyword would read identically
  to a searcher in Manchester and a searcher in Lagos, it is the wrong keyword — skip it
  and log why. Every post must also:
  - name the target market explicitly in the `ShortAnswer`/BLUF, not just in passing;
  - price in the local currency where money is mentioned (NGN, GHS, KES, ZAR, XAF);
  - link to the matching city page under `/ai-seo/<city>` where one exists
    (Lagos, Abuja, Accra, Nairobi, Johannesburg, Douala);
  - use local examples — real districts, real local context — not generic ones.
- **French rows are written in French.** Rows 36, 37 and 47 target francophone Cameroon,
  the site's best-performing market. Do not write them in English and translate; write
  them in French and keep the metadata French too.

Vetting note: all volumes below are **DataForSEO, South Africa, en** — a single
African market, so absolute volumes are low (10–40) by nature. Selection weighs
low competition, commercial value, brand fit, and being an early mover on AI-answer
terms, not raw volume. `vetted` = confirmed with volume data (DataForSEO for the
rows below; the keyword engine from 2026-10-09 on, where "DataForSEO pass" in the
notes further down now means a keyword-engine pass). `candidate` = plausible
but volume **not yet confirmed** — leave out of the active list until checked.

| # | Primary keyword | Cluster | Vetting (SA/en) | Status |
|---|---|---|---|---|
| 1 | small business seo | G — SMB / differentiation | vetted · SV~40 · commercial · LOW comp | claimed |
| 2 | how to get my business on google | E — local visibility | vetted · SV~30 · informational · rising | claimed |
| 3 | what is schema markup | B — technical education | vetted · SV~20 · informational · LOW comp | claimed |
| 4 | google business profile optimization | E — local / GBP | vetted · SV~10–20 · commercial · rising · high CPC | claimed |
| 5 | how to rank on chatgpt | B — AI answers (AEO/GEO) | vetted · SV~10 · informational · zero comp | claimed |
| 6 | is seo worth it | D — cost / ROI anxiety | vetted · SV~10 · informational · LOW comp | claimed |
| 7 | how long does seo take | D — expectations | vetted · SV~10 · informational · LOW comp | claimed |
| 8 | local seo for small business | E — local / commercial | vetted · SV~10 · commercial | claimed |
| 9 | what is local seo | E — local / education | vetted · SV~10 · informational | retired |
| 10 | seo vs google ads | B — comparison | vetted · SV~10 · commercial · LOW comp | claimed |
| 11 | how to do keyword research | H — general how-to | vetted · SV~10 · informational · LOW comp | claimed |
| 12 | how to improve google ranking | H — general how-to | vetted · SV~10 · informational | claimed |
| 13 | how to appear on google maps | E — local visibility | vetted · SV~10 · informational | claimed |
| 14 | how to get more website traffic | H — general how-to | vetted · SV~10 · informational | claimed |
| 15 | content marketing for small business | F — content strategy | vetted · SV~10 · commercial · declining | claimed |
| 16 | get safari company recommended by ai | B — AI answers (GEO × safari) | candidate — no DataForSEO pass yet (see `keyword-map.md`) | candidate |
| 17 | increase direct hotel bookings | D — problem-aware (tourism) | candidate — no DataForSEO pass yet | candidate |
| 18 | booking.com commission alternative | D — problem-aware (tourism) | candidate — no DataForSEO pass yet | candidate |
| 19 | direct booking strategy for lodges | D — problem-aware (tourism) | candidate — no DataForSEO pass yet | candidate |
| 20 | google business profile for hotels | E — local / GBP × hotels | candidate — no DataForSEO pass yet | candidate |
| 21 | google maps ranking for safari companies | E — local / GBP × safari | candidate — no DataForSEO pass yet | candidate |
| 22 | how to show up in google ai overviews | B — AI answers (AEO/GEO) | **retired 2026-09-24** — no geographic qualifier, see pivot rule | retired |
| 23 | why is my competitor ranking above me on google | D — problem-aware | **retired 2026-09-24** — no geographic qualifier | retired |
| 24 | should i hire an seo agency or do it myself | D — cost / decision anxiety | **retired 2026-09-24** — no geographic qualifier | retired |
| 25 | how to get more google reviews for my business | E — local / GBP | **retired 2026-09-24** — superseded by row 34 (Nigeria-qualified) | retired |
| 26 | how to check if ai chatbots recommend your business | B — AI answers (GEO diagnostic) | **retired 2026-09-24** — superseded by row 40 | retired |
| 27 | how many backlinks does a small business need | H — general how-to | **retired 2026-09-24** — no geographic qualifier | retired |
| 28 | how to get more phone calls from google search | E — local / commercial | **retired 2026-09-24** — superseded by row 34 | retired |
| 29 | how to write meta descriptions that get clicks | H — general how-to / on-page | **retired 2026-09-24** — no geographic qualifier, no commercial intent | retired |
| 30 | how to rank on google in multiple african countries | G — SMB / differentiation (Africa) | on-strategy and Africa-qualified, but `needs-volume` — held as `candidate` for consistency with every other unconfirmed row (45–48), so the poster starts on the `gsc-evidenced` rows instead of an unverified broad term | candidate |
| 31 | how to show up in perplexity ai search | B — AI answers (AEO/GEO) | **retired 2026-09-24** — no geographic qualifier | retired |

## Active queue — African commercial intent (added 2026-09-24)

Ordered by confidence, highest first. The poster takes the first `queued` row as always.
Rows 32–35 localise topics this domain has *already demonstrated* it can earn impressions
on, which makes them the lowest-risk rows in the file.

| # | Primary keyword | Cluster | Vetting | Status |
|---|---|---|---|---|
| 32 | how much does seo cost in nigeria | N — Nigeria commercial | `gsc-evidenced` — the generic parent (`what-seo-actually-costs`) holds 26 impressions at pos 59.0; `why is seo so expensive` already surfaces this domain. Commercial, decision-stage, NGN-qualified. | claimed |
| 33 | how to appear on google maps in lagos | N — Nigeria local / GBP | `gsc-evidenced` — strongest page on the site by impressions (233 @ pos 69.0) but the demand is UK/AUS. Same topic, Lagos-qualified, near-zero local competition. | claimed |
| 34 | how to get more google reviews in nigeria | N — Nigeria local / GBP | `serp-verified` — review-velocity is the top local ranking factor (Jono Catliff doctrine) and no Nigerian site owns this term. | claimed |
| 35 | how long does seo take in nigeria | N — Nigeria expectations | `gsc-evidenced` — generic parent holds 181 impressions at pos 74.7 from the UK/AU. Nigeria-qualified cut inherits the topical relevance without the unwinnable competition. | claimed |
| 36 | référencement naturel douala | CM — Cameroon FR (priority) | `gsc-evidenced` + `serp-verified` — Cameroon is the site's best market (pos 3.7, 1 of 2 total clicks). French commercial terms here are close to uncontested. **Write in French.** | claimed |
| 37 | agence seo cameroun | CM — Cameroon FR (priority) | `serp-verified` — francophone Central Africa has almost no optimised competition. Commercial intent, direct fit to `/ai-seo/douala`. **Write in French.** | claimed |
| 38 | seo agency nairobi cost | K — Kenya commercial | `serp-verified` — Nairobi SERP is local agencies (SEO Smart, SEO Kenya, Kwetu), not global domains. Kenya already ranks pos 17.3 for this domain. | claimed |
| 39 | how to get a safari company recommended by ai | K — Kenya × GEO × tourism | `gsc-evidenced` — `how-to-get-hotel-cited-by-chatgpt` sits at pos 6.7. Nearest-neighbour topic, proven position, high commercial value. | claimed |
| 40 | how to check if chatgpt recommends your business in africa | AF — GEO diagnostic (Africa) | `gsc-evidenced` — `how-to-rank-on-chatgpt` holds 40 impressions; Africa-qualified cut ties it to `/ai-visibility-check`. | claimed |
| 41 | seo company accra ghana | GH — Ghana commercial | `gsc-evidenced` — Ghana ranks pos 7.0 already on 2 impressions. Commercial, direct fit to `/ai-seo/accra`. | claimed |
| 42 | why is my business not showing on google maps nigeria | N — Nigeria problem-aware | `serp-verified` — high-intent troubleshooting query, thin local competition, natural bridge to GBP work. | claimed |
| 43 | best seo agency in nigeria | N — Nigeria commercial (head) | `serp-verified` — contested by Clutch/TopSEOs directories plus local agencies. Hard but valuable; write as an honest comparative guide per skill B.8, not a self-promotion piece. | claimed |
| 44 | digital marketing vs seo for nigerian businesses | N — Nigeria comparison | `gsc-evidenced` — `seo vs google ads nigeria` already surfaces this domain at pos 31 on a single impression. Proven Nigerian demand shape. | claimed |
| 45 | how to rank on google in kenya | K — Kenya how-to | `needs-volume` — on-strategy, confirm with DataForSEO before writing. · engine pass 2026-11-05: no volume returned (ke/en) | candidate |
| 46 | seo for hotels in kenya | K — Kenya × tourism | `needs-volume` — confirm with DataForSEO. · engine pass 2026-11-05: no volume returned (ke/en) | candidate |
| 47 | comment apparaître sur google maps au cameroun | CM — Cameroon FR local | `needs-volume` — confirm with DataForSEO. **French.** · engine pass 2026-11-05: no volume returned (cm/fr) | candidate |
| 48 | seo agency johannesburg pricing | ZA — South Africa commercial | `needs-volume` — hardest market on the list; confirm volume and expect a long runway. | candidate |
| 49 | agence marketing digital douala | CM — Cameroon FR commercial | engine-verified 2026-11-05 · cm/fr · SV 10 · CI n/a · SERP MODERATE 36.5 — page one is small Douala agencies (sabmadigital, maligah) plus Sortlist, no authority domains; angle is when a Douala business needs a full digital-marketing agency versus a search specialist, which `agence-seo-cameroun` does not cover. Fits `/ai-seo/douala`. **Write in French.** | claimed |
| 50 | marketing agencies in nairobi | K — Kenya commercial | engine-verified 2026-11-05 · ke/en · SV 170 · CI 5 · SERP EASY 30.6 — no authority domains on page one (designvillage, aquilaafrica, Facebook); angle is the types of Nairobi agency (full-service, ads, social, SEO/GEO) and which one a business actually needs. Secondary: `digital marketing agency nairobi` (SV 110 · CI 3 · SERP MODERATE 50.9). Fits `/ai-seo/nairobi`. | claimed |
| 51 | seo company in kenya | K — Kenya commercial | engine-verified 2026-11-05 · ke/en · SV 110 · CI 6 · SERP MODERATE 45.3 — page one is local agencies, no authority domains; angle is how to verify a Kenyan SEO company (who holds page one, registration, account ownership), not prices, which `seo-agency-nairobi-cost` already owns. Secondary: `best seo company in kenya` (SV 40 · CI 4 · SERP MODERATE 42.8). Fits `/ai-seo/nairobi`. | claimed |
| 63 | how to put your business on google maps in nigeria | N — Nigeria local / Maps setup | engine-verified 2026-11-09 · ng/en · "how do i put my business on google map" SV 210 CI 3 · "how do you put your business on google maps" SV 210 CI 3 · list/register/add variants SV 40–70 · `gsc-evidenced` — Maps is the site's biggest demand signal (6 of the top 10 queries, ~300 impressions, GSC 2026-11-09) and the Lagos Maps post is one of six pages earning clicks. Angle: **setup and verification** (create, claim, verify, Nigerian addresses without street numbers), distinct from the Lagos post's *ranking* angle and the not-showing troubleshooting post. Link both, plus `/ai-seo/lagos` and `/ai-seo/abuja`. Price in NGN. | claimed |
| 64 | créer sa fiche d'établissement google au cameroun | CM — Cameroon FR local / GBP | engine-verified 2026-11-09 · cm/fr · "fiche d'établissement google" SV 50 CI 3 · "fiche google my business" SV 20 · "google my business créer un compte" SV 20 · ~8 créer/fiche variants SV 10 · `gsc-evidenced` — `/ai-seo/douala` earns 2 clicks on 23 impressions (GSC 2026-11-09). Supersedes candidate row 47 (no volume for its wording). **Write in French.** Public example allowed: Niss Optique, Yaoundé (Google AI Overview names it first for "opticien mvog-ada yaounde", checked 2026-11-04) — public facts only. Link `/ai-seo/douala`, `referencement-naturel-douala`, `agence-seo-cameroun`. Price in XAF. | claimed |
| 71 | visibilité google pour opticien à douala | NICHE — clinics × Douala × FR | `serp-verified` 2026-11-17 (Firecrawl, cm) — page one is opticians themselves plus the ONOC register, a Scribd list and directories; **no agency or how-to content at all**, so the B2B angle is uncontested. Niche plan row (`afrishield-geo-plan` skill): vertical + city + French. **Write in French**, for the owner of a cabinet d'optique: why patients find the register and the directories before the cabinet, what Google and ChatGPT need to recommend one (fiche Google, avis, page par service, prix, horaires), in what order to fix it. Link `/ai-seo/douala`, `/ai-visibility-check`, `/blog/creer-sa-fiche-etablissement-google-au-cameroun`, `/blog/referencement-naturel-douala`. Name no real cabinet and invent no figures. | claimed |
| 76 | visibilité ia pour espace de coworking à yaoundé | NICHE — coworking × Yaoundé × FR | `serp-verified` 2026-11-18 (Firecrawl, cm) — page one is the coworking spaces themselves (Coworkrz, Premier Bureau, Enovation Factory, Burocafé) plus Spaces; **no content written for the space owner**. Ben named this topic on 2026-11-18. **Write in French**, for the manager of a coworking space in Bastos, Biyem-Assi or the centre: how freelancers, NGOs and visiting teams now look for a desk (Google Maps, ChatGPT, WhatsApp), why the space with a complete fiche Google, published day and month prices and real photos gets the enquiry, and what an AI assistant needs to recommend one. XAF prices. Link `/ai-seo/yaounde`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 77 | ai visibility for opticians in lagos | NICHE — clinics × Lagos | `serp-verified` 2026-11-18 (Firecrawl, ng) — page one is the clinics' own sites (Vision Planet, Just Vision, Eye Foundation), the Lagos HEFAMAA registration page and one agency guide (Scalabu); light competition. Ben named this topic on 2026-11-18. Angle: what a Lagos optician or eye clinic in Ikeja, Lekki or Surulere needs so Google Maps and ChatGPT recommend it — GBP, HEFAMAA registration stated on the site, prices, service pages, reviews — and how that differs from what our Douala opticians post found. NGN prices. Link `/ai-seo/lagos`, `/blog/visibilite-google-opticien-douala`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 73 | seo for safari companies in tanzania | NICHE — hospitality × Arusha/Tanzania | `serp-verified` 2026-11-17 (Firecrawl, tz) — page one is small local agencies (Teknomira, Qodex, Colors) and one case study, no authority domains. Contested by locals, so do **not** write a generic safari-SEO guide. Angle: what our own audits found — cite `/blog/africa-safari-hotel-ai-visibility-index-2026` and its dataset (found by name, missing by need; reviews did not buy visibility; llms.txt by plugin) and turn it into the order of work for an Arusha or Moshi operator. Link `/for-safari-operators`, `/blog/how-to-get-a-safari-company-recommended-by-ai`. USD pricing. No `/ai-seo/arusha` page exists — do not link one. | claimed |
| 78 | hotel marketing in arusha: getting found on google and ai | NICHE — hospitality × Arusha | `serp-verified` 2026-11-18 (Firecrawl, tz) — page one is a few small local marketers (Recluma, Safari Insights, Las Advertising), a LinkedIn freelancer and a ResearchGate paper; moderate. Ben named this topic on 2026-11-18. Angle: Arusha hotels and lodges between the airport, Njiro and Usa River: guests who book a safari first and the bed second, OTA commission, and what our hospitality index found (found by name, missing by need). Must not restate row 73 (safari operators). Cite `/blog/africa-safari-hotel-ai-visibility-index-2026`. USD prices. Link `/for-lodges-hotels`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. · Published 2026-11-26 as `/blog/hotel-marketing-in-arusha`. | claimed |
| 72 | marketing digital pour clinique au cameroun | NICHE — clinics × Cameroon × FR | `serp-verified` 2026-11-17 (Firecrawl, cm) — page one is France-based and international generic content (Bookimed, Guest Suite, Axecibles); nothing written for Cameroon. **Write in French.** Angle: what actually brings patients to a private clinic, dental or eye practice in Douala and Yaoundé — fiche Google, avis, WhatsApp as the booking line, being named by ChatGPT — versus what the French guides assume (Doctolib, paid ads budgets). XAF pricing. Link `/ai-seo/douala`, `/ai-visibility-check`, row 71's post once live. Name no real clinic and invent no figures. · Published 2026-11-27 as `/blog/marketing-digital-clinique-cameroun`. | claimed |
| 79 | coworking space marketing in nairobi: ai and google visibility | NICHE — coworking × Nairobi | `serp-verified` 2026-11-18 (Firecrawl, ke) — page one is the spaces (Nairobi Garage, iHub, Kofisi, Spaces) and generic US marketing guides (Nexudus, MoonClerk); **nothing written for a Nairobi operator**. Ben named this topic on 2026-11-18. Angle: Westlands, Kilimani and Upper Hill operators competing with Regus-class brands; how remote workers and visiting teams choose (Maps, ChatGPT, booking platforms), what to publish so an assistant recommends the space. KES prices. Link `/ai-seo/nairobi`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 80 | visibilité google pour opticien à yaoundé | NICHE — clinics × Yaoundé × FR | `serp-verified` 2026-11-18 (Firecrawl, cm) — page one is the ONOC register on Scribd, a few cabinets (Maison Optique, Isee) and a directory (Ayila'a), plus news of ~50 cabinets closed by the Centre governor's services. **Write in French.** Angle: in a market where unlicensed cabinets are being closed, showing the ONOC licence on the site and the fiche Google is a trust signal patients and AI can check. Must not restate row 71 (Douala): different city, different trust problem. Link `/ai-seo/yaounde`, `/blog/visibilite-google-opticien-douala`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed 2026-12-01 → `/blog/visibilite-google-opticien-yaounde` |
| 74 | hotel marketing in zanzibar for direct bookings | NICHE — hospitality × Zanzibar | `serp-verified` 2026-11-17 (Firecrawl, tz) — page one is hotels' own offer pages, one Nairobi agency page, a LinkedIn freelancer and a Tanzanian hotel-SEO post; moderate. Angle: the boutique hotel that pays commission on guests who searched for it by name — direct-booking mechanics, then AI visibility. Cite `/blog/how-to-reduce-ota-commission` and the index post. Link `/for-lodges-hotels`. USD pricing. | claimed 2026-12-03 → `/blog/hotel-marketing-in-zanzibar` |
| 81 | espace de coworking à douala : être trouvé sur google et chatgpt | NICHE — coworking × Douala × FR | `serp-verified` 2026-11-18 (Firecrawl, cm) — page one is Spaces, Regus, two listing sites (Workin, Coworkbooking) and the spaces' social pages (Smartwork, Global Bush, WeTech); no owner-facing content. **Write in French.** Angle: Akwa, Bonapriso and Ndokoti spaces up against Regus and Spaces in the same results; the listing sites rank above the spaces' own pages. Must not restate row 76 (Yaoundé): Douala's buyers are traders and port-linked firms. Link `/ai-seo/douala`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. · **published 2026-12-04** as `/blog/espace-coworking-douala-google-chatgpt` (SERP re-read 2026-12-04). | claimed |
| 82 | visibilité google pour cabinet dentaire à douala | NICHE — clinics (dentists) × Douala × FR | `serp-verified` 2026-11-26 (Firecrawl, cm) — page one is the cabinets themselves (Shine Dental Clinic, Gloria, Mages du Sourire, L'Hibiscus, Shekina), a booking directory (yesrdv), one software vendor's blog post (Kolonell) and Instagram/Facebook pages; **no agency or how-to content written for the dentist**. **Write in French**, for the owner of a cabinet dentaire in Bonapriso, Akwa or Bonamoussadi: why a patient in pain lands on the directory or a rival's fiche Google before the cabinet's own site, what Google and ChatGPT need to recommend a dentist (fiche Google complète, avis, une page par soin avec fourchette de prix, horaires et urgences, WhatsApp comme ligne de rendez-vous), in what order to fix it. Must not restate row 71 (opticiens Douala): different vertical, urgent-care search behaviour. XAF prices. Link `/ai-seo/douala`, `/blog/visibilite-google-opticien-douala`, `/blog/creer-sa-fiche-etablissement-google-au-cameroun`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed 2026-12-07 → `/blog/visibilite-google-cabinet-dentaire-douala` |
| 70 | clinic ai visibility index cameroon — opticians in douala and yaoundé | NICHE — clinics × own data | Prepared 2026-11-26 on branch research/indice-visibilite-ia-opticiens-cameroun-2026 for the 1 Dec release. **Interactive session only — the routine must not write this.** Source data is the 12 Nov 2026 optician scan (31 practices, real ChatGPT answers and Google Maps ranks) held in the prospecting engine, which is operational and unpublished. Needs anonymising and a fresh scan first: the scans go stale after 2–3 weeks. Second edition of the Africa AI Visibility Index series. | claimed |
| 75 | seo for dentists in lagos | NICHE — clinics × Lagos | `serp-verified` 2026-11-17 (Firecrawl, ng) — **contested**: Krestel Digital, Awele SEO, Scalabu, Oxgital and a MOVO-X dental-Lagos page already hold page one, and AfriShield has no Nigerian clinic proof yet. Held until there is a Lagos clinic audit or scan to write from. | candidate |
| 52 | seo consultant kenya | K — Kenya decision | engine-verified 2026-11-05 · ke/en · SV 10 · CI 1 · SERP MODERATE 45.8 — freelance consultant versus agency in Kenya, a decision no live post covers. Fits `/ai-seo/nairobi`. · **held 2026-11-18** — Ben: the blog writes vertical × city × AI visibility only; this row names no vertical. Not retired; may return if the niche rule is lifted. | held |
| 66 | how to rank on google maps in abuja | N — Abuja local / Maps | `gsc-evidenced` — localizes the Lagos Maps post, which earns clicks (GSC 2026-11-09). Engine pass 2026-11-09 (ng/en) found "seo company in abuja" SV 10 CI 0 and no Abuja Maps volume. Same keyword as row 55 on the unmerged `queue/topup-2026-11-08` branch — if that branch is merged, drop row 55. Link `/ai-seo/abuja`, the Lagos post and row 63. Abuja districts (Wuse, Garki, Maitama). Price in NGN. · **held 2026-11-18** — Ben: the blog writes vertical × city × AI visibility only; this row names no vertical. Not retired; may return if the niche rule is lifted. | held |
| 65 | référencement naturel yaoundé | CM — Cameroon FR commercial | `gsc-evidenced` (sibling) — engine pass 2026-11-09 (cm/fr) returned no volume for Yaoundé seeds, but the Douala French pages are the site's best performers and Cameroon is the priority market (rule 3). Second-city cut of row 36. **Write in French.** Angle must differ from `referencement-naturel-douala`: Yaoundé districts (Bastos, Mvog-Ada, Essos), administration/clinic/school buyers. No `/ai-seo/yaounde` page exists — link `/ai-seo/douala` and say so plainly. · **held 2026-11-18** — Ben: the blog writes vertical × city × AI visibility only; this row names no vertical. Not retired; may return if the niche rule is lifted. | held |
| 53 | seo services in kenya | K — Kenya commercial (head) | engine-verified 2026-11-05 · ke/en · SV 390 · CI 2 · SERP MODERATE 54.2 — highest-volume African-qualified term found so far; hardest row added, so it goes last. Angle is what each service line contains and which Kenyan business needs which, linking to `seo-agency-nairobi-cost` for prices. Secondaries: `seo services kenya` (SV 390 · CI 2), `seo services in nairobi` (SV 70 · CI 1 · SERP MODERATE 45.8). Fits `/ai-seo/nairobi`. · **held 2026-11-18** — Ben: the blog writes vertical × city × AI visibility only; this row names no vertical. Not retired; may return if the niche rule is lifted. | held |
| 67 | ai seo vs traditional seo for african businesses | AF — comparison (Africa) | `gsc-evidenced` — generic parent `/blog/ai-seo-vs-traditional-seo` took 110 impressions and 0 clicks; query "ai seo vs traditional seo" 43 impressions (GSC 2026-11-09). Localize-the-proven-performer rule. Must not restate the generic post: African search behaviour (WhatsApp, mobile, ChatGPT use, thin local content), costs in NGN/KES/XAF. Link the generic post both ways. Volume unverified. · **held 2026-11-18** — Ben: the blog writes vertical × city × AI visibility only; this row names no vertical. Not retired; may return if the niche rule is lifted. | held |
| 68 | seo company in tanzania | TZ — Tanzania commercial (Dar es Salaam) | `needs-volume` — added 2026-11-12 on Ben's instruction to cover Tanzania; keyword-engine pass failed (Apify token rejected, no spend) and the free Trends fallback returned no data. Confirm tz/en volume before writing. No `/ai-seo/dar-es-salaam` page exists yet. | candidate |
| 69 | how to get my business on google maps south africa | ZA — South Africa local / Maps | `needs-volume` + `gsc-evidenced` (sibling) — localizes the Google Maps topic, the site's biggest demand signal; South Africa showed 51 impressions in GSC (12 Nov). Engine pass failed 2026-11-12 (Apify token rejected). Link `/ai-seo/johannesburg`. | candidate |
| 83 | coworking space marketing in lagos: ai and google visibility | NICHE — coworking × Lagos | `serp-verified` 2026-11-26 (Firecrawl, ng) — page one is Spaces, listing sites (Coworker, Hubble, Instant Offices, a Certaspace list), a Startup Guide roundup and a few spaces' own pages (989 Workspaces, Zahari, Venia Hub) plus Instagram; **nothing written for a Lagos operator**. Angle: independent spaces in Lekki, Victoria Island and Yaba ranking below the listing sites that send them leads; Lagos members choose on power backup and internet uptime, so publishing those facts plainly is what lets Maps, ChatGPT and the listing sites recommend the space. Must not restate row 79 (Nairobi) or row 81 (Douala). NGN prices. Link `/ai-seo/lagos`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed 2026-12-12 → `/blog/coworking-space-marketing-in-lagos` |
| 84 | ai visibility for eye clinics in nairobi | NICHE — clinics × Nairobi | `serp-verified` 2026-11-26 (Firecrawl, ke) — page one is eye hospitals' own sites (Westlands Laser Eye, Dr Agarwal's Nairobi branch, City Eye Hospital, Healing Tree, Luton Hospital), one independent optician (Optreen) and Facebook/Instagram/LinkedIn posts; **no content written for the clinic owner**. Angle: an independent optician or eye clinic in Kilimani, Westlands or Upper Hill competing with hospital groups for the same "eye clinic Nairobi" answer; what Google Maps and ChatGPT need to recommend a smaller practice (GBP, licence and registration stated on the site, prices, a page per service, reviews). Must not restate row 77 (Lagos opticians): different city, chain-versus-independent problem. KES prices. Link `/ai-seo/nairobi`, `/blog/ai-visibility-for-opticians-in-lagos`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed 2026-12-13 → `/blog/ai-visibility-for-eye-clinics-in-nairobi` |
| 85 | hotel marketing in lagos: getting found on google and ai | NICHE — hospitality × Lagos | `serp-verified` 2026-11-26 (Firecrawl, ng) — page one is small Nigerian consultancies' generic guides (V3 Design, Crowning Point, RAJ Consulting), a jobs board, a training-course page, a Lagos State news item, a hospitality listicle and one Agoda city page at #9; moderate, and **no page covers AI visibility**. Angle: business-travel hotels in Victoria Island, Ikoyi and Ikeja near the airport, whose guests ask Google or ChatGPT for a hotel near a meeting or a flight, and what our hospitality index found (found by name, missing by need). Must not restate row 78 (Arusha leisure) or row 74 (Zanzibar direct bookings). Cite `/blog/africa-safari-hotel-ai-visibility-index-2026`. NGN prices. Link `/for-lodges-hotels`, `/ai-seo/lagos`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 86 | visibilité google pour cabinet dentaire à yaoundé | NICHE — clinics (dentists) × Yaoundé × FR | `serp-verified` 2026-12-03 (Firecrawl, cm) — page one is the cabinets themselves (a Google Maps listing, La Couronne, Baden Dental Care, Vallée Bastos), five directories (PharmaCare, Dentist237, yesrdv, MonDocteur237, StarOfService) and a Facebook page; **no agency or how-to content written for the dentist**. **Write in French**, for the owner of a cabinet dentaire in Bastos, Essos, Mvog-Beti or Odza: in Yaoundé the directories already publish each cabinet's quartier, opening hours and consultation fee, so patients compare there first; the cabinet whose own site and fiche Google leave those facts out loses the patient to the directory listing, and an AI assistant has nothing to quote. Order of work: fiche Google complète, horaires et tarif de consultation publiés, une page par soin, avis, WhatsApp comme ligne de rendez-vous. Must not restate row 82 (Douala dentists, urgent-care search) or row 80 (Yaoundé opticians, licence trust): different vertical, directory-comparison problem. Any fee range quoted from a directory is cited to that directory and re-checked on the day of writing. XAF prices. Link `/ai-seo/yaounde`, `/blog/visibilite-google-opticien-yaounde`, `/blog/creer-sa-fiche-etablissement-google-au-cameroun`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed 2026-12-14 → `/blog/visibilite-google-cabinet-dentaire-yaounde` (pre-check said ADD-FAQ to the Douala dentist post; overruled: different city and directory-price angle) |
| 87 | ai visibility for eye clinics in arusha | NICHE — clinics × Arusha | `serp-verified` 2026-12-03 (Firecrawl, tz) — page one is a Google Maps listing, the Ministry of Health facility register (HFR portal, twice), one hospital's eye-clinic page (Arusha City Hospital), a Dar es Salaam directory listing and Facebook and Instagram posts; **no agency or how-to content at all**. Angle: an independent eye clinic or optician in Arusha (Njiro, Kaloleni, the town centre) whose main online presence is Instagram reels, while the government facility register outranks its own site; patients include residents, expats and safari-season visitors who ask Google Maps or ChatGPT for an eye clinic in English. What an assistant needs to recommend the clinic: GBP, registration stated on the site matching the register, services and prices, opening hours, reviews. Must not restate row 84 (Nairobi, chain versus independent) or row 77 (Lagos opticians): different market, register-and-Instagram problem. TZS prices (USD where tourists pay in USD). No `/ai-seo/arusha` page exists — do not link one. Link `/blog/visibilite-google-opticien-douala`, `/blog/indice-visibilite-ia-opticiens-cameroun-2026` as AfriShield's own optician data. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 88 | visibilité google et ia pour hôtel à yaoundé | NICHE — hospitality × Yaoundé × FR | `serp-verified` 2026-12-03 (Firecrawl, cm) — page one is small local agencies' service pages and guides (SLIM BIZ, Tenet, OverBrand, helloSEM, Nevomaster, NTAS, Estuaire Services, Vitrine Web), one Moroccan Google Ads agency and The African Hotelier; no authority domain, moderate, and **no page covers AI assistants for a Yaoundé hotel**. **Write in French.** Angle: Yaoundé's hotel guest is a business traveller (ministries, embassies, international organisations, conferences, NGO missions) often booked by an assistant or a secretary over WhatsApp, who asks Google or ChatGPT for a hotel near a ministry or in Bastos; what the hotel must publish (fiche Google, tarifs, distance aux institutions, salles de réunion, facturation entreprise) so an assistant names it. Cite `/blog/africa-safari-hotel-ai-visibility-index-2026` (found by name, missing by need). Must not restate row 85 (Lagos business hotels): different city, administrative-capital buyer, French. Checked Douala the same day: page one is entirely OTAs (TripAdvisor, Booking, Agoda), so a Douala hotel row was not added. XAF prices. Link `/ai-seo/yaounde`, `/for-lodges-hotels`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 89 | coworking space marketing in zanzibar: getting found on google and ai | NICHE — coworking × Zanzibar | `serp-verified` 2026-12-12 (Firecrawl, tz) — page one is the spaces' own pages (a Kendwa beach cowork, a Paje hotel's cowork, a Paje listing on Coworker), Spaces, three Facebook digital-nomad group threads, a LinkedIn profile, one Tanzanian agency's generic ranking tips and one US coworking-SEO guide; no authority domain and **nothing written for a Zanzibar operator**. Angle: Zanzibar's coworking buyer is a digital nomad or remote worker on a 2–8 week stay in Paje, Jambiani, Kendwa or Stone Town who asks ChatGPT or a Facebook nomad group for "coworking with fast wifi", and many spaces sit inside a hotel or guesthouse whose own site never mentions the desk; what to publish (measured internet speed, backup power, day/week/month prices, opening hours, a fiche Google of its own) so an assistant and the listing sites recommend it. Must not restate row 79 (Nairobi operators against Regus-class brands), row 81 (Douala) or row 83 (Lagos): different buyer, a tourism-island market. Prices in USD, which nomads pay, with TZS where locals pay. No `/ai-seo/zanzibar` page exists — do not link one. Link `/blog/coworking-space-marketing-in-nairobi`, `/blog/hotel-marketing-in-zanzibar`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 90 | ai visibility for dental clinics in arusha | NICHE — clinics (dentists) × Arusha | `serp-verified` 2026-12-12 (Firecrawl, tz) — page one is foreign agencies' generic dental-marketing pages (a South African, a European, an Australian and a Spanish one), Instagram and Facebook agency posts, one Arusha clinic's own site, a jobs listing for a marketing role at an Arusha dental clinic and a LinkedIn top-content page; no authority domain and **nothing written for an Arusha dentist**. Angle: an Arusha dental practice serves residents, the expat and NGO community and safari-season visitors with a broken tooth or a crown that came loose, who ask Google Maps or ChatGPT in English for an emergency dentist; what an assistant needs to recommend the practice (GBP, registration stated on the site, emergency hours, a page per treatment with a price range, reviews, WhatsApp as the booking line). Must not restate row 87 (Arusha eye clinics, register-and-Instagram problem) or rows 82/86 (Douala and Yaoundé dentists, French): different vertical or market, visitor-emergency search. TZS prices, USD where visitors pay in USD. No `/ai-seo/arusha` page exists — do not link one. Link `/blog/visibilite-google-cabinet-dentaire-douala` as AfriShield's earlier dentist post and row 87's post once live. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 91 | coworking space marketing in arusha: ai and google visibility | NICHE — coworking × Arusha | `serp-verified` 2026-12-12 (Firecrawl, tz) — page one is the spaces' own Facebook and Instagram posts, a foundation-run hub's page, a Coworker listing, Spaces, an Instant Offices listing and a nomad café directory; no authority domain and **no owner-facing content at all**. Angle: Arusha's desk buyers are NGO and international-organisation staff, safari-company back offices and conference visitors (the town hosts regional conferences), and several local spaces reach page one only through their Instagram and Facebook posts, so the listing sites and Spaces rank above them; what to publish (location relative to the conference centre and the town centre, meeting-room rates, backup power and internet, a fiche Google) so Maps, ChatGPT and the listing sites name the space. Must not restate row 89 (Zanzibar nomads) or row 79 (Nairobi): different buyer, conference-and-NGO town. TZS prices, USD for international organisations. No `/ai-seo/arusha` page exists — do not link one. Link `/blog/coworking-space-marketing-in-nairobi`, row 89's post once live. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 92 | ai visibility for eye clinics in kampala | NICHE — clinics × Kampala | `serp-verified` 2026-12-17 (Firecrawl, ug) — page one is almost entirely Facebook: clinics' own pages, posts in buy-and-sell groups such as "Marketing Place Uganda" and a "Kampala Uganda" group (free eye-test and cataract-surgery offers), plus a for-sale street directory, a doctor-search listing and an eye-health magazine page; no authority domain and **no agency or how-to content at all**. Distinct Kampala angle: eye clinics and opticians in Kampala advertise mainly through Facebook group posts that Google indexes but an AI assistant cannot verify, and several mention paying with a medical insurance card; what the clinic must publish on a page it owns (GBP, registration, services and prices, which insurers it accepts, opening hours, reviews) so Google Maps and ChatGPT can name it. Must not restate row 84 (Nairobi, chain versus independent) or row 87 (Arusha, register-and-Instagram problem): different market, Facebook-groups-and-insurance problem. UGX prices. No `/ai-seo/kampala` page exists — do not link one. Link `/blog/ai-visibility-for-eye-clinics-in-nairobi`, `/blog/indice-visibilite-ia-opticiens-cameroun-2026` as AfriShield's own optician data. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 93 | hotel marketing in accra: getting found on google and ai | NICHE — hospitality × Accra | `serp-verified` 2026-12-17 (Firecrawl, gh) — page one is Ghana Tourism Authority news about AI and digital tourism (a World Tourism Day summit, a "Visit Ghana" single-window app item), Facebook posts and groups, a Ghana Tourism Development Company event video and one Nigerian agency's generic "AI for African tourism" post; no authority domain and **no page written for an Accra hotel owner**. Distinct Accra angle: the national tourism bodies are building their own digital and AI-driven discovery, and many of Accra's guests are diaspora and returning visitors who plan from abroad and ask Google or ChatGPT for a hotel by neighbourhood (Osu, Airport Residential, East Legon, Cantonments); what the hotel must publish (fiche Google, rates in GHS and USD, distance to the airport and event venues, what the room includes) so an assistant and the national listings name it. Cite `/blog/africa-safari-hotel-ai-visibility-index-2026` (found by name, missing by need). Any tourism-authority programme is described only from its own published source, re-checked on the day of writing. Must not restate row 85 (Lagos business hotels) or row 88 (Yaoundé, French): different market and buyer. GHS prices, USD where guests pay in USD. Link `/ai-seo/accra`, `/for-lodges-hotels`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 94 | coworking space marketing in kampala: ai and google visibility | NICHE — coworking × Kampala | `serp-verified` 2026-12-17 (Firecrawl, ug) — page one is office directories (servicedoffice.com four times, yellow.ug, a webscout listing, coworkbooking), one Ugandan blog on the coworking trend, a Facebook page and an Instagram reel; no authority domain and **no owner-facing content**. Distinct Kampala angle: the directories that hold page one route enquiries to their own call centres (one lists a UK number), so a local space in Kololo, Kamwokya, Ntinda or Bugolobi loses the call to the listing that describes it; what to publish on its own site and fiche Google (day/week/month prices, power backup and internet, meeting rooms, parking) so Maps, ChatGPT and the directories name and link the space itself. Must not restate row 79 (Nairobi operators against Regus-class brands), row 83 (Lagos) or row 91 (Arusha conference-and-NGO town): directory-capture problem. UGX prices, USD for international organisations. No `/ai-seo/kampala` page exists — do not link one. Link `/blog/coworking-space-marketing-in-nairobi`, `/blog/coworking-space-marketing-in-lagos`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 95 | gorilla trekking tour operators in kampala: getting recommended by ai | NICHE — hospitality (safari operators) × Kampala | `serp-verified` 2026-12-17 (Firecrawl, ug) — page one is Facebook travel-group posts, a TripManga supplier listing, one operator's "best gorilla trekking companies in Uganda" list on its own domain, a few Kampala operators' tour pages, a chatbot vendor's page for Ugandan safari operators and an operator's "choosing the best tour operator" post; no authority domain and **nothing written about how an operator gets named by an AI assistant**. Distinct Kampala angle: Uganda's trekking buyer books a permit-dependent trip (Bwindi, Mgahinga) from abroad and asks ChatGPT for a trustworthy gorilla trekking company; page one is operators ranking each other's listicles, so the assistant has no neutral source. What an operator must publish (registration and association membership, how permits are secured and what happens if one is not, an itinerary page per trip with days, parks and an itemised price, detailed reviews) so the assistant can verify it. Must not restate `/blog/how-to-get-a-safari-company-recommended-by-ai` (Kenyan operators, TRA and KATO) or row 73 (Tanzania safari SEO): different country, permit-led product. Permit and trip prices only from the issuing authority's own published page, dated; USD. No `/ai-seo/kampala` page exists — do not link one. Link `/blog/how-to-get-a-safari-company-recommended-by-ai`, `/for-safari-operators`, `/blog/africa-safari-hotel-ai-visibility-index-2026` (the pilot index includes one Ugandan property, anonymised). Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 96 | visibilité google pour maternité et clinique d’accouchement à yaoundé | NICHE — clinics (maternity) × Yaoundé × FR | `serp-verified` 2026-12-23 (Firecrawl, cm) — page one is almost entirely Facebook: four posts in mothers’ groups asking which clinic to give birth in, one group post about the Hôpital Central’s flat rate, an equipment seller, a clinic’s own price post, a health-news page, plus one gynaecology practice’s Instagram and a French perinatal network; no authority domain and **nothing written for the clinic owner**. **Write in French.** Distinct angle: the recommendation is made in mothers’ Facebook groups, by neighbourhood (Mendong, Omnisports, Nkoabang, Ekié), so the clinic is chosen in a place Google and ChatGPT read poorly; what the clinic must publish on its own site and fiche Google (quartier, suivi de grossesse, what the delivery package includes, night and weekend cover, visiting rules, reviews asked of every family) so an assistant can name it. Pre-check said ADD-FAQ to `/blog/marketing-digital-clinique-cameroun`; overruled: that post is national and says nothing about maternity. Must not restate it, nor row QC5 of the Q&A queue (how to present a delivery package price). Any public-hospital tariff only from an official or dated press source opened on the day. No medical advice. XAF prices. Link `/ai-seo/yaounde`, `/blog/marketing-digital-clinique-cameroun`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 97 | kilimanjaro tour operators in arusha: getting recommended by ai | NICHE — hospitality (trekking operators) × Arusha | `serp-verified` 2026-12-23 (Firecrawl, tz) — page one is Facebook groups where travellers ask for a good Kilimanjaro agency (one post asks what ChatGPT recommends in Arusha), operators’ own Facebook posts and two operators’ blog posts praising themselves; the one authority page, Britannica on artificial intelligence, is off topic. **Nothing explains how a climbing operator gets named by an AI assistant.** Distinct angle: a climber buys safety, not scenery, so the facts an assistant can check are different: guide qualifications, acclimatisation days per route, how a summit success rate is counted and over what period, porter treatment, what happens in an evacuation, an itemised price. Many operators publish a success rate without a method; say how to publish one honestly. Must not restate `/blog/seo-for-safari-companies-in-tanzania` (search phrases and trip pages) or row 95 (permit-led gorilla trips). Park fees and rules only from the Tanzania National Parks Authority’s own published page, dated; USD and TZS. No `/ai-seo/arusha` page exists, do not link one. Link `/for-safari-operators`, `/blog/how-to-get-a-safari-company-recommended-by-ai`, `/blog/africa-safari-hotel-ai-visibility-index-2026`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | claimed |
| 98 | ai visibility for eye clinics in accra | NICHE — clinics × Accra | `serp-verified` 2026-12-23 (Firecrawl, gh) — page one is social posts: clinics’ and equipment sellers’ Instagram and Facebook, eye-screening campaigns, and one arXiv survey on generative engines; no authority domain on the topic and **no page written for an Accra eye clinic owner**. Distinct Accra angle: clinics publish their opening days, phone numbers and locations inside Instagram captions, where a patient searching by neighbourhood does not find them; move those facts to a page and the Google profile (days the optometrist is in, eye-test price in cedis, frames and lens lead time, insurers accepted, landmark directions in Labone, Laterbiokorshie or Spintex). Regulator, licence and advertising rules for optometry in Ghana only from the regulator’s own published source, opened on the day; if none is found, say so. Must not restate row 92 (Kampala, insurance question), row 87 (Arusha, register) or row 84 (Nairobi). Prices in cedis only: Bank of Ghana notice BG/GOV/SEC/2025/26. Link `/ai-seo/accra`, `/blog/ai-visibility-for-eye-clinics-in-kampala`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | queued |
| 99 | visibilité google pour cabinet d’ophtalmologie à douala | NICHE — clinics (ophthalmology) × Douala × FR | `serp-verified` 2026-12-23 (Firecrawl, cm) — page one is directories (DoualaTour four times, Yandex Maps twice, one emergency directory), two eye clinics’ Facebook pages and a Swiss centre; no authority domain and **no content written for the ophthalmologist**. **Write in French.** Distinct angle: the patient does not know the difference between an opticien and an ophtalmologue, and the directories list both under the same heading; the cabinet has to state what it treats (consultation, cataracte, glaucome, enfant), who refers to it, the price of a consultation or how to ask, and which days the doctor is present, so Google and ChatGPT stop sending its patients to an optician. Must not restate `/blog/visibilite-google-opticien-douala` (opticians) or `/blog/visibilite-google-cabinet-dentaire-douala` (urgent pain): this is a specialist, referral-led consultation. Rules on medical advertising only from the Ordre’s or ministry’s own text, opened on the day. No medical advice. XAF prices. Link `/ai-seo/douala`, `/blog/visibilite-google-opticien-douala`, `/blog/indice-visibilite-ia-opticiens-cameroun-2026`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | queued |
| 100 | tour operator marketing in zanzibar: google and ai visibility | NICHE — hospitality (tour operators) × Zanzibar | `serp-verified` 2026-12-23 (Firecrawl, tz) — page one is a Facebook group post asking how to list Zanzibar tour guides on Google without verified addresses, two pages by one local agency (a buyer guide and a Google profile guide), a training course, our own Tanzania safari SEO post at 6, a post on operators using AI for replies and an empty Tanzania tourism-board endpoint; moderate, and **nobody answers the address question**. Distinct angle: many island operators sell day trips with a phone and a meeting point, not an office, and streets often have no name; how Google treats a business that serves customers away from an address (its own help pages, opened on the day), and what to publish per excursion (pick-up area, tide or season, duration, group size, price, what is included) so ChatGPT can name the operator instead of a booking platform. Must not restate row 74 (Zanzibar hotels, direct bookings) or row 73 (mainland safaris). Licensing only from the Zanzibar Commission for Tourism’s own page. USD and TZS. No `/ai-seo/zanzibar` page exists, do not link one. Link `/for-tourism-hospitality`, `/blog/hotel-marketing-in-zanzibar`, `/blog/seo-for-safari-companies-in-tanzania`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | queued |
| 101 | ai visibility for fertility clinics in lagos | NICHE — clinics (fertility) × Lagos | `serp-verified` 2026-12-23 (Firecrawl, ng) — page one is foreign agencies’ generic fertility-marketing pages and videos, one guide to Google Ads policy for fertility clinics, one Instagram reel and a single Lagos clinic’s own “best fertility clinic in Lagos” page; no authority domain on the topic and **nothing written for a Lagos clinic owner**. Distinct angle: this patient searches in private, compares for months and asks an assistant what they will not ask a relative; the clinic that explains its costs, its method for counting success rates, who the specialists are and how a first visit stays confidential gives ChatGPT something to cite, while “best clinic” pages do not. Success rates only with their method and period, never invented; no promise of pregnancy; no medical advice; respectful tone, humor at the industry only and lighter than usual. Check Google’s own healthcare advertising policy page for Nigeria on the day. Must not restate row 77 (Lagos opticians). NGN prices. Link `/ai-seo/lagos`, `/blog/ai-visibility-for-opticians-in-lagos`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | queued |
| 102 | ai visibility for dental clinics in accra | NICHE — clinics (dentists) × Accra | `serp-verified` 2026-12-23 (Firecrawl, gh) — page one is Facebook posts (clinics’ own, marketing vendors’), two generic foreign vendor pages, an agency’s Accra AI-search service page, a foreign agency’s dental AI-search post and a scoring tool’s page for dentists in Sekondi-Takoradi; no authority domain, moderate, and **no guide written for an Accra dentist**. Distinct Accra angle: page one is paid praise (“best dental clinic in Accra” posts) and automated scores, neither of which a patient or an assistant can verify; what can be verified is the registration, the treatment list with cedi prices or price factors, branch locations and dated reviews. Must not restate row 90 (Arusha, crowns and visitor prices), rows 82 and 86 (Cameroon, French) or the Accra eye-clinic row above. Registration rules only from the Ghana Medical and Dental Council’s own source, opened on the day. Prices in cedis only: Bank of Ghana notice BG/GOV/SEC/2025/26. Link `/ai-seo/accra`, `/blog/ai-visibility-for-dental-clinics-in-arusha`. Link `/research` and `/ai-visibility-check`. Name no real business and invent no figures; illustrative examples are labelled composites. | queued |
| 103 | ai visibility for pharmacies in lagos | NICHE — pharmacies × Lagos | candidate - verify volume (DataForSEO) | queued |
| 104 | visibilité google pour pharmacie à douala | NICHE — pharmacies × Douala × FR | candidate - verify volume (DataForSEO) | queued |
| 105 | seo for real estate agents in nairobi | NICHE — real estate × Nairobi | candidate - verify volume (DataForSEO) | queued |
| 106 | ai visibility for law firms in accra | NICHE — legal services × Accra | candidate - verify volume (DataForSEO) | queued |
| 107 | how to get a driving school found on google in lagos | NICHE — driving schools × Lagos | candidate - verify volume (DataForSEO) | queued |
| 108 | seo for veterinary clinics in nairobi | NICHE — veterinary × Nairobi | candidate - verify volume (DataForSEO) | queued |
| 109 | visibilité google pour agence immobilière à yaoundé | NICHE — real estate × Yaoundé × FR | candidate - verify volume (DataForSEO) | queued |
| 110 | ai visibility for gyms and fitness studios in accra | NICHE — fitness × Accra | candidate - verify volume (DataForSEO) | queued |
| 111 | seo for wedding and event planners in lagos | NICHE — event planners × Lagos | candidate - verify volume (DataForSEO) | queued |
| 112 | ai visibility for furniture stores in nairobi | NICHE — furniture retail × Nairobi | candidate - verify volume (DataForSEO) | queued |

> **Queue top-up 2026-12-27 (queue-keeper, automated weekly run).** Audit found 5
> `queued` rows (98–102), below the 6-row floor. No DataForSEO access in this
> routine, so no volume is claimed for any row below — added as `candidate` for
> a human/keyword-engine pass. Added 10 new candidates (rows 103–112) in verticals
> not yet touched anywhere in the queue, `used-keywords.md` or `lib/posts.ts`
> (pharmacies, real estate, law firms, driving schools, veterinary clinics,
> fitness studios, wedding/event planners, furniture retail), across Lagos,
> Nairobi, Accra, Douala and Yaoundé, two in French. Checked against every live
> post title/description and every row in this file and in `used-keywords.md`
> for duplication before adding — none overlap an existing angle. **Do not
> mark these `vetted`** — a DataForSEO or keyword-engine volume/intent pass is
> required first.

> **Top-up 2026-12-23 (requested by Ben).** Rows 96–102 added from Firecrawl SERP reads (no volume claimed). No paid engine pass: the last one was 2026-12-12, so the next is allowed from 2026-12-26; DataForSEO returned no balance information. Six of the seven passed `brief-precheck.mjs` with WRITE; row 96 was overruled, reason in the row. SERPs checked and not added: dentists in Lagos (row 75 stays `candidate`; a Nigerian dental-SEO page is still on page one and there is no Lagos clinic audit yet), dentists and private clinics in Kampala (agencies hold the first results with exact-city service pages), hotels in Nairobi (no angle that Lagos does not already cover), hotels in Douala (add to the Yaoundé hotel post instead), furnished apartments in Douala (all booking platforms, fails the gate), safari lodges in Arusha (our own Arusha hotel post already ranks first), private clinics in Arusha and physiotherapy in Nairobi and Douala (pre-check: near-duplicates of live clinic posts).

> **Top-up 2026-12-17.** Rows 92–95 added from Firecrawl SERP reads (no volume claimed). No paid engine pass: the last one (`afrishield-topup-2026-12-12-cm`) is under 14 days old, so the next is allowed from 2026-12-26; DataForSEO's balance is below zero. All four passed `brief-precheck.mjs` with WRITE. SERPs checked and not added: private clinics in Douala (near-duplicate of row 72, published as `/blog/marketing-digital-clinique-cameroun`), safari companies in Nairobi (near-duplicate of the live Kenyan safari-operator post), opticians and dentists in Zanzibar (same register-and-Instagram and visitor-emergency angles as rows 87 and 90), private hospitals in Lagos and private clinics in Nairobi (local agencies already publish hospital and clinic SEO pages), coworking in Accra (Regus, Spaces and listing sites; same angle as row 79), coworking and hotels in Buea (no Buea results on page one). No French row was found this week.

> **Top-up 2026-12-12.** Rows 89–91 added from Firecrawl SERP reads (no volume claimed). The Apify token answered again this run (HTTP 200); one keyword-engine pass ran for Cameroon/French (`afrishield-topup-2026-12-12-cm`) and returned volume only for topics the queue already covers (`marketing clinique dentaire`, `marketing optique`, `référencement hôtel`, SV 10 each, cm/fr), so it added no row. SERPs checked and not added: dentists in Nairobi (Kenyan agencies already publish dental-SEO and clinic AI-visibility pages), hotels in Nairobi (Google's own domains on page one), private clinics in Yaoundé (one agency holds #1 and #2 with this exact topic; near-duplicate of row 72), hotels in Kampala (no Kampala results, only international guides and Cvent).

> **Niche-only from 2026-11-18 (Ben).** The blog now writes only vertical × city × AI visibility: opticians and clinics, hotels and lodges, coworking spaces, in Douala, Yaoundé, Lagos, Nairobi, Arusha and Zanzibar. Rows 76–81 added and the niche block re-ordered to mix verticals and languages. The general Africa rows 52, 66, 65, 53 and 67 are set to `held`, which the poster skips like `candidate`. Coworking joined the verticals the same day.

> **Niche rows 70–75 added 2026-11-17 (Ben: niche down to clinics and hospitality).** They sit ahead of row 52 so the poster takes them first; the Africa-commercial rows 52, 66, 65, 53 and 67 stay queued behind them and are not retired. Selection rule and the full plan: the `afrishield-geo-plan` skill at `02 Services ai seo/.claude/skills/afrishield-geo-plan/SKILL.md`. No clinic money page exists yet, so clinic rows link `/ai-seo/douala` and `/ai-visibility-check`. SERPs were read with Firecrawl on 2026-11-17; the Apify keyword engine is still rejecting its token, so none of these rows claims a volume.

> **Re-ordered 2026-11-12 (Ben: drive traffic to African markets, one market at a time).** Search Console 12 Nov: the generic posts take ~1,000 impressions at positions 56–70 from the US/UK/AU/CA with 0 clicks, while African-qualified pages rank on page 1 (Lagos Maps 7.5). Queued rows now rotate markets, highest demand first: 63 Nigeria Maps (SV 210) → 64 Cameroon FR → 52 Kenya → 66 Abuja → 65 Yaoundé FR → 53 Kenya head term → 67 Africa-wide. Tanzania (68) and South Africa (69) are `candidate` until the keyword engine confirms volume; the Apify token in `00 Knowledge/Keyword Finder/.env` was rejected on 2026-11-12 and needs renewing first. Same day, the two highest-impression generic posts (`how-to-appear-on-google-maps`, `how-long-does-seo-take`) got a "Reading from Africa? Start with your market." box linking the Nigeria, Cameroon, Kenya, Ghana and South Africa pages. When a new local post goes live (e.g. 63, 64, 68, 69), add it to that box in the matching generic post.


> Rows 63–67 added 2026-11-09 from Search Console page/query data (screenshots from Ben) and two keyword-engine passes (`afri-ng-maps-2026-11-09`, `afri-cm-fr-2026-11-09`). Numbers 54–62 are left free for the unmerged `queue/topup-2026-11-08` branch. Plan: `reports/content-plan-2026-11-09-gsc-winners.md`.


> **Queue top-up (queue-keeper, 2026-08-30):** audited the queue — only row 9
> (`what is local seo`) remained `queued` (1 row, below the 6-row floor). Added
> rows 22–31 as candidates for the general AI-SEO/GEO/AEO/local-SEO vertical,
> checked against every live post in `lib/posts.ts` and against
> `used-keywords.md` for duplicates. **Update (2026-09-11):** rows 22–31's
> `Status` flipped from `queued` to `candidate` to match the existing
> convention for rows 16–21, keeping them out of the auto-poster's pick pool
> until a DataForSEO pass promotes each to `vetted` + `queued`.

> **Skip note (auto-poster, 2026-08-18):** row 9 (`what is local seo`) was passed
> over this run under the differentiation-angle check — `local-seo-for-small-business`
> (published 2026-08-17) already opens with an H2 titled "What local SEO actually is"
> that answers the same definitional question. Row 9 stays `queued`; a future run
> should either narrow it to a distinct angle (e.g. a short glossary-style page that
> links out to the checklist post) or the queue-keeper should retire it. Row 10
> (`seo vs google ads`) was taken instead — confirmed clean, no existing post compares
> SEO to paid search.
>
> **Skip note (auto-poster, 2026-08-19):** row 9 was re-checked this run and the
> same duplication still holds — nothing has narrowed its angle or retired it since
> 2026-08-18. Skipped again; row 11 (`how to do keyword research`) was taken instead
> — confirmed clean against every live post in `lib/posts.ts`. **Queue-keeper: row 9
> needs a decision** (narrow the angle or retire the row) before it costs another
> skipped run.
>
> **Skip note (auto-poster, 2026-08-20):** row 9 checked a third time — still the
> same unresolved duplication against `local-seo-for-small-business`, no narrowing
> or retirement since the last two runs. Skipped again; row 12
> (`how to improve google ranking`) was taken instead — confirmed clean against
> every live post, and it doubles as a natural hub linking out to the keyword
> research, schema markup, GBP, local SEO, and timeline posts. **Queue-keeper: row 9
> has now cost three skipped runs — please narrow the angle or retire it.**
>
> **Skip note (auto-poster, 2026-08-21):** row 9 checked a fourth time — still the
> same unresolved duplication against `local-seo-for-small-business`, no narrowing
> or retirement since the first flag on 2026-08-18. Skipped again; row 13
> (`how to appear on google maps`) was taken instead, written as a ranking-factor
> deep dive (relevance/distance/prominence, category and service-area choices,
> what sabotages a listing) — a distinct angle from the existing GBP post
> (post-setup maintenance work) and the "get your business on Google" overview
> (Maps as one of three channels, covered briefly). **Queue-keeper: row 9 has now
> cost four skipped runs — please narrow the angle or retire it.** Also note: after
> this run only two general-cluster `queued` rows remain (14, 15) and no
> tourism-cluster rows have cleared `candidate` status yet, so the 60/40 tourism
> ratio cannot be met from the current pool — the queue needs a DataForSEO pass on
> rows 16–21 before the next run or two, or the general pool runs dry.
>
> **Skip note (auto-poster, 2026-08-22):** row 9 checked a fifth time — still the
> same unresolved duplication against `local-seo-for-small-business`'s opening H2
> ("What local SEO actually is"), no narrowing or retirement since the first flag on
> 2026-08-18. Skipped again; row 14 (`how to get more website traffic`) was taken
> instead — confirmed clean against every live post, written as a five-channel
> traffic breakdown (organic, AI answers, referral, local/Maps, email/direct) that
> is distinct from the ranking-checklist and keyword-research posts already live.
> Hero image: both sources unusable this run — no `PEXELS_API_KEY` configured in
> this environment, and the Higgsfield-generated image could not be downloaded for
> the mandatory artifact check because the sandbox's network egress policy blocks
> the CloudFront asset host (403 policy denial, not a content problem) — published
> text-only per the skill's fallback rule. **Queue-keeper: row 9 has now cost five
> skipped runs — please narrow the angle or retire it. Also: after this run only
> row 15 remains `queued` in the general pool — the queue will run dry within one
> or two more runs without a DataForSEO pass on rows 16–21 (tourism candidates) or
> fresh general-cluster keywords.**
>
> **Skip note (auto-poster, 2026-08-23):** row 9 checked a sixth time — still the
> same unresolved duplication against `local-seo-for-small-business`'s opening H2
> ("What local SEO actually is"), no narrowing or retirement since the first flag on
> 2026-08-18. Skipped again; row 15 (`content marketing for small business`) was
> taken instead — confirmed clean against every live post, no cluster-F sibling
> exists yet so it stands as the first, with contextual links out to the keyword
> research, GBP, SEO-vs-ads, and SEO-timeline posts. **After this run the general
> pool is empty (rows 1–15 are all `claimed` except row 9) — the next run needs
> either a resolution on row 9 or a fresh DataForSEO pass on rows 16–21 (tourism
> candidates) or new general-cluster keywords, or it will report "queue empty."**
> Hero image: both sources unusable again this run — no `PEXELS_API_KEY`
> configured, and the Higgsfield-generated image could not be downloaded for the
> mandatory artifact check because the sandbox's network egress policy still
> blocks the CloudFront asset host (403 policy denial, same as 2026-08-22, not a
> content problem) — published text-only per the skill's fallback rule.
>
> **Board review (2026-09-22): row 9 retired.** Six identical skip notes
> (2026-08-18 → 2026-08-23) confirmed the same unresolved duplication against
> `local-seo-for-small-business`'s opening H2 (`#what-local-seo-is`) and its FAQ
> ("What is local SEO for a small business?"), and nothing narrowed the angle or
> retired the row in the ~4 weeks since the first flag — each extra run cost a
> wasted pick-cycle checking a duplication that was never going to resolve itself.
> The board's GEO lens confirmed the duplication still holds verbatim as of this
> review and scored a fresh attempt 2/10: the fixed post template forces the same
> H2s (definition, vs. general SEO, ranking factors) that `local-seo-for-small-
> business` already owns, so a second full post would dilute cluster E rather than
> extend it. At SV~10 informational, the keyword's value no longer clears six
> wasted cycles. Status flipped to `retired` above — see the `afrishield-blog`
> skill's new skip-count escalation rule (this same review) so a stuck row can't
> silently repeat this on a future keyword: three consecutive skips now
> auto-retires instead of logging a note nobody actioned.
>
> **Board review (2026-09-22): queue-keeper cadence.** Rows 22–31 have sat
> `candidate` (no DataForSEO pass) since 2026-09-11, and the skip notes above show
> the general pool has already hit empty at least once waiting on that promotion.
> Promoting candidates to `vetted`/`queued` should be a fixed step in every weekly
> queue-keeper run (enough to keep the `queued` floor at ≥6), not something that
> happens only when a human/interactive session with DataForSEO notices the pool
> is dry — a `queued` count under 6 with no promotion that run should be treated as
> a first-class failure signal, same severity as "queue empty," not a note buried
> in prose.

## Watchlist — no DataForSEO volume yet (do NOT queue until confirmed)

Emerging AEO/GEO terms with too little data to register a volume. Re-check
periodically; promote to the table above once they show real volume.

- generative engine optimization
- how to get cited by ai / how to get cited by chatgpt
- why is my website not showing on google

## Claimed (moved here after publishing)

| Primary keyword | Page | Claimed |
|---|---|---|
| answer engine optimization | `/blog/answer-engine-optimization` | 2026-07-29 |
| small business seo | `/blog/small-business-seo` | 2026-08-05 |
| how to reduce ota commission | `/blog/how-to-reduce-ota-commission` | 2026-08-10 |
| how to get hotel cited by chatgpt | `/blog/how-to-get-hotel-cited-by-chatgpt` | 2026-08-10 |
| how to get my business on google | `/blog/how-to-get-my-business-on-google` | 2026-08-10 |
| what is schema markup | `/blog/what-is-schema-markup` | 2026-08-10 |
| google business profile optimization | `/blog/google-business-profile-optimization` | 2026-08-11 |
| how to rank on chatgpt | `/blog/how-to-rank-on-chatgpt` | 2026-08-12 |
| is seo worth it | `/blog/is-seo-worth-it` | 2026-08-13 |
| how long does seo take | `/blog/how-long-does-seo-take` | 2026-08-14 |
| local seo for small business | `/blog/local-seo-for-small-business` | 2026-08-17 |
| seo vs google ads | `/blog/seo-vs-google-ads` | 2026-08-18 |
| how to do keyword research | `/blog/how-to-do-keyword-research` | 2026-08-19 |
| how to improve google ranking | `/blog/how-to-improve-google-ranking` | 2026-08-20 |
| how to appear on google maps | `/blog/how-to-appear-on-google-maps` | 2026-08-21 |
| how to get more website traffic | `/blog/how-to-get-more-website-traffic` | 2026-08-22 |
| how much does seo cost in nigeria | `/blog/how-much-does-seo-cost-in-nigeria` | 2026-09-30 |
| how to appear on google maps in lagos | `/blog/how-to-appear-on-google-maps-in-lagos` | 2026-10-12 |
| how to get more google reviews in nigeria | `/blog/how-to-get-more-google-reviews-in-nigeria` | 2026-10-14 |
| how long does seo take in nigeria | `/blog/how-long-does-seo-take-in-nigeria` | 2026-10-16 |
| référencement naturel douala | `/blog/referencement-naturel-douala` | 2026-10-19 |
| agence seo cameroun | `/blog/agence-seo-cameroun` | 2026-10-22 |
| seo agency nairobi cost | `/blog/seo-agency-nairobi-cost` | 2026-10-23 |
| how to get a safari company recommended by ai | `/blog/how-to-get-a-safari-company-recommended-by-ai` | 2026-10-26 |
| how to check if chatgpt recommends your business in africa | `/blog/how-to-check-if-chatgpt-recommends-your-business-in-africa` | 2026-10-29 |
| seo company accra ghana | `/blog/seo-company-accra-ghana` | 2026-10-30 |
| why is my business not showing on google maps nigeria | `/blog/why-is-my-business-not-showing-on-google-maps-nigeria` | 2026-11-02 |
| best seo agency in nigeria | `/blog/best-seo-agency-in-nigeria` | 2026-11-04 |
| digital marketing vs seo for nigerian businesses | `/blog/digital-marketing-vs-seo-for-nigerian-businesses` | 2026-11-05 |
| marketing agencies in nairobi | `/blog/marketing-agencies-in-nairobi` | 2026-11-09 |
| seo company in kenya | `/blog/seo-company-in-kenya` | 2026-11-12 |
| how to put your business on google maps in nigeria | `/blog/how-to-put-your-business-on-google-maps-in-nigeria` | 2026-11-13 |
| créer sa fiche d'établissement google au cameroun | `/blog/creer-sa-fiche-etablissement-google-au-cameroun` | 2026-11-16 |
| safari and hotel ai visibility index africa (own data, written interactively, not from a queue row) | `/blog/africa-safari-hotel-ai-visibility-index-2026` | 2026-11-17 |
| visibilité google pour opticien à douala | `/blog/visibilite-google-opticien-douala` | 2026-11-18 |
| hotel marketing in zanzibar for direct bookings | `/blog/hotel-marketing-in-zanzibar` | 2026-12-03 |
