> File: figma_design_prompts.md
>
> Author: Dan Ball
>
> AI: > 0% and < 1% (Checked by)
>
> AI details: File header added by Claude (Anthropic, Claude Opus 5.5) via Claude Code. All prompt content written by Dan Ball. The images generated from these prompts are declared in assets/prototypes/comments.md.

## Prompt 1

A web based chat app. The chat is with a historical figure (Freddie Mercury in this case) a cartoon freddie is drawn on the center-left side of the screen. For the sake of prototype it can be just a humanoid figure. There is a chat box on the bottom of the screen that allows the user to type a question. Placeholder text for that box should say "type your question here or click one of the suggested questions above". There are three boxes that allow the user to send pre-made questions that are guaranteed to get a real response instead of a fall-back response. On the right side of the screen is the text history that shows freddies replies as well as the questions you asked him. The page must be able to adjust based on screen size (for example both desktop and mobile/tablet). There should be an button in the top left corner of the screen to either export or import a chat history file.

## Prompt 2

Move the chat input box and suggested messages into the same box as chat history. Rename chat history to "Conversation" Increase the size of Chat history to have the focus of the screen, reducing emphasis on character. Keep the character the same size but reduce white space and clutter around it, including the quote and "In conversation with". Remove "Chat file" button and instead put a "Download chat" and "Upload chat" button at the top of "Conversation". Inside "Conversation" remove clutter such as "In character" and "AI portrayal for educational purposes" and "1 message"

# Prompt 2.1

Simulate enough padding at the top to simulate the effect of viewport-fit:cover on an iphone 18 pro

**Note**
Simulation of padding is done since figma prototypes are not real phones.
In practice viewport-fit: cover as well as interactive-widget:resizes-content _should_ be enough to handle formatting for phone screens but this will need to be tested during dev.
