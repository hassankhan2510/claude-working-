import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, fonts} from '../../brand';
import {LogoMark} from '../../components/LogoMark';

// ---------------------------------------------------------------------------
// LinkedIn hype reel (4:5, 1080x1350, 30 fps): Cohort Zero as Pakistan's
// fastest-growing ecosystem across industry, academia and students. Music
// only, no voiceover; every cut sits on the 120 BPM grid of the track
// (1 beat = 15 frames).
// ---------------------------------------------------------------------------

export const ECOSYSTEM_HYPE = {width: 1080, height: 1350, fps: 30, durationInFrames: 1020} as const;

const B = 15; // one beat
const INK = '#08080B';
const SOFT = '#A6A6B0';

// Scene starts, in frames
const T = {
	hook: 0,
	pillars: 60,
	industry: 120,
	academia: 240,
	students: 360,
	faces: 480,
	cities: 600,
	stats: 720,
	finale: 810,
	end: 900,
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

const CITIES = ['Islamabad', 'Rawalpindi', 'Lahore', 'Karachi', 'Peshawar', 'Faisalabad', 'Multan', 'Bahawalpur', 'Sukkur', 'Jamshoro', 'Gujrat', 'Mardan', 'Gujranwala', 'Mianwali', 'D.I. Khan', 'Wah Cantt', 'Nawabshah', 'Dadu', 'Ghotki'];

// ---------------------------------------------------------------- helpers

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
		<div style={{transform: `scale(${interpolate(p, [0, 1], [1.35, 1])})`, opacity: interpolate(p, [0, 0.4], [0, 1], {extrapolateRight: 'clamp'}), ...style}}>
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

const Eyebrow: React.FC<{n: string; label: string; at?: number}> = ({n, label, at = 0}) => (
	<Rise at={at}>
		<div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 26, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: colors.redGlow}}>
			<span style={{color: '#fff'}}>{n}</span>
			<span style={{width: 44, height: 2, background: colors.redGlow}} />
			{label}
		</div>
	</Rise>
);

const Center: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
	<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '170px 80px 170px', ...style}}>{children}</AbsoluteFill>
);

const Stage: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
	<AbsoluteFill style={{justifyContent: 'center', padding: '180px 80px 170px', ...style}}>{children}</AbsoluteFill>
);

// ---------------------------------------------------------------- background

const Background: React.FC = () => {
	const f = useCurrentFrame();
	const pulse = 0.5 + 0.5 * Math.cos(((f % (B * 2)) / (B * 2)) * Math.PI * 2);
	return (
		<AbsoluteFill style={{background: INK}}>
			<AbsoluteFill
				style={{
					background: [
						`radial-gradient(900px 700px at 50% ${46 + Math.sin(f / 60) * 6}%, rgba(200,16,46,${0.16 + pulse * 0.05}), transparent 65%)`,
						'radial-gradient(700px 500px at 100% 0%, rgba(251,48,68,0.08), transparent 70%)',
					].join(','),
				}}
			/>
			{/* fine moving grid */}
			<AbsoluteFill
				style={{
					opacity: 0.07,
					backgroundImage: 'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
					backgroundSize: '90px 90px',
					backgroundPosition: `0 ${(f * 0.6) % 90}px`,
					maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
					WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
				}}
			/>
		</AbsoluteFill>
	);
};

