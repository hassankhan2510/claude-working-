import React, {useMemo} from 'react';
import {
	AbsoluteFill,
	Audio,
	type CalculateMetadataFunction,
	Easing,
	Img,
	interpolate,
	Sequence,
	spring,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {type Caption, createTikTokStyleCaptions} from '@remotion/captions';
import {colors, fonts} from '../../brand';
import {LogoMark} from '../../components/LogoMark';
import {Wordmark} from '../../components/Wordmark';

// ---------------------------------------------------------------------------
// LinkedIn promo: 4:5, light editorial "paper" look, calm motion, cuts on the
// music's beat, music ducked under the voice.
// ---------------------------------------------------------------------------

export const LINKEDIN = {width: 1080, height: 1350, fps: 30} as const;

const PAPER = '#F4F2EE';
const INK = '#0E0E12';
const MUTED = '#6B6B73';
const PAD = 80;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const STAGE: React.CSSProperties = {padding: `170px ${PAD}px 250px`, justifyContent: 'center'};
const src = (s: string) => (s.startsWith('http') ? s : staticFile(s));

export type LinkedInBeat = {type: string; start: number} & Record<string, any>;

export type LinkedInPromoProps = {
	audio: string;
	captions: Caption[];
	audioDurationSec?: number;
	music?: {src: string; speechVolume?: number; gapVolume?: number; endVolume?: number; startAt?: number};
	speaker: {name: string; photo: string};
	header: string;
	infoBar: string;
	highlight: string;
	beats: LinkedInBeat[];
	hideCaptionsIn?: string[];
	endCard: {title: string; sub: string; cta: string};
	endSeconds?: number;
};

export const calculateLinkedInMetadata: CalculateMetadataFunction<LinkedInPromoProps> = async ({props}) => {
	const voice = props.audioDurationSec ?? 30;
	return {durationInFrames: Math.ceil((voice + (props.endSeconds ?? 2.6)) * LINKEDIN.fps)};
};

const ease = (now: number, at: number, dur = 0.5) =>
	interpolate(now, [at, at + dur], [0, 1], {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)});
const springAt = (now: number, at: number, fps: number, damping = 18, stiffness = 140) =>
	spring({frame: Math.round((now - at) * fps), fps, config: {damping, stiffness}});

/** Text that slides up from behind an invisible line (editorial reveal). */
const Rise: React.FC<{now: number; at: number; children: React.ReactNode; dur?: number; style?: React.CSSProperties}> = ({
	now,
	at,
	children,
	dur = 0.55,
	style,
}) => {
	const t = ease(now, at, dur);
	return (
		<div style={{overflow: 'hidden', paddingBottom: 6, ...style}}>
			<div style={{transform: `translateY(${(1 - t) * 130}%)`, opacity: t > 0.001 ? 1 : 0}}>{children}</div>
		</div>
	);
};

const Eyebrow: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = colors.red, size = 24}) => (
	<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: size, letterSpacing: '0.22em', textTransform: 'uppercase', color}}>
		{children}
	</div>
);

// ---------------------------------------------------------------------------
// Scenes
// ---------------------------------------------------------------------------

type P = {now: number; start: number; end: number; fps: number; beat: LinkedInBeat; props: LinkedInPromoProps};

const wordsIn = (captions: Caption[], from: number, to: number) =>
	captions.filter((c) => c.startMs / 1000 >= from - 0.05 && c.startMs / 1000 < to - 0.05);

