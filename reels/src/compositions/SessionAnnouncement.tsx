import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, contact, fonts, SAFE} from '../brand';
import {Background} from '../components/Background';
import {LogoMark} from '../components/LogoMark';
import {Wordmark} from '../components/Wordmark';
import {Eyebrow, Footer, Headline, Portrait, Reveal, Rule, Tag} from '../components/ui';

export type Speaker = {
	name: string;
	role: string;
	/** File in reels/public, e.g. "speakers/khayyam-akbar.jpg", or a full https URL. */
	photo: string;
};

export type SessionAnnouncementProps = {
	eyebrow: string;
	tag: string;
	title: string;
	hook?: string;
	speakers: Speaker[];
	date: string;
	details: string;
	cta: string;
};

export const sessionAnnouncementDefaults: SessionAnnouncementProps = {
	eyebrow: 'Cohort Zero presents',
	tag: 'Featured · Diplomacy & Leadership',
	title: 'The Art of Communication: How to Talk So People Listen.',
	hook: 'Ideas don’t win. Communication does.',
	speakers: [
		{
			name: 'Ambassador (Retd.) Khayyam Akbar',
			role: 'CEO, Multronica Solutions (Pvt) Ltd · former Ambassador to Spain and Andorra',
			photo: 'speakers/khayyam-akbar.jpg',
		},
	],
	date: 'Date announced soon',
	details: 'Live online · Free for every student',
	cta: 'Register free · link in bio',
};

export const SESSION_ANNOUNCEMENT_DURATION = 360;

export const SessionAnnouncement: React.FC<SessionAnnouncementProps> = ({
	eyebrow,
	tag,
	title,
	hook,
	speakers,
	date,
	details,
	cta,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const two = speakers.length > 1;
	const portraitSize = two ? 360 : 400;
	const titleSize = title.length > 48 ? 88 : title.length > 30 ? 104 : 124;

	// gentle pulse on the call-to-action once everything has landed
	const pulse = 1 + 0.035 * Math.max(0, Math.sin(((frame - 200) / fps) * Math.PI * 1.6)) * (frame > 200 ? 1 : 0);
	const ctaIn = spring({frame: frame - 150, fps, config: {damping: 12}});

	// slow push-in on the whole poster for life
	const zoom = interpolate(frame, [0, 360], [1, 1.015]);

	return (
		<AbsoluteFill>
			<Background />
			<AbsoluteFill
				style={{
					padding: `${SAFE.top - 60}px ${SAFE.side}px ${SAFE.bottom - 40}px`,
					display: 'flex',
					flexDirection: 'column',
					transform: `scale(${zoom})`,
				}}
			>
				{/* Header */}
				<Reveal delay={0}>
					<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
						<div style={{display: 'flex', alignItems: 'center', gap: 22}}>
							<LogoMark size={64} drawStart={0} glow={false} />
							<Wordmark fontSize={30} showTagline={false} />
						</div>
						<Eyebrow size={22} color={colors.grey}>
							Founders’ Files
						</Eyebrow>
					</div>
				</Reveal>

				{/* Speakers */}
				<div
					style={{
						marginTop: 40,
						display: 'flex',
						justifyContent: 'center',
						gap: 50,
					}}
				>
					{speakers.map((s, i) => (
						<Portrait key={s.name} src={s.photo} size={portraitSize} delay={10 + i * 8} />
					))}
				</div>

				{/* Text block */}
				<div style={{marginTop: 56, display: 'flex', flexDirection: 'column', gap: 22}}>
					<Reveal delay={30}>
						<Eyebrow>{eyebrow}</Eyebrow>
					</Reveal>
					<Reveal delay={36}>
						<Tag>{tag}</Tag>
					</Reveal>
					<Reveal delay={44}>
						<Headline text={title} size={titleSize} />
					</Reveal>
					<Rule delay={58} />
					{hook ? (
						<Reveal delay={64}>
							<div style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: 40, color: colors.white}}>
								{hook}
							</div>
						</Reveal>
					) : null}
					<div style={{display: 'flex', flexDirection: two ? 'row' : 'column', gap: two ? 40 : 6, marginTop: 6}}>
						{speakers.map((s, i) => (
							<Reveal key={s.name} delay={76 + i * 8} style={{flex: 1}}>
								<div style={{fontFamily: fonts.sans, fontWeight: 700, fontSize: two ? 36 : 42, color: colors.white}}>
									{s.name}
								</div>
								<div style={{fontFamily: fonts.sans, fontSize: two ? 26 : 30, lineHeight: 1.4, color: '#B5B5BE', marginTop: 6}}>
									{s.role}
								</div>
							</Reveal>
						))}
					</div>
				</div>

				<div style={{flex: 1, minHeight: 34}} />

				{/* Date + CTA */}
				<Reveal delay={110}>
					<div
						style={{
							background: colors.card,
							border: '1px solid rgba(255,255,255,0.08)',
							borderRadius: 28,
							padding: '30px 36px',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'space-between',
							gap: 24,
						}}
					>
						<div>
							<div style={{fontFamily: fonts.serif, fontSize: 64, color: colors.white, lineHeight: 1}}>{date}</div>
							<div style={{fontFamily: fonts.sans, fontSize: 28, color: '#B5B5BE', marginTop: 12}}>{details}</div>
						</div>
					</div>
				</Reveal>
				<div
					style={{
						marginTop: 28,
						transform: `scale(${pulse * (0.9 + ctaIn * 0.1)})`,
						opacity: Math.min(1, ctaIn),
						background: colors.red,
						borderRadius: 999,
						padding: '28px 0',
						textAlign: 'center',
						fontFamily: fonts.sans,
						fontWeight: 800,
						fontSize: 42,
						color: colors.white,
						boxShadow: `0 0 60px rgba(200,16,46,0.45)`,
					}}
				>
					{cta}
				</div>
				<div style={{marginTop: 34}}>
					<Reveal delay={170}>
						<Footer left={contact.instagram} />
					</Reveal>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