const Header: React.FC = () => {
	const f = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const hide = f >= T.end;
	return (
		<>
			<div style={{position: 'absolute', top: 64, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: hide ? 0 : 1}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
					<LogoMark size={40} animate={false} />
					<span style={{fontWeight: 700, fontSize: 26, color: '#fff', letterSpacing: '-0.02em'}}>Cohort Zero</span>
				</div>
				<span style={{fontSize: 18, fontWeight: 700, letterSpacing: '0.22em', color: SOFT, textTransform: 'uppercase'}}>Industry · Academia · Students</span>
			</div>
			<div style={{position: 'absolute', left: 80, right: 80, bottom: 70, height: 3, background: 'rgba(255,255,255,0.10)', borderRadius: 3, opacity: hide ? 0 : 1}}>
				<div style={{width: `${(f / durationInFrames) * 100}%`, height: '100%', background: colors.redGlow, borderRadius: 3}} />
			</div>
		</>
	);
};

const Grain: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity: 0.06, mixBlendMode: 'overlay'}}>
			<svg width="100%" height="100%">
				<filter id="n">
					<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 8} />
				</filter>
				<rect width="100%" height="100%" filter="url(#n)" />
			</svg>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- scenes

const Hook: React.FC = () => (
	<Stage>
		<Punch at={0}>
			<div style={{fontSize: 112, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1, color: '#fff'}}>Pakistan’s</div>
		</Punch>
		<Punch at={B}>
			<div style={{fontSize: 112, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.05, color: '#fff', whiteSpace: 'nowrap'}}>fastest-growing</div>
		</Punch>
		<Punch at={B * 2}>
			<div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 210, lineHeight: 1, letterSpacing: '-0.03em', color: colors.redGlow, textShadow: '0 0 60px rgba(251,48,68,0.45)'}}>ecosystem.</div>
		</Punch>
	</Stage>
);

const Pillars: React.FC = () => {
	const f = useCurrentFrame();
	const words = ['INDUSTRY', 'ACADEMIA', 'STUDENTS'];
	const all = f >= B * 3;
	return (
		<Stage>
			{words.map((w, i) => {
				const on = f >= i * B;
				const active = all || (on && f < (i + 1) * B);
				return (
					<Punch key={w} at={i * B}>
						<div
							style={{
								fontSize: 156,
								fontWeight: 900,
								letterSpacing: '-0.04em',
								lineHeight: 1.02,
								color: active ? '#fff' : 'rgba(255,255,255,0.22)',
								WebkitTextStroke: active ? undefined : '2px rgba(255,255,255,0.35)',
							}}
						>
							{w}
							<span style={{color: colors.redGlow}}>.</span>
						</div>
					</Punch>
				);
			})}
			<Rise at={B * 3} style={{marginTop: 26}}>
				<div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 60, color: SOFT}}>All in one place.</div>
			</Rise>
		</Stage>
	);
};

const Industry: React.FC = () => {
	const f = useCurrentFrame();
	const swap = B * 4; // NexAura half
	const p = usePop(0, 14, 180);
	const q = usePop(swap, 14, 180);
	return (
		<Stage>
			<Eyebrow n="01" label="Industry" />
			{f < swap ? (
				<div style={{marginTop: 40, display: 'flex', alignItems: 'center', gap: 46}}>
					<div style={{transform: `scale(${interpolate(p, [0, 1], [0.6, 1])})`, opacity: p}}>
						<Img src={staticFile('speakers/saad-siddique.png')} style={{width: 330, height: 330, borderRadius: '50%', objectFit: 'cover', boxShadow: `0 0 0 6px ${colors.red}, 0 30px 80px rgba(200,16,46,0.35)`}} />
					</div>
					<div>
						<Punch at={B}>
							<div style={{fontSize: 108, fontWeight: 900, letterSpacing: '-0.045em', color: '#fff', lineHeight: 0.95}}>Microsoft</div>
						</Punch>
						<Rise at={B * 2} style={{marginTop: 16}}>
							<div style={{fontSize: 30, color: SOFT, lineHeight: 1.3}}>Enterprise AI Transformation,<br />live with our builders</div>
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
							padding: '44px 48px',
							background: 'linear-gradient(135deg, rgba(29,128,255,0.18), rgba(255,255,255,0.04))',
							border: '1px solid rgba(255,255,255,0.14)',
						}}
					>
						<div style={{fontSize: 22, fontWeight: 700, letterSpacing: '0.22em', color: '#6FB1FF', textTransform: 'uppercase'}}>Strategic AI partner</div>
						<Img src={staticFile('photos/partner-nexaura-logo-white.png')} style={{width: 460, marginTop: 26, display: 'block'}} />
						<div style={{marginTop: 26, fontSize: 32, color: '#fff', lineHeight: 1.3}}>Enterprise AI across the UK, Europe, the Gulf and Pakistan.</div>
					</div>
				</div>
			)}
		</Stage>
	);
};

