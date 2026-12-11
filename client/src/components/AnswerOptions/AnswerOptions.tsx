/** 
 * @file: AnswerOptions.ts
 * @author: dan ball
 * AI: 0%
 */

import { type ReactElement } from 'react';
import './AnswerOptions.scss';
interface AnswerOptionsProps{
    options: ReadonlyArray<string>
    onSelect: (label:string) => void;
}
export function AnswerOptions({options, onSelect}: AnswerOptionsProps): ReactElement {
    return (
        <div
            id="answer-options"
            role={"group"}
            aria-label={"Suggested answers"}
        >

            {options.map(option => (
                <button
                    type="button"
                    key={option}
                    onClick={() => onSelect(option)}
                >
                    {option}
                </button>
            ))}

        </div>
    );
}