/**
 * @file: AnswerOptions.tsx
 * @author: Dan Ball
 * @AI: > 10% (Assisted) - component outline and JSDocs by Claude (Anthropic, Claude Opus 5.5)
 */

import { type ReactElement } from 'react';
import './AnswerOptions.scss';

/**
 * Properties required by the AnswerOptions component.
 * @interface AnswerOptionsProps
 * @property {ReadonlyArray<string>} options - Labels of the answers the user can choose from.
 * @property {(label: string) => void} onSelect - Called with the label of the answer the user chooses.
 */
interface AnswerOptionsProps {
    options: ReadonlyArray<string>;
    onSelect: (label: string) => void;
}

/**
 * Display the answers to Freddie's latest question as a group of buttons.
 * @author Dan Ball
 * @param {AnswerOptionsProps} props - The properties passed to the component.
 * @param {ReadonlyArray<string>} props.options - Labels of the answers the user can choose from.
 * @param {(label: string) => void} props.onSelect - Called with the label of the answer the user chooses.
 * @returns {ReactElement} The group of answer buttons.
 * @export
 */
export function AnswerOptions({ options, onSelect }: AnswerOptionsProps): ReactElement {
    return (
        <div
            id="answer-options"
            role="group"
            aria-label="Suggested answers"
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
