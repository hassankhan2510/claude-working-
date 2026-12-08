import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {fonts} from '../../brand';
import {BrandBar, DIM, Eyebrow, Glass, Grain, H, INK, Lift, Punch, RED, Rise, SERIF, useBeat, usePop} from './hypeKit';

// Designed scenes for the LinkedIn hype reel. Each one is a complete 4:5
// layout with its own backdrop, so it also renders as a standalone post
// (HypeDesignPost) for review or for posting on its own.

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------------------------------------------------------------- leadership

export const TayyabaFeature: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const zoom = interpolate(f, [0, 220], [1.1, 1.0], {...clamp, easing: Easing.out(Easing.quad)});
	const reveal = interpolate(f, [0, 14], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	return (
		<AbsoluteFill style={{background: INK}}>
			<div style={{position: 'absolute', right: 0, top: 0, width: 880, height: 1350, overflow: 'hidden', clipPath: `inset(0 0 0 ${(1 - reveal) * 100}%)`}}>
				<Img
					src={staticFile('photos/team-tayyaba-khalid.jpg')}
					style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%', transform: `scale(${zoom})`, transformOrigin: '50% 25%', filter: 'brightness(0.92) contrast(1.06) saturate(0.9)'}}
				/>
				<AbsoluteFill style={{background: `linear-gradient(90deg, ${INK} 0%, rgba(6,6,9,0.55) 22%, rgba(6,6,9,0) 50%)`}} />
				<AbsoluteFill style={{background: `linear-gradient(180deg, rgba(6,6,9,0.45) 0%, rgba(6,6,9,0) 18%, rgba(6,6,9,0) 46%, rgba(6,6,9,0.85) 70%, ${INK} 88%)`}} />
			</div>
			<AbsoluteFill style={{background: 'radial-gradient(700px 600px at 10% 90%, rgba(255,51,72,0.16), transparent 70%)'}} />
			<AbsoluteFill style={{justifyContent: 'flex-end', padding: '170px 80px 150px'}}>
				<Eyebrow label="Leadership" />
				<Punch at={b(1)} style={{marginTop: 26}}>
					<div style={{...H, fontSize: 150, lineHeight: 0.92}}>Tayyaba</div>
				</Punch>
				<Punch at={b(1) + 5}>
					<div style={{...SERIF, fontSize: 168, lineHeight: 0.95, color: RED}}>Khalid.</div>
				</Punch>
				<Rise at={b(2)} style={{marginTop: 24}}>
					<div style={{fontSize: 36, fontWeight: 700, color: '#fff', letterSpacing: '-0.01em'}}>Director, Strategy &amp; Partnerships</div>
				</Rise>
				<Rise at={b(3)} style={{marginTop: 14}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 28, color: DIM}}>
						<span style={{width: 28, height: 2, background: RED}} />
						17+ years of telecom leadership
					</div>
				</Rise>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- team

const TEAM: {name: string; role: string; src: string; pos?: string}[] = [
	{name: 'Hassan Khan', role: 'Founder & Chairman', src: 'speakers/hassan-khan.jpg', pos: '50% 12%'},
	{name: 'Laraib Fatima', role: 'Director, Cohort Hero', src: 'photos/team-laraib-fatima.jpg', pos: '50% 10%'},
	{name: 'Maha Talat', role: 'Director, Engagement', src: 'photos/team-maha-talat.jpg', pos: '50% 15%'},
	{name: 'Haris Aziz', role: 'Advisor', src: 'photos/team-haris-aziz.jpg', pos: '50% 20%'},
];

export const TeamGrid: React.FC = () => {
	const b = useBeat();
	return (
		<AbsoluteFill style={{background: `radial-gradient(1000px 800px at 80% 0%, rgba(255,51,72,0.14), transparent 65%), ${INK}`}}>
			<AbsoluteFill style={{justifyContent: 'center', padding: '170px 80px 150px'}}>
				<Eyebrow label="The team" />
				<Rise at={3} style={{marginTop: 20}}>
					<div style={{...H, fontSize: 84}}>
						The people <span style={{...SERIF, color: RED}}>building it.</span>
					</div>
				</Rise>
				<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 40}}>
					{TEAM.map((m, i) => (
						<Lift key={m.name} at={b(1) + i * 5} dist={50}>
							<div style={{position: 'relative', height: 410, borderRadius: 22, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.14)', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
								<Img src={staticFile(m.src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: m.pos, filter: 'saturate(0.88) contrast(1.05)'}} />
								<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,6,9,0) 45%, rgba(6,6,9,0.92) 100%)'}} />
								<div style={{position: 'absolute', left: 26, right: 20, bottom: 22}}>
									<div style={{fontSize: 34, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em'}}>{m.name}</div>
									<div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 6, fontSize: 21, color: DIM}}>
										<span style={{width: 16, height: 2, background: RED}} />
										{m.role}
									</div>
								</div>
							</div>
						</Lift>
					))}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- live session

