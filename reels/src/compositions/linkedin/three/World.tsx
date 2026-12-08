import React, {useLayoutEffect, useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {useCurrentFrame, Easing} from 'remotion';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {BEATS, BT, C, CITIES, CITY_COORDS, CITY_LEAD, CITY_STEP, T} from '../hypeTimeline';

// ---------------------------------------------------------------------------
// The 3D world behind the hype reel. One canvas for the whole video; each
// scene has its own set and camera move, all lit with that scene's colours:
//   hook / finale / end  chrome Cohort Zero ring in a field of dust
//   industry             night skyline the camera flies over (blue)
//   academia             corridor of columns with a mirror floor (violet)
//   students             a swarm of glowing spheres bursting out (lime)
//   faces                floating glass shards (orange / pink)
//   cities               3D map of Pakistan, cities light up and link
//   stats                a tunnel of rings (red / pink)
// ---------------------------------------------------------------------------

const W = 1080;
const H = 1350;

const rand = (seed: number) => {
	const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
};
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => Easing.inOut(Easing.cubic)(clamp01(v));

type SceneKey = 'hook' | 'pillars' | 'industry' | 'academia' | 'students' | 'faces' | 'cities' | 'stats' | 'finale' | 'end';
const ORDER: SceneKey[] = ['hook', 'pillars', 'industry', 'academia', 'students', 'faces', 'cities', 'stats', 'finale', 'end'];

const sceneAt = (f: number): SceneKey => {
	let s: SceneKey = 'hook';
	for (const k of ORDER) if (f >= T[k]) s = k;
	return s;
};

/** Which "set" the pillars slam shows: one per beat, then all three. */
const pillarSet = (f: number): 'industry' | 'academia' | 'students' | 'all' => {
	if (f < BEATS[BT.pillars + 1]) return 'industry';
	if (f < BEATS[BT.pillars + 2]) return 'academia';
	if (f < BEATS[BT.pillars + 3]) return 'students';
	return 'all';
};

const beatKick = (f: number) => {
	const last = BEATS.filter((b) => b <= f).pop() ?? 0;
	return Math.exp(-(f - last) / 4);
};

// ---------------------------------------------------------------- shared bits

const Environment: React.FC = () => {
	const {gl, scene} = useThree();
	useMemo(() => {
		const pm = new THREE.PMREMGenerator(gl);
		scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
		gl.toneMapping = THREE.ACESFilmicToneMapping;
		gl.toneMappingExposure = 1.05;
	}, [gl, scene]);
	return null;
};

/** Huge inside-out sphere with a vertical gradient: the sky of every set. */
const Sky: React.FC<{top: string; bottom: string; mid?: string}> = ({top, bottom, mid}) => {
	const mat = useMemo(
		() =>
			new THREE.ShaderMaterial({
				side: THREE.BackSide,
				depthWrite: false,
				uniforms: {top: {value: new THREE.Color()}, mid: {value: new THREE.Color()}, bottom: {value: new THREE.Color()}},
				vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
				fragmentShader:
					'uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(mid, top, smoothstep(0.0, 0.7, h)) : mix(mid, bottom, smoothstep(0.0, 0.6, -h)); gl_FragColor = vec4(c,1.0); }',
			}),
		[],
	);
	mat.uniforms.top.value.set(top);
	mat.uniforms.mid.value.set(mid ?? bottom);
	mat.uniforms.bottom.value.set(bottom);
	return (
		<mesh material={mat} renderOrder={-1}>
			<sphereGeometry args={[120, 32, 16]} />
		</mesh>
	);
};

const Fog: React.FC<{color: string; near: number; far: number}> = ({color, near, far}) => {
	const {scene} = useThree();
	if (!(scene.fog instanceof THREE.Fog)) scene.fog = new THREE.Fog(color, near, far);
	const fog = scene.fog as THREE.Fog;
	fog.color.set(color);
	fog.near = near;
	fog.far = far;
	return null;
};

const Camera: React.FC<{pos: [number, number, number]; look: [number, number, number]; fov?: number; roll?: number}> = ({pos, look, fov = 40, roll = 0}) => {
	const {camera} = useThree();
	const f = useCurrentFrame();
	useLayoutEffect(() => {
		const cam = camera as THREE.PerspectiveCamera;
		cam.position.set(...pos);
		cam.up.set(Math.sin(roll), Math.cos(roll), 0);
		cam.lookAt(...look);
		cam.fov = fov;
		cam.near = 0.05;
		cam.far = 400;
		cam.updateProjectionMatrix();
	}, [camera, f, pos, look, fov, roll]);
	return null;
};

const dotTexture = (() => {
	let tex: THREE.Texture | null = null;
	return () => {
		if (tex) return tex;
		const c = document.createElement('canvas');
		c.width = c.height = 64;
		const g = c.getContext('2d')!;
		const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
		grd.addColorStop(0, 'rgba(255,255,255,1)');
		grd.addColorStop(0.35, 'rgba(255,255,255,0.55)');
		grd.addColorStop(1, 'rgba(255,255,255,0)');
		g.fillStyle = grd;
		g.fillRect(0, 0, 64, 64);
		tex = new THREE.CanvasTexture(c);
		return tex;
	};
})();

/** Glowing dust drifting toward the camera. */
const Dust: React.FC<{color: string; count?: number; speed?: number; spread?: number; size?: number; opacity?: number}> = ({color, count = 900, speed = 0.06, spread = 14, size = 0.09, opacity = 0.85}) => {
	const f = useCurrentFrame();
	const base = useMemo(() => {
		const a = new Float32Array(count * 3);
		for (let i = 0; i < count; i++) {
			a[i * 3] = (rand(i * 3 + 1) - 0.5) * spread * 2;
			a[i * 3 + 1] = (rand(i * 3 + 2) - 0.5) * spread * 1.6;
			a[i * 3 + 2] = -rand(i * 3 + 3) * 40;
		}
		return a;
	}, [count, spread]);
	const geo = useMemo(() => {
		const g = new THREE.BufferGeometry();
		g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
		return g;
	}, [count]);
	const pos = geo.getAttribute('position') as THREE.BufferAttribute;
	for (let i = 0; i < count; i++) {
		let z = base[i * 3 + 2] + f * speed;
		z = ((((z + 40) % 48) + 48) % 48) - 40; // wrap into [-40, 8)
		pos.setXYZ(i, base[i * 3], base[i * 3 + 1] + Math.sin(f / 30 + i) * 0.05, z);
	}
	pos.needsUpdate = true;
	return (
		<points geometry={geo}>
			<pointsMaterial map={dotTexture()} color={color} size={size} sizeAttenuation transparent opacity={opacity} depthWrite={false} blending={THREE.AdditiveBlending} />
		</points>
	);
};

/** The Cohort Zero mark in chrome: a 291° ring plus a centre dot. */
const HeroRing: React.FC<{
	position?: [number, number, number];
	scale?: number;
	rotation?: [number, number, number];
	draw?: number;
	color?: string;
	emissive?: string;
	emissiveIntensity?: number;
	dot?: number;
}> = ({position = [0, 0, 0], scale = 1, rotation = [0, 0, 0], draw = 1, color = C.red, emissive = '#000000', emissiveIntensity = 0, dot = 1}) => {
	const arc = Math.max(0.01, draw) * ((291 / 360) * Math.PI * 2);
	const geo = useMemo(() => new THREE.TorusGeometry(1, 0.3, 48, 220, arc), [arc]);
	return (
		<group position={position} scale={scale} rotation={rotation}>
			{/* the arc starts at the 9 o'clock end and runs round to 11 o'clock, like the logo */}
			<mesh geometry={geo} rotation={[0, 0, (174 / 180) * Math.PI]}>
				<meshPhysicalMaterial color={color} metalness={0.75} roughness={0.12} clearcoat={1} clearcoatRoughness={0.05} emissive={emissive} emissiveIntensity={emissiveIntensity} />
			</mesh>
			<mesh scale={0.22 * dot}>
				<sphereGeometry args={[1, 48, 32]} />
				<meshPhysicalMaterial color={color} metalness={0.6} roughness={0.15} clearcoat={1} emissive={emissive} emissiveIntensity={emissiveIntensity * 1.4} />
			</mesh>
		</group>
	);
};

// ---------------------------------------------------------------- sets

const SKY = {
	hook: {top: '#2A0613', mid: '#0B0410', bottom: '#030308'},
	industry: {top: '#0A2A7A', mid: '#061033', bottom: '#020410'},
	academia: {top: '#3B1678', mid: '#130828', bottom: '#05030D'},
	students: {top: '#3E5A06', mid: '#0E1404', bottom: '#030502'},
	faces: {top: '#5A1A08', mid: '#1A0610', bottom: '#050308'},
	cities: {top: '#063A4A', mid: '#04121E', bottom: '#020509'},
	stats: {top: '#5A0624', mid: '#1A0412', bottom: '#050207'},
	finale: {top: '#FF5A2A', mid: '#C2103A', bottom: '#2A0010'},
	all: {top: '#24124A', mid: '#0A0A1E', bottom: '#030308'},
};

const HookSet: React.FC<{local: number; dur: number}> = ({local, dur}) => {
	const t = local / dur;
	return (
		<>
			<Sky {...SKY.hook} />
			<Fog color="#06030A" near={6} far={40} />
			<Camera pos={[0, 0, 9 - t * 1.5]} look={[0, 0, 0]} fov={40 - beatKick(local) * 1.5} />
			<pointLight position={[4, 3, 5]} intensity={140} color={C.orange} />
			<pointLight position={[-5, -2, 3]} intensity={90} color={C.red} />
			<HeroRing position={[2.2, -1.6, -1]} scale={2.3} rotation={[0.5 + t * 0.2, -0.5 + local * 0.012, 0.1]} draw={ease(local / 40)} color={C.red} emissive={C.red} emissiveIntensity={0.08} />
			<Dust color={C.orange} />
		</>
	);
};

/** Instanced boxes: a night city with lit roofs. */
const Skyline: React.FC<{glow: number}> = ({glow}) => {
	const N = 26;
	const towers = useMemo(() => {
		const list: {x: number; z: number; h: number; w: number; lit: boolean}[] = [];
		for (let i = 0; i < N; i++)
			for (let j = 0; j < N; j++) {
				const x = (i - N / 2) * 1.25 + (rand(i * 91 + j) - 0.5) * 0.3;
				if (Math.abs(x) < 1.1) continue; // a boulevard down the middle
				const z = -j * 1.25 + 4;
				const centre = 1 - Math.min(1, Math.abs(x) / 16);
				list.push({x, z, h: 0.6 + Math.pow(rand(i * 7 + j * 13), 2.2) * 6 * (0.5 + centre), w: 0.55 + rand(i + j * 5) * 0.45, lit: rand(i * 3 + j * 17) > 0.72});
			}
		return list;
	}, []);
	const body = useMemo(() => new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({color: '#0B1430', metalness: 0.85, roughness: 0.28}), towers.length), [towers]);
	const roofs = useMemo(() => {
		const lit = towers.filter((t) => t.lit);
		return {list: lit, mesh: new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({color: C.cyan, toneMapped: false}), lit.length)};
	}, [towers]);
	useMemo(() => {
		const m = new THREE.Matrix4();
		towers.forEach((t, k) => {
			m.compose(new THREE.Vector3(t.x, t.h / 2 - 2, t.z), new THREE.Quaternion(), new THREE.Vector3(t.w, t.h, t.w));
			body.setMatrixAt(k, m);
		});
		body.instanceMatrix.needsUpdate = true;
		roofs.list.forEach((t, k) => {
			m.compose(new THREE.Vector3(t.x, t.h - 2 + 0.03, t.z), new THREE.Quaternion(), new THREE.Vector3(t.w * 1.02, 0.06, t.w * 1.02));
			roofs.mesh.setMatrixAt(k, m);
		});
		roofs.mesh.instanceMatrix.needsUpdate = true;
	}, [towers, body, roofs]);
	(roofs.mesh.material as THREE.MeshBasicMaterial).color.set(C.cyan).multiplyScalar(0.6 + glow * 0.8);
	return (
		<>
			<primitive object={body} />
			<primitive object={roofs.mesh} />
			<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, -10]}>
				<planeGeometry args={[80, 80]} />
				<meshStandardMaterial color="#030612" metalness={0.9} roughness={0.35} />
			</mesh>
		</>
	);
};

