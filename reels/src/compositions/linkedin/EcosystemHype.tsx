import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from '../../brand';
import {LogoMark} from '../../components/LogoMark';
import {BEATS, BT, CITIES, MUSIC_START_SEC, T} from './hypeTimeline';

// ---------------------------------------------------------------------------
// LinkedIn hype reel (4:5, 1080x1350, 30 fps): Cohort Zero as Pakistan's
// fastest-growing ecosystem across industry, academia and students. Music
// only, no voiceover. Track: "Volatile Reaction" by Kevin MacLeod (CC BY 4.0),
// trimmed to its loud section; every cut sits on a detected beat (BEATS).
//
// Look: real photography (tech industry, campuses, students) with a slow
// push-in, one cinematic grade across every shot, white type and a single
// accent: Cohort Zero red. Photos: Unsplash licence (public/bg/SOURCES.txt)
// plus our own event photos.
// ---------------------------------------------------------------------------

export const ECOSYSTEM_HYPE = {width: 1080, height: 1350, fps: 30, durationInFrames: BEATS[BT.last]} as const;

const RED = '#FF3348';
const DIM = 'rgba(255,255,255,0.62)';
const FAINT = 'rgba(255,255,255,0.28)';

/** Frame of beat k counted from a scene's first beat, relative to that scene. */
const SceneBeat = React.createContext(0);
const useBeat = () => {
	const s0 = React.useContext(SceneBeat);
	return (k: number) => BEATS[s0 + k] - BEATS[s0];
};

const SPEAKERS = [
	'speakers/saad-siddique.png',
	'speakers/dania-hassan.jpg',
	'speakers/khayyam-akbar.jpg',
	'speakers/sukhmani-singh.jpg',
	'speakers/zaydan-khan.jpg',
	'speakers/rivar-maharaj.jpg',
	'speakers/fareha-ali.jpg',
	'speakers/umar-bhatti.jpg',
	'speakers/muhammad-shahzaib-atif.jpg',
];

const CAMPUSES = ['NUST', 'COMSATS', 'NUML', 'Air University', 'Punjab University', 'Sukkur IBA', 'Ibadat International University', 'NUTECH'];

// ---------------------------------------------------------------- photography

type Shot = {
	/** absolute beat index the shot starts on */
	beat: number;
	src: string;
	/** object-position focus */
	pos?: string;
	/** extra darkening, 0..1, for busy scenes that carry a lot of type */
	dim?: number;
	blur?: number;
	/** push direction for the slow drift, in % */
	drift?: [number, number];
};

