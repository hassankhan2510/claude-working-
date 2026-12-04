import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile} from 'remotion';
import type {Caption} from '@remotion/captions';
import {colors, fonts} from '../../brand';
import {LogoMark} from '../../components/LogoMark';
import {Wordmark} from '../../components/Wordmark';

// ---------------------------------------------------------------------------
// Shared types and timing helpers (all times are absolute seconds in the video)
// ---------------------------------------------------------------------------

export type Speaker = {name: string; photo: string};
export type SceneProps = {
	now: number;
	start: number;
	end: number;
	fps: number;
	beat: Record<string, any>;
	speaker: Speaker;
	captions: Caption[];
	highlight: string;
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ramp = (now: number, at: number, dur = 0.35) =>
	interpolate(now, [at, at + dur], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
export const pop = (now: number, at: number, fps: number, damping = 12, stiffness = 180) =>
	spring({frame: Math.round((now - at) * fps), fps, config: {damping, stiffness}});

const src = (s: string) => (s.startsWith('http') ? s : staticFile(s));
const PAD = 90;

// ---------------------------------------------------------------------------
// Building blocks
// ---------------------------------------------------------------------------

export const Photo: React.FC<{photo: string; size: number; blur?: number; ring?: number; ringRotate?: number}> = ({
	photo,
	size,
	blur = 0,
	ring = 1,
	ringRotate = 0,
}) => {
	const r = size / 2 + 26;
	const c = 2 * Math.PI * r;
	return (
		<div style={{position: 'relative', width: size, height: size}}>
			<Img
				src={src(photo)}
				style={{
					width: size,
					height: size,
					borderRadius: '50%',
					objectFit: 'cover',
					filter: `blur(${blur}px) saturate(${1 - blur / 60})`,
					boxShadow: `0 30px 120px rgba(200,16,46,0.35)`,
				}}
			/>
			<svg
				width={size + 80}
				height={size + 80}
				style={{position: 'absolute', left: -40, top: -40, overflow: 'visible'}}
			>
				<circle
					cx={size / 2 + 40}
					cy={size / 2 + 40}
					r={r}
					fill="none"
					stroke={colors.redGlow}
					strokeWidth={18}
					strokeLinecap="round"
					strokeDasharray={`${c * 0.8 * ring} ${c}`}
					transform={`rotate(${-200 + ringRotate} ${size / 2 + 40} ${size / 2 + 40})`}
					style={{filter: `drop-shadow(0 0 18px ${colors.red})`}}
				/>
			</svg>
		</div>
	);
};

export const Eyebrow: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({
	children,
	color = colors.redGlow,
	size = 30,
}) => (
	<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: size, letterSpacing: '0.24em', textTransform: 'uppercase', color}}>
		{children}
	</div>
);

export const Stamp: React.FC<{text: string; p: number; rotate?: number}> = ({text, p, rotate = -8}) => (
	<div
		style={{
			transform: `rotate(${rotate}deg) scale(${2.2 - 1.2 * p})`,
			opacity: Math.min(1, p * 2),
			border: `8px solid ${colors.redGlow}`,
			color: colors.redGlow,
			fontFamily: fonts.sans,
			fontWeight: 900,
			fontSize: 86,
			letterSpacing: '0.06em',
			textTransform: 'uppercase',
			padding: '10px 34px 14px',
			borderRadius: 18,
			background: 'rgba(10,10,14,0.78)',
			boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
		}}
	>
		{text}
	</div>
);

