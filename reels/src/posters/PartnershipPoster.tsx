import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {colors, fonts} from '../brand';
import {LogoMark} from '../components/LogoMark';

// ---------------------------------------------------------------------------
// Partnership announcement poster (4:5, 1080x1350). Dark and premium: two
// glowing rings, one per brand, overlapping in the middle; each brand's mark
// sits in its own ring.
// ---------------------------------------------------------------------------

export type PartnershipPosterProps = {
	partnerLogoOnDark: string;
	partnerColor: string;
	eyebrow: string;
	headlineTop: string;
	headlineAccent: string;
	sub: string;
	pillars: string[];
	footer: string;
};

export const partnershipPosterDefaults: PartnershipPosterProps = {
	partnerLogoOnDark: 'photos/partner-nexaura-logo-white.png',
	partnerColor: '#1D80FF',
	eyebrow: 'New partnership',
	headlineTop: 'Transforming Pakistan',
	headlineAccent: 'through AI.',
	sub: 'Cohort Zero and NexAura are joining forces to train, connect and open real opportunities for Pakistan’s builders.',
	pillars: ['AI training', 'Opportunities', 'Innovation'],
	footer: 'Cohort Zero × NexAura',
};

const BG = '#07070B';
const SOFT = '#A9A9B4';

/** Two overlapping rings, red (Cohort Zero) and blue (partner), with glow. */
const Rings: React.FC<{blue: string}> = ({blue}) => {
	const cx = 540;
	const cy = 230;
	const r = 210;
	const d = 150;
	return (
		<svg width={1080} height={460} viewBox="0 0 1080 460" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
			<defs>
				<filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
					<feGaussianBlur stdDeviation="14" />
				</filter>
				<clipPath id="leftRing">
					<circle cx={cx - d} cy={cy} r={r} />
				</clipPath>
				<radialGradient id="lens" cx="50%" cy="50%" r="50%">
					<stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
					<stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
				</radialGradient>
			</defs>
			{/* lens where the two rings overlap */}
			<circle cx={cx + d} cy={cy} r={r} fill="url(#lens)" clipPath="url(#leftRing)" />
			{/* glow layers */}
			<circle cx={cx - d} cy={cy} r={r} fill="none" stroke={colors.redGlow} strokeWidth={10} opacity={0.75} filter="url(#glow)" />
			<circle cx={cx + d} cy={cy} r={r} fill="none" stroke={blue} strokeWidth={10} opacity={0.75} filter="url(#glow)" />
			{/* crisp rings */}
			<circle cx={cx - d} cy={cy} r={r} fill="none" stroke={colors.redGlow} strokeWidth={4} />
			<circle cx={cx + d} cy={cy} r={r} fill="none" stroke={blue} strokeWidth={4} />
		</svg>
	);
};