const SHOTS: Shot[] = [
	// hook: fast montage on the beat
	{beat: 0, src: 'bg/hook-crowd.jpg', pos: '50% 40%', drift: [-1.5, 0]},
	{beat: 2, src: 'bg/hook-desk.jpg', drift: [1, -1]},
	{beat: 4, src: 'bg/hook-stage.jpg', pos: '60% 50%', drift: [-1, 0]},
	{beat: 6, src: 'bg/hook-library.jpg', pos: '45% 50%', drift: [0, -1.5]},
	// pillars: one photo per word
	{beat: BT.pillars, src: 'bg/industry-datacenter.jpg', pos: '40% 50%', drift: [1.5, 0]},
	{beat: BT.pillars + 1, src: 'bg/academia-lecture.jpg', drift: [-1.5, 0]},
	{beat: BT.pillars + 2, src: 'bg/students-laptop.jpg', pos: '55% 50%', drift: [1, -1]},
	{beat: BT.pillars + 3, src: 'bg/all-event.jpg', pos: '88% 50%', drift: [0, -1.5]},
	// industry
	{beat: BT.industry, src: 'bg/industry-engineers.jpg', pos: '62% 50%', drift: [-1.5, 0]},
	{beat: BT.industry + 5, src: 'bg/industry-servers.jpg', drift: [0, -1.5]},
	// academia
	{beat: BT.academia, src: 'bg/academia-campus.jpg', pos: '50% 50%', drift: [1.2, 0]},
	{beat: BT.academia + 5, src: 'photos/event-ibadat-talk-2.jpg', pos: '50% 35%', drift: [0, -1]},
	// students
	{beat: BT.students, src: 'bg/students-group.jpg', pos: '50% 45%', drift: [-1.2, 0]},
	{beat: BT.students + 3, src: 'bg/students-team.jpg', pos: '50% 45%', drift: [1.2, 0]},
	{beat: BT.students + 5, src: 'bg/students-collab.jpg', pos: '50% 45%', drift: [0, -1]},
	// speakers
	{beat: BT.faces, src: 'bg/faces-audience.jpg', dim: 0.5, blur: 4, drift: [0, -1]},
	// cities
	{beat: BT.cities, src: 'bg/cities-earth.jpg', pos: '60% 50%', dim: 0.15, drift: [-2, 0]},
	// stats
	{beat: BT.stats, src: 'bg/stats-mic.jpg', pos: '40% 50%', dim: 0.4, drift: [1, 0]},
	// finale: one photo per word, then the room
	{beat: BT.finale, src: 'bg/finale-code.jpg', drift: [1.5, 0]},
	{beat: BT.finale + 1, src: 'bg/finale-library.jpg', drift: [-1.5, 0]},
	{beat: BT.finale + 2, src: 'bg/finale-hall.jpg', drift: [0, -1.5]},
	{beat: BT.finale + 3, src: 'bg/hook-crowd.jpg', pos: '50% 40%', drift: [0, -1]},
	// end card
	{beat: BT.end, src: 'bg/all-event.jpg', dim: 0.72, blur: 10, drift: [0, 0]},
];

const shotAt = (f: number) => {
	let i = 0;
	for (let k = 0; k < SHOTS.length; k++) if (BEATS[SHOTS[k].beat] <= f) i = k;
	return i;
};

const Photo: React.FC = () => {
	const f = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const i = shotAt(f);
	const s = SHOTS[i];
	const start = BEATS[s.beat];
	const end = i + 1 < SHOTS.length ? BEATS[SHOTS[i + 1].beat] : durationInFrames;
	const t = (f - start) / Math.max(1, end - start);
	// every cut lands with a small punch, then the shot keeps pushing in slowly
	const punch = interpolate(f - start, [0, 9], [0.07, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	const scale = 1.06 + t * 0.07 + punch;
	const [dx, dy] = s.drift ?? [0, 0];
	return (
		<AbsoluteFill style={{background: '#050507', overflow: 'hidden'}}>
			<Img
				key={s.src + s.beat}
				src={staticFile(s.src)}
				style={{
					position: 'absolute',
					inset: 0,
					width: '100%',
					height: '100%',
					objectFit: 'cover',
					objectPosition: s.pos ?? '50% 50%',
					transform: `scale(${scale}) translate(${dx * t}%, ${dy * t}%)`,
					filter: `brightness(${0.78 - (s.dim ?? 0) * 0.55}) contrast(1.1) saturate(0.78)${s.blur ? ` blur(${s.blur}px)` : ''}`,
				}}
			/>
		</AbsoluteFill>
	);
};

/** One grade for every shot: brand-warm shadows, a dark floor for the type, vignette. */
const Grade: React.FC = () => (
	<>
		<AbsoluteFill style={{background: 'linear-gradient(200deg, rgba(20,40,70,0.35) 0%, rgba(200,16,46,0.22) 100%)', mixBlendMode: 'soft-light'}} />
		<AbsoluteFill
			style={{
				background:
					'linear-gradient(180deg, rgba(5,5,8,0.62) 0%, rgba(5,5,8,0.12) 22%, rgba(5,5,8,0.10) 42%, rgba(5,5,8,0.72) 72%, rgba(5,5,8,0.94) 100%)',
			}}
		/>
		<AbsoluteFill style={{background: 'radial-gradient(1200px 1000px at 50% 45%, transparent 50%, rgba(0,0,0,0.55) 100%)'}} />
	</>
);

// ---------------------------------------------------------------- type helpers

const usePop = (at: number, damping = 13, stiffness = 210) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: f - at, fps, config: {damping, stiffness}});
};

