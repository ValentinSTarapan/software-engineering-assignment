> File: script.md
>
> Author: Toby Gore
>
> AI: 50%
> used to make first draft; refined for pacing, clarity, and rubric coverage

# Freddie Mercury Interactive Experience — Video Script

- **Target runtime:** ~5:30–5:45 (hard limit: **6:00**—leave a buffer so you don't run over)
- **Audio note:** Keep cheesy lift music low in the mix so voiceover and Freddie audio clips stay crisp and easy to hear.
- **On-screen reminder:** Show all four team members clearly in credits/intro/outro (Toby Gore, Dan Ball, Ben Garratt, Valentin-Sorin Tarapan).

---

## 1. Hook & Multimodal Replies (0:00 – 0:50)

1. **UI & Responsiveness**
    - _Visual:_ Open the web app, show the Freddie Mercury theme/UI, and briefly resize or toggle responsive view.
    - _Narration:_ "Welcome to our interactive Freddie Mercury conversational experience. We built a responsive web app where you can chat with Freddie about his life, music, and personality."
2. **Family Example (Audio & Media)**
    - _Visual:_ Type or select _"How’s the family?"_ and play the _"Another One Bites the Dust"_ clip.
    - _Narration:_ "Freddie responds with dynamic text, images, links, or audio clips—starting here with _'How’s the family?'_ and _'Another One Bites the Dust'_."
3. **Forecast Example (Contextual Joke)**
    - _Visual:_ Ask _"What’s the forecast?"_ and play the _"Thunderbolts and lightning, very, very frightening"_ clip with its historical/lyric context.
    - _Narration:_ "Asking _'What’s the forecast?'_ triggers _'Thunderbolts and lightning, very, very frightening'_, pairing humour with relevant context."

---

## 2. Meaningful Choices & Conversation State (0:50 – 1:45)

1. **User Choices & Tone/Behaviour**
    - _Visual:_ Click a follow-up choice or test a shift in user tone/input and show how Freddie’s reply and available options change.
    - _Narration:_ "User choices and behaviour actively shape where the conversation goes—including how Freddie reacts—so chats stay dynamic rather than hitting dead ends."
2. **Next-ID Progression**
    - _Visual:_ Briefly highlight how conversation state tracks `nextId` (and/or state transitions) from one turn to the next.
    - _Narration:_ "Under the hood, conversation state tracks next IDs across turns so Freddie keeps context and unlocks relevant follow-ups."

---

## 3. React + Express Architecture & Logic (1:45 – 3:00)

1. **Frontend–Backend Flow**
    - _Visual:_ Show your architecture/data-flow diagram and point out the React client, Express routes, and request/response cycle.
    - _Narration:_ "Our architecture pairs a React frontend with an Express backend over clear API endpoints so UI state and server logic stay cleanly separated."
2. **Structured Data & Deterministic Logic**
    - _Visual:_ Show a snippet of your structured JSON dialogue/node data and the application logic that evaluates it.
    - _Narration:_ "Following the brief, our core conversation runs on structured JSON data and our own application logic—not an LLM—giving us predictable control over paths and state."
3. **Public Assets & Media Routing**
    - _Visual:_ Show how Express/public asset routes serve images, links, and audio clips alongside text responses.
    - _Narration:_ "Backend routing pairs structured responses with images, links, and audio clips reliably."

---

## 4. TypeScript, Naming & JSDoc Philosophy (3:00 – 4:15)

1. **Modular TypeScript Layout**
    - _Visual:_ Show the TypeScript folder structure and open a focused module with clear, readable function/variable names.
    - _Narration:_ "We split the codebase into focused TypeScript modules using clear, sentence-like names that make intent obvious."
2. **JSDoc Documentation**
    - _Visual:_ Show a JSDoc comment block on a key function, component, or module (via editor or Polacode/screenshot).
    - _Narration:_ "JSDoc blocks on key functions and modules document inputs, outputs, and expectations without cluttering the logic."
3. **Type Safety & Minimal Inline Comments**
    - _Visual:_ Show a TypeScript type check/error catch and a clean file with sparse, high-value comments.
    - _Narration:_ "TypeScript catches type mismatches early, so we keep inline comments minimal—avoiding stale comments and only noting deliberate trade-offs or performance shapes."

---

## 5. Testing, Robustness & GitHub Teamwork (4:15 – 5:15)

1. **Input Validation & Fallback Handling**
    - _Visual:_ Trigger an unexpected/empty/edge-case input or missing-asset fallback and show graceful handling in the UI/backend.
    - _Narration:_ "Input validation, error handling, and media fallbacks prevent bad inputs or missing assets from crashing the experience."
2. **Automated / Manual Test Evidence**
    - _Visual:_ Show passing test runs or key test cases covering conversational paths and integration.
    - _Narration:_ "We tested key conversational branches, API integration, and edge cases to verify reliability."
3. **GitHub Workflow & Collaboration**
    - _Visual:_ Show the branch/PR/commit history and team contributions across the repository.
    - _Narration:_ "Our four-person team collaborated on GitHub using feature branches, pull requests, code reviews, and regular check-ins."

---

## 6. Wrap-Up (5:15 – 5:40)

1. **Closing Shot & Submission Card**
    - _Visual:_ Show one final smooth Freddie exchange, then display a closing card listing the report, repo, video, and peer evaluations.
    - _Narration:_ "Multimodal responses, choice-driven next-ID flow, React and Express integration, clean TypeScript, and disciplined engineering all come together here. Full details are in our report—thanks for watching."
