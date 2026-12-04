// Shared speech-to-text helpers (whisper.cpp via @remotion/install-whisper-cpp).
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {basename, dirname, extname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const publicDir = join(root, 'public');
export const captionsDir = join(publicDir, 'captions');
const whisperDir = join(root, '.whisper');
const WHISPER_VERSION = '1.5.5';
export const remotion = join(root, 'node_modules', '.bin', 'remotion');

export const audioPath = (src) => (src.startsWith('http') ? src : join(publicDir, src));

/** reels/public/captions/<audio file name>.json */
export const captionsPathFor = (audio) =>
	join(captionsDir, `${basename(audio, extname(audio))}.json`);

export const audioDurationSec = (src) => {
	const out = execFileSync(
		remotion,
		['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', audioPath(src)],
		{cwd: root, encoding: 'utf8'},
	);
	const seconds = parseFloat(out.trim().split('\n').pop());
	if (!Number.isFinite(seconds)) throw new Error(`Could not read the length of ${src}`);
	return seconds;
};

/**
 * Transcribes `audio` (path relative to reels/public) and writes word-level
 * captions to reels/public/captions/<name>.json. Returns the captions.
 * language: "en", "ur", ... or "auto".
 */
export const transcribeToFile = async (audio, {language = 'auto', model} = {}) => {
	const {installWhisperCpp, downloadWhisperModel, transcribe, toCaptions} = await import(
		'@remotion/install-whisper-cpp'
	);
	const chosenModel = model ?? (language === 'en' ? 'small.en' : 'small');
	console.log(`  transcribing ${audio} with Whisper (${chosenModel}, language: ${language})`);

	await installWhisperCpp({to: whisperDir, version: WHISPER_VERSION});
	await downloadWhisperModel({model: chosenModel, folder: whisperDir});

	const wav = join(tmpdir(), `${basename(audio, extname(audio))}-16k.wav`);
	execFileSync(remotion, ['ffmpeg', '-y', '-i', audioPath(audio), '-ar', '16000', '-ac', '1', wav], {
		cwd: root,
		stdio: 'inherit',
	});

	const output = await transcribe({
		inputPath: wav,
		whisperPath: whisperDir,
		whisperCppVersion: WHISPER_VERSION,
		model: chosenModel,
		modelFolder: whisperDir,
		tokenLevelTimestamps: true,
		language: language === 'auto' ? null : language,
	});
	const captions = mergeIntoWords(toCaptions({whisperCppOutput: output}).captions);

	mkdirSync(captionsDir, {recursive: true});
	const file = captionsPathFor(audio);
	writeFileSync(file, JSON.stringify(captions, null, 1));
	console.log(`  detected language: ${output.result?.language ?? '?'}`);
	console.log(`  saved ${captions.length} words → reels/public/captions/${basename(file)}`);
	console.log(`  text: ${captions.map((c) => c.text).join('').trim()}`);
	return captions;
};

/**
 * Whisper splits some words into pieces (" Koh" + "ort") and gives punctuation
 * its own token. Join every token without a leading space onto the word
 * before it, so each caption entry is one whole word.
 */
export const mergeIntoWords = (captions) => {
	const words = [];
	for (const c of captions) {
		const prev = words[words.length - 1];
		if (prev && c.text.length > 0 && !/^\s/.test(c.text)) {
			prev.text += c.text;
			prev.endMs = Math.max(prev.endMs, c.endMs);
		} else {
			words.push({...c});
		}
	}
	return words;
};

export const hasCaptions =(audio) => existsSync(captionsPathFor(audio));
