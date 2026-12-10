> File: requirements.md
>
> Author: Ben Garratt, Dan Ball
>
> AI: > 50% (Extensive)
>
> AI details: Original requirements written by Ben Garratt. Restructured into MoSCoW requirements with IDs, rationale and traceability by Claude (Anthropic, Claude Opus 5.5) via Claude Code, based on Ben's requirements, the coursework brief, `user_stories.md`, `journey_maps.md`, `sensitive_topics.md` and GitHub issues #15, #21 and #22. To be reviewed by Dan Ball and agreed with the team.

# System Requirements

## How to Read This Document

- **ID:** `R-<area>-<number>`, for example `R-CON-3`. IDs are used by the test plan and the report.
- **Priority:** MoSCoW.
  - **Must:** required by the coursework brief, or the app fails a persona without it.
  - **Should:** important to a persona's journey, but the app still works without it.
  - **Could:** improves the experience if time allows.
  - **Won't:** deliberately out of scope for this release. Listed with reasons in [Won't Have](#wont-have-this-release).
- **Rationale:** why the requirement exists and why it has that priority.
- **Traces:** the user stories (`user_stories.md`), brief requirements or issues it comes from.

Requirements marked **(pending)** depend on a team decision that has not been made yet.

---

## 1. Architecture and Constraints (ARC)

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-ARC-1 | The system must run as a React frontend with an Express backend, written in TypeScript. | Must | Required by the brief. TypeScript chosen for shared types between frontend and backend. | Brief |
| R-ARC-2 | Freddie's replies must be produced by the team's own application logic from structured JSON data. No LLM or external generative AI service may produce the core conversation. | Must | The brief forbids an LLM for the core conversational experience. | Brief, #15 |
| R-ARC-3 | The frontend and backend must exchange messages as JSON through the Express API routes defined in the shared `APIRoutes` class. | Must | The brief requires meaningful frontend/backend integration. One shared route list keeps both sides in step. | Brief |
| R-ARC-4 | Data types used by both frontend and backend must be defined once in `shared/src`. | Must | Single source of truth for message formats, as set out in `the_commandments.md`. | `the_commandments.md` |
| R-ARC-5 | The conversation data must be stored in JSON files separate from the code, so replies can be added or changed without changing code. | Must | Keeps conversation content maintainable and lets non-developers on the team write replies. | Brief |

## 2. Conversation (CON)

### 2a. Freddie's replies

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-CON-1 | Freddie must reply in character, in the first person. | Must | The core of the experience. Users want to feel they are talking to Freddie. | US-B2 |
| R-CON-2 | Each reply must be no longer than three sentences. | Must | Bob dislikes long paragraphs, Sally reads replies aloud, and Earl loses track of long text. | US-B2 |
| R-CON-3 | Every date, place, song or event Freddie states must match a referenced source in `historical_research.md`. | Must | Earl was there and will notice mistakes. Inaccuracy would also undermine Sally's lesson. | US-E6 |
| R-CON-4 | Freddie must not show knowledge of events after 24 November 1991, and must answer questions about later events in character without inventing facts. | Must | Keeps Freddie believable and avoids fabricated information. | US-E6 |
| R-CON-5 | Facts listed under Disputed Facts in `historical_research.md` must be phrased as that document advises. | Should | Avoids stating contested claims as fact. | US-E6 |
| R-CON-6 | Freddie must speak from an agreed point in his life. **(pending)** Suggested: around 1986-1987. | Should | Decides what Freddie can talk about first-hand and keeps his illness out of his own voice. | `historical_research.md` |

### 2b. Understanding the user

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-CON-7 | User messages must be normalised before matching: lower case, punctuation removed and spaces tidied. | Must | Messages typed in capitals or without punctuation should get the same answer. | US-E2 |
| R-CON-8 | A message must match a topic when it contains that topic's keywords, not only when it exactly equals a trigger phrase. | Must | Real users wrap questions in extra words ("hi freddie, how are you?"). Exact matching would send most messages to the fallback. | US-E2, US-B2 |
| R-CON-9 | Matching must tolerate small spelling mistakes in keywords. | Should | Earl types slowly with one finger and makes typos. | US-E2 |
| R-CON-10 | When no topic matches, Freddie must reply with an in-character fallback that suggests a topic he can talk about. | Must | A generic error message breaks character and leaves the user stuck. | US-E2 |
| R-CON-11 | The system should have more than one reply for common topics and fallbacks, chosen so the same reply is not given twice in a row. | Should | Repeated identical replies make Freddie feel robotic. | US-B2 |

### 2c. Directed conversation

Freddie does not try to understand open-ended answers. When he asks a question, he offers a small set of answers. See Design Decision: Directed Conversations in `journey_maps.md`.

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-CON-12 | A reply may include between two and four answer options, shown as buttons under Freddie's message. | Must | Lets user choices change where the conversation goes, as the brief requires, while keeping the conversation tree buildable and testable. | Brief, US-E4, US-S3 |
| R-CON-13 | Each answer option must lead to its own reply in the conversation data. | Must | The user's choice must visibly change Freddie's response. | Brief, US-E4 |
| R-CON-14 | Tapping an answer option must send it as the user's message. | Must | Earl can answer without typing. | US-E4 |
| R-CON-15 | A typed message that matches one of the current answer options must be treated the same as tapping that option. | Should | Users who type instead of tapping still get the right reply. | US-E4 |
| R-CON-16 | The system must remember which question Freddie last asked, so the next message is matched against that question's options first. | Must | Without this, answer options cannot work. | US-E4 |
| R-CON-17 | When no messages have been sent, at least three suggested starter questions must be shown. | Should | Gets a lesson going quickly and shows new users what to ask. | US-S3 |
| R-CON-18 | After a reply, follow-up questions related to that topic should be suggested, leaving out questions already asked in this chat. | Should | Lets a class steer the conversation and stops it feeling scripted. | US-S3 |
| R-CON-19 | Freddie could reply with a matching Queen lyric line when a message references a song. | Could | Easter eggs encourage exploring and sharing. Lyric lines are limited by R-LEG-3. | US-B3 |

### 2d. Sensitive topics and safeguarding

Topic handling levels (Open, Careful, Redirect, Safety response) are defined in `sensitive_topics.md`.

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-CON-20 | Messages containing offensive language must get an in-character redirect that does not repeat the language. | Must | The app is used in classrooms. | US-S1 |
| R-CON-21 | Messages about topics marked Redirect in `sensitive_topics.md` must get an in-character redirect to a music topic, not an answer or an error. | Must | Keeps the app suitable for children without breaking character. | US-S1 |
| R-CON-22 | Questions about Freddie's sexuality must not be treated as offensive. Freddie must answer as a private person, as he did in real life. | Must | Treating the question as rude would imply his sexuality is shameful. | `sensitive_topics.md` |
| R-CON-23 | Topics marked Careful in `sensitive_topics.md` must be answered briefly and factually, without graphic detail or invented opinions. | Must | Covers the Zanzibar Revolution, Sun City, religion and living people. | US-S1, US-E6 |
| R-CON-24 | Messages suggesting self-harm or that the user is being harmed must get a fixed, out-of-character safety message with Childline and Samaritans contact details. | Must | Safeguarding for a service likely to be used by children (ICO Children's Code). | US-S7 |
| R-CON-25 | Questions Freddie cannot answer himself, such as how he died, should get an in-character redirect plus a separate, factual info note. **(pending)** | Should | Gives students an honest answer without Freddie acting out his own death. | US-S8 |

## 3. Chat Interface (UI)

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-UI-1 | The system must show a message box and a send button at the bottom of the screen. | Must | The core way to talk to Freddie. Matches Jakob's Law: users expect chat apps to work this way. | US-B1, US-E1 |
| R-UI-2 | Pressing Enter in the message box must send the message. | Must | Expected chat behaviour, and needed for keyboard-only users. | US-A1 |
| R-UI-3 | User messages must appear on the right and Freddie's messages on the left. | Must | Standard chat layout that users already understand. | US-S5 |
| R-UI-4 | All messages in the current chat must stay visible in a scrollable history, in the order they were sent. | Must | Sally needs to scroll back to earlier replies during a lesson. | US-S5 |
| R-UI-5 | The chat must scroll automatically to show each new message. | Must | Users should not have to scroll to see Freddie's reply. | US-S5 |
| R-UI-6 | A "Freddie is thinking..." label and animation must appear while waiting for a reply, and disappear when it arrives. | Must | Earl and Sally's class need to know the app hasn't frozen. | US-E3 |
| R-UI-7 | The message box must be visibly disabled while waiting for a reply. | Must | Prevents double sending and makes the waiting state obvious. | US-E3, #22 |
| R-UI-8 | A picture of Freddie must be shown beside the chat as the visual focus on larger screens, and stay visible on phones without crowding the chat. | Must | Gives the conversation a face and makes it feel personal. | `journey_maps.md` |
| R-UI-9 | Freddie's picture could animate while he is thinking and while a reply appears. | Could | Adds life to the experience, but the app works without it. | `journey_maps.md` |
| R-UI-10 | Freddie's replies could appear one character at a time. | Could | Feels more like live typing. Must not delay screen readers (R-ACC-4). | Previous 3a.6 |
| R-UI-11 | Messages could show the time they were sent. | Could | Useful when a downloaded chat is reopened later. | Previous 3a.9 |
| R-UI-12 | A short note on screen must say that replies are kept classroom friendly and that the app is an unofficial, fan-made recreation not affiliated with Queen. The note must not cover the chat or message box. | Should | Sally needs to trust the content. Users should not think they are talking to the real Freddie or that Queen endorse the app. | US-S2, `sensitive_topics.md` |

## 4. Saving Chats (SAV)

Chats are saved by download and upload only. There are no accounts and no chat history is stored on the server. See Design Trade-Off: Saving Chats in `journey_maps.md`.

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-SAV-1 | The user must be able to download the current chat as a JSON file, leaving out temporary messages such as the typing indicator. | Should | The only way to keep or share a chat. | US-B4 |
| R-SAV-2 | The downloaded file must include a format version number. | Should | Lets future versions of the app recognise older files. | US-B4 |
| R-SAV-3 | The downloaded file's name must include the date, for example `freddie-chat-2026-12-04.json`. | Should | Earl and Sally need to find the right file later. | US-E5 |
| R-SAV-4 | After a download, a message must confirm the chat was saved and say where to find it in plain words. | Should | Earl doesn't know where tablets put downloaded files. | US-E5 |
| R-SAV-5 | The user must be able to upload a previously downloaded chat and carry on chatting. | Should | Picks a conversation back up. | US-B4, US-E5 |
| R-SAV-6 | An uploaded file must be checked before use. If it is not a valid chat file of a supported version, the current chat must be left unchanged and the user told in plain words. | Must | Uploaded files are untrusted input (see R-SEC-6). | US-B4, US-E5 |
| R-SAV-7 | Download and upload must keep special characters and emoji exactly as sent. | Should | Avoids corrupted chats. | US-B4 |
| R-SAV-8 | Freddie's goodbye replies should mention that the chat can be downloaded. | Should | Tells users the feature exists at the moment they need it. | US-B4 |

## 5. Visual Design (VIS)

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-VIS-1 | The system must use one consistent colour scheme and visual style across all components, defined once as shared style variables. | Must | Consistency is part of the brief's "well-designed user interface" and the UX criterion. | Brief |
| R-VIS-2 | The colour scheme should use soft, calming colours. Exact colours to be agreed by the team and recorded here. **(pending)** | Should | From the original user stories. Replaces the `xxx` placeholders in the previous version. | Original user stories |
| R-VIS-3 | User messages and Freddie's messages must have clearly different bubble colours. | Must | Users must be able to tell at a glance who said what. | US-S5 |

## 6. Accessibility (ACC)

Target: WCAG 2.2 level AA (W3C, 2024).

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-ACC-1 | All text must meet a contrast ratio of at least 4.5:1. | Must | WCAG 2.2 AA. Earl's eyesight and projected screens both need strong contrast. | US-E1 |
| R-ACC-2 | Message text must be at least 16px by default. | Must | Readable for Earl without zooming. | US-E1 |
| R-ACC-3 | Every control must be usable with a keyboard only, in a logical order, with a clearly visible focus indicator. | Must | WCAG 2.2 AA. | US-A1 |
| R-ACC-4 | New messages from Freddie must be announced by screen readers, for example through an ARIA live region. | Must | Screen reader users would otherwise miss replies. | US-A2 |
| R-ACC-5 | Every control must have a descriptive accessible label, and every image must have alt text. | Must | WCAG 2.2 AA. | US-A2 |
| R-ACC-6 | Every button's touch target must be at least 44 by 44 pixels. | Must | Earl presses the wrong thing on small buttons. | US-E1, US-E4 |
| R-ACC-7 | A text size control must be visible without opening a menu, and enlarging text must not break the layout. | Should | Sally's projector, Earl's eyesight. | US-S4 |
| R-ACC-8 | Nothing on screen may flash more than three times per second. | Must | WCAG 2.2 requirement to avoid triggering seizures. | Previous 1d.II.3 |
| R-ACC-9 | The page must declare its language (English). | Should | Lets screen readers use the right pronunciation. | Previous 1d.III.4 |
| R-ACC-10 | Any audio must have captions or a text equivalent. | Must (if audio is used) | WCAG 2.2 AA. Only applies if R-AUD-1 is accepted. | Previous 1d.I.2 |

## 7. Responsiveness (RES)

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-RES-1 | The layout must work on screens from 360px wide (phones) to large displays, with no horizontal scrolling. | Must | The brief requires "a responsive and well-designed user interface". Bob only uses his phone. Raised from Could in issue #15. | Brief, US-B1, #15 |
| R-RES-2 | On phones, the message box must stay visible above the on-screen keyboard. | Must | Bob can't see what he is typing otherwise. | US-B1 |
| R-RES-3 | On large screens and projectors, text and layout should scale up to suit the screen. | Should | Students at the back of Sally's classroom need to read it. | US-S4 |

## 8. Security and Robustness (SEC)

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-SEC-1 | Messages must always be displayed as plain text, never interpreted as HTML or code. | Must | Prevents cross-site scripting (XSS) through messages or uploaded chats. | Previous 3b.1 |
| R-SEC-2 | The client must check user input before sending it: no empty messages and no messages over 500 characters. | Must | Basic input validation. The limit is a suggested value. | #21 |
| R-SEC-3 | The server must validate every request body against the shared message type and reject anything else with an error response. | Must | Never trust the client. Malformed requests must not reach the conversation logic. | #21, Previous 3b.3 |
| R-SEC-4 | The server must handle invalid input, unexpected requests and missing or broken conversation data without crashing. | Must | Robustness. | Previous 3b.4 |
| R-SEC-5 | When the server can't be reached or returns an error, the client must show an in-character message within 10 seconds, keep working, and let the user resend without retyping. No technical error text may be shown. | Should | Sally's class must not watch a frozen screen. | US-S6 |
| R-SEC-6 | Uploaded chat files must be treated as untrusted input and validated (see R-SAV-6) before any message is displayed. | Must | A hand-edited file is a way to inject content into the page. | US-B4 |
| R-SEC-7 | The system must not store personal information. Chat text must not be written to permanent server logs. | Must | UK GDPR and ICO Children's Code data minimisation. Console output during development is acceptable. | `stakeholder_analysis.md`, `sensitive_topics.md` |
| R-SEC-8 | The deployed site should be served over HTTPS. | Should | Protects messages in transit. Replaces "encrypt files over transmission". | Previous 3b.8 |
| R-SEC-9 | The server could limit how many messages one client can send per minute. | Could | Protects the server from being flooded. | Robustness |

## 9. Legal and Ethical (LEG)

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-LEG-1 | The system must follow the ICO Age Appropriate Design Code (Children's Code), as it is likely to be used by under-18s. | Must | Sally uses it with a Year 9 class. | `sensitive_topics.md` |
| R-LEG-2 | Every image, sound and other media file must have a recorded source and a licence that allows our use, listed in the asset declarations. Unlicensed media must not be used. | Must | Copyright. | `sensitive_topics.md` |
| R-LEG-3 | A reply must quote no more than one line of any song, and the song must be credited in the conversation data. | Must | Keeps lyric use within the UK quotation exception. | `sensitive_topics.md`, US-B3 |
| R-LEG-4 | The system must not use the Queen crest, album artwork or other band branding. | Must | Copyrighted artwork and brand, and avoids suggesting endorsement. | `sensitive_topics.md` |

## 10. Audio (AUD)

| ID | Requirement | Priority | Rationale | Traces |
|---|---|---|---|---|
| R-AUD-1 | Freddie's replies could play a short sound clip. **(pending)** Only allowed if every clip meets R-LEG-2 (licensed), R-ACC-10 (captioned) and the classroom-friendly rules in `sensitive_topics.md`, and R-AUD-2 is met. | Could | Downgraded from Must, as proposed in issue #15. Audio is not needed for the core conversation and carries copyright and classroom risks. | #15, #23 |
| R-AUD-2 | If audio is used, the user must be able to mute it and change its volume, and no audio may play until the user has interacted with the page. | Must (if audio is used) | Sally needs control in a classroom. Browsers also block autoplay. | Previous 2.2 |

---

## Won't Have (This Release)

| Previous requirement or idea | Reason |
|---|---|
| An LLM or AI service as the conversation backend | Forbidden by the brief for the core conversation (#15). An LLM could only extend our own system through Express, which would mean a lot of work (prompts, API calls, key security) for little value. |
| User accounts, saved conversation history on the server, conversation titles and deleting past conversations (previous 2b.1-2b.3) | Would mean storing personal data (UK GDPR) and building accounts. Download and upload was chosen instead (see `journey_maps.md`). |
| References between past and current conversations (previous 2b.4) | Needs saved history, which is out of scope. |
| Understanding and generating multiple languages (previous 2a.9) | Every reply would need translating and checking. English only for this release. |
| Responding to prompt injection, complying with the EU AI Act (previous 3b.2, 3b.6) | Not applicable: the system does not use AI. Input safety is covered by R-SEC-1 to R-SEC-6. |
| Magnifier option, on-screen keyboard and customisable shortcuts (previous 1d.II.4-6) | Already provided by operating systems and browsers. Building our own would duplicate them. R-ACC-7 covers text size. |
| Access control to conversations and account resources (previous 3b.9) | There are no accounts or stored conversations. |
| Voice replay button, saving favourite messages | See Won't Have in `user_stories.md`. |

## Changes From the Previous Version

Where each requirement from the previous version ended up. Requirements not listed were carried over with the same meaning.

| Previous | Now | Change |
|---|---|---|
| 1a.2-1a.6 (colours `xxx`, text black) | R-VIS-2, R-VIS-3 | Placeholders replaced with a pending team decision. |
| 1c.3, 1c.4 ("ai response") | R-UI-3, R-CON-1 | Reworded: replies come from our own logic, not AI. |
| 1c.7 ("via a JSON file") | R-ARC-3 | Clarified as JSON over the API. |
| 1c.9 (preset questions, Should) | R-CON-17, R-CON-18 | Expanded into starter and follow-up questions. |
| 1d.II.4-6 | Won't Have | Provided by the OS and browser. |
| 1d.IV.2 (multiple devices, Could) | R-RES-1 (Must) | Raised to Must: the brief requires a responsive interface (#15). |
| 2.1, 2.2 (audio, Must) | R-AUD-1 (Could), R-AUD-2 | Downgraded (#15) with copyright, captioning and classroom conditions. |
| 2a.2 (grammatically correct), 2a.6 (minimise fabrication) | R-CON-1, R-CON-3 | Replies are written by the team, so accuracy is checked against sources. |
| 2a.3, 2a.4 (remember the conversation, back-and-forth) | R-CON-12 to R-CON-16 | Replaced by directed conversation. |
| 2a.7, 2a.8 (only what Freddie would know) | R-CON-4 | Made specific: nothing after November 1991. |
| 2a.9 (multiple languages) | Won't Have | |
| 2b.1-2b.4 (message history) | Won't Have, R-SAV-1 to R-SAV-8 | Replaced by download and upload. |
| 3a.4, 3a.5 (preset responses, conversation trees) | R-ARC-2, R-ARC-5, R-CON-12 | Carried over and made specific. |
| 3a.7 (auto scroll) | R-UI-5 | Carried over. |
| 3a.8 (character by character, Should) | R-UI-10 (Could) | Lowered: nice to have, and needs care for screen readers. |
| 3a.9 (timestamps) | R-UI-11 | Carried over as Could. |
| 3b.2, 3b.6 (prompt injection, EU AI Act) | Won't Have | Not applicable without AI. |
| 3b.5 (inappropriate requests) | R-CON-20 to R-CON-24 | Expanded using `sensitive_topics.md`. |
| 3b.7 (no personal information) | R-SEC-7 | Carried over, plus no chat text in logs. |
| 3b.8 (encrypt over transmission) | R-SEC-8 | Made specific: HTTPS. |
| 3b.9 (access control) | Won't Have | No accounts. |

## References

W3C. (2024, December 12). *Web content accessibility guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/
