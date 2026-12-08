import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {contact, fonts} from '../../brand';
import {LogoMark} from '../../components/LogoMark';
import {Collaborations, LiveSession} from './HypeDesigns';
import {BeatFn, BrandBar, DIM, Eyebrow, Glass, Grain, H, INK, Lift, Punch, RED, Rise, SERIF, useBeat, usePop} from './hypeKit';
import {BEATS, END_FRAME, FINAL_HIT, MUSIC_START_SEC} from './takeLeadBeats';

// ---------------------------------------------------------------------------
// LinkedIn reel for companies (4:5, 1080x1350, 30 fps): why software houses,
// startups and global companies should partner with Cohort Zero. Confident,
// beat-cut, ends on the music's final chord. Track: "Take the Lead" by Kevin
// MacLeod (CC BY 4.0). Photos: Unsplash licence (public/bg/SOURCES.txt).
// ---------------------------------------------------------------------------

export const INDUSTRY_COLLAB = {width: 1080, height: 1350, fps: 30, durationInFrames: END_FRAME} as const;

/** Scene starts, in beats. Beat 8 is the drop. */
const BT = {hook: 0, drop: 8, room: 14, session: 22, offers: 30, partners: 50, who: 58, wall: 66, cta: 76, end: 90} as const;
const T = Object.fromEntries(Object.entries(BT).map(([k, v]) => [k, BEATS[v]])) as Record<keyof typeof BT, number>;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------------------------------------------------------------- photography

type Shot = {beat: number; src: string; pos?: string; dim?: number; blur?: number; drift?: [number, number]};

const SHOTS: Shot[] = [
	{beat: 0, src: 'bg/co-office.jpg', drift: [-1.5, 0]},
	{beat: 2, src: 'bg/co-sticky.jpg', pos: '60% 50%', drift: [1.2, 0]},
	{beat: 4, src: 'bg/industry-office.jpg', pos: '50% 50%', drift: [0, -1.2]},
	{beat: 6, src: 'bg/co-window.jpg', pos: '40% 50%', drift: [1, 0]},
	{beat: BT.drop, src: 'bg/faces-audience.jpg', drift: [0, -1.5]},
	{beat: BT.drop + 2, src: 'bg/hook-crowd.jpg', pos: '50% 40%', drift: [-1.5, 0]},
	{beat: BT.drop + 4, src: 'bg/all-event.jpg', pos: '88% 50%', drift: [0, -1.2]},
	{beat: BT.room, src: 'bg/hook-crowd.jpg', dim: 0.55, blur: 5, drift: [0, -1]},
	{beat: BT.session, src: ''},
	{beat: BT.offers, src: 'bg/students-team.jpg', pos: '50% 45%', drift: [-1.2, 0]},
	{beat: BT.offers + 5, src: 'bg/hook-stage.jpg', pos: '60% 50%', drift: [1.2, 0]},
	{beat: BT.offers + 10, src: 'bg/co-presentation.jpg', drift: [0, -1.2]},
	{beat: BT.offers + 15, src: 'bg/academia-lecture.jpg', drift: [-1.2, 0]},
	{beat: BT.partners, src: ''},
	{beat: BT.who, src: 'bg/co-meeting-brick.jpg', pos: '50% 50%', drift: [-1.2, 0]},
	{beat: BT.who + 2, src: 'bg/industry-engineers.jpg', pos: '62% 50%', drift: [1.2, 0]},
	{beat: BT.who + 4, src: 'bg/industry-datacenter.jpg', pos: '40% 50%', drift: [0, -1.2]},
	{beat: BT.who + 6, src: 'bg/co-highfive.jpg', pos: '50% 40%', drift: [0, -1]},
	{beat: BT.wall, src: ''},
	{beat: BT.cta, src: 'bg/co-window.jpg', pos: '40% 50%', dim: 0.35, drift: [-1, 0]},
	{beat: BT.end, src: 'bg/co-highfive.jpg', dim: 0.75, blur: 12, drift: [0, 0]},
];

