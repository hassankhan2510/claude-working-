#!/usr/bin/env node
// Renders videos from job files in reels/jobs/.
//   npm run render -- my-job            -> jobs/my-job.json
//   npm run render -- job-a,job-b       -> several jobs
//   npm run render -- all               -> every job
// Output: <repo>/out/<job>.mp4 and <repo>/out/<job>-cover.png
//
// Jobs whose props include "audio" get word-level captions from Whisper.
// Captions are saved to reels/public/captions/<job>.json and reused on the
// next render, so wrong words can be fixed there by hand. Delete that file
// (or set "retranscribe": true in the job) to transcribe again.
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const jobsDir = join(root, 'jobs');
const publicDir = join(root, 'public');
const captionsDir = join(publicDir, 'captions');
const outDir = join(root, '..', 'out');
const whisperDir = join(root, '.whisper');
const WHISPER_VERSION = '1.5.5';
const remotion = join(root, 'node_modules', '.bin', 'remotion');
const browser = process.env.REMOTION_BROWSER ? [`--browser-executable=${process.env.REMOTION_BROWSER}`] : [];

mkdirSync(outDir, {recursive: true});
mkdirSync(captionsDir, {recursive: true});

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

const audioPath = (src) => (src.startsWith('http') ? src : join(publicDir, src));

const audioDurationSec = (src) => {
	const out = execFileSync(
		remotion,
		['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', audioPath(src)],
		{cwd: root, encoding: 'utf8'},
	);
	const seconds = parseFloat(out.trim().split('\n').pop());
	if (!Number.isFinite(seconds)) throw new Error(`Could not read the length of ${src}`);
	return seconds;
};

const transcribeAudio = async (name, job) => {
	const {installWhisperCpp, downloadWhisperModel, transcribe, toCaptions} = await import(
		'@remotion/install-whisper-cpp'
	);
	const language = job.language ?? 'en';
	const model = job.model ?? (language === 'en' ? 'small.en' : 'small');

	console.log(`  transcribing with Whisper (${model}, language: ${language})`);
	await installWhisperCpp({to: whisperDir, version: WHISPER_VERSION});
	await downloadWhisperModel({model, folder: whisperDir});

	const wav = join(tmpdir(), `${name}-16k.wav`);
	run(['ffmpeg', '-y', '-i', audioPath(job.props.audio), '-ar', '16000', '-ac', '1', wav]);

	const output = await transcribe({
		inputPath: wav,
		whisperPath: whisperDir,
		whisperCppVersion: WHISPER_VERSION,
		model,
		modelFolder: whisperDir,
		tokenLevelTimestamps: true,
		language: language === 'auto' ? null : language,
	});
	const {captions} = toCaptions({whisperCppOutput: output});
	return captions;
};

for (const name of names) {
	const job = JSON.parse(readFileSync(join(jobsDir, `${name}.json`), 'utf8'));
	const props = {...(job.props ?? {})};
	console.log(`\n▶ ${name}  (${job.composition})`);

	if (props.audio) {
		props.audioDurationSec = audioDurationSec(props.audio);
		const captionsFile = join(captionsDir, `${name}.json`);
		if (job.captions === false) {
			props.captions = [];
		} else if (!props.captions) {
			if (!existsSync(captionsFile) || job.retranscribe) {
				const captions = await transcribeAudio(name, job);
				writeFileSync(captionsFile, JSON.stringify(captions, null, 1));
				console.log(`  saved captions → reels/public/captions/${name}.json`);
			}
			props.captions = JSON.parse(readFileSync(captionsFile, 'utf8'));
		}
	}

	const propsFile = join(tmpdir(), `${name}.props.json`);
	writeFileSync(propsFile, JSON.stringify(props));
	const common = ['src/index.ts', job.composition, `--props=${propsFile}`, ...browser];
	run(['render', ...common, `--output=${join(outDir, `${name}.mp4`)}`]);
	run(['still', ...common, `--output=${join(outDir, `${name}-cover.png`)}`, `--frame=${job.coverFrame ?? 30}`]);
}

console.log(`\n✓ Rendered ${names.length} job(s) into out/`);