/** A spoken question built word by word in big serif. */
const Question: React.FC<P> = ({now, start, end, props, beat}) => {
	const words = wordsIn(props.captions, start, end);
	const hl = props.highlight.toLowerCase();
	return (
		<AbsoluteFill style={STAGE}>
			<Rise now={now} at={start}>
				<Eyebrow>{beat.eyebrow}</Eyebrow>
			</Rise>
			<div style={{marginTop: 30, display: 'flex', flexWrap: 'wrap', columnGap: 22}}>
				{words.map((w, i) => {
					const t = w.startMs / 1000;
					const clean = w.text.trim();
					const isHl = clean.toLowerCase().replace(/[^a-z]/g, '') === hl;
					return (
						<span
							key={i}
							style={{
								fontFamily: fonts.serif,
								fontSize: 112,
								lineHeight: 1.02,
								color: isHl ? colors.red : INK,
								opacity: ease(now, t - 0.04, 0.25),
								transform: `translateY(${(1 - ease(now, t - 0.04, 0.35)) * 24}px)`,
								display: 'inline-block',
							}}
						>
							{clean}
						</span>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/** "Not the theory." struck through → "The real answer." */
const Contrast: React.FC<P> = ({now, start, beat}) => {
	const strike = ease(now, beat.strikeAt, 0.45);
	return (
		<AbsoluteFill style={STAGE}>
			<Rise now={now} at={start}>
				<div style={{position: 'relative', display: 'inline-block'}}>
					<div style={{fontFamily: fonts.serif, fontSize: 118, color: '#9C9AA0', lineHeight: 1}}>{beat.strike}</div>
					<div
						style={{
							position: 'absolute',
							left: -6,
							top: '54%',
							height: 9,
							width: `${strike * 103}%`,
							background: colors.red,
							borderRadius: 5,
						}}
					/>
				</div>
			</Rise>
			<Rise now={now} at={beat.realAt} style={{marginTop: 24}}>
				<div style={{fontFamily: fonts.serif, fontSize: 124, color: INK, lineHeight: 1}}>
					{beat.real.replace(/\.$/, '')}
					<span style={{color: colors.red}}>.</span>
				</div>
			</Rise>
			<Rise now={now} at={beat.subAt} style={{marginTop: 34}}>
				<div style={{fontFamily: fonts.sans, fontWeight: 600, fontSize: 46, color: MUTED}}>{beat.sub}</div>
			</Rise>
		</AbsoluteFill>
	);
};

/** Speaker reveal: photo with red ring, name, credential chips on the word. */
const Speaker: React.FC<P> = ({now, start, fps, beat, props}) => {
	const p = springAt(now, start + 0.05, fps, 20, 120);
	const ring = ease(now, start + 0.1, 1.2);
	const size = 420;
	const r = size / 2 + 22;
	const c = 2 * Math.PI * r;
	return (
		<AbsoluteFill style={STAGE}>
			<Rise now={now} at={start}>
				<div style={{display: 'flex', gap: 14, flexWrap: 'wrap'}}>
					{(beat.tags as string[]).map((t, i) => (
						<div
							key={t}
							style={{
								fontFamily: fonts.sans,
								fontWeight: 800,
								fontSize: 24,
								letterSpacing: '0.16em',
								textTransform: 'uppercase',
								color: i === 0 ? '#fff' : INK,
								background: i === 0 ? colors.red : 'transparent',
								border: i === 0 ? 'none' : `2px solid ${INK}`,
								borderRadius: 999,
								padding: '10px 20px',
							}}
						>
							{t}
						</div>
					))}
				</div>
			</Rise>
			<div style={{marginTop: 44, display: 'flex', alignItems: 'center', gap: 50}}>
				<div style={{position: 'relative', width: size, height: size, transform: `scale(${0.85 + 0.15 * p})`, opacity: p}}>
					<Img src={src(props.speaker.photo)} style={{width: size, height: size, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 30px 80px rgba(0,0,0,0.18)'}} />
					<svg width={size + 60} height={size + 60} style={{position: 'absolute', left: -30, top: -30, overflow: 'visible'}}>
						<circle
							cx={size / 2 + 30}
							cy={size / 2 + 30}
							r={r}
							fill="none"
							stroke={colors.red}
							strokeWidth={12}
							strokeLinecap="round"
							strokeDasharray={`${c * 0.8 * ring} ${c}`}
							transform={`rotate(-200 ${size / 2 + 30} ${size / 2 + 30})`}
						/>
					</svg>
				</div>
				<div style={{flex: 1}}>
					<Rise now={now} at={beat.nameAt}>
						<Eyebrow size={22}>Speaker</Eyebrow>
					</Rise>
					<Rise now={now} at={beat.nameAt + 0.05}>
						<div style={{fontFamily: fonts.serif, fontSize: 92, lineHeight: 0.98, color: INK, marginTop: 8}}>
							{props.speaker.name.split(' ').map((n) => (
								<div key={n}>{n}</div>
							))}
						</div>
					</Rise>
				</div>
			</div>
			<div style={{marginTop: 46, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start'}}>
				{(beat.chips as {text: string; at: number; red?: boolean}[]).map((ch) => {
					const t = springAt(now, ch.at, fps, 16, 170);
					return (
						<div
							key={ch.text}
							style={{
								opacity: now >= ch.at ? 1 : 0,
								transform: `translateX(${(1 - t) * 80}px)`,
								fontFamily: fonts.sans,
								fontWeight: 800,
								fontSize: 42,
								color: ch.red ? '#fff' : INK,
								background: ch.red ? colors.red : '#fff',
								border: ch.red ? 'none' : '2px solid rgba(14,14,18,0.12)',
								borderRadius: 18,
								padding: '14px 26px 18px',
								boxShadow: '0 12px 30px rgba(0,0,0,0.06)',
							}}
						>
							{ch.text}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/** Black poster card with the session title, word by word (inverse of the paper look). */
const TitleCard: React.FC<P> = ({now, start, end, props, beat, fps}) => {
	const words = wordsIn(props.captions, start, end);
	const hl = props.highlight.toLowerCase();
	const card = springAt(now, start, fps, 22, 130);
	return (
		<AbsoluteFill style={{...STAGE, padding: `170px ${PAD - 30}px 250px`}}>
			<div
				style={{
					background: INK,
					borderRadius: 40,
					padding: '56px 56px 64px',
					transform: `translateY(${(1 - card) * 120}px) scale(${0.96 + 0.04 * card})`,
					boxShadow: '0 40px 100px rgba(0,0,0,0.28)',
					position: 'relative',
					overflow: 'hidden',
				}}
			>
				<div style={{position: 'absolute', right: -160, top: -160, width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,16,46,0.55), rgba(200,16,46,0) 70%)'}} />
				<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
					<div style={{width: 14, height: 14, borderRadius: 7, background: colors.redGlow, opacity: 0.4 + 0.6 * Math.abs(Math.sin(now * 3))}} />
					<Eyebrow color="#fff" size={22}>
						{beat.eyebrow}
					</Eyebrow>
				</div>
				<div style={{marginTop: 30, display: 'flex', flexWrap: 'wrap', columnGap: 20}}>
					{words.map((w, i) => {
						const t = w.startMs / 1000;
						const clean = w.text.trim().replace(/[.,]$/, '');
						const isHl = clean.toLowerCase().replace(/[^a-z]/g, '') === hl;
						return (
							<span
								key={i}
								style={{
									fontFamily: fonts.sans,
									fontWeight: 900,
									fontSize: isHl ? 108 : 86,
									lineHeight: 1.06,
									letterSpacing: '-0.035em',
									color: isHl ? colors.redGlow : '#fff',
									opacity: ease(now, t - 0.04, 0.2),
									transform: `translateY(${(1 - ease(now, t - 0.04, 0.3)) * 20}px)`,
									display: 'inline-block',
								}}
							>
								{clean}
							</span>
						);
					})}
				</div>
			</div>
		</AbsoluteFill>
	);
};

/** "We'll cover" numbered list. */
const List: React.FC<P> = ({now, start, beat}) => {
	const items = beat.items as {text: string; at: number}[];
	return (
		<AbsoluteFill style={STAGE}>
			<Rise now={now} at={start}>
				<Eyebrow>{beat.eyebrow}</Eyebrow>
			</Rise>
			<div style={{marginTop: 40}}>
				{items.map((it, i) => (
					<div key={it.text} style={{borderTop: `2px solid rgba(14,14,18,${now >= it.at ? 0.9 : 0.1})`, padding: '26px 0 30px', display: 'flex', gap: 30}}>
						<Rise now={now} at={it.at}>
							<div style={{fontFamily: fonts.serif, fontSize: 96, lineHeight: 0.9, color: colors.red, width: 120}}>{String(i + 1).padStart(2, '0')}</div>
						</Rise>
						<Rise now={now} at={it.at + 0.06}>
							<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 54, lineHeight: 1.1, letterSpacing: '-0.02em', color: INK}}>{it.text}</div>
						</Rise>
					</div>
				))}
			</div>
		</AbsoluteFill>
	);
};

/** Who it's for + live Q&A badge. */
const Audience: React.FC<P> = ({now, start, beat, fps}) => {
	const items = beat.items as {text: string; at: number}[];
	const badge = springAt(now, beat.badgeAt, fps, 14, 180);
	return (
		<AbsoluteFill style={STAGE}>
			<Rise now={now} at={start}>
				<Eyebrow>{beat.eyebrow}</Eyebrow>
			</Rise>
			<div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 20}}>
				{items.map((it) => {
					const p = springAt(now, it.at, fps, 16, 190);
					const tick = ease(now, it.at + 0.1, 0.35);
					return (
						<div
							key={it.text}
							style={{
								display: 'flex',
								alignItems: 'center',
								gap: 26,
								background: '#fff',
								borderRadius: 26,
								padding: '24px 30px',
								boxShadow: '0 14px 40px rgba(0,0,0,0.06)',
								opacity: now >= it.at ? 1 : 0,
								transform: `translateY(${(1 - p) * 40}px)`,
							}}
						>
							<svg width={64} height={64} viewBox="0 0 84 84">
								<circle cx={42} cy={42} r={40} fill={colors.red} />
								<path d="M24 43 L37 56 L61 30" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - tick)} />
							</svg>
							<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 52, color: INK, letterSpacing: '-0.02em'}}>{it.text}</div>
						</div>
					);
				})}
			</div>
			<div
				style={{
					marginTop: 40,
					display: 'inline-flex',
					alignSelf: 'flex-start',
					alignItems: 'center',
					gap: 16,
					background: INK,
					color: '#fff',
					borderRadius: 999,
					padding: '18px 32px',
					opacity: now >= beat.badgeAt ? 1 : 0,
					transform: `scale(${0.8 + 0.2 * badge})`,
					transformOrigin: 'left center',
					width: 'fit-content',
				}}
			>
				<div style={{width: 16, height: 16, borderRadius: 8, background: colors.redGlow, opacity: 0.4 + 0.6 * Math.abs(Math.sin(now * 3))}} />
				<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 34, letterSpacing: '0.04em'}}>{beat.badge}</div>
			</div>
		</AbsoluteFill>
	);
};

/** Calendar tile + time. */
const DateCard: React.FC<P> = ({now, start, beat, fps}) => {
	const tile = springAt(now, start, fps, 14, 140);
	const time = springAt(now, beat.timeAt, fps, 14, 180);
	return (
		<AbsoluteFill style={{...STAGE, flexDirection: 'row', gap: 50, alignItems: 'center', justifyContent: 'flex-start'}}>
			<div
				style={{
					width: 400,
					borderRadius: 36,
					overflow: 'hidden',
					background: '#fff',
					boxShadow: '0 30px 80px rgba(0,0,0,0.14)',
					transform: `translateY(${(1 - tile) * -160}px) rotate(${(1 - tile) * -10 - 3}deg)`,
				}}
			>
				<div style={{background: colors.red, color: '#fff', fontFamily: fonts.sans, fontWeight: 800, fontSize: 32, letterSpacing: '0.2em', textAlign: 'center', padding: '20px 0'}}>{beat.month}</div>
				<div style={{fontFamily: fonts.serif, fontSize: 300, lineHeight: 0.95, color: INK, textAlign: 'center', paddingTop: 20}}>{beat.day}</div>
				<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 38, letterSpacing: '0.18em', color: INK, textAlign: 'center', paddingBottom: 34}}>{beat.weekday}</div>
			</div>
			<div style={{paddingTop: 60, opacity: now >= beat.timeAt ? 1 : 0, transform: `translateY(${(1 - time) * 40}px)`}}>
				<Eyebrow size={22}>Live at</Eyebrow>
				<div style={{fontFamily: fonts.sans, fontWeight: 900, fontSize: 128, lineHeight: 0.95, letterSpacing: '-0.04em', color: INK, marginTop: 10}}>{beat.time}</div>
				<div style={{fontFamily: fonts.sans, fontWeight: 900, fontSize: 72, letterSpacing: '-0.02em', color: colors.red}}>{beat.zone}</div>
			</div>
		</AbsoluteFill>
	);
};

/** Register + share. */
const Cta: React.FC<P> = ({now, start, beat, fps}) => {
	const b = springAt(now, start, fps, 13, 170);
	const share = springAt(now, beat.shareAt, fps, 14, 170);
	return (
		<AbsoluteFill style={{...STAGE, alignItems: 'flex-start'}}>
			<div
				style={{
					background: colors.red,
					color: '#fff',
					borderRadius: 30,
					padding: '40px 64px 46px',
					fontFamily: fonts.sans,
					fontWeight: 900,
					fontSize: 92,
					letterSpacing: '-0.03em',
					transform: `scale(${0.8 + 0.2 * b})`,
					transformOrigin: 'left center',
					boxShadow: '0 30px 80px rgba(200,16,46,0.35)',
				}}
			>
				{beat.button}
			</div>
			<Rise now={now} at={start + 0.25} style={{marginTop: 30}}>
				<div style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: 46, color: MUTED}}>{beat.sub}</div>
			</Rise>
			<div style={{marginTop: 70, display: 'flex', alignItems: 'center', gap: 26, opacity: now >= beat.shareAt ? 1 : 0, transform: `translateY(${(1 - share) * 40}px)`}}>
				<svg width={78} height={78} viewBox="0 0 24 24">
					<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
				</svg>
				<div style={{fontFamily: fonts.serif, fontSize: 64, lineHeight: 1.05, color: INK}}>{beat.share}</div>
			</div>
		</AbsoluteFill>
	);
};

const SCENES: Record<string, React.FC<P>> = {
	question: Question,
	contrast: Contrast,
	speaker: Speaker,
	title: TitleCard,
	list: List,
	audience: Audience,
	date: DateCard,
	cta: Cta,
};

// ---------------------------------------------------------------------------
// Frame furniture: header, captions, end card, paper texture
// ---------------------------------------------------------------------------

const Header: React.FC<{left: string; right: string}> = ({left, right}) => (
	<div style={{position: 'absolute', top: 70, left: PAD, right: PAD}}>
		<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
			<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
				<LogoMark size={40} animate={false} glow={false} />
				<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 22, letterSpacing: '0.18em', color: INK}}>
					COHORT <span style={{color: colors.red}}>ZERO</span>
					<span style={{color: MUTED, fontWeight: 600}}> · {left}</span>
				</div>
			</div>
			<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 22, letterSpacing: '0.12em', color: INK}}>{right}</div>
		</div>
		<div style={{marginTop: 22, height: 2, background: INK, opacity: 0.85}} />
	</div>
);