const IndustrySet: React.FC<{local: number; dur: number; strong?: boolean}> = ({local, dur, strong}) => {
	const t = local / dur;
	const z = 7 - t * (strong ? 4 : 9);
	return (
		<>
			<Sky {...SKY.industry} />
			<Fog color="#040B24" near={4} far={strong ? 30 : 26} />
			<Camera pos={[0.4, 2.2 + (strong ? 1.2 : 0), z]} look={[0, 0.2, z - 8]} fov={46 - beatKick(local) * 2} roll={-0.06 + t * 0.06} />
			<pointLight position={[0, 4, z - 4]} intensity={strong ? 160 : 90} color={C.cyan} distance={30} />
			<pointLight position={[-6, 6, z - 14]} intensity={200} color={C.blue} distance={40} />
			<Skyline glow={beatKick(local)} />
			<Dust color={C.cyan} opacity={0.6} spread={10} />
		</>
	);
};

const Corridor: React.FC = () => {
	const cols = useMemo(() => Array.from({length: 22}, (_, i) => i), []);
	return (
		<>
			{cols.map((i) => {
				const z = 2 - i * 3.2;
				return [-2.6, 2.6].map((x) => (
					<group key={`${i}${x}`} position={[x, 0, z]}>
						<mesh position={[0, 0.6, 0]}>
							<cylinderGeometry args={[0.32, 0.36, 6.2, 40]} />
							<meshStandardMaterial color="#D9D2F2" metalness={0.25} roughness={0.35} />
						</mesh>
						<mesh position={[0, 3.8, 0]}>
							<boxGeometry args={[1, 0.25, 1]} />
							<meshStandardMaterial color="#E7E1FA" metalness={0.2} roughness={0.4} />
						</mesh>
						<mesh position={[0, -2.6, 0]}>
							<boxGeometry args={[1, 0.25, 1]} />
							<meshStandardMaterial color="#E7E1FA" metalness={0.2} roughness={0.4} />
						</mesh>
					</group>
				));
			})}
			{/* mirror floor and a beam overhead */}
			<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.75, -30]}>
				<planeGeometry args={[30, 90]} />
				<meshStandardMaterial color="#0C0718" metalness={1} roughness={0.12} />
			</mesh>
			<mesh position={[0, 4.1, -30]}>
				<boxGeometry args={[6.8, 0.3, 90]} />
				<meshStandardMaterial color="#1A1033" metalness={0.6} roughness={0.4} />
			</mesh>
		</>
	);
};

