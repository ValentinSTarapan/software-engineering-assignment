> File: project_document.md
>
> Author: Valentin-Sorin Tarapan & Toby Gore & Ben Garratt
>
> AI: 40%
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

**Functional Requirements:** 
Functional requirements were found and expanded on through group discussions, analysing the briefing, user stories, research into other AI chatbots and considering the needs of the users. These discussions helped us outline the core functionality of Freddie, including guided conversations, matching, directed choices, safeguarding features, the ability to save and upload chat histories and the main gimmick of audio clips from Queen songs. Requirements were organised using unique identifiers and MoSCoW priorities (Must, Should, Could and Won't Have) to establish their importance and ensure that each requirement could be verified through testing. For example, we ultimately decided against server-side chat history, instead opting for a downloadable chat history. The initial focus was on the system's essential functionality, before we branched out into stylising and expanding conversation trees.

**Non-Functional Requirements:** 
Non-functional requirements were developed alongside the functional requirements to establish measurable standards for the application's quality, usability and reliability. These were informed by research, team discussions and consideration of the needs of users across different devices and circumstances. Key areas included accessibility, responsiveness, security, robustness, maintainability and visual consistency. For example, the application aims to meet WCAG 2.2 AA accessibility standards and support screen widths of at least 360 pixels to ensure usability across different devices. Additional requirements address secure handling of user data, consistent interface design and reliable operation. These requirements were refined to ensure they were specific and testable, allowing the team to assess not only whether the application works correctly but also whether it provides a usable, accessible and reliable experience.

# DESIGN

<!--
  Describe and justify the design you planned before implementation. Use clear, labelled diagrams or wireframes where they provide evidence; refer to them in the text.
-->

## System architecture and data flow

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
  <img src="assets/Diagrams/data_flow_diagram_horizontal.png" alt="A high-level diagram explaining the communication between the front end and the back end" width="475">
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

The interface was prototyped in Figma before development, using two rounds of wireframes (Figures X and Y). The first version split the screen evenly between a large character panel and a "Chat history" column. Suggested questions and the input box were under the character, away from the conversation. Reviewing it against our personas showed that this pulled attention away from the conversation, which is the core of the experience. It also put the input far from the replies it produced. The second version moved the suggestions and input into a single "Conversation" panel and made that panel the focus of the screen. The character stays the same size, but clutter such as the quote, the "In character" label and the message counter was removed. The "Chat file" dropdown was replaced by visible "Download chat" and "Upload chat" buttons, because hidden menus are harder to find for less confident users.

Clarity and navigation. The app is a single page with no navigation to learn, and everything happens in one conversation panel. Freddie's messages are labelled with his name and initials. Suggested messages give new users a way to start, and each one is guaranteed a real answer rather than a fallback reply. The input placeholder, "type your question here or click one of the suggested questions above", tells users both ways to take part.

Consistency. Typed questions and clicked suggestions follow the same path and look the same in the chat. Suggestions and follow-up answer options use one card style throughout, so users learn the pattern once.

Accessibility. The layout uses large text and high-contrast, mostly monochrome styling for users like Earl. A typing indicator shows that Freddie is replying. A settings menu offers small, medium and large text, saved between visits, so teachers can enlarge text on a projector (US-S4). Safety messages are styled differently from Freddie's, so they are never mistaken for part of the act (US-S7).

Responsive behaviour. The mobile wireframe keeps the same structure but narrows the character panel and stacks the download and upload buttons. The page uses a responsive viewport with breakpoints at 900 px and 600 px, so the conversation stays usable on a phone. The wireframe simulates iPhone safe-area padding because Figma cannot model a real device, so this had to be checked on real phones during development.

Trade-offs. Making the conversation the focus came at the cost of a larger, more expressive character. We accepted this because the brief centres on the conversation. Limiting the starting suggestions to three keeps the screen calm, but fewer topics are visible at a glance. Follow-up options and free text make up for this.

*AI disclaimer: AI has been used to locate the figures, explain the workflow during their creation and match it against known existing accessbility rules. Information reviewed by Sorin

<p align="center">
  <img src="assets/chat_app_desktop_v2.png" alt="A screenshot of a chatbot wireframe" width="475">
</p>

<!--
  Figure 1. Insert a numbered caption below each figure or table and describe the figure. Captions should be in Times New Roman 9-point italic bold font. One-line captions should be centred; multi-line captions should be justified. For example, this caption should be:
-->

<p align="center"><b><i>Figure Prototype. The second version of the prototyped user interface</i></b></p>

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


<p align="center"><b><i>Figure 4. Diagram of the data flow of the user message and it's mutations generated by the server</i></b></p>


**Important mentions**
- The client holds the state in order for the back-end to be simpler, for tests to be more efficiently created and to ensure that each request carries all the required data
- The earlier mentioned ChatRequestInterface and MessageType live in a shared environment, ensuring that both the server and the client agree on only one contract
- All functions that exist in the front-end and back-end are properly documented via JSDocs (See Figure JSDoc_example).

<p align="center">
  <img src="assets/JSDoc_example.png" alt="A screenshot of a JSDoc style comment" width="475">
</p>


<p align="center"><b><i>Figure JSDoc. Example of a JSDoc comment</i></b></p>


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
