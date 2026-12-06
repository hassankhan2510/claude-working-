import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {colors, fonts} from '../brand';
import {LogoMark} from '../components/LogoMark';

// ---------------------------------------------------------------------------
// Three more partnership poster styles (4:5, 1080x1350):
//   PartnershipSplit     - bold diagonal split, one brand colour per side
//   PartnershipEditorial - light, magazine-style headline
//   PartnershipGlass     - dark statement with a glass logo card
// They share the same props as PartnershipPoster.
// ---------------------------------------------------------------------------

export type PartnershipVariantProps = {
	partnerColor: string;
	logoWhite: string; // white text + brand blue, for dark backgrounds
	logoAllWhite: string; // fully white, for coloured backgrounds
	logoDark: string; // dark text + brand blue, for light backgrounds
	eyebrow: string;
	pillars: string[];
};

export const partnershipVariantDefaults: PartnershipVariantProps = {
	partnerColor: '#1D80FF',
	logoWhite: 'photos/partner-nexaura-logo-white.png',
	logoAllWhite: 'photos/partner-nexaura-logo-allwhite.png',
	logoDark: 'photos/partner-nexaura-logo-dark.png',
	eyebrow: 'New partnership',
	pillars: ['AI training', 'Opportunities', 'Innovation'],
};

const BLACK = '#07070B';
const SOFT = '#A9A9B4';

const CzLockup: React.FC<{size: number; color?: string; zeroColor?: string; stacked?: boolean}> = ({size, color = '#fff', zeroColor = colors.redGlow, stacked}) => (
	<div style={{display: 'flex', flexDirection: stacked ? 'column' : 'row', alignItems: 'center', gap: stacked ? size * 0.28 : size * 0.3}}>
		<LogoMark size={size} animate={false} glow={false} color={color === '#fff' && zeroColor === '#fff' ? '#fff' : undefined} />
		<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: size * 0.34, letterSpacing: '0.18em', color, whiteSpace: 'nowrap'}}>
			COHORT <span style={{color: zeroColor}}>ZERO</span>
		</div>
	</div>
);

const Pillars: React.FC<{items: string[]; color: string; divider: string; size?: number}> = ({items, color, divider, size = 24}) => (
	<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
		{items.map((x, i) => (
			<React.Fragment key={x}>
				{i > 0 ? <div style={{width: 1.5, height: size * 1.4, background: divider, margin: `0 ${size * 1.5}px`}} /> : null}
				<div style={{fontFamily: fonts.sans, fontWeight: 800, fontSize: size, letterSpacing: '0.2em', color}}>{x.toUpperCase()}</div>
			</React.Fragment>
		))}
	</div>
);

// ---------------------------------------------------------------------------
// B: diagonal split
// ---------------------------------------------------------------------------
export const PartnershipSplit: React.FC<PartnershipVariantProps> = (p) => (
	<AbsoluteFill style={{background: BLACK, overflow: 'hidden', fontFamily: fonts.sans, color: '#fff'}}>
		{/* red side */}
		<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 880, background: 'linear-gradient(160deg, #E0143A 0%, #A50C26 100%)'}} />
		{/* blue side, cut on a diagonal */}
		<div
			style={{
				position: 'absolute',
				left: 0,
				top: 0,
				width: 1080,
				height: 880,
				background: `linear-gradient(200deg, #3B95FF 0%, ${p.partnerColor} 45%, #0B47B8 100%)`,
				clipPath: 'polygon(60% 0, 100% 0, 100% 100%, 40% 100%)',
			}}
		/>
		{/* subtle texture lines */}
		<svg width={1080} height={880} style={{position: 'absolute', inset: 0, opacity: 0.12}}>
			{Array.from({length: 14}).map((_, i) => (
				<line key={i} x1={-200 + i * 110} y1={880} x2={150 + i * 110} y2={0} stroke="#fff" strokeWidth={1} />
			))}
		</svg>

		{/* eyebrow */}
		<div style={{position: 'absolute', top: 80, left: 80, fontWeight: 800, fontSize: 22, letterSpacing: '0.26em'}}>{p.eyebrow.toUpperCase()}</div>

		{/* logos */}
		<div style={{position: 'absolute', left: 0, width: 500, top: 300, display: 'flex', justifyContent: 'center'}}>
			<CzLockup size={118} color="#fff" zeroColor="#fff" stacked />
		</div>
		<div style={{position: 'absolute', left: 560, width: 520, top: 0, height: 880, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 40}}>
			<Img src={staticFile(p.logoAllWhite)} style={{width: 300, height: 'auto'}} />
		</div>

		{/* × badge on the seam */}
		<div
			style={{
				position: 'absolute',
				left: 540 - 62,
				top: 440 - 62,
				width: 124,
				height: 124,
				borderRadius: 62,
				background: '#fff',
				boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontSize: 60,
				fontWeight: 300,
				color: BLACK,
				lineHeight: 1,
			}}
		>
			×
		</div>

		{/* headline band */}
		<div style={{position: 'absolute', top: 940, left: 80, right: 80}}>
			<div style={{fontFamily: fonts.serif, fontSize: 104, lineHeight: 1, letterSpacing: '-0.01em'}}>
				Transforming Pakistan <span style={{fontStyle: 'italic', color: SOFT}}>through AI.</span>
			</div>
		</div>
		<div style={{position: 'absolute', bottom: 80, left: 80, right: 80, display: 'flex', justifyContent: 'flex-start'}}>
			<Pillars items={p.pillars} color="#fff" divider="rgba(255,255,255,0.3)" size={22} />
		</div>
	</AbsoluteFill>
);