const AcademiaSet: React.FC<{local: number; dur: number; strong?: boolean}> = ({local, dur, strong}) => {
	const t = local / dur;
	const z = 6 - t * (strong ? 5 : 10);
	return (
		<>
			<Sky {...SKY.academia} />
			<Fog color="#0F0620" near={5} far={42} />
			<Camera pos={[Math.sin(local / 40) * 0.4, 0.3, z]} look={[0, 0.5, z - 10]} fov={50 - beatKick(local) * 2} roll={Math.sin(local / 50) * 0.04} />
			{Array.from({length: 7}, (_, i) => (
				<pointLight key={i} position={[0, 3.4, 2 - i * 9]} intensity={strong ? 140 : 90} color={i % 2 ? C.pink : C.violet} distance={16} />
			))}
			<Corridor />
			<Dust color={C.pink} opacity={0.55} spread={6} />
		</>
	);
};

/** Instanced glowing spheres bursting out, then orbiting. */
const Swarm: React.FC<{local: number; colors: string[]; count?: number; burst?: number; converge?: number; center?: [number, number, number]; size?: number}> = ({local, colors, count = 260, burst = 1, converge = 0, center = [2.2, -0.8, -3], size = 1}) => {
	const mesh = useMemo(() => {
		const m = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({metalness: 0.5, roughness: 0.2}), count);
		for (let i = 0; i < count; i++) m.setColorAt(i, new THREE.Color(colors[i % colors.length]));
		m.position.set(0, 0, 0);
		if (m.instanceColor) m.instanceColor.needsUpdate = true;
		return m;
	}, [count, colors]);
	const mtx = new THREE.Matrix4();
	const q = new THREE.Quaternion();
	for (let i = 0; i < count; i++) {
		const u = rand(i * 2 + 1) * 2 - 1;
		const th = rand(i * 2 + 2) * Math.PI * 2;
		const dir = new THREE.Vector3(Math.sqrt(1 - u * u) * Math.cos(th), u, Math.sqrt(1 - u * u) * Math.sin(th));
		const out = (1 - Math.exp(-local / 10)) * burst;
		const r = (1.2 + rand(i + 77) * 5.5) * out * (1 - converge) + 0.05;
		const spin = local * (0.004 + rand(i + 5) * 0.01);
		const p = dir.multiplyScalar(r).applyAxisAngle(new THREE.Vector3(0, 1, 0), spin);
		const s = (0.025 + Math.pow(rand(i + 9), 3) * 0.13) * size * (0.4 + 0.6 * Math.min(1, local / 6));
		mtx.compose(p, q, new THREE.Vector3(s, s, s));
		mesh.setMatrixAt(i, mtx);
	}
	mesh.instanceMatrix.needsUpdate = true;
	return (
		<group position={center}>
			<primitive object={mesh} />
		</group>
	);
};

