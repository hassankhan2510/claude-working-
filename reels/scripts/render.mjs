#!/usr/bin/env node
// Renders videos from job files in reels/jobs/.
//   npm run render -- my-job            -> jobs/my-job.json
//   npm run render -- job-a,job-b       -> several jobs
//   npm run render -- all               -> every job
// Output: <repo>/out/<job>.mp4 and <repo>/out/<job>-cover.png
//
// Jobs whose props include "audio" get word-level captions from Whisper,
// saved to reels/public/captions/<audio name>.json and reused on later
// renders, so wrong words can be fixed there by hand. Delete that file (or
// set "retranscribe": true in the job) to transcribe again.
import {execFileSync} from 'node:child_process';
import {copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {
	audioDurationSec,
	captionsPathFor,
	remotion,
	root,
	transcribeToFile,
} from './whisper.mjs';

const jobsDir = join(root, 'jobs');
const outDir = join(root, '..', 'out');
const browser = process.env.REMOTION_BROWSER ? [`--browser-executable=${process.env.REMOTION_BROWSER}`] : [];

mkdirSync(outDir, {recursive: true});

const all = existsSync(jobsDir)
	? readdirSync(jobsDir).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5))
	: [];
const requested = process.argv.slice(2).flatMap((a) => a.split(/[\s,]+/)).filter(Boolean);
const names = requested.includes('all') ? all : requested;

if (names.length === 0) {
	console.log('No jobs to render.');
	process.exit(0);
}
const missing = names.filter((n) => !all.includes(n));
if (missing.length) {
	console.error(`Unknown job(s): ${missing.join(', ')}\nAvailable: ${all.join(', ') || '(none)'}`);
	process.exit(1);
}

const run = (args) => execFileSync(remotion, args, {cwd: root, stdio: 'inherit'});

/**
 * Final pass: bring the mix to the loudness social apps play at (-14 LUFS by
 * default), drop encoder metadata and move the index to the front so the file
 * starts playing/uploading immediately. Video is copied, not re-encoded.
 */
const finishAudio = (file, lufs) => {
	const tmp = join(tmpdir(), `finished-${Date.now()}.mp4`);
	run([
		'ffmpeg', '-y', '-i', file,
		'-map', '0:v', '-map', '0:a', '-c:v', 'copy',
		'-af', `loudnorm=I=${lufs}:TP=-1.5:LRA=11`, '-ar', '48000', '-c:a', 'aac', '-b:a', '192k',
		'-map_metadata', '-1', '-movflags', '+faststart', tmp,
	]);
	copyFileSync(tmp, file);
	rmSync(tmp);
};

for (const name of names) {
	const job = JSON.parse(readFileSync(join(jobsDir, `${name}.json`), 'utf8'));
	const props = {...(job.props ?? {})};
	console.log(`\n▶ ${name}  (${job.composition})`);

	if (props.audio) {
		props.audioDurationSec = audioDurationSec(props.audio);
		if (job.captions === false) {
			props.captions = [];
		} else if (!props.captions) {
			const file = job.captionsFile ? join(root, 'public', job.captionsFile) : captionsPathFor(props.audio);
			if (!existsSync(file) || job.retranscribe) {
				await transcribeToFile(props.audio, {language: job.language ?? 'auto', model: job.model});
			}
			props.captions = JSON.parse(readFileSync(file, 'utf8'));
		}
	}

	const propsFile = join(tmpdir(), `${name}.props.json`);
	writeFileSync(propsFile, JSON.stringify(props));
	const gl = job.gl ? [`--gl=${job.gl}`] : []; // e.g. "swangle" for jobs with 3D (WebGL) scenes
	const common = ['src/index.ts', job.composition, `--props=${propsFile}`, ...browser, ...gl];
	const video = join(outDir, `${name}.mp4`);
	run(['render', ...common, `--output=${video}`]);
	if (job.loudness !== false) finishAudio(video, job.loudness ?? -14);
	run(['still', ...common, `--output=${join(outDir, `${name}-cover.png`)}`, `--frame=${job.coverFrame ?? 30}`]);
}

console.log(`\n✓ Rendered ${names.length} job(s) into out/`);
