import React from 'react';
import {AbsoluteFill, Img, random, staticFile} from 'remotion';
import {colors, fonts} from '../brand';
import {LogoMark} from '../components/LogoMark';

// ---------------------------------------------------------------------------
// Speaker thank-you poster (4:5, 1080x1350). "Night sky" theme that picks up
// the speaker's slide: deep indigo space, a starfield, orbit lines with a
// comet, and the slide's gold (judgment) and teal (execution) accents next to
// the Cohort Zero red.
// ---------------------------------------------------------------------------

export type ThankYouPosterProps = {
	speaker: string;
	role: string;
	company: string;
	eyebrow: string;
	sub: string;
	screenshot: string;
	statValue: string;
	statLabel: string;
	footer: string;
};

export const thankYouPosterDefaults: ThankYouPosterProps = {
	speaker: 'Saad Siddique',
	role: 'Enterprise AI Transformation',
	company: 'Microsoft',
	eyebrow: 'Live session · Thank you',
	sub: 'for showing our builders how knowledge work is splitting in two, and where humans still win.',
	screenshot: 'photos/session-saad-siddique-crop.jpg',
	statValue: '87+',
	statLabel: 'builders joined live',
	footer: 'The fastest-growing ecosystem of Pakistani founders & builders',
};

const GOLD = '#F4C35A';
const TEAL = '#3FD6DC';
const INK = '#05061A';
const SOFT = '#B7BCD9';

const Stars: React.FC = () => {
	const stars = Array.from({length: 170}, (_, i) => {
		const x = random(`x${i}`) * 1080;
		const y = random(`y${i}`) * 1350;
		const big = random(`b${i}`) > 0.93;
		const r = big ? 1.6 + random(`r${i}`) * 1.2 : 0.5 + random(`r${i}`) * 0.9;
		const inText = (y > 150 && y < 580 && x < 980) || (y > 1080 && y < 1320);
		const o = (0.25 + random(`o${i}`) * 0.65) * (inText ? 0.35 : 1);
		return {x, y, r, o, big: big && !inText};
	});
	return (
		<svg width={1080} height={1350} style={{position: 'absolute', inset: 0}}>
			{stars.map((s, i) => (
				<g key={i}>
					<circle cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
					{s.big ? (
						<>
							<line x1={s.x - 7} y1={s.y} x2={s.x + 7} y2={s.y} stroke="#fff" strokeWidth={0.6} opacity={s.o * 0.7} />
							<line x1={s.x} y1={s.y - 7} x2={s.x} y2={s.y + 7} stroke="#fff" strokeWidth={0.6} opacity={s.o * 0.7} />
						</>
					) : null}
				</g>
			))}
		</svg>
	);
};

/** Big tilted orbits behind the headline, with a comet riding one of them. */
const Orbits: React.FC = () => (
	<svg width={1080} height={1350} viewBox="0 0 1080 1350" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
		<defs>
			<linearGradient id="orbitA" x1="0" y1="0" x2="1" y2="0">
				<stop offset="0" stopColor={TEAL} stopOpacity="0" />
				<stop offset="0.55" stopColor={TEAL} stopOpacity="0.32" />
				<stop offset="1" stopColor={GOLD} stopOpacity="0.15" />
			</linearGradient>
			<linearGradient id="orbitB" x1="1" y1="0" x2="0" y2="0">
				<stop offset="0" stopColor={colors.redGlow} stopOpacity="0" />
				<stop offset="0.6" stopColor={colors.redGlow} stopOpacity="0.26" />
				<stop offset="1" stopColor={colors.redGlow} stopOpacity="0" />
			</linearGradient>
			<radialGradient id="comet" cx="50%" cy="50%" r="50%">
				<stop offset="0" stopColor="#fff" />
				<stop offset="0.35" stopColor={TEAL} />
				<stop offset="1" stopColor={TEAL} stopOpacity="0" />
			</radialGradient>
			<linearGradient id="tail" x1="0" y1="0" x2="1" y2="0">
				<stop offset="0" stopColor={TEAL} stopOpacity="0" />
				<stop offset="1" stopColor={TEAL} stopOpacity="0.9" />
			</linearGradient>
		</defs>
		<g transform="rotate(-14 540 330)">
			<ellipse cx={540} cy={330} rx={640} ry={210} fill="none" stroke="url(#orbitA)" strokeWidth={1.6} />
			<ellipse cx={540} cy={330} rx={780} ry={290} fill="none" stroke="url(#orbitB)" strokeWidth={1.2} />
		</g>
		{/* comet on the inner orbit, top right */}
		<path d="M 700 440 Q 860 430 990 392" fill="none" stroke="url(#tail)" strokeWidth={2.4} strokeLinecap="round" />
		<circle cx={994} cy={390} r={16} fill="url(#comet)" />
		<circle cx={994} cy={390} r={4.5} fill="#fff" />
	</svg>
);

