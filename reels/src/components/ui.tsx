import React from 'react';
import {Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, fonts} from '../brand';

/** Fades + slides children up, starting at `delay` frames. */
export const Reveal: React.FC<{
	delay?: number;
	distance?: number;
	children: React.ReactNode;
	style?: React.CSSProperties;
}> = ({delay = 0, distance = 40, children, style}) => {
	const frame = useCurrentFrame();
	const t = interpolate(frame - delay, [0, 18], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.out(Easing.cubic),
	});
	return (
		<div style={{opacity: t, transform: `translateY(${(1 - t) * distance}px)`, ...style}}>
			{children}
		</div>
	);
};

/** Fades a whole scene in and out at its edges. */
export const SceneFade: React.FC<{duration: number; children: React.ReactNode}> = ({
	duration,
	children,
}) => {
	const frame = useCurrentFrame();
	const opacity = interpolate(frame, [0, 10, duration - 10, duration], [0, 1, 1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	return <div style={{position: 'absolute', inset: 0, opacity}}>{children}</div>;
};

/** Red uppercase label, e.g. "03 · FEATURED SPEAKERS". */
export const Eyebrow: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({
	children,
	color = colors.redGlow,
	size = 30,
}) => (
	<div
		style={{
			fontFamily: fonts.sans,
			fontWeight: 700,
			fontSize: size,
			letterSpacing: '0.22em',
			textTransform: 'uppercase',
			color,
		}}
	>
		{children}
	</div>
);

/** Red pill tag, e.g. "FOUNDER STORY". */
export const Tag: React.FC<{children: React.ReactNode; size?: number}> = ({children, size = 28}) => (
	<div
		style={{
			display: 'inline-block',
			background: colors.red,
			color: colors.white,
			fontFamily: fonts.sans,
			fontWeight: 700,
			fontSize: size,
			letterSpacing: '0.12em',
			textTransform: 'uppercase',
			padding: `${size * 0.32}px ${size * 0.6}px`,
			borderRadius: size * 0.3,
		}}
	>
		{children}
	</div>
);

/** Serif headline; a trailing "." is drawn in brand red, as in the profile. */
export const Headline: React.FC<{
	text: string;
	size?: number;
	color?: string;
	align?: 'left' | 'center';
	dotColor?: string;
}> = ({text, size = 120, color = colors.white, align = 'left', dotColor = colors.red}) => {
	const endsWithDot = text.endsWith('.');
	const body = endsWithDot ? text.slice(0, -1) : text;
	return (
		<div
			style={{
				fontFamily: fonts.serif,
				fontSize: size,
				lineHeight: 1.02,
				letterSpacing: '-0.01em',
				color,
				textAlign: align,
			}}
		>
			{body}
			{endsWithDot ? <span style={{color: dotColor}}>.</span> : null}
		</div>
	);
};

/** Short red rule used under headlines. */
export const Rule: React.FC<{delay?: number; color?: string; width?: number}> = ({
	delay = 0,
	color = colors.red,
	width = 140,
}) => {
	const frame = useCurrentFrame();
	const w = interpolate(frame - delay, [0, 16], [0, width], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.out(Easing.cubic),
	});
	return <div style={{width: w, height: 6, background: color, borderRadius: 3}} />;
};

/** Circular speaker photo with the red ring border. */
export const Portrait: React.FC<{src: string; size: number; delay?: number}> = ({
	src,
	size,
	delay = 0,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const s = spring({frame: frame - delay, fps, config: {damping: 14, stiffness: 110}});
	const ring = interpolate(frame - delay, [0, 40], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.out(Easing.cubic),
	});
	const r = size / 2 + 10;
	const c = 2 * Math.PI * r;
	return (
		<div style={{position: 'relative', width: size, height: size, transform: `scale(${0.85 + s * 0.15})`, opacity: Math.min(1, s * 1.4)}}>
			<Img
				src={src.startsWith('http') ? src : staticFile(src)}
				style={{
					width: size,
					height: size,
					borderRadius: '50%',
					objectFit: 'cover',
					boxShadow: `0 0 ${size * 0.25}px rgba(200,16,46,0.35)`,
				}}
			/>
			<svg
				width={size + 40}
				height={size + 40}
				style={{position: 'absolute', left: -20, top: -20, overflow: 'visible'}}
			>
				<circle
					cx={size / 2 + 20}
					cy={size / 2 + 20}
					r={r}
					fill="none"
					stroke={colors.red}
					strokeWidth={6}
					strokeDasharray={`${c * ring} ${c}`}
					transform={`rotate(-90 ${size / 2 + 20} ${size / 2 + 20})`}
				/>
			</svg>
		</div>
	);
};

/** Small spaced footer line, kept above the reel's bottom UI. */
export const Footer: React.FC<{left: string; right?: string; color?: string}> = ({
	left,
	right = 'ZERO TO ONE',
	color = colors.grey,
}) => (
	<div
		style={{
			display: 'flex',
			justifyContent: 'space-between',
			fontFamily: fonts.sans,
			fontWeight: 600,
			fontSize: 24,
			letterSpacing: '0.2em',
			textTransform: 'uppercase',
			color,
		}}
	>
		<span>{left}</span>
		<span>{right}</span>
	</div>
);
