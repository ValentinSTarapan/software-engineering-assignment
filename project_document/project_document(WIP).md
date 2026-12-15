> File: project_document.md
>
> Author: Valentin-Sorin Tarapan & Toby Gore & Ben Garratt & Dan Ball
>
> AI: 40%
>
> AI details:

> Converted from the module's `Software_Engineering_Project_Report_Template_2026-27.docx` into Markdown by Claude (Anthropic) via Claude Code. The template wording is the module's; the report content will be written by the team.
> Google's Gemini was used to convert `> ` comments to `<!-- -->`, & for proof reading

> Created an APA references list for all tools used in the creation of the project, arranged in alphabetical order

> Spell checking and rephrasing

> User experience and interface design section written by Claude (Anthropic, Claude Opus 5.5) via Claude Code from Dan's notes and Sorin's draft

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



# PROJECT SUMMARY

## Purpose

- Our interactive conversational experience aims to allow users of all ages to have a conversation with Freddie Mercury
- We have chosen our figure based on popularity across most age groups

## User Interaction

- Users have the power to chat with Freddie about his life, his music and to experience what a casual chat with him might have been like.
- Users' behaviour influences Freddie's answers, such as hostility which leads to different responses

# REQUIREMENTS

- At first, requirements have been identified through BU material, such as lecture slides from CiB 2025-2026, team discussion and user stories + journey maps
- During later stages, more requirements have been added through research (BU Software Engineering lectures), comparable experiences and prototypes designed by team members

## Functional requirements