export const LiveSession: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const tilt = usePop(4, 18, 120);
	const blink = Math.floor(f / 12) % 2 === 0;
	return (
		<AbsoluteFill style={{background: INK}}>
			<Img
				src={staticFile('photos/session-saad-siddique-crop.jpg')}
				style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(40px) brightness(0.4) saturate(1.2)', transform: 'scale(1.3)'}}
			/>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,6,9,0.7) 0%, rgba(6,6,9,0.2) 40%, rgba(6,6,9,0.8) 100%)'}} />
			<AbsoluteFill style={{justifyContent: 'center', padding: '170px 80px 150px'}}>
				<Eyebrow label="Live sessions" />
				<Rise at={3} style={{marginTop: 22}}>
					<div style={{...SERIF, fontSize: 88, lineHeight: 1, color: '#fff'}}>
						“Knowledge work is
						<br />
						splitting in two.”
					</div>
				</Rise>
				<div style={{marginTop: 40, perspective: 1800}}>
					<div
						style={{
							transform: `rotateX(${(1 - tilt) * 18}deg) translateY(${(1 - tilt) * 60}px)`,
							opacity: interpolate(tilt, [0, 0.5], [0, 1], clamp),
							borderRadius: 22,
							overflow: 'hidden',
							border: '1px solid rgba(255,255,255,0.18)',
							boxShadow: '0 40px 100px rgba(0,0,0,0.65)',
							background: '#0E0F14',
						}}
					>
						<div style={{height: 50, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 9, borderBottom: '1px solid rgba(255,255,255,0.08)'}}>
							{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
								<span key={c} style={{width: 13, height: 13, borderRadius: '50%', background: c, opacity: 0.85}} />
							))}
							<span style={{marginLeft: 16, fontSize: 19, color: DIM, fontWeight: 600}}>Cohort Zero · Live session</span>
							<span style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, background: RED, color: '#fff', fontSize: 16, fontWeight: 800, letterSpacing: '0.14em', padding: '5px 12px', borderRadius: 6}}>
								<span style={{width: 8, height: 8, borderRadius: '50%', background: '#fff', opacity: blink ? 1 : 0.35}} />
								LIVE
							</span>
						</div>
						<Img src={staticFile('photos/session-saad-siddique-crop.jpg')} style={{width: '100%', display: 'block'}} />
					</div>
				</div>
				<div style={{marginTop: 36, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
					<Lift at={b(2)} style={{display: 'flex', alignItems: 'center', gap: 20}}>
						<Img src={staticFile('speakers/saad-siddique.png')} style={{width: 86, height: 86, borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.85)'}} />
						<div>
							<div style={{fontSize: 30, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em'}}>Saad Siddique</div>
							<div style={{fontSize: 22, color: DIM, marginTop: 4}}>Enterprise AI Transformation · Microsoft</div>
						</div>
					</Lift>
					<Lift at={b(3)} style={{textAlign: 'right'}}>
						<div style={{...H, fontSize: 76, lineHeight: 0.9}}>
							87<span style={{color: RED}}>+</span>
						</div>
						<div style={{fontSize: 21, color: DIM, marginTop: 6}}>joined live</div>
					</Lift>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- on campus

export const OnCampus: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const drift = (k: number) => interpolate(f - k * 6, [0, 200], [1.08, 1], clamp);
	const card: React.CSSProperties = {borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.14)', boxShadow: '0 30px 70px rgba(0,0,0,0.55)', position: 'relative'};
	const img = (pos: string, k: number): React.CSSProperties => ({width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${drift(k)})`, filter: 'contrast(1.05) saturate(0.9)'});
	return (
		<AbsoluteFill style={{background: `radial-gradient(900px 700px at 20% 100%, rgba(255,51,72,0.14), transparent 70%), ${INK}`}}>
			<AbsoluteFill style={{justifyContent: 'center', padding: '170px 80px 150px'}}>
				<Eyebrow label="On campus" />
				<Rise at={3} style={{marginTop: 20}}>
					<div style={{...H, fontSize: 84, whiteSpace: 'nowrap'}}>
						On stage, <span style={{...SERIF, color: RED}}>in person.</span>
					</div>
				</Rise>
				<div style={{display: 'flex', gap: 20, marginTop: 40, height: 600}}>
					<Lift at={b(1)} style={{...card, width: 440}}>
						<Img src={staticFile('photos/event-ibadat-talk-1.jpg')} style={img('50% 50%', 0)} />
					</Lift>
					<div style={{display: 'flex', flexDirection: 'column', gap: 20, flex: 1}}>
						<Lift at={b(2)} style={{...card, flex: 1}}>
							<Img src={staticFile('photos/event-ibadat-award.jpg')} style={img('50% 45%', 1)} />
						</Lift>
						<Lift at={b(3)} style={{...card, flex: 1}}>
							<Img src={staticFile('photos/event-ibadat-talk-2.jpg')} style={img('50% 42%', 2)} />
						</Lift>
					</div>
				</div>
				<Rise at={b(3) + 4} style={{marginTop: 30}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 28, color: DIM}}>
						<span style={{width: 28, height: 2, background: RED}} />
						Sessions and talks at universities across Pakistan
					</div>
				</Rise>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------- partners

const POSTERS: {src: string; ar: number}[] = [
	{src: 'photos/partner-origin.jpg', ar: 800 / 1000},
	{src: 'photos/partner-aubic-cohort5.jpg', ar: 1},
	{src: 'photos/partner-precisionx-hackathon.jpg', ar: 800 / 1066},
	{src: 'photos/partner-go-global.jpg', ar: 800 / 947},
];

export const Collaborations: React.FC = () => {
	const f = useCurrentFrame();
	const b = useBeat();
	const h = 318;
	return (
		<AbsoluteFill style={{background: `radial-gradient(1000px 800px at 50% 100%, rgba(255,51,72,0.16), transparent 65%), ${INK}`}}>
			<AbsoluteFill style={{justifyContent: 'center', padding: '170px 80px 150px'}}>
				<Eyebrow label="Partners & collaborations" />
				<Lift at={2} style={{marginTop: 28}}>
					<div style={{...Glass, borderRadius: 26, padding: '36px 44px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'linear-gradient(135deg, rgba(40,80,255,0.16), rgba(12,12,18,0.6))'}}>
						<div>
							<div style={{fontSize: 20, fontWeight: 700, letterSpacing: '0.24em', color: RED, textTransform: 'uppercase'}}>Strategic AI partner</div>
							<Img src={staticFile('photos/partner-nexaura-logo-white.png')} style={{width: 380, marginTop: 22, display: 'block'}} />
						</div>
						<div style={{fontSize: 24, color: DIM, lineHeight: 1.35, textAlign: 'right', maxWidth: 330}}>Enterprise AI across the UK, Europe, the Gulf and Pakistan</div>
					</div>
				</Lift>
				<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, marginTop: 36}}>
					{[POSTERS.slice(0, 2), POSTERS.slice(2)].map((row, r) => (
						<div key={r} style={{display: 'flex', gap: 18}}>
							{row.map((p, j) => {
								const i = r * 2 + j;
								const s = popAt(f, b(1) + i * 4);
								return (
									<div
										key={p.src}
										style={{
											width: h * p.ar,
											height: h,
											transform: `translateY(${(1 - s) * 70}px) scale(${0.94 + s * 0.06})`,
											opacity: interpolate(s, [0, 0.4], [0, 1], clamp),
											borderRadius: 16,
											overflow: 'hidden',
											boxShadow: '0 26px 60px rgba(0,0,0,0.55)',
											border: '1px solid rgba(255,255,255,0.16)',
										}}
									>
										<Img src={staticFile(p.src)} style={{width: '100%', height: '100%', objectFit: 'contain', display: 'block'}} />
									</div>
								);
							})}
						</div>
					))}
				</div>
				<Rise at={b(3)} style={{marginTop: 26}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 28, color: DIM, justifyContent: 'center'}}>
						Hackathons <span style={{color: RED}}>·</span> Workshops <span style={{color: RED}}>·</span> Programmes
					</div>
				</Rise>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** Spring-like settle without hooks, for use inside map. */
const popAt = (f: number, at: number) => {
	const t = Math.max(0, f - at) / 30;
	if (f < at) return 0;
	// critically damped-ish settle
	return 1 - Math.exp(-t * 9) * (1 + t * 9) * 1;
};

// ---------------------------------------------------------------- posts

export const HYPE_DESIGNS = {
	tayyaba: TayyabaFeature,
	team: TeamGrid,
	session: LiveSession,
	campus: OnCampus,
	partners: Collaborations,
} as const;

export type HypeDesignKey = keyof typeof HYPE_DESIGNS;

/** A design rendered on its own as a 4:5 post: brand bar, grain, no reel chrome. */
export const HypeDesignPost: React.FC<{design: HypeDesignKey}> = ({design}) => {
	const D = HYPE_DESIGNS[design];
	return (
		<AbsoluteFill style={{fontFamily: fonts.sans, color: '#fff', background: INK}}>
			<D />
			<BrandBar />
			<Grain opacity={0.06} />
		</AbsoluteFill>
	);
};