const Photo: React.FC = () => {
	const f = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	let i = 0;
	for (let k = 0; k < SHOTS.length; k++) if (BEATS[SHOTS[k].beat] <= f) i = k;
	const s = SHOTS[i];
	if (!s.src) return <AbsoluteFill style={{background: INK}} />;
	const start = BEATS[s.beat];
	const end = i + 1 < SHOTS.length ? BEATS[SHOTS[i + 1].beat] : durationInFrames;
	const t = (f - start) / Math.max(1, end - start);
	const punch = interpolate(f - start, [0, 9], [0.07, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	const [dx, dy] = s.drift ?? [0, 0];
	return (
		<AbsoluteFill style={{background: INK, overflow: 'hidden'}}>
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
					transform: `scale(${1.06 + t * 0.07 + punch}) translate(${dx * t}%, ${dy * t}%)`,
					filter: `brightness(${0.78 - (s.dim ?? 0) * 0.55}) contrast(1.1) saturate(0.78)${s.blur ? ` blur(${s.blur}px)` : ''}`,
				}}
			/>
			<AbsoluteFill style={{background: 'linear-gradient(200deg, rgba(20,40,70,0.35) 0%, rgba(200,16,46,0.22) 100%)', mixBlendMode: 'soft-light'}} />
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,8,0.62) 0%, rgba(5,5,8,0.12) 22%, rgba(5,5,8,0.10) 42%, rgba(5,5,8,0.72) 72%, rgba(5,5,8,0.94) 100%)'}} />
			<AbsoluteFill style={{background: 'radial-gradient(1200px 1000px at 50% 45%, transparent 50%, rgba(0,0,0,0.55) 100%)'}} />
		</AbsoluteFill>
	);
};

const Stage: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
	<AbsoluteFill style={{justifyContent: 'flex-end', padding: '170px 80px 150px', ...style}}>{children}</AbsoluteFill>
);

// ---------------------------------------------------------------- scenes

const Hook: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const lines = ['Hiring', 'Launching', 'Building'];
	const k = [b(2), b(4)].filter((x) => f >= x).length;
	return (
		<Stage>
			<Eyebrow label="For companies" />
			{f < b(6) ? (
				<Punch key={k} at={b(k * 2)} style={{marginTop: 24}}>
					<div style={{...H, fontSize: 126}}>{lines[k]}</div>
					<div style={{...H, fontSize: 126, color: 'rgba(255,255,255,0.55)'}}>in Pakistan?</div>
				</Punch>
			) : (
				<Punch at={b(6)} style={{marginTop: 24}}>
					<div style={{...H, fontSize: 96, lineHeight: 1.02}}>
						You should be
						<br />
						<span style={{...SERIF, color: RED, fontSize: 124}}>talking to us.</span>
					</div>
				</Punch>
			)}
		</Stage>
	);
};

