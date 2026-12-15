> File: script.md
>
> Author: Toby Gore
>
> AI: 50%
> used to make first draft; updated for High First standard using project report and diagram evidence in British English

# Freddie Mercury Interactive Experience — Video Script

## 1. Experience Overview, UI & Responsiveness (0:00 – 0:55)

1. **Introduction & Team Credits**
    - _Visual:_ Open the web application on desktop and show the title/credits overlay listing Toby Gore, Dan Ball, Ben Garratt, and Valentin-Sorin Tarapan alongside the Freddie Mercury visual theme.
    - _Narration:_ "Hello, and welcome to our demonstration of the interactive Freddie Mercury conversational experience, developed by Toby Gore, Dan Ball, Ben Garratt, and Valentin-Sorin Tarapan. We chose Freddie Mercury because his music, stage presence, and personality span generations, making him an engaging figure for users of all ages to explore through conversation."
2. **Interface Polish & Responsive  Layout**
    - _Visual:_ Highlight the cohesive colour palette, typography, and layout hierarchy, then resize the browser window or switch to mobile view to show responsive adaptation.
    - _Narration:_ "The interface pairs a context-appropriate visual design with clear layout hierarchy and responsive behaviour across desktop and mobile viewports, so the chat remains legible and easy to use on different screen sizes."

---

## 2. Meaningful Choices, State & Multimodal Replies (0:55 – 2:05)

1. **Multimodal Replies & Context**
    - _Visual:_ Type or select _"How’s the family?"_ and play the _"Another One Bites the Dust"_ audio clip, followed by _"What’s the forecast?"_ with _"Thunderbolts and lightning, very, very frightening"_ and its supporting context.
    - _Narration:_ "Freddie responds with rich multimodal output—combining text, audio clips, images, and links—rather than plain text alone. Asking _'How’s the family?'_ pairs a characterful reply with _'Another One Bites the Dust'_, while _'What’s the forecast?'_ triggers _'Thunderbolts and lightning, very, very frightening'_ alongside relevant context."
2. **User Choices, Tone & Conversation State**
    - _Visual:_ Select a follow-up option button, demonstrate how user behaviour such as hostility changes Freddie’s response, and briefly show how conversation context (`lastTopicId`, `recentReplyIds`, `seenTopicIds`) tracks progression across turns.
    - _Narration:_ "User choices and actions actively shape how the dialogue progresses. Clicking options moves into new topics, shifts in behaviour such as hostility alter Freddie’s response, and client-derived context—including recent reply IDs and seen topics—keeps turns connected without dead ends."

---

## 3. System Architecture & Data Flow (2:05 – 3:15)

1. **Client–Server Communication & Shared Contract**
    - _Visual:_ Display the data-flow and client-input diagrams (`data_flow_diagram` and `client_input_diagram`) and show `APIRoutes` (`POST /api/messages/send` and `GET /api/health/check`) alongside shared TypeScript types.
    - _Narration:_ "Our architecture communicates over JSON over HTTP using a shared `APIRoutes` class and shared TypeScript types so the React frontend and Express backend agree on a strict contract. As shown in our data-flow diagrams, validated user input is sent as a `ChatRequestInterface` payload, and the client renders the returned array of `MessageType` items sequentially with typing and inter-message delays."
2. **Layered Backend & Asset Routing**
    - _Visual:_ Show the server modularity and message-path diagrams (`modularity_diagram` and `server_message_path`) tracing `routes` -> `middleware` -> `controllers` -> `services` -> `data`/`helpers`, plus static asset delivery.
    - _Narration:_ "On the backend, a one-way layered structure separates routing, middleware, controllers, services, data, and helpers, while static asset serving delivers audio, image, and link items alongside structured replies."

---

## 4. Structured Conversational Logic & Code Quality (3:15 – 4:25)

1. **Structured Data & Deterministic Pipeline**
    - _Visual:_ Show topic definitions under `data/topics/` and the matching/reply pipeline (`matchMessage` checking safety, active options, redirects, best topic match, and fallbacks, followed by `buildReply`).
    - _Narration:_ "In line with the coursework brief, our core conversational functionality relies on our own structured data and application logic rather than an LLM. Explicit rules and ordered matching stages give us predictable control over safety handling, topic selection, redirects, and fallback replies."
2. **Modularity, Maintainability & TypeScript/JSDoc Standards**
    - _Visual:_ Show modular TypeScript files, JSDoc blocks, file headers, and a type check, while briefly noting technical debt such as unused or legacy files (`request_validation.ts`, `json_validation.ts`, `fallback_message.ts`).
    - _Narration:_ "Strict TypeScript, shared types, JSDoc comments, and file headers support maintainability across a four-person team, while keeping inline comments minimal avoids stale notes. We also acknowledge technical debt transparently—such as unused or legacy helper modules—and explain how new topics can be added under `data/topics/`."

---

## 5. Testing, Robustness, Security & GitHub Workflow (4:25 – 5:25)

1. **Input Validation, Error Handling & Fallbacks**
    - _Visual:_ Test an empty or over-length (>500 character) input and a simulated server/network error to show validation responses, graceful error recovery, and fallback replies.
    - _Narration:_ "We protect against invalid or unexpected interactions through input validation—such as rejecting empty or over-500-character messages—alongside safe error handling, fallback replies, and startup data validation so malformed data or failed requests do not crash the app."
2. **Testing & GitHub Collaboration**
    - _Visual:_ Show test evidence and the GitHub workflow (numeric-prefixed feature branches, pull requests, code reviews, locked merged branches, and weekly Friday meetings).
    - _Narration:_ "We verified core paths, integration, and edge cases through testing, and coordinated as a team using weekly Friday meetings, numeric-prefixed feature branches, pull requests, code reviews, and a protected `main` branch."

---

## 6. Evaluation & Wrap-Up (5:25 – 5:50)

1. **Final Exchange & Submission Card**
    - _Visual:_ Show one final smooth exchange with Freddie, then display a closing card pointing to the report, source-code archive, video demonstration, and individual peer evaluations.
    - _Narration:_ "To conclude, multimodal Freddie responses, choice-driven state progression, layered React and Express integration, clean TypeScript, and structured team engineering come together to meet our goals. Full evidence is in our report—thank you for watching."[cite: 8, 9, 10, 12, 13, 14, 15, 16, 17]