const StudentsSet: React.FC<{local: number; dur: number; strong?: boolean}> = ({local, dur, strong}) => {
	const t = local / dur;
	return (
		<>
			<Sky {...SKY.students} />
			<Fog color="#050804" near={6} far={30} />
			<Camera pos={[Math.sin(t * 1.2) * 9, 1.2, Math.cos(t * 1.2) * 9]} look={[0, 0, 0]} fov={44 - beatKick(local) * 2.5} />
			<pointLight position={[0, 0, 0]} intensity={strong ? 220 : 120} color={C.lime} distance={20} />
			<pointLight position={[5, 6, 4]} intensity={90} color={C.yellow} />
			<Swarm local={local} colors={[C.lime, C.yellow, '#9BE22A', '#ffffff']} center={[1.5, -0.5, -2]} />
			<Dust color={C.lime} opacity={0.5} />
		</>
	);
};

const AllSet: React.FC<{local: number}> = ({local}) => (
	<>
		<Sky {...SKY.all} />
		<Fog color="#07071A" near={6} far={34} />
		<Camera pos={[0, 0.4, 8.5 - local * 0.03]} look={[0, 0, 0]} fov={42 - beatKick(local) * 2} />
		<pointLight position={[-5, 2, 4]} intensity={150} color={C.blue} />
		<pointLight position={[5, 2, 4]} intensity={150} color={C.pink} />
		<pointLight position={[0, -4, 4]} intensity={150} color={C.lime} />
		<HeroRing position={[2.6, -2.2, -2]} scale={2} rotation={[0.6, -0.4 + local * 0.02, 0]} color="#E9E9F2" />
		<Swarm local={local + 20} colors={[C.blue, C.violet, C.lime, C.pink, C.cyan]} count={200} center={[2.4, -2, -4]} />
		<Dust color="#ffffff" opacity={0.45} />
	</>
);

