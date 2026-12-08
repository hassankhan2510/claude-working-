import {BEATS} from './volatileBeats';

export {BEATS, MUSIC_START_SEC} from './volatileBeats';

/** Scene starts, in beats (BEATS index). Beat 8 is the drop. */
export const BT = {hook: 0, pillars: 8, industry: 14, academia: 20, students: 30, faces: 38, session: 46, campus: 54, cities: 60, stats: 68, partners: 75, tayyaba: 83, team: 89, finale: 95, end: 103, last: 113};

/** Scene starts, in frames. */
export const T = Object.fromEntries(Object.entries(BT).map(([k, v]) => [k, BEATS[v]])) as Record<keyof typeof BT, number>;

/** Frame of a beat counted from a scene's first beat (global frame). */
export const beatFrame = (scene: keyof typeof BT, k: number) => BEATS[BT[scene] + k];

export const C = {
	red: '#FF2D55',
	orange: '#FF8A00',
	blue: '#2F6BFF',
	cyan: '#22E1FF',
	violet: '#8B5CF6',
	pink: '#FF4FD8',
	lime: '#C6FF3D',
	yellow: '#FFE14D',
};

export const CITY_COORDS: Record<string, [number, number]> = {
	Islamabad: [73.05, 33.68],
	Rawalpindi: [73.07, 33.6],
	Lahore: [74.35, 31.55],
	Karachi: [67.0, 24.86],
	Peshawar: [71.52, 34.01],
	Faisalabad: [73.08, 31.42],
	Multan: [71.47, 30.2],
	Bahawalpur: [71.68, 29.4],
	Sukkur: [68.86, 27.7],
	Jamshoro: [68.28, 25.43],
	Gujrat: [74.08, 32.57],
	Mardan: [72.04, 34.2],
	Gujranwala: [74.19, 32.16],
	Mianwali: [71.53, 32.58],
	'D.I. Khan': [70.9, 31.83],
	'Wah Cantt': [72.7, 33.78],
	Nawabshah: [68.41, 26.24],
	Dadu: [67.78, 26.73],
	Ghotki: [69.32, 28.0],
};

export const CITIES = Object.keys(CITY_COORDS);

/** Cities scene: first city shows at this local frame, then one every CITY_STEP frames. */
export const CITY_LEAD = 10;
export const CITY_STEP = 3;
