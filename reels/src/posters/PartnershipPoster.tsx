import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {colors, fonts} from '../brand';
import {LogoMark} from '../components/LogoMark';

// ---------------------------------------------------------------------------
// Partnership announcement poster (4:5, 1080x1350). Clean and light: the two
// logos on one card, a short headline and three pillars.
// ---------------------------------------------------------------------------

export type PartnershipPosterProps = {
	partnerLogo: string;
	partnerColor: string;
	eyebrow: string;
	headlineTop: string;
	headlineAccent: string;
	pillars: string[];
	footer: string;
};

export const partnershipPosterDefaults: PartnershipPosterProps = {
	partnerLogo: 'photos/partner-nexaura-logo-crop.png',
	partnerColor: '#1D80FF',
	eyebrow: 'Official partnership',
	headlineTop: 'Building Pakistan’s AI future,',
	headlineAccent: 'together.',
	pillars: ['AI training', 'Real opportunities', 'Innovation in Pakistan'],
	footer: 'Cohort Zero × NexAura',
};

const INK = '#0E0E12';
const PAPER = '#F7F6F2';

export const PartnershipPoster: React.FC<PartnershipPosterProps> = (p) => (
	<AbsoluteFill style={{background: PAPER, fontFamily: fonts.sans, color: INK, overflow: 'hidden', alignItems: 'center'}}>
		{/* one soft glow per brand */}
		<AbsoluteFill style={{background: `radial-gradient(circle at 100% 0%, ${p.partnerColor}2E 0%, ${p.partnerColor}00 45%)`}} />
		<AbsoluteFill style={{background: 'radial-gradient(circle at 0% 100%, rgba(200,16,46,0.16) 0%, rgba(200,16,46,0) 45%)'}} />

		{/* eyebrow */}
		<div style={{position: 'absolute', top: 150, display: 'flex', alignItems: 'center', gap: 18}}>
			<div style={{width: 48, height: 2, background: INK, opacity: 0.35}} />
			<div style={{fontWeight: 800, fontSize: 24, letterSpacing: '0.28em', color: INK, opacity: 0.75}}>{p.eyebrow.toUpperCase()}</div>
			<div style={{width: 48, height: 2, background: INK, opacity: 0.35}} />
		</div>

		{/* logo card */}
		<div
			style={{
				position: 'absolute',
				top: 250,
				left: 80,
				right: 80,
				height: 300,
				background: '#FFFFFF',
				borderRadius: 40,
				boxShadow: '0 30px 80px rgba(14,14,18,0.10), 0 2px 0 rgba(14,14,18,0.04)',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'space-evenly',
			}}
		>
			<div style={{display: 'flex', alignItems: 'center', gap: 18}}>
				<LogoMark size={92} animate={false} glow={false} />
				<div>
					<div style={{fontWeight: 800, fontSize: 38, letterSpacing: '0.16em', lineHeight: 1}}>COHORT</div>
					<div style={{fontWeight: 800, fontSize: 38, letterSpacing: '0.16em', lineHeight: 1.1, color: colors.red}}>ZERO</div>
				</div>
			</div>
			<div style={{fontWeight: 300, fontSize: 64, color: INK, opacity: 0.35, lineHeight: 1}}>×</div>
			<Img src={staticFile(p.partnerLogo)} style={{width: 330, height: 'auto'}} />
		</div>

		{/* headline */}
		<div style={{position: 'absolute', top: 650, left: 90, right: 90, textAlign: 'center'}}>
			<div style={{fontFamily: fonts.serif, fontSize: 104, lineHeight: 1.0, letterSpacing: '-0.01em', textWrap: 'balance'}}>
				{p.headlineTop} <span style={{fontStyle: 'italic', color: colors.red}}>{p.headlineAccent}</span>
			</div>
		</div>

		{/* pillars */}
		<div style={{position: 'absolute', top: 1010, left: 80, right: 80, display: 'flex', justifyContent: 'center', gap: 16}}>
			{p.pillars.map((x, i) => (
				<div
					key={x}
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 12,
						background: '#FFFFFF',
						border: '1.5px solid rgba(14,14,18,0.1)',
						borderRadius: 999,
						padding: '16px 26px',
						fontWeight: 700,
						fontSize: 26,
						whiteSpace: 'nowrap',
					}}
				>
					<div style={{width: 12, height: 12, borderRadius: 6, background: i === 1 ? p.partnerColor : colors.red}} />
					{x}
				</div>
			))}
		</div>

		{/* footer */}
		<div style={{position: 'absolute', bottom: 90, display: 'flex', alignItems: 'center', gap: 16, fontWeight: 700, fontSize: 22, letterSpacing: '0.2em', color: INK, opacity: 0.55}}>
			{p.footer.toUpperCase()}
		</div>
	</AbsoluteFill>
);