export const PartnershipPoster: React.FC<PartnershipPosterProps> = (p) => (
	<AbsoluteFill style={{background: BG, fontFamily: fonts.sans, color: '#fff', overflow: 'hidden'}}>
		{/* brand light: red from the left, blue from the right */}
		<AbsoluteFill style={{background: 'radial-gradient(circle at 12% 30%, rgba(200,16,46,0.42) 0%, rgba(200,16,46,0) 42%)'}} />
		<AbsoluteFill style={{background: `radial-gradient(circle at 88% 30%, ${p.partnerColor}66 0%, ${p.partnerColor}00 42%)`}} />
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(7,7,11,0) 45%, rgba(7,7,11,0.9) 75%)'}} />
		{/* fine dot grid */}
		<AbsoluteFill
			style={{
				backgroundImage: 'radial-gradient(rgba(255,255,255,0.09) 1.2px, transparent 1.2px)',
				backgroundSize: '28px 28px',
				maskImage: 'radial-gradient(circle at 50% 30%, black 0%, transparent 70%)',
				WebkitMaskImage: 'radial-gradient(circle at 50% 30%, black 0%, transparent 70%)',
			}}
		/>

		{/* eyebrow */}
		<div style={{position: 'absolute', top: 92, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					gap: 14,
					border: '1.5px solid rgba(255,255,255,0.22)',
					background: 'rgba(255,255,255,0.05)',
					borderRadius: 999,
					padding: '12px 26px',
					fontWeight: 800,
					fontSize: 22,
					letterSpacing: '0.24em',
				}}
			>
				<div style={{width: 10, height: 10, borderRadius: 5, background: colors.redGlow, boxShadow: `0 0 12px ${colors.redGlow}`}} />
				{p.eyebrow.toUpperCase()}
				<div style={{width: 10, height: 10, borderRadius: 5, background: p.partnerColor, boxShadow: `0 0 12px ${p.partnerColor}`}} />
			</div>
		</div>

		{/* rings + marks */}
		<div style={{position: 'absolute', top: 180, left: 0, width: 1080, height: 460}}>
			<Rings blue={p.partnerColor} />
			{/* Cohort Zero in the left ring */}
			<div style={{position: 'absolute', left: 215, top: 150, width: 230, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
				<LogoMark size={104} animate={false} />
				<div style={{fontWeight: 800, fontSize: 21, letterSpacing: '0.18em', whiteSpace: 'nowrap'}}>
					COHORT <span style={{color: colors.redGlow}}>ZERO</span>
				</div>
			</div>
			{/* × in the overlap */}
			<div style={{position: 'absolute', left: 515, top: 196, width: 50, textAlign: 'center', fontWeight: 300, fontSize: 52, lineHeight: 1, color: 'rgba(255,255,255,0.8)'}}>×</div>
			{/* partner in the right ring */}
			<div style={{position: 'absolute', left: 635, top: 0, width: 230, height: 460, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<Img src={staticFile(p.partnerLogoOnDark)} style={{width: 215, height: 'auto'}} />
			</div>
		</div>

		{/* headline */}
		<div style={{position: 'absolute', top: 712, left: 80, right: 80, textAlign: 'center'}}>
			<div style={{fontFamily: fonts.serif, fontSize: 112, lineHeight: 0.98, letterSpacing: '-0.01em'}}>{p.headlineTop}</div>
			<div
				style={{
					fontFamily: fonts.serif,
					fontStyle: 'italic',
					fontSize: 112,
					lineHeight: 1.08,
					backgroundImage: `linear-gradient(90deg, ${colors.redGlow} 15%, ${p.partnerColor} 85%)`,
					WebkitBackgroundClip: 'text',
					backgroundClip: 'text',
					color: 'transparent',
					display: 'inline-block',
					paddingRight: 12,
				}}
			>
				{p.headlineAccent}
			</div>
			<div style={{fontSize: 28, lineHeight: 1.45, color: SOFT, marginTop: 30, padding: '0 40px', textWrap: 'balance'}}>{p.sub}</div>
		</div>

		{/* pillars */}
		<div style={{position: 'absolute', bottom: 150, left: 80, right: 80, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
			{p.pillars.map((x, i) => (
				<React.Fragment key={x}>
					{i > 0 ? <div style={{width: 1.5, height: 34, background: 'rgba(255,255,255,0.25)', margin: '0 38px'}} /> : null}
					<div style={{fontWeight: 800, fontSize: 24, letterSpacing: '0.2em'}}>{x.toUpperCase()}</div>
				</React.Fragment>
			))}
		</div>

		{/* footer rule */}
		<div style={{position: 'absolute', bottom: 80, left: 80, right: 80, display: 'flex', alignItems: 'center', gap: 24}}>
			<div style={{flex: 1, height: 1.5, background: `linear-gradient(90deg, rgba(251,48,68,0), ${colors.redGlow})`}} />
			<div style={{fontWeight: 700, fontSize: 20, letterSpacing: '0.24em', color: SOFT}}>{p.footer.toUpperCase()}</div>
			<div style={{flex: 1, height: 1.5, background: `linear-gradient(90deg, ${p.partnerColor}, ${p.partnerColor}00)`}} />
		</div>
	</AbsoluteFill>
);
