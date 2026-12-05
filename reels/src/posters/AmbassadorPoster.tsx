import React from 'react';
import {AbsoluteFill} from 'remotion';
import {colors, fonts} from '../brand';
import {LogoMark} from '../components/LogoMark';

// ---------------------------------------------------------------------------
// Campus ambassador recruitment poster (4:5, 1080x1350). Rendered as a still:
//   npx remotion still src/index.ts AmbassadorPoster out.png
// Everything printed on it comes from props, so the same layout works for any
// city.
// ---------------------------------------------------------------------------

export const POSTER_4x5 = {width: 1080, height: 1350, fps: 30, durationInFrames: 1} as const;

export type AmbassadorPosterProps = {
	city: string;
	region: string;
	path: string[];
	highlights: {title: string; sub: string}[];
	apply: string;
	applySub: string;
	proof: string[];
};

export const ambassadorPosterDefaults: AmbassadorPosterProps = {
	city: 'Peshawar',
	region: 'Khyber Pakhtunkhwa',
	path: ['Ambassador', 'Campus Director', 'Regional Lead'],
	highlights: [
		{title: 'Be the first.', sub: 'Peshawar’s founding team'},
		{title: 'Bring it home.', sub: 'Origin & AU BIC on your campus'},
	],
	apply: 'Apply now',
	applySub: 'DM @cohort_zero · link in bio',
	proof: ['100+ live participants', '6 free sessions', 'Ambassadors across Pakistan'],
};

const PAD = 72;
const W = 'rgba(255,255,255,';

const Pin: React.FC<{size?: number}> = ({size = 64}) => (
	<svg width={size} height={size * 1.25} viewBox="0 0 48 60">
		<path d="M24 58 C24 58 4 36 4 22 A20 20 0 0 1 44 22 C44 36 24 58 24 58 Z" fill={colors.red} />
		<circle cx={24} cy={22} r={8} fill="#fff" />
	</svg>
);

