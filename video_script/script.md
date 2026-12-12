> File: script.md
>
> Author: Toby Gore
>
> AI: 50%
> used to make first draft

# Freddie Mercury Interactive Experience — Group 4 (best group) Video Script

- **Must find cheesy lift music for background music**

## 1. Hook & Multimodal Replies

1.  UI
    - Open the site and check responsive layout/UI polish.
    - "We’re demonstrating our interactive Freddie Mercury chatbot."
2.  Family Example
    - Type _"How’s the family?"_ and play Freddie’s _"Another One Bites the Dust"_ song clip.
    - "Freddie replies with text, images, links, or song clips—starting here with _'How’s the family?'_ and _"Another One Bites the Dust"_."
3.  Forecast Example
    - Type _"What’s the forecast?"_ and play the _"Thunderbolts and lightning, very, very frightening"_ clip + context.
    - "Asking _'What’s the forecast?'_ triggers _"Thunderbolts and lightning, very, very frightening"_ with matching context."

---

## 2. Meaningful Choices & Next-ID Memory

1.  Show prompt no.1
    - Click a user choice or follow-up prompt that shifts the conversation path.
    - "User choices actively steer where the conversation goes instead of hitting dead ends."
2.  Next IDs
    - Point to how conversation state tracks **next IDs** across turns.
    - "We track state via **next IDs** so Freddie remembers context and unlocks relevant follow-ups."

---

## 3. React + Express Architecture & Logic (1:45 – 3:00)

1.  Code Flow Diagram - Frontend
    - Show the **React** frontend and **Express** backend structure/API flow.
    - "A React frontend talks to an Express backend over clean endpoints."
2.  JSON Structures
    - Highlight structured data (e.g., JSON) and deterministic rules rather than a core LLM.
    - "Our core chat uses structured data and application logic—not a generative LLM—for predictable control."
3.  Public assets route
    - Point out how media/link/image/audio responses are routed cleanly.
    - "Backend logic pairs responses with text, images, links, or song clips reliably."

---

## 4. TypeScript, Naming & JSDoc Philosophy (3:00 – 4:15)

1.  TS Folder Layout
    - Open a small, modular TypeScript file with clear, sentence-like variable/function names.
    - "Code is split into small TypeScript modules named to read like plain sentences."
2.  JSDoc examples (use polacode extension)
    - Show a **JSDoc** block on a key function or module.
    - "We added **JSDoc** on key functions and modules so interfaces and expectations stay clear."
3.  Show off TS
    - Show a TypeScript compiler check/error and explain the comment rule.
    - "We keep inline comments minimal—comments go stale or hide messy code that should be refactored, except for deliberate optimisation shapes. TypeScript catches type errors directly without verbose comments."

---

## 5. Testing, Robustness & GitHub Teamwork (4:15 – 5:15)

1.  Show testing or random error inputs
    - Trigger an unexpected/edge-case input or missing-asset fallback without crashing.
    - "Validation, error handling, and fallbacks keep bad inputs or missing media from breaking the app."
2.  Show of more tests
    - Glance at test results or quality checks.
    - "Testing and quality checks verify key paths and edge cases."
3.  Git tree graphic and flows
    - Show GitHub branches, commits, pull requests, or reviews.
    - "Our team worked collaboratively on GitHub using branches, commits, pull requests, and reviews."

---

## 6. Wrap-Up (5:15 – 5:40)

1.  Final Card
    - Final shot of a smooth Freddie reply and a closing card for the report, repo, and peer evaluations.
    - "Multi-modal Freddie responses, next-ID flow, React/Express integration, clean TypeScript, and disciplined engineering come together here—full details are in our report. Thanks for watching."
