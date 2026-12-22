/* eslint-disable unicorn/no-await-expression-member */
import https from 'node:https';
import path from 'node:path';
import process from 'node:process';

import { flatten } from 'flat';
import jsBeautify from 'js-beautify';
import fetch from 'node-fetch';
import puppeteer from 'puppeteer';
import { simpleGit } from 'simple-git';


// enablle keepalives for faster fetching
export function getHttpsAgent() {
	const agent = new https.Agent({
		keepAlive: true,
	});
	return agent;
}
https.globalAgent = getHttpsAgent();

// We want it to be ran from root not scripts. Exported so the summarizer can inspect the staged diff.
export const git = simpleGit({ baseDir: path.resolve('..') });

export async function sendToDiscord(name, msg, type, embedDescription = null) {
	let url = process.env.DISCORD_URL;
	if (type?.startsWith?.('DISCORD_WEBHOOK') && process.env[type]) {
		url = process.env[type];
	}
	if (!url) {
		console.warn('Can not send Discord webhook as no URL is set', name, msg);
		return;
	}
	const payload = {
		username: name,
		content: msg,
	};
	if (embedDescription) {
		// Discord caps embed descriptions at 4096 chars.
		payload.embeds = [{ description: embedDescription.slice(0, 4096) }];
	}
	return fetch(`${url}?wait=true`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(payload),
	});
}

export async function tryAndPush(files, commitMessage, webhookUsername, webhookMessage, type = 'default', describeChanges = null) {
	if (!process.env.CI) {
		console.log('Not pushing changes as not in CI environment.');
		return;
	}
	try {
		await git.pull();
		const prevCommit = (await git.log({ maxCount: 1 })).latest;
		const result = await git.status();
		if (result.files.length === 0) {
			console.log('No changes to commit');
			return;
		}

		await git.add(files);
		// Best-effort commit description; a failure just means a plain commit message.
		let body = null;
		if (describeChanges) {
			try {
				body = await describeChanges();
			} catch (err) {
				console.error('describeChanges failed:', err.message);
			}
		}
		await git.commit(body ? [commitMessage, body] : commitMessage);
		await git.push('origin', 'main');
		const commit = (await git.log({ maxCount: 1 })).latest;
		if (commit.hash !== prevCommit.hash) {
			const commitUrl = `https://github.com/Cloudflare-Mining/Cloudflare-Datamining/commit/${commit.hash}`;
			// Include the summary as an embed so changes are readable without clicking through to the commit.
			await sendToDiscord(webhookUsername, `[${webhookMessage}](${commitUrl})`, type, body);
		}
	} catch (err) {
		console.error(err);
	}
}

const getUnescapedAny = (sequence, code) => {
	if (code !== null) {
		return String.fromCodePoint(code);
	}
	switch (sequence) {
		case '\\b': {
			return '\b';
		}
		case '\\f': {
			return '\f';
		}
		case '\\n': {
			return '\n';
		}
		case '\\r': {
			return '\r';
		}
		case '\\t': {
			return '\t';
		}
		case '\\v': {
			return '\v';
		}
	}
	return false;
};

export function removeSlashes(source) {
	const rx = /(?:(\\(u([0-9a-f]{4})|u\{([0-9a-f]+)\}|x([0-9a-f]{2})|(\d{1,3})|([\s\S]|$)))|([\s\S]))/giu;
	let match;
	let result = '';
	while ((match = rx.exec(source)) !== null) {
		const [, sequence, fallback, unicode, unicodePoint, hex, octal, char, literal] = match;
		if (literal) {
			result += literal;
			continue;
		}
		let code;
		if (char !== null) {
			code = null;
		} else if (octal) {
			code = Number.parseInt(octal, 8);
		} else {
			code = Number.parseInt(unicodePoint || unicode || hex, 16);
		}
		try {
			const unescaped = getUnescapedAny(sequence, code);
			if (!unescaped) {
				result += fallback;
			} else if (unescaped === true) {
				result += getUnescapedAny(sequence, code) || fallback;
			} else {
				result += unescaped;
			}
		} catch {
			result += fallback;
		}
	}
	return result;
}

export function beautify(data) {
	return jsBeautify.js(data,
		{
			indent_size: 4,
			indent_char: '\t',
			indent_with_tabs: true,
		});
}

export function sleep(ms) {
	console.log('Sleeping for', ms, 'ms');
	// eslint-disable-next-line no-promise-executor-return
	return new Promise(resolve => setTimeout(resolve, ms));
}

export function propertiesToArray(obj) {
	return Object.keys(flatten(obj));
}

const agent = getHttpsAgent();
export function cfRequest(url, options = {}) {
	return fetch(url, {
		...options,
		headers: {
			'X-Auth-Email': process.env.CLOUDFLARE_EMAIL,
			'X-Auth-Key': process.env.CLOUDFLARE_GLOBAL_KEY,
			'Content-Type': 'application/json',
			...options.headers,
		},
		agent,
	});
}
export const userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.0.0 Safari/537.36';

export async function getBMCookie(url) {
	// launch a browser, get a bot management token. Helps to work around bot management restrictions
	const browser = await puppeteer.launch({
		defaultViewport: {
			width: 1920,
			height: 1080,
		},
		headless: 'new',
		args: ['--no-sandbox', '--disable-setuid-sandbox'],
	});
	const page = await browser.newPage();
	await page.setUserAgent(userAgent);
	await page.goto(url ?? 'https://www.cloudflare.com', {
		waitUntil: 'networkidle2',
	});
	const cookies = await page.cookies();
	const bmCookie = cookies.find(cookie => cookie.name === '__cf_bm');
	await browser.close();

	return bmCookie;
}

export function sortObjectByKeys(obj) {
	return Object.fromEntries(Object.entries(obj).sort((keyA, keyB) => keyA[0].localeCompare(keyB[0])));
}
