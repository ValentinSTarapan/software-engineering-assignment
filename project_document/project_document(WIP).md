> File: project_document.md
>
> Author: Valentin-Sorin Tarapan & Toby Gore
>
> AI: > 50% (Extensive)
>
> AI details:

> Converted from the module's `Software_Engineering_Project_Report_Template_2026-27.docx` into Markdown by Claude (Anthropic) via Claude Code. The template wording is the module's; the report content will be written by the team.
> Google's Gemini was used to convert `> ` comments to `<!-- -->`, & for proof reading

> Created an APA references list for all tools used in the creation of the project, arranged in alphabetical order

> Spell checking and rephrasing

> How to use this file
>
> - Everything in a `<!-- -->` quote block below a heading is the template's guidance text
>   (yellow-highlighted in the original .docx). Replace it with our own content, then delete it.
> - Keep the main (#) section headings. Subheadings may be added or reordered within a section.
> - Text in [square brackets] is a placeholder to fill in.

_Historical Figure – Interactive Conversational Experience | Project Report (Software Engineering 26/27)_

**Historical figure / project title:** Freddie Mercury - "AmazingTitleHere"

**Group members:** Toby Gore (s5808278); Dan Ball (s5729185); Ben Garratt (s5805807); Valentin-Sorin Tarapan (s5821352);

**GitHub repository:** [Repository link](https://github.com/ValentinSTarapan/software-engineering-assignment)

### !IMPORTANT

**INSTRUCTIONS** – replace or remove all yellow-highlighted text before submission.

This template is the required structure for your group project report. Keep the main section headings; you may add subheadings or reorder content within sections where appropriate. Replace highlighted prompts and table placeholders with your own evidence rather than submitting the guidance text.

Submit the report as a PDF via Brightspace. The report must be no more than 12 pages, including figures and tables, excluding references. Do not add a separate cover page or contents page. Use Times New Roman (or a comparable serif font) at 10 or 12 points for main text, and caption and number all figures and tables. Use APA referencing.

This report is one part of the group submission. The source-code ZIP, video demonstration (maximum 6 minutes), and individual peer evaluation forms are separate requirements. Assessment is holistic across the report, code, demonstration and development evidence.

AI tools may be used but must be acknowledged. The core conversational functionality must be your team's own structured-data and application-logic implementation, not provided by an LLM or external generative AI service. Optional AI-powered extensions must be integrated through the Express backend.

# PROJECT SUMMARY

<!--
  Explain the purpose of your interactive conversational experience, its intended audience, and why you selected this historical figure.
-->
<!--
  Summarise the main user interactions, including how the user's choices or actions influence the progression of the experience.
-->
<!--
  Introduce your overall solution (React frontend, Express backend and structured conversational data/logic), plus any distinctive features or optional extensions.
-->

## Purpose

- Our interactive conversational experience aims to allow users of all ages to have a conversation with Freddie Mercury
- We have chosen our figure based on popularity across most age groups

## User Interaction

- Users have the power to chat with Freddie about his life, his music and to experience what a casual chat with him might have been like.
- Users' behaviour influences Freddie's answers, such as hostility which leads to different responses

# REQUIREMENTS

<!--
  Explain how you identified and refined requirements (for example: team discussion, review of comparable experiences, user needs, prototyping or feedback). Describe any significant changes to scope.
-->
<!--
  List functional requirements that describe observable user or system behaviours. Give each a clear identifier and consider how you will verify it.
-->
<!--
  List specific, testable non-functional requirements for quality attributes such as usability, accessibility, responsiveness, performance, security, robustness and maintainability. Where relevant, reference measurable targets or standards.
-->

- At first, requirements have been identified through BU material, such as lecture slides from CiB 2025-2026, team discussion and user stories + journey maps
- During later stages, more requirements have been added through research (BU Software Engineering lectures), comparable experiences and prototypes designed by team members

## Functional requirements

<!--
  Organise requirements logically, grouping related features where appropriate.
-->
<!--
  Use consistent numbering (e.g., 1.1, 1.2, 2.1).
-->
<!--
  Ensure each requirement is atomic, clear and testable.
-->
<!--
  Provide a brief rationale for each requirement.
-->

- TO BE ADDED FROM [requirements.md](..\design_documents\requirements.md)





Functional Requirements

**CONVERSATION (CON)**

1.1 Freddie's Replies

1.1.1 — R-CON-1: Freddie must reply in character, in the first person.
Rationale: The core of the experience. Users want to feel they are talking to Freddie.

1.1.2 — R-CON-2: Each reply must be no longer than three sentences.
Rationale: Users want short, concise answers.

1.1.3 — R-CON-3: Every date, place, song or event Freddie states must match a referenced source in historical_research.md.
Rationale: System should be historically accurate as to ont spread misinformation and make the experience feel more immersive.

1.1.4 — R-CON-4: Freddie must not show knowledge of events after 24 November 1991, and must answer questions about later events in character without inventing facts.
Rationale: Keeps Freddie believable and avoids fabricated information.

1.1.5 — R-CON-5: Facts listed under Disputed Facts in historical_research.md must be phrased as that document advises.
Rationale: Avoids stating contested claims as fact.

1.1.6 — R-CON-6: Freddie must speak from an agreed point in his life. Suggested: around 1986-1987.
Rationale: Decides what Freddie can talk about first-hand and keeps his illness out of his own voice.

1.2 Understanding the User

1.2.1 — R-CON-7: User messages must be normalised before matching: lower case, punctuation removed and spaces tidied.
Rationale: Messages typed in capitals or without punctuation should get the same answer.

1.2.2 — R-CON-8: A message must match a topic when it contains that topic's keywords, not only when it exactly equals a trigger phrase.
Rationale: Real users wrap questions in extra words ("hi freddie, how are you?"). Exact matching would send most messages to the fallback.

1.2.3 — R-CON-9: Matching must tolerate small spelling mistakes in keywords.
Rationale: Typos won't inconvenience the user making a better experience.

1.2.4 — R-CON-10: When no topic matches, Freddie must reply with an in-character fallback that suggests a topic he can talk about.
Rationale: A generic error message breaks character and leaves the user stuck.

1.2.5 — R-CON-11: The system should have more than one reply for common topics and fallbacks, chosen so the same reply is not given twice in a row.
Rationale: Repeated identical replies make Freddie feel robotic.

1.3 Directed Conversation

1.3.1 — R-CON-12: A reply must include between two and four answer options, shown as buttons under Freddie's message.
Rationale: Lets user choices change where the conversation goes, as the brief requires, while keeping the conversation tree buildable and testable.

1.3.2 — R-CON-13: Each answer option must lead to its own reply in the conversation data.
Rationale: The user's choice must visibly change Freddie's response.

1.3.3 — R-CON-14: Tapping an answer option must send it as the user's message.
Rationale: Improved accessibility by allowing answers without typing.

1.3.4 — R-CON-15: A typed message that matches one of the current answer options must be treated the same as tapping that option.
Rationale: Users who type instead of tapping still get the right reply.

1.3.5 — R-CON-16: The system must remember which question Freddie last asked, so the next message is matched against that question's options first.
Rationale: Without this, answer options cannot work.

1.3.6 — R-CON-17: When no messages have been sent, at least three suggested starter questions should be shown.
Rationale: Shows new users what kind of thing the system can respond to.

1.3.7 — R-CON-18: After a reply, follow-up questions related to that topic should be suggested, leaving out questions already asked in this chat.
Rationale: Better allows building a conversations rather than 1 off prompts.

1.3.8 — R-CON-19: Freddie could reply with a matching Queen lyric line when a message references a song.
Rationale: Easter eggs encourage exploring and sharing.

1.4 Sensitive Topics and Safeguarding

1.4.1 — R-CON-20: Messages containing offensive language must get an in-character redirect that does not repeat the language.
Rationale: The system is made for everyone, including people who may take great offence from bad language.

1.4.2 — R-CON-21: Messages about topics marked Redirect in sensitive_topics.md must get an in-character redirect to a music topic, not an answer or an error.
Rationale: Keeps the app suitable for all users without breaking character.

1.4.3 — R-CON-22: Questions about Freddie's sexuality must not be treated as offensive. Freddie must answer as a private person, as he did in real life.
Rationale: Treating the question as rude would imply his sexuality is shameful.

1.4.4 — R-CON-23: Topics marked Careful in sensitive_topics.md must be answered briefly and factually, without graphic detail or invented opinions.
Rationale: Allows accuracy of the system whilst keeping it suitable for all users.

1.4.5 — R-CON-24: Messages suggesting self-harm or that the user is being harmed must get a fixed, out-of-character safety message with Childline and Samaritans contact details.
Rationale: Safeguarding for a service likely to be used by children (ICO Children's Code).

1.4.6 — R-CON-25: Questions Freddie cannot answer himself, such as how he died, should get an in-character redirect plus a separate, factual info note.
Rationale: Gives users an honest answer without Freddie acting out his own death.

**CHAT INTERFACE (UI)**

2.1 — R-UI-1: The system must show a message box and a send button at the bottom of the screen.
Rationale: The core way to talk to Freddie. Matches Jakob's Law: users expect chat apps to work this way.

2.2 — R-UI-2: Pressing Enter in the message box must send the message.
Rationale: Expected chat behaviour, and needed for keyboard-only users.

2.3 — R-UI-3: User messages must appear on the right and Freddie's messages on the left.
Rationale: Standard chat layout that users already understand.

2.4 — R-UI-4: All messages in the current chat must stay visible in a scrollable history, in the order they were sent.
Rationale: Allows users to recall past answers to questions.

2.5 — R-UI-5: The chat must scroll automatically to show each new message.
Rationale: Users should not have to scroll to see Freddie's reply.

2.6 — R-UI-6: A "Freddie is thinking..." label and animation must appear while waiting for a reply, and disappear when it arrives.
Rationale: Users need to know the app hasn't frozen.

2.7 — R-UI-7: The message box must be visibly disabled while waiting for a reply.
Rationale: Prevents double sending and makes the waiting state obvious.

2.8 — R-UI-8: A picture of Freddie must be shown beside the chat as the visual focus on larger screens, and stay visible on phones without crowding the chat.
Rationale: Gives the conversation a face and makes it feel personal.

2.9 — R-UI-9: Freddie's picture could animate while he is thinking and while a reply appears.
Rationale: Adds life to the experience, but the app works without it.

2.10 — R-UI-10: Freddie's replies could appear one character at a time.
Rationale: Feels more like live typing. Must not delay screen readers (R-ACC-4).

2.11 — R-UI-11: Messages could show the time they were sent.
Rationale: Useful when a downloaded chat is reopened later.

2.12 — R-UI-12: A short note on screen must say that replies are kept family friendly and that the app is an unofficial, fan-made recreation not affiliated with Queen. The note must not cover the chat or message box.
Rationale: Users should not think they are talking to the real Freddie or that Queen endorse the app.

**SAVING CHATS (SAV)**

3.1 — R-SAV-1: The user must be able to download the current chat as a JSON file, leaving out temporary messages such as the typing indicator.
Rationale: The only way to keep or share a chat.

3.2 — R-SAV-2: The user must be able to upload a previously downloaded chat and carry on chatting.
Rationale: Picks a conversation back up.

3.3 — R-SAV-3: An uploaded file must be checked before use. If it is not a valid chat file of a supported version, the current chat must be left unchanged and the user told in plain words.
Rationale: Uploaded files are untrusted input (see R-SEC-6).

3.4 — R-SAV-4: The downloaded file must include a format version number.
Rationale: Lets future versions of the app recognise older files.

3.5 — R-SAV-5: The downloaded file's name should include the date, for example freddie-chat-2026-12-04.json.
Rationale: Gives an easier way for users to find the right file later.

3.6 — R-SAV-6: After a download, a message should confirm the chat was saved and say where to find it in plain words.
Rationale: Makes it clear for users who don't understand tech too well.

3.7 — R-SAV-7: Download and upload should keep special characters and emoji exactly as sent.
Rationale: Avoids corrupted chats.

3.8 — R-SAV-8: Freddie's goodbye replies could mention that the chat can be downloaded.
Rationale: Tells users the feature exists at the moment they need it.

**AUDIO (AUD)**

4.1 — R-AUD-1 (Could, pending): Freddie's replies could play a short sound clip. Only allowed if every clip meets R-LEG-2 (licensed), R-ACC-10 (captioned) and the classroom-friendly rules in sensitive_topics.md, and R-AUD-2 is met.
Rationale: Downgraded from Must, as proposed in issue #15. Audio is not needed for the core conversation and carries copyright and classroom risks.

4.2 — R-AUD-2 (Must, if audio is used): If audio is used, the user must be able to mute it and change its volume, and no audio may play until the user has interacted with the page.
Rationale: Sally needs control in a classroom. Browsers also block autoplay.

**ARCHITECTURE AND CONSTRAINTS (ARC)**

5.1 — R-ARC-1: The system must run as a React frontend with an Express backend, written in TypeScript.
Rationale: Required by the brief. TypeScript chosen for shared types between frontend and backend.

5.2 — R-ARC-2: Freddie's replies must be produced by the team's own application logic from structured JSON data. No LLM or external generative AI service may produce the core conversation.
Rationale: The brief forbids an LLM for the core conversational experience.

5.3 — R-ARC-3: The frontend and backend must exchange messages as JSON through the Express API routes defined in the shared APIRoutes class.
Rationale: The brief requires meaningful frontend/backend integration. One shared route list keeps both sides in step.

5.4 — R-ARC-4: Data types used by both frontend and backend must be defined once in shared/src.
Rationale: Single source of truth for message formats, as set out in the_commandments.md.

5.5 — R-ARC-5: The conversation data must be stored in JSON files separate from the code, so replies can be added or changed without changing code.
Rationale: Keeps conversation content maintainable and lets non-developers on the team write replies.


## Non-functional requirements

<!--
  Focus on quality attributes rather than system functionality (e.g., performance, usability, security, accessibility).
-->
<!--
  Ensure requirements are specific, measurable and testable, avoiding vague statements.
-->
<!--
  Reference relevant standards or guidelines where appropriate.
-->
<!--
  Provide a brief rationale for each requirement.
-->

- TO BE ADDED FROM [requirements.md](..\design_documents\requirements.md)

**LEGAL AND ETHICAL (LEG)**

1.1 — R-LEG-1: The system must follow the ICO Age Appropriate Design Code (Children's Code).
Rationale: The system is likely to be used by under-18s

1.2 — R-LEG-2: Every image, sound and other media file must have a recorded source and a licence that allows our use, listed in the asset declarations. Unlicensed media must not be used.
Rationale: Copyright.

1.3 — R-LEG-3: A reply must quote no more than one line of any song, and the song must be credited in the conversation data.
Rationale: Keeps lyric use within the UK quotation exception.

1.4 — R-LEG-4: The system must not use the Queen crest, album artwork or other band branding.
Rationale: Copyrighted artwork and brand, and avoids suggesting endorsement.

Non-Functional Requirements

**VISUAL DESIGN (VIS)**

2.1 — R-VIS-1: The system must use one consistent colour scheme and visual style across all components, defined once as shared style variables.
Rationale: Consistency is part of the brief's "well-designed user interface" and the UX criterion.

2.2 — R-VIS-2: The colour scheme must use relevant colours to represent the theming.
Rationale: Makes for a more immersive experience.

2.3 — R-VIS-3: User messages and Freddie's messages must have clearly different bubble colours.
Rationale: Users must be able to tell at a glance who said what.

**ACCESSIBILITY (ACC)**
Target: WCAG 2.2 level AA (W3C, 2024).

3.1 — R-ACC-1: All text must meet a contrast ratio of at least 4.5:1.
Rationale: WCAG 2.2 AA. Users with poor eyesight and projected screens both need strong contrast.

3.2 — R-ACC-2: Message text must be at least 16px by default.
Rationale: Readable without zooming.

3.3 — R-ACC-3: Every control must be usable with a keyboard only, in a logical order, with a clearly visible focus indicator.
Rationale: WCAG 2.2 AA.

3.4 — R-ACC-4: New messages from Freddie must be announced by screen readers, for example through an ARIA live region.
Rationale: Screen reader users would otherwise miss replies.

3.5 — R-ACC-5: Every control must have a descriptive accessible label, and every image must have alt text.
Rationale: WCAG 2.2 AA.

3.6 — R-ACC-6: Every button's touch target must be at least 44 by 44 pixels.
Rationale: Prevents pressing the wrong thing.

3.7 — R-ACC-8: Nothing on screen may flash more than three times per second.
Rationale: WCAG 2.2 requirement to avoid triggering seizures.

3.8 — R-ACC-9: The page must declare its language (English).
Rationale: Lets screen readers use the right pronunciation.

3.9 — R-ACC-10 (Must, if audio is used): Any audio must have captions or a text equivalent.
Rationale: WCAG 2.2 AA. Only applies if R-AUD-1 is accepted.

**RESPONSIVENESS (RES)**

4.1 — R-RES-1: The layout must work on screens from 360px wide (phones) to large displays, with no horizontal scrolling.
Rationale: The brief requires "a responsive and well-designed user interface". Users may only have access to a phone. Raised from Could in issue #15.

4.2 — R-RES-2: On phones, the message box must stay visible above the on-screen keyboard.
Rationale: Bob can't see what he is typing otherwise.

4.3 — R-RES-3: On large screens and projectors, text and layout should scale up to suit the screen.
Rationale: Users far from the screen need to read it.

**SECURITY AND ROBUSTNESS (SEC)**

5.1 — R-SEC-1: Messages must always be displayed as plain text, never interpreted as HTML or code.Rationale: 
Rationale: Prevents cross-site scripting (XSS) through messages or uploaded chats.

5.2 — R-SEC-2: The client must check user input before sending it: no empty messages and no messages over 500 characters.
Rationale: Basic input validation. The limit is a suggested value.

5.3 — R-SEC-3: The server must validate every request body against the shared message type and reject anything else with an error response.
Rationale: Never trust the client. Malformed requests must not reach the conversation logic.

5.4 — R-SEC-4: The server must handle invalid input, unexpected requests and missing or broken conversation data without crashing.
Rationale: Robustness.

5.5 — R-SEC-5: When the server can't be reached or returns an error, the client must show an in-character message within 10 seconds, keep working, and let the user resend without retyping. No technical error text may be shown.
Rationale: Prevents the system from freezing.

5.6 — R-SEC-6: Uploaded chat files must be treated as untrusted input and validated (see R-SAV-6) before any message is displayed.
Rationale: A hand-edited file is a way to inject content into the page.

5.7 — R-SEC-7: The system must not store personal information. Chat text must not be written to permanent server logs.
Rationale: UK GDPR and ICO Children's Code data minimisation. Console output during development is acceptable.

5.8 — R-SEC-8: The deployed site should be served over HTTPS.
Rationale: Protects messages in transit.

5.9 — R-SEC-9: The server could limit how many messages one client can send per minute.
Rationale: Protects the server from being flooded.

# DESIGN

<!--
  Describe and justify the design you planned before implementation. Use clear, labelled diagrams or wireframes where they provide evidence; refer to them in the text.
-->

- TO CREATE DIAGRAGMS AND WIREFRAMES
- Wireframes: [Figma](https://www.figma.com/)
- Labelled Diagrams: [Mermaid](https://mermaid.js.org/) / [Gaphor](https://gaphor.org/)

## System architecture and data flow

**Toby & Sorin, add here**

<!--
  Include an architecture diagram showing the client, server, data/logic and their responsibilities. Explain the data flow and how the frontend and backend communicate.
-->
<!--
  Justify significant design decisions (e.g. API routes, component boundaries, how state is managed, how data is organised, or choices supporting modularity and maintainability).
-->
### API Routing

<!--
  The API designed API routes required for the chatbot functionality
-->
As the project is required to use a React front-end and an Express back-end, the project will use API routes in order to accomplish communication between the two.

We have identified 3 API routes required for the project funtionality:

- '/' - The main page of the application

- 'api/messages/send' -> Route used by a POST HTTP command used by the client when a message needs to be sent to the server.

- '/api/health/check' -> Route used by a GET HTTP command used by the client whenever a server connection check is needed.

As we have expected the routes to be used by both the back-end and front-end (Figure modularity), all have been grouped in a shared "APIRoutes" class that lives in the shared environment of the project.


<p align="center">
  <img src="assets/APIRoutes.png" alt="A picture of the APIRoutes exported class" width="475">
</p>


<p align="center"><b><i>Figure X. Estabilished API routes class</i></b></p>

### Modularity

The team has decided to create a modular back-end for the following reasons:

- Separation of concerns: middleware, controllers, services and helpers have their own files, reducing the amount of code and making it easy to reason
- Reusability: types, such as 'MessageType' live in one place, making it so all actors agree on a singular contract
- Work efficiency: increases the amount of parallel work that can be accomplished and reduces the number of conflicts
- Easier testing: can test individual modules. Eg: can test buildReply() without the requirement of sending HTTP requests
- Readability: easy to explain and justify design choices due to the one-way layered nature of the source (routes -> middleware -> controllers -> services -> data/helpers).

However, as more modules are created, managing the files and the wirings becomes more complex and can lead to unused code still being found in the codebase, such as 'request_validation.ts'. (See Figure X modularity one)




<p align="center">
  <img src="assets/Diagrams/modularity_diagram.png" alt="A diagram showcasing the modularity within the server source" width="475">
</p>


<p align="center"><b><i>Figure X. Diagram showcasing the modularity of the server source code, including the controllers, routes, middleware, helpers and services</i></b></p>

### Maintainability

Maintainability describes how easily a system can be understood, corrected and extended over its lifetime. For a chatbot built by four developers working in parallel it is crucial that every member is able to read, change and test code they did not write, without breaking another member's work.

In its current state, the project is designed as a one-way layered flow (See Figure modularity), for both the front-end and back-end sources, ensuring that changes stay within their respective layers.

Both sides of the application use one shared set of types, along with strict TypeScript flags, leading to errors being caught before the code is run.

Adding more replies to the chatbot is simply done within '/data/topics/' and requires 0 changes to the existing server/client source code.

Any changes done to the project can easily be tracked due to the existing file headers (checked by a script), JSDoc comments and the numbered GitHub branches. Headers also ensure that ownership is clear.

As of right now, the project does come with reasonable amounts of technical debt, in the form of functions that are either unfinished or deprecated but still exist in the codebase ('fallback_message.ts', 'json_validation.ts', 'request_validation.ts'). (See Figure modularity)


### Application data flow

<p align="center">
  <img src="assets/Diagrams/data_flow_diagram.png" alt="A high-level diagram explaining the communication between the front end and the back end" width="475">
</p>


<p align="center"><b><i>Figure 2. High level diagram explaining the structure of the data-flow between the front end and the back end</i></b></p>


**Overview**

The front-end and back-end communicate ONLY through JSON over HTTP with the help of the shared 'APIRoutes' (POST /api/messages/send for chat, and GET /api/health/check polled by ServerStatus) (see Figure 2). Additionally, shared TypeScript types fix the contract at compile time.

**Front-end**

Following user input, the front-end captures the string message text and validates it as text. If the validation passes, it creates a a ChatRequest containing the user message and context from the last topic IDs, respective reply IDs while storing the current sent message in the React state controlled Chat History. The data is then sent via ChatRequestInterface (JSON) to the server.
The client then awaits for the server to send back a populated array of MessageType elements representing the chatbot's reply. Following that, the reply is stored in Chat history while also being displayed to the user.

**Back-end**

The server catches the JSON file sent by the client, verifies the validity of the JSON. Once identified as valid, it matches it with topics stored in the Conversation Data via keywords, options and redirects.
Next, it builds the reply as an array of MessageTypes with atleast 1 randomised element within the matched topic and sends it back to the client.


## Conversational interaction design
<!--
  Explain how the historical figure's conversational content is represented (for example JSON structure, dialogue nodes, conditions or state transitions).
-->
<!--
  Illustrate a representative conversation path or flowchart. Show how user choices affect branching, progression, feedback and any restart or recovery behaviour.
-->
<!--
  TO BE ADDED LATER IN THE PROJECT
-->

Freddie's conversational content is stored as a graph of topics, where each topic acts as a dialogue node. Rather than a raw JSON file, each topic is a typed TypeScript object in its own module under 'server/src/data/topics/', which gives the content the readability of JSON while letting the compiler check its structure against shared types. Each topic contains a unique id, a list of keywords used to recognise it in free text, one or more replies (each split into consecutive message parts, so Freddie can answer with several bubbles), a level used to rank matches, and optional answer options. Each option holds a label and a next field naming the topic it leads to, and these options form the state transitions between nodes. Some topics act as redirects, steering sensitive or off-limits subjects back to safer ones.

The server itself is stateless. Instead, the conversation's state is rebuilt by the client from the chat history and sent with every message: lastTopicId (the current node), seenTopicIds (nodes already visited) and recentReplyIds (the last ten replies used). The server then applies a fixed order of conditions: a safety check first, then a match against the current node's options, then redirects, then a keyword match that prefers topics not yet seen, and finally a fallback reply if nothing matches. This separates content from logic, so new dialogue can be added without changing the matching code.


<p align="center">
  <img src="assets/example_chat_flow.png" alt="A flowchart representing 3 possible chat-flows" width="475">
</p>


<p align="center"><b><i>Figure Chat Flow. A flowchart of 3 possible chats with Freddie</i></b></p>

<p align="center">
  <img src="assets/data_code_snippet.png" alt="A code snippet of the data structure" width="475">
</p>


<p align="center"><b><i>Figure data code snippet. A snippet of the JSON data code</i></b></p>

## User experience and interface design

**Dan**

<!--
  Include a wireframe, user journey or annotated design visual and explain the reasoning behind your interaction and presentation choices.
-->
<!--
  Discuss clarity, consistency, accessibility, navigation and responsive behaviour across devices; refer to user needs and design trade-offs, not just visual appearance.
-->

- TO CREATE WIREFRAMES
- TO ADD FROM [user_stories](../design_documents/user_stories.md)
- CAN DO UI/UX FROM CURRENT FRONTEND

<p align="center">
  <img src="assets/figure_1_example_chatbot.png" alt="A screenshot of a chatbot" width="475">
</p>

<!--
  Figure 1. Insert a numbered caption below each figure or table and describe the figure. Captions should be in Times New Roman 9-point italic bold font. One-line captions should be centred; multi-line captions should be justified. For example, this caption should be:
-->

<p align="center"><b><i>Figure 1. React Ben Chatbot interface, illustrating a short conversation where the chatbot explains JSON logic with humorous feedback options ("Ohhh okay" and "Still confused").</i></b></p>

# IMPLEMENTATION

## Frontend, backend and integration

<!--
  Describe the implemented React frontend and Express backend, including key components, routes/endpoints, state and data flow. Show how the two parts are meaningfully integrated.
-->
<!--
  Explain how the conversation actually runs using structured data and your team's application logic. Include one concise, relevant example of data and/or code, with commentary on its purpose.
-->
<!--
  Highlight technical decisions that contribute to understandable, maintainable code (e.g. component structure, separation of concerns, naming, documentation, error-handling).
-->
<!--
  If an LLM or other generative service is used for an optional extension, explain its purpose and how it connects through Express; distinguish it explicitly from your team-built core conversation.
-->

### Front-end

<p align="center">
  <img src="assets/Diagrams/client_input_diagram.png" alt="A diagram following the data flow of the user input message" width="475">
</p>


<p align="center"><b><i>Figure 3. Diagram explaining the path the user input follows, from the moment the user inputs their message, the data structure created and sent to the server and the handling of the server response</i></b></p>

DESCRIBE THE DIAGRAM IN DETAIL HERE (WIP)


### Back-end

**Step 1: Recieve and validate**
The server recieves a JSON file through a POST HTTP command. The body contains the ChatRequestInterface, where all the data sent by the client resides.
Express sends the request to MESSAGES_ROUTER, which extracts the text message and logs it (id, text, sender). If the data does not meet the criteria, the server sends back an error.
Next, the server passes the data to handleUserMessage(), which builds a ChatRequestInterface that is passed to generateResponseMessage().

**Step 2: match the message against the data topic**
Once the ChatRequestInterface has been passed, the server verifies if the containing text presents itself as a safety concern via isSafetyConcern(). Shall it be deemed as such, the server will immediately flag it and return 'safety' as the matching topic.
Otherwise, the application checks if the message contains an answer for a previous topic. 
If so, it will return said topic plus it's ID. If not, it will find a redirect matching topic depending on given keywords, then return it. In case of failure, the next best topic will be found and returned. As a last resort, a fallback topic will be returned. 

**Step 3: Building the reply**
Once the matching topic has been found, the server will wait in order to simulate a person's response and afterwards locate the existing replies linked to specified topic.
- If the matching topic has been estabilished as "safety", the wait time is skipped and an existing SAFETY_MESSAGE is created.
- If the matching topic has been estabilished as "fallback", a fallback message is retrieved from the data.
- If the matching topic has been estabilished to be an existing one within the data, a reply will be picked from the data.

The server finally builds the answer as a JSON of a populated array of MessageType, logs the message and sends it to the front-end via res.send.

<p align="center">
  <img src="assets/Diagrams/server_message_path.png" alt="Diagram explaining the flow of data through the back end, from the server recieving the data to the response generated" width="475">
</p>


<p align="center"><b><i>Figure 4. Diagram of the data flow of the user message and it's mutations generated by the server</i></b></p>

## Testing, software quality, security and robustness

**Ben**

<!--
  Summarise your testing approach and concrete evidence/results: relevant functional tests, conversational paths, frontend–backend integration, usability/accessibility and responsive behaviour.
-->
<!--
  Explain how you checked important non-functional requirements and what issues were identified and fixed. Present selected outcomes rather than a long unanalysed list.
-->
<!--
  Describe relevant security and robustness measures, such as validating user input, safe handling of API requests and errors, avoiding exposed secrets and handling unexpected interactions.
-->
<!--
  Identify any outstanding quality limitations and explain their impact. Cross-reference supporting screenshots, tables, tests or repository evidence.
-->

- TO ADD CLEAR TESTING TO THE CODE, LATER IN THE PROJECT

# PROJECT PROCESS

<!--
  Explain how the team planned and managed work, made design decisions, and distributed practical contributions across the software lifecycle.
-->

- Decisions were made during in-person meetings to distribute tasks among members based on individual preferences and strengths.
- In-person meetings were hosted every Friday to review progress and coordinate workloads.

<!--
  Describe your GitHub workflow with specific evidence (commits, branches, pull requests, issues, review and merging). Explain how this supported collaboration and code quality.
-->

- Feature branches were created individually off development or base branches.
- The `main` branch was kept read-only, with rare exceptions made for direct Markdown documentation commits when strictly necessary.
- Completed branches went through a pull request (PR) process where code reviews, comments, and iterative refinements took place.
- Once merged, branches were locked to preserve history.
- All branches utilised a shorthand numeric prefix (e.g., `000`) to streamline terminal navigation and tab completion.
- While formal GitHub Issues were used sparingly as high-level TODOs, auxiliary communication channels (such as WhatsApp) were heavily relied upon for day-to-day task synchronisation and coordination.

<!--
  Explain how work was tracked, reviewed and integrated; note relevant iterations, milestones and changes of direction.
-->

- Work tracking was anchored to weekly in-person meetings where status updates and blockers were addressed.
- Project milestones aligned naturally with successful feature branch integrations into `main`.
- Changes in direction were managed dynamically by spinning off dedicated branches to iterate on new requirements.

<!--
  Discuss significant coordination or implementation challenges, the decisions taken, and the outcomes. Where useful, point to repository history rather than reproducing large amounts of it.
-->

- The primary challenge involved occasional low participation during group syncs; this was mitigated by having members join remotely via voice call or by reallocating responsibilities to maintain momentum.

<!--
  Evaluate how well the final experience meets its intended purpose, functional requirements and quality goals. Support your judgement with evidence from testing, feedback or the demonstration.
-->

- The application successfully enables users to converse with Freddie Mercury, who responds dynamically through integrated images, audio, and text output.
- The interface is presented within a thoughtfully designed, context-appropriate colour scheme.

<!--
  Reflect critically on what went well and what did not, including technical design, interaction quality, teamwork and project management.
-->

- Teamwork proved effective overall; communication friction points were successfully resolved through the strategies outlined above.
- Design execution went exceptionally well: Toby, acting as the frontend specialist, streamlined implementation, while Dan produced robust initial wireframes.

<!--
  Identify your most important lessons about software engineering and explain specific improvements you would make with more time.
-->

- In hindsight, we would have adopted a more structured branch naming convention to maintain a tidier repository history—for instance, categorising branches by system tier (e.g., client vs. server) and feature ID.

## AI use acknowledgement


<!--
  State whether and how AI tools were used in design, coding, testing, writing or optional features. Acknowledge material AI use as required by the brief, while making clear that the core conversational logic was implemented by the team.
-->

- All files in the project have a header, clearly labeling AI usage within the specified file

# REFERENCES

<!--
  List all sources cited in the report in APA format, including relevant reading, documentation, standards, historical materials and third-party software or resources. References are excluded from the 12-page limit.
-->

Figma. (2026). _Figma_ [Computer software]. https://www.figma.com/

Flaticon. (2026). _Flaticon_ [Online icons]. https://www.flaticon.com/

Gaphor. (2026). _Gaphor_ [Computer software]. https://gaphor.org/

Google Fonts. (2026). _Google Fonts_ [Online Free Fonts] https://fonts.google.com/

GitHub. (2026). _GitHub_ [Online software]. https://github.com/

Microsoft. (2026). _Visual Studio Code_ [Computer software]. https://code.visualstudio.com/

Mermaid. (2026). _Mermaid_ [Computer software]. https://mermaid.js.org/
