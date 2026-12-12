# Board update — 2026-12-12

**Only one post was published this week (5–12 Dec), against a cadence of three.** The
French post on Douala dental clinics went live on 7 Dec. A Lagos coworking post (dated
12 Dec) is in the working tree but not committed, and its URL returns 404. `lib/posts.ts`
and the Nairobi coworking page also have uncommitted changes that this run did not make.
Another session may be mid-publish. If not, the blog routine has stalled.

1 video read · 0 rules added · 0 retired · 2 proposals.

## Needs Ben

1. **Check the blog routine.** One post went out in the last seven days. The Lagos draft
   sits uncommitted in `app/blog/coworking-space-marketing-in-lagos/`.
2. **Proposal: tighten the Douala dental post** (`app/blog/visibilite-google-cabinet-dentaire-douala/page.tsx`).
   This is a small copy edit with no URL change. It rests on the board-geo-reviewer pass
   (Mike King / Koray lens) and the active rules BR-2026-11-21-1 and BR-2026-11-21-2.
   - Scope the causal sentence to the one dated search it comes from. "Google met en tête
     les cabinets qui ont écrit une page consacrée aux urgences" generalises from one
     7 Dec search.
   - Give a figure or source for "Souvent absent" (table) and for "rarement" in the
     Bonamoussadi/Bonanjo line, or cut them.
   - Link the sources the post names: MonDocteur237, the Ordre National des
     Chirurgiens-Dentistes and Google's local-ranking help page.
   - Add a link to the Douala hub `/blog/referencement-naturel-douala`. The opticien
     sibling has it.
   - Rewrite the Google-policy and ChatGPT sentences that are near-identical to the
     opticien post. BR-2026-11-21-2 forbids repeated sentences between siblings.

   Expected result: the post fully meets two active rules it now only partly follows,
   and the Douala cluster is better linked. About 30 minutes.
3. **Proposal: add a sibling sentence check to the blog build step** (routine or build
   script, not the skill). Before publishing a city post, diff its sentences against
   every post for the same city or the same service. The current check compares only FAQ
   answers, so shared boilerplate gets through. This rests on BR-2026-11-21-2 and the
   finding above. About one hour.

No conflict between an advisor and the settled strategy this week.

## Rules

None added. The one recurring issue, sentences shared with a sibling post, is a breach of
the existing rule BR-2026-11-21-2, not a new rule. Single-snapshot causality appears in
one post only, so it stays a note.

No rule is due for review: the earliest `review by` date is 2027-01-20.

## Posts reviewed

| Post | Published | GEO review | geo_audit |
|---|---|---|---|
| visibilite-google-cabinet-dentaire-douala | 2026-12-07 | 8/10 | 16 pass, 0 warn, 0 fail |

Rule check: BR-2026-12-05-1 (ShortAnswer opens on a dated, specific observation) is
**followed**. BR-2026-11-21-1 is **partly** followed: hedge words survive in a table
cell and in asides. BR-2026-11-21-2 is **partly** followed: there are well over three
city-only facts, but several sentences are near-copies of the opticien post.

Drift to watch next week: hedge words in tables and asides, conclusions drawn from one
search snapshot, and a missing link to the city hub.

## Videos

| Advisor | Title | Verdict | Depth |
|---|---|---|---|
| Koray Gübür | How to Get Cited by AI: External Topical Maps Explained | ingested | deep |
| Julian Goldie | 6 uploads (Gemma, Claude Code, Hermes, Flow, GPT-6.3 demos) | skipped-off-niche | shallow |
| Wes McDowell | The Only AI Tools You Need for YouTube in 2027 | skipped-off-niche | shallow |
| Dan Martell | I'm Launching Something HUGE (1-min teaser) | skipped-off-niche | shallow |
| Jono Catliff | Claude Code Video Editing: Automate Everything | skipped-off-niche | shallow |
| Mike King | no new uploads | — | — |

- **Koray, external topical maps:** a third-party mention is worth more for its claim and
  surrounding words than for its link. Engines are said to trust a value only when
  sources agree. For AfriShield this means keeping facts, prices and contact details
  identical across the site, the Google Business Profile and real directories.
- **Not adopted: manipulative.** These all come from the same video. Owned exact-match
  "extension" domain networks, mass-published uncontrolled articles, scripted prompt
  testing to tune claims, and paid superlative placements are all ways to manufacture
  consensus. The interview also describes fabricated awards and statistics as common in
  some niches.

## Could not be done

- All six channels listed. Nothing failed.
- The transcript came from yt-dlp `en-orig` captions: 0 Firecrawl credits, 0 frame
  passes.
- The board-geo-reviewer agent could not find the wiki files from its working folder and
  scored from the skill rules and the King/Koray criteria in its brief.
- Search Console was not used: no rule was due for measurement.

---

40 old `board/*` branches still sit unmerged on origin.