const Shards: React.FC<{local: number}> = ({local}) => {
	const items = useMemo(() => Array.from({length: 46}, (_, i) => i), []);
	return (
		<>
			{items.map((i) => {
				const x = (rand(i + 1) - 0.5) * 14;
				const y = (rand(i + 2) - 0.5) * 16;
				const z = -2 - rand(i + 3) * 14;
				const s = 0.25 + rand(i + 4) * 0.7;
				return (
					<mesh key={i} position={[x, y + Math.sin(local / 30 + i) * 0.3, z]} rotation={[local * 0.01 * (1 + rand(i)), local * 0.013 + i, i]} scale={s}>
						<octahedronGeometry args={[1, 0]} />
						<meshPhysicalMaterial color={i % 3 === 0 ? C.pink : i % 3 === 1 ? C.orange : '#ffffff'} metalness={0.9} roughness={0.08} clearcoat={1} flatShading />
					</mesh>
				);
			})}
		</>
	);
};

const FacesSet: React.FC<{local: number}> = ({local}) => (
	<>
		<Sky {...SKY.faces} />
		<Fog color="#0C0408" near={6} far={26} />
		<Camera pos={[Math.sin(local / 70) * 1.2, 0, 8]} look={[0, 0, -4]} fov={44 - beatKick(local) * 1.5} />
		<pointLight position={[-6, 4, 4]} intensity={200} color={C.orange} />
		<pointLight position={[6, -4, 2]} intensity={200} color={C.pink} />
		<Shards local={local} />
		<Dust color={C.orange} opacity={0.5} />
	</>
);

