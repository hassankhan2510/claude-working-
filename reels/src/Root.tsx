import React from 'react';
import {Composition} from 'remotion';
import {REEL} from './brand';
import {
	BrandIntro,
	BRAND_INTRO_DURATION,
	brandIntroDefaults,
	type BrandIntroProps,
} from './compositions/BrandIntro';
import {
	SessionAnnouncement,
	SESSION_ANNOUNCEMENT_DURATION,
	sessionAnnouncementDefaults,
	type SessionAnnouncementProps,
} from './compositions/SessionAnnouncement';
import {
	calculateVoiceoverMetadata,
	VoiceoverReel,
	voiceoverReelDefaults,
} from './compositions/VoiceoverReel';

// Templates. Each one is rendered from a job file in reels/jobs/.
export const RemotionRoot: React.FC = () => (
	<>
		<Composition
			id="VoiceoverReel"
			component={VoiceoverReel}
			durationInFrames={300}
			{...REEL}
			defaultProps={voiceoverReelDefaults}
			calculateMetadata={calculateVoiceoverMetadata}
		/>
		<Composition
			id="SessionAnnouncement"
			component={SessionAnnouncement as React.FC<Record<string, unknown>>}
			durationInFrames={SESSION_ANNOUNCEMENT_DURATION}
			{...REEL}
			defaultProps={sessionAnnouncementDefaults as SessionAnnouncementProps & Record<string, unknown>}
		/>
		<Composition
			id="BrandIntro"
			component={BrandIntro as React.FC<Record<string, unknown>>}
			durationInFrames={BRAND_INTRO_DURATION}
			{...REEL}
			defaultProps={brandIntroDefaults as BrandIntroProps & Record<string, unknown>}
		/>
	</>
);
