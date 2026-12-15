> File: ux_section.md
>
> Author: Dan Ball & Valentin-Sorin Tarapan
>
> AI: > 50% (Extensive)
>
> AI details: Written by Claude (Anthropic, Claude Opus 5.5) via Claude Code from Dan's notes and Sorin's draft, with claims checked against the code. Backup copy of the section in `project_document(WIP).md`, which is the main version.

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
