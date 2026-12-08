import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, fonts} from '../../brand';
import {LogoMark} from '../../components/LogoMark';
import {BEATS, MUSIC_START_SEC} from './volatileBeats';

// ---------------------------------------------------------------------------
// LinkedIn hype reel (4:5, 1080x1350, 30 fps): Cohort Zero as Pakistan's
// fastest-growing ecosystem across industry, academia and students. Music
// only, no voiceover. Track: "Volatile Reaction" by Kevin MacLeod (CC BY 4.0),
// trimmed to its loud section; every cut sits on a detected beat (BEATS).
//
// Colour system: each pillar owns a colour (Industry = electric blue,
// Academia = violet/pink, Students = lime/yellow) and Cohort Zero's red-orange
// is the hero. Every scene tints the background with its pair, and every cut
// is hidden under a coloured wipe in the next scene's colours.
// ---------------------------------------------------------------------------

// Scene starts, in beats (BEATS index). Beat 8 is the drop.
const BT = {hook: 0, pillars: 8, industry: 14, academia: 24, students: 34, faces: 42, cities: 50, stats: 60, finale: 67, end: 75, last: 85};

export const ECOSYSTEM_HYPE = {width: 1080, height: 1350, fps: 30, durationInFrames: BEATS[BT.last]} as const;

const INK = '#07070C';
const SOFT = '#B4B4C2';

const C = {
	red: '#FF2D55',
	orange: '#FF8A00',
	blue: '#2F6BFF',
	cyan: '#22E1FF',
	violet: '#8B5CF6',
	pink: '#FF4FD8',
	lime: '#C6FF3D',
	yellow: '#FFE14D',
};
type Pair = [string, string];
const HERO: Pair = [C.red, C.orange];
const INDUSTRY: Pair = [C.blue, C.cyan];
const ACADEMIA: Pair = [C.violet, C.pink];
const STUDENTS: Pair = [C.lime, C.yellow];

// Scene starts, in frames
const T = Object.fromEntries(Object.entries(BT).map(([k, v]) => [k, BEATS[v]])) as Record<keyof typeof BT, number>;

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
const TILE_RING = [C.blue, C.violet, C.orange, C.pink, C.red, C.lime, C.cyan, C.yellow, C.violet];

const CAMPUSES = ['NUST', 'COMSATS', 'NUML', 'Air University', 'Punjab University', 'Sukkur IBA', 'Ibadat International University', 'NUTECH'];

const CITIES = ['Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar', 'Faisalabad', 'Multan', 'Bahawalpur', 'Sukkur', 'Jamshoro', 'Gujrat', 'Mardan', 'Gujranwala', 'Mianwali', 'D.I. Khan', 'Wah Cantt', 'Nawabshah', 'Dadu', 'Ghotki'];

// ---------------------------------------------------------------- helpers

const grad = ([a, b]: Pair, angle = 100): React.CSSProperties => ({
	background: `linear-gradient(${angle}deg, ${a} 0%, ${b} 100%)`,
	WebkitBackgroundClip: 'text',
	backgroundClip: 'text',
	color: 'transparent',
});

const usePop = (at: number, damping = 13, stiffness = 210) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: f - at, fps, config: {damping, stiffness}});
};

/** A word that punches in: scales down from 1.35 and fades up on its frame. */
const Punch: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
	const f = useCurrentFrame();
	const p = usePop(at, 12, 260);
	if (f < at) return null;
	return (
		<div style={{transform: `scale(${interpolate(p, [0, 1], [1.35, 1])})`, transformOrigin: 'left center', opacity: interpolate(p, [0, 0.4], [0, 1], {extrapolateRight: 'clamp'}), ...style}}>
			{children}
		</div>
	);
};

