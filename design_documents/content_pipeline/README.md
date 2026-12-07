> File: README.md
>
> Author: Dan Ball
>
> AI: > 50% (Extensive) - written by Claude (Anthropic, Claude Opus 5.5) from the run's logs and test results; checked by Dan Ball

# Freddie content pipeline

How Freddie's conversation content (the topic files in `server/src/data/topics/`) was written and checked. The other files in this folder are the run's actual prompts, progress log and review list.

## Why AI was used here, and where it wasn't

The brief is **Tier 3 (unrestricted AI use, acknowledged)**. Its one hard limit is that no LLM or external generative AI may provide *the core conversational functionality* while the app runs. Freddie follows that: at runtime he is our own matching engine (`server/src/services/matching/`) choosing from fixed, written replies. No AI is called while anyone chats.

AI was used **before** runtime, to draft the data files the engine reads, with every factual claim checked against the team's research. The engine code itself was written by hand. Every content file says this in its header (`AI: > 50% (Extensive)`).

## The process

```mermaid
flowchart LR
    S["historical_research.md<br/>sensitive_topics.md"] --> H["Writer: Claude Haiku<br/>drafts 2-3 topics per batch"]
    H --> C1["Automatic checker<br/>(real validator + content rules)"]
    C1 --> O["Fact-checker: Claude Opus<br/>checks every claim against the sources"]
    O -- "fixes, CONTINUE" --> H
    O --> L["progress_log.md (save point)<br/>review_list.md (for Dan)"]
    L --> T["Routing test against<br/>the real matcher"]
    T --> D["Dan reviews,<br/>then commits"]
```

1. **Sources only.** Haiku's only source of facts is `historical_research.md`. It may put words in Freddie's mouth, but never a date, number or song fact from memory.
2. **Batches of 2-3 topics.** After each batch Haiku runs the checker, then waits for Opus. It does not write ahead, so a correction can't be repeated in later batches.
3. **Fact-check.** Opus checks every claim against the sources, fixes errors directly, and replies with CONTINUE or STOP.
4. **Save points.** After every batch Opus marks it APPROVED in `progress_log.md`, so a run cut off by a token limit can resume from the first unapproved batch.
5. **Human decisions.** Anything that can't be guaranteed from the sources, every reply on a Careful topic, and every judgement call goes in `review_list.md` for Dan.
6. **Routing test.** After the run, natural questions were sent through the real matcher to check that each one reaches the right topic (below).

### Content rules given to both models

- Freddie knows anything before his death (24 Nov 1991) and nothing after.
- Disputed facts follow the handling column in `historical_research.md` (e.g. no hotel name for "Crazy Little Thing Called Love", "about twenty minutes" for Live Aid, no four-octave claim, never "Mumbai").
- Sensitive subjects follow `sensitive_topics.md`. Illness, death and sexuality were **not** written; the team decides those. Careful topics are brief, factual and age-appropriate, with no invented opinions.
- At most one credited lyric line per reply (the run used none). Child-appropriate throughout.

### What the automatic checker tests

It runs the engine's real `createConversationData` and `validateConversationData` (duplicate ids, reply ids, references, option counts, shared keywords, prompts), plus content rules: at most 3 sentences per bubble, no placeholder text, no "Mumbai" or four-octave claim, lower-case ASCII keywords, no keyword on the safety or offensive word lists, and Careful topics only in `careful.ts`.

## Results (run 2, 7 Dec 2026)

| File | Topics | Replies | Bubbles |
|---|---|---|---|
| `early_life.ts` | 8 | 16 | 34 |
| `music.ts` | 9 | 18 | 39 |
| `performances.ts` | 6 | 12 | 26 |
| `personal.ts` | 6 | 12 | 25 |
| `careful.ts` | 3 | 6 | 12 |
| `greetings.ts` | 3 | 5 | 10 |
| `redirects.ts` | 3 | 7 | 14 |
| fallbacks (`meta.ts`) | – | 3 | 6 |
| **Total** | **38** | **79** | **166** |

- **All 12 batches approved.** Opus made **18 fixes** in total. *Facts:* Middlesex called a "country", Kenny Everett called "the" Capital Radio DJ, a Magic Tour option implying a setlist the sources don't give, embellishments like "sold out so fast". *Tone for children:* curt or telling-off lines, and a phrase that implied a judgement about Sun City.
- **Verdict: usable with review.** Opus rated Haiku's work good: it followed the source and handling rules and flagged its own doubts.
- **12 items on the review list**, 2 already resolved by design. See `review_list.md`.

## Routing test

The fact-check proves replies are *true*; it doesn't prove users *reach* them. So natural questions were run through the real `matchMessage` with all the new files loaded.

**First run: 27 of 35 correct.** The models' keywords were accurate but too narrow. Most seriously, "hi freddie" fell back, because "hi" wasn't a greeting keyword.

| Message | Was | Fix |
|---|---|---|
| hi freddie | fallback | added 'hi', 'hiya', 'good morning/afternoon/evening' to `hello` |
| were you in a band before queen | fallback | added 'band before queen' to `hectics` |
| did you go to university / work at an airport | fallback | added 'university', 'airport' to `art_school` |
| how did queen start | fallback | added 'queen start', 'start queen', 'queen formed' to `becoming_mercury` |
| did you play wembley in 1986 | live_aid | added 'wembley in 1986' (3 points beats Live Aid's 'wembley') to `wembley_1986` |
| where do you live | fallback | added 'where do you live', 'you live' to `garden_lodge` |
| what happened in zanzibar in 1964 | zanzibar_birth | added 'zanzibar in 1964', '1964' to `leaving_zanzibar` |

**After the fixes: 35 of 35 correct**, and the validator still passes. A regression check then found that giving the Magic Tour the keyword '1986' made "were you at Knebworth in 1986?" a tie that the Magic Tour won (it comes first in the data), so that keyword was removed. "What did you do in 1986?" now gets a fallback, which suggests a topic: a deliberate trade-off.

Messages with no expected topic behaved sensibly: "can you clap" → Radio Ga Ga, "do you like England" → Feltham, "what is your real name" → the "Frederick" naturalisation topic. Illness, sexuality and off-topic questions ("are you married", "do you like pizza") get a fallback that suggests a topic.

## Lessons for the next run

- **Test routing, not just facts.** Add the plain words a child would type (e.g. 'teeth', 'cat', 'hi') to every topic, and run a natural-question test before accepting content.
- **Haiku sometimes stops after CONTINUE** and needs a nudge to start the next batch. Nothing was lost, because the files and log are saved every batch.
- **Only 3 topics ask the user a question** (6 answer options). More branching would add the "meaningful user choices" the rubric rewards. It needs the client to send `lastTopicId` first, so answers can match.

## Re-running

The prompts here are the ones used (local paths replaced with `<pipeline folder>` and `<repo>`). The run used a working folder outside the repo with fresh copies of the two source documents, the staged topic files, and the checker script. Content only enters the repo after the review list has been read.