/** A line that lands on its beat: settles from slightly larger, with a quick fade. */
const Punch: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
	const f = useCurrentFrame();
	const p = usePop(at, 14, 260);
	if (f < at) return null;
	return (
		<div style={{transform: `scale(${interpolate(p, [0, 1], [1.12, 1])})`, transformOrigin: 'left center', opacity: interpolate(p, [0, 0.35], [0, 1], {extrapolateRight: 'clamp'}), ...style}}>
			{children}
		</div>
	);
};

/** Slides up out of a mask. */
const Rise: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
	const f = useCurrentFrame();
	const t = interpolate(f - at, [0, 11], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	return (
		<div style={{overflow: 'hidden', paddingBottom: 8, ...style}}>
			<div style={{transform: `translateY(${(1 - t) * 110}%)`, opacity: t > 0.001 ? 1 : 0}}>{children}</div>
		</div>
	);
};

const Eyebrow: React.FC<{n?: string; label: string; at?: number}> = ({n, label, at = 0}) => (
	<Rise at={at}>
		<div style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 24, fontWeight: 700, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#fff'}}>
			{n ? <span style={{color: RED, letterSpacing: '0.1em'}}>{n}</span> : null}
			<span style={{width: 48, height: 2, background: RED}} />
			<span>{label}</span>
		</div>
	</Rise>
);

const H: React.CSSProperties = {fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.98, color: '#fff'};
const SERIF: React.CSSProperties = {fontFamily: fonts.serif, fontStyle: 'italic', fontWeight: 400, letterSpacing: '-0.02em'};

/** Type sits in the lower part of the frame so the photo reads above it. */
const Stage: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
	<AbsoluteFill style={{justifyContent: 'flex-end', padding: '170px 80px 150px', ...style}}>{children}</AbsoluteFill>
);

const Glass: React.CSSProperties = {
	background: 'rgba(12,12,18,0.55)',
	border: '1px solid rgba(255,255,255,0.16)',
	backdropFilter: 'blur(18px)',
	WebkitBackdropFilter: 'blur(18px)',
};

// ---------------------------------------------------------------- chrome

const Header: React.FC = () => {
	const f = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const hide = f >= T.end;
	return (
		<>
			<div style={{position: 'absolute', top: 64, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: hide ? 0 : 1}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
					<LogoMark size={38} animate={false} glow={false} />
					<span style={{fontWeight: 800, fontSize: 25, color: '#fff', letterSpacing: '-0.02em'}}>Cohort Zero</span>
				</div>
				<span style={{fontSize: 17, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: DIM}}>
					Industry <span style={{color: RED}}>·</span> Academia <span style={{color: RED}}>·</span> Students
				</span>
			</div>
			<div style={{position: 'absolute', left: 80, right: 80, bottom: 70, height: 2, background: 'rgba(255,255,255,0.16)', opacity: hide ? 0 : 1}}>
				<div style={{width: `${(f / durationInFrames) * 100}%`, height: '100%', background: RED}} />
			</div>
		</>
	);
};

const Grain: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity: 0.09, mixBlendMode: 'overlay'}}>
			<svg width="100%" height="100%">
				<filter id="n">
					<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 10} />
				</filter>
				<rect width="100%" height="100%" filter="url(#n)" />
			</svg>
		</AbsoluteFill>
	);
};