export const Marquee: React.FC<{word: string; now: number}> = ({word, now}) => {
	const rows = [
		{y: 250, dir: -1, filled: false},
		{y: 560, dir: 1, filled: true},
		{y: 870, dir: -1, filled: false},
		{y: 1180, dir: 1, filled: false},
	];
	const text = `${word} • `.repeat(6);
	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			{rows.map((r) => (
				<div
					key={r.y}
					style={{
						position: 'absolute',
						top: r.y,
						left: -1400 + ((now * 160 * r.dir) % 1400),
						whiteSpace: 'nowrap',
						fontFamily: fonts.sans,
						fontWeight: 900,
						fontSize: 260,
						lineHeight: 1,
						letterSpacing: '-0.03em',
						color: r.filled ? 'rgba(220,20,50,0.42)' : 'transparent',
						WebkitTextStroke: r.filled ? '0px' : '3px rgba(255,255,255,0.16)',
					}}
				>
					{text}
				</div>
			))}
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------
// Scenes
// ---------------------------------------------------------------------------

/** 0s: pattern-interrupt opener. Big face, moving MICROSOFT type behind. */
export const Hook: React.FC<SceneProps> = ({now, start, beat, speaker, fps}) => {
	const p = pop(now, start, fps, 14, 160);
	return (
		<AbsoluteFill>
			<Marquee word={beat.word ?? 'MICROSOFT'} now={now} />
			<AbsoluteFill style={{alignItems: 'center', top: 330}}>
				<div style={{transform: `scale(${1.12 - 0.12 * p})`}}>
					<Photo photo={speaker.photo} size={600} ring={0.35 + 0.65 * ramp(now, start, 1.2)} ringRotate={now * 40} />
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** "this Monday is very important" → calendar tile + stamp */
export const Calendar: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const p = pop(now, start, fps, 11, 150);
	const s = pop(now, beat.stampAt, fps, 13, 240);
	return (
		<AbsoluteFill style={{alignItems: 'center', top: 300}}>
			<div
				style={{
					width: 600,
					borderRadius: 48,
					overflow: 'hidden',
					background: colors.paper,
					boxShadow: '0 50px 140px rgba(0,0,0,0.6)',
					transform: `translateY(${(1 - p) * -300}px) rotate(${(1 - p) * -14 + 4}deg)`,
				}}
			>
				<div
					style={{
						background: colors.red,
						color: colors.white,
						fontFamily: fonts.sans,
						fontWeight: 800,
						fontSize: 44,
						letterSpacing: '0.2em',
						textAlign: 'center',
						padding: '26px 0',
					}}
				>
					{beat.month}
				</div>
				<div style={{fontFamily: fonts.serif, fontSize: 420, lineHeight: 0.95, color: colors.black, textAlign: 'center', paddingTop: 30}}>
					{beat.day}
				</div>
				<div
					style={{
						fontFamily: fonts.sans,
						fontWeight: 800,
						fontSize: 54,
						letterSpacing: '0.18em',
						color: colors.black,
						textAlign: 'center',
						paddingBottom: 46,
					}}
				>
					{beat.weekday}
				</div>
			</div>
			{now >= beat.stampAt ? (
				<div style={{position: 'absolute', top: 560}}>
					<Stamp text={beat.stamp} p={s} rotate={-10} />
				</div>
			) : null}
		</AbsoluteFill>
	);
};

/** "Cohort Zero is bringing you a live session" */
export const Live: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const pill = pop(now, beat.pillAt, fps, 10, 200);
	const blink = 0.45 + 0.55 * Math.abs(Math.sin(now * 4));
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 70, top: -140}}>
			<LogoMark size={300} drawStart={Math.round(start * fps)} />
			<div style={{opacity: ramp(now, start + 0.3, 0.4)}}>
				<Wordmark fontSize={64} />
			</div>
			<div
				style={{
					transform: `scale(${pill})`,
					display: 'flex',
					alignItems: 'center',
					gap: 22,
					border: '3px solid rgba(255,255,255,0.25)',
					borderRadius: 999,
					padding: '22px 44px',
					background: 'rgba(10,10,14,0.6)',
				}}
			>
				<div style={{width: 26, height: 26, borderRadius: 13, background: colors.redGlow, opacity: blink, boxShadow: `0 0 24px ${colors.redGlow}`}} />
				<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 48, letterSpacing: '0.16em', color: colors.white}}>
					{beat.label}
				</div>
			</div>
		</AbsoluteFill>
	);
};

