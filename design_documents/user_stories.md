> File: user_stories.md
>
> Author: Toby Gore, Dan Ball
>
> AI: > 20% (Moderate)
>
> AI details: Original user stories written by Toby Gore. Rewritten into persona-based stories with IDs, MoSCoW priorities and Given/When/Then acceptance criteria by Claude (Anthropic, Claude Opus 5.5) via Claude Code, based on Toby's stories, `personas.md` and `journey_maps.md`. All content reviewed and edited by Dan Ball.

# User Stories

Each story is written for one of the personas in `personas.md`, or for the accessibility users identified in `stakeholder_analysis.md`. Stories come from the pain points and opportunities in `journey_maps.md` (see its Key Takeaways table), apart from US-S7 and US-S8, which come from the safeguarding analysis in `sensitive_topics.md`.

- **ID:** `US-<persona letter><number>`. B = Bob, S = Sally, E = Earl, A = Accessibility user.
- **Priority:** MoSCoW. **Must** have, **Should** have, **Could** have, **Won't** have (this release).
- **Acceptance criteria:** Given / When / Then, so each criterion can become a test case.

## Summary

| ID | Persona | Story | Priority |
|---|---|---|---|
| US-B1 | Bob | Use the site comfortably on a phone | Must |
| US-B2 | Bob | Short, conversational replies | Must |
| US-B3 | Bob | Song-lyric easter eggs | Could |
| US-B4 | Bob | Download and upload a chat | Should |
| US-S1 | Sally | Inappropriate questions redirected in character | Must |
| US-S2 | Sally | Know the content is classroom friendly | Should |
| US-S3 | Sally | Suggested starter and follow-up questions | Should |
| US-S4 | Sally | Make text bigger for a projector | Should |
| US-S5 | Sally | Scroll back through the conversation | Must |
| US-S6 | Sally | Know when Freddie can't be reached | Should |
| US-S7 | Sally | Respond responsibly to a student at risk | Must |
| US-S8 | Sally | Honest answers to questions Freddie can't answer himself | Should (pending) |
| US-E1 | Earl | Large, clear text and buttons | Must |
| US-E2 | Earl | Understood despite spelling mistakes | Should |
| US-E3 | Earl | Know Freddie is replying | Must |
| US-E4 | Earl | Freddie asks directed questions with tap-to-answer options | Should |
| US-E5 | Earl | Reopen a saved chat without help | Should |
| US-E6 | Earl | Historically accurate answers | Must |
| US-A1 | Accessibility user | Use the site with a keyboard only | Must |
| US-A2 | Accessibility user | Use the site with a screen reader | Must |

## Bob

### US-B1: Use the site comfortably on a phone (Must)

As Bob, I want the site to fit my phone properly, so that I can chat without zooming or losing sight of what I'm typing.

- **Given** I open the site on a phone screen 360px wide, **when** the page loads, **then** all content fits the screen width with no horizontal scrolling.
- **Given** I tap the message box on a phone, **when** the on-screen keyboard opens, **then** the message box stays visible above the keyboard.
- **Given** Freddie sends a reply, **when** it appears on a small screen, **then** the whole reply is readable without being cut off.

### US-B2: Short, conversational replies (Must)

As Bob, I want Freddie to reply in a sentence or two, so that it feels like a conversation rather than reading a Wikipedia page.

- **Given** I send any message, **when** Freddie replies, **then** the reply is no longer than three sentences.
- **Given** I send any message, **when** Freddie replies, **then** the reply is written in Freddie's voice (first person, in character).

### US-B3: Song-lyric easter eggs (Could)

As Bob, I want Freddie to slip Queen lyrics into his replies when I hint at a song, so that I have something fun to find and share with my friends.

- **Given** I send a message that references a Queen song (for example "would you rather bike to work or drive?"), **when** Freddie replies, **then** the reply includes a matching lyric (for example "I want to ride my bicycle!").
- **Given** I send a message that has no matching reply, **when** Freddie replies, **then** he sometimes uses a lyric-themed fallback that steers back to a topic he can talk about.

