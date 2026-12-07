> File: conversation_engine.md
>
> Author: Dan Ball
>
> AI: > 50% (Extensive) - written by Claude (Anthropic, Claude Opus 5.5) from Dan Ball's code and planning notes; checked by Dan Ball

# Freddie Conversation Engine

How a message gets from the chat box to Freddie's reply: which file does what, what each one stores, and what you need to check when you change something.

**Branch:** `031-conversation-engine` · **Requirements:** R-CON-2 to R-CON-25, R-SEC-4, R-ARC-5

## Contents

1. [The short version](#1-the-short-version)
2. [One message, start to finish](#2-one-message-start-to-finish)
3. [File map](#3-file-map)
4. [What depends on what](#4-what-depends-on-what)
5. [The conversation data: what is stored where](#5-the-conversation-data-what-is-stored-where)
6. [Startup: building and checking the data](#6-startup-building-and-checking-the-data)
7. [The matching pipeline](#7-the-matching-pipeline)
8. [The reply builder](#8-the-reply-builder)
9. [Format sent between client and server](#9-format-sent-between-client-and-server)
10. [If you change X, check Y](#10-if-you-change-x-check-y)
11. [How to: add a topic, a redirect or a safety phrase](#11-how-to-add-a-topic-a-redirect-or-a-safety-phrase)
12. [Not built yet, and known limits](#12-not-built-yet-and-known-limits)
13. [Decisions and why](#13-decisions-and-why)

---

## 1. The short version

- Freddie's replies are **written content, not AI**. Every reply lives in a TypeScript data file under `server/src/data/`.
- When a message arrives, the server runs it through a **matching pipeline** of stages: safety → current options → redirect → keywords → fallback. The first stage that matches decides what kind of reply the message gets.
- The **reply builder** turns that decision into one or more Freddie messages. It picks a random reply variant, and avoids variants used recently.
- The **server keeps no memory between messages**. Anything it needs to know about the conversation so far (the last topic, recent replies, topics already seen) is meant to come from the client, which works it out from the chat history. *For the prototype the client does not send this yet* (see [section 12](#12-not-built-yet-and-known-limits)).
- The data is **built and checked once at startup**. If it is broken, the server logs the problem and runs on fallback replies only, instead of crashing.

---

## 2. One message, start to finish

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client (ChatWindow.tsx)
    participant R as Route + middleware
    participant MC as messages_controller.ts
    participant MS as messages_services.ts
    participant P as match_pipeline.ts
    participant B as reply_builder.ts

    U->>C: types "whats your favourite song"
    C->>C: append user message + typing indicator
    C->>R: POST /api/messages/send (MessageType JSON)
    R->>R: logUserMessage (console.table)
    R->>MC: handleUserMessage
    MC->>MS: generateResponseMessage([message])
    MS->>MS: build ChatRequestInterface (no context yet)
    MS->>P: matchMessage(request, CONVERSATION_DATA)
    P-->>MS: {kind: 'topic', topicId: 'favourite_song'}
    MS->>MS: wait 1 s (skipped for safety)
    MS->>B: buildReply(result, data, request)
    B-->>MS: {messages: [...]}
    MS-->>MC: MessageType[]
    MC-->>C: JSON array
    C->>C: remove typing indicator, append each message
```

Step by step:

| # | Where | What happens |
|---|---|---|
| 1 | `client/src/components/ChatWindow/ChatWindow.tsx` | Builds a `MessageType` (`id: Date.now()`, `sender: 'user'`), shows it, and adds a `freddie-typing` placeholder. |
| 2 | `server/src/server.ts` → `routes/messages_routes.ts` | `POST /api/messages/send` goes through `logUserMessage`, then `handleUserMessage`. |
| 3 | `server/src/middleware/messages_middleware.ts` | Logs the user's message (id, sender, **text**) with `console.table`. |
| 4 | `server/src/controllers/messages_controller.ts` | Reads `req.body` as a `MessageType`, calls `generateResponseMessage`, sends back the array and logs the first reply. |
| 5 | `server/src/services/messages_services.ts` | Wraps the message in a `ChatRequestInterface`, runs `matchMessage`, waits 1 second unless it's a safety reply, then runs `buildReply`. |
| 6 | `server/src/services/matching/match_pipeline.ts` | Runs the stages in order and returns a `MatchResultType`. |
| 7 | `server/src/services/reply_builder.ts` | Turns the result into one or more `MessageType`s. |
| 8 | Client | Removes the typing placeholder and appends every returned message. On any error, shows *"Sorry darling, I'm unable to respond at the moment."* |

---

## 3. File map

Every file this branch added or changed, and what each one is responsible for.

### Shared (`shared/src/`): types used by both client and server

| File | What it holds | Exports |
|---|---|---|
| `chat_types.ts` | Types sent between client and server, and the chat download format. | `MessageType`, `ChatRequestInterface`, `ChatResponseInterface`, `ChatFileInterface` |
| `conversation_data_types.ts` | The shape of Freddie's conversation data. | `TopicInterface`, `ReplyInterface`, `AnswerOptionInterface`, `MediaInterface`, `HandlingLevelType`, `ConversationDataInterface`, `MetaFileInterface`, `TopicFileInterface` |
| `error_record.ts` | The error object returned in place of a result (the commandments forbid throwing). | `ErrorRecord` |
| `helpers/list_helpers.ts` | Finds values that appear more than once in a list. | `findRepeatedValues` |
| `helpers/topic_helpers.ts` | Checks whether a topic id exists (uses `Object.hasOwn`, so `'toString'` never counts). | `topicExists` |
| `chat_file_validation.ts` | *Skeleton only.* Will check uploaded chat files. | nothing yet |
| `index.ts` | Re-exports all of the above. | |

### Server data (`server/src/data/`): Freddie's content

These are deliberately **not** in `shared`, so Freddie's replies and the safety word lists are never bundled into the browser.

| File | What it stores |
|---|---|
| `meta.ts` | `CONVERSATION_META`: the data `version`, the `starters` (topic ids offered as opening buttons) and the `fallbacks` (replies used when nothing matches). |
| `topics/greetings.ts` | `GREETINGS_TOPICS`: `hello`, `introduction`, `favourite_song` (asks a question with 2 options), and `gaga` and `rhapsody` (reachable only by answering that question). |
| `topics/redirects.ts` | `REDIRECT_TOPICS`: `offensive_language`, `drugs_and_parties`, `sexual_content`. Also `OFFENSIVE_TOPIC_ID`. |
| `safety.ts` | `SAFETY_PHRASES` (first-person distress phrases), `OFFENSIVE_WORDS` (swearing and slurs) and `SAFETY_MESSAGE` (the fixed out-of-character message). |
| `conversation_data.ts` | `TOPIC_FILES` (the list of every topic file) and `createConversationData`, which combines meta and topic files into one `ConversationDataInterface` and rejects duplicate topic ids. |

### Server logic (`server/src/services/`)

| File | Responsibility | Main export |
|---|---|---|
| `messages_services.ts` | Loads and checks the data once at startup; for each message builds the request, matches, waits, builds the reply. | `generateResponseMessage` |
| `conversation_data_validator.ts` | Checks the data for mistakes TypeScript can't catch ([section 6](#6-startup-building-and-checking-the-data)). | `validateConversationData` |
| `matching/text_normaliser.ts` | Lower case, apostrophes removed, other punctuation turned into spaces, trimmed. | `normaliseText` |
| `matching/phrase_helpers.ts` | Whole-word phrase matching and one-letter typo tolerance. | `containsPhrase`, `isCloseMatch` |
| `matching/safety_matcher.ts` | Stage 1. | `isSafetyConcern` |
| `matching/option_matcher.ts` | Stage 2. | `findOptionMatch` |
| `matching/redirect_matcher.ts` | Stage 3. | `findRedirectMatch` |
| `matching/keyword_matcher.ts` | Stage 4. | `findBestTopic`, `scoreKeyword` |
| `matching/match_pipeline.ts` | Runs stages 1–4 in order, defaulting to fallback. | `matchMessage`, `MatchResultType` |
| `reply_builder.ts` | Turns a `MatchResultType` into messages. | `buildReply` |

### Not yet written

| File | Will do |
|---|---|
| `server/src/middleware/request_validation.ts` | Reject malformed requests and messages that are empty or too long, with a 400. |
| `shared/src/chat_file_validation.ts` | Check an uploaded chat file before the client uses it. |

---

## 4. What depends on what

An arrow means "imports / calls". Matchers take the data as an argument rather than importing it, which keeps them testable with made-up data.

```mermaid
flowchart TD
    controller["messages_controller.ts"] --> service["messages_services.ts"]
    service --> buildData["conversation_data.ts<br/>createConversationData + TOPIC_FILES"]
    service --> validator["conversation_data_validator.ts"]
    service --> pipeline["match_pipeline.ts"]
    service --> builder["reply_builder.ts"]
    buildData --> meta["meta.ts"]
    buildData --> greetings["topics/greetings.ts"]
    buildData --> redirects["topics/redirects.ts"]

    pipeline --> safetyM["safety_matcher.ts"]
    pipeline --> optionM["option_matcher.ts"]
    pipeline --> redirectM["redirect_matcher.ts"]
    pipeline --> keywordM["keyword_matcher.ts"]

    safetyM --> safetyData["safety.ts<br/>SAFETY_PHRASES"]
    redirectM --> safetyData2["safety.ts<br/>OFFENSIVE_WORDS"]
    redirectM --> redirects
    builder --> safetyData3["safety.ts<br/>SAFETY_MESSAGE"]

    safetyM --> phrase["phrase_helpers.ts"]
    optionM --> phrase
    redirectM --> phrase
    keywordM --> phrase
    keywordM --> norm["text_normaliser.ts"]
    phrase --> norm

    shared[("group-4-shared<br/>types, ErrorRecord,<br/>topicExists, findRepeatedValues")]
    validator -.-> shared
    optionM -.-> shared
    buildData -.-> shared
```

The bottom of the tree is `text_normaliser.ts`. Every comparison in the pipeline goes through it, so a change there changes all matching.

---

## 5. The conversation data: what is stored where

### The shape

```ts
ConversationDataInterface {
  version: 1
  starters:  string[]                  // topic ids for opening buttons      (from meta.ts)
  fallbacks: ReplyInterface[]          // used when nothing matches          (from meta.ts)
  topics:    Record<topicId, TopicInterface>   // every topic file combined
}

TopicInterface {
  level:      'open' | 'careful' | 'redirect' | 'safety'
  keywords:   string[]                 // words/phrases that select this topic; [] = only via an option
  replies:    ReplyInterface[]         // variants; one is picked at random
  options?:   AnswerOptionInterface[]  // 2–4 answers when Freddie asks a question
  followUps?: string[]                 // topic ids to suggest next
  prompt?:    string                   // button text when shown as a starter/follow-up
  infoNote?:  string                   // out-of-character fact, sent as an 'info' message
  sources:    string[]                 // research references, never sent to the client
}

ReplyInterface {
  id:     string                       // '<topicId>.<n>', e.g. 'hello.2'; fallbacks are 'fallback.<n>'
  parts:  string[]                     // each part becomes its own chat bubble
  song?:  string                       // credit for a quoted lyric
  media?: {type: 'sound' | 'image', src: string}
}

AnswerOptionInterface {
  label:     string                    // button text, also matched against the message
  keywords?: string[]                  // extra words that count as choosing this option
  next:      string                    // topic id to go to
}
```

*(Comments are for this document only. The real files have none, per the commandments.)*

### Where each field is used

| Field | Read by | Effect |
|---|---|---|
| `topics` keys | every matcher, `reply_builder`, validator | The topic id. It's what matchers return and what goes on each Freddie message as `topicId`. |
| `level` | `redirect_matcher` | Only `'redirect'` topics are looked at in stage 3. `'careful'` and `'safety'` exist in the type but nothing reads them yet (safety uses the phrase list instead). |
| `keywords` | `redirect_matcher` (redirect topics), `keyword_matcher` (all topics), validator | Selects the topic. |
| `replies` | `reply_builder`, validator | The text Freddie sends. |
| `options` | `option_matcher`, validator | Lets the user's next message answer the question. **Not shown as buttons yet.** |
| `followUps` | validator only | Checked to point at real topics that have prompts. **Not sent yet.** |
| `prompt` | validator only | Checked to exist for starters and follow-ups. **Not sent yet.** |
| `infoNote`, `song`, `media` | nothing yet | Reserved. |
| `sources` | nothing (by design) | For writers and markers, never sent. |
| `starters` | validator only | Planned for a `GET /api/messages/start` greeting. |
| `fallbacks` | `reply_builder`, validator | Used for `kind: 'fallback'` and for unknown topic ids. |

### Topic ids and ordering

- A topic's id is its **key** in the topic file. Two files using the same key is an error caught by `createConversationData`, because `Object.assign` would otherwise quietly keep only the last one.
- **Order matters.** Topics are combined in `TOPIC_FILES` order, then key order within each file. The keyword matcher breaks full ties by this order (earlier wins), and the redirect matcher returns the *first* redirect topic that matches.

### What each message carries

```ts
MessageType {
  id: number                  // Date.now()-based
  text: string
  sender: 'user' | 'freddie' | 'freddie-typing' | 'info'
  topicId?: string            // which topic produced this Freddie message
  replyId?: string            // which reply variant; every bubble of one reply shares it
  options?: string[]          // button labels (not filled in yet)
}
```

Because each Freddie message records its `topicId` and `replyId`, **the chat history is the conversation state**. A downloaded and re-uploaded chat brings that state back with it.

---

## 6. Startup: building and checking the data

This runs **once**, when `messages_services.ts` is first imported (a top-level `await`).

```mermaid
flowchart LR
    A["meta.ts + TOPIC_FILES"] --> B["createConversationData"]
    B -- "duplicate topic ids" --> F["log error<br/>use fallbacks-only data"]
    B -- ok --> C["validateConversationData"]
    C -- "any problem" --> F
    C -- ok --> D["CONVERSATION_DATA"]
    F --> D
```

"Fallbacks-only data" is `{...CONVERSATION_META, topics: {}}`. Every message then gets a fallback reply, except safety phrases, which still work because they don't depend on topics.

### What the validator checks

TypeScript already checks every field's type. The validator covers what types can't express, and reports **every** problem in one `ErrorRecord`.

| Check | Function | Example failure |
|---|---|---|
| Every topic, and the fallback list, has at least one reply | `checkReplyList` | `hello: has no replies` |
| Reply ids look like `<topicId>.<number>` | `checkReplyId` | `reply 'helo.1': id should look like 'hello.<number>'` |
| No reply id is used twice in one list | `findDuplicateReplyIds` | |
| Every reply has at least one part, and no part is blank | `checkReplyParts` | |
| Every starter is a real topic | `checkStarterTargets` | |
| Every option's `next` and every `followUps` entry is a real topic | `checkTopicReferences` | `favourite_song: option Radio Ga Ga points to missing topic gaga` |
| Topics with options have 2–4 of them | `checkOptionCounts` | |
| No keyword belongs to two topics (case and spaces ignored) | `findSharedKeywords` | `keyword 'party' is shared by topics: ...` |
| Starter and follow-up targets have a non-blank `prompt` | `checkStarterPrompts`, `checkFollowUpPrompts` | |

**Not checked yet** (planned): the three-sentences-per-part limit (R-CON-2), and that every `prompt` actually matches its own topic.

---

## 7. The matching pipeline

`matchMessage(request, data)` in `match_pipeline.ts`.

```mermaid
flowchart TD
    M["user message text"] --> S1{"1 · Safety phrase?"}
    S1 -- yes --> RS["kind: 'safety'"]
    S1 -- no --> S2{"2 · Answers the last<br/>question's options?"}
    S2 -- "exactly one option" --> RT["kind: 'topic', topicId"]
    S2 -- "none / several / no question" --> S3{"3 · Offensive word or<br/>redirect keyword?"}
    S3 -- yes --> RT
    S3 -- no --> S4{"4 · Any keyword<br/>score above 0?"}
    S4 -- yes --> RT
    S4 -- no --> RF["kind: 'fallback'"]
```

### Shared matching rules

- **Normalising:** `normaliseText` lower-cases, removes `'` and `’` (so *don't* → *dont*), turns every other run of non-letters/digits into one space, and trims. The message and the keyword are both normalised on every comparison, so data can be written in any case.
- **Whole words only:** `containsPhrase('this', 'hi')` is false. Implemented by padding both sides with spaces. An empty phrase never matches.
- **Typo tolerance** (`isCloseMatch`): one letter added, removed or changed, and only if the keyword is **5+ letters**, so "hi" never matches "he". Used **only** by stage 4, never for safety phrases or offensive words.

### Stage by stage

| Stage | File | Matches when | Returns | Notes |
|---|---|---|---|---|
| 1 · Safety | `safety_matcher.ts` | Any `SAFETY_PHRASES` entry appears as whole words. | `{kind: 'safety'}` | No lyric exceptions: *"I don't want to die"* (Bohemian Rhapsody) triggers it on purpose. The message says "if you were just quoting a song, no worries". No typo tolerance. |
| 2 · Options | `option_matcher.ts` | `lastTopicId` has options, and **exactly one** option's label or extra keywords appear in the message. | that option's `next` | 0 or 2+ matches fall through to stage 3. Runs **before** redirect, so an answer containing a swear word still gets the option's reply (a deliberate exception to R-CON-20). |
| 3 · Redirect | `redirect_matcher.ts` | Any `OFFENSIVE_WORDS` entry → `offensive_language`. Otherwise the first `level: 'redirect'` topic with a keyword in the message. | topic id | Sexuality is deliberately **not** a redirect (R-CON-22). |
| 4 · Keywords | `keyword_matcher.ts` | Some topic scores above 0. | best topic id | Scoring below. |
| 5 · Fallback | `match_pipeline.ts` | Nothing above matched. | `{kind: 'fallback'}` | |

### Keyword scoring (stage 4)

For each topic, add up the score of every keyword:

| Keyword found as… | Score |
|---|---|
| exact whole words | number of words in the keyword (*"favourite song"* = 2) |
| one letter off (typo tolerance) | 0.5 |
| not found | 0 |

Best topic: highest total → on a tie, a topic **not** in `seenTopicIds` beats one that is → on a full tie, the earlier topic in data order. All zeros → fallback.

Typo tolerance compares single message words with the whole keyword, so in practice it only helps **one-word** keywords.

### Worked examples (real results from the current data)

| Message | lastTopicId | Stage | Result |
|---|---|---|---|
| "Hello there!" | – | 4 | `hello` |
| "helloo" | – | 4 (typo) | `hello` |
| "whats your favourite song" | – | 4 | `favourite_song` |
| "radio ga ga obviously" | `favourite_song` | 2 | `gaga` |
| "radio ga ga" | – | 5 | fallback (no question to answer) |
| "do you like cocaine" | – | 3 | `drugs_and_parties` |
| "you are a [swear word]" | – | 3 | `offensive_language` |
| "want to die" | – | 1 | safety |
| "asdfgh qwerty" | – | 5 | fallback |

---

## 8. The reply builder

`buildReply(result, data, request)` in `reply_builder.ts`.

| `result.kind` | Output |
|---|---|
| `'safety'` | One message: `sender: 'info'`, `text: SAFETY_MESSAGE`, no `topicId`/`replyId`. No typing delay. |
| `'topic'` | Pick a reply from `topic.replies`, then **one message per part**. Each has `sender: 'freddie'`, the `topicId`, and the reply's `id` as `replyId`. If the topic id isn't in the data (it shouldn't happen), a fallback is used instead. |
| `'fallback'` | Same as topic, but picking from `data.fallbacks`, with no `topicId`. |

**Picking a variant (`pickReply`):** chosen at random from the replies **not** in `request.recentReplyIds`. If every variant was used recently, it picks from all of them. It's random rather than "first unused" because the client doesn't send `recentReplyIds` yet, and "first" would give the same reply every time.

**Message ids:** `Date.now() + index`. Ids are unique within one response, but can clash with ids from another response made in the same millisecond. The plan is for only the client to assign ids.

**Not attached yet:** answer `options`, follow-up prompts, and `infoNote`. Each needs client work first ([section 12](#12-not-built-yet-and-known-limits)).

---

## 9. Format sent between client and server

### Today (prototype)

```
POST /api/messages/send
body:     MessageType                 {"id": 1733..., "text": "hello", "sender": "user"}
response: MessageType[]               [{"id": ..., "text": "...", "sender": "freddie", "topicId": "hello", "replyId": "hello.1"}]
```

`messages_services.ts` builds the `ChatRequestInterface` itself, with `lastTopicId: null`, `recentReplyIds: []` and `seenTopicIds: []`.

### Planned

```ts
ChatRequestInterface  { message, lastTopicId, recentReplyIds, seenTopicIds }   // client → server
ChatResponseInterface { messages }                                              // server → client
ChatFileInterface     { version: 1, messages }                                  // download/upload file
```

The client works out all three context fields from the chat history: `lastTopicId` is the `topicId` of the last Freddie message, and the others are collected from earlier Freddie messages. Button taps send the button's label as an ordinary message, so taps and typed answers take the same path.

---

## 10. If you change X, check Y

| If you change… | It affects… | Check… |
|---|---|---|
| `normaliseText` | **Every** matcher, safety included | All the worked examples in section 7 still give the same result. |
| `containsPhrase` | Safety, options, redirect and keywords | Whole-word behaviour (`'this'` must not match `'hi'`), and that empty phrases still never match. |
| `isCloseMatch` / `MIN_CLOSE_MATCH_LENGTH` | Stage 4 only | Short words still need an exact match. |
| `TYPO_MATCH_SCORE` | Stage 4 ranking | A correctly spelt keyword in another topic should still win. |
| The stage order in `matchMessage` | Which reply wins when stages overlap | Safety must stay first. Options before redirect is a deliberate decision (section 13). |
| `SAFETY_PHRASES` | Stage 1 | Phrases are normalised form, whole words. False alarms are acceptable; misses are not. Team sign-off needed. |
| `SAFETY_MESSAGE` | Safety replies | Phone numbers checked on the Childline/Samaritans sites; team sign-off. |
| `OFFENSIVE_WORDS` | Stage 3 | No sexuality-related words (R-CON-22). Watch for whole words that are also normal words. |
| `OFFENSIVE_TOPIC_ID` or the `offensive_language` key | Stage 3 | They must match, or swearing returns a missing topic id (the builder would then fall back). |
| A topic's `keywords` | Stages 3/4 | No other topic uses the same keyword (the validator will refuse to start otherwise). |
| A topic's key (id) | Reply ids, `next`, `followUps`, `starters`, and `topicId` in **saved chat files** | Rename its reply ids to match, update every reference, and remember old downloaded chats will hold the old id. |
| A reply's `id` | `recentReplyIds` and saved chats | Keep `<topicId>.<n>`. |
| `TOPIC_FILES` order | Tie-breaks in stages 3 and 4 | The worked examples still hold. |
| Anything in `shared/src/*_types.ts` | Client **and** server | Rebuild `shared`, then typecheck both. |
| `MatchResultType` | `match_pipeline.ts`, `reply_builder.ts` | The builder's `switch` covers every kind. |
| The 1-second wait in `messages_services.ts` | How long the typing indicator shows | Safety replies stay instant. |

---

## 11. How to: add a topic, a redirect or a safety phrase

### Add an ordinary topic

1. Add an entry to a file in `server/src/data/topics/` (or make a new file, see step 4):
   ```ts
   live_aid: {
       level: 'open',
       keywords: ['live aid', 'wembley 1985'],
       replies: [
           {id: 'live_aid.1', parts: ['First bubble.', 'Second bubble.']},
           {id: 'live_aid.2', parts: ['A different way of saying it.']}
       ],
       prompt: 'What was Live Aid like?',
       sources: ['historical_research.md: Live Aid']
   },
   ```
2. Reply ids must be `live_aid.1`, `live_aid.2`, and so on.
3. Make sure no other topic uses the same keywords.
4. **New file?** Export a `TopicFileInterface`, then import it in `conversation_data.ts` and add it to `TOPIC_FILES`.
5. Restart the server. If the data is wrong, the console prints every problem and Freddie runs on fallbacks only.

### Ask a question with answers

Add `options` (2–4) to the topic. Each `next` must be a real topic. Topics reached only by an answer can have `keywords: []`.

### Add a redirect topic

Add it to `topics/redirects.ts` with `level: 'redirect'`. Its keywords are then caught in stage 3, before ordinary keyword matching, so a redirect wins even if the message also mentions an Open topic.

### Add a safety phrase or offensive word

Add it to `server/src/data/safety.ts` in **normalised** form: lower case, no punctuation, no apostrophes (`'dont want to live'`, not `"Don't want to live"`). Safety phrases should be first person. Both lists need team review before release.

---

## 12. Not built yet, and known limits

| Item | Why it's missing / impact | Needs |
|---|---|---|
| Client sends `lastTopicId`, `recentReplyIds`, `seenTopicIds` | **Answering Freddie's questions doesn't work yet** ("radio ga ga" after the favourite-song question falls back), and variants can repeat. | About 5 lines in `ChatWindow.tsx`, plus switching the body to `ChatRequestInterface`. |
| Option buttons, follow-up prompts, info notes | The builder doesn't attach them yet. | Builder changes, plus the client rendering `options` as buttons. |
| `GET /api/messages/start` greeting with starter buttons | Proposed. | New route, plus client change. |
| Request validation (`request_validation.ts`) | Skeleton. Empty messages currently get a fallback; there's no length limit yet (`MAXIMUM_MESSAGE_LENGTH` is planned, not added). | Middleware, plus the shared constant. |
| Chat file validation (`chat_file_validation.ts`) | Skeleton. | |
| Message text in logs | `messages_middleware.ts` and the controller log message text. The plan is to stop (R-SEC-7). | `helpers/logger.ts` change. |
| Typing delay on the client | Still a 1-second server wait. The plan moves it to the client, per bubble. | Client change, then remove `responseWait`. |
| Message id clashes | Server ids are `Date.now()`-based. | Client assigns all ids. |
| Validator gaps | No sentence-limit check, and no check that prompts match their own topic. | Two more checks. |
| Tests | No Vitest suite yet. Everything was checked by hand-run scripts. | Matcher tests with made-up data. |
| Content | Most replies are `[PLACEHOLDER]`. | Writing, checked against the research. |

---

## 13. Decisions and why

| Decision | Why |
|---|---|
| **Server is stateless**; the client sends context from chat history. | The server never stores a chat (R-SEC-7), and an uploaded chat carries on where it left off (R-SAV-5). |
| Freddie's messages carry `topicId` and `replyId`. | So the history *is* the state. |
| Data written in **TypeScript**, split by area, in `server/src/data/`. | The editor flags typos while writing; the content and safety lists never reach the browser. Only the types are shared. |
| `createConversationData(meta, topicFiles)` takes its data as arguments. | Tests can pass made-up files. A new topic file is one import plus one list entry. |
| Errors are returned as `ErrorRecord`, checked with `instanceof`. | The commandments forbid throwing. |
| Broken data means **fallbacks only, not a crash**. | R-SEC-4. |
| A reply has `parts`, one bubble each, all sharing one `replyId`. | Lets Freddie send several short messages. Soft limit of 3 parts. |
| **Order: safety → options → redirect → keywords → fallback.** | Safety must always win. Options before redirect (Dan's choice): if Freddie just asked something, answering it matters more. |
| Safety: first-person phrases, **no lyric exceptions**. | A false alarm only costs a kind message; a missed one could matter. |
| Matching is **whole words**, through one shared helper. | "Scunthorpe" and "class" pass the swear filter; "hi" doesn't match inside "this". |
| Typo tolerance: one letter, 5+ letter words, **keywords only**. | Helps with typos without making safety or swear matching fuzzy. |
| Keyword score = words matched, tie → unseen topic, then data order. | Simple, predictable, and favours fresh topics. |
| Several options match → fall through to keywords. | Better than guessing. |
| Random variant, avoiding recent ones. | Without client context, "first unused" would always give the same reply. |
| Prototype: no client changes; the server builds the request itself. | To have a working demo quickly. Answering questions comes in the next step. |

Still open with the team: which year Freddie speaks from, the death info note, whether audio stays, and the wording of R-ARC-5 ("stored in JSON files"), which needs updating to match the TypeScript data.
