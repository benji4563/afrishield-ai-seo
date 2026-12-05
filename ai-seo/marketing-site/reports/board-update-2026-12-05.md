# Board update — 2026-12-05

Four videos read in full, 1 rule added, 0 rules retired, 3 proposals.

## Needs Ben

1. **Fix the claims in the opticians index post** (`app/blog/indice-visibilite-ia-opticiens-cameroun-2026/page.tsx`). These are page-copy edits only, with no URL change.
   - The method section says the 31 practices were picked *because* ChatGPT did not cite them. The ShortAnswer, the "28 contre 1" heading and the quotable block still present "2 of 31" and "28 vs 1" with no caveat, so anyone who quotes the block repeats a skewed comparison. Put one caveat clause inside the ShortAnswer and inside the quote block.
   - One passage says the recommended ophthalmologists have "1 à 24 avis", but the table says the sample maximum is 7. Say which group each figure describes.
   - `geo_audit` gives two warnings: the meta description is 164 characters, and the definition block is 71 words.
   - Source: the board-geo-reviewer this week, following Mike King's point that a quotable passage gets lifted without its context. Expected result: the post stays safe to quote. Job size: about 20 minutes.
2. **Rebuild the booking step of the free check and the contact page** to Wes McDowell's next-step page ([video](https://www.youtube.com/watch?v=vIy3i1RScwA)). The page should give:
   - what the check is and what the visitor gets even if they never buy, and that it is free;
   - what happens after they submit, in three steps, including when AfriShield replies;
   - proof from a similar business, using only real Google reviews (see the testimonials rule);
   - one action, with no other links competing for the click.

   He also prefers a calendar to a form, because the visitor then knows when contact happens. The [2026-11-05 contact page audit](contact-page-conversion-audit-2026-11-05.md) is the baseline to compare against. Expected result: more completed requests from visitors who already trust the site. Job size: half a day. It is site code, so it is not automatic.
3. **Consolidate both blog skills.**
   - `skills/afrishieldai-seo/SKILL.md` is 425 lines, still past the 320-line cap (raised last week too).
   - `skills/afrishield-blog/SKILL.md` reached exactly 320 lines with this week's rule, so no further rule can go into either file.

   Merge the duplicates and move reference material into separate files. Job size: half a day.

**Conflict with the settled strategy:** Wes McDowell argues again (for the third time) that trust now comes from YouTube and that the website only closes the sale. He would put the effort into video rather than the blog. The 3-posts-a-week cadence is settled, so this is only flagged.

## Rules added or retired