const Academia: React.FC = () => {
	const f = useCurrentFrame();
	const swap = B * 4;
	const p = usePop(0, 14, 180);
	return (
		<Stage>
			<Eyebrow n="02" label="Academia" />
			{f < swap ? (
				<div style={{marginTop: 40}}>
					<div style={{display: 'flex', transform: `scale(${interpolate(p, [0, 1], [0.7, 1])})`, transformOrigin: 'left center', opacity: p}}>
						{['speakers/dania-hassan.jpg', 'speakers/sukhmani-singh.jpg'].map((s, i) => (
							<Img key={s} src={staticFile(s)} style={{width: 220, height: 220, borderRadius: '50%', objectFit: 'cover', marginLeft: i ? -40 : 0, boxShadow: `0 0 0 6px ${INK}, 0 0 0 9px ${colors.red}`}} />
						))}
					</div>
					<Punch at={B} style={{marginTop: 34}}>
						<div style={{fontSize: 150, fontWeight: 900, letterSpacing: '-0.05em', color: '#fff', lineHeight: 0.95}}>Harvard</div>
					</Punch>
					<Rise at={B * 2} style={{marginTop: 12}}>
						<div style={{fontSize: 32, color: SOFT}}>Ed.M. voices on reaching the Ivy League</div>
					</Rise>
				</div>
			) : (
				<div style={{marginTop: 40}}>
					<Rise at={swap}>
						<div style={{fontFamily: fonts.serif, fontSize: 70, lineHeight: 1.02, color: '#fff'}}>
							Students from <span style={{fontStyle: 'italic', color: colors.redGlow}}>top campuses</span>
						</div>
					</Rise>
					<div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 34}}>
						{CAMPUSES.map((c, i) => (
							<Punch key={c} at={swap + 4 + i * 3}>
								<div style={{padding: '14px 24px', borderRadius: 999, border: '1.5px solid rgba(255,255,255,0.22)', background: 'rgba(255,255,255,0.05)', fontSize: 30, fontWeight: 700, color: '#fff'}}>{c}</div>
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
	const v = Math.round(interpolate(f, [B, B * 5], [0, 700], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}));
	const done = f >= B * 5;
	const bump = usePop(B * 5, 8, 300);
	return (
		<AbsoluteFill>
			<Img src={staticFile('photos/event-ibadat-talk-1.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.18, filter: 'grayscale(1) contrast(1.1)', transform: `scale(${1.08 + f * 0.0006})`}} />
			<AbsoluteFill style={{background: `linear-gradient(180deg, ${INK} 0%, rgba(8,8,11,0.55) 40%, ${INK} 100%)`}} />
			<Stage>
				<Eyebrow n="03" label="Students" />
				<div style={{marginTop: 40, display: 'flex', alignItems: 'baseline', transform: done ? `scale(${1 + (1 - bump) * 0.08})` : undefined, transformOrigin: 'left bottom'}}>
					<span style={{fontSize: 300, fontWeight: 900, letterSpacing: '-0.06em', lineHeight: 0.9, color: '#fff', fontVariantNumeric: 'tabular-nums'}}>{v}</span>
					<span style={{fontSize: 300, fontWeight: 900, lineHeight: 0.9, color: colors.redGlow, opacity: done ? 1 : 0}}>+</span>
				</div>
				<Rise at={B * 5} style={{marginTop: 18}}>
					<div style={{fontSize: 44, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em'}}>builders, founders &amp; young talent</div>
				</Rise>
				<Rise at={B * 6} style={{marginTop: 10}}>
					<div style={{fontSize: 30, color: SOFT}}>and growing every week</div>
				</Rise>
			</Stage>
		</AbsoluteFill>
	);
};

const Faces: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return (
		<Stage>
			<Rise at={0}>
				<div style={{fontFamily: fonts.serif, fontSize: 70, lineHeight: 1, color: '#fff'}}>
					Learning from people <span style={{fontStyle: 'italic', color: colors.redGlow}}>who’ve done it.</span>
				</div>
			</Rise>
			<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 220px)', gap: 16, marginTop: 40}}>
				{SPEAKERS.map((s, i) => {
					const at = 6 + i * 4;
					const p = spring({frame: f - at, fps, config: {damping: 12, stiffness: 220}});
					return (
						<div key={s} style={{aspectRatio: '1', borderRadius: 24, overflow: 'hidden', transform: `scale(${interpolate(p, [0, 1], [0.6, 1])})`, opacity: p, boxShadow: i === 0 ? `0 0 0 4px ${colors.red}` : '0 0 0 1px rgba(255,255,255,0.12)'}}>
							<Img src={staticFile(s)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: f > 6 + i * 4 + 10 && i !== 0 ? 'grayscale(0.25)' : undefined}} />
						</div>
					);
				})}
			</div>
			<Rise at={B * 5} style={{marginTop: 26}}>
				<div style={{fontSize: 22, fontWeight: 700, letterSpacing: '0.14em', color: SOFT, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>Microsoft · Harvard · Former Ambassador of Pakistan</div>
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
			<Rise at={0}>
				<div style={{fontSize: 26, fontWeight: 700, letterSpacing: '0.24em', color: colors.redGlow, textTransform: 'uppercase'}}>Campus presence across Pakistan</div>
			</Rise>
			<div style={{height: 200, marginTop: 30, display: 'flex', alignItems: 'center'}}>
				{f >= 10 ? (
					<div key={finished ? 'end' : idx} style={{fontSize: finished ? 120 : 150, fontWeight: 900, letterSpacing: '-0.045em', color: finished ? colors.redGlow : '#fff', lineHeight: 1}}>
						{finished ? '+ beyond.' : CITIES[idx]}
					</div>
				) : null}
			</div>
			<div style={{display: 'flex', flexWrap: 'wrap', gap: '8px 18px', marginTop: 30, maxWidth: 920}}>
				{CITIES.map((c, i) => (
					<span key={c} style={{fontSize: 26, fontWeight: 600, color: i <= idx && f >= 10 ? '#fff' : 'rgba(255,255,255,0.18)'}}>
						{c}
					</span>
				))}
			</div>
		</Stage>
	);
};

const Stats: React.FC = () => {
	const items = [
		{v: '700+', l: 'builders, founders & talent'},
		{v: '19+', l: 'cities across Pakistan'},
		{v: '100+', l: 'live in a single session'},
	];
	return (
		<Stage>
			{items.map((it, i) => (
				<Punch key={it.v} at={i * B * 2} style={{marginTop: i ? 34 : 0}}>
					<div style={{display: 'flex', alignItems: 'baseline', gap: 30, borderBottom: '1.5px solid rgba(255,255,255,0.12)', paddingBottom: 24}}>
						<span style={{fontSize: 150, fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 0.9, color: i === 0 ? colors.redGlow : '#fff', minWidth: 400}}>{it.v}</span>
						<span style={{fontSize: 34, color: SOFT, lineHeight: 1.2}}>{it.l}</span>
					</div>
				</Punch>
			))}
		</Stage>
	);
};

const Finale: React.FC = () => {
	const f = useCurrentFrame();
	const words = ['Industry.', 'Academia.', 'Students.'];
	return (
		<Stage>
			{words.map((w, i) => (
				<Punch key={w} at={i * B}>
					<div style={{fontSize: 140, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1.02, color: f >= B * 3 ? 'rgba(255,255,255,0.3)' : '#fff'}}>{w}</div>
				</Punch>
			))}
			<Punch at={B * 3} style={{marginTop: 18}}>
				<div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 170, lineHeight: 1, letterSpacing: '-0.03em', color: colors.redGlow, textShadow: '0 0 60px rgba(251,48,68,0.45)'}}>One ecosystem.</div>
			</Punch>
		</Stage>
	);
};

const End: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<Center>
			<LogoMark size={210} drawStart={0} />
			<Rise at={22} style={{marginTop: 40}}>
				<div style={{fontSize: 96, fontWeight: 800, letterSpacing: '-0.04em', color: '#fff', textAlign: 'center'}}>Cohort Zero</div>
			</Rise>
			<Rise at={34} style={{marginTop: 8}}>
				<div style={{fontSize: 34, color: SOFT, textAlign: 'center', lineHeight: 1.35}}>
					Pakistan’s fastest-growing ecosystem of
					<br />
					founders, builders and industry leaders
				</div>
			</Rise>
			<Rise at={52} style={{marginTop: 44}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 34px', borderRadius: 999, background: colors.red, color: '#fff', fontSize: 30, fontWeight: 700, boxShadow: '0 14px 40px rgba(200,16,46,0.45)', opacity: interpolate(f, [52, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
					Follow Cohort Zero
				</div>
			</Rise>
			<Rise at={64} style={{marginTop: 26}}>
				<div style={{fontSize: 22, fontWeight: 700, letterSpacing: '0.3em', color: SOFT, textTransform: 'uppercase'}}>Zero to one</div>
			</Rise>
		</Center>
	);
};

// ---------------------------------------------------------------- composition

const SCENES: {from: number; to: number; C: React.FC}[] = [
	{from: T.hook, to: T.pillars, C: Hook},
	{from: T.pillars, to: T.industry, C: Pillars},
	{from: T.industry, to: T.academia, C: Industry},
	{from: T.academia, to: T.students, C: Academia},
	{from: T.students, to: T.faces, C: Students},
	{from: T.faces, to: T.cities, C: Faces},
	{from: T.cities, to: T.stats, C: Cities},
	{from: T.stats, to: T.finale, C: Stats},
	{from: T.finale, to: T.end, C: Finale},
	{from: T.end, to: ECOSYSTEM_HYPE.durationInFrames, C: End},
];

const HITS = [0, B, B * 2, T.pillars, T.pillars + B, T.pillars + B * 2, T.students + B * 5, T.stats, T.stats + B * 2, T.stats + B * 4, T.finale, T.finale + B, T.finale + B * 2, T.finale + B * 3];
const WHOOSHES = [T.industry, T.academia, T.students, T.faces, T.cities, T.end];

export const EcosystemHype: React.FC = () => {
	const f = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	// quick white flash on each scene cut
	const sinceCut = Math.min(...SCENES.map((s) => (f >= s.from ? f - s.from : 999)));
	const flash = interpolate(sinceCut, [0, 4], [0.14, 0], {extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{fontFamily: fonts.sans, color: '#fff', overflow: 'hidden'}}>
			<Background />
			{SCENES.map(({from, to, C}) => (
				<Sequence key={from} from={from} durationInFrames={to - from} layout="none">
					<AbsoluteFill>
						<C />
					</AbsoluteFill>
				</Sequence>
			))}
			<Header />
			<Grain />
			<AbsoluteFill style={{background: '#fff', opacity: f === 0 ? 0 : flash, pointerEvents: 'none'}} />

			<Audio
				src={staticFile('music/inspired-kevin-macleod.mp3')}
				volume={(fr) => interpolate(fr, [0, 4, durationInFrames - 50, durationInFrames - 2], [0, 0.85, 0.85, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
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