/** The session title, word by word as it is spoken. Captions are hidden here. */
export const Title: React.FC<SceneProps> = ({now, start, end, captions, highlight, beat, fps, speaker}) => {
	const words = captions.filter((c) => c.startMs / 1000 >= start - 0.05 && c.startMs / 1000 < end - 0.05);
	const hl = highlight.toLowerCase();
	return (
		<AbsoluteFill style={{padding: `330px ${PAD}px 0`}}>
			<div style={{opacity: ramp(now, start, 0.3)}}>
				<Eyebrow>{beat.eyebrow}</Eyebrow>
			</div>
			<div style={{marginTop: 40, display: 'flex', flexWrap: 'wrap', columnGap: 26, rowGap: 0}}>
				{words.map((w, i) => {
					const t = w.startMs / 1000;
					const p = pop(now, t, fps, 13, 220);
					const word = w.text.trim().replace(/[.,]$/, '');
					const isHl = word.toLowerCase() === hl;
					return (
						<span
							key={i}
							style={{
								fontFamily: fonts.sans,
								fontWeight: 900,
								fontSize: isHl ? 150 : 118,
								lineHeight: 1.04,
								letterSpacing: '-0.035em',
								color: isHl ? colors.redGlow : colors.white,
								opacity: now >= t ? 1 : 0,
								transform: `translateY(${(1 - p) * 40}px) scale(${0.85 + 0.15 * p})`,
								display: 'inline-block',
								textShadow: isHl ? `0 0 50px rgba(200,16,46,0.6)` : 'none',
							}}
						>
							{word}
						</span>
					);
				})}
			</div>
			{beat.byline ? (
				<div
					style={{
						position: 'absolute',
						left: PAD,
						right: PAD,
						top: 1180,
						display: 'flex',
						alignItems: 'center',
						gap: 36,
						opacity: ramp(now, start + 0.5, 0.4),
						transform: `translateY(${(1 - ramp(now, start + 0.5, 0.4)) * 40}px)`,
					}}
				>
					<Photo photo={speaker.photo} size={210} />
					<div>
						<Eyebrow size={26}>{beat.byline}</Eyebrow>
						<div style={{fontFamily: fonts.serif, fontSize: 92, lineHeight: 1, color: colors.white, marginTop: 6}}>
							{speaker.name}
						</div>
						{beat.bylineSub ? (
							<div style={{fontFamily: fonts.sans, fontWeight: 600, fontSize: 32, color: '#C9C9D1', marginTop: 10}}>
								{beat.bylineSub}
							</div>
						) : null}
					</div>
				</div>
			) : null}
		</AbsoluteFill>
	);
};

/** "directly from the person who is working there" → blurred mystery photo */
export const Tease: React.FC<SceneProps> = ({now, start, beat, speaker, fps}) => {
	const p = pop(now, start, fps, 14, 120);
	const q = pop(now, beat.chipAt, fps, 10, 200);
	return (
		<AbsoluteFill style={{alignItems: 'center', top: 300}}>
			<div style={{transform: `scale(${0.9 + 0.1 * p})`, position: 'relative'}}>
				<Photo photo={speaker.photo} size={600} blur={34} ring={0.25} ringRotate={now * 60} />
				<div
					style={{
						position: 'absolute',
						inset: 0,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontFamily: fonts.serif,
						fontSize: 420,
						color: colors.white,
						opacity: 0.9,
						transform: `scale(${q})`,
					}}
				>
					?
				</div>
			</div>
			<div style={{marginTop: 70, transform: `scale(${q})`}}>
				<Eyebrow size={34} color={colors.white}>
					{beat.label}
				</Eyebrow>
			</div>
		</AbsoluteFill>
	);
};

