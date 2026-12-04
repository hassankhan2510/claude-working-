import React, {useMemo} from 'react';
import {
	AbsoluteFill,
	Audio,
	type CalculateMetadataFunction,
	interpolate,
	Sequence,
	spring,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {type Caption, createTikTokStyleCaptions, type TikTokPage} from '@remotion/captions';
import {parseMedia} from '@remotion/media-parser';
import {colors, contact, fonts, REEL, SAFE} from '../brand';
import {Background} from '../components/Background';
import {LogoMark} from '../components/LogoMark';
import {Wordmark} from '../components/Wordmark';
import {Eyebrow, Footer, Headline, Portrait, Reveal} from '../components/ui';

export type VoiceoverReelProps = {
	/** File in reels/public (e.g. "voiceovers/intro.mp3") or a full https URL. */
	audio: string;
	/** Word-level captions. Filled in automatically by the render script (Whisper). */
	captions: Caption[];
	/** Small red label at the top, e.g. "Founder tip". */
	eyebrow?: string;
	/** Serif headline shown above the captions. */
	title?: string;
	/** Optional circular photo, e.g. "speakers/hassan-khan.jpg". */
	photo?: string;
	/** Words that stay on screen together (ms). Lower = fewer words per screen. */
	wordsWindowMs?: number;
	/** Adds a short branded "Follow @cohort_zero" card at the end. */
	endCard?: boolean;
	/** Set by the render script from the audio file; not needed by hand. */
	audioDurationSec?: number;
};

export const voiceoverReelDefaults: VoiceoverReelProps = {
	audio: 'voiceovers/sample.mp3',
	captions: [],
	eyebrow: 'Founders’ Files',
	title: '',
	wordsWindowMs: 1200,
	endCard: true,
};

const END_CARD_FRAMES = 75;

const resolve = (src: string) => (src.startsWith('http') ? src : staticFile(src));

export const calculateVoiceoverMetadata: CalculateMetadataFunction<VoiceoverReelProps> = async ({
	props,
}) => {
	let seconds = props.audioDurationSec;
	if (!seconds) {
		const parsed = await parseMedia({
			src: resolve(props.audio),
			fields: {slowDurationInSeconds: true},
			acknowledgeRemotionLicense: true,
		});
		seconds = parsed.slowDurationInSeconds;
	}
	const voiceFrames = Math.max(1, Math.ceil(seconds * REEL.fps) + 6);
	return {durationInFrames: voiceFrames + (props.endCard ? END_CARD_FRAMES : 0)};
};

export const VoiceoverReel: React.FC<VoiceoverReelProps> = (props) => {
	const {durationInFrames, fps} = useVideoConfig();
	const voiceFrames = durationInFrames - (props.endCard ? END_CARD_FRAMES : 0);

	const pages = useMemo(
		() =>
			createTikTokStyleCaptions({
				captions: props.captions,
				combineTokensWithinMilliseconds: props.wordsWindowMs ?? 1200,
			}).pages,
		[props.captions, props.wordsWindowMs],
	);

	return (
		<AbsoluteFill>
			<Background />
			<Audio src={resolve(props.audio)} />

			<Sequence durationInFrames={voiceFrames}>
				<Header eyebrow={props.eyebrow} title={props.title} photo={props.photo} />
				{pages.map((page, i) => {
					const from = Math.floor((page.startMs / 1000) * fps);
					const next = pages[i + 1];
					const endMs = next ? next.startMs : page.startMs + page.durationMs + 400;
					const dur = Math.max(1, Math.floor((endMs / 1000) * fps) - from);
					return (
						<Sequence key={`${page.startMs}-${i}`} from={from} durationInFrames={dur}>
							<CaptionPage page={page} hasPhoto={Boolean(props.photo)} />
						</Sequence>
					);
				})}
				<Progress total={voiceFrames} />
			</Sequence>

			{props.endCard ? (
				<Sequence from={voiceFrames} durationInFrames={END_CARD_FRAMES}>
					<EndCard />
				</Sequence>
			) : null}
		</AbsoluteFill>
	);
};

const Header: React.FC<{eyebrow?: string; title?: string; photo?: string}> = ({
	eyebrow,
	title,
	photo,
}) => (
	<AbsoluteFill style={{padding: `${SAFE.top - 60}px ${SAFE.side}px 0`}}>
		<Reveal>
			<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 22}}>
					<LogoMark size={64} glow={false} />
					<Wordmark fontSize={30} showTagline={false} />
				</div>
				{eyebrow ? (
					<Eyebrow size={22} color={colors.grey}>
						{eyebrow}
					</Eyebrow>
				) : null}
			</div>
		</Reveal>
		{photo ? (
			<div style={{marginTop: 70, display: 'flex', justifyContent: 'center'}}>
				<Portrait src={photo} size={360} delay={6} />
			</div>
		) : null}
		{title ? (
			<Reveal delay={10} style={{marginTop: photo ? 50 : 110}}>
				<Headline text={title} size={photo ? 84 : 104} align={photo ? 'center' : 'left'} />
			</Reveal>
		) : null}
	</AbsoluteFill>
);