/** A short white flash on the big section cuts. */
const Flash: React.FC = () => {
	const f = useCurrentFrame();
	const cuts = [T.pillars, T.industry, T.academia, T.students, T.faces, T.cities, T.stats, T.finale, T.end];
	const d = Math.min(...cuts.map((c) => (f >= c ? f - c : 99)));
	const o = interpolate(d, [0, 4], [0.28, 0], {extrapolateRight: 'clamp'});
	return o > 0 ? <AbsoluteFill style={{background: '#fff', opacity: o, pointerEvents: 'none'}} /> : null;
};

// ---------------------------------------------------------------- scenes

const Hook: React.FC = () => {
	const b = useBeat();
	return (
		<Stage>
			<Punch at={0}>
				<div style={{...H, fontSize: 118}}>Pakistan’s</div>
			</Punch>
			<Punch at={b(2)}>
				<div style={{...H, fontSize: 118, whiteSpace: 'nowrap'}}>fastest-growing</div>
			</Punch>
			<Punch at={b(4)}>
				<div style={{...SERIF, fontSize: 200, lineHeight: 1, color: RED, marginTop: 4}}>ecosystem.</div>
			</Punch>
		</Stage>
	);
};

const Pillars: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const words: {w: string; sub: string}[] = [
		{w: 'Industry', sub: 'Tech companies, founders and operators'},
		{w: 'Academia', sub: 'Universities and faculty across Pakistan'},
		{w: 'Students', sub: 'The next generation of builders'},
	];
	const i = [1, 2, 3].filter((k) => f >= b(k)).length;
	if (i < 3) {
		const w = words[i];
		return (
			<Stage>
				<Eyebrow key={`e${i}`} n={`0${i + 1}`} label="Pillar" at={b(i)} />
				<Punch key={w.w} at={b(i)} style={{marginTop: 22}}>
					<div style={{...H, fontSize: 176}}>
						{w.w}
						<span style={{color: RED}}>.</span>
					</div>
				</Punch>
				<Rise key={`s${i}`} at={b(i) + 3} style={{marginTop: 18}}>
					<div style={{fontSize: 34, color: DIM}}>{w.sub}</div>
				</Rise>
			</Stage>
		);
	}
	return (
		<Stage>
			{words.map((w, k) => (
				<Punch key={w.w} at={b(3) + k * 2}>
					<div style={{...H, fontSize: 132, lineHeight: 1.02}}>
						{w.w}
						<span style={{color: RED}}>.</span>
					</div>
				</Punch>
			))}
			<Rise at={b(3) + 8} style={{marginTop: 22}}>
				<div style={{...SERIF, fontSize: 64, color: '#fff'}}>All in one place.</div>
			</Rise>
		</Stage>
	);
};