**Functional Requirements:** 
Functional requirements were found and expanded on through group discussions, analysing the briefing, user stories, research into other AI chatbots and considering the needs of the users. These discussions helped us outline the core functionality of Freddie, including guided conversations, matching, directed choices, safeguarding features, the ability to save and upload chat histories and the main gimmick of audio clips from Queen songs. Requirements were organised using unique identifiers and MoSCoW priorities (Must, Should, Could and Won't Have) to establish their importance and ensure that each requirement could be verified through testing. For example, we ultimately decided against server-side chat history, instead opting for a downloadable chat history. The initial focus was on the system's essential functionality, before we branched out into stylising and expanding conversation trees.

**Non-Functional Requirements:** 
Non-functional requirements were developed alongside the functional requirements to establish measurable standards for the application's quality, usability and reliability. These were informed by research, team discussions and consideration of the needs of users across different devices and circumstances. Key areas included accessibility, responsiveness, security, robustness, maintainability and visual consistency. For example, the application aims to meet WCAG 2.2 AA accessibility standards and support screen widths of at least 360 pixels to ensure usability across different devices. Additional requirements address secure handling of user data, consistent interface design and reliable operation. These requirements were refined to ensure they were specific and testable, allowing the team to assess not only whether the application works correctly but also whether it provides a usable, accessible and reliable experience.

# DESIGN


## System architecture and data flow

<!--
  Include an architecture diagram showing the client, server, data/logic and their responsibilities. Explain the data flow and how the frontend and backend communicate.
-->
<!--
  Justify significant design decisions (e.g. API routes, component boundaries, how state is managed, how data is organised, or choices supporting modularity and maintainability).
-->
### API Routing


As the project is required to use a React front-end and an Express back-end, the project will use API routes in order to accomplish communication between the two.

We have identified 3 API routes required for the project funtionality:

- '/' - The main page of the application

- 'api/messages/send' -> Route used by a POST HTTP command used by the client when a message needs to be sent to the server.

- '/api/health/check' -> Route used by a GET HTTP command used by the client whenever a server connection check is needed.

As we have expected the routes to be used by both the back-end and front-end (Figure 2), all have been grouped in a shared "APIRoutes" class that lives in the shared environment of the project.


<p align="center">
  <img src="assets/APIRoutes.png" alt="A picture of the APIRoutes exported class" width="475">
</p>


<p align="center"><b><i>Figure 1. Estabilished API routes class</i></b></p>

### Modularity

The team has decided to create a modular back-end for the following reasons:

- Separation of concerns: middleware, controllers, services and helpers have their own files, reducing the amount of code and making it easy to reason
- Reusability: types, such as 'MessageType' live in one place, making it so all actors agree on a singular contract
- Work efficiency: increases the amount of parallel work that can be accomplished and reduces the number of conflicts
- Easier testing: can test individual modules. Eg: can test buildReply() without the requirement of sending HTTP requests
- Readability: easy to explain and justify design choices due to the one-way layered nature of the source (routes -> middleware -> controllers -> services -> data/helpers).

However, as more modules are created, managing the files and the wirings becomes more complex and can lead to unused code still being found in the codebase, such as 'request_validation.ts'. (See Figure 2)




<p align="center">
  <img src="assets/Diagrams/modularity_diagram.png" alt="A diagram showcasing the modularity within the server source" width="475">
</p>


<p align="center"><b><i>Figure 2. Diagram showcasing the modularity of the server source code, including the controllers, routes, middleware, helpers and services</i></b></p>

### Maintainability

Maintainability describes how easily a system can be understood, corrected and extended over its lifetime. For a chatbot built by four developers working in parallel it is crucial that every member is able to read, change and test code they did not write, without breaking another member's work.

In its current state, the project is designed as a one-way layered flow (See Figure 2), for both the front-end and back-end sources, ensuring that changes stay within their respective layers.

Both sides of the application use one shared set of types, along with strict TypeScript flags, leading to errors being caught before the code is run.

Adding more replies to the chatbot is simply done within '/data/topics/' and requires 0 changes to the existing server/client source code.

Any changes done to the project can easily be tracked due to the existing file headers (checked by a script), JSDoc comments and the numbered GitHub branches. Headers also ensure that ownership is clear.

As of right now, the project does come with reasonable amounts of technical debt, in the form of functions that are either unfinished or deprecated but still exist in the codebase ('fallback_message.ts', 'json_validation.ts', 'request_validation.ts'). (See Figure 2)


### Application data flow

<p align="center">
  <img src="assets/Diagrams/data_flow_diagram_horizontal.png" alt="A high-level diagram explaining the communication between the front end and the back end" width="475">
</p>


<p align="center"><b><i>Figure 3. High level diagram explaining the structure of the data-flow between the front end and the back end</i></b></p>


**Overview**

The front-end and back-end communicate ONLY through JSON over HTTP with the help of the shared 'APIRoutes' (POST /api/messages/send for chat, and GET /api/health/check polled by ServerStatus) (see Figure 3). Additionally, shared TypeScript types fix the contract at compile time.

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


<p align="center"><b><i>Figure 4. A flowchart of 3 possible chats with Freddie</i></b></p>

<p align="center">
  <img src="assets/data_code_snippet.png" alt="A code snippet of the data structure" width="475">
</p>


<p align="center"><b><i>Figure 5. A snippet of the JSON data code</i></b></p>

## User experience and interface design

The interface was designed as a chain in which each step informed the next: personas, journey maps, prioritised requirements, two rounds of prototypes and finally the built application.

### From user needs to prototypes

We designed for three personas: Bob (18), who only uses his phone and dislikes long paragraphs; Sally (40), a teacher who shows the app to her class on a projector; and Earl (70), who has weaker eyesight and wants to relive seeing Queen live. Journey maps followed each of them through a visit and scored their emotions at every stage. The low points became requirements, ranked with MoSCoW and linked to user stories. For example, Earl's worry that he had "broken it" while waiting for a reply led to the typing indicator (R-UI-6).

The layout was then prototyped in Figma Make over two rounds (Figure 6). In version 1, the suggested questions and input box sat under a large character panel, away from the chat history. Checking this against our personas showed that it drew attention away from the conversation and put the input far from the replies. Version 2 moved everything into one conversation panel, made that panel the focus, and removed clutter such as the quote and message counter. The "Chat file" dropdown became visible "Download chat" and "Upload chat" buttons, because hidden menus are harder for less confident users like Earl to find.

<p align="center">
  <img src="assets/chat_app_desktop_v1.png" alt="Version 1 of the desktop wireframe, with the input under the character panel" width="300">
  <img src="assets/chat_app_desktop_v2.png" alt="Version 2 of the desktop wireframe, with the input inside the conversation panel" width="300">
</p>

<p align="center"><b><i>Figure 6. Desktop prototypes: version 1 (left) and version 2 (right), generated with Figma Make</i></b></p>

### Interaction design

**Answer options.** Freddie can end a reply with a question and a set of answer buttons, and the user's choice decides where the conversation goes next. Asking about the Magic Tour, for example, offers "The final night" or "The Wembley shows", and each leads to its own topic (Figure 7). Typing an option's label or one of its keywords has the same effect as tapping it, so Earl can tap while Bob types. 25 of the 61 topics offer options, giving users a direct way to steer the conversation.

**Depth and variety.** Replies are split into short bubbles, so they read like natural speech rather than a lecture. 26 topics have more than one reply, and the client sends the ten most recently used replies with each message so that Freddie avoids repeating himself where an alternative exists. Some replies that quote a song also play a short audio clip, with the text of the reply available underneath.

**Forgiving input.** Topic keywords of five or more letters still match with a one-letter mistake, which supports slower typists like Earl. If nothing matches, Freddie stays in character and asks the user to try again.

**Safety and persona.** In Sally's journey, a student tries to make Freddie swear. Offensive language, drugs and sexual content are therefore redirected to music in character, which keeps the lesson moving better than a refusal would. Messages suggesting that a user is at risk instead receive a fixed, out-of-character message with Childline and Samaritans contact details. If asked whether he is real, Freddie says honestly that he is a fan-made recreation.

**Continuity.** Chats can be downloaded and uploaded again later, so Sally can prepare a conversation before class. We chose this over accounts to avoid storing personal data, accepting that handling files is harder for Earl.

### Interface design

The built interface (Figure 7) keeps version 2's two-panel structure. A profile panel with Freddie's name, dates and portrait gives the conversation a face (R-UI-8), while the chat takes up most of the screen. The download and upload buttons moved into the profile panel, leaving the chat panel for the conversation and settings. The wireframe's greyscale became a burgundy, cream, gold and green palette with decorative lettering and a subtle shine on the chat bubbles, evoking the 1970s and 1980s rock era. The core colours are shared SCSS variables, which keeps components consistent.

The chat follows familiar conventions: input at the bottom, user messages on the right, Freddie's on the left, and Enter to send. This applies Jakob's Law, that users expect a site to work like those they already know (Nielsen, 2000). The app also shows its state through an animated typing indicator, a Send button that is disabled while waiting, automatic scrolling and a server status light with a text label.

<p align="center">
  <img src="assets/ui_laptop.png" alt="The built interface on a laptop, with answer options under Freddie's reply" width="265">
  <img src="assets/ui_phone.png" alt="The built interface on a phone, with the profile panel above the chat" width="73">
  <img src="assets/ui_projector.png" alt="The built interface on a large display" width="265">
</p>

<p align="center"><b><i>Figure 7. The built interface at 1366px (laptop), 360px (phone) and 1920px (projector)</i></b></p>

### Responsiveness and accessibility

At 900px and below, the panels stack and the profile becomes a compact header. At 600px and below, the portrait is hidden to leave room for the conversation. The page height uses dynamic viewport units (`dvh`), which adapt as a mobile browser's toolbars appear and disappear. We loaded the app at the three sizes in Figure 7 and found no horizontal scrolling at any of them (R-RES-1).

Accessibility was guided by WCAG 2.2 AA (W3C, 2024):

- **Settings:** users can change text size, increase text spacing, switch to high contrast, and turn off decorative fonts or the background image. Choices are saved between visits.
- **Contrast:** the main colour pairs exceed the 4.5:1 minimum: 14.6:1 for burgundy and cream, 7.6:1 for white on green, and 7.2:1 for the answer buttons.
- **Keyboard:** shortcuts focus the message box (/) and open settings (S), download (D) and upload (U).
- **Assistive technology:** images have alternative text, the answer options are a labelled group, the server status is announced, and the page language is declared.

### Known limitations

Comparing the final build with our requirements showed several gaps:

- New messages are not announced to screen readers (R-ACC-4). This is the most significant gap and would be fixed first, using an ARIA live region.
- The typing indicator has no "Freddie is thinking..." text label, and the message box itself stays enabled while waiting (R-UI-6, R-UI-7).
- The suggested starter questions from the prototypes exist in the data but are not displayed (R-CON-17), and fallback replies do not suggest a topic (R-CON-10). New users therefore get less guidance than planned.
- There is no on-screen note that the app is unofficial and classroom friendly (R-UI-12).
- Text size is inside the settings menu rather than always visible (R-ACC-7), and it does not affect the answer buttons.
- Saved chats that contain an audio clip or the safety message are rejected on upload, because the file check only accepts plain text messages from the user and Freddie.
- The portrait is hidden on phones, although R-UI-8 asks for it to stay visible. We prioritised space for the conversation.
- The message box placeholder has a contrast of about 3.8:1, below the 4.5:1 target (R-ACC-1), and the bubble animation does not respect the reduced-motion setting.

We have not yet tested the interface with real users. With more time, we would walk participants matching each persona through their journey and use the results to prioritise these fixes.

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


<p align="center"><b><i>Figure 8. Diagram explaining the path the user input follows, from the moment the user inputs their message, the data structure created and sent to the server and the handling of the server response</i></b></p>

**Step 1. Capturing input**
 The user can type a message in the InputBox (limited to 500 characters by the input itself) or click one of Freddie's suggested answers in AnswerOptions. Both routes end in the same function, sendText() in ChatWindow, so typed and clicked answers are handled the same way. A submitted form first calls event.preventDefault(), trims the text and resets the field. sendText() then stops early if a request is already in progress (isDisabled) or if isValidMessage() fails. Empty messages are ignored with a console warning, and messages over 500 characters trigger an alert. Nothing is sent to the server in either case.

**Step 2. Building and sending the request**
 Once the text is valid, the Send button is disabled to prevent duplicate requests. The user's message is created as a MessageType ({ id: Date.now(), text, sender: 'user' }). Because the server is stateless, the client rebuilds the conversation context from chat history on every turn. buildConversationContext() reads the last message's topicId, the ten most recent replyIds and every topicId seen so far. These are combined with the message into a ChatRequestInterface payload. The user's message and a typing indicator are added to the chat straight away, so the interface responds before the server does. requestReply() then POSTs the payload as JSON to /api/messages/send.

**Step 3. Handling the reply**
If the request succeeds, the body is parsed into an array of MessageType. The client waits (replyWaitTime) to simulate Freddie typing, removes the indicator and calls showReplies(), which adds each reply 300 ms apart. MessageView renders each message by its sender and shows AnswerOptions under the latest one. If the server returns an error (such as a 400 for invalid text) or the network fails, the catch block removes the indicator and shows Freddie's fallback message, "Sorry darling, I'm unable to respond at the moment." In every case, the finally block re-enables the Send button, so the user is never left with a locked interface.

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


<p align="center"><b><i>Figure 9. Diagram of the data flow of the user message and it's mutations generated by the server</i></b></p>


**Important mentions**
- The client holds the state in order for the back-end to be simpler, for tests to be more efficiently created and to ensure that each request carries all the required data
- The earlier mentioned ChatRequestInterface and MessageType live in a shared environment, ensuring that both the server and the client agree on only one contract
- All functions that exist in the front-end and back-end are properly documented via JSDocs (See Figure 10).

<p align="center">
  <img src="assets/JSDoc_example.png" alt="A screenshot of a JSDoc style comment" width="475">
</p>


<p align="center"><b><i>Figure 10. Example of a JSDoc comment</i></b></p>


## Testing, software quality, security and robustness

Testing was carried out throughout the development process to ensure the functional and non-functional requirements were met. Functional testing included checking core chat functionality, message submission, message display, input validation, character limits and multi-line text input, alongside testing different conversational interactions and ensuring messages were successfully communicated between the frontend and backend. Integration testing was used to verify communication between the React client, Express server and shared TypeScript package. Usability and accessibility were considered through the consistency of the UI, keyboard only compatability and the behaviour of inputs, while responsive behaviour was checked to ensure the application remained usable across different screen sizes. Non-functional testing focused on reliability, maintainability and robustness of the system. Security and robustness were supported through input validation, handling and managing of server requests and errors, and avoiding the exposure of sensitive configuration information. Although the application was tested against its key requirements, there are still some limitations such as automated accessibility, security and cross-device testing.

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
- User experience and interface design section: Claude (Anthropic) was used to turn Dan's notes and Sorin's draft into prose, check the claims against the code, calculate contrast ratios and capture the screenshots. AI was also used to locate the figures and match the design against accessibility rules for Sorin's draft
- The interface prototypes were generated with Figma Make from prompts written by Dan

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

Nielsen, J. (2000, July 22). _End of web design_. Nielsen Norman Group. https://www.nngroup.com/articles/end-of-web-design/

W3C. (2024, December 12). _Web content accessibility guidelines (WCAG) 2.2_. https://www.w3.org/TR/WCAG22/
