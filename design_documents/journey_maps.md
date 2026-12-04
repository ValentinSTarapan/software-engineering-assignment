> File: journey-maps.md
>
> Author: Dan Ball
>
> AI: > 20% (Moderate)
>
> AI details: Bob's journey map written by Dan Ball, with spelling corrections, markdown formatting (headings, bullet points, layout) and consistency edits to match the agreed design applied by Claude (Anthropic, Claude Opus 5.5) via Claude Code. Sally's and Earl's journey maps, the emotion curves and the key takeaways table drafted by Claude (Anthropic, Claude Opus 5.5) via Claude Code, written to match the style of Bob's journey map and based on the personas in `personas.md`. All content reviewed and edited by Dan Ball.

# Journey Maps

Each journey follows one persona from `personas.md` through a single visit to the site. Emotion scores run from 1 (frustrated) to 5 (delighted). The opportunities found here are collected in [Key Takeaways](#key-takeaways) and linked to the user stories in `user_stories.md`.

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

- **Does:** Taps text box and phone keyboard comes up. Types his message and hits send. A typing indicator appears and Freddie's animation changes to him "thinking".
- **Thinks:** "Okay he got my message and is now writing his reply."
- **Feels:** The program is reading my message, I like that it lets me know that instead of just sitting still. I know I just need to wait for a reply.
- **Pain Point:** If tapping the chat box makes the on-screen keyboard cover up the text field he won't be able to see what he is typing.
- **Opportunity:** Freddie shows he is thinking and this gives the system time to process the response as well as account for network speed without the user thinking the program is just sitting there. Input box stays visible above the keyboard and chat scrolls to make room.

### Receive Response

- **Does:** A message bubble pops up in the chat on Freddie's side showing a one or two sentence reply. It stays in the chat so he can scroll back up to it later. As soon as the message starts to appear Freddie starts a talking animation.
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

### Bob's Emotion Curve

| Stage | Emotion (1-5) |
|---|---|
| Discover | 3 |
| First Impression | 4 |
| Start Chatting | 4 |
| Receive Response | 5 |
| Sends a Goodbye Message | 3 |
| Freddie Says Goodbye | 4 |
| Sends a Reference to a Song Lyric | 3 |
| Freddie Replies with Song Lyrics | 5 |

## Sally: Teaching her class about 70s and 80s music

### Discover

- **Does:** Another teacher mentions the site in the staff room while she is planning a music history lesson.

### First Impression

- **Does:** Opens the site on her laptop at home the night before the lesson. Sees the text field, the send button and Freddie.
- **Thinks:** "Okay that looks simple enough, but before I put this in front of thirty kids I need to know what he's going to say."
- **Feels:** Relieved there aren't a hundred buttons to learn but I'm nervous about what kind of answers it gives.
- **Pain Point:** There's nothing telling her if the content is suitable for children, so she has to test it herself before she can trust it.
- **Opportunity:** A short note on the screen saying replies are kept classroom friendly. Responses filtered so inappropriate topics get redirected.

### Tests It Before Class

- **Does:** Types "What was it like touring in the 70s?" and then tries a couple of questions that she thinks a cheeky student might ask.
- **Thinks:** "If he can handle that then he can handle Year 9."
- **Feels:** Freddie gave a fun answer and politely changed the subject on the cheeky ones. I'm happy to use this in class now.
- **Pain Point:** Freddie's real life had plenty of adult topics in it, so if one slips through it would be really embarrassing in front of a class.
- **Opportunity:** The system identifies inappropriate requests and Freddie redirects in character back to the music instead of just refusing.

### Sets Up on the Projector

- **Does:** Plugs her laptop into the projector and opens the site with five minutes before the bell.
- **Thinks:** "Can the kids at the back actually read that?"
- **Feels:** I don't have time to mess around with settings, the class is already coming in.
- **Pain Point:** Text that looks fine on a laptop is tiny on a projector from the back of the room.
- **Opportunity:** Layout scales up for big screens and a single easy to find option to make the text bigger.

### Start Chatting with the Class

- **Does:** Asks the class what they want to ask Freddie. A student shouts out "Ask him how he wrote Bohemian Rhapsody!" and she types it in. Freddie does his "thinking" animation.
- **Thinks:** "Good, they can see he's working on it so nobody thinks it's frozen."
- **Feels:** The class is watching Freddie and waiting for the reply instead of chatting to each other. That's a win.
- **Pain Point:** If it takes too long to reply, or the school Wi-Fi drops and nothing comes back, the kids lose interest fast. If nobody can think of a question the lesson stalls.
- **Opportunity:** Recommended preset questions to get the conversation going straight away. The thinking animation keeps them looking at the screen while it waits. If the server can't be reached Freddie says so in character instead of the page freezing.

### Receive Response

- **Does:** A short reply from Freddie pops up on the projector and she reads it out to the class.
- **Thinks:** "Perfect, short enough that I can read it out and talk about it."
- **Feels:** The kids actually reacted to it and more hands went up with questions. It feels like a guest speaker instead of a worksheet.
- **Pain Point:** When a student asks about something Freddie said earlier she needs to find it again quickly.
- **Opportunity:** Earlier messages stay in the chat so she can scroll back up to them during the lesson.

### Picks a Suggested Follow-Up

- **Does:** Under Freddie's reply there are a few suggested follow-up questions, such as "How long did it take to record?" and "Did anyone think it was too long?". The class votes and she taps the winner.
- **Thinks:** "That's handy, I don't have to think of the next question myself."
- **Feels:** The class feels like they are steering the conversation. Different answers lead to different topics, so it doesn't feel scripted.
- **Pain Point:** If the suggestions repeat or lead to a dead end the class gets bored and she has to take over again.
- **Opportunity:** Follow-up suggestions come from the conversation tree and change based on what has already been asked, so each class takes a different path through Freddie's story.

### A Student Tries to Make Freddie Swear

- **Does:** A student asks her to type something rude to see what Freddie says. She types a toned down version.
- **Thinks:** "Let's see what he does with this..."
- **Feels:** Freddie made a joke out of it and went back to talking about Queen. The class laughed and moved on. That could have been a nightmare.

### End of Lesson

- **Does:** Downloads a copy of the chat before the bell goes so she can pick it back up next lesson with her other class.
- **Thinks:** "Great, I can show the next class what this lot asked him and carry on from there."
- **Feels:** I'll definitely use this again. It took almost no time to set up and the kids were engaged the whole time.
- **Pain Point:** School laptops sometimes lock down where files can be saved, so she might not be able to find the download later.
- **Opportunity:** The download is a single small file with a clear name that includes the date (for example `freddie-chat-2026-12-04.json`), so it is easy to find in her Downloads folder or email to herself. The upload button explains in one line how to carry on from a saved chat.

### Sally's Emotion Curve

| Stage | Emotion (1-5) |
|---|---|
| Discover | 3 |
| First Impression | 3 |
| Tests It Before Class | 4 |
| Sets Up on the Projector | 2 |
| Start Chatting with the Class | 4 |
| Receive Response | 5 |
| Picks a Suggested Follow-Up | 5 |
| A Student Tries to Make Freddie Swear | 4 |
| End of Lesson | 4 |

## Earl: Remembering seeing Queen live back in the day

### Discover

- **Does:** His granddaughter sets up the site on his tablet after he tells her (again) about seeing Queen live at Wembley.

### First Impression

- **Does:** Holds the tablet out at arm's length and sees a picture of Freddie and a box to type in.
- **Thinks:** "Right, so I just type in that box at the bottom do I?"
- **Feels:** It's not too busy which is nice, I'm not sure where to look on most websites.
- **Pain Point:** If the text and the send button are small he won't be able to read them or he'll keep pressing the wrong thing.
- **Opportunity:** Big buttons, large high contrast text and a clean screen with only the things he needs on it.

### Start Chatting

- **Does:** Slowly types "do you remeber playing wembley in 86" with one finger and presses send. Freddie starts his thinking animation.
- **Thinks:** "Has it gone through? Is it doing something?"
- **Feels:** I'm not sure if it's working or if I've broken it.
- **Pain Point:** He doesn't type much so there will be spelling mistakes, and he might not understand what the animation means.
- **Opportunity:** Loose matching so typos still get a proper answer. A plain "Freddie is thinking..." label next to the animation so it's obvious what is going on.

### Receive Response

- **Does:** A big message bubble pops up next to Freddie with a short reply about the Wembley shows.
- **Thinks:** "He remembers it! That was a cracking night."
- **Feels:** It's only a couple of sentences so I can read it without getting lost. It feels like he's actually talking to me.
- **Pain Point:** If the reply is long or the text is small he will have to squint and will lose track of what he's reading.
- **Opportunity:** Short replies in large, high contrast text that stay on screen until he's ready to reply.

### Tells Freddie He Was There

- **Does:** Types "i was there at wembley".
- **Thinks:** "I wonder if he'll say anything back about it."
- **Feels:** It's nice to tell someone about it who actually cares about that night.

### Freddie Asks Him a Question

- **Does:** Freddie replies "You were there? Marvellous! Where were you standing?" Underneath are three big buttons: "Right at the front", "In the middle" and "Up at the back". Earl taps "Right at the front".
- **Thinks:** "Oh he wants to know about me! And I don't even have to type it."
- **Feels:** It brought back a lot of good memories. I could talk about this all day.
- **Pain Point:** If he types his answer instead of tapping (for example "we were near the front with my wife") it still needs to be understood.
- **Opportunity:** When Freddie asks a question he offers a few answer buttons. Typed answers are loosely matched against the same options, and anything else gets a warm general reply so the conversation carries on.

### Freddie Reacts to His Answer

- **Does:** Freddie replies "Right at the front! Best view in the house. Which song got you singing the loudest?" with buttons for "Radio Ga Ga", "Bohemian Rhapsody", "We Will Rock You" and "Something else". Earl taps "Radio Ga Ga" and Freddie replies "Oh darling, that clap! A whole stadium in perfect time, I never got tired of seeing it."
- **Thinks:** "He actually listened to what I said."
- **Feels:** It feels like a real conversation, not just me asking questions and him answering.
- **Pain Point:** Earl was there, so if Freddie offers a song they didn't play or gets a detail wrong Earl will notice straight away and stop trusting it.
- **Opportunity:** Answer options are drawn from the historical research (songs actually played on that tour). Each answer leads to its own reply, so the conversation feels personal while staying a small, directed branch of the conversation tree. "Something else" leads to a warm general reply.

### Saves the Chat

- **Does:** Types "I have to go for my dinner now". Freddie says goodbye and points to the save button. Earl taps it and the tablet downloads the chat.
- **Thinks:** "Is that it? Where's it gone?"
- **Feels:** I want to come back to this but I'm not sure the chat has actually been kept.
- **Pain Point:** Tablets hide downloaded files away and Earl doesn't really know what a file is.
- **Opportunity:** After the download a clear message confirms the chat was saved and says where to find it, in plain words.

### Comes Back the Next Day

- **Does:** Opens the site and taps the large "Continue a saved chat" button. The file picker opens and he chooses the file with yesterday's date in its name. The first time, his granddaughter shows him how over the phone.
- **Thinks:** "Took me a minute, but it's all still there. Now, about the time I nearly got a ticket to Live Aid..."
- **Feels:** Pleased the chat came back, a bit frustrated that he needed help the first time.
- **Pain Point:** The file picker is unfamiliar and fiddly for him. Choosing the wrong file could leave him stuck.
- **Opportunity:** Plain-language instructions next to the upload button, saved files named with the date, and a friendly message from Freddie if the wrong file is picked instead of an error.

### Earl's Emotion Curve

| Stage | Emotion (1-5) |
|---|---|
| Discover | 3 |
| First Impression | 4 |
| Start Chatting | 2 |
| Receive Response | 5 |
| Tells Freddie He Was There | 4 |
| Freddie Asks Him a Question | 5 |
| Freddie Reacts to His Answer | 5 |
| Saves the Chat | 2 |
| Comes Back the Next Day | 3 |

## Key Takeaways

Opportunities found across the journeys, grouped by theme and linked to the user stories they produced in `user_stories.md`.

| Opportunity | Personas | User story |
|---|---|---|
| Mobile-first layout; input box stays above the on-screen keyboard | Bob | US-B1 |
| Short, conversational replies instead of lectures | Bob, Sally, Earl | US-B2 |
| Song-lyric easter eggs and lyric-themed fallbacks | Bob | US-B3 |
| Download and upload chats as a versioned, validated JSON file | Bob, Sally, Earl | US-B4 |
| Inappropriate questions redirected in character | Sally | US-S1 |
| On-screen note that replies are classroom friendly | Sally | US-S2 |
| Suggested starter and follow-up questions that change with the conversation | Sally | US-S3 |
| Text and layout scale up for large screens and projectors | Sally, Earl | US-S4 |
| Earlier messages stay in a scrollable chat | Sally, Bob | US-S5 |
| Freddie explains in character when the server can't be reached | Sally | US-S6 |
| Large, high-contrast text and buttons on an uncluttered screen | Earl | US-E1 |
| Loose matching so spelling mistakes still get a proper answer | Earl, Bob | US-E2 |
| Clear "Freddie is thinking..." indicator | Earl, Bob, Sally | US-E3 |
| Freddie asks directed questions with tap-to-answer options and reacts to the answer | Earl | US-E4 |
| Plain-language guidance for saving and reopening a chat | Earl | US-E5 |
| Historically accurate answers | Earl | US-E6 |

### Design Decision: Directed Conversations

Freddie does not try to understand open-ended answers. When he asks the user something, he offers a small set of answers (Earl's "front, middle, back") and each one leads to its own reply in the conversation tree. Typed answers are loosely matched to the same options, with a warm general reply for anything else. This keeps the conversation tree small enough to build and test, keeps Freddie's replies historically accurate, and still lets user choices change where the conversation goes. The same answer buttons are used for Sally's suggested follow-up questions (US-S3), so one feature serves both journeys.

### Design Trade-Off: Saving Chats

Chats are saved by download and upload only. There are no accounts and nothing is stored on the server, which keeps personal information off the system (see the Regulators and UK GDPR row in `stakeholder_analysis.md`) and keeps the scope achievable. The journeys show who pays for this: Bob and Sally cope easily, but Earl struggles with files on his tablet ("Saves the Chat" drops as low as his confused first message, and he needs help to come back the next day). US-E5 exists to reduce that cost with clear wording, date-named files and friendly error handling, rather than by adding server-side storage.