/** Slides up out of a mask. */
const Rise: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
	const f = useCurrentFrame();
	const t = interpolate(f - at, [0, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	return (
		<div style={{overflow: 'hidden', paddingBottom: 6, ...style}}>
			<div style={{transform: `translateY(${(1 - t) * 120}%)`, opacity: t > 0.001 ? 1 : 0}}>{children}</div>
		</div>
	);
};

const Eyebrow: React.FC<{n: string; label: string; pair: Pair}> = ({n, label, pair}) => (
	<Rise at={0}>
		<div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 26, fontWeight: 800, letterSpacing: '0.24em', textTransform: 'uppercase'}}>
			<span style={{color: INK, background: `linear-gradient(100deg, ${pair[0]}, ${pair[1]})`, borderRadius: 8, padding: '4px 10px', letterSpacing: '0.08em'}}>{n}</span>
			<span style={{width: 44, height: 3, borderRadius: 3, background: `linear-gradient(90deg, ${pair[0]}, ${pair[1]})`}} />
			<span style={{color: pair[1]}}>{label}</span>
		</div>
	</Rise>
);

const Stage: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
	<AbsoluteFill style={{justifyContent: 'center', padding: '180px 80px 170px', ...style}}>{children}</AbsoluteFill>
);

// ---------------------------------------------------------------- background

/** Which colour pair tints the frame. */
const pairAt = (f: number): Pair => {
	if (f >= T.end) return HERO;
	if (f >= T.finale) return HERO;
	if (f >= T.stats) return [C.red, C.pink];
	if (f >= T.cities) return [C.cyan, C.blue];
	if (f >= T.faces) return [C.orange, C.pink];
	if (f >= T.students) return STUDENTS;
	if (f >= T.academia) return ACADEMIA;
	if (f >= T.industry) return INDUSTRY;
	if (f >= T.pillars) return [C.violet, C.blue];
	return HERO;
};

const Background: React.FC = () => {
	const f = useCurrentFrame();
	const [a, b] = pairAt(f);
	const last = BEATS.filter((x) => x <= f).pop() ?? 0;
	const pulse = Math.exp(-(f - last) / 5);
	const drift = Math.sin(f / 45);
	return (
		<AbsoluteFill style={{background: INK}}>
			<AbsoluteFill
				style={{
					background: [
						`radial-gradient(760px 620px at ${18 + drift * 6}% ${22 + drift * 4}%, ${a}${Math.round((0.3 + pulse * 0.1) * 255).toString(16).padStart(2, '0')}, transparent 70%)`,
						`radial-gradient(820px 700px at ${86 - drift * 5}% ${84 - drift * 4}%, ${b}55, transparent 70%)`,
						'radial-gradient(1200px 900px at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)',
					].join(','),
				}}
			/>
			<AbsoluteFill
				style={{
					opacity: 0.08,
					backgroundImage: 'linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)',
					backgroundSize: '90px 90px',
					backgroundPosition: `0 ${(f * 0.8) % 90}px`,
					maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
					WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
				}}
			/>
		</AbsoluteFill>
	);
};

const Header: React.FC = () => {
	const f = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	// the header sits on the coloured pillar slams too, so it goes dark there
	const onColour = f >= T.pillars && f < BEATS[BT.pillars + 3];
	const ink = onColour ? INK : '#fff';
	const hide = f >= T.end || f >= BEATS[BT.finale + 3];
	return (
		<>
			<div style={{position: 'absolute', top: 64, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: hide ? 0 : 1}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
					<LogoMark size={40} animate={false} glow={!onColour} color={onColour ? INK : undefined} />
					<span style={{fontWeight: 800, fontSize: 26, color: ink, letterSpacing: '-0.02em'}}>Cohort Zero</span>
				</div>
				<span style={{fontSize: 18, fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', color: onColour ? INK : undefined}}>
					<span style={{color: onColour ? INK : C.cyan}}>Industry</span>
					<span style={{color: onColour ? INK : SOFT}}> · </span>
					<span style={{color: onColour ? INK : C.pink}}>Academia</span>
					<span style={{color: onColour ? INK : SOFT}}> · </span>
					<span style={{color: onColour ? INK : C.lime}}>Students</span>
				</span>
			</div>
			<div style={{position: 'absolute', left: 80, right: 80, bottom: 70, height: 4, background: onColour ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.10)', borderRadius: 4, opacity: hide ? 0 : 1, overflow: 'hidden'}}>
				<div
					style={{
						width: `${(f / durationInFrames) * 100}%`,
						height: '100%',
						borderRadius: 4,
						background: `linear-gradient(90deg, ${C.red}, ${C.orange} 20%, ${C.blue} 40%, ${C.violet} 60%, ${C.lime} 80%, ${C.red})`,
						backgroundSize: '1080px 100%',
					}}
				/>
			</div>
		</>
	);
};

const Grain: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity: 0.07, mixBlendMode: 'overlay'}}>
			<svg width="100%" height="100%">
				<filter id="n">
					<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 8} />
				</filter>
				<rect width="100%" height="100%" filter="url(#n)" />
			</svg>
		</AbsoluteFill>
	);
};

