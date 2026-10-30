# Journey Maps

## Bob: Finding out where Queen got their name from

### Discover

- **Does:** Gets a message from a friend that they think he would love this site.

### First Impression

- **Does:** Connects to website and is greeted with just a text field and send button.
- **Thinks:** "Okay so I put my message in the text field and hit send to send the message."
- **Feels:** This is simple and easy to use. I'm surprised there's no login or something.
- **Pain Point:** If the site loaded as desktop version it would be irritating for me.
- **Opportunity:** Mobile-first, adaptive scale of website so it fits in every device equally.

### Start Chatting

- **Does:** Taps text box and phone keyboard comes up. Types their message and hits send. Freddie gets an icon and a change in animation to him "thinking".
- **Thinks:** "Okay he got my message and is now writing his reply."
- **Feels:** The program is reading my message, I like that it lets me know that instead of just sitting still. I know I just need to wait for a reply.
- **Pain Point:** If tapping the chat box makes the on-screen keyboard cover up the text field he won't be able to see what he is typing.
- **Opportunity:** Freddie shows he is thinking and this gives the system time to process the response as well as account for network speed without the user thinking the program is just sitting there. Input box stays visible above the keyboard and chat scrolls to make room.

### Receive Response

- **Does:** A message bubble pops up in the middle of the screen showing a one or two sentence reply from Freddie. It lingers on the screen until the next message is sent. As soon as the message starts to appear Freddie starts a talking animation.
- **Thinks:** "Oh he replied and it's not a huge copy and paste from Wikipedia!"
- **Feels:** I got an obvious indication that he had replied and it felt like an actual conversation instead of an entire lecture. That is a satisfying response. I feel engaged and want to keep talking.
- **Pain Point:** The bubble could end up being too big to fit on small screens, causing the reply to be cut off and not be readable.
- **Opportunity:** A per-screen rendering that takes screen dimensions into account.

### Sends a Goodbye Message

- **Does:** Types "Goodbye" or similar into chat.
- **Thinks:** "Might as well be polite to this robot but who knows maybe there's a response for it."
- **Feels:** I'm just about ready to stop here.

### Freddie Says Goodbye

- **Does:** The system sends back a goodbye message with directions to a button to download a copy of the chat. If this button is clicked it gives two options, download chat or upload chat.
- **Thinks:** "Oh so I can save my chat and pick it back up again later! Cool!"
- **Feels:** I'm inclined to come back to this a little bit more now that I know I can save my chats and share them with other people.
- **Pain Point:** Downloading chats could break between updates or with weird characters in them.
- **Opportunity:** Save chats as a versioned JSON file. Validate it on upload.

### Sends a Reference to a Song Lyric

- **Does:** Types "Hey Freddie would you rather bike to work or drive?"
- **Thinks:** "Haha it would be silly if he mentioned the song!"
- **Feels:** I doubt it will actually come back with a response but if it does I would love to share the chat with people so we can see what other references there are.

### Freddie Replies with Song Lyrics

- **Does:** Freddie sends "I want to ride my bicycle!"
- **Thinks:** "Oh cool he actually mentioned the song lyrics! I've gotta find out what else he can reference now."
- **Feels:** It's very satisfying that there are little easter eggs that I can look for. Now I want to send this chat to my friend to show him and see what else we can find.
- **Pain Point:** Can't possibly handle every reference to a song lyric so it could be disappointing when one falls flat.
- **Opportunity:** Various song lyric related responses for when a response doesn't have a registered reply. These replies redirect towards actual conversation points. Possibly loose keyword matching would help for references. Hints for easter eggs.

---

> **AI use:** Journey map content written by Dan Ball. Spelling corrections and markdown formatting (headings, bullet points, layout) applied by Claude (Anthropic, Claude Opus 5.5) via Claude Code. No journey map content was added or changed by AI beyond spelling, capitalisation and minor punctuation.
