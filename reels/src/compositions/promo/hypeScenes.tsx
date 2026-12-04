import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {colors, fonts} from '../../brand';
import {LogoMark} from '../../components/LogoMark';
import {Wordmark} from '../../components/Wordmark';
import {Eyebrow, pop, ramp, type SceneProps} from './scenes';

// Fast-paced scenes for hype / brand reels. Times in beat data are absolute seconds.

const src = (s: string) => (s.startsWith('http') ? s : staticFile(s));
const PAD = 90;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Giant: React.FC<{text: string; size?: number; red?: boolean; style?: React.CSSProperties}> = ({
	text,
	size = 200,
	red,
	style,
}) => (
	<div
		style={{
			fontFamily: fonts.sans,
			fontWeight: 900,
			fontSize: size,
			lineHeight: 0.92,
			letterSpacing: '-0.045em',
			color: red ? colors.redGlow : colors.white,
			textShadow: red ? '0 0 60px rgba(200,16,46,0.6)' : '0 10px 40px rgba(0,0,0,0.5)',
			...style,
		}}
	>
		{text}
	</div>
);

/** Big photo card + giant word. For "Harvard. Microsoft. Ambassador." style flashes. */
export const Flash: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const p = pop(now, start, fps, 13, 200);
	const w = pop(now, start + 0.06, fps, 11, 260);
	const photos: string[] = beat.photos ?? [beat.photo];
	const many = photos.length > 1;
	return (
		<AbsoluteFill style={{alignItems: 'center', top: 290}}>
			<div style={{display: 'flex', gap: 24, transform: `scale(${1.25 - 0.25 * p}) rotate(${(1 - p) * -6 + (beat.tilt ?? -2)}deg)`}}>
				{photos.map((ph) => (
					<Img
						key={ph}
						src={src(ph)}
						style={{
							width: many ? 400 : 720,
							height: many ? 520 : 720,
							objectFit: 'cover',
							borderRadius: beat.round ? '50%' : 44,
							border: `8px solid ${beat.round ? colors.redGlow : colors.white}`,
							boxShadow: '0 40px 120px rgba(0,0,0,0.65)',
						}}
					/>
				))}
			</div>
			<div style={{marginTop: -110, transform: `scale(${1.6 - 0.6 * w}) rotate(-3deg)`, opacity: Math.min(1, w * 2)}}>
				<div
					style={{
						background: beat.red ? colors.red : colors.white,
						color: beat.red ? colors.white : colors.black,
						fontFamily: fonts.sans,
						fontWeight: 900,
						fontSize: beat.size ?? 150,
						letterSpacing: '-0.04em',
						lineHeight: 1,
						padding: '14px 40px 26px',
						borderRadius: 26,
						boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
					}}
				>
					{beat.word}
				</div>
			</div>
			{beat.sub ? (
				<div style={{marginTop: 30, opacity: ramp(now, start + 0.15, 0.25)}}>
					<Eyebrow size={30} color={colors.white}>
						{beat.sub}
					</Eyebrow>
				</div>
			) : null}
		</AbsoluteFill>
	);
};