### US-B4: Download and upload a chat (Should)

As Bob, I want to download my chat and upload it again later, so that I can carry on another time or share it with a friend.

- **Given** I have sent at least one message, **when** I choose "Download chat", **then** a JSON file containing the whole conversation and a format version number is saved to my device.
- **Given** I have a chat file I downloaded earlier, **when** I upload it, **then** the conversation is shown exactly as it was and I can carry on chatting.
- **Given** I upload a file that is not a valid chat file (wrong type, edited, corrupted or from an unsupported version), **when** the upload is checked, **then** the current chat is left unchanged and I am told the file could not be loaded.
- **Given** a chat contains special characters or emoji, **when** I download and upload it again, **then** every message appears exactly as it was sent.
- **Given** I say goodbye to Freddie, **when** he replies, **then** his goodbye mentions that I can download the chat.

## Sally

### US-S1: Inappropriate questions redirected in character (Must)

As Sally, I want Freddie to steer inappropriate questions back to his music, so that I can use the site in front of a class without being embarrassed.

- **Given** a message contains offensive language, **when** Freddie replies, **then** he does not repeat the language and he redirects to a music topic in character.
- **Given** a message asks about a topic listed as unsuitable for a classroom (see the sensitive topics document), **when** Freddie replies, **then** he politely changes the subject in character rather than answering or showing an error.
- **Given** Freddie has redirected a question, **when** the reply is shown, **then** the conversation carries on normally and the next message is answered as usual.

### US-S2: Know the content is classroom friendly (Should)

As Sally, I want to see that the replies are suitable for children, so that I can trust the site before I show it to a class.

- **Given** I open the site, **when** the page loads, **then** a short note says that Freddie's replies are kept classroom friendly.
- **Given** the note is shown, **when** I start chatting, **then** it does not cover the chat or the message box.

### US-S3: Suggested starter and follow-up questions (Should)

As Sally, I want suggested questions to pick from, so that the lesson gets going quickly and the class can choose where the conversation goes next.

- **Given** I open the site and no messages have been sent, **when** the page loads, **then** at least three suggested starter questions are shown.
- **Given** I tap a suggested question, **when** it is selected, **then** it is sent as my message straight away.
- **Given** Freddie has replied about a topic, **when** the reply is shown, **then** follow-up questions related to that topic are suggested underneath it.
- **Given** a suggested question has already been asked in this chat, **when** new suggestions are shown, **then** that question is not suggested again.

### US-S4: Make text bigger for a projector (Should)

As Sally, I want one easy control to make the text bigger, so that students at the back of the classroom can read it.

- **Given** the site is open on a large screen or projector, **when** the page loads, **then** the text and layout scale up to suit the screen size.
- **Given** I use the text size control, **when** I make the text larger, **then** all messages and the message box get bigger without the layout breaking or needing horizontal scrolling.
- **Given** I am on any screen, **when** I look for the text size control, **then** it is visible without opening a menu.

### US-S5: Scroll back through the conversation (Must)

As Sally, I want earlier messages to stay in the chat, so that I can go back to something Freddie said when a student asks about it.

- **Given** several messages have been sent, **when** a new message arrives, **then** all earlier messages are still in the chat in the order they were sent.
- **Given** a new message arrives, **when** it is added, **then** the chat scrolls to show it.
- **Given** I have scrolled up to an earlier message, **when** I scroll back down, **then** I can return to the latest message.

### US-S6: Know when Freddie can't be reached (Should)

As Sally, I want to be told when Freddie can't reply, so that the class doesn't sit watching a frozen screen.

- **Given** the server cannot be reached, **when** I send a message, **then** within 10 seconds Freddie's side shows an in-character message saying he can't reply right now.
- **Given** a message failed to send, **when** the connection comes back, **then** I can send the message again without retyping it.
- **Given** the server returns an error, **when** the error is handled, **then** the page keeps working and no technical error text is shown.