const CaptionPage: React.FC<{page: TikTokPage; hasPhoto: boolean}> = ({page, hasPhoto}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const enter = spring({frame, fps, config: {damping: 200}, durationInFrames: 8});
	const nowMs = page.startMs + (frame / fps) * 1000;

	return (
		<AbsoluteFill
			style={{
				justifyContent: 'center',
				alignItems: 'center',
				padding: `0 ${SAFE.side}px`,
				top: hasPhoto ? 380 : 160,
			}}
		>
			<div
				style={{
					fontFamily: fonts.sans,
					fontWeight: 800,
					fontSize: 92,
					lineHeight: 1.12,
					textAlign: 'center',
					letterSpacing: '-0.01em',
					whiteSpace: 'pre-wrap',
					transform: `translateY(${(1 - enter) * 24}px) scale(${0.96 + enter * 0.04})`,
					opacity: enter,
					textShadow: '0 6px 30px rgba(0,0,0,0.55)',
				}}
			>
				{page.tokens.map((t, i) => {
					const active = nowMs >= t.fromMs && nowMs < t.toMs;
					const spoken = nowMs >= t.fromMs;
					return (
						<span
							key={`${t.fromMs}-${i}`}
							style={{
								color: active ? colors.redGlow : spoken ? colors.white : 'rgba(255,255,255,0.55)',
							}}
						>
							{t.text}
						</span>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

const Progress: React.FC<{total: number}> = ({total}) => {
	const frame = useCurrentFrame();
	const p = interpolate(frame, [0, total], [0, 1], {extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{justifyContent: 'flex-end', padding: `0 ${SAFE.side}px ${SAFE.bottom - 40}px`}}>
			<div style={{height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.12)', overflow: 'hidden'}}>
				<div style={{width: `${p * 100}%`, height: '100%', background: colors.red}} />
			</div>
			<div style={{marginTop: 30}}>
				<Footer left={contact.instagram} />
			</div>
		</AbsoluteFill>
	);
};

const EndCard: React.FC = () => {
	const frame = useCurrentFrame();
	const fade = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{opacity: fade}}>
			<Background variant="red" />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 70}}>
				<LogoMark size={260} color={colors.white} glow={false} drawStart={4} />
				<Reveal delay={12}>
					<Wordmark fontSize={60} onRed />
				</Reveal>
				<Reveal delay={20}>
					<div
						style={{
							background: colors.white,
							color: colors.red,
							fontFamily: fonts.sans,
							fontWeight: 800,
							fontSize: 46,
							padding: '26px 48px',
							borderRadius: 999,
						}}
					>
						Follow {contact.instagram}
					</div>
				</Reveal>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
