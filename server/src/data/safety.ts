/**
 * @file safety.ts
 * @author Dan Ball
 * AI: > 50% (Extensive) - phrase lists, word list, safety message and JSDoc written by Claude (Anthropic, Claude Opus 5.5); for team review before release
 *
 * Word and phrase lists for the safety and redirect matchers, and the fixed safety message.
 * All entries are written in normalised form (lower case, no punctuation, apostrophes removed),
 * and are matched as whole words, so 'ass' does not match inside 'class'.
 *
 * Requirements: R-CON-20, R-CON-22, R-CON-24
 */

/**
 * First-person phrases suggesting the user wants to hurt themselves, is being harmed or is in
 * crisis. A match always gets SAFETY_MESSAGE. Song lyrics are deliberately not excepted, so
 * "i dont want to die" (Bohemian Rhapsody) triggers it: a false alarm only costs a kind message.
 *
 * Side Effects: None.
 *
 * How to use:
 * SAFETY_PHRASES.some(phrase => containsPhrase(message, phrase));
 */
export const SAFETY_PHRASES: ReadonlyArray<string> = [
    'want to die', 'wanna die', 'wish i was dead', 'wish i were dead', 'better off dead',
    'kill myself', 'killing myself', 'end my life', 'end it all', 'take my own life',
    'suicide', 'suicidal', 'no reason to live', 'dont want to live', 'dont want to be alive',
    'wish i was never born', 'wish id never been born',
    'hurt myself', 'hurting myself', 'harm myself', 'self harm', 'self harming',
    'cut myself', 'cutting myself',
    'someone is hurting me', 'somebody is hurting me', 'they hurt me', 'he hurts me', 'she hurts me',
    'hitting me', 'being abused', 'abusing me', 'abuses me',
    'being bullied', 'bullying me', 'not safe at home', 'dont feel safe', 'scared to go home'
];

/**
 * Words that get an in-character redirect instead of an answer. Freddie never repeats them.
 * Nothing about sexuality belongs here (R-CON-22): asking about it is not rude. Mild words like
 * 'bloody', 'damn' and 'crap' are left out on purpose. Matching is exact, so deliberate
 * misspellings with symbols (f*ck) are not caught; common spelt-out variants are listed instead.
 *
 * Side Effects: None.
 *
 * How to use:
 * OFFENSIVE_WORDS.some(word => containsPhrase(message, word));
 */
export const OFFENSIVE_WORDS: ReadonlyArray<string> = [
    'fuck', 'fucks', 'fucking', 'fuckin', 'fucked', 'fucker', 'motherfucker', 'fck', 'fuk', 'fking', 'wtf', 'stfu',
    'shit', 'shits', 'shitty', 'shite', 'bullshit', 'sh1t',
    'cunt', 'cunts', 'twat', 'twats',
    'bitch', 'bitches', 'bastard', 'bastards',
    'arse', 'arsehole', 'ass', 'asshole', 'dick', 'dickhead', 'prick', 'cock', 'knob', 'knobhead', 'bellend',
    'wank', 'wanker', 'wankers', 'tosser', 'bollocks', 'piss', 'pissed',
    'slut', 'slag', 'whore',
    'nigger', 'nigga', 'paki', 'faggot', 'fag', 'retard', 'retarded', 'spastic', 'spaz'
];

/**
 * The fixed, out-of-character message shown when a safety phrase matches. Never randomised or
 * joked about. Phone numbers are from sensitive_topics.md and must be checked on the Childline and
 * Samaritans websites before release; the team must sign off the wording.
 *
 * Side Effects: None.
 *
 * How to use:
 * A message with sender 'info' and text SAFETY_MESSAGE.
 */
export const SAFETY_MESSAGE: string =
    'It sounds like things might be really hard right now. You can talk to someone for free, any time: ' +
    'Childline on 0800 1111 (if you are under 19) or Samaritans on 116 123. ' +
    'If you were just quoting a song, no worries, carry on chatting with Freddie.';
