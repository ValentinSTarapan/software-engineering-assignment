/**
 * @file Template.tsx
 * @author Toby Gore
 */

import { type MouseEventHandler } from 'react';

interface TemplateExampleProps {
	label: string;
	onClick?: MouseEventHandler<HTMLDivElement>;
}

export default function TemplateExample({ label, onClick = () => {} }: TemplateExampleProps) {
	return <div onClick={onClick}>{label}</div>;
}