- **Added: BR-2026-12-05-1** (`afrishield-blog/SKILL.md`). The first sentence of the ShortAnswer must name a specific entity (a regulator, a place, a Google feature or a source) and a value or date. A generic definition is not enough.
  - Source: Koray Gübür, read in full: [algorithmic authorship](https://www.youtube.com/watch?v=dEUHYzBRI0w), plus [JjRqqRKjdkA](https://www.youtube.com/watch?v=JjRqqRKjdkA) from last week. Both say the opening sentences decide the first ranking guess.
  - Corroboration (this site's own data): the first sentence was generic in 5 of 5 posts this week and in 4 of 4 posts last week.
  - Review by 2027-02-03.
- **Logged, not new:** BR-2026-11-21-1 (no common-sense claims) and BR-2026-11-21-2 (city pages are not twins).
  - Last week's report found them uncommitted. They reached `master` today in PR #110, and are now in `CHANGELOG.md` with review-by 2027-01-20.
  - Until today the blog routine on `master` never had BR-2026-11-21-1. That explains why its drift (C below) is still showing. Its 60-day test starts now.
- **Retired:** none. No active rule had reached its review date, so Part D had nothing to check.

## Posts reviewed (published 2026-11-30 → 12-04)

Five posts in five days, so the blog routine is running.

| Post | Published | GEO review | geo_audit (pass/warn/fail) |
|---|---|---|---|
| [coworking-space-marketing-in-nairobi](https://afrishieldai.com/blog/coworking-space-marketing-in-nairobi) | 30 Nov | 7.5/10: original dated SERP data. The Westlands KES day-pass range cannot be traced to a named source. | 16 / 0 / 0 |
| [visibilite-google-opticien-yaounde](https://afrishieldai.com/blog/visibilite-google-opticien-yaounde) (FR) | 1 Dec | 8/10: the best sourced (law 99/001, the Ordre directory, Cameroon Tribune). Generic opening sentence. | 16 / 0 / 0 |
| [indice-visibilite-ia-opticiens-cameroun-2026](https://afrishieldai.com/blog/indice-visibilite-ia-opticiens-cameroun-2026) (FR) | 1 Dec | 8/10: real original data with Dataset schema. The selection-bias caveat is missing from the quotable parts (proposal 1). | 14 / 2 / 0 |
| [hotel-marketing-in-zanzibar](https://afrishieldai.com/blog/hotel-marketing-in-zanzibar) | 3 Dec | 7.5/10: the brand-name search and free booking links angle is a real gap. Its prices match `pricing`. | 16 / 0 / 0 |
| [espace-coworking-douala-google-chatgpt](https://afrishieldai.com/blog/espace-coworking-douala-google-chatgpt) (FR) | 4 Dec | 7.5/10: the port of Douala angle, with Ecofin linked. The FCFA day-price range has no named source. | 16 / 0 / 0 |

No invented figures were found. Every number is dated, comes from the post's own searches, or links to a source. These posts predate today's answer-first standard, so none has NextStep or "Before you decide" yet, and their ShortAnswers run to about 85–95 words.

**Recurring drift:**
- **A. Generic first sentence of the ShortAnswer (5/5).** The named entity or figure arrives only in sentence 2–4. This is now covered by BR-2026-12-05-1.
- **B. One search reading stated as a rule (4/5).** A single dated result becomes "the lesson" (Nairobi, Zanzibar, Douala, Yaoundé). This is a candidate rule, held: no advisor source this run.
- **C. Unsourced "most / often / souvent / rarement" (4/5).** BR-2026-11-21-1 already forbids this, but it reached `master` only today. Check next week.
- **D. The same self-deprecating closing line in 4 posts.** This is the twin-sentence problem BR-2026-11-21-2 names. Also check next week.

## Videos

| Advisor | Title | Verdict | Depth |
|---|---|---|---|
| Koray Gübür | Why the Same Content Ranks Differently: Visual Semantics | ingested | deep |
| Koray Gübür | How Google and LLMs Decide Which Page Deserves the Query | ingested | deep |
| Koray Gübür | He Built a $2M SEO Course With $0 Marketing | skipped-off-niche | shallow |
| Wes McDowell | The Era of the Website Is Over. Here's What's Replacing It. | ingested | deep |
| Dan Martell | How to Build a 1-Person Business with AI Agents | ingested | deep |
| Dan Martell | Give me 28 minutes, and I'll save you 30 years of business mistakes | skipped-off-niche | shallow |
| Jono Catliff | Upwork Just Got 10x Easier Thanks To Claude Code (Free Agent) | skipped-off-niche | shallow |
| Julian Goldie | six AI-tool / agent videos | skipped-off-niche | shallow |
| Mike King | — | no new uploads | — |

What they taught:
- **Koray, visual semantics.** Have an AI agent compare only the first screen of 8–10 ranking pages: what each shows and which actions it offers. That is a cheap gap check for money pages.
- **Koray, algorithmic authorship.** Collect the "<topic> is" definitions that ranking pages use, then write a more specific opening sentence than any of them. This is the working method behind BR-2026-12-05-1.
- **Wes McDowell.** The three questions a booking page has to answer (proposal 2).
- **Dan Martell.** Every agent needs a "sensor", a report each run that flags what is stuck. Objections raised on sales calls are a source of blog topics. Neither is a site change.

Nothing was marked `not adopted: manipulative` this week.

## What could not be done

- All six channels listed. Every kept video had `en-orig` captions, so no Firecrawl credits were used and no frame passes were needed.
- Koray's `D7P6-b1XtxE` (external topical maps, 17 Oct) was again not reached under the 2-per-advisor cap.
- Search Console was not used. Nothing in Part D needed it.
- Working files were deleted.

Old `board/*` branches still unmerged on origin: **40**.