const Industry: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const swap = b(5);
	const p = usePop(0, 16, 170);
	const q = usePop(swap, 16, 170);
	return (
		<Stage>
			<Eyebrow n="01" label="Industry" />
			{f < swap ? (
				<div style={{marginTop: 36, display: 'flex', alignItems: 'center', gap: 40}}>
					<div style={{transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`, opacity: p, borderRadius: '50%', padding: 5, background: 'rgba(255,255,255,0.9)', boxShadow: '0 30px 80px rgba(0,0,0,0.5)'}}>
						<Img src={staticFile('speakers/saad-siddique.png')} style={{width: 250, height: 250, borderRadius: '50%', objectFit: 'cover', display: 'block'}} />
					</div>
					<div>
						<Punch at={b(1)}>
							<div style={{...H, fontSize: 112}}>Microsoft</div>
						</Punch>
						<Rise at={b(2)} style={{marginTop: 14}}>
							<div style={{fontSize: 30, color: '#fff', lineHeight: 1.3}}>
								Enterprise AI Transformation
								<br />
								<span style={{color: DIM}}>live with our builders</span>
							</div>
						</Rise>
					</div>
				</div>
			) : (
				<div style={{marginTop: 36, transform: `translateY(${(1 - q) * 50}px)`, opacity: q}}>
					<div style={{...Glass, borderRadius: 28, padding: '42px 48px'}}>
						<div style={{fontSize: 22, fontWeight: 700, letterSpacing: '0.24em', color: RED, textTransform: 'uppercase'}}>Strategic AI partner</div>
						<Img src={staticFile('photos/partner-nexaura-logo-white.png')} style={{width: 440, marginTop: 26, display: 'block'}} />
						<div style={{marginTop: 24, fontSize: 31, color: '#fff', lineHeight: 1.3}}>Enterprise AI across the UK, Europe, the Gulf and Pakistan.</div>
					</div>
				</div>
			)}
		</Stage>
	);
};

const Academia: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const swap = b(5);
	const p = usePop(0, 16, 170);
	return (
		<Stage>
			<Eyebrow n="02" label="Academia" />
			{f < swap ? (
				<div style={{marginTop: 36}}>
					<div style={{display: 'flex', transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`, transformOrigin: 'left center', opacity: p}}>
						{['speakers/dania-hassan.jpg', 'speakers/sukhmani-singh.jpg'].map((s, i) => (
							<div key={s} style={{marginLeft: i ? -34 : 0, borderRadius: '50%', padding: 4, background: 'rgba(255,255,255,0.9)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)'}}>
								<Img src={staticFile(s)} style={{width: 180, height: 180, borderRadius: '50%', objectFit: 'cover', display: 'block'}} />
							</div>
						))}
					</div>
					<Punch at={b(1)} style={{marginTop: 30}}>
						<div style={{...H, fontSize: 150}}>Harvard</div>
					</Punch>
					<Rise at={b(2)} style={{marginTop: 12}}>
						<div style={{fontSize: 32, color: DIM}}>Ed.M. voices on reaching the Ivy League</div>
					</Rise>
				</div>
			) : (
				<div style={{marginTop: 36}}>
					<Rise at={swap}>
						<div style={{...H, fontSize: 84, lineHeight: 1.02}}>
							Inside Pakistan’s <span style={{...SERIF, color: RED}}>top campuses</span>
						</div>
					</Rise>
					<div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32}}>
						{CAMPUSES.map((c, i) => (
							<Punch key={c} at={swap + 4 + i * 3}>
								<div style={{...Glass, padding: '12px 22px', borderRadius: 999, fontSize: 27, fontWeight: 700, color: '#fff'}}>{c}</div>
							</Punch>
						))}
					</div>
				</div>
			)}
		</Stage>
	);
};