/** Centered words that slam in one after another. */
export const Slam: React.FC<SceneProps> = ({now, beat, fps}) => {
	const lines = beat.lines as {text: string; at: number; red?: boolean; size?: number}[];
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', top: -160, gap: 10}}>
			{lines.map((l) => {
				const p = pop(now, l.at, fps, 13, 280);
				return (
					<div key={l.text} style={{opacity: now >= l.at ? 1 : 0, transform: `scale(${1.7 - 0.7 * p})`}}>
						<Giant text={l.text} size={l.size ?? 220} red={l.red} style={{textAlign: 'center'}} />
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

/** A giant "0" inside the drawing brand ring. */
export const Zero: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const p = pop(now, start, fps, 10, 200);
	const sub = pop(now, beat.subAt ?? start + 0.4, fps, 12, 220);
	return (
		<AbsoluteFill style={{alignItems: 'center', top: 300}}>
			<div style={{position: 'relative', width: 720, height: 720, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<div style={{position: 'absolute', inset: 0}}>
					<LogoMark size={720} drawStart={Math.round(start * fps)} hideDot />
				</div>
				<div
					style={{
						fontFamily: fonts.serif,
						fontSize: 520,
						lineHeight: 1,
						color: colors.white,
						transform: `scale(${0.4 + 0.6 * p})`,
						textShadow: '0 0 80px rgba(255,59,74,0.6)',
						marginTop: -30,
					}}
				>
					0
				</div>
			</div>
			<div style={{marginTop: 40, opacity: sub, transform: `scale(${0.7 + 0.3 * sub})`}}>
				<div
					style={{
						background: colors.red,
						color: colors.white,
						fontFamily: fonts.sans,
						fontWeight: 900,
						fontSize: 70,
						padding: '14px 40px 20px',
						borderRadius: 999,
						letterSpacing: '-0.01em',
					}}
				>
					{beat.sub}
				</div>
			</div>
		</AbsoluteFill>
	);
};

/** "idea? paisa? connections?" then all struck out → DRIVE. */
export const Needs: React.FC<SceneProps> = ({now, beat, fps}) => {
	const items = beat.items as {text: string; at: number}[];
	const strike = ramp(now, beat.strikeAt, 0.3);
	const fin = pop(now, beat.finalAt, fps, 11, 230);
	const shrink = ramp(now, beat.finalAt - 0.1, 0.3);
	return (
		<AbsoluteFill style={{padding: `330px ${PAD}px 0`}}>
			{beat.heading ? (
				<div style={{opacity: ramp(now, beat.headingAt ?? 0, 0.3) * (1 - shrink), marginBottom: 30, fontFamily: fonts.serif, fontSize: 92, lineHeight: 1.02, color: '#D9D9DF'}}>
					{beat.heading}
				</div>
			) : null}
			<div style={{transform: `scale(${1 - 0.35 * shrink})`, transformOrigin: 'left top', opacity: 1 - 0.5 * shrink, display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
				{items.map((it, i) => {
					const p = pop(now, it.at, fps, 13, 260);
					return (
						<div key={it.text} style={{position: 'relative', display: 'inline-block', marginBottom: 8, opacity: now >= it.at ? 1 : 0}}>
							<div style={{transform: `translateX(${(1 - p) * -200}px)`}}>
								<Giant text={it.text} size={128} style={{color: strike > 0 ? '#8C8C95' : colors.white}} />
							</div>
							<div
								style={{
									position: 'absolute',
									left: -10,
									top: '50%',
									height: 16,
									width: `${interpolate(strike, [i * 0.2, i * 0.2 + 0.6], [0, 106], clamp)}%`,
									background: colors.redGlow,
									borderRadius: 8,
									transform: 'rotate(-4deg)',
									boxShadow: `0 0 20px ${colors.red}`,
								}}
							/>
						</div>
					);
				})}
			</div>
			{now >= beat.finalAt ? (
				<div style={{position: 'absolute', left: PAD, right: PAD, top: 780, transform: `scale(${1.8 - 0.8 * fin}) rotate(-2deg)`, transformOrigin: 'left center'}}>
					<Eyebrow size={34}>{beat.finalEyebrow ?? 'Bas chahiye'}</Eyebrow>
					<Giant text={beat.final} size={260} red />
				</div>
			) : null}
		</AbsoluteFill>
	);
};

/** Logo + wordmark reveal. */
export const Brand: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const w = pop(now, start + 0.25, fps, 12, 200);
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 70, top: -150}}>
			<LogoMark size={380} drawStart={Math.round(start * fps)} />
			<div style={{transform: `scale(${0.8 + 0.2 * w})`, opacity: w}}>
				<Wordmark fontSize={76} />
			</div>
			{beat.tagline ? (
				<div style={{opacity: ramp(now, start + 0.5, 0.3)}}>
					<Eyebrow size={32} color={colors.white}>
						{beat.tagline}
					</Eyebrow>
				</div>
			) : null}
		</AbsoluteFill>
	);
};

/** Grid of faces popping in fast. */
export const Faces: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const photos = beat.photos as string[];
	const step: number = beat.interval ?? 0.12;
	const size = 270;
	return (
		<AbsoluteFill style={{padding: `300px ${PAD - 20}px 0`}}>
			<div style={{opacity: ramp(now, start, 0.2)}}>
				<Eyebrow size={32}>{beat.eyebrow}</Eyebrow>
			</div>
			<div style={{marginTop: 34, display: 'grid', gridTemplateColumns: `repeat(3, ${size}px)`, gap: 26, justifyContent: 'center'}}>
				{photos.map((ph, i) => {
					const p = pop(now, start + 0.1 + i * step, fps, 11, 260);
					return (
						<Img
							key={ph}
							src={src(ph)}
							style={{
								width: size,
								height: size,
								objectFit: 'cover',
								borderRadius: '50%',
								border: `6px solid ${i % 3 === 1 ? colors.redGlow : 'rgba(255,255,255,0.9)'}`,
								transform: `scale(${p}) rotate(${(1 - p) * 20}deg)`,
								boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
							}}
						/>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/** DM-style bubbles: someone stuck → a mentor replies. */
export const Chat: React.FC<SceneProps> = ({now, beat, fps}) => {
	const msgs = beat.messages as {text: string; at: number; me?: boolean; name?: string}[];
	return (
		<AbsoluteFill style={{padding: `380px ${PAD}px 0`, display: 'flex', flexDirection: 'column', gap: 34}}>
			{msgs.map((m) => {
				const p = pop(now, m.at, fps, 12, 240);
				return (
					<div
						key={m.text}
						style={{
							alignSelf: m.me ? 'flex-start' : 'flex-end',
							maxWidth: 760,
							opacity: now >= m.at ? 1 : 0,
							transform: `scale(${0.6 + 0.4 * p})`,
							transformOrigin: m.me ? 'left bottom' : 'right bottom',
						}}
					>
						{m.name ? (
							<div style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: 28, color: colors.grey, marginBottom: 10, textAlign: m.me ? 'left' : 'right'}}>
								{m.name}
							</div>
						) : null}
						<div
							style={{
								background: m.me ? 'rgba(255,255,255,0.12)' : colors.red,
								border: m.me ? '2px solid rgba(255,255,255,0.18)' : 'none',
								color: colors.white,
								fontFamily: fonts.sans,
								fontWeight: 800,
								fontSize: 62,
								lineHeight: 1.15,
								padding: '30px 40px 34px',
								borderRadius: 44,
								borderBottomLeftRadius: m.me ? 10 : 44,
								borderBottomRightRadius: m.me ? 44 : 10,
								boxShadow: m.me ? 'none' : '0 20px 60px rgba(200,16,46,0.45)',
							}}
						>
							{m.text}
						</div>
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

/** Posters fly in as a messy stack while labels slam on the beat. */
export const Posters: React.FC<SceneProps> = ({now, beat, fps}) => {
	const cards = beat.cards as {photo: string; at: number}[];
	const words = beat.words as {text: string; at: number}[];
	const rot = [-9, 7, -4, 10];
	const off = [-150, 140, -60, 110];
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{alignItems: 'center', top: 300}}>
				{cards.map((c, i) => {
					const p = pop(now, c.at, fps, 13, 200);
					return (
						<Img
							key={c.photo}
							src={src(c.photo)}
							style={{
								position: 'absolute',
								width: 560,
								borderRadius: 30,
								border: '6px solid #fff',
								boxShadow: '0 40px 100px rgba(0,0,0,0.7)',
								opacity: now >= c.at ? 1 : 0,
								transform: `translate(${off[i % 4] + (1 - p) * 900 * (i % 2 ? 1 : -1)}px, ${i * 30}px) rotate(${rot[i % 4] + (1 - p) * 30}deg)`,
							}}
						/>
					);
				})}
			</AbsoluteFill>
			<AbsoluteFill style={{padding: `0 ${PAD}px`, top: 300, display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start'}}>
				{words.map((w, i) => {
					const p = pop(now, w.at, fps, 12, 280);
					return (
						<div
							key={w.text}
							style={{
								marginTop: i === 0 ? 0 : 0,
								opacity: now >= w.at ? 1 : 0,
								transform: `scale(${1.5 - 0.5 * p}) rotate(${i % 2 ? 2 : -2}deg)`,
								transformOrigin: 'left center',
								background: i % 2 ? colors.white : colors.red,
								color: i % 2 ? colors.black : colors.white,
								fontFamily: fonts.sans,
								fontWeight: 900,
								fontSize: 96,
								letterSpacing: '-0.03em',
								padding: '6px 30px 16px',
								borderRadius: 18,
								boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
								zIndex: 2,
							}}
						>
							{w.text}
						</div>
					);
				})}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** Real event photo, Ken Burns, with a counter running up. */
export const Counter: React.FC<SceneProps> = ({now, start, end, beat, fps}) => {
	const kb = interpolate(now, [start, end], [1.05, 1.2], clamp);
	const t = interpolate(now, [start + 0.1, beat.at + 0.25], [0, 1], clamp);
	const target: number = beat.value;
	const shown = Math.round(target * (1 - Math.pow(1 - t, 3)));
	const label = pop(now, beat.labelAt ?? beat.at + 0.3, fps, 12, 220);
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{overflow: 'hidden'}}>
				<Img
					src={src(beat.photo)}
					style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${kb})`, filter: 'brightness(0.5) saturate(0.9)'}}
				/>
				<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,10,14,0.2) 0%, rgba(10,10,14,0.35) 40%, rgba(10,10,14,0.9) 75%)'}} />
			</AbsoluteFill>
			<AbsoluteFill style={{padding: `360px ${PAD}px 0`}}>
				<Giant text={`${shown}${beat.suffix ?? '+'}`} size={330} red />
				<div style={{marginTop: 20, opacity: label, transform: `translateY(${(1 - label) * 30}px)`}}>
					<Giant text={beat.label} size={92} />
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** City names raining in. */
export const Cities: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const cities = beat.cities as string[];
	const from: number = beat.from ?? start + 0.2;
	const step: number = beat.interval ?? 0.09;
	const title = pop(now, beat.titleAt ?? start, fps, 12, 220);
	return (
		<AbsoluteFill style={{padding: `320px ${PAD - 20}px 0`}}>
			<div style={{transform: `scale(${0.8 + 0.2 * title})`, opacity: title, transformOrigin: 'left center'}}>
				<Giant text={beat.title} size={120} />
			</div>
			<div style={{marginTop: 36, display: 'flex', flexWrap: 'wrap', gap: 14}}>
				{cities.map((c, i) => {
					const at = from + i * step;
					const p = pop(now, at, fps, 12, 300);
					return (
						<div
							key={c}
							style={{
								opacity: now >= at ? 1 : 0,
								transform: `translateY(${(1 - p) * -120}px) scale(${0.7 + 0.3 * p})`,
								background: i === 0 ? colors.red : colors.white,
								color: i === 0 ? colors.white : colors.black,
								fontFamily: fonts.sans,
								fontWeight: 800,
								fontSize: 40,
								padding: '12px 26px 16px',
								borderRadius: 999,
							}}
						>
							{c}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

/** Follow button gets tapped, then a comment types itself. Loops back to the opener. */
export const Follow: React.FC<SceneProps> = ({now, start, beat, fps}) => {
	const card = pop(now, start, fps, 12, 200);
	const followed = now >= beat.tapAt;
	const tapT = now - beat.tapAt;
	const pressed = tapT >= 0 && tapT < 0.15 ? 0.92 : 1;
	const text: string = beat.comment;
	const n = Math.floor(interpolate(now, [beat.from, beat.to], [0, text.length], clamp));
	const caret = Math.floor(now * 2.5) % 2 === 0;
	const commentIn = pop(now, beat.from - 0.15, fps, 12, 200);
	return (
		<AbsoluteFill style={{padding: `330px ${PAD}px 0`}}>
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					gap: 30,
					background: 'rgba(255,255,255,0.07)',
					border: '2px solid rgba(255,255,255,0.14)',
					borderRadius: 40,
					padding: '34px 36px',
					transform: `translateY(${(1 - card) * 100}px)`,
					opacity: card,
				}}
			>
				<div style={{width: 130, height: 130, minWidth: 130, borderRadius: 65, background: colors.black, border: `4px solid ${colors.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<LogoMark size={90} animate={false} glow={false} />
				</div>
				<div style={{flex: 1}}>
					<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 46, color: colors.white}}>{beat.handle}</div>
					<div style={{fontFamily: fonts.sans, fontWeight: 600, fontSize: 30, color: '#B5B5BE', marginTop: 6}}>{beat.bio}</div>
				</div>
				<div
					style={{
						transform: `scale(${pressed})`,
						background: followed ? 'rgba(255,255,255,0.14)' : colors.red,
						color: colors.white,
						fontFamily: fonts.sans,
						fontWeight: 900,
						fontSize: 40,
						padding: '22px 34px',
						borderRadius: 22,
						minWidth: 230,
						textAlign: 'center',
					}}
				>
					{followed ? 'Following' : 'Follow'}
				</div>
			</div>
			{now >= beat.from - 0.15 ? (
				<div
					style={{
						marginTop: 60,
						background: colors.paper,
						borderRadius: 40,
						padding: '36px 40px',
						display: 'flex',
						gap: 26,
						alignItems: 'flex-start',
						transform: `translateY(${(1 - commentIn) * 80}px) rotate(-1.5deg)`,
						opacity: commentIn,
						boxShadow: '0 40px 120px rgba(0,0,0,0.55)',
					}}
				>
					<div style={{width: 84, height: 84, minWidth: 84, borderRadius: 42, background: `linear-gradient(135deg, ${colors.redGlow}, #7A0A1C)`}} />
					<div style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: 52, lineHeight: 1.2, color: colors.black}}>
						<span style={{color: colors.red, fontWeight: 900}}>@{beat.tagName} </span>
						{text.slice(0, n)}
						<span style={{opacity: caret ? 1 : 0, color: colors.red}}>|</span>
					</div>
				</div>
			) : null}
		</AbsoluteFill>
	);
};

export const HYPE_SCENES: Record<string, React.FC<SceneProps>> = {
	flash: Flash,
	slam: Slam,
	zero: Zero,
	needs: Needs,
	brand: Brand,
	faces: Faces,
	chat: Chat,
	posters: Posters,
	counter: Counter,
	cities: Cities,
	follow: Follow,
};
