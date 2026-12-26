# Julian Goldie — ingestion ledger

Tracks processed videoIds so nothing is re-ingested. Verdicts:
`ingested` / `skipped-off-niche` / `skipped-nothing-new` / `skipped-backlog`
(older than 60 days and not reached). Depth: `deep` (full
transcript) / `shallow` (title+description fallback).

| Date | videoId | Title | Verdict | Depth |
|---|---|---|---|---|
| 2026-07-29 | Zwtorh9Plx0 | Automate Your Entire Lead Pipeline With Hermes | ingested | shallow |
| 2026-07-29 | 3Y0EU6N6ADY | This NEW AI AGENT BEATS CHATGPT 5! | skipped-off-niche | shallow |
| 2026-07-29 | iIU3Daq4LHU | New Gemini Notebook Update is INSANE! | skipped-off-niche | shallow |
| 2026-08-05 | rTSHFy9Lwlg | How I Ranked #1 in 7 Hours with Qwen 3.8 Max (FREE!) | ingested | shallow |
| 2026-08-05 | ut_PeUbmk4c | This NEW Agent Operating System is INSANE! | ingested | shallow |
| 2026-08-05 | PYbBddbflRo | Qwen 3.8 Max is NOW COMPLETELY FREE! Here's How.. | ingested | shallow |
| 2026-10-12 | k07iVkL1et8 | NEW Gemini Agent is Absolutely WILD! | skipped-off-niche | shallow |
| 2026-10-12 | eW1YKawY66Q | NEW Hermes Kanban Agent is CRAZY GOOD! | skipped-off-niche | shallow |
| 2026-10-12 | CmvFxu5aoUQ | Antigravity Just Built an Android App From ONE Prompt | skipped-off-niche | shallow |
| 2026-10-12 | uRw7zRiKmpg | Google Gemini NEW Updates Are CRAZY! | skipped-off-niche | shallow |
| 2026-10-12 | J3QsCAiIvOY | Perplexity Just Dropped Its New Embedding Models | skipped-off-niche | shallow |
| 2026-10-12 | 67LTrHDt8bA | Free Claude Code + OmniRoute is WILD! | skipped-off-niche | shallow |
| 2026-11-28 | II13y6BcmF8 | Claude Code Agent Swarms are WILD! | skipped-off-niche | shallow |
| 2026-11-28 | 4ZMMgiAIw3k | Obsidian Just Changed AI Agents FOREVER! | skipped-off-niche | shallow |
| 2026-11-28 | nM0rAVF4eXI | NEW Hermes Super Kanban Agent is ABSURD! | skipped-off-niche | shallow |
| 2026-11-28 | viQarQSI-20 | 1,000 New Ways to Use Hermes Agent! | skipped-off-niche | shallow |
| 2026-11-28 | YHnMVb-JTv8 | 50 Grok Bot Hacks I Wish I Knew Sooner | skipped-off-niche | shallow |
| 2026-11-28 | wzFciCMSmTE | How to Automate Your Email Workflow With Hermes Agent | skipped-off-niche | shallow |
| 2026-11-28 | aLEuEoJQx-4 | How to Build Interactive 3D Worlds With GPT-6 Astra | skipped-off-niche | shallow |
| 2026-11-28 | jfsMFtP7UG0 | You've Never Seen DeepSeek Used Like This Before | skipped-off-niche | shallow |
| 2026-11-28 | 1Yf28exEiXs | How to Rank #1 on Google With Paperclip + Hermes | skipped-off-niche | shallow |
| 2026-11-28 | XMOs4nBMemo | How to Build an AI Memory Galaxy With Hermes + Obsidian | skipped-off-niche | shallow |
| 2026-12-05 | P8qoEkbtaDM | Claude + Grok Bot is INSANE! | skipped-off-niche | shallow |
| 2026-12-05 | EeDa1UkxGdE | These Skills Fix What's Missing From Hermes Agent | skipped-off-niche | shallow |
| 2026-12-05 | unpfg6GQScc | I Found 4 Hidden Reasons Claude Code Uses So Many Tokens | skipped-off-niche | shallow |
| 2026-12-05 | cuUiEbwHTHM | How I Manage 26 AI Agents Without Losing My Mind | skipped-off-niche | shallow |
| 2026-12-05 | GYC7JE5rEEM | Your Hermes Agent Is Capable of So Much More | skipped-off-niche | shallow |
| 2026-12-05 | 1Zq4axKcuKQ | GPT-6 Astra Takes the Director's Chair With Higgsfield MCP | skipped-off-niche | shallow |
| 2026-12-12 | TbQfjLdTKUc | Google's Gemma 4 Gembassy is INSANE | skipped-off-niche | shallow |
| 2026-12-12 | rTjKH14NCmg | Claude Code 2.1.341 Is WILD! | skipped-off-niche | shallow |
| 2026-12-12 | 5-2FOB1xt_8 | NEW Claude Code Skill is WILD! | skipped-off-niche | shallow |
| 2026-12-12 | KP9-pQqZ0Bo | 10 NEW Hermes Agent Skills are INSANE! | skipped-off-niche | shallow |
| 2026-12-12 | KEfnUkcqdbE | THIS Google Flow Update Is INSANE! | skipped-off-niche | shallow |
| 2026-12-12 | o1WNB2sHs-Y | GPT-6.3 Astra AI SEO! | skipped-off-niche | shallow |
| 2026-12-26 | cFNs0kw7pbg | These NEW Claude Code Updates Are Absolutely INSANE! | skipped-off-niche | shallow |
| 2026-12-26 | dm2jsdClpB0 | OpenAI's NEW GPT-Ada Model Is ABSURD! | skipped-off-niche | shallow |
| 2026-12-26 | a5Sm6XRLaA4 | Ollama JARVIS That Runs FREE Forever! | skipped-off-niche | shallow |
| 2026-12-26 | v4sm18YTTNk | Claude OS + Blotato Just Made Social Media Automation WAY Easier! | skipped-off-niche | shallow |
| 2026-12-26 | -1ZJptsGjN4 | Hermes SEO Agents Are WILD! (10 Free AI Agents) | skipped-off-niche | shallow |
| 2026-12-26 | qRlhEQjQkKM | NEW Grok Bot Mission Control Is WILD! | skipped-off-niche | shallow |

Note: depth is `shallow` for all entries — the environment's network policy
blocks direct access to youtube.com (yt-dlp/direct curl get a 403 at the
proxy), so no auto-transcript could be fetched in either run. Judgment was
made from the RSS title + full video description + chapter markers (fetched
via Firecrawl, which reaches YouTube through separate infrastructure). This
channel posts several times a day; only the 3 newest were reviewed per run
per the per-advisor cap. No videoId overlap between the 2026-07-29 and
2026-08-05 runs.

Note (2026-10-12, local weekly task): all six newest uploads are AI-tool launch or agent-demo videos, filtered on title before any credit was spent. Nothing read.

Note (2026-11-28): all ten newest uploads are AI-tool launch or agent-demo videos, including the one with a ranking title (a tool demo). Filtered on title, nothing read.

Note (2026-12-05): all six newest uploads are AI-tool or agent videos. Filtered on title, nothing read.

Note (2026-12-12): all six new uploads are AI-tool or agent videos, including the one with "AI SEO" in the title (a model demo). Filtered on title, nothing read.

Note (2026-12-26): all six new uploads are AI-tool or agent videos, including the one with "SEO" in the title (an agent demo). Filtered on title, nothing read. The channel posts daily and only the six newest are listed, so uploads between 13 and about 20 December were not seen.