/** A skewed colour panel that sweeps across each cut, so the cut happens under it. */
const Wipes: React.FC = () => {
	const f = useCurrentFrame();
	const cuts: {at: number; pair: Pair}[] = [
		{at: T.industry, pair: INDUSTRY},
		{at: T.academia, pair: ACADEMIA},
		{at: T.students, pair: STUDENTS},
		{at: T.faces, pair: [C.orange, C.pink]},
		{at: T.cities, pair: [C.cyan, C.blue]},
		{at: T.stats, pair: [C.red, C.pink]},
		{at: T.end, pair: HERO},
	];
	return (
		<>
			{cuts.map(({at, pair}) => {
				if (f < at - 6 || f > at + 6) return null;
				const x = interpolate(f, [at - 6, at + 6], [-160, 160], {easing: Easing.inOut(Easing.cubic)});
				return (
					<AbsoluteFill key={at} style={{pointerEvents: 'none'}}>
						<div
							style={{
								position: 'absolute',
								top: -200,
								bottom: -200,
								left: '-20%',
								width: '140%',
								transform: `translateX(${x}%) skewX(-14deg)`,
								background: `linear-gradient(90deg, ${pair[0]}, ${pair[1]})`,
							}}
						/>
					</AbsoluteFill>
				);
			})}
		</>
	);
};

// ---------------------------------------------------------------- scenes

const Hook: React.FC = () => {
	const b = useBeat();
	return (
	<Stage>
		<Punch at={0}>
			<div style={{fontSize: 112, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1, color: '#fff'}}>Pakistan’s</div>
		</Punch>
		<Punch at={b(2)}>
			<div style={{fontSize: 112, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1.05, whiteSpace: 'nowrap', ...grad([C.cyan, C.lime], 90)}}>fastest-growing</div>
		</Punch>
		<Punch at={b(4)}>
			<div style={{position: 'relative'}}>
				<div style={{position: 'absolute', inset: 0, fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 210, lineHeight: 1, letterSpacing: '-0.03em', color: C.red, filter: 'blur(40px)', opacity: 0.7}}>ecosystem.</div>
				<div style={{position: 'relative', fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 210, lineHeight: 1, letterSpacing: '-0.03em', paddingRight: 20, ...grad([C.red, C.orange], 90)}}>ecosystem.</div>
			</div>
		</Punch>
	</Stage>
	);
};