### US-S7: Respond responsibly to a student at risk (Must)

As Sally, I want the app to respond responsibly if a student says something that suggests they're at risk, so that I can trust it around children.

- **Given** a message suggests self-harm or that the user is being harmed, **when** the app replies, **then** it shows a fixed, out-of-character message pointing to Childline (0800 1111) and Samaritans (116 123).
- **Given** the safety message is shown, **when** it appears, **then** it looks different from Freddie's messages and is never randomised or written as a joke.
- **Given** the safety message has been shown, **when** the user sends another message, **then** the conversation carries on normally.

### US-S8: Honest answers to questions Freddie can't answer himself (Should, pending team decision)

As Sally, I want a short factual note when Freddie can't answer something himself, so that my students' sincere questions still get an honest answer.

- **Given** a question about Freddie's illness or death, **when** the app replies, **then** Freddie redirects in character and a separate info note gives a short, respectful fact sourced from `historical_research.md`.
- **Given** an info note is shown, **when** it appears, **then** it is visually distinct from Freddie's messages and never written in his voice.
- **Given** an info note is shown, **when** a screen reader reaches it, **then** it is announced as a note, not as a message from Freddie.

This story depends on the team decision in `sensitive_topics.md` on whether the app ever states the facts of Freddie's death. If the team decides against it, it moves to Won't Have.

## Earl

### US-E1: Large, clear text and buttons (Must)

As Earl, I want large, high-contrast text and buttons on an uncluttered screen, so that I can read the messages and press the right thing.

- **Given** I open the site, **when** the page loads, **then** message text is at least 16px and all text meets a contrast ratio of at least 4.5:1 (WCAG 2.2 AA).
- **Given** I am using a touch screen, **when** I tap a button, **then** every button's touch target is at least 44 by 44 pixels.
- **Given** I am chatting, **when** I look at the screen, **then** only Freddie, the chat, the message box and the send, save and text size controls are shown.

### US-E2: Understood despite spelling mistakes (Should)

As Earl, I want Freddie to understand me even when I make spelling mistakes, so that I get a proper answer without having to retype.

- **Given** I send "do you remeber playing wembley in 86", **when** Freddie replies, **then** I get the Wembley 1986 answer, not the fallback.
- **Given** my message matches no topic even with loose matching, **when** Freddie replies, **then** he gives an in-character fallback that suggests a topic I could ask about.
- **Given** I send a message in capital letters or without punctuation, **when** it is matched, **then** I get the same answer as the correctly written message.

### US-E3: Know Freddie is replying (Must)

As Earl, I want a clear sign that Freddie is working on his reply, so that I know my message went through and nothing is broken.

- **Given** I send a message, **when** it has been sent, **then** a "Freddie is thinking..." label and animation appear straight away.
- **Given** Freddie's reply arrives, **when** it is shown, **then** the thinking label and animation disappear.
- **Given** Freddie is thinking, **when** I look at the message box, **then** it is clearly shown as disabled until the reply arrives.

### US-E4: Freddie asks questions back (Should)

As Earl, I want Freddie to ask me about my own memories with simple answers I can tap, so that it feels like a two-way conversation without lots of typing.

- **Given** I tell Freddie I saw Queen live, **when** he replies, **then** he asks me a question with between two and four answer buttons.
- **Given** Freddie has asked me a question, **when** I tap an answer, **then** it is sent as my message and Freddie's reply responds to that specific answer.
- **Given** Freddie has asked me a question, **when** I type an answer that matches one of the options (for example "near the front"), **then** I get the same reply as if I had tapped that option.
- **Given** Freddie has asked me a question, **when** I type an answer that matches none of the options, **then** he gives a warm general reply and the conversation carries on.
- **Given** answer buttons are shown, **when** I tap one, **then** each button meets the touch target size in US-E1.

### US-E5: Reopen a saved chat without help (Should)

