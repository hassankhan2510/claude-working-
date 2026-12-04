#!/usr/bin/env node
// Transcribes voice-overs in reels/public/voiceovers/ that have no captions yet.
//   npm run transcribe                       -> every voice-over without captions
//   npm run transcribe -- voiceovers/a.mp3   -> just that file (always re-transcribes)
// Set LANGUAGE=en (or ur, auto, ...) to force a language. Default: auto.
import {readdirSync} from 'node:fs';
import {join} from 'node:path';
import {hasCaptions, publicDir, transcribeToFile} from './whisper.mjs';

const AUDIO = /\.(mp3|m4a|wav|aac|ogg|opus|flac|mp4)$/i;
const language = process.env.LANGUAGE || 'auto';

const requested = process.argv.slice(2).filter(Boolean);
const files = requested.length
	? requested
	: readdirSync(join(publicDir, 'voiceovers'))
			.filter((f) => AUDIO.test(f))
			.map((f) => `voiceovers/${f}`)
			.filter((f) => !hasCaptions(f));

if (files.length === 0) {
	console.log('Every voice-over already has captions.');
	process.exit(0);
}
for (const f of files) await transcribeToFile(f, {language});
