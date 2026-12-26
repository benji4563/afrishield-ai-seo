# Board update — 2026-12-26

5 videos read · 0 rules added · 0 retired · 3 proposals.

Nine posts went out in the last seven days (20–26 Dec). There was no board update on
19 December, so the nine posts published 13–18 December have not been reviewed.

## Needs Ben

1. **Proposal, before 1 January: fix copy that is expiring or easy to misquote.** Three
   small text edits, no URL change, about 20 minutes. Source: this week's GEO review
   (Mike King's point that engines lift single passages, Koray's on precise values).
   - `app/blog/gorilla-trekking-tour-operators-in-kampala/page.tsx`, lines 285 and 299:
     "this week" and "wrong in eight days" become false when the Uganda permit tariff
     changes on 1 January 2027. Use absolute dates.
   - `app/blog/coworking-space-marketing-in-kampala/page.tsx`, line 124: the short answer
     quotes "two local desks from $250,000 a month". The warning that this is probably a
     shilling figure with a dollar sign only comes near line 197. Put it in the same sentence.
   - `app/blog/ai-visibility-for-eye-clinics-in-kampala/page.tsx`, lines 274 and 461:
     "Christmas hours, which cannot wait" is already past. Say public-holiday hours.

   Expected result: no wrong price or date for an assistant to repeat.
2. **Proposal: show French labels on French posts.** `components/blog/PostLayout.tsx`
   hardcodes "Short answer:", "min read", "Questions people actually ask" and the closing
   "Want this run for your business?" box. Two of this week's French posts were checked
   live and show the English labels. Choose the wording from `post.lang`, which the
   component already reads. This rests on the GEO review and on Koray's language-quality
   point (wiki 2026-08-05). Expected result: every French post reads as French throughout,
   in the site's strongest market. About one hour.
3. **Proposal: use one list for the steps on the page and in the HowTo schema.** All five
   English posts this week pass `STEPS` to the schema but type the visible list
   separately, and the review found different wording in four of them. The Yaoundé maternity post already renders from `STEPS`. Copy that
   pattern into the English posts and the blog template. It rests on the existing HowTo
   rule (Mike King) and Google's requirement that markup match visible content. Expected
   result: schema and page agree. About one to two hours.

**Cadence needs confirming.** This task's prompt still says three posts a week. The blog
routine says seven, raised by Ben on 7 December, one per run with no catching up. The
week had nine: three on 21 December, two each on 23 and 25 December.

**Advisor against settled strategy:** Wes McDowell again puts YouTube ahead of the blog
(fourth time). Not acted on.

## Rules

None added, none retired. No finding this week met the evidence test, which needs a fully
read video plus corroboration. No rule is due for review: the earliest `review by` date
is 2027-01-20.

## Posts reviewed

All nine score 16 pass, 0 warn, 0 fail in `geo_audit`. The last three columns are the
active rules: evidence in the first sentence (BR-2026-12-05-1), no common-sense claims
(BR-2026-11-21-1), city pages not twins (BR-2026-11-21-2).

| Post | Published | GEO review | First sentence | No generic claims | Not a twin |
|---|---|---|---|---|---|
| chambre-pas-prete-arrivee-hotel | 25 Dec | 8.5 | followed | partly | partly |
| visibilite-google-maternite-clinique-accouchement-yaounde | 25 Dec | 8.5 | followed | partly | followed |
| gorilla-trekking-tour-operators-in-kampala | 24 Dec | 8.5 | followed | partly | partly |
| repondre-avis-negatif-google-hotel | 23 Dec | 8 | partly | partly | partly |
| coworking-space-marketing-in-kampala | 23 Dec | 8 | followed | partly | followed |
| hotel-marketing-in-accra | 22 Dec | 7.5 | followed | partly | followed |
| afficher-prix-chambres-hotel-douala-kribi | 21 Dec | 8 | partly | partly | partly |
| ai-visibility-for-eye-clinics-in-kampala | 21 Dec | 8 | followed | partly | followed |
| coworking-space-marketing-in-arusha | 21 Dec | 8 | followed | partly | partly |

The first-sentence rule is working: seven of nine follow it, against none of five in the
week before it was added.

Recurring drift:
- **Unsourced "most", "often", "surtout" claims, in all nine.** The rule exists and is
  only partly followed.
- **No closing next step in the four French posts.** The skill already asks for one after
  the answer and one at the end.
- **English posts' HowTo schema and expiring dates**, covered by proposals 1 and 3.
- **Shared template sentences between city posts**, mainly on search method and crawlers.
  They are near-copies; an exact-match check found almost no identical sentences.
- **Patchy links between the French hotel posts.** Two do not link the Yaoundé hotel guide.
- **Accra overreach:** the post says Osu hotels' "websites are not on page one", but only
  one of its three searches was about Osu.

## Videos

| Advisor | Title | Verdict | Depth |
|---|---|---|---|
| Koray Gübür | The Man Who Lost 3,000 Sites & Created "Topical Authority" | ingested | deep |
| Jono Catliff | Claude Code AI SEO: Get Leads From ChatGPT, Gemini & Google | ingested | deep |
| Jono Catliff | The Only 8 Claude Code Business Systems You'll Ever Need | skipped-nothing-new | deep |
| Wes McDowell | Content Marketing Is About to Change Forever | ingested | deep |
| Wes McDowell | These Are The New Rules Of YouTube In 2027 | skipped-off-niche | shallow |
| Dan Martell | I Built a 1-Person Content Engine with AI | skipped-nothing-new | deep |
| Dan Martell | How to make 2027 the best year of your life | skipped-off-niche | shallow |
| Julian Goldie | 6 uploads (Claude Code, GPT-Ada, Ollama, Blotato, Hermes, Grok demos) | skipped-off-niche | shallow |
| Mike King | no new uploads | — | — |

- **Koray:** describe a business in the words its town searches, and let a local page take
  a booking or an order, not only inform.
- **Jono:** buyers also ask assistants whether a firm is legitimate or has complaints. He
  finds that "cheap" and "urgent" wordings return different names from "best".
- **Wes:** title a piece with a real prospect's own sentence, and show real work being done.
- **Not adopted: manipulative.** Koray: click and traffic manipulation, private link
  networks, hidden affiliate exits, token shops, bulk exact-match domains to steer AI
  answers, links built while Googlebot is blocked. Jono: self-made "best of" lists and paid
  places on lists presented as neutral. His page for every service and city pair is also
  not adopted, because of the doorway rule.

## Could not be done

- All six channels listed. Only the six newest uploads show, so some Julian Goldie videos
  from mid-December were not seen.
- YouTube refused the caption download for Dan Martell's video with a sign-in check. The
  transcript came from Firecrawl instead: 1 credit. No frame passes.
- The GEO reviews did not re-check the posts' external sources.
- Search Console was not used: no rule was due for measurement.

---

40 old `board/*` branches still sit unmerged on origin.
