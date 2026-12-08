import React from 'react';
import {Composition} from 'remotion';
import {REEL} from './brand';
import {AmbassadorPoster, ambassadorPosterDefaults, POSTER_4x5} from './posters/AmbassadorPoster';
import {Certificate, CERTIFICATE_A4, certificateDefaults} from './posters/Certificate';
import {PartnershipPoster, partnershipPosterDefaults} from './posters/PartnershipPoster';
import {ThankYouPoster, thankYouPosterDefaults} from './posters/ThankYouPoster';
import {EcosystemHype, ECOSYSTEM_HYPE} from './compositions/linkedin/EcosystemHype';
import {HypeDesignPost} from './compositions/linkedin/HypeDesigns';
import {IndustryCollab, INDUSTRY_COLLAB} from './compositions/linkedin/IndustryCollab';
import {PartnershipEditorial, PartnershipGlass, PartnershipSplit, partnershipVariantDefaults} from './posters/PartnershipVariants';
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
	calculateSessionPromoMetadata,
	SessionPromo,
	type SessionPromoProps,
} from './compositions/promo/SessionPromo';
import {
	calculateLinkedInMetadata,
	LINKEDIN,
	LinkedInPromo,
	type LinkedInPromoProps,
} from './compositions/linkedin/LinkedInPromo';
import {
	calculateVoiceoverMetadata,
	VoiceoverReel,
	voiceoverReelDefaults,
} from './compositions/VoiceoverReel';

// Templates. Each one is rendered from a job file in reels/jobs/.
export const RemotionRoot: React.FC = () => (
	<>
		<Composition
			id="SessionPromo"
			component={SessionPromo}
			durationInFrames={300}
			{...REEL}
			defaultProps={{
				audio: 'voiceovers/saad-siddique-session.mp3',
				captions: [],
				speaker: {name: 'Speaker Name', photo: 'speakers/saad-siddique.png'},
				highlight: 'Microsoft',
				infoBar: 'MON 7 DEC · 9 PM PKT',
				beats: [{type: 'hook', start: 0}],
				emphasis: [],
			} satisfies SessionPromoProps}
			calculateMetadata={calculateSessionPromoMetadata}
		/>
		<Composition id="PartnershipSplit" component={PartnershipSplit} {...POSTER_4x5} defaultProps={partnershipVariantDefaults} />
		<Composition id="PartnershipEditorial" component={PartnershipEditorial} {...POSTER_4x5} defaultProps={partnershipVariantDefaults} />
		<Composition id="PartnershipGlass" component={PartnershipGlass} {...POSTER_4x5} defaultProps={partnershipVariantDefaults} />
		<Composition id="EcosystemHype" component={EcosystemHype} {...ECOSYSTEM_HYPE} />
		<Composition id="IndustryCollab" component={IndustryCollab} {...INDUSTRY_COLLAB} />
		<Composition id="HypeDesignPost" component={HypeDesignPost} width={1080} height={1350} fps={30} durationInFrames={150} defaultProps={{design: 'tayyaba' as const}} />
		<Composition id="ThankYouPoster" component={ThankYouPoster} {...POSTER_4x5} defaultProps={thankYouPosterDefaults} />
		<Composition id="PartnershipPoster" component={PartnershipPoster} {...POSTER_4x5} defaultProps={partnershipPosterDefaults} />
		<Composition id="Certificate" component={Certificate} {...CERTIFICATE_A4} defaultProps={certificateDefaults} />
		<Composition id="AmbassadorPoster" component={AmbassadorPoster} {...POSTER_4x5} defaultProps={ambassadorPosterDefaults} />
		<Composition
			id="LinkedInPromo"
			component={LinkedInPromo}
			durationInFrames={300}
			{...LINKEDIN}
			defaultProps={{
				audio: 'voiceovers/microsoft-session-linkedin.mp3',
				captions: [],
				speaker: {name: 'Speaker Name', photo: 'speakers/saad-siddique.png'},
				header: 'Live Session',
				infoBar: 'MON 7 DEC · 9 PM PKT',
				highlight: 'Microsoft',
				beats: [{type: 'question', start: 0, eyebrow: 'A question'}],
				endCard: {title: 'Title', sub: 'Sub', cta: 'Register'},
			} satisfies LinkedInPromoProps}
			calculateMetadata={calculateLinkedInMetadata}
		/>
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
