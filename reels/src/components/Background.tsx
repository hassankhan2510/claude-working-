import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../brand';

/**
 * The profile's signature look: near-black page, a red glow in the top-right
 * corner and a faint ring arc bleeding off the bottom-left.
 */
export const Background: React.FC<{variant?: 'dark' | 'red'}> = ({variant = 'dark'}) => {
	const frame = useCurrentFrame();
	const {width, height, durationInFrames} = useVideoConfig();
	const drift = interpolate(frame, [0, durationInFrames], [0, 1]);
	const isRed = variant === 'red';

	return (
		<AbsoluteFill style={{background: isRed ? colors.red : colors.black, overflow: 'hidden'}}>
			{!isRed ? (
				<AbsoluteFill
					style={{
						background: `radial-gradient(circle at ${82 - drift * 6}% ${10 + drift * 4}%, rgba(200,16,46,0.55) 0%, rgba(200,16,46,0.18) 28%, rgba(10,10,14,0) 55%)`,
					}}
				/>
			) : null}
			<svg
				width={width}
				height={height}
				style={{position: 'absolute', inset: 0}}
				viewBox={`0 0 ${width} ${height}`}
			>
				<circle
					cx={width * 0.12}
					cy={height * 0.86}
					r={width * 0.62}
					fill="none"
					stroke={isRed ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.045)'}
					strokeWidth={width * 0.075}
					strokeLinecap="round"
					strokeDasharray={`${width * 2.1} ${width * 10}`}
					transform={`rotate(${-150 + drift * 25} ${width * 0.12} ${height * 0.86})`}
				/>
			</svg>
		</AbsoluteFill>
	);
};