/** The "this could be you" ambassador ID card on a lanyard. */
const IdCard: React.FC<{city: string}> = ({city}) => (
	<div style={{position: 'relative', width: 292, transform: 'rotate(4deg)', transformOrigin: 'top center'}}>
		{/* lanyard */}
		<div style={{position: 'absolute', left: 124, top: -70, width: 44, height: 80, background: `repeating-linear-gradient(180deg, ${colors.red} 0 60px, #a00d25 60px 64px)`, borderRadius: 4}} />
		<div style={{position: 'absolute', left: 127, top: -14, width: 38, height: 34, borderRadius: 8, background: '#C9C9D1', border: '4px solid #8A8A93'}} />
		<div
			style={{
				marginTop: 14,
				background: colors.paper,
				borderRadius: 26,
				overflow: 'hidden',
				boxShadow: '0 40px 90px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.2)',
			}}
		>
			<div style={{background: colors.red, padding: '28px 20px 18px', display: 'flex', alignItems: 'center', gap: 10}}>
				<LogoMark size={34} animate={false} glow={false} color="#fff" />
				<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: 19, letterSpacing: '0.16em', color: '#fff'}}>COHORT ZERO</div>
			</div>
			<div style={{padding: '20px 20px 22px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
				<div
					style={{
						width: 108,
						height: 108,
						borderRadius: '50%',
						background: '#E7E5E0',
						border: `5px dashed ${colors.red}`,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontFamily: fonts.serif,
						fontSize: 76,
						color: colors.red,
						lineHeight: 1,
					}}
				>
					?
				</div>
				<div style={{marginTop: 12, fontFamily: fonts.serif, fontSize: 42, color: colors.black, lineHeight: 1}}>Your name</div>
				<div style={{marginTop: 12, fontFamily: fonts.sans, fontWeight: 800, fontSize: 15, letterSpacing: '0.14em', whiteSpace: 'nowrap', color: '#fff', background: colors.black, borderRadius: 999, padding: '8px 14px'}}>
					CAMPUS AMBASSADOR
				</div>
				<div style={{marginTop: 10, fontFamily: fonts.sans, fontWeight: 600, fontSize: 17, whiteSpace: 'nowrap', color: '#6B6B73'}}>Your university · {city}</div>
				<div style={{marginTop: 12, display: 'flex', gap: 3, height: 26}}>
					{[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 2, 2, 1].map((w, i) => (
						<div key={i} style={{width: w * 2.4, background: colors.black, opacity: 0.85}} />
					))}
				</div>
			</div>
		</div>
	</div>
);

export const AmbassadorPoster: React.FC<AmbassadorPosterProps> = (p) => (
	<AbsoluteFill style={{background: colors.black, overflow: 'hidden', fontFamily: fonts.sans}}>
		{/* glow + brand ring */}
		<AbsoluteFill style={{background: 'radial-gradient(circle at 88% 8%, rgba(200,16,46,0.6) 0%, rgba(200,16,46,0.16) 30%, rgba(10,10,14,0) 58%)'}} />
		<AbsoluteFill style={{background: 'radial-gradient(circle at 0% 100%, rgba(200,16,46,0.28) 0%, rgba(10,10,14,0) 45%)'}} />
		<svg width={1080} height={1350} style={{position: 'absolute', inset: 0}}>
			<circle cx={130} cy={1160} r={660} fill="none" stroke={`${W}0.045)`} strokeWidth={80} strokeLinecap="round" strokeDasharray="2300 9000" transform="rotate(-140 130 1160)" />
		</svg>

		{/* header */}
		<div style={{position: 'absolute', top: 64, left: PAD, right: PAD, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
			<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
				<LogoMark size={50} animate={false} />
				<div style={{fontWeight: 800, fontSize: 25, letterSpacing: '0.18em', color: '#fff'}}>
					COHORT <span style={{color: colors.redGlow}}>ZERO</span>
				</div>
			</div>
			<div style={{display: 'flex', alignItems: 'center', gap: 12, background: colors.red, borderRadius: 999, padding: '12px 24px', fontWeight: 800, fontSize: 22, letterSpacing: '0.16em', whiteSpace: 'nowrap', color: '#fff', boxShadow: '0 10px 40px rgba(200,16,46,0.5)'}}>
				<div style={{width: 12, height: 12, borderRadius: 6, background: '#fff'}} />
				NOW RECRUITING
			</div>
		</div>

		{/* headline */}
		<div style={{position: 'absolute', top: 168, left: PAD, right: PAD}}>
			<div style={{fontFamily: fonts.serif, fontSize: 66, lineHeight: 1, color: '#fff'}}>
				Cohort Zero is <span style={{fontStyle: 'italic'}}>coming to</span>
			</div>
			<div style={{display: 'flex', alignItems: 'flex-end', gap: 18, marginTop: 6}}>
				<div style={{fontWeight: 900, fontSize: 156, lineHeight: 0.92, letterSpacing: '-0.05em', color: colors.redGlow, textShadow: '0 0 60px rgba(251,48,68,0.35)'}}>
					{p.city.toUpperCase()}
				</div>
				<div style={{paddingBottom: 14}}>
					<Pin size={50} />
				</div>
			</div>
			<div style={{marginTop: 14, fontWeight: 700, fontSize: 24, letterSpacing: '0.2em', color: `${W}0.55)`}}>{p.region.toUpperCase()} · NEW CITY</div>
		</div>

		{/* left: the role */}
		<div style={{position: 'absolute', top: 500, left: PAD, width: 600}}>
			<div style={{fontWeight: 600, fontSize: 36, color: `${W}0.8)`}}>We’re looking for</div>
			<div style={{fontFamily: fonts.serif, fontSize: 104, lineHeight: 0.92, color: '#fff', marginTop: 6}}>
				Campus
				<br />
				Ambassadors<span style={{color: colors.redGlow}}>.</span>
			</div>
			<div style={{marginTop: 22, fontWeight: 500, fontSize: 27, lineHeight: 1.35, color: `${W}0.72)`, maxWidth: 560}}>
				Be the face of Pakistan’s fastest-growing founder community on your campus.
			</div>
		</div>

		{/* right: ID card */}
		<div style={{position: 'absolute', top: 500, right: 70}}>
			<IdCard city={p.city} />
			<div style={{position: 'absolute', left: -112, top: -70, whiteSpace: 'nowrap', fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 38, color: '#fff', transform: 'rotate(-5deg)'}}>
				this could be you
				<svg width={70} height={70} viewBox="0 0 70 70" style={{position: 'absolute', left: 30, top: 40}}>
					<path d="M6 4 C 4 30, 20 52, 52 60" fill="none" stroke={colors.redGlow} strokeWidth={4} strokeLinecap="round" />
					<path d="M40 50 L54 60 L42 70" fill="none" stroke={colors.redGlow} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			</div>
		</div>

		{/* growth path + highlights */}
		<div style={{position: 'absolute', top: 900, left: PAD, right: PAD}}>
			<div style={{fontWeight: 800, fontSize: 21, letterSpacing: '0.22em', color: colors.redGlow, marginBottom: 14}}>YOUR PATH</div>
			<div style={{display: 'flex', alignItems: 'center', gap: 10}}>
				{p.path.map((step, i) => {
					const last = i === p.path.length - 1;
					return (
						<React.Fragment key={step}>
							{i > 0 ? (
								<svg width={26} height={26} viewBox="0 0 24 24" style={{flexShrink: 0}}>
									<path d="M8 4l8 8-8 8" fill="none" stroke={colors.redGlow} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
								</svg>
							) : null}
							<div
								style={{
									flex: 1,
									background: last ? colors.red : colors.card,
									border: last ? 'none' : `1.5px solid ${W}0.1)`,
									borderRadius: 18,
									padding: '12px 16px 14px',
								}}
							>
								<div style={{fontWeight: 800, fontSize: 16, letterSpacing: '0.16em', color: last ? 'rgba(255,255,255,0.8)' : colors.redGlow}}>
									STEP {String(i + 1).padStart(2, '0')}
								</div>
								<div style={{fontWeight: 800, fontSize: 25, color: '#fff', marginTop: 4, whiteSpace: 'nowrap'}}>{step}</div>
							</div>
						</React.Fragment>
					);
				})}
			</div>
			<div style={{display: 'flex', gap: 12, marginTop: 14}}>
				{p.highlights.map((h) => (
					<div key={h.title} style={{flex: 1, display: 'flex', alignItems: 'center', gap: 14, borderTop: `2px solid ${colors.redGlow}`, paddingTop: 12}}>
						<div>
							<div style={{fontFamily: fonts.serif, fontSize: 38, lineHeight: 1, color: '#fff'}}>{h.title}</div>
							<div style={{fontWeight: 600, fontSize: 20, color: `${W}0.65)`, marginTop: 6, whiteSpace: 'nowrap'}}>{h.sub}</div>
						</div>
					</div>
				))}
			</div>
		</div>

		{/* CTA */}
		<div style={{position: 'absolute', left: PAD, right: PAD, top: 1142, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: colors.red, borderRadius: 26, padding: '22px 30px 24px 34px', boxShadow: '0 24px 60px rgba(200,16,46,0.45)'}}>
			<div>
				<div style={{fontWeight: 900, fontSize: 50, letterSpacing: '-0.02em', color: '#fff', lineHeight: 1}}>{p.apply}</div>
				<div style={{fontWeight: 700, fontSize: 25, color: 'rgba(255,255,255,0.88)', marginTop: 8}}>{p.applySub}</div>
			</div>
			<div style={{width: 84, height: 84, borderRadius: 42, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<svg width={40} height={40} viewBox="0 0 24 24">
					<path d="M5 12h13M12 5l7 7-7 7" fill="none" stroke={colors.red} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			</div>
		</div>

		{/* proof strip */}
		<div style={{position: 'absolute', left: PAD, right: PAD, bottom: 34, display: 'flex', justifyContent: 'center', gap: 14, fontWeight: 700, fontSize: 19, letterSpacing: '0.08em', color: `${W}0.5)`}}>
			{p.proof.map((x, i) => (
				<React.Fragment key={x}>
					{i > 0 ? <span style={{color: colors.redGlow}}>●</span> : null}
					<span>{x.toUpperCase()}</span>
				</React.Fragment>
			))}
		</div>
	</AbsoluteFill>
);
