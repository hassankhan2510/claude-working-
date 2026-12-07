import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {colors, fonts} from '../brand';
import {LogoMark} from '../components/LogoMark';

// ---------------------------------------------------------------------------
// Speaker thank-you poster (4:5, 1080x1350). Premium editorial style: warm
// paper, black serif headline, Cohort Zero red as the only accent, the session
// screenshot as a framed card with a soft shadow.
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
	eyebrow: 'Session recap',
	sub: 'for showing our builders how knowledge work is splitting in two, and where humans still win.',
	screenshot: 'photos/session-saad-siddique-crop.jpg',
	statValue: '87+',
	statLabel: 'builders joined live',
	footer: 'The fastest-growing ecosystem of Pakistani founders & builders',
};

const PAPER = '#F6F3EE';
const INK = '#111114';
const MUTED = '#6B6A72';
const RULE = 'rgba(17,17,20,0.12)';

export const ThankYouPoster: React.FC<ThankYouPosterProps> = (p) => {
	const shotW = 952;
	const shotH = Math.round((shotW * 714) / 1450);
	const shotTop = 584;
	return (
		<AbsoluteFill style={{background: PAPER, fontFamily: fonts.sans, color: INK, overflow: 'hidden'}}>
			{/* soft light + a large faint brand ring in the corner */}
			<AbsoluteFill
				style={{
					background: [
						'radial-gradient(700px 520px at 100% 0%, rgba(200,16,46,0.07), transparent 70%)',
						'radial-gradient(900px 700px at 0% 100%, rgba(17,17,20,0.05), transparent 70%)',
					].join(','),
				}}
			/>
			<svg width={1080} height={1350} style={{position: 'absolute', inset: 0}}>
				<circle
					cx={1000}
					cy={170}
					r={250}
					fill="none"
					stroke={colors.red}
					strokeOpacity={0.05}
					strokeWidth={56}
					strokeLinecap="round"
					strokeDasharray={`${(291 / 360) * 2 * Math.PI * 250} ${2 * Math.PI * 250}`}
					transform="rotate(-105 1000 170)"
				/>
			</svg>

			{/* top bar */}
			<div style={{position: 'absolute', top: 64, left: 64, right: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
					<LogoMark size={42} animate={false} glow={false} />
					<span style={{fontWeight: 700, fontSize: 27, letterSpacing: '-0.02em'}}>Cohort Zero</span>
				</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
					<span style={{width: 44, height: 1.5, background: colors.red}} />
					<span style={{fontSize: 16, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: colors.red}}>{p.eyebrow}</span>
				</div>
			</div>

			{/* headline */}
			<div style={{position: 'absolute', top: 158, left: 64, right: 64}}>
				<div style={{fontFamily: fonts.serif, fontSize: 116, lineHeight: 0.95, letterSpacing: '-0.025em'}}>Thank you,</div>
				<div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 116, lineHeight: 1.0, letterSpacing: '-0.025em', color: colors.red}}>
					{p.speaker}.
				</div>

				{/* role, with the company highlighted */}
				<div style={{marginTop: 22, display: 'flex', alignItems: 'baseline', gap: 12, fontSize: 27}}>
					<span style={{color: MUTED}}>{p.role}</span>
					<span style={{color: MUTED}}>@</span>
					<span style={{position: 'relative', fontWeight: 800, letterSpacing: '-0.01em', color: INK}}>
						<span
							style={{
								position: 'absolute',
								left: -6,
								right: -6,
								bottom: 2,
								height: 13,
								background: colors.red,
								opacity: 0.22,
								borderRadius: 3,
							}}
						/>
						<span style={{position: 'relative'}}>{p.company}</span>
					</span>
				</div>

				<div style={{marginTop: 18, fontSize: 26, lineHeight: 1.45, color: MUTED, maxWidth: 900}}>{p.sub}</div>
			</div>

			{/* screenshot card */}
			<div style={{position: 'absolute', top: shotTop, left: (1080 - shotW) / 2, width: shotW, height: shotH}}>
				<div
					style={{
						position: 'absolute',
						inset: -12,
						borderRadius: 26,
						background: '#fff',
						boxShadow: '0 40px 80px -20px rgba(17,17,20,0.35), 0 12px 28px rgba(17,17,20,0.10), 0 0 0 1px rgba(17,17,20,0.06)',
					}}
				/>
				<Img src={staticFile(p.screenshot)} style={{position: 'absolute', inset: 0, width: shotW, height: shotH, borderRadius: 16, objectFit: 'cover'}} />
				<div
					style={{
						position: 'absolute',
						top: -30,
						left: 30,
						display: 'flex',
						alignItems: 'center',
						gap: 10,
						padding: '9px 18px',
						borderRadius: 999,
						background: colors.red,
						color: '#fff',
						fontSize: 15,
						fontWeight: 700,
						letterSpacing: '0.18em',
						boxShadow: '0 8px 20px rgba(200,16,46,0.35)',
					}}
				>
					<span style={{width: 8, height: 8, borderRadius: 8, background: '#fff'}} />
					LIVE SESSION
				</div>
			</div>

			{/* stat + takeaway */}
			<div style={{position: 'absolute', top: shotTop + shotH + 56, left: 64, right: 64, display: 'flex', alignItems: 'center', gap: 44}}>
				<div style={{flexShrink: 0}}>
					<div style={{fontWeight: 800, fontSize: 92, lineHeight: 0.9, letterSpacing: '-0.045em'}}>
						{p.statValue.replace('+', '')}
						<span style={{color: colors.red}}>+</span>
					</div>
					<div style={{marginTop: 10, fontSize: 17, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: MUTED}}>{p.statLabel}</div>
				</div>
				<div style={{width: 1.5, alignSelf: 'stretch', background: RULE}} />
				<div style={{fontFamily: fonts.serif, fontSize: 42, lineHeight: 1.14}}>
					Judgment stays <span style={{fontStyle: 'italic', color: colors.red}}>human.</span>
					<br />
					Execution scales with <span style={{fontStyle: 'italic', color: colors.red}}>agents.</span>
				</div>
			</div>

			{/* footer */}
			<div style={{position: 'absolute', bottom: 44, left: 64, right: 64}}>
				<div style={{height: 1, background: RULE, marginBottom: 20}} />
				<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 17, color: MUTED, letterSpacing: '0.02em'}}>
					<span>{p.footer}</span>
					<span style={{fontWeight: 700, color: INK, letterSpacing: '0.16em', textTransform: 'uppercase', fontSize: 14}}>Cohort Zero</span>
				</div>
			</div>
		</AbsoluteFill>
	);
};