// ---------------------------------------------------------------------------
// C: light editorial
// ---------------------------------------------------------------------------
export const PartnershipEditorial: React.FC<PartnershipVariantProps> = (p) => (
	<AbsoluteFill style={{background: '#F5F3EE', overflow: 'hidden', fontFamily: fonts.sans, color: '#0E0E12'}}>
		{/* rings bleeding off the bottom-right corner */}
		<svg width={1080} height={1350} style={{position: 'absolute', inset: 0}}>
			<circle cx={820} cy={1180} r={330} fill="none" stroke={colors.red} strokeWidth={3} opacity={0.9} />
			<circle cx={1040} cy={1180} r={330} fill="none" stroke={p.partnerColor} strokeWidth={3} opacity={0.9} />
		</svg>

		{/* top bar: logos */}
		<div style={{position: 'absolute', top: 84, left: 84, right: 84, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
			<div style={{display: 'flex', alignItems: 'center', gap: 30}}>
				<CzLockup size={58} color="#0E0E12" zeroColor={colors.red} />
				<div style={{width: 2, height: 46, background: 'rgba(14,14,18,0.2)'}} />
				<Img src={staticFile(p.logoDark)} style={{width: 190, height: 'auto'}} />
			</div>
		</div>
		<div style={{position: 'absolute', top: 186, left: 84, right: 84, height: 2, background: '#0E0E12'}} />
		<div style={{position: 'absolute', top: 214, left: 84, fontWeight: 800, fontSize: 22, letterSpacing: '0.26em', color: colors.red}}>{p.eyebrow.toUpperCase()}</div>

		{/* headline */}
		<div style={{position: 'absolute', top: 300, left: 78, right: 60, fontFamily: fonts.serif, fontSize: 178, lineHeight: 0.92, letterSpacing: '-0.02em'}}>
			<div>Transforming</div>
			<div>Pakistan</div>
			<div>
				through{' '}
				<span
					style={{
						fontStyle: 'italic',
						backgroundImage: `linear-gradient(90deg, ${colors.red}, ${p.partnerColor})`,
						WebkitBackgroundClip: 'text',
						backgroundClip: 'text',
						color: 'transparent',
						paddingRight: 14,
					}}
				>
					AI.
				</span>
			</div>
		</div>

		{/* numbered pillars */}
		<div style={{position: 'absolute', top: 900, left: 84, width: 420, display: 'flex', flexDirection: 'column'}}>
			{p.pillars.map((x, i) => (
				<div key={x} style={{display: 'flex', alignItems: 'baseline', gap: 26, padding: '18px 0 20px', borderTop: '1.5px solid rgba(14,14,18,0.18)'}}>
					<div style={{fontFamily: fonts.serif, fontSize: 40, color: i === 1 ? p.partnerColor : colors.red, width: 50}}>{String(i + 1).padStart(2, '0')}</div>
					<div style={{fontWeight: 800, fontSize: 34, letterSpacing: '-0.01em'}}>{x}</div>
				</div>
			))}
		</div>
	</AbsoluteFill>
);

// ---------------------------------------------------------------------------
// D: dark statement with a glass logo card
// ---------------------------------------------------------------------------
export const PartnershipGlass: React.FC<PartnershipVariantProps> = (p) => (
	<AbsoluteFill style={{background: BLACK, overflow: 'hidden', fontFamily: fonts.sans, color: '#fff'}}>
		{/* colour field behind the card */}
		<div style={{position: 'absolute', left: 120, top: 690, width: 520, height: 520, borderRadius: '50%', background: colors.red, filter: 'blur(120px)', opacity: 0.75}} />
		<div style={{position: 'absolute', left: 460, top: 630, width: 540, height: 540, borderRadius: '50%', background: p.partnerColor, filter: 'blur(120px)', opacity: 0.75}} />

		{/* statement */}
		<div style={{position: 'absolute', top: 120, left: 84, right: 84}}>
			<div style={{fontWeight: 800, fontSize: 22, letterSpacing: '0.26em', color: SOFT}}>{p.eyebrow.toUpperCase()}</div>
			<div style={{fontFamily: fonts.serif, fontSize: 150, lineHeight: 0.95, letterSpacing: '-0.02em', marginTop: 34}}>
				Zero to one,
				<br />
				<span style={{fontStyle: 'italic', color: '#D9D9E0'}}>powered by AI.</span>
			</div>
			<div style={{fontSize: 30, lineHeight: 1.45, color: SOFT, marginTop: 36, width: 760}}>
				Training, real opportunities and innovation for Pakistan’s founders and builders.
			</div>
		</div>

		{/* glass card */}
		<div
			style={{
				position: 'absolute',
				left: 84,
				right: 84,
				top: 760,
				height: 300,
				borderRadius: 36,
				background: 'rgba(255,255,255,0.08)',
				border: '1.5px solid rgba(255,255,255,0.28)',
				backdropFilter: 'blur(30px)',
				boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.35), 0 40px 100px rgba(0,0,0,0.45)',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'space-evenly',
			}}
		>
			<CzLockup size={84} color="#fff" zeroColor="#fff" />
			<div style={{width: 1.5, height: 110, background: 'rgba(255,255,255,0.4)'}} />
			<Img src={staticFile(p.logoAllWhite)} style={{width: 270, height: 'auto'}} />
		</div>

		<div style={{position: 'absolute', bottom: 84, left: 84, right: 84}}>
			<Pillars items={p.pillars} color="#fff" divider="rgba(255,255,255,0.35)" size={22} />
		</div>
	</AbsoluteFill>
);