const MapSet: React.FC<{local: number; dur: number}> = ({local, dur}) => {
	const t = local / dur;
	const idx = Math.floor((local - CITY_LEAD) / CITY_STEP);
	const pts = CITIES.map((c) => {
		const [lon, lat] = CITY_COORDS[c];
		return new THREE.Vector3((lon - 70.6) * 0.62, 0, -(lat - 29.6) * 0.62);
	});
	const lineGeo = useMemo(() => new THREE.BufferGeometry(), []);
	const shown = pts.slice(0, Math.max(0, Math.min(pts.length, idx + 1)));
	const hub = pts[0];
	const seg: number[] = [];
	shown.forEach((p, i) => {
		if (i === 0) return;
		seg.push(hub.x, 0.02, hub.z, p.x, 0.02, p.z);
	});
	lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(seg.length ? seg : [0, 0, 0, 0, 0, 0], 3));
	return (
		<>
			<Sky {...SKY.cities} />
			<Fog color="#030B14" near={6} far={28} />
			<Camera pos={[Math.sin(t * 0.8 - 0.4) * 3, 6.2 - t * 0.8, 5.5 - t * 0.6]} look={[0, -0.6, -0.6]} fov={44 - beatKick(local) * 1.5} />
			<pointLight position={[0, 5, 2]} intensity={120} color={C.cyan} />
			<group position={[0, -1.4, -0.6]}>
				<gridHelper args={[30, 60, '#2BA3C4', '#145A73']} />
				<lineSegments geometry={lineGeo}>
					<lineBasicMaterial color={C.cyan} transparent opacity={0.75} />
				</lineSegments>
				{pts.map((p, i) => {
					const on = i <= idx;
					const age = local - (CITY_LEAD + i * CITY_STEP);
					const pop = on ? 1.4 + Math.exp(-age / 3) * 2 : 0.8;
					const colr = i === idx ? '#ffffff' : on ? C.cyan : '#1B4F63';
					return (
						<group key={i} position={[p.x, 0, p.z]}>
							<mesh position={[0, 0.06, 0]} scale={0.07 * pop}>
								<sphereGeometry args={[1, 20, 14]} />
								<meshBasicMaterial color={colr} toneMapped={false} />
							</mesh>
							{on ? (
								<mesh position={[0, 0.5 * Math.min(1, age / 5), 0]} scale={[0.015, Math.min(1, age / 5) * 1.0, 0.015]}>
									<cylinderGeometry args={[1, 1, 1, 8]} />
									<meshBasicMaterial color={C.cyan} transparent opacity={0.7} toneMapped={false} />
								</mesh>
							) : null}
						</group>
					);
				})}
			</group>
			<Dust color={C.cyan} opacity={0.4} />
		</>
	);
};

const Tunnel: React.FC<{local: number}> = ({local}) => {
	const rings = useMemo(() => Array.from({length: 26}, (_, i) => i), []);
	return (
		<>
			{rings.map((i) => {
				const z = -i * 2.4 + ((local * 0.12) % 2.4);
				const col = [C.red, C.pink, C.orange][i % 3];
				return (
					<mesh key={i} position={[0, 0, z]} rotation={[0, 0, i * 0.3 + local * 0.01]}>
						<torusGeometry args={[3.2, 0.06, 12, 96]} />
						<meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.9} metalness={0.6} roughness={0.3} />
					</mesh>
				);
			})}
		</>
	);
};

const StatsSet: React.FC<{local: number}> = ({local}) => (
	<>
		<Sky {...SKY.stats} />
		<Fog color="#0A0208" near={3} far={40} />
		<Camera pos={[1.1, 0.4, 6 - local * 0.05]} look={[0.6, 0, -20]} fov={50 - beatKick(local) * 3} roll={local * 0.002} />
		<pointLight position={[0, 0, 0]} intensity={60} color={C.pink} />
		<Tunnel local={local} />
		<Dust color={C.pink} opacity={0.5} speed={0.2} />
	</>
);

