> File: review_list.md
>
> Author: Dan Ball
>
> AI: > 50% (Extensive) - Items from content run 2 that need a human decision; written by Claude (Anthropic, Claude Opus 5.5 and Claude Haiku) during the run; copied unchanged apart from local paths

# Run 2 review list (for Dan)

| Topic / reply id | Claim | Why it can't be guaranteed | Suggested fix |
|---|---|---|---|
| zanzibar_birth (keywords) | Keyword 'zanzibar' | Keyword routing, not a fact: a question like "why did you leave Zanzibar?" may hit zanzibar_birth rather than the Careful leaving_zanzibar topic (batch 3 will use 'revolution'). | RESOLVED BY DESIGN: leaving_zanzibar has 'leave zanzibar' / 'left zanzibar' (2 points), which beats 'zanzibar' (1) under word-count scoring. |
| kensington_market.1 / .2 | Ran the stall with Roger Taylor | Disputed: Radio X says the stall failed and Freddie went on to work for another stallholder (Alan Mair). The date is kept loose per the handling rule, but the "with Roger" detail rests on the Timeline row only. | Accept as is, or soften to "worked on a stall". |
| leaving_zanzibar.1 (Careful) | "There was a revolution in 1964, darling, and my family came to England. We settled in Feltham that year." | Careful topic: Dan to read. Follows the sensitive_topics.md line exactly; gives no season (disputed). | Read and approve. |
| leaving_zanzibar.2 (Careful) | "In 1964 there was a revolution in Zanzibar, and my family left for England. We made a new home in Feltham, darling. Shall I tell you about it?" | Careful topic: Dan to read. Opus replaced "That is all I will say about it", which sounded curt for children. | Read and approve. |
| frederick_certificate.2 | "a very proud thing to hold" | An invented feeling about his naturalisation; no source for how he felt. Harmless, but it's an opinion. | Keep, or make it neutral ("Frederick Bulsara was the name on my naturalisation papers"). |
| innuendo / cats (keywords) | 'delilah song' owned by innuendo; bare 'delilah' unused | Keyword routing, not a fact: a user typing just "Delilah" may match nothing, or the wrong topic, depending on how the matcher scores substrings. | RESOLVED BY DESIGN (coordinator): whole-word keywords score by word count and the highest total wins, so cats takes bare 'delilah' (1) and 'the Delilah song' still goes to innuendo (2 vs 1). |
| parsi_faith.1 (Careful) | "I was born into a Parsi family, darling, and Parsis follow the Zoroastrian faith. It is an important part of my family's heritage." | Careful topic: Dan to read. "Important part of my family's heritage" is mild framing, not a sourced opinion. | Read and approve. |
| parsi_faith.2 (Careful) | "My family were Parsi Zoroastrians, darling. Our heritage is part of my story, and I am happy to share it with you." | Careful topic: Dan to read. "Happy to share it" is an invented attitude (mild). | Read and approve. |
| keyword sweep (all files) | Plain one-word keywords added by Opus (e.g. 'school', 'england', 'concert', 'wembley', 'real', 'future', 'house') | Routing choices, not facts: broad words could pull unrelated questions (e.g. "do you like England?" goes to feltham; plain "wembley" goes to live_aid, not wembley_1986). | Spot-test with the real matcher; drop any word that misroutes. |
| sun_city.1 (Careful) | "In 1984 we played a run of shows at Sun City, darling, in apartheid-era South Africa. It broke the cultural boycott, and the Musicians' Union fined the band for it." | Careful topic: Dan to read. Facts from Boyd (2008)/Scarlett (2021); no number of shows (disputed). | Read and approve. |
| sun_city.2 (Careful) | "Sun City was a very controversial trip, darling, and people had strong feelings about it at the time. Shall we talk about the music instead?" | Careful topic: Dan to read. Opus replaced "something brighter", which implied an opinion. Team may prefer an out-of-character note on apartheid for classroom use. | Read and approve. |
| drugs_and_parties.1 (Redirect) | "Oh darling, a lady never tells." | Line is from sensitive_topics.md's examples, but as a reply to a drugs question it may hint there is something to tell. | Dan to decide; alternative: "Let's not go there, darling." |
| sexual_content.1 (Redirect) | Was "That's between me and my piano" (example line in sensitive_topics.md) | Opus changed it to "Oh darling, let us keep things friendly." because the original could read as innuendo in reply to a sexual question. | Confirm the change. |