const Students: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const v = Math.round(interpolate(f, [b(1), b(5)], [0, 700], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}));
	const done = f >= b(5);
	const bump = usePop(b(5), 9, 300);
	return (
		<Stage>
			<Eyebrow n="03" label="Students" />
			<div style={{marginTop: 30, display: 'flex', alignItems: 'baseline', transform: done ? `scale(${1 + (1 - bump) * 0.05})` : undefined, transformOrigin: 'left bottom'}}>
				<span style={{...H, fontSize: 290, letterSpacing: '-0.06em', lineHeight: 0.9, fontVariantNumeric: 'tabular-nums'}}>{v}</span>
				<span style={{...H, fontSize: 290, lineHeight: 0.9, color: RED, opacity: done ? 1 : 0}}>+</span>
			</div>
			<Rise at={b(5)} style={{marginTop: 18}}>
				<div style={{fontSize: 44, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em'}}>
					builders, founders <span style={{...SERIF, color: RED}}>&amp;</span> young talent
				</div>
			</Rise>
			<Rise at={b(6)} style={{marginTop: 12}}>
				<div style={{fontSize: 28, color: DIM}}>and growing every week</div>
			</Rise>
		</Stage>
	);
};

const Faces: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const {fps} = useVideoConfig();
	return (
		<Stage style={{justifyContent: 'center'}}>
			<Rise at={0}>
				<div style={{...H, fontSize: 70, lineHeight: 1.04}}>
					Learning from people <span style={{...SERIF, color: RED}}>who’ve done it.</span>
				</div>
			</Rise>
			<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 40, width: 700}}>
				{SPEAKERS.map((s, i) => {
					const at = 6 + i * 4;
					const p = spring({frame: f - at, fps, config: {damping: 16, stiffness: 200}});
					return (
						<div key={s} style={{aspectRatio: '1', borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.22)', transform: `translateY(${(1 - p) * 30}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`, opacity: p, boxShadow: '0 18px 40px rgba(0,0,0,0.45)'}}>
							<Img src={staticFile(s)} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
						</div>
					);
				})}
			</div>
			<Rise at={b(5)} style={{marginTop: 28}}>
				<div style={{fontSize: 21, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', whiteSpace: 'nowrap', color: '#fff'}}>
					Microsoft <span style={{color: RED}}>·</span> Harvard <span style={{color: RED}}>·</span> Former Ambassador of Pakistan
				</div>
			</Rise>
		</Stage>
	);
};

const Cities: React.FC = () => {
	const f = useCurrentFrame();
	const step = 4;
	const idx = Math.min(CITIES.length - 1, Math.max(0, Math.floor((f - 10) / step)));
	const finished = f >= 10 + CITIES.length * step;
	return (
		<Stage>
			<Eyebrow label="Campus presence across Pakistan" />
			<div style={{height: 180, marginTop: 26, display: 'flex', alignItems: 'center'}}>
				{f >= 10 ? (
					<div key={finished ? 'end' : idx} style={{...H, fontSize: finished ? 140 : 140, whiteSpace: 'nowrap'}}>
						{finished ? (
							<>
								<span style={{color: RED}}>+</span> beyond.
							</>
						) : (
							CITIES[idx]
						)}
					</div>
				) : null}
			</div>
			<div style={{display: 'flex', flexWrap: 'wrap', gap: '8px 18px', marginTop: 24, maxWidth: 920}}>
				{CITIES.map((c, i) => (
					<span key={c} style={{fontSize: 25, fontWeight: 600, color: i <= idx && f >= 10 ? '#fff' : FAINT}}>
						{c}
					</span>
				))}
			</div>
		</Stage>
	);
};

const Stats: React.FC = () => {
	const b = useBeat();
	const items: {v: string; l: string}[] = [
		{v: '700+', l: 'builders, founders & talent'},
		{v: '19+', l: 'cities across Pakistan'},
		{v: '100+', l: 'live in a single session'},
	];
	return (
		<Stage>
			{items.map((it, i) => (
				<Punch key={it.v} at={b(i * 2)} style={{marginTop: i ? 30 : 0}}>
					<div style={{display: 'flex', alignItems: 'baseline', gap: 30, paddingBottom: 22, borderBottom: '1px solid rgba(255,255,255,0.22)'}}>
						<span style={{...H, fontSize: 146, letterSpacing: '-0.05em', minWidth: 400}}>
							{it.v.replace('+', '')}
							<span style={{color: RED}}>+</span>
						</span>
						<span style={{fontSize: 33, color: DIM, lineHeight: 1.2}}>{it.l}</span>
					</div>
				</Punch>
			))}
		</Stage>
	);
};

const Finale: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const words = ['Industry.', 'Academia.', 'Students.'];
	const slam = f >= b(3);
	return (
		<Stage>
			{words.map((w, i) => (
				<Punch key={w} at={b(i)}>
					<div style={{...H, fontSize: 132, lineHeight: 1.04, color: slam ? 'rgba(255,255,255,0.4)' : '#fff'}}>{w}</div>
				</Punch>
			))}
			<Punch at={b(3)} style={{marginTop: 16}}>
				<div style={{...SERIF, fontSize: 176, lineHeight: 1, color: '#fff'}}>
					One <span style={{color: RED}}>ecosystem.</span>
				</div>
			</Punch>
		</Stage>
	);
};

