/**
 * @file files.ts
 * @author Toby Gore
 * AI: 0%
 */

import * as fs from 'fs/promises';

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