const Drop: React.FC = () => {
	const b = useBeat();
	return (
		<Stage>
			<Punch at={0}>
				<div style={{...H, fontSize: 150}}>
					700<span style={{color: RED}}>+</span> builders.
				</div>
			</Punch>
			<Punch at={b(2)}>
				<div style={{...H, fontSize: 150}}>
					19<span style={{color: RED}}>+</span> cities.
				</div>
			</Punch>
			<Punch at={b(4)} style={{marginTop: 6}}>
				<div style={{...SERIF, fontSize: 190, lineHeight: 1, color: RED}}>One room.</div>
			</Punch>
		</Stage>
	);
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

const Room: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const {fps} = useVideoConfig();
	return (
		<Stage style={{justifyContent: 'center'}}>
			<Eyebrow label="Who’s already in the room" />
			<Rise at={3} style={{marginTop: 20}}>
				<div style={{...H, fontSize: 80, lineHeight: 1.02}}>
					Leaders who’ve <span style={{...SERIF, color: RED}}>done it.</span>
				</div>
			</Rise>
			<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 36, width: 680}}>
				{SPEAKERS.map((s, i) => {
					const p = spring({frame: f - (6 + i * 3), fps, config: {damping: 16, stiffness: 200}});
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

const OFFERS: {title: string; line: string}[] = [
	{title: 'Talent.', line: 'Hire from 700+ builders, engineers and founders.'},
	{title: 'Visibility.', line: 'Put your brand in front of Pakistan’s next generation.'},
	{title: 'Programmes.', line: 'Co-host hackathons, workshops and live sessions.'},
	{title: 'Campus reach.', line: 'Reach students in 19+ cities and top campuses.'},
];

const Offers: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const i = Math.min(3, [5, 10, 15].filter((k) => f >= b(k)).length);
	const o = OFFERS[i];
	const at = b(i * 5);
	return (
		<Stage>
			<Eyebrow label="What we build with you" />
			<div style={{display: 'flex', gap: 10, marginTop: 30}}>
				{OFFERS.map((_, k) => (
					<div key={k} style={{height: 4, flex: 1, borderRadius: 2, background: k < i ? RED : 'rgba(255,255,255,0.18)', overflow: 'hidden'}}>
						{k === i ? <div style={{height: '100%', width: `${interpolate(f, [at, b(i * 5 + 5) - 2], [0, 100], clamp)}%`, background: RED}} /> : null}
					</div>
				))}
			</div>
			<Punch key={`n${i}`} at={at} style={{marginTop: 34}}>
				<div style={{fontSize: 30, fontWeight: 800, color: RED, letterSpacing: '0.12em'}}>0{i + 1}</div>
			</Punch>
			<Punch key={`t${i}`} at={at} style={{marginTop: 6}}>
				<div style={{...H, fontSize: i === 3 ? 132 : 150, whiteSpace: 'nowrap'}}>{o.title}</div>
			</Punch>
			<Rise key={`l${i}`} at={at + 4} style={{marginTop: 18}}>
				<div style={{fontSize: 38, color: '#fff', lineHeight: 1.25, maxWidth: 880}}>{o.line}</div>
			</Rise>
		</Stage>
	);
};

const Who: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const words = ['Software houses.', 'Startups.', 'Global companies.'];
	const tail = f >= b(6);
	return (
		<Stage>
			{words.map((w, i) => (
				<Punch key={w} at={b(i * 2)}>
					<div style={{...H, fontSize: 112, lineHeight: 1.04, whiteSpace: 'nowrap', color: tail ? 'rgba(255,255,255,0.42)' : '#fff'}}>{w}</div>
				</Punch>
			))}
			<Punch at={b(6)} style={{marginTop: 14}}>
				<div style={{...SERIF, fontSize: 150, lineHeight: 1, color: '#fff'}}>
					Let’s <span style={{color: RED}}>talk.</span>
				</div>
			</Punch>
		</Stage>
	);
};

const LogoWall: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const yours = 4;
	const glow = f >= b(6) ? 0.6 + 0.4 * Math.sin((f - b(6)) / 4) : 0;
	return (
		<AbsoluteFill style={{background: `radial-gradient(900px 800px at 50% 60%, rgba(255,51,72,0.14), transparent 70%), ${INK}`}}>
			<Stage style={{justifyContent: 'center'}}>
				<Eyebrow label="Partners" />
				<Rise at={3} style={{marginTop: 20}}>
					<div style={{...H, fontSize: 84, lineHeight: 1.02}}>
						The next logo here
						<br />
						<span style={{...SERIF, color: RED}}>could be yours.</span>
					</div>
				</Rise>
				<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginTop: 44}}>
					{Array.from({length: 6}).map((_, i) => {
						const s = interpolate(f, [b(1) + i * 3, b(1) + i * 3 + 10], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
						const isYou = i === yours && f >= b(6);
						return (
							<div
								key={i}
								style={{
									height: 190,
									borderRadius: 20,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									opacity: s,
									transform: `translateY(${(1 - s) * 30}px) scale(${isYou ? 1.04 : 1})`,
									...(i === 0
										? {...Glass, background: 'linear-gradient(135deg, rgba(40,80,255,0.18), rgba(12,12,18,0.7))'}
										: {border: `2px dashed ${isYou ? RED : 'rgba(255,255,255,0.22)'}`, background: isYou ? 'rgba(255,51,72,0.10)' : 'rgba(255,255,255,0.02)', boxShadow: isYou ? `0 0 ${40 * glow}px rgba(255,51,72,0.55)` : undefined}),
								}}
							>
								{i === 0 ? (
									<Img src={staticFile('photos/partner-nexaura-logo-white.png')} style={{width: 220}} />
								) : (
									<span style={{fontSize: isYou ? 26 : 22, fontWeight: 700, letterSpacing: isYou ? '0.02em' : '0.14em', textTransform: isYou ? 'none' : 'uppercase', color: isYou ? '#fff' : 'rgba(255,255,255,0.3)'}}>
										{isYou ? 'Your company' : 'Your logo'}
									</span>
								)}
							</div>
						);
					})}
				</div>
			</Stage>
		</AbsoluteFill>
	);
};

