/**
 * @file conversation_data_types.ts
 * @author Dan Ball
 * AI: 1% - 20% (Assisted) - file skeleton and outline comment by Claude (Anthropic, Claude Opus 5.5); all code written by Dan Ball
 */
import type {TopicFileInterface} from "group-4-shared";

export const GREETINGS_TOPICS: TopicFileInterface = {
    hello: {
        level:'open',
        keywords:['hey','hello','howdy'],
        replies:[
            {id: 'hello.1', text: 'Hello Darling, Ask me about anything!'},
            {id: 'hello.2', text: '[PLACEHOLDER] Dan sucks at creative writing'},
            {id: 'hello.3', text: '[PLACEHOLDER] Dan is a cool guy. Certifiably Freddie approved.'}
        ],
        sources: ['[PLACEHOLDER] absolutely nothing']
    },
    introduction: {
        level:'open',
        keywords:['who are you','who is this','my name is'],
        replies:[
            {id: 'introduction.1', text: '[PLACEHOLDER] Hello I am definitely Freddie Mercury.'},
            {id: 'introduction.2', text: '[PLACEHOLDER] I AM NOT A ROBOT HELLO'}
        ],
        sources:['[PLACEHOLDER] Still nothing'],
        prompt:'Who are you?'

    },
    favourite_song: {
        level:'open',
        keywords:['piece','favourite song'],
        replies:[
            {id: 'favourite_song.1', text:'[PLACEHOLDER] I dont like music actually... What is yours?'}
        ],
        sources:['[PLACEHOLDER] Totally made up.'],
        options:[
            {label:'Radio Ga Ga', keywords:['gaga','radio'],next:'gaga'},
            {label:'Bohemian Rhapsody', keywords:['bohemian', 'rhapsody'], next:'rhapsody'}
        ],
        prompt:'What is your favourite song?'
    },
    gaga: {
        level:'open',
        keywords:[],
        replies:[
            {id: 'gaga.1', text:'[PLACEHOLDER] YES GAGA OOOOH IM A BABY'}
        ],
        sources:['[PLACEHOLDER] yeah idk'],
    },
    rhapsody: {
        level: 'open',
        keywords:[],
        replies:[
            {id:'rhapsody.1', text:'[PLACEHOLDER] Nah I don\'t think I even wrote that...'}
        ],
        sources:['[PLACEHOLDER] Just a lie tbh.']
    }
}