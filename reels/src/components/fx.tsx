import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

/** Animated film grain. Rendered at half size and scaled up for a softer, filmic grain. */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.11}) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const w = width / 2;
	const h = height / 2;
	return (
		<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity}}>
			<svg width={width} height={height} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
				<filter id="grain">
					<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={frame % 97} stitchTiles="stitch" />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width={w} height={h} filter="url(#grain)" />
			</svg>
		</AbsoluteFill>
	);
};

export const Vignette: React.FC = () => (
	<AbsoluteFill
		style={{
			pointerEvents: 'none',
			background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)',
		}}
	/>
);

/** Soft warm/red light that drifts across the frame, like a lens light leak. */
export const LightLeak: React.FC<{strength?: number}> = ({strength = 1}) => {
	const frame = useCurrentFrame();
	const x = 70 + Math.sin(frame / 90) * 25;
	const y = 15 + Math.cos(frame / 110) * 10;
	const x2 = 20 + Math.cos(frame / 130) * 20;
	return (
		<AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.55 * strength}}>
			<AbsoluteFill
				style={{
					background: `radial-gradient(circle at ${x}% ${y}%, rgba(255,60,70,0.55) 0%, rgba(200,16,46,0.25) 22%, rgba(0,0,0,0) 48%)`,
				}}
			/>
			<AbsoluteFill
				style={{
					background: `radial-gradient(circle at ${x2}% 92%, rgba(255,120,80,0.18) 0%, rgba(0,0,0,0) 40%)`,
				}}
			/>
		</AbsoluteFill>
	);
};

/** A quick white/red flash on a cut. `cutFrames` are absolute frames where cuts happen. */
export const CutFlash: React.FC<{cutFrames: number[]}> = ({cutFrames}) => {
	const frame = useCurrentFrame();
	const last = cutFrames.filter((c) => c <= frame && c > 0).pop();
	if (last === undefined) return null;
	const o = interpolate(frame - last, [0, 5], [0.22, 0], {extrapolateRight: 'clamp'});
	return <AbsoluteFill style={{background: '#FF3B4A', opacity: o, mixBlendMode: 'screen', pointerEvents: 'none'}} />;
};

/**
 * Handheld camera: constant subtle drift plus a punch-in on every cut and a
 * short shake at "impact" moments.
 */
export const Camera: React.FC<{
	cutFrames: number[];
	impactFrames?: number[];
	children: React.ReactNode;
}> = ({cutFrames, impactFrames = [], children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const lastCut = cutFrames.filter((c) => c <= frame).pop() ?? 0;
	const punch = spring({frame: frame - lastCut, fps, config: {damping: 16, stiffness: 140}});
	const scale = 1.07 - 0.07 * punch + 0.012 * Math.sin(frame / 70);

	const lastImpact = impactFrames.filter((c) => c <= frame).pop();
	const shakeAmt =
		lastImpact === undefined ? 0 : interpolate(frame - lastImpact, [0, 10], [14, 0], {extrapolateRight: 'clamp'});

	const dx = Math.sin(frame / 37) * 4 + Math.sin(frame / 13) * 1.5 + Math.sin(frame * 2.3) * shakeAmt;
	const dy = Math.cos(frame / 43) * 4 + Math.cos(frame / 17) * 1.2 + Math.cos(frame * 2.9) * shakeAmt;
	const rot = Math.sin(frame / 60) * 0.25;

	return (
		<AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${scale})`}}>
			{children}
		</AbsoluteFill>
	);
};