const LightCaptions: React.FC<{captions: Caption[]; hidden: (ms: number) => boolean}> = ({captions, hidden}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const nowMs = (frame / fps) * 1000;
	const pages = useMemo(() => createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: 1100}).pages, [captions]);
	const page = pages.find((p, i) => nowMs >= p.startMs && nowMs < (pages[i + 1]?.startMs ?? p.startMs + p.durationMs + 500));
	if (!page || hidden(nowMs)) return null;
	return (
		<div
			style={{
				position: 'absolute',
				left: PAD,
				right: PAD,
				bottom: 92,
				display: 'flex',
				flexWrap: 'wrap',
				justifyContent: 'center',
				columnGap: 12,
				rowGap: 6,
			}}
		>
			{page.tokens.map((t, i) => {
				const active = nowMs >= t.fromMs && nowMs < t.toMs + 60;
				return (
					<span
						key={`${t.fromMs}-${i}`}
						style={{
							fontFamily: fonts.sans,
							fontWeight: 800,
							fontSize: 46,
							lineHeight: 1.2,
							color: active ? '#fff' : INK,
							background: active ? colors.red : 'rgba(255,255,255,0.75)',
							borderRadius: 10,
							padding: '2px 12px 6px',
						}}
					>
						{t.text.trim()}
					</span>
				);
			})}
		</div>
	);
};

