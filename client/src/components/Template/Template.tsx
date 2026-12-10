
/**
 * @file Template.tsx
 * @author Toby Gore + Ben Garratt
 * AI: 10% - JSDocs
 */

import { type MouseEventHandler } from 'react';

/**
 * Props for the TemplateExample component.
 *
 * @interface TemplateExampleProps
 * @property {string} label - The text displayed inside the div.
 * @property {MouseEventHandler<HTMLDivElement>} [onClick] - Optional
 * click event handler triggered when the div is clicked.
 */
interface TemplateExampleProps {
    label: string;
    onClick?: MouseEventHandler<HTMLDivElement>;
}

/**
 * TemplateExample component.
 * Renders a div containing the supplied label and allows an optional
 * click event handler to be attached.
 * @param {TemplateExampleProps} props - The properties passed to the component.
 * @param {string} props.label - The text displayed inside the div.
 * @param {MouseEventHandler<HTMLDivElement>} [props.onClick] - Function
 * called when the div is clicked. Defaults to an empty function.
 *
 * @returns {JSX.Element} A div containing the label.
 */
export default function TemplateExample({
    label,
    onClick = () => {}
}: TemplateExampleProps) {
    return <div onClick={onClick}>{label}</div>;
}
