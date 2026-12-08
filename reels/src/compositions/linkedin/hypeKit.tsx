import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from '../../brand';
import {LogoMark} from '../../components/LogoMark';

// Shared look for the LinkedIn hype reel and its standalone design posts:
// white type, a single Cohort Zero red accent, Inter + Instrument Serif.

export const RED = '#FF3348';
export const DIM = 'rgba(255,255,255,0.62)';
export const FAINT = 'rgba(255,255,255,0.28)';
export const INK = '#060609';

export const H: React.CSSProperties = {fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.98, color: '#fff'};
export const SERIF: React.CSSProperties = {fontFamily: fonts.serif, fontStyle: 'italic', fontWeight: 400, letterSpacing: '-0.02em'};

export const Glass: React.CSSProperties = {
	background: 'rgba(12,12,18,0.55)',
	border: '1px solid rgba(255,255,255,0.16)',
	backdropFilter: 'blur(18px)',
	WebkitBackdropFilter: 'blur(18px)',
};

/** Frame of beat k from the start of the current scene. Standalone posts use an even ~155 BPM grid. */
export const BeatFn = React.createContext<(k: number) => number>((k) => Math.round(k * 11.6));
export const useBeat = () => React.useContext(BeatFn);

export const usePop = (at: number, damping = 13, stiffness = 210) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: f - at, fps, config: {damping, stiffness}});
};

/** A line that lands on its beat: settles from slightly larger, with a quick fade. */
export const Punch: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
	const f = useCurrentFrame();
	const p = usePop(at, 14, 260);
	if (f < at) return null;
	return (
		<div style={{transform: `scale(${interpolate(p, [0, 1], [1.12, 1])})`, transformOrigin: 'left center', opacity: interpolate(p, [0, 0.35], [0, 1], {extrapolateRight: 'clamp'}), ...style}}>
			{children}
		</div>
	);
};

/** Slides up out of a mask. */
export const Rise: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
	const f = useCurrentFrame();
	const t = interpolate(f - at, [0, 11], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	return (
		<div style={{overflow: 'hidden', paddingBottom: 8, ...style}}>
			<div style={{transform: `translateY(${(1 - t) * 110}%)`, opacity: t > 0.001 ? 1 : 0}}>{children}</div>
		</div>
	);
};

/** Fades and lifts a block in. */
export const Lift: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; dist?: number}> = ({at, children, style, dist = 40}) => {
	const p = usePop(at, 18, 150);
	return <div style={{transform: `translateY(${(1 - p) * dist}px)`, opacity: interpolate(p, [0, 0.6], [0, 1], {extrapolateRight: 'clamp'}), ...style}}>{children}</div>;
};

export const Eyebrow: React.FC<{n?: string; label: string; at?: number}> = ({n, label, at = 0}) => (
	<Rise at={at}>
		<div style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 24, fontWeight: 700, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#fff'}}>
			{n ? <span style={{color: RED, letterSpacing: '0.1em'}}>{n}</span> : null}
			<span style={{width: 48, height: 2, background: RED}} />
			<span>{label}</span>
		</div>
	</Rise>
);

export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity, mixBlendMode: 'overlay'}}>
			<svg width="100%" height="100%">
				<filter id="n">
					<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 10} />
				</filter>
				<rect width="100%" height="100%" filter="url(#n)" />
			</svg>
		</AbsoluteFill>
	);
};

export const BrandBar: React.FC<{right?: React.ReactNode; style?: React.CSSProperties}> = ({right, style}) => (
	<div style={{position: 'absolute', top: 64, left: 80, right: 80, display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...style}}>
		<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
			<LogoMark size={38} animate={false} glow={false} />
			<span style={{fontWeight: 800, fontSize: 25, color: '#fff', letterSpacing: '-0.02em'}}>Cohort Zero</span>
		</div>
		<span style={{fontSize: 17, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: DIM}}>
			{right ?? (
				<>
					Industry <span style={{color: RED}}>·</span> Academia <span style={{color: RED}}>·</span> Students
				</>
			)}
		</span>
	</div>
);
