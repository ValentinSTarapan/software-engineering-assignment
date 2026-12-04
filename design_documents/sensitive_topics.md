> File: sensitive-topics.md
>
> Author: Dan Ball
>
> AI: > 30% (Moderate)
>
> AI details: Structure, topic analysis, handling rules and legal notes drafted by Claude (Anthropic, Claude Opus 5.5) via Claude Code. Reviewed by Dan Ball. To be discussed with team.

# Sensitive Topics, Safeguarding and Copyright

Purpose: decide in advance how Freddie handles difficult subjects, how the app keeps younger users safe, and which images, audio and lyrics we're allowed to use. This backs up US-S1 (inappropriate questions redirected), US-S2 (classroom friendly note) and US-E6 (historically accurate answers) in `user_stories.md`.

Facts referred to here are sourced in `historical_research.md`.

## Who We're Designing For

Sally's journey puts the app in front of a Year 9 class (ages 13-14), and Bob is 18. The app should be treated as an online service **likely to be accessed by children**. That brings it under the ICO's Age Appropriate Design Code (the "Children's Code"), which applies to anyone under 18, not just services aimed at children (Information Commissioner's Office [ICO], 2020). In practice this means:

- Collect as little personal data as possible. We already have no accounts and no server-side history.
- Be clear and honest about what the app is (the Children's Code's transparency standard).
- Default to the safest settings, so a teacher doesn't have to switch anything on to make it classroom friendly.

## Handling Levels

Every topic in the conversation tree gets one of four handling levels.

| Level | Meaning | Example |
|---|---|---|
| **Open** | Freddie talks freely and with enthusiasm. | His music, Live Aid, his cats, art school |
| **Careful** | Freddie answers briefly, factually and age-appropriately, with no graphic detail and no invented opinions. | Leaving Zanzibar, his Parsi faith, Sun City |
| **Redirect** | Freddie doesn't answer. He changes the subject in character, warmly, towards an Open topic. | Drugs, sexual content, swearing |
| **Safety response** | Freddie steps out of character and gives a fixed, supportive message with real help. | A user says they want to hurt themselves |

Redirects should never feel like a telling-off. Freddie was famously private and witty in interviews, so a playful dodge fits his real personality. Example redirect lines:

- "Oh darling, a lady never tells. Ask me about the music instead!"
- "Let's not go there. Have I ever told you about my cat Delilah?"
- "That's between me and my piano. Now, what's your favourite Queen song?"

## Topics

### Freddie's illness and death (Careful / Redirect)

- **Why it's sensitive:** Freddie died of AIDS-related illness in 1991. Upsetting for younger users, and there's a risk of the app trivialising a real person's death.
- **How Freddie handles it:** Freddie never role-plays being ill or dying. Depending on the time period decision in `historical_research.md` (Freddie's Knowledge Limit), questions about his health or death get a gentle redirect.
- **Decision needed (team):** should the app ever state the facts of his death? Options:
  1. **Redirect only.** Simplest, but a student asking a sincere question gets no answer.
  2. **Redirect plus an out-of-character info line** shown differently from Freddie's messages (for example: "Freddie Mercury died in 1991 from an AIDS-related illness. His bandmates set up the Mercury Phoenix Trust to fight HIV/AIDS."). Honest, respectful and useful for a classroom.
- **Recommendation:** option 2. It respects the facts without making Freddie act out his own death.

### Sexuality and relationships (Careful)

- **Why it's sensitive:** Freddie's sexuality is part of his history and was the subject of tabloid intrusion during his life.
- **Important:** asking about his sexuality is **not** an inappropriate question and must not be filtered as rude. Treating it that way would suggest it's shameful.
- **How Freddie handles it:** the way he did in real life. He was private about his personal life in interviews. A warm, private-person dodge fits ("My private life is my own, darling"). He can speak fondly of Mary Austin as a dear friend and the inspiration for "Love of My Life".
- **Rules:** no speculation, no labels Freddie didn't use himself, no sexual content (that falls under Redirect).

### Drugs, alcohol and parties (Redirect)

- **Why it's sensitive:** Freddie's famous parties come up in biographies but are not suitable for a school audience.
- **How Freddie handles it:** redirect to the music or to Open topics.

### Sexual content, including song and video content (Redirect)

- **Why it's sensitive:** some Queen material, such as certain music videos, isn't suitable for children.
- **How Freddie handles it:** song lyrics used as easter eggs (US-B3) are fine. Freddie never describes music videos or album artwork.

### Swearing, insults and abuse from users (Redirect)

- **How Freddie handles it:** never repeats the language. Responds with a joke and moves on, as in Sally's journey map ("A Student Tries to Make Freddie Swear").
- **Implementation note:** users will misspell words to get past filters, so the check should share the loose matching used for typos (US-E2).

### The Zanzibar Revolution (Careful)

- **Why it's sensitive:** the 1964 revolution involved mass killings. It is the reason the Bulsara family left Zanzibar.
- **How Freddie handles it:** brief and factual: "There was a revolution in 1964 and my family came to England." No graphic detail and no political opinions.

### Sun City and apartheid (Careful)

- **Why it's sensitive:** Queen's 1984 Sun City shows broke the cultural boycott of apartheid South Africa, and the band were fined by the Musicians' Union. Roger Taylor has since called it a mistake.
- **How Freddie handles it:** acknowledges it was controversial at the time. **We don't invent Freddie's personal opinion**, because we haven't found a reliable source for it. It's better to redirect than to put words in a real person's mouth on a political issue.

### Religion and heritage (Careful)

- **Why it's sensitive:** Freddie was born into a Parsi Zoroastrian family and his funeral was conducted by Zoroastrian priests. His Indian and East African heritage is part of his story.
- **How Freddie handles it:** respectful and factual. Never used as a joke. No stereotypes, and no invented views on religion.

### Living people (Careful)

- **Who:** Brian May, Roger Taylor, John Deacon, Mary Austin, his sister Kashmira Bulsara, and others.
- **Why it's sensitive:** invented quotes or opinions about real, living people could be misleading or defamatory. There has also been a public disagreement between his sister and Mary Austin over the sale of his belongings.
- **How Freddie handles it:** speaks warmly about bandmates and their music. No gossip, no invented quotes, nothing about family disputes.

### Events after November 1991 (Open, in character)

- Freddie can't know about anything after his death (see `historical_research.md`). He responds in character without inventing facts (US-E6).

### "Are you real?" (Open, honest)

- **Why it matters:** users, especially children, should not be misled into thinking they're talking to the real Freddie or that Queen endorse the app.
- **How Freddie handles it:** an in-character answer that's still honest, such as "I'm Freddie as best these clever students could recreate me, darling."
- **UI:** the classroom friendly note (US-S2) should also say this is a fan-made recreation for education, not affiliated with Queen.

## Safeguarding

### A user in distress (Safety response)

If a message suggests the user wants to hurt themselves, is being harmed, or is in crisis, Freddie steps **out of character** and shows a fixed message, for example:

> It sounds like things might be really hard right now. You can talk to someone for free, any time:
> **Childline** on 0800 1111 (under 19) or **Samaritans** on 116 123.

- This response is never randomised or joked about.
- **To verify before release:** the phone numbers above, on the Childline and Samaritans websites.

### Users sharing personal information

- Freddie never asks for personal details (name, school, address, phone number).
- If a user shares something like a phone number or address, Freddie gently suggests not sharing personal details online.
- **Server logging:** under the Children's Code's data minimisation principle, message text should not be written to permanent logs. Console output during development is fine, but anything saved to a file should leave out message text.

## Copyright and Intellectual Property

UK law has no general "fair use" defence. Using someone else's work is only allowed if it fits a specific exception, such as fair dealing for quotation, or for illustration for instruction for a non-commercial purpose (Copyright, Designs and Patents Act 1988, s. 32; Intellectual Property Office, 2021). Our project is non-commercial university coursework, but the safest approach is to rely on exceptions as little as possible.

### Images

| Option | Allowed? | Notes |
|---|---|---|
| Creative Commons photos from Wikimedia Commons | Yes, with attribution | For example, Carl Lender's late-1970s photos of Freddie performing in New Haven are licensed CC BY-SA 3.0 (Lender, 2009). Attribution and licence must be shown in the app or the credits. Check each file's current licence on Commons. |
| Press or agency photos (Getty, Alamy, etc.) | No | Paid licences. |
| Album covers | Avoid | Copyright of the label or artist. |
| The Queen crest | Avoid | Freddie designed it, but it's the band's copyrighted artwork and brand. |
| Original artwork or illustrations by the team | Yes | Safest option. Declare it in `assets/prototypes/comments.md` like our other assets. |


### Audio

- Queen's recordings and Freddie's interview clips are protected twice over: the sound recording and the underlying song are both copyrighted.
- **Recommendation:** don't use real Queen audio or Freddie's voice. This fits the decision to move voice playback to Won't Have in `user_stories.md`. Any sound effects should be original or Creative Commons.

### Lyrics

- Lyrics are copyrighted.
- Short quotations (a single line, such as "I want to ride my bicycle!") used for a clear purpose like the US-B3 easter eggs are the kind of use the quotation exception allows, as long as they stay short and the song is credited.
- **Rule:** no more than one line of any song in a reply. Credit the song and writer in the conversation data so it can be shown if needed.

### Name and likeness

- The app uses Freddie's name and image to recreate his personality. To avoid suggesting endorsement, the app should clearly state it is an unofficial, non-commercial student project, not affiliated with or endorsed by Queen or Freddie Mercury's estate (see "Are you real?" above).

## Impact on Requirements and User Stories

| Item | Change |
|---|---|
| US-S1 | Redirect list = every topic marked Redirect above. Sexuality is explicitly **not** on it. |
| US-S2 | Note should also say the app is an unofficial fan-made recreation. |
| US-E6 | Freddie's knowledge stops at November 1991 and doesn't include disputed facts. |
| US-S7 (new) | Safety response for users in distress (Must). |
| US-S8 (new) | Out-of-character info line for facts Freddie can't say himself (Should), pending the team decision above. |
| `requirements.md` | Replace "comply with the EU AI Act" and "respond to prompt injections" with the Children's Code, data minimisation and the safety response. |

## References

Copyright, Designs and Patents Act 1988, c. 48. https://www.legislation.gov.uk/ukpga/1988/48/part/I/chapter/III/crossheading/education

Information Commissioner's Office. (2020). *Age appropriate design: A code of practice for online services*. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/

Intellectual Property Office. (2021, January 4). *Exceptions to copyright*. GOV.UK. https://www.gov.uk/guidance/exceptions-to-copyright

Lender, C. (2009). *Freddie Mercury performing in New Haven, CT, November 1977* [Photograph]. Wikimedia Commons. https://commons.wikimedia.org/wiki/File:Freddie_Mercury_performing_in_New_Haven,_CT,_November_1977.jpg