const EndCard: React.FC<{now: number; start: number; fps: number; card: LinkedInPromoProps['endCard']}> = ({now, start, fps, card}) => {
	const fade = ease(now, start, 0.35);
	return (
		<AbsoluteFill style={{background: INK, opacity: fade, alignItems: 'center', justifyContent: 'center', gap: 46}}>
			<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 80% 15%, rgba(200,16,46,0.5), rgba(200,16,46,0) 50%)'}} />
			<LogoMark size={220} drawStart={Math.round(start * fps)} />
			<Wordmark fontSize={54} />
			<div style={{fontFamily: fonts.serif, fontSize: 80, color: '#fff', textAlign: 'center', lineHeight: 1.05, maxWidth: 860, textWrap: 'balance', opacity: ease(now, start + 0.4, 0.4)}}>{card.title}</div>
			<div style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: 36, color: '#C9C9D1', opacity: ease(now, start + 0.55, 0.4)}}>{card.sub}</div>
			<div style={{background: colors.red, color: '#fff', fontFamily: fonts.sans, fontWeight: 900, fontSize: 44, padding: '20px 44px 24px', borderRadius: 999, opacity: ease(now, start + 0.7, 0.4)}}>{card.cta}</div>
		</AbsoluteFill>
	);
};

const PaperGrain: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'multiply', opacity: 0.16}}>
			<svg width="100%" height="100%" viewBox="0 0 540 675" preserveAspectRatio="none">
				<filter id="paper">
					<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 47} />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width="540" height="675" filter="url(#paper)" />
			</svg>
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

