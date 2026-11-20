# file: make_component.py
# author: Toby Gore
# AI: 1% (used for assistance with syntax)

import sys
import os
import re


class Text:
    def __init__(self, raw_text: str):
        self.words = self._tokenize(raw_text)

    def _tokenize(self, text: str) -> list[str]:
        text = text.replace('_', ' ').replace('-', ' ')
        text = re.sub(r'([a-z0-9])([A-Z])', r'\1 \2', text)
        return [
            word.lower()
            for word in text.split()
            if word
        ]

    def lower(self) -> str:
        return " ".join(self.words)

    def upper(self) -> str:
        return " ".join(self.words).upper()

    def snake(self) -> str:
        return "_".join(self.words)

    def upper_snake(self) -> str:
        return "_".join(self.words).upper()

    def kebab(self) -> str:
        return "-".join(self.words)

    def pascal(self) -> str:
        return "".join([
            w.capitalize()
            for w in self.words
        ])

    def camel(self) -> str:
        if not self.words:
            return ""
        return self.words[0] + "".join([
            word.capitalize()
            for word in self.words[1:]
        ])

    def capitalised(self) -> str:
        return " ".join([
            word.capitalize()
            for word in self.words
        ])

    def __str__(self) -> str:
        return self.lower()


if len(sys.argv) != 3:
    print('\"', *sys.argv[1:], '\"', "is invalid")
    print("correct usage \"py make_component.py <author> <component name>")
    sys.exit(1)

author: Text = Text(sys.argv[1].strip())

component: Text = Text(sys.argv[2].strip())

while True:
    print(f'Component {component.pascal()}, written by {author}')
    answer: str = (input(f'Is this correct [Y/n] ') or 'Y').lower()

    if answer == 'y':
        break

    if answer == 'n':
        print("correct usage \"py make_component.py <author> <component name>")
        sys.exit(1)

    print('Please input \"Y\", \"N\", or leave blank')

if not os.path.isdir(component.pascal()):
    os.mkdir(component.pascal())

with open(f'{component.pascal()}/{component.pascal()}.scss', 'w') as file:
    file.write('\n'.join([
        f"/** ",
        f" * file: {component.pascal()}.scss",
        f" * author: {author}",
        f" * AI: 0%",
        f" */",
        f'@use \'sass:color\';',
        f'@use \'@scss/variables\' as *;',
        f'@use \'@scss/mixins\' as *;',
        f"",
        f"#{component.kebab()} {{",
        f"",
        f"}}",
    ]))

with open(f'{component.pascal()}/{component.pascal()}.tsx', 'w') as file:
    file.write('\n'.join([
        f"/** ",
        f" * @file: {component.pascal()}.ts",
        f" * @author: {author}",
        f" * AI: 0%",
        f" */",
        f"",
        f"import {{ type ReactElement }} from 'react';",
        f"import './{component.pascal()}.scss';",
        f"",
        f"export function {component.pascal()}(): ReactElement {{",
        f"    return (",
        f"        <div id=\"{component.kebab()}\">",
        f"        </div>",
        f"    );",
        f"}}",
    ]))
