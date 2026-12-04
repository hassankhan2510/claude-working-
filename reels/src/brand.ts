import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Values from brand/BRAND_GUIDE.md
export const colors = {
	red: '#C8102E',
	redGlow: '#FB3044',
	black: '#0A0A0E',
	card: '#15151B',
	paper: '#FAFAF8',
	white: '#FFFFFF',
	grey: '#8A8A93',
} as const;

// Fonts are bundled in public/fonts (SIL Open Font License) so renders never
// depend on the network.
loadFont({
	family: 'Inter',
	url: staticFile('fonts/Inter-Variable-latin.woff2'),
	weight: '100 900',
	format: 'woff2',
});
loadFont({
	family: 'Instrument Serif',
	url: staticFile('fonts/InstrumentSerif-Regular-latin.woff2'),
	weight: '400',
	format: 'woff2',
});

export const fonts = {
	sans: "'Inter', sans-serif",
	serif: "'Instrument Serif', serif",
} as const;

export const contact = {
	email: 'cohortzero.co@gmail.com',
	instagram: '@cohort_zero',
	linkedin: 'Cohort Zero',
} as const;

// Instagram Reels / TikTok / Shorts
export const REEL = {width: 1080, height: 1920, fps: 30} as const;

// Keep text clear of the app UI at the top and bottom of a reel.
export const SAFE = {top: 260, bottom: 380, side: 90} as const;
