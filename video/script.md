> File: script.md
>
> Author: Toby Gore
>
> AI: 50%
> used to make first draft; restructured into rubric-aligned segments for High First standard in British English

# Freddie Mercury Interactive Experience — Video Script

## 1. Experience Overview, UI & Responsiveness (0:00 – 0:55)

1. **Introduction & Audience Appeal**
    - _Visual:_ Open the web application in a desktop browser, show the Freddie Mercury theme and layout, and display an on-screen title card listing all four team members (Toby Gore, Dan Ball, Ben Garratt, and Valentin-Sorin Tarapan).
    - _Narration:_ "Hello, and welcome to our demonstration of the interactive Freddie Mercury conversational experience, developed by Toby Gore, Dan Ball, Ben Garratt, and Valentin-Sorin Tarapan. We selected Freddie Mercury because his music, stage presence, and personality appeal across generations, making him an engaging figure for users of all ages to converse with about his life and career."
2. **Visual Design & Responsive Layout**
    - _Visual:_ Highlight the cohesive colour palette, typography, and layout clarity, then resize the browser window or toggle mobile view to show responsive adaptation.
    - _Narration:_ "The interface uses a deliberate, context-appropriate visual style with clear hierarchy and responsive layout behaviour, so the experience stays legible and easy to navigate across desktop and mobile screen sizes."

---

## 2. Multimodal Replies, Choices & State Progression (0:55 – 2:00)

1. **Multimodal Responses (Text, Audio & Context)**
    - _Visual:_ Type or select _"How’s the family?"_ and play the _"Another One Bites the Dust"_ clip, followed by _"What’s the forecast?"_ with _"Thunderbolts and lightning, very, very frightening"_ and its supporting context.
    - _Narration:_ "Rather than returning plain text alone, Freddie responds dynamically with text, audio clips, images, and links. Asking _'How’s the family?'_ pairs a characterful reply with _'Another One Bites the Dust'_, while _'What’s the forecast?'_ brings in _'Thunderbolts and lightning, very, very frightening'_ alongside relevant context."
2. **Meaningful User Choices & Behavioural Influence**
    - _Visual:_ Select a follow-up choice or prompt and demonstrate how user behaviour—such as hostility—shifts Freddie’s response and alters available paths.
    - _Narration:_ "User choices and actions meaningfully shape how the conversation progresses. Selecting prompts steers the dialogue into new topics, while shifts in user behaviour—including hostility—change how Freddie reacts so interactions remain dynamic rather than repetitive."
3. **Next-ID State Tracking & Continuity**
    - _Visual:_ Briefly show how conversation state tracks `nextId` across turns so context and follow-up options stay connected.
    - _Narration:_ "Behind the scenes, our conversation state tracks next IDs across turns, preserving context, unlocking appropriate follow-ups, and preventing dead ends."

---

## 3. System Architecture & Data Flow (2:00 – 3:10)

1. **React Frontend & Express Backend Integration**
    - _Visual:_ Show the architecture and data-flow diagrams (`data_flow_diagram`, `client_input_diagram`, and `server_message_path`) and trace a message from the React client to Express and back.
    - _Narration:_ "Our architecture integrates a React frontend with an Express backend over well-defined endpoints. As shown in our data-flow diagrams, user input is structured on the client, sent to Express where message mutations and responses are computed, and returned to React to update the interface cleanly."
2. **Asset & Media Routing**
    - _Visual:_ Show how media references, links, and audio/image assets are resolved and delivered reliably alongside dialogue responses.
    - _Narration:_ "When a node includes media or external links, backend and asset routing pair structured responses with audio clips, images, and links reliably."

---

## 4. Structured Conversational Logic & Code Quality (3:10 – 4:20)

1. **Structured Data & Deterministic Application Logic**
    - _Visual:_ Show a concise example of the structured JSON dialogue/node data and the application logic that evaluates transitions and responses.
    - _Narration:_ "In accordance with the coursework brief, our core conversational functionality is implemented through our own structured data and application logic rather than an LLM. Explicit rules and structured nodes give us predictable control over conversation paths, state updates, and character behaviour."
2. **Modular TypeScript, JSDoc & Commenting Discipline**
    - _Visual:_ Show the TypeScript module layout, readable sentence-like names, a JSDoc comment block, and a compiler type check alongside minimal inline comments.
    - _Narration:_ "We organised the codebase into small, modular TypeScript files with clear, sentence-like names, JSDoc documentation on key functions and modules, and compile-time type safety. We keep inline comments minimal so code stays readable without stale commentary, reserving inline notes for deliberate trade-offs or performance shapes."

---

## 5. Testing, Robustness, Security & GitHub Workflow (4:20 – 5:25)

1. **Input Validation, Error Handling & Fallbacks**
    - _Visual:_ Trigger an unexpected, empty, or edge-case input—or a missing-asset fallback—and show graceful handling without crashing the app.
    - _Narration:_ "To ensure robustness and safe handling of unexpected interactions, we implemented input validation, structured error handling, and fallbacks for edge-case inputs or missing assets so invalid requests or unavailable media never crash the experience."
2. **Testing & Quality Verification**
    - _Visual:_ Display test runs or test cases covering conversational branches, frontend–backend integration, and edge cases.
    - _Narration:_ "We tested core conversational paths, client–server integration, and edge cases to verify functional correctness and catch regressions early."
3. **Collaborative GitHub Workflow**
    - _Visual:_ Show the repository’s branch structure, numeric-prefixed feature branches, protected `main` branch, pull requests, and code reviews.
    - _Narration:_ "Across our four-person team, we coordinated work through weekly Friday meetings, regular check-ins, and a structured GitHub workflow using individual feature branches, pull requests, code reviews, and a protected main branch."

---

## 6. Evaluation & Wrap-Up (5:25 – 5:50)

1. **Final Exchange & Submission Summary**
    - _Visual:_ Show one final smooth exchange with Freddie, followed by a closing card referencing the project report, source code archive, video demonstration, and individual peer evaluations.
    - _Narration:_ "Overall, the application meets our intended purpose and coursework goals by combining multimodal responses, choice-driven next-ID flow, React and Express integration, clean TypeScript, and disciplined team engineering. Full evidence is in our report—thank you very much for watching."
