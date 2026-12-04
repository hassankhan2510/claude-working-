import React, {useMemo} from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {type Caption, createTikTokStyleCaptions} from '@remotion/captions';
import {colors, fonts} from '../brand';

const clean = (s: string) => s.trim().toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

/**
 * Native short-video captions: 2–4 words at a time, heavy white type with a
 * dark outline; the word being spoken sits on a red box. Words in `emphasis`
 * stay red.
 */
export const KineticCaptions: React.FC<{
	captions: Caption[];
	emphasis?: string[];
	hidden?: (ms: number) => boolean;
	/** Vertical centre of the caption block, in px. */
	y?: number;
	windowMs?: number;
}> = ({captions, emphasis = [], hidden, y = 1330, windowMs = 800}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const nowMs = (frame / fps) * 1000;
	const emph = useMemo(() => new Set(emphasis.map(clean)), [emphasis]);

	const pages = useMemo(
		() => createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: windowMs}).pages,
		[captions, windowMs],
	);

	const index = pages.findIndex((p, i) => {
		const end = pages[i + 1]?.startMs ?? p.startMs + p.durationMs + 600;
		return nowMs >= p.startMs && nowMs < end;
	});
	if (index === -1) return null;
	const page = pages[index];
	if (hidden?.(nowMs)) return null;

	const pageFrame = frame - Math.round((page.startMs / 1000) * fps);
	const enter = spring({frame: pageFrame, fps, config: {damping: 14, stiffness: 220}, durationInFrames: 7});

	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div
				style={{
					position: 'absolute',
					left: 70,
					right: 150,
					top: y,
					transform: `translateY(-50%) scale(${0.9 + 0.1 * enter})`,
					opacity: enter,
					display: 'flex',
					flexWrap: 'wrap',
					justifyContent: 'center',
					alignItems: 'center',
					columnGap: 20,
					rowGap: 10,
				}}
			>
				{page.tokens.map((t, i) => {
					const word = t.text.trim();
					if (!word) return null;
					const active = nowMs >= t.fromMs && nowMs < t.toMs + 60;
					const isEmph = emph.has(clean(word));
					const wFrame = frame - Math.round((t.fromMs / 1000) * fps);
					const popScale = active ? 1 + 0.08 * spring({frame: wFrame, fps, config: {damping: 9, stiffness: 300}, durationInFrames: 6}) : 1;
					return (
						<span
							key={`${t.fromMs}-${i}`}
							style={{
								fontFamily: fonts.sans,
								fontWeight: 900,
								fontSize: 76,
								lineHeight: 1.08,
								letterSpacing: '-0.02em',
								color: isEmph && !active ? colors.redGlow : colors.white,
								background: active ? colors.red : 'transparent',
								borderRadius: 14,
								padding: '2px 14px 8px',
								margin: '0 -8px',
								transform: `scale(${popScale}) rotate(${active ? -1.5 : 0}deg)`,
								display: 'inline-block',
								WebkitTextStroke: active ? '0px transparent' : '9px rgba(0,0,0,0.85)',
								paintOrder: 'stroke fill',
								textShadow: '0 8px 24px rgba(0,0,0,0.6)',
							}}
						>
							{word}
						</span>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