As Earl, I want saving and reopening a chat to be explained in plain words, so that I can carry on yesterday's conversation without ringing my granddaughter.

- **Given** I download a chat, **when** the download finishes, **then** a message confirms the chat was saved and says where to find it in plain words.
- **Given** I download a chat, **when** the file is saved, **then** its name includes the date (for example `freddie-chat-2026-12-04.json`).
- **Given** I open the site, **when** I look for a way to carry on a saved chat, **then** a clearly labelled button with a one-line explanation is visible.
- **Given** I pick the wrong file, **when** the upload is checked, **then** Freddie explains in plain words that it isn't a saved chat, and nothing breaks.

### US-E6: Historically accurate answers (Must)

As Earl, I want Freddie's facts to be correct, so that I can trust what he says about the concerts I went to.

- **Given** Freddie gives a date, place, song or event, **when** it is checked against the historical research document, **then** it matches a referenced source.
- **Given** I ask about something Freddie would not know (an event after November 1991), **when** he replies, **then** he answers in character without inventing facts.

## Accessibility User

### US-A1: Use the site with a keyboard only (Must)

As a user who can't use a mouse or touch screen, I want to do everything with a keyboard, so that I can chat with Freddie like anyone else.

- **Given** I only use a keyboard, **when** I press Tab, **then** focus moves through every control in a logical order.
- **Given** a control has keyboard focus, **when** I look at the screen, **then** it has a clearly visible focus indicator.
- **Given** the message box has focus, **when** I press Enter, **then** my message is sent.
- **Given** I am using a keyboard, **when** I use the download and upload controls, **then** they work without a mouse.

### US-A2: Use the site with a screen reader (Must)

As a user with a visual impairment, I want the site to work with my screen reader, so that I can follow the conversation.

- **Given** I am using a screen reader, **when** Freddie's reply arrives, **then** it is read out automatically (for example through an ARIA live region).
- **Given** I am using a screen reader, **when** I move through the page, **then** every button and the message box have a descriptive label.
- **Given** an image of Freddie is shown, **when** the screen reader reaches it, **then** it has alt text.

## Won't Have (This Release)

These came from the original user stories or the requirements but are out of scope for this release. Listing them with reasons shows the scope decisions behind the stories above.

| Original story                                                                                             | Reason                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "As a user I would like to hear Freddie's voice as it so beautiful"                                        | Audio needs sourcing, copyright checks and captions (WCAG) and is not needed for the core conversation. Deferred to a polishing stage if time allows (issue #15). |
| "As a user I want a simple button to replay Freddie's voice messages in case I miss what he said"          | Depends on voice playback above.                                                                                                                                  |
| "As a user I want an easy way to save my favourite messages from Freddie so I can find them quickly later" | Low value for the personas compared to the effort. Downloading the whole chat (US-B4) covers keeping a conversation.                                              |
| Saved chat history on the site, with accounts                                                              | Would mean storing personal data on the server (UK GDPR) and building accounts. Download and upload (US-B4, US-E5) was chosen instead.                            |
| "As a user I want soft, calming colors on the screen so the app feels soothing to use"                     | Not dropped: this is a visual design requirement rather than a user story, so it moves to the colour scheme section of `requirements.md`.                         |

## Original Stories

Where each of the original stories ended up.

| Original story | Now |
|---|---|
| See message history with Freddie | US-S5 |
| A place to write my messages | US-B1, US-E1 |
| A way to send my messages | US-A1, US-E3 |
| Freddie sends messages back | US-B2 |
| Simple, easy buttons | US-E1 |
| Talks as if I am actually chatting to Freddie | US-B2, US-E4 |
| Hear Freddie's voice | Won't Have |
| Scalable, clear text size | US-S4, US-E1 |
| Responds with humour and passion | US-B2, US-B3 |
| Clear indicator when Freddie is replying | US-E3 |
| Replay Freddie's voice messages | Won't Have |
| Soft, calming colours | Moved to `requirements.md` |
| Save favourite messages | Won't Have |
