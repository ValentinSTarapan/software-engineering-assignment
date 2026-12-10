/**
 * @file files.ts
 * @author Toby Gore
 * AI: 0%
 */

import * as fs from 'fs/promises';

/**
 * Checks that a file exists at `filePath` and reads its contents as UTF-8 text.
 *
 * @param {string} filePath - Path to the file to read.
 * @returns {Promise<string | Error>} The UTF-8 file contents, or an `Error` if missing or unreadable.
 *
 * Side Effects: Performs filesystem access (`fs.access`, `fs.readFile`).
 *
 * How to use:
 * const content = await readFileContent('./data.json');
 */
export async function readFileContent(filePath: string): Promise<string | Error> {
	let fileExists = false;

	try {
		await fs.access(filePath, fs.constants.F_OK);
		fileExists = true;
	} catch (_) {}

	if (!fileExists) {
		return Error(`File: "${filePath}" does not exist`);
	}

	try {
		const data = fs.readFile(filePath, 'utf8');
		return data;
	} catch (error) {
		return Error(`File: "${filePath}" can not be read`);
	}
}

/**
 * Checks that a file exists at `filePath` and writes `content` to it.
 *
 * @param {string} filePath - Path to the existing file to overwrite.
 * @param {string} content - Text content to write to the file.
 * @returns {Promise<boolean | Error>} `true` on success, or an `Error` if the file does not exist or writing fails.
 *
 * Side Effects: Performs filesystem access and writes to disk (`fs.access`, `fs.writeFile`).
 *
 * How to use:
 * const ok = await writeFileContent('./data.json', '{"ok":true}');
 */
export async function writeFileContent(filePath: string, content: string): Promise<boolean | Error> {
	let fileExists = false;

	try {
		await fs.access(filePath, fs.constants.F_OK);
		fileExists = true;
	} catch (_) {}

	if (!fileExists) {
		return Error(`File: "${filePath}" does not exist`);
	}

	try {
		const data = fs.writeFile(filePath, content);
		return true;
	} catch (error) {
		return Error(`File: "${filePath}" can not be written to`);
	}
}

/**
 * Checks that a file exists at `filePath` and appends `content` to the end of it.
 *
 * @param {string} filePath - Path to the existing file to append to.
 * @param {string} content - Text content to append to the file.
 * @returns {Promise<boolean | Error>} `true` on success, or an `Error` if the file does not exist or appending fails.
 *
 * Side Effects: Performs filesystem access and modifies a file on disk (`fs.access`, `fs.appendFile`).
 *
 * How to use:
 * const ok = await appendFileContent('./log.txt', 'new line\n');
 */
export async function appendFileContent(filePath: string, content: string): Promise<boolean | Error> {
	let fileExists = false;

	try {
		await fs.access(filePath, fs.constants.F_OK);
		fileExists = true;
	} catch (_) {}

	if (!fileExists) {
		return Error(`File: "${filePath}" does not exist`);
	}

	try {
		const data = fs.appendFile(filePath, content);
		return true;
	} catch (error) {
		return Error(`File: "${filePath}" can not be appended to`);
	}
}
