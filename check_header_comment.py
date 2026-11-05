# file check_header_comment.py
# author Toby Gore
# ai 25%

import os
import argparse
from pathlib import Path
import re
import colorama


def scanDir(path: Path) -> None:
    if not path.is_dir():
        return

    ignoredDirs = {'.git', 'node_modules', 'dist', 'build'}

    for item in path.iterdir():
        if item.name in ignoredDirs:
            continue

        if item.is_dir():
            scanDir(item)

        elif item.is_file():
            checkFile(item)


def checkTs(path: Path, content: str) -> None:
    header_pattern = r'^\s*/\*\*?[\s\S]*?\*/'
    match_obj = re.search(
        header_pattern,
        content)
    if match_obj:
        header = match_obj.group(0)
        has_file = bool(re.search(

            r'^\s*\*?\s*-?\s*@?file:?\s+\S+',
            header,
            re.IGNORECASE | re.MULTILINE
        ))
        has_author = bool(re.search(

            r'^\s*\*?\s*-?\s*@?author:?\s+\S+',
            header,
            re.IGNORECASE | re.MULTILINE
        ))
        has_ai = bool(re.search(

            r'^\s*\*?\s*-?\s*@?ai:?\s+\S+',
            header,
            re.IGNORECASE | re.MULTILINE
        ))

        if has_file and has_author and has_ai:
            print(f"{colorama.Fore.GREEN}\t\t[OK]{colorama.Fore.RESET} {path}")
        else:
            print(
                f"{colorama.Fore.YELLOW}    [MISSING FIELDS]{colorama.Fore.RESET} {path}"
            )
    else:
        print(f"{colorama.Fore.RED}\t [NO HEADER]{colorama.Fore.RESET} {path}")


def checkScss(path: Path, content: str) -> None:
    header_pattern = r'^\s*/\*\*?[\s\S]*?\*/'
    match_obj = re.search(header_pattern, content)
    if match_obj:
        header = match_obj.group(0)
        has_file = bool(re.search(
            r'^\s*\*?\s*-?\s*@?file:?\s+\S+', header, re.IGNORECASE | re.MULTILINE))
        has_author = bool(re.search(
            r'^\s*\*?\s*-?\s*@?author:?\s+\S+', header, re.IGNORECASE | re.MULTILINE))
        has_ai = bool(re.search(
            r'^\s*\*?\s*-?\s*@?ai:?\s+\S+', header, re.IGNORECASE | re.MULTILINE))

        if has_file and has_author and has_ai:
            print(f"{colorama.Fore.GREEN}\t\t[OK]{colorama.Fore.RESET} {path}")

        else:
            print(
                f"{colorama.Fore.YELLOW}    [MISSING FIELDS]{colorama.Fore.RESET} {path}"
            )
    else:
        print(f"{colorama.Fore.RED}\t [NO HEADER]{colorama.Fore.RESET} {path}")


def checkMd(path: Path, content: str) -> None:
    has_file = bool(re.search(
        r'^\s*>\s*File:\s+\S+',
        content,
        re.IGNORECASE | re.MULTILINE
    ))
    has_author = bool(re.search(
        r'^\s*>\s*Author:\s+\S+',
        content,
        re.IGNORECASE | re.MULTILINE
    ))
    has_ai = bool(re.search(
        r'^\s*>\s*AI:\s+\S+',
        content,
        re.IGNORECASE | re.MULTILINE
    ))

    if has_file and has_author and has_ai:
        print(f"{colorama.Fore.GREEN}\t\t[OK]{colorama.Fore.RESET} {path}")
    else:
        print(
            f"{colorama.Fore.RED} [MISSING/NO HEADER]{colorama.Fore.RESET} {path}"
        )


def checkPy(path: Path, content: str) -> None:
    has_file = bool(re.search(
        r'^\s*#\s*file\b',
        content,
        re.IGNORECASE | re.MULTILINE
    ))
    has_author = bool(re.search(
        r'^\s*#\s*author\b',
        content,
        re.IGNORECASE | re.MULTILINE
    ))
    has_ai = bool(re.search(
        r'^\s*#\s*ai\b',
        content,
        re.IGNORECASE | re.MULTILINE
    ))

    if has_file and has_author and has_ai:
        print(f"{colorama.Fore.GREEN}\t\t[OK]{colorama.Fore.RESET} {path}")
    else:
        print(
            f"{colorama.Fore.RED}[MISSING/NO HEADER]{colorama.Fore.RESET} {path}"
        )


def checkFile(path: Path) -> None:
    if not path.is_file():
        return

    if not path.suffix in ['.ts', '.tsx', '.scss', '.md', '.py']:
        return

    content = path.read_text(encoding='utf-8')

    match path.suffix:
        case '.ts' | '.tsx':
            checkTs(path, content)
        case '.scss':
            checkScss(path, content)
        case '.md':
            checkMd(path, content)
        case '.py':
            checkPy(path, content)
        case _:
            pass


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        '-p',
        '--path',
        type=str,
        help='path to file or folder to check header comment(s) on',
        default='./'
    )
    args = parser.parse_args()

    clean_path = args.path.rstrip('/')
    if not clean_path:
        print('Empty paths are not allowed')
        exit(1)

    path: Path = Path(clean_path)

    if path.is_dir():
        scanDir(path)
    elif path.is_file():
        checkFile(path)
    else:
        print(f"Path does not exist: {path}")


if __name__ == '__main__':
    main()