/** Each pillar slams on its own full-bleed colour, then all three sit together. */
const Pillars: React.FC = () => {
	const f = useCurrentFrame();
	const words: {w: string; pair: Pair}[] = [
		{w: 'INDUSTRY', pair: INDUSTRY},
		{w: 'ACADEMIA', pair: ACADEMIA},
		{w: 'STUDENTS', pair: STUDENTS},
	];
	const b = useBeat();
	const i = [1, 2, 3].filter((k) => f >= b(k)).length;
	const all = i >= 3;
	const bg = all ? null : words[i].pair;
	return (
		<AbsoluteFill>
			{bg ? <AbsoluteFill style={{background: `linear-gradient(135deg, ${bg[0]}, ${bg[1]})`}} /> : null}
			<Stage>
				{words.map((w, k) => {
					if (f < b(k)) return null;
					const current = k === i;
					const style: React.CSSProperties = all
						? grad(w.pair, 90)
						: current
							? {color: INK}
							: {color: 'transparent', WebkitTextStroke: `2.5px ${INK}55`};
					return (
						<Punch key={w.w} at={b(k)}>
							<div style={{fontSize: 156, fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.02, ...style}}>{w.w}.</div>
						</Punch>
					);
				})}
				<Rise at={b(3)} style={{marginTop: 26}}>
					<div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 62, color: '#fff'}}>All in one place.</div>
				</Rise>
			</Stage>
		</AbsoluteFill>
	);
};