export const ThankYouPoster: React.FC<ThankYouPosterProps> = (p) => {
	const shotW = 920;
	const shotTop = 606;
	const shotH = Math.round((shotW * 714) / 1450);
	return (
		<AbsoluteFill style={{background: INK, fontFamily: fonts.sans, color: '#fff', overflow: 'hidden'}}>
			{/* sky: nebula glows */}
			<AbsoluteFill
				style={{
					background: [
						'radial-gradient(900px 600px at 85% 8%, rgba(63,214,220,0.16), transparent 60%)',
						'radial-gradient(800px 700px at 8% 30%, rgba(98,72,214,0.30), transparent 62%)',
						'radial-gradient(900px 520px at 50% 74%, rgba(40,52,150,0.45), transparent 65%)',
						'radial-gradient(700px 400px at 90% 100%, rgba(200,16,46,0.22), transparent 70%)',
						'linear-gradient(180deg, #0A0C2E 0%, #070823 45%, #04051A 100%)',
					].join(','),
				}}
			/>
			<Stars />
			<Orbits />

			{/* top bar */}
			<div style={{position: 'absolute', top: 64, left: 64, right: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
					<LogoMark size={44} animate={false} />
					<span style={{fontWeight: 700, fontSize: 28, letterSpacing: '-0.02em'}}>Cohort Zero</span>
				</div>
				<div
					style={{
						fontSize: 17,
						fontWeight: 600,
						letterSpacing: '0.2em',
						textTransform: 'uppercase',
						color: TEAL,
						padding: '10px 18px',
						border: `1px solid ${TEAL}55`,
						borderRadius: 999,
						background: 'rgba(63,214,220,0.06)',
					}}
				>
					{p.eyebrow}
				</div>
			</div>

			{/* headline */}
			<div style={{position: 'absolute', top: 160, left: 64, right: 64}}>
				<div style={{fontFamily: fonts.serif, fontSize: 112, lineHeight: 0.92, letterSpacing: '-0.02em'}}>Thank you,</div>
				<div
					style={{
						fontFamily: fonts.serif,
						fontStyle: 'italic',
						fontSize: 112,
						lineHeight: 1.02,
						letterSpacing: '-0.02em',
						background: `linear-gradient(90deg, ${GOLD} 0%, #FFE3A3 38%, ${TEAL} 100%)`,
						WebkitBackgroundClip: 'text',
						backgroundClip: 'text',
						color: 'transparent',
						paddingBottom: 8,
					}}
				>
					{p.speaker}.
				</div>
				{/* role badge: company highlighted */}
				<div
					style={{
						marginTop: 14,
						display: 'inline-flex',
						alignItems: 'center',
						gap: 14,
						padding: '11px 22px 11px 16px',
						borderRadius: 999,
						background: 'linear-gradient(90deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))',
						border: '1px solid rgba(255,255,255,0.22)',
						boxShadow: '0 8px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.12)',
						fontSize: 24,
					}}
				>
					<span style={{display: 'grid', gridTemplateColumns: '12px 12px', gap: 2.5}}>
						{['#F25022', '#7FBA00', '#00A4EF', '#FFB900'].map((c) => (
							<span key={c} style={{width: 12, height: 12, background: c}} />
						))}
					</span>
					<span style={{color: SOFT}}>{p.role}</span>
					<span style={{color: '#fff', fontWeight: 800, letterSpacing: '-0.01em'}}>
						<span style={{color: SOFT, fontWeight: 500}}>@ </span>
						{p.company}
					</span>
				</div>
				<div style={{marginTop: 20, fontSize: 27, lineHeight: 1.4, color: SOFT, maxWidth: 900}}>{p.sub}</div>
			</div>

			{/* screenshot in a glowing frame */}
			<div style={{position: 'absolute', top: shotTop, left: (1080 - shotW) / 2, width: shotW, height: shotH}}>
				<div
					style={{
						position: 'absolute',
						inset: -40,
						background: `radial-gradient(closest-side, rgba(63,214,220,0.28), rgba(98,72,214,0.18) 55%, transparent)`,
						filter: 'blur(20px)',
					}}
				/>
				<div
					style={{
						position: 'absolute',
						inset: -2,
						borderRadius: 26,
						background: `linear-gradient(135deg, ${TEAL}, rgba(255,255,255,0.12) 40%, rgba(255,255,255,0.08) 60%, ${GOLD})`,
					}}
				/>
				<Img
					src={staticFile(p.screenshot)}
					style={{position: 'absolute', inset: 0, width: shotW, height: shotH, borderRadius: 24, objectFit: 'cover', boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}
				/>
				{/* live tag */}
				<div
					style={{
						position: 'absolute',
						top: -18,
						left: 28,
						display: 'flex',
						alignItems: 'center',
						gap: 10,
						padding: '8px 16px',
						borderRadius: 999,
						background: colors.red,
						fontSize: 16,
						fontWeight: 700,
						letterSpacing: '0.16em',
						boxShadow: `0 6px 24px ${colors.red}88`,
					}}
				>
					<span style={{width: 9, height: 9, borderRadius: 9, background: '#fff'}} />
					LIVE
				</div>
			</div>

			{/* stat + takeaway */}
			<div style={{position: 'absolute', top: shotTop + shotH + 46, left: 64, right: 64, display: 'flex', alignItems: 'center', gap: 40}}>
				<div style={{flexShrink: 0}}>
					<div
						style={{
							fontWeight: 800,
							fontSize: 96,
							lineHeight: 0.9,
							letterSpacing: '-0.04em',
							background: `linear-gradient(180deg, #FFFFFF 0%, ${GOLD} 100%)`,
							WebkitBackgroundClip: 'text',
							backgroundClip: 'text',
							color: 'transparent',
						}}
					>
						{p.statValue}
					</div>
					<div style={{marginTop: 10, fontSize: 20, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: SOFT}}>{p.statLabel}</div>
				</div>
				<div style={{width: 1.5, alignSelf: 'stretch', background: `linear-gradient(180deg, transparent, ${TEAL}, transparent)`}} />
				<div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 44, lineHeight: 1.12, color: '#fff'}}>
					<span style={{color: GOLD}}>Judgment</span> stays human.
					<br />
					<span style={{color: TEAL}}>Execution</span> scales with agents.
				</div>
			</div>

			{/* footer */}
			<div
				style={{
					position: 'absolute',
					bottom: 44,
					left: 64,
					right: 64,
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center',
					fontSize: 18,
					color: '#8D92B8',
					letterSpacing: '0.04em',
				}}
			>
				<span>{p.footer}</span>
				<span style={{display: 'flex', gap: 8}}>
					<span style={{width: 8, height: 8, borderRadius: 8, background: colors.redGlow}} />
					<span style={{width: 8, height: 8, borderRadius: 8, background: GOLD}} />
					<span style={{width: 8, height: 8, borderRadius: 8, background: TEAL}} />
				</span>
			</div>
		</AbsoluteFill>
	);
};