/** "Our speaker is Saad Siddique" → unblur + name */
export const Reveal: React.FC<SceneProps> = ({now, start, beat, speaker, fps}) => {
	const unblur = ramp(now, beat.revealAt, 0.45);
	const name = pop(now, beat.revealAt, fps, 12, 160);
	return (
		<AbsoluteFill style={{alignItems: 'center', top: 300}}>
			<Photo photo={speaker.photo} size={560} blur={34 * (1 - unblur)} ring={0.25 + 0.75 * unblur} ringRotate={now * 20} />
			<div style={{marginTop: 70, opacity: ramp(now, start, 0.3)}}>
				<Eyebrow>{beat.eyebrow}</Eyebrow>
			</div>
			<div
				style={{
					marginTop: 14,
					fontFamily: fonts.serif,
					fontSize: 150,
					lineHeight: 1,
					color: colors.white,
					transform: `translateY(${(1 - name) * 40}px)`,
					opacity: name,
				}}
			>
				{speaker.name}
				<span style={{color: colors.redGlow}}>.</span>
			</div>
		</AbsoluteFill>
	);
};

/** Credentials as chips, each landing when it's said. */
export const Creds: React.FC<SceneProps> = ({now, start, beat, speaker, fps}) => {
	const head = pop(now, start, fps, 14, 160);
	return (
		<AbsoluteFill style={{padding: `300px ${PAD}px 0`}}>
			<div style={{display: 'flex', alignItems: 'center', gap: 40, transform: `translateX(${(1 - head) * -80}px)`, opacity: head}}>
				<Photo photo={speaker.photo} size={230} />
				<div>
					<Eyebrow size={26}>Speaker</Eyebrow>
					<div style={{fontFamily: fonts.serif, fontSize: 96, lineHeight: 1, color: colors.white, marginTop: 8}}>
						{speaker.name.split(' ').map((n) => (
							<div key={n}>{n}</div>
						))}
					</div>
				</div>
			</div>
			<div style={{marginTop: 80, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 30}}>
				{(beat.items as {text: string; at: number; red?: boolean}[]).map((it) => {
					const p = pop(now, it.at, fps, 12, 200);
					return (
						<div
							key={it.text}
							style={{
								transform: `translateX(${(1 - p) * 500}px) rotate(${(1 - p) * 6}deg)`,
								opacity: Math.min(1, p * 1.5),
								background: it.red ? colors.red : 'rgba(255,255,255,0.08)',
								border: it.red ? 'none' : '2px solid rgba(255,255,255,0.16)',
								borderRadius: 26,
								padding: '24px 36px 28px',
								fontFamily: fonts.sans,
								fontWeight: 800,
								fontSize: 54,
								letterSpacing: '-0.01em',
								color: colors.white,
								boxShadow: it.red ? '0 20px 70px rgba(200,16,46,0.45)' : 'none',
							}}
						>
							{it.text}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/** "In this session you'll learn" → numbered list */
export const List: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const items = beat.items as {text: string; at: number}[];
	const current = items.filter((i) => now >= i.at).length - 1;
	return (
		<AbsoluteFill style={{padding: `310px ${PAD}px 0`}}>
			<div style={{opacity: ramp(now, start, 0.3)}}>
				<Eyebrow size={32}>{beat.eyebrow}</Eyebrow>
			</div>
			<div style={{marginTop: 60, display: 'flex', flexDirection: 'column', gap: 54}}>
				{items.map((it, i) => {
					const p = pop(now, it.at, fps, 13, 190);
					const dim = i < current ? 0.42 : 1;
					return (
						<div
							key={it.text}
							style={{
								display: 'flex',
								gap: 34,
								alignItems: 'flex-start',
								opacity: Math.min(1, p * 1.4) * dim,
								transform: `translateY(${(1 - p) * 60}px)`,
							}}
						>
							<div style={{fontFamily: fonts.serif, fontSize: 130, lineHeight: 0.8, color: colors.redGlow, minWidth: 150}}>
								{String(i + 1).padStart(2, '0')}
							</div>
							<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 60, lineHeight: 1.1, letterSpacing: '-0.02em', color: colors.white}}>
								{it.text}
							</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/** Who it's for → check list + FOR EVERYONE stamp */
export const Checklist: React.FC<SceneProps> = ({now, beat, fps}) => {
	const items = beat.items as {text: string; at: number}[];
	const s = pop(now, beat.stampAt, fps, 13, 240);
	return (
		<AbsoluteFill style={{padding: `340px ${PAD}px 0`}}>
			<div style={{display: 'flex', flexDirection: 'column', gap: 36}}>
				{items.map((it) => {
					const p = pop(now, it.at, fps, 12, 200);
					const tick = ramp(now, it.at + 0.12, 0.3);
					return (
						<div
							key={it.text}
							style={{
								display: 'flex',
								alignItems: 'center',
								gap: 34,
								background: 'rgba(255,255,255,0.07)',
								border: '2px solid rgba(255,255,255,0.14)',
								borderRadius: 30,
								padding: '30px 38px',
								transform: `scale(${0.8 + 0.2 * p})`,
								opacity: Math.min(1, p * 1.5),
							}}
						>
							<svg width={84} height={84} viewBox="0 0 84 84">
								<circle cx={42} cy={42} r={40} fill={colors.red} />
								<path
									d="M24 43 L37 56 L61 30"
									fill="none"
									stroke="#fff"
									strokeWidth={9}
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeDasharray={60}
									strokeDashoffset={60 * (1 - tick)}
								/>
							</svg>
							<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 64, color: colors.white, letterSpacing: '-0.02em'}}>
								{it.text}
							</div>
						</div>
					);
				})}
			</div>
			{now >= beat.stampAt ? (
				<div style={{position: 'absolute', top: 520, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
					<Stamp text={beat.stamp} p={s} rotate={-7} />
				</div>
			) : null}
		</AbsoluteFill>
	);
};

/** "Not textbook theory" (struck through) → "Real experience." */
export const Contrast: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const a = pop(now, start, fps, 14, 180);
	const strike = ramp(now, beat.strikeAt, 0.35);
	const real = pop(now, beat.realAt, fps, 12, 170);
	const sub = ramp(now, beat.subAt, 0.4);
	const moved = ramp(now, beat.realAt - 0.2, 0.4);
	return (
		<AbsoluteFill style={{padding: `340px ${PAD}px 0`}}>
			<div style={{position: 'relative', display: 'inline-block', opacity: a * (1 - 0.55 * moved), transform: `scale(${1 - 0.25 * moved})`, transformOrigin: 'left top'}}>
				<div style={{fontFamily: fonts.serif, fontSize: 150, lineHeight: 1, color: '#9A9AA3'}}>{beat.strike}</div>
				<div
					style={{
						position: 'absolute',
						left: -10,
						top: '52%',
						height: 14,
						width: `${strike * 104}%`,
						background: colors.redGlow,
						borderRadius: 7,
						transform: 'rotate(-3deg)',
						boxShadow: `0 0 20px ${colors.red}`,
					}}
				/>
			</div>
			<div
				style={{
					marginTop: 40,
					fontFamily: fonts.serif,
					fontSize: 190,
					lineHeight: 0.95,
					color: colors.white,
					opacity: now >= beat.realAt ? 1 : 0,
					transform: `translateY(${(1 - real) * 80}px) scale(${0.9 + 0.1 * real})`,
					transformOrigin: 'left center',
				}}
			>
				{beat.real.replace(/\.$/, '')}
				<span style={{color: colors.redGlow}}>.</span>
			</div>
			<div
				style={{
					marginTop: 46,
					fontFamily: fonts.sans,
					fontWeight: 700,
					fontSize: 50,
					lineHeight: 1.25,
					color: '#D9D9DF',
					opacity: sub,
					transform: `translateY(${(1 - sub) * 30}px)`,
					maxWidth: 880,
				}}
			>
				{beat.sub}
			</div>
		</AbsoluteFill>
	);
};

/** "Remember the date" → giant slamming date rows */
export const DateSlam: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const rows = beat.rows as {text: string; at: number; red?: boolean}[];
	return (
		<AbsoluteFill style={{padding: `300px ${PAD}px 0`}}>
			<div style={{opacity: ramp(now, start, 0.3)}}>
				<Eyebrow size={34}>{beat.eyebrow}</Eyebrow>
			</div>
			<div style={{marginTop: 30}}>
				{rows.map((r) => {
					const p = pop(now, r.at, fps, 14, 260);
					return (
						<div
							key={r.text}
							style={{
								fontFamily: fonts.sans,
								fontWeight: 900,
								fontSize: 196,
								lineHeight: 0.98,
								letterSpacing: '-0.045em',
								color: r.red ? colors.redGlow : colors.white,
								opacity: now >= r.at ? 1 : 0,
								transform: `scale(${1.5 - 0.5 * p})`,
								transformOrigin: 'left center',
								textShadow: r.red ? '0 0 60px rgba(200,16,46,0.55)' : 'none',
							}}
						>
							{r.text}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/** "bring your questions" → floating question bubbles */
export const Questions: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const t = pop(now, beat.at, fps, 12, 170);
	const bubbles = [
		{x: 120, size: 150, delay: 0, speed: 160},
		{x: 690, size: 190, delay: 0.25, speed: 190},
		{x: 420, size: 120, delay: 0.5, speed: 140},
		{x: 820, size: 110, delay: 0.9, speed: 210},
		{x: 230, size: 100, delay: 1.2, speed: 170},
	];
	return (
		<AbsoluteFill>
			{bubbles.map((b, i) => {
				const local = now - start - b.delay;
				if (local < 0) return null;
				const y = 1150 - local * b.speed;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: b.x,
							top: y,
							width: b.size,
							height: b.size,
							borderRadius: b.size * 0.32,
							borderBottomLeftRadius: 10,
							background: i % 2 ? colors.red : 'rgba(255,255,255,0.12)',
							border: i % 2 ? 'none' : '2px solid rgba(255,255,255,0.2)',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontFamily: fonts.sans,
							fontWeight: 900,
							fontSize: b.size * 0.55,
							color: colors.white,
							opacity: interpolate(local, [0, 0.2, 2.4, 3], [0, 1, 1, 0], clamp),
							transform: `rotate(${Math.sin(local * 2 + i) * 6}deg)`,
						}}
					>
						?
					</div>
				);
			})}
			<AbsoluteFill style={{padding: `420px ${PAD}px 0`}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: ramp(now, start, 0.3)}}>
					<div style={{width: 24, height: 24, borderRadius: 12, background: colors.redGlow, opacity: 0.45 + 0.55 * Math.abs(Math.sin(now * 4))}} />
					<Eyebrow size={34} color={colors.white}>
						{beat.label}
					</Eyebrow>
				</div>
				<div
					style={{
						marginTop: 30,
						fontFamily: fonts.serif,
						fontSize: 180,
						lineHeight: 0.95,
						color: colors.white,
						opacity: now >= beat.at ? 1 : 0,
						transform: `translateY(${(1 - t) * 60}px)`,
					}}
				>
					{beat.text.replace(/\.$/, '')}
					<span style={{color: colors.redGlow}}>.</span>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** "Register right now. The link is in the caption." → tappable button + arrow */
export const Cta: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const b = pop(now, start, fps, 11, 180);
	const tapT = now - beat.tapAt;
	const pressed = tapT >= 0 && tapT < 0.18 ? 0.93 : 1;
	const ripple = tapT >= 0 ? interpolate(tapT, [0, 0.6], [0, 1], clamp) : 0;
	const sub = pop(now, beat.subAt, fps, 12, 180);
	const bounce = Math.abs(Math.sin(now * 5)) * 26;
	return (
		<AbsoluteFill style={{alignItems: 'center', top: 420}}>
			<div style={{position: 'relative', transform: `scale(${(0.7 + 0.3 * b) * pressed})`}}>
				<div
					style={{
						background: colors.red,
						borderRadius: 40,
						padding: '56px 90px 62px',
						fontFamily: fonts.sans,
						fontWeight: 900,
						fontSize: 96,
						letterSpacing: '-0.02em',
						color: colors.white,
						boxShadow: '0 30px 120px rgba(200,16,46,0.55)',
						whiteSpace: 'nowrap',
					}}
				>
					{beat.button}
				</div>
				{ripple > 0 && ripple < 1 ? (
					<div
						style={{
							position: 'absolute',
							left: '62%',
							top: '55%',
							width: 400 * ripple,
							height: 400 * ripple,
							marginLeft: -200 * ripple,
							marginTop: -200 * ripple,
							borderRadius: '50%',
							border: '6px solid rgba(255,255,255,0.9)',
							opacity: 1 - ripple,
						}}
					/>
				) : null}
				{/* finger */}
				<svg
					width={150}
					height={170}
					viewBox="0 0 150 170"
					style={{
						position: 'absolute',
						left: '58%',
						top: '58%',
						transform: `translate(${tapT < 0 ? 60 : 0}px, ${tapT < 0 ? 80 : tapT < 0.18 ? 10 : 0}px)`,
						opacity: ramp(now, start + 0.15, 0.25),
						filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.5))',
					}}
				>
					<path
						d="M52 14c0-8 6-14 14-14s14 6 14 14v56l8-2c8-2 16 2 19 9l2 1c7-3 15 0 19 6l1 1c7-2 14 2 16 9l3 16c3 20-4 40-18 52l-6 5H54L20 112c-6-7-5-17 2-23 6-5 15-5 21 1l9 9z"
						fill="#fff"
						stroke="#111"
						strokeWidth={5}
					/>
				</svg>
			</div>
			<div style={{marginTop: 150, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: sub, transform: `scale(${0.8 + 0.2 * sub})`}}>
				<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 60, color: colors.white}}>{beat.sub}</div>
				<svg width={90} height={110} viewBox="0 0 90 110" style={{marginTop: 20, transform: `translateY(${bounce}px)`}}>
					<path d="M45 6 V96 M12 64 L45 98 L78 64" fill="none" stroke={colors.redGlow} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			</div>
		</AbsoluteFill>
	);
};

/** "Tag this friend…" → a comment being typed, ending on MICROSOFT for a seamless loop */
export const Tag: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const card = pop(now, start, fps, 12, 170);
	const text: string = beat.typing;
	const n = Math.floor(interpolate(now, [beat.from, beat.to], [0, text.length], clamp));
	const typed = text.slice(0, n);
	const caret = Math.floor(now * 2.5) % 2 === 0;
	const hl = (beat.highlight as string) ?? '';
	const hlStart = hl ? text.indexOf(hl) : -1;
	return (
		<AbsoluteFill>
			<div style={{opacity: ramp(now, beat.to - 0.4, 0.5)}}>
				<Marquee word={beat.word ?? 'MICROSOFT'} now={now} />
			</div>
			<AbsoluteFill style={{padding: `380px ${PAD}px 0`}}>
				<Eyebrow size={34}>{beat.eyebrow}</Eyebrow>
				<div
					style={{
						marginTop: 40,
						background: colors.paper,
						borderRadius: 40,
						padding: '40px 44px',
						display: 'flex',
						gap: 30,
						alignItems: 'flex-start',
						transform: `translateY(${(1 - card) * 120}px) rotate(${(1 - card) * 5 - 1.5}deg)`,
						opacity: card,
						boxShadow: '0 40px 120px rgba(0,0,0,0.55)',
					}}
				>
					<div style={{width: 96, height: 96, minWidth: 96, borderRadius: 48, background: `linear-gradient(135deg, ${colors.redGlow}, #7A0A1C)`}} />
					<div style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: 58, lineHeight: 1.2, color: colors.black}}>
						<span style={{color: colors.red, fontWeight: 900}}>@</span>
						{hlStart >= 0 && typed.length > hlStart ? (
							<>
								{typed.slice(0, hlStart)}
								<span style={{color: colors.red, fontWeight: 900}}>{typed.slice(hlStart)}</span>
							</>
						) : (
							typed
						)}
						<span style={{opacity: caret ? 1 : 0, color: colors.red}}>|</span>
					</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
	hook: Hook,
	calendar: Calendar,
	live: Live,
	title: Title,
	tease: Tease,
	reveal: Reveal,
	creds: Creds,
	list: List,
	checklist: Checklist,
	contrast: Contrast,
	date: DateSlam,
	questions: Questions,
	cta: Cta,
	tag: Tag,
};
