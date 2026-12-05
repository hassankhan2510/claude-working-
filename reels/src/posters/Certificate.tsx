import React from 'react';
import {AbsoluteFill} from 'remotion';
import {colors, fonts} from '../brand';
import {LogoMark} from '../components/LogoMark';

// ---------------------------------------------------------------------------
// Certificate of participation, A4 landscape (1754x1240 = 150 dpi; render with
// --scale=2 for 300 dpi print quality). Everything printed comes from props.
// ---------------------------------------------------------------------------

export const CERTIFICATE_A4 = {width: 1754, height: 1240, fps: 30, durationInFrames: 1} as const;

export type CertificateProps = {
	name: string;
	kind: string;
	tag: string;
	intro: string;
	title: string;
	subtitle: string;
	speakers: {name: string; role: string}[];
	issued: string;
	signatory: {name: string; role: string};
};

export const certificateDefaults: CertificateProps = {
	name: 'Sumera Lakhan',
	kind: 'Certificate of Participation',
	tag: 'Flagship Panel',
	intro: 'for taking part in the Cohort Zero flagship panel',
	title: 'What It Takes to Reach Harvard',
	subtitle: 'Harvard & Ivy League Pathways · profile building and admission strategies',
	speakers: [
		{name: 'Dania Hassan', role: 'Harvard Ed.M. Graduate'},
		{name: 'Sukhmani Singh', role: 'Harvard Ed.M. Student'},
	],
	issued: '5 December 2026',
	signatory: {name: 'Hassan Khan', role: 'Founder & Chairman, Cohort Zero'},
};

const INK = '#0E0E12';
const MUTED = '#5A5A63';
const PAPER = '#FAF9F6';
const LINE = '#E3DFD7';

/** Round seal: the brand mark inside a ring of text. */
const Seal: React.FC<{size: number}> = ({size}) => {
	const r = size / 2;
	const textR = r - 30;
	return (
		<div style={{position: 'relative', width: size, height: size}}>
			<svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{position: 'absolute', inset: 0}}>
				<defs>
					<path id="sealPath" d={`M ${r} ${r} m -${textR} 0 a ${textR} ${textR} 0 1 1 ${textR * 2} 0 a ${textR} ${textR} 0 1 1 -${textR * 2} 0`} />
				</defs>
				<circle cx={r} cy={r} r={r - 4} fill={colors.red} />
				<circle cx={r} cy={r} r={r - 14} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={2} />
				<circle cx={r} cy={r} r={r - 50} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={2} />
				<text fill="#fff" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={18}>
					<textPath href="#sealPath" startOffset="0" textLength={2 * Math.PI * textR - 14} lengthAdjust="spacing">
						COHORT ZERO · ZERO TO ONE ·
					</textPath>
				</text>
			</svg>
			<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<LogoMark size={size * 0.42} animate={false} glow={false} color="#fff" />
			</div>
		</div>
	);
};

export const Certificate: React.FC<CertificateProps> = (p) => (
	<AbsoluteFill style={{background: PAPER, fontFamily: fonts.sans, color: INK, overflow: 'hidden'}}>
		{/* brand ring bleeding off the right edge */}
		<svg width={1754} height={1240} style={{position: 'absolute', inset: 0}}>
			<circle cx={1620} cy={180} r={360} fill="none" stroke="rgba(200,16,46,0.07)" strokeWidth={90} strokeLinecap="round" strokeDasharray="1700 3000" transform="rotate(100 1620 180)" />
		</svg>
		{/* red edge + frame */}
		<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 26, background: colors.red}} />
		<div style={{position: 'absolute', left: 70, top: 44, right: 44, bottom: 44, border: `2px solid ${LINE}`, borderRadius: 6}} />

		{/* header */}
		<div style={{position: 'absolute', top: 100, left: 140, right: 120, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
			<div style={{display: 'flex', alignItems: 'center', gap: 18}}>
				<LogoMark size={64} animate={false} glow={false} />
				<div>
					<div style={{fontWeight: 800, fontSize: 30, letterSpacing: '0.2em', color: INK}}>
						COHORT <span style={{color: colors.red}}>ZERO</span>
					</div>
					<div style={{fontWeight: 600, fontSize: 15, letterSpacing: '0.32em', color: MUTED, marginTop: 4}}>FOUNDERS’ FILES</div>
				</div>
			</div>
			<div style={{fontWeight: 800, fontSize: 17, letterSpacing: '0.2em', color: colors.red, border: `2px solid ${colors.red}`, borderRadius: 999, padding: '10px 22px'}}>
				{p.tag.toUpperCase()}
			</div>
		</div>

		{/* body */}
		<div style={{position: 'absolute', top: 268, left: 140, right: 160}}>
			<div style={{fontWeight: 800, fontSize: 24, letterSpacing: '0.3em', color: colors.red}}>{p.kind.toUpperCase()}</div>
			<div style={{fontSize: 28, color: MUTED, marginTop: 34}}>This is awarded to</div>
			<div style={{fontFamily: fonts.serif, fontSize: 150, lineHeight: 1, color: INK, marginTop: 10, letterSpacing: '-0.01em'}}>{p.name}</div>
			<div style={{width: 140, height: 5, background: colors.red, borderRadius: 3, marginTop: 30}} />
			<div style={{fontSize: 28, color: MUTED, marginTop: 34}}>{p.intro}</div>
			<div style={{fontWeight: 900, fontSize: 60, letterSpacing: '-0.03em', color: INK, marginTop: 10, lineHeight: 1.05}}>{p.title}</div>
			<div style={{fontSize: 24, color: MUTED, marginTop: 14}}>{p.subtitle}</div>
			<div style={{display: 'flex', gap: 48, marginTop: 30}}>
				{p.speakers.map((s) => (
					<div key={s.name} style={{borderLeft: `3px solid ${colors.red}`, paddingLeft: 18}}>
						<div style={{fontWeight: 800, fontSize: 24, color: INK}}>{s.name}</div>
						<div style={{fontSize: 19, color: MUTED, marginTop: 3}}>{s.role}</div>
					</div>
				))}
			</div>
		</div>

		{/* footer: signature, date, seal */}
		<div style={{position: 'absolute', left: 140, right: 120, bottom: 96, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between'}}>
			<div style={{display: 'flex', gap: 90, alignItems: 'flex-end'}}>
				<div style={{width: 380}}>
					<div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 52, color: INK, lineHeight: 1, paddingLeft: 6}}>{p.signatory.name}</div>
					<div style={{height: 2, background: INK, marginTop: 10}} />
					<div style={{fontWeight: 800, fontSize: 20, color: INK, marginTop: 12}}>{p.signatory.name}</div>
					<div style={{fontSize: 18, color: MUTED, marginTop: 2}}>{p.signatory.role}</div>
				</div>
				<div style={{width: 320}}>
					<div style={{fontWeight: 700, fontSize: 30, color: INK, lineHeight: 1, paddingLeft: 2, whiteSpace: 'nowrap'}}>{p.issued}</div>
					<div style={{height: 2, background: INK, marginTop: 18}} />
					<div style={{fontWeight: 800, fontSize: 20, color: INK, marginTop: 12}}>Date of issue</div>
					<div style={{fontSize: 18, color: MUTED, marginTop: 2}}>cohortzero.co@gmail.com</div>
				</div>
			</div>
			<Seal size={210} />
		</div>
	</AbsoluteFill>
);