const End: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '170px 80px'}}>
			<LogoMark size={190} drawStart={0} />
			<Rise at={22} style={{marginTop: 40}}>
				<div style={{...H, fontSize: 100, textAlign: 'center'}}>Cohort Zero</div>
			</Rise>
			<Rise at={34} style={{marginTop: 8}}>
				<div style={{fontSize: 34, color: DIM, textAlign: 'center', lineHeight: 1.35}}>
					Pakistan’s <span style={{color: '#fff', fontWeight: 700}}>fastest-growing ecosystem</span> of
					<br />
					founders, builders and industry leaders
				</div>
			</Rise>
			<Rise at={44} style={{marginTop: 28}}>
				<div style={{fontSize: 20, fontWeight: 700, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#fff'}}>
					Industry <span style={{color: RED}}>·</span> Academia <span style={{color: RED}}>·</span> Students
				</div>
			</Rise>
			<Rise at={56} style={{marginTop: 40}}>
				<div style={{padding: '20px 42px', borderRadius: 999, background: RED, color: '#fff', fontSize: 31, fontWeight: 700, opacity: interpolate(f, [56, 62], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Follow Cohort Zero</div>
			</Rise>
			<Rise at={68} style={{marginTop: 26}}>
				<div style={{fontSize: 20, fontWeight: 700, letterSpacing: '0.32em', color: DIM, textTransform: 'uppercase'}}>Zero to one</div>
			</Rise>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- composition

const SCENES: {from: number; to: number; S: React.FC}[] = [
	{from: T.hook, to: T.pillars, S: Hook},
	{from: T.pillars, to: T.industry, S: Pillars},
	{from: T.industry, to: T.academia, S: Industry},
	{from: T.academia, to: T.students, S: Academia},
	{from: T.students, to: T.faces, S: Students},
	{from: T.faces, to: T.cities, S: Faces},
	{from: T.cities, to: T.stats, S: Cities},
	{from: T.stats, to: T.finale, S: Stats},
	{from: T.finale, to: T.end, S: Finale},
	{from: T.end, to: ECOSYSTEM_HYPE.durationInFrames, S: End},
];

const HITS = [0, 2, 4, BT.pillars, BT.pillars + 1, BT.pillars + 2, BT.students + 5, BT.stats, BT.stats + 2, BT.stats + 4, BT.finale, BT.finale + 1, BT.finale + 2, BT.finale + 3].map((k) => BEATS[k]);
const WHOOSHES = [T.industry, T.academia, T.students, T.faces, T.cities, T.stats, T.end];

export const EcosystemHype: React.FC = () => {
	const {durationInFrames} = useVideoConfig();
	return (
		<AbsoluteFill style={{fontFamily: fonts.sans, color: '#fff', overflow: 'hidden', background: '#050507'}}>
			<Photo />
			<Grade />
			{SCENES.map(({from, to, S}) => (
				<Sequence key={from} from={from} durationInFrames={to - from} layout="none">
					<SceneBeat.Provider value={BEATS.indexOf(from)}>
						<AbsoluteFill>
							<S />
						</AbsoluteFill>
					</SceneBeat.Provider>
				</Sequence>
			))}
			<Header />
			<Grain />
			<Flash />

			<Audio
				src={staticFile('music/volatile-reaction-kevin-macleod.mp3')}
				trimBefore={Math.round(MUSIC_START_SEC * 30)}
				volume={(fr) => interpolate(fr, [0, 3, durationInFrames - 45, durationInFrames - 2], [0, 0.9, 0.9, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
			/>
			{HITS.map((h) => (
				<Sequence key={`h${h}`} from={h} durationInFrames={20} layout="none">
					<Audio src={staticFile('sfx/hit.wav')} volume={0.2} />
				</Sequence>
			))}
			{WHOOSHES.map((w) => (
				<Sequence key={`w${w}`} from={Math.max(0, w - 6)} durationInFrames={24} layout="none">
					<Audio src={staticFile('sfx/whoosh.wav')} volume={0.22} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
