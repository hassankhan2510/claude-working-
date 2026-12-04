import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {colors, contact, fonts, SAFE} from '../brand';
import {Background} from '../components/Background';
import {LogoMark} from '../components/LogoMark';
import {Wordmark} from '../components/Wordmark';
import {Eyebrow, Footer, Headline, Reveal, Rule, SceneFade} from '../components/ui';

export type Stat = {value: string; label: string};

export type BrandIntroProps = {
	lines: string[];
	punchline: string;
	stats: Stat[];
	closingHeadline: string;
	closingText: string;
};

export const brandIntroDefaults: BrandIntroProps = {
	lines: ['You don’t need an idea.', 'You don’t need a product.', 'You don’t need a degree.'],
	punchline: 'You just need the drive.',
	stats: [
		{value: '100+', label: 'live participants in flagship sessions'},
		{value: '6', label: 'sessions delivered, all of them free'},
		{value: '4.4/5', label: 'average rating for our national session'},
		{value: '50+', label: 'volunteers across research, content, design and events'},
	],
	closingHeadline: 'From zero to one.',
	closingText: 'Free sessions, mentorship and opportunities for every founder in the making.',
};

export const BRAND_INTRO_DURATION = 450;

// Scene timings (frames at 30 fps)
const S1 = {from: 0, dur: 105};
const S2 = {from: 95, dur: 125};
const S3 = {from: 210, dur: 130};
const S4 = {from: 330, dur: 120};

export const BrandIntro: React.FC<BrandIntroProps> = (props) => {
	const frame = useCurrentFrame();
	const toRed = interpolate(frame, [S4.from, S4.from + 14], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill>
			<Background />
			<AbsoluteFill style={{opacity: toRed}}>
				<Background variant="red" />
			</AbsoluteFill>

			<Sequence from={S1.from} durationInFrames={S1.dur}>
				<SceneFade duration={S1.dur}>
					<LogoScene />
				</SceneFade>
			</Sequence>

			<Sequence from={S2.from} durationInFrames={S2.dur}>
				<SceneFade duration={S2.dur}>
					<StatementScene lines={props.lines} punchline={props.punchline} />
				</SceneFade>
			</Sequence>

			<Sequence from={S3.from} durationInFrames={S3.dur}>
				<SceneFade duration={S3.dur}>
					<StatsScene stats={props.stats} />
				</SceneFade>
			</Sequence>

			<Sequence from={S4.from} durationInFrames={S4.dur}>
				<ClosingScene headline={props.closingHeadline} text={props.closingText} />
			</Sequence>
		</AbsoluteFill>
	);
};

const LogoScene: React.FC = () => (
	<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 90}}>
		<LogoMark size={420} drawStart={6} />
		<Reveal delay={38}>
			<Wordmark fontSize={72} />
		</Reveal>
	</AbsoluteFill>
);

const StatementScene: React.FC<{lines: string[]; punchline: string}> = ({lines, punchline}) => (
	<AbsoluteFill
		style={{
			padding: `${SAFE.top}px ${SAFE.side}px ${SAFE.bottom}px`,
			justifyContent: 'center',
			gap: 26,
		}}
	>
		{lines.map((line, i) => (
			<Reveal key={line} delay={6 + i * 14}>
				<Headline text={line} size={92} color="#BDBDC6" />
			</Reveal>
		))}
		<div style={{height: 40}} />
		<Reveal delay={6 + lines.length * 14 + 12}>
			<Headline text={punchline} size={150} />
		</Reveal>
		<div style={{marginTop: 20}}>
			<Rule delay={6 + lines.length * 14 + 26} width={180} />
		</div>
	</AbsoluteFill>
);

const StatsScene: React.FC<{stats: Stat[]}> = ({stats}) => (
	<AbsoluteFill
		style={{
			padding: `${SAFE.top}px ${SAFE.side}px ${SAFE.bottom}px`,
			justifyContent: 'center',
		}}
	>
		<Reveal delay={4}>
			<Eyebrow>At a glance</Eyebrow>
		</Reveal>
		<Reveal delay={8}>
			<div style={{marginTop: 24, marginBottom: 70}}>
				<Headline text="Built by builders." size={110} />
			</div>
		</Reveal>
		<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 50, rowGap: 70}}>
			{stats.map((s, i) => (
				<Reveal key={s.label} delay={18 + i * 10}>
					<div style={{borderTop: `6px solid ${colors.red}`, paddingTop: 26}}>
						<CountUp value={s.value} delay={18 + i * 10} />
						<div
							style={{
								fontFamily: fonts.sans,
								fontSize: 32,
								lineHeight: 1.35,
								color: '#C9C9D1',
								marginTop: 12,
							}}
						>
							{s.label}
						</div>
					</div>
				</Reveal>
			))}
		</div>
	</AbsoluteFill>
);

/** Counts the leading number up, e.g. "100+" → 0+ … 100+, "4.4/5" → 0.0/5 … 4.4/5. */
const CountUp: React.FC<{value: string; delay: number}> = ({value, delay}) => {
	const frame = useCurrentFrame();
	const match = value.match(/^([\d.]+)(.*)$/);
	let shown = value;
	if (match) {
		const target = parseFloat(match[1]);
		const decimals = (match[1].split('.')[1] ?? '').length;
		const t = interpolate(frame - delay, [0, 34], [0, 1], {
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
			easing: Easing.out(Easing.cubic),
		});
		shown = (target * t).toFixed(decimals) + match[2];
	}
	return (
		<div style={{fontFamily: fonts.serif, fontSize: 150, lineHeight: 1, color: colors.white}}>
			{shown}
		</div>
	);
};

const ClosingScene: React.FC<{headline: string; text: string}> = ({headline, text}) => (
	<AbsoluteFill
		style={{
			padding: `${SAFE.top}px ${SAFE.side}px ${SAFE.bottom}px`,
			justifyContent: 'space-between',
		}}
	>
		<Reveal delay={8}>
			<Wordmark fontSize={44} showTagline={false} onRed />
		</Reveal>
		<div>
			<Reveal delay={14}>
				<Headline text={headline} size={170} dotColor={colors.white} />
			</Reveal>
			<div style={{margin: '40px 0'}}>
				<Rule delay={24} color={colors.white} width={160} />
			</div>
			<Reveal delay={28}>
				<div style={{fontFamily: fonts.sans, fontSize: 42, lineHeight: 1.4, color: colors.white, maxWidth: 860}}>
					{text}
				</div>
			</Reveal>
			<Reveal delay={42}>
				<div
					style={{
						marginTop: 70,
						display: 'inline-block',
						background: colors.white,
						color: colors.red,
						fontFamily: fonts.sans,
						fontWeight: 800,
						fontSize: 44,
						padding: '26px 44px',
						borderRadius: 999,
					}}
				>
					Follow {contact.instagram}
				</div>
			</Reveal>
		</div>
		<Reveal delay={50}>
			<Footer left={contact.email} color="rgba(255,255,255,0.8)" />
		</Reveal>
	</AbsoluteFill>
);