const FinaleSet: React.FC<{local: number; slam: boolean}> = ({local, slam}) => (
	<>
		<Sky {...(slam ? SKY.finale : SKY.all)} />
		<Fog color={slam ? '#7A0A24' : '#07071A'} near={8} far={34} />
		<Camera pos={[Math.sin(local / 30) * 1.2, 0.3, 9 - local * 0.02]} look={[0, 0, 0]} fov={42 - beatKick(local) * 3} />
		<pointLight position={[-4, 4, 5]} intensity={slam ? 260 : 120} color={slam ? '#FFD1A0' : C.blue} />
		<pointLight position={[4, -3, 5]} intensity={slam ? 200 : 120} color={slam ? C.red : C.lime} />
		<HeroRing position={[1.9, -2.4, -1.5]} scale={2.4} rotation={[0.55, -0.6 + local * 0.025, 0.1]} color={slam ? '#FFFFFF' : '#E9E9F2'} emissive={slam ? C.orange : '#000'} emissiveIntensity={slam ? 0.12 : 0} />
		<Swarm local={local + 30} colors={slam ? ['#ffffff', '#FFD1A0', C.yellow] : [C.blue, C.violet, C.lime]} count={200} center={[1.9, -2.4, -3]} converge={slam ? Math.min(0.55, (local - 30) / 40) : 0} />
		<Dust color="#ffffff" opacity={0.6} />
	</>
);

const EndSet: React.FC<{local: number}> = ({local}) => (
	<>
		<Sky {...SKY.hook} />
		<Fog color="#06030A" near={6} far={40} />
		<Camera pos={[0, 0, 8]} look={[0, 0, 0]} fov={40} />
		<pointLight position={[3, 3, 5]} intensity={160} color={C.orange} />
		<pointLight position={[-3, 1, 4]} intensity={110} color={C.red} />
		<pointLight position={[0, -3, 5]} intensity={60} color="#ffffff" />
		{/* sits where the HTML end card leaves room for the logo */}
		<HeroRing position={[0, 1.09, 0]} scale={0.45} rotation={[Math.sin(local / 25) * 0.25, Math.sin(local / 35) * 0.35, 0]} draw={ease(local / 28)} dot={clamp01((local - 18) / 8)} color={C.red} emissive={C.red} emissiveIntensity={0.1} />
		<Dust color={C.orange} opacity={0.5} />
	</>
);

// ---------------------------------------------------------------- world

const SetFor: React.FC<{f: number}> = ({f}) => {
	const s = sceneAt(f);
	const next = ORDER[ORDER.indexOf(s) + 1];
	const start = T[s];
	const dur = (next ? T[next] : BEATS[BT.last]) - start;
	const local = f - start;
	switch (s) {
		case 'hook':
			return <HookSet local={local} dur={dur} />;
		case 'pillars': {
			const set = pillarSet(f);
			if (set === 'industry') return <IndustrySet local={local + 40} dur={120} strong />;
			if (set === 'academia') return <AcademiaSet local={local + 40} dur={120} strong />;
			if (set === 'students') return <StudentsSet local={local + 6} dur={60} strong />;
			return <AllSet local={f - BEATS[BT.pillars + 3]} />;
		}
		case 'industry':
			return <IndustrySet local={local} dur={dur} />;
		case 'academia':
			return <AcademiaSet local={local} dur={dur} />;
		case 'students':
			return <StudentsSet local={local} dur={dur} />;
		case 'faces':
			return <FacesSet local={local} />;
		case 'cities':
			return <MapSet local={local} dur={dur} />;
		case 'stats':
			return <StatsSet local={local} />;
		case 'finale':
			return <FinaleSet local={local} slam={f >= BEATS[BT.finale + 3]} />;
		default:
			return <EndSet local={local} />;
	}
};

export const World: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<ThreeCanvas width={W} height={H} style={{position: 'absolute', inset: 0}} gl={{antialias: true}}>
			<Environment />
			<ambientLight intensity={0.12} />
			<SetFor f={f} />
		</ThreeCanvas>
	);
};

