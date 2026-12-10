/**
 * @file Template.test.tsx
 * @author Toby Gore + Ben Garratt
- AI: 0%
 */

import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import TemplateExample from './Template';

test('Template I message for test', () => {
	render(<TemplateExample label="Click Me" />);
	const buttonElement = screen.getByText(/click me/i);
	expect(buttonElement).toBeInTheDocument();
});

test('Template II message for test', () => {
	const handleClick = jest.fn();
	render(
		<TemplateExample
			label="Click Me"
			onClick={handleClick}
		/>,
	);

	const buttonElement = screen.getByText(/click me/i);
	fireEvent.click(buttonElement);

	expect(handleClick).toHaveBeenCalledTimes(1);
});