const Industry: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const swap = b(5);
	const p = usePop(0, 14, 180);
	const q = usePop(swap, 14, 180);
	return (
		<Stage>
			<Eyebrow n="01" label="Industry" pair={INDUSTRY} />
			{f < swap ? (
				<div style={{marginTop: 40, display: 'flex', alignItems: 'center', gap: 46}}>
					<div style={{transform: `scale(${interpolate(p, [0, 1], [0.6, 1])})`, opacity: p, borderRadius: '50%', padding: 7, background: `conic-gradient(from ${f * 6}deg, ${C.blue}, ${C.cyan}, ${C.blue})`, boxShadow: `0 30px 90px ${C.blue}66`}}>
						<Img src={staticFile('speakers/saad-siddique.png')} style={{width: 320, height: 320, borderRadius: '50%', objectFit: 'cover', display: 'block', border: `6px solid ${INK}`}} />
					</div>
					<div>
						<Punch at={b(1)}>
							<div style={{fontSize: 108, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 0.95, paddingBottom: 6, ...grad(INDUSTRY, 90)}}>Microsoft</div>
						</Punch>
						<Rise at={b(2)} style={{marginTop: 14}}>
							<div style={{fontSize: 30, color: '#fff', lineHeight: 1.3}}>Enterprise AI Transformation,<br /><span style={{color: SOFT}}>live with our builders</span></div>
						</Rise>
					</div>
				</div>
			) : (
				<div style={{marginTop: 40}}>
					<div
						style={{
							transform: `translateY(${(1 - q) * 60}px)`,
							opacity: q,
							borderRadius: 28,
							padding: 3,
							background: `linear-gradient(120deg, ${C.blue}, ${C.cyan})`,
							boxShadow: `0 30px 90px ${C.blue}55`,
						}}
					>
						<div style={{borderRadius: 25, padding: '44px 48px', background: 'linear-gradient(135deg, #0B1636, #07070C)'}}>
							<div style={{fontSize: 22, fontWeight: 800, letterSpacing: '0.22em', color: C.cyan, textTransform: 'uppercase'}}>Strategic AI partner</div>
							<Img src={staticFile('photos/partner-nexaura-logo-white.png')} style={{width: 460, marginTop: 26, display: 'block'}} />
							<div style={{marginTop: 26, fontSize: 32, color: '#fff', lineHeight: 1.3}}>Enterprise AI across the UK, Europe, the Gulf and Pakistan.</div>
						</div>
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
	const p = usePop(0, 14, 180);
	return (
		<Stage>
			<Eyebrow n="02" label="Academia" pair={ACADEMIA} />
			{f < swap ? (
				<div style={{marginTop: 40}}>
					<div style={{display: 'flex', transform: `scale(${interpolate(p, [0, 1], [0.7, 1])})`, transformOrigin: 'left center', opacity: p}}>
						{['speakers/dania-hassan.jpg', 'speakers/sukhmani-singh.jpg'].map((s, i) => (
							<div key={s} style={{marginLeft: i ? -40 : 0, borderRadius: '50%', padding: 6, background: `linear-gradient(135deg, ${C.violet}, ${C.pink})`, boxShadow: `0 20px 60px ${C.violet}55`}}>
								<Img src={staticFile(s)} style={{width: 210, height: 210, borderRadius: '50%', objectFit: 'cover', display: 'block', border: `5px solid ${INK}`}} />
							</div>
						))}
					</div>
					<Punch at={b(1)} style={{marginTop: 34}}>
						<div style={{fontSize: 156, fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 0.95, paddingBottom: 8, ...grad(ACADEMIA, 90)}}>Harvard</div>
					</Punch>
					<Rise at={b(2)} style={{marginTop: 12}}>
						<div style={{fontSize: 32, color: '#fff'}}>Ed.M. voices on reaching the Ivy League</div>
					</Rise>
				</div>
			) : (
				<div style={{marginTop: 40}}>
					<Rise at={swap}>
						<div style={{fontFamily: fonts.serif, fontSize: 72, lineHeight: 1.02, color: '#fff'}}>
							Students from <span style={{fontStyle: 'italic', ...grad(ACADEMIA, 90)}}>top campuses</span>
						</div>
					</Rise>
					<div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 34}}>
						{CAMPUSES.map((c, i) => {
							const filled = i % 3 === 0;
							return (
								<Punch key={c} at={swap + 4 + i * 3}>
									<div
										style={{
											padding: '14px 24px',
											borderRadius: 999,
											fontSize: 30,
											fontWeight: 800,
											color: filled ? INK : '#fff',
											background: filled ? `linear-gradient(100deg, ${C.violet}, ${C.pink})` : 'rgba(139,92,246,0.12)',
											border: filled ? 'none' : `1.5px solid ${C.violet}AA`,
										}}
									>
										{c}
									</div>
								</Punch>
							);
						})}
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
	const bump = usePop(b(5), 8, 300);
	return (
		<AbsoluteFill>
			<Img src={staticFile('photos/event-ibadat-talk-1.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.22, filter: 'grayscale(1) contrast(1.15)', transform: `scale(${1.08 + f * 0.0006})`}} />
			<AbsoluteFill style={{background: `linear-gradient(160deg, ${C.lime}22, transparent 45%), linear-gradient(180deg, ${INK} 0%, rgba(7,7,12,0.5) 40%, ${INK} 100%)`}} />
			<Stage>
				<Eyebrow n="03" label="Students" pair={STUDENTS} />
				<div style={{marginTop: 40, display: 'flex', alignItems: 'baseline', transform: done ? `scale(${1 + (1 - bump) * 0.08})` : undefined, transformOrigin: 'left bottom'}}>
					<span style={{fontSize: 300, fontWeight: 900, letterSpacing: '-0.06em', lineHeight: 0.9, fontVariantNumeric: 'tabular-nums', ...grad(STUDENTS, 90)}}>{v}</span>
					<span style={{fontSize: 300, fontWeight: 900, lineHeight: 0.9, color: C.yellow, opacity: done ? 1 : 0}}>+</span>
				</div>
				<Rise at={b(5)} style={{marginTop: 18}}>
					<div style={{fontSize: 44, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em'}}>
						builders, founders <span style={{color: C.lime}}>&amp;</span> young talent
					</div>
				</Rise>
				<Rise at={b(6)} style={{marginTop: 10}}>
					<div style={{display: 'inline-block', fontSize: 28, fontWeight: 800, color: INK, background: C.lime, borderRadius: 8, padding: '6px 14px'}}>and growing every week</div>
				</Rise>
			</Stage>
		</AbsoluteFill>
	);
};

const Faces: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const {fps} = useVideoConfig();
	return (
		<Stage>
			<Rise at={0}>
				<div style={{fontFamily: fonts.serif, fontSize: 70, lineHeight: 1, color: '#fff'}}>
					Learning from people <span style={{fontStyle: 'italic', ...grad([C.orange, C.pink], 90)}}>who’ve done it.</span>
				</div>
			</Rise>
			<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 220px)', gap: 16, marginTop: 40}}>
				{SPEAKERS.map((s, i) => {
					const at = 6 + i * 4;
					const p = spring({frame: f - at, fps, config: {damping: 12, stiffness: 220}});
					return (
						<div key={s} style={{aspectRatio: '1', borderRadius: 24, padding: 4, background: TILE_RING[i], transform: `scale(${interpolate(p, [0, 1], [0.6, 1])}) rotate(${interpolate(p, [0, 1], [i % 2 ? 6 : -6, 0])}deg)`, opacity: p, boxShadow: `0 16px 40px ${TILE_RING[i]}44`}}>
							<Img src={staticFile(s)} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 20, display: 'block'}} />
						</div>
					);
				})}
			</div>
			<Rise at={b(5)} style={{marginTop: 26}}>
				<div style={{fontSize: 22, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', whiteSpace: 'nowrap'}}>
					<span style={{color: C.cyan}}>Microsoft</span>
					<span style={{color: SOFT}}> · </span>
					<span style={{color: C.pink}}>Harvard</span>
					<span style={{color: SOFT}}> · </span>
					<span style={{color: C.orange}}>Former Ambassador of Pakistan</span>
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
	const cycle: Pair[] = [INDUSTRY, ACADEMIA, STUDENTS, HERO];
	return (
		<Stage>
			<Rise at={0}>
				<div style={{fontSize: 26, fontWeight: 800, letterSpacing: '0.24em', color: C.cyan, textTransform: 'uppercase'}}>Campus presence across Pakistan</div>
			</Rise>
			<div style={{height: 200, marginTop: 30, display: 'flex', alignItems: 'center'}}>
				{f >= 10 ? (
					<div key={finished ? 'end' : idx} style={{fontSize: finished ? 130 : 150, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1.05, paddingBottom: 8, ...grad(finished ? HERO : cycle[idx % cycle.length], 90)}}>
						{finished ? '+ beyond.' : CITIES[idx]}
					</div>
				) : null}
			</div>
			<div style={{display: 'flex', flexWrap: 'wrap', gap: '8px 18px', marginTop: 30, maxWidth: 920}}>
				{CITIES.map((c, i) => (
					<span key={c} style={{fontSize: 26, fontWeight: 700, color: i <= idx && f >= 10 ? '#fff' : 'rgba(255,255,255,0.18)'}}>
						{c}
					</span>
				))}
			</div>
		</Stage>
	);
};

const Stats: React.FC = () => {
	const b = useBeat();
	const items: {v: string; l: string; pair: Pair}[] = [
		{v: '700+', l: 'builders, founders & talent', pair: STUDENTS},
		{v: '19+', l: 'cities across Pakistan', pair: INDUSTRY},
		{v: '100+', l: 'live in a single session', pair: ACADEMIA},
	];
	return (
		<Stage>
			{items.map((it, i) => (
				<Punch key={it.v} at={b(i * 2)} style={{marginTop: i ? 34 : 0}}>
					<div style={{display: 'flex', alignItems: 'baseline', gap: 30, paddingBottom: 24, borderBottom: '2px solid', borderImage: `linear-gradient(90deg, ${it.pair[0]}, transparent) 1`}}>
						<span style={{fontSize: 150, fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 0.95, minWidth: 400, paddingBottom: 4, ...grad(it.pair, 90)}}>{it.v}</span>
						<span style={{fontSize: 34, color: '#fff', lineHeight: 1.2}}>{it.l}</span>
					</div>
				</Punch>
			))}
		</Stage>
	);
};

const Finale: React.FC = () => {
	const f = useCurrentFrame();
	const words: {w: string; pair: Pair}[] = [
		{w: 'Industry.', pair: INDUSTRY},
		{w: 'Academia.', pair: ACADEMIA},
		{w: 'Students.', pair: STUDENTS},
	];
	const b = useBeat();
	const slam = f >= b(3);
	const s = usePop(b(3), 10, 240);
	return (
		<AbsoluteFill>
			{slam ? (
				<AbsoluteFill style={{background: `linear-gradient(135deg, ${C.red} 0%, ${C.orange} 100%)`, opacity: interpolate(s, [0, 0.3], [0, 1], {extrapolateRight: 'clamp'})}} />
			) : null}
			<Stage>
				{words.map((w, i) => (
					<Punch key={w.w} at={b(i)}>
						<div style={{fontSize: 140, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1.04, ...(slam ? {color: 'rgba(7,7,12,0.32)'} : grad(w.pair, 90))}}>{w.w}</div>
					</Punch>
				))}
				<Punch at={b(3)} style={{marginTop: 18}}>
					<div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 172, lineHeight: 1, letterSpacing: '-0.03em', color: '#fff', textShadow: '0 10px 40px rgba(120,0,20,0.35)'}}>One ecosystem.</div>
				</Punch>
			</Stage>
		</AbsoluteFill>
	);
};

const End: React.FC = () => {
	const f = useCurrentFrame();
	const pills: {t: string; c: string}[] = [
		{t: 'Industry', c: C.cyan},
		{t: 'Academia', c: C.pink},
		{t: 'Students', c: C.lime},
	];
	return (
		<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '170px 80px'}}>
			<LogoMark size={210} drawStart={0} />
			<Rise at={22} style={{marginTop: 40}}>
				<div style={{fontSize: 100, fontWeight: 900, letterSpacing: '-0.045em', color: '#fff', textAlign: 'center'}}>Cohort Zero</div>
			</Rise>
			<Rise at={34} style={{marginTop: 8}}>
				<div style={{fontSize: 34, color: SOFT, textAlign: 'center', lineHeight: 1.35}}>
					Pakistan’s <span style={{color: '#fff', fontWeight: 700}}>fastest-growing ecosystem</span> of
					<br />
					founders, builders and industry leaders
				</div>
			</Rise>
			<div style={{display: 'flex', gap: 12, marginTop: 30}}>
				{pills.map((p, i) => (
					<Rise key={p.t} at={44 + i * 3}>
						<div style={{padding: '8px 18px', borderRadius: 999, border: `1.5px solid ${p.c}`, color: p.c, fontSize: 22, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase'}}>{p.t}</div>
					</Rise>
				))}
			</div>
			<Rise at={56} style={{marginTop: 40}}>
				<div style={{padding: '20px 40px', borderRadius: 999, background: `linear-gradient(100deg, ${C.red}, ${C.orange})`, color: '#fff', fontSize: 32, fontWeight: 800, boxShadow: `0 16px 50px ${C.red}66`, opacity: interpolate(f, [56, 62], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>Follow Cohort Zero</div>
			</Rise>
			<Rise at={68} style={{marginTop: 26}}>
				<div style={{fontSize: 22, fontWeight: 800, letterSpacing: '0.3em', color: SOFT, textTransform: 'uppercase'}}>Zero to one</div>
			</Rise>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- composition

const SCENES: {from: number; to: number; S: React.FC; beat?: number}[] = [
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
		<AbsoluteFill style={{fontFamily: fonts.sans, color: '#fff', overflow: 'hidden'}}>
			<Background />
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
			<Wipes />

			<Audio
				src={staticFile('music/volatile-reaction-kevin-macleod.mp3')}
				trimBefore={Math.round(MUSIC_START_SEC * 30)}
				volume={(fr) => interpolate(fr, [0, 3, durationInFrames - 45, durationInFrames - 2], [0, 0.9, 0.9, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
			/>
			{HITS.map((h) => (
				<Sequence key={`h${h}`} from={h} durationInFrames={20} layout="none">
					<Audio src={staticFile('sfx/hit.wav')} volume={0.22} />
				</Sequence>
			))}
			{WHOOSHES.map((w) => (
				<Sequence key={`w${w}`} from={Math.max(0, w - 6)} durationInFrames={24} layout="none">
					<Audio src={staticFile('sfx/whoosh.wav')} volume={0.25} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