export const LinkedInPromo: React.FC<LinkedInPromoProps> = (props) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();
	const now = frame / fps;
	const voiceEnd = props.audioDurationSec ?? durationInFrames / fps;
	const beats = useMemo(() => [...props.beats].sort((a, b) => a.start - b.start), [props.beats]);
	const idx = Math.max(0, beats.findLastIndex((b) => now >= b.start));
	const beat = beats[idx];
	const end = beats[idx + 1]?.start ?? voiceEnd;
	const Scene = SCENES[beat.type];
	const endStart = voiceEnd + 0.1;

	// calm camera: slow push within each scene, soft settle on each cut
	const settle = springAt(now, beat.start, fps, 24, 90);
	const push = interpolate(now, [beat.start, end], [1, 1.025], clamp);
	const scale = push * (1.03 - 0.03 * settle);

	const hideIn = props.hideCaptionsIn ?? ['question', 'contrast', 'title'];
	const hidden = (ms: number) => {
		const t = ms / 1000;
		if (t >= endStart) return true;
		const b = beats[Math.max(0, beats.findLastIndex((x) => t >= x.start))];
		return hideIn.includes(b.type);
	};

	// music ducks under the voice: louder in pauses, quieter while speaking, swells on the end card
	const music = props.music;
	const words = props.captions;
	const musicVolume = (f: number) => {
		if (!music) return 0;
		const t = f / fps;
		const speech = music.speechVolume ?? 0.12;
		const gap = music.gapVolume ?? 0.24;
		const endVol = music.endVolume ?? 0.42;
		// how much of a short window around now is covered by spoken words (smooth ducking)
		let covered = 0;
		const samples = 7;
		for (let k = 0; k < samples; k++) {
			const s = t + (k - 3) * 0.06;
			if (words.some((w) => s >= w.startMs / 1000 - 0.08 && s <= w.endMs / 1000 + 0.12)) covered++;
		}
		let v = gap - (gap - speech) * (covered / samples);
		v *= interpolate(t, [0, 0.6], [0.5, 1], clamp);
		if (t > voiceEnd - 0.1) v = interpolate(t, [voiceEnd - 0.1, voiceEnd + 0.6], [v, endVol], clamp);
		const total = durationInFrames / fps;
		return v * interpolate(t, [total - 1.0, total], [1, 0], clamp);
	};

	return (
		<AbsoluteFill style={{background: PAPER}}>
			<Audio src={src(props.audio)} />
			{music ? (
				<Sequence from={0}>
					<Audio src={src(music.src)} trimBefore={Math.round((music.startAt ?? 0) * fps)} volume={musicVolume} />
				</Sequence>
			) : null}

			<AbsoluteFill style={{transform: `scale(${scale})`}}>
				{/* brand ring bleeding off the corner */}
				<svg width={1080} height={1350} style={{position: 'absolute', inset: 0}}>
					<circle cx={1010} cy={1210} r={330} fill="none" stroke="rgba(200,16,46,0.08)" strokeWidth={70} strokeLinecap="round" strokeDasharray="1500 3000" transform={`rotate(${120 + now * 6} 1010 1210)`} />
				</svg>
				{Scene ? <Scene now={now} start={beat.start} end={end} fps={fps} beat={beat} props={props} /> : null}
			</AbsoluteFill>

			<Header left={props.header} right={props.infoBar} />
			<LightCaptions captions={props.captions} hidden={hidden} />
			<PaperGrain />
			{now >= endStart ? <EndCard now={now} start={endStart} fps={fps} card={props.endCard} /> : null}
		</AbsoluteFill>
	);
};