const Cta: React.FC = () => {
	const b = useBeat();
	return (
		<Stage>
			<Eyebrow label="Partner with us" />
			<Punch at={b(1)} style={{marginTop: 24}}>
				<div style={{...H, fontSize: 120}}>Partner with</div>
			</Punch>
			<Punch at={b(2)}>
				<div style={{...H, fontSize: 132}}>
					Cohort Zero<span style={{color: RED}}>.</span>
				</div>
			</Punch>
			<Rise at={b(4)} style={{marginTop: 28}}>
				<div style={{display: 'flex', gap: 12}}>
					{['Talent', 'Visibility', 'Programmes', 'Campus reach'].map((t) => (
						<div key={t} style={{...Glass, padding: '10px 20px', borderRadius: 999, fontSize: 24, fontWeight: 700}}>
							{t}
						</div>
					))}
				</div>
			</Rise>
			<Lift at={b(6)} style={{marginTop: 34}}>
				<div style={{...Glass, borderRadius: 22, padding: '26px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
					<div>
						<div style={{fontSize: 20, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: RED}}>Get in touch</div>
						<div style={{fontSize: 34, fontWeight: 800, marginTop: 8, letterSpacing: '-0.01em'}}>DM us on LinkedIn</div>
					</div>
					<div style={{fontSize: 26, color: DIM, textAlign: 'right'}}>{contact.email}</div>
				</div>
			</Lift>
		</Stage>
	);
};

const End: React.FC = () => {
	const f = useCurrentFrame();
	const hit = FINAL_HIT - T.end;
	const s = usePop(hit, 10, 240);
	return (
		<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '170px 80px'}}>
			<LogoMark size={180} drawStart={0} />
			<Rise at={20} style={{marginTop: 40}}>
				<div style={{...H, fontSize: 100, textAlign: 'center'}}>Cohort Zero</div>
			</Rise>
			<Rise at={32} style={{marginTop: 8}}>
				<div style={{fontSize: 33, color: DIM, textAlign: 'center', lineHeight: 1.35}}>
					Pakistan’s <span style={{color: '#fff', fontWeight: 700}}>fastest-growing ecosystem</span> of
					<br />
					founders, builders and industry leaders
				</div>
			</Rise>
			<div style={{height: 150, marginTop: 30, display: 'flex', alignItems: 'center'}}>
				{f >= hit ? (
					<div style={{...SERIF, fontSize: 130, color: RED, transform: `scale(${interpolate(s, [0, 1], [1.3, 1])})`, opacity: interpolate(s, [0, 0.3], [0, 1], clamp)}}>Let’s build.</div>
				) : null}
			</div>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- composition

const SCENES: {from: number; to: number; S: React.FC}[] = [
	{from: T.hook, to: T.drop, S: Hook},
	{from: T.drop, to: T.room, S: Drop},
	{from: T.room, to: T.session, S: Room},
	{from: T.session, to: T.offers, S: LiveSession},
	{from: T.offers, to: T.partners, S: Offers},
	{from: T.partners, to: T.who, S: Collaborations},
	{from: T.who, to: T.wall, S: Who},
	{from: T.wall, to: T.cta, S: LogoWall},
	{from: T.cta, to: T.end, S: Cta},
	{from: T.end, to: END_FRAME, S: End},
];

const CUTS = [T.drop, T.room, T.session, T.offers, BEATS[BT.offers + 5], BEATS[BT.offers + 10], BEATS[BT.offers + 15], T.partners, T.who, T.wall, T.cta, T.end];
const HITS = [BT.drop, BT.drop + 2, BT.drop + 4, BT.who, BT.who + 2, BT.who + 4, BT.who + 6, BT.cta + 2].map((k) => BEATS[k]).concat([FINAL_HIT]);

const Flash: React.FC = () => {
	const f = useCurrentFrame();
	const d = Math.min(...[...CUTS, FINAL_HIT].map((c) => (f >= c ? f - c : 99)));
	const o = interpolate(d, [0, 4], [0.28, 0], {extrapolateRight: 'clamp'});
	return o > 0 ? <AbsoluteFill style={{background: '#fff', opacity: o, pointerEvents: 'none'}} /> : null;
};

const Chrome: React.FC = () => {
	const f = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const hide = f >= T.end;
	return (
		<>
			<BrandBar style={{opacity: hide ? 0 : 1}} right={<>For companies <span style={{color: RED}}>·</span> Partnerships</>} />
			<div style={{position: 'absolute', left: 80, right: 80, bottom: 70, height: 2, background: 'rgba(255,255,255,0.16)', opacity: hide ? 0 : 1}}>
				<div style={{width: `${(f / durationInFrames) * 100}%`, height: '100%', background: RED}} />
			</div>
		</>
	);
};

export const IndustryCollab: React.FC = () => {
	const {durationInFrames} = useVideoConfig();
	return (
		<AbsoluteFill style={{fontFamily: fonts.sans, color: '#fff', overflow: 'hidden', background: INK}}>
			<Photo />
			{SCENES.map(({from, to, S}) => (
				<Sequence key={from} from={from} durationInFrames={to - from} layout="none">
					<BeatFn.Provider value={(k) => BEATS[BEATS.indexOf(from) + k] - from}>
						<AbsoluteFill>
							<S />
						</AbsoluteFill>
					</BeatFn.Provider>
				</Sequence>
			))}
			<Chrome />
			<Grain />
			<Flash />

			<Audio
				src={staticFile('music/take-the-lead-kevin-macleod.mp3')}
				trimBefore={Math.round(MUSIC_START_SEC * 30)}
				volume={(fr) => interpolate(fr, [0, 3, durationInFrames - 6, durationInFrames - 1], [0, 0.95, 0.95, 0], clamp)}
			/>
			{HITS.map((h) => (
				<Sequence key={`h${h}`} from={h} durationInFrames={20} layout="none">
					<Audio src={staticFile('sfx/hit.wav')} volume={0.2} />
				</Sequence>
			))}
			{CUTS.map((w) => (
				<Sequence key={`w${w}`} from={Math.max(0, w - 6)} durationInFrames={24} layout="none">
					<Audio src={staticFile('sfx/whoosh.wav')} volume={0.18} />
				</Sequence>
			))}
		</AbsoluteFill>
	);
};
