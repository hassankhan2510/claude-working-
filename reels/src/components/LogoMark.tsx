import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../brand';

/**
 * The Cohort Zero mark: an open ring (gap at the top-left) and a centre dot.
 * `drawStart` is the frame where the ring starts drawing itself.
 * Pass `animate={false}` for a static mark.
 */
export const LogoMark: React.FC<{
	size: number;
	drawStart?: number;
	animate?: boolean;
	color?: string;
	glow?: boolean;
	hideDot?: boolean;
}> = ({size, drawStart = 0, animate = true, color, glow = true, hideDot = false}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const r = 70;
	const circumference = 2 * Math.PI * r;
	const arcDegrees = 291; // from ~11 o'clock clockwise round to 9 o'clock
	const arcLength = (arcDegrees / 360) * circumference;

	const draw = animate
		? interpolate(frame - drawStart, [0, 32], [0, 1], {
				extrapolateLeft: 'clamp',
				extrapolateRight: 'clamp',
				easing: Easing.bezier(0.65, 0, 0.35, 1),
			})
		: 1;
	const dot = animate
		? spring({frame: frame - drawStart - 22, fps, config: {damping: 9, stiffness: 160}})
		: 1;

	const id = React.useId().replace(/:/g, '');
	const stroke = color ?? `url(#g${id})`;

	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 200 200"
			style={{
				overflow: 'visible',
				filter: glow ? `drop-shadow(0 0 ${size * 0.06}px ${colors.red}AA)` : undefined,
			}}
		>
			<defs>
				<linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
					<stop offset="0%" stopColor={colors.redGlow} />
					<stop offset="100%" stopColor="#E3122C" />
				</linearGradient>
			</defs>
			<circle
				cx={100}
				cy={100}
				r={r}
				fill="none"
				stroke={stroke}
				strokeWidth={22}
				strokeLinecap="round"
				strokeDasharray={`${arcLength * draw} ${circumference}`}
				transform="rotate(-105 100 100)"
			/>
			{hideDot ? null : <circle cx={100} cy={100} r={15 * Math.max(0, dot)} fill={color ?? colors.redGlow} />}
		</svg>
	);
};
