import React, {useMemo} from 'react';
import {
	AbsoluteFill,
	Audio,
	type CalculateMetadataFunction,
	Sequence,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import type {Caption} from '@remotion/captions';
import {parseMedia} from '@remotion/media-parser';
import {colors, fonts, REEL} from '../../brand';
import {Background} from '../../components/Background';
import {Camera, CutFlash, Grain, LightLeak, Vignette} from '../../components/fx';
import {KineticCaptions} from '../../components/KineticCaptions';
import {LogoMark} from '../../components/LogoMark';
import {SCENES, type Speaker} from './scenes';

export type Beat = {type: string; start: number} & Record<string, unknown>;

export type SessionPromoProps = {
	audio: string;
	captions: Caption[];
	audioDurationSec?: number;
	speaker: Speaker;
	/** Word in the title drawn larger and in red, e.g. "Microsoft". */
	highlight: string;
	/** Short line in the top bar, e.g. "MON 7 DEC · 9 PM PKT". */
	infoBar: string;
	/** Scene list; each beat runs until the next one starts. */
	beats: Beat[];
	/** Words that stay red in the captions. */
	emphasis: string[];
	/** Beat types during which captions are hidden. */
	hideCaptionsIn?: string[];
	/** Subtle whooshes, pops and hits on cuts. */
	sfx?: boolean;
};

const TAIL_SEC = 0.4;
const resolve = (s: string) => (s.startsWith('http') ? s : staticFile(s));

export const calculateSessionPromoMetadata: CalculateMetadataFunction<SessionPromoProps> = async ({props}) => {
	let seconds = props.audioDurationSec;
	if (!seconds) {
		const parsed = await parseMedia({
			src: resolve(props.audio),
			fields: {slowDurationInSeconds: true},
			acknowledgeRemotionLicense: true,
		});
		seconds = parsed.slowDurationInSeconds;
	}
	return {durationInFrames: Math.ceil((seconds + TAIL_SEC) * REEL.fps)};
};

type Cue = {at: number; kind: 'whoosh' | 'pop' | 'hit' | 'tick'};

const SFX: Record<Cue['kind'], {file: string; volume: number}> = {
	whoosh: {file: 'sfx/whoosh.wav', volume: 0.22},
	pop: {file: 'sfx/pop.wav', volume: 0.3},
	hit: {file: 'sfx/hit.wav', volume: 0.45},
	tick: {file: 'sfx/tick.wav', volume: 0.12},
};

/** Works out where sound effects and camera hits go from the beat data. */
const buildCues = (beats: Beat[]): Cue[] => {
	const cues: Cue[] = [];
	beats.forEach((b, i) => {
		if (i > 0) cues.push({at: b.start - 0.12, kind: 'whoosh'});
		const items = (b.items as {at: number}[] | undefined) ?? [];
		items.forEach((it) => cues.push({at: it.at, kind: 'pop'}));
		const rows = (b.rows as {at: number}[] | undefined) ?? [];
		rows.forEach((r) => cues.push({at: r.at, kind: 'hit'}));
		for (const key of ['stampAt']) if (typeof b[key] === 'number') cues.push({at: b[key] as number, kind: 'hit'});
		for (const key of ['pillAt', 'chipAt', 'revealAt', 'tapAt', 'subAt', 'realAt', 'strikeAt'])
			if (typeof b[key] === 'number') cues.push({at: b[key] as number, kind: 'pop'});
		if (b.type === 'tag' && typeof b.from === 'number' && typeof b.to === 'number') {
			for (let t = b.from as number; t < (b.to as number); t += 0.16) cues.push({at: t, kind: 'tick'});
		}
	});
	return cues.filter((c) => c.at >= 0);
};

export const SessionPromo: React.FC<SessionPromoProps> = (props) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();
	const now = frame / fps;
	const beats = useMemo(() => [...props.beats].sort((a, b) => a.start - b.start), [props.beats]);

	const idx = Math.max(0, beats.findLastIndex((b) => now >= b.start));
	const beat = beats[idx];
	const end = beats[idx + 1]?.start ?? durationInFrames / fps;
	const Scene = SCENES[beat.type];

	const cutFrames = useMemo(() => beats.map((b) => Math.round(b.start * fps)), [beats, fps]);
	const cues = useMemo(() => buildCues(beats), [beats]);
	const impactFrames = useMemo(() => cues.filter((c) => c.kind === 'hit').map((c) => Math.round(c.at * fps)), [cues, fps]);

	const hideIn = props.hideCaptionsIn ?? ['title'];
	const hidden = (ms: number) => {
		const t = ms / 1000;
		const b = beats[Math.max(0, beats.findLastIndex((x) => t >= x.start))];
		return hideIn.includes(b.type);
	};

	return (
		<AbsoluteFill style={{background: colors.black}}>
			<Audio src={resolve(props.audio)} />
			{props.sfx !== false
				? cues.map((c, i) => (
						<Sequence key={i} from={Math.round(c.at * fps)} durationInFrames={Math.round(fps * 0.8)}>
							<Audio src={staticFile(SFX[c.kind].file)} volume={SFX[c.kind].volume} />
						</Sequence>
					))
				: null}

			<Camera cutFrames={cutFrames} impactFrames={impactFrames}>
				<Background />
				<LightLeak />
				{Scene ? (
					<Scene
						now={now}
						start={beat.start}
						end={end}
						fps={fps}
						beat={beat}
						speaker={props.speaker}
						captions={props.captions}
						highlight={props.highlight}
					/>
				) : null}
			</Camera>

			<TopBar info={props.infoBar} />
			<KineticCaptions captions={props.captions} emphasis={props.emphasis} hidden={hidden} />

			<CutFlash cutFrames={cutFrames} />
			<Vignette />
			<Grain />
		</AbsoluteFill>
	);
};

/** Small creator-style bar: brand on the left, the key session info on the right. */
const TopBar: React.FC<{info: string}> = ({info}) => (
	<div
		style={{
			position: 'absolute',
			top: 190,
			left: 70,
			right: 70,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'space-between',
		}}
	>
		<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
			<LogoMark size={46} animate={false} glow={false} />
			<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 26, letterSpacing: '0.16em', color: colors.white}}>
				COHORT <span style={{color: colors.redGlow}}>ZERO</span>
			</div>
		</div>
		<div
			style={{
				display: 'flex',
				alignItems: 'center',
				gap: 12,
				background: 'rgba(10,10,14,0.55)',
				border: '2px solid rgba(255,255,255,0.18)',
				borderRadius: 999,
				padding: '10px 22px',
				fontFamily: fonts.sans,
				fontWeight: 800,
				fontSize: 24,
				letterSpacing: '0.1em',
				color: colors.white,
			}}
		>
			<div style={{width: 14, height: 14, borderRadius: 7, background: colors.redGlow}} />
			{info}
		</div>
	</div>
);
