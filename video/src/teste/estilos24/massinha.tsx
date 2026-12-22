// D) MASSINHA 3D: os mesmos personagens modelados em massinha (three.js), 12 poses por segundo, luz de estúdio.
import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { acao, tremor } from "../../estilo/dinamica";
import { mola, pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { FONTES_CSS } from "../../estilo/tintaPapel";
import { c01, falando, k01, lerp, TT } from "./comum";

type V3 = [number, number, number];
let tex: THREE.CanvasTexture | null = null;
/** relevo de massinha: amassados largos + marcas de dedo */
const relevo = () => {
  if (tex) return tex;
  const n = 512, c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d")!; g.fillStyle = "#808080"; g.fillRect(0, 0, n, n);
  let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 260; i++) { const x = r() * n, y = r() * n, R = 14 + r() * 46, v = r() > 0.5 ? 255 : 0; for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, R); gr.addColorStop(0, `rgba(${v},${v},${v},0.2)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`); g.fillStyle = gr; g.fillRect(x + ox - R, y + oy - R, 2 * R, 2 * R); } }
  for (let i = 0; i < 16; i++) { const x = r() * n, y = r() * n, rot = r() * 6; g.save(); g.translate(x, y); g.rotate(rot); g.strokeStyle = "rgba(40,40,40,0.22)"; g.lineWidth = 1.6; for (let k = 3; k < 24; k += 3.4) { g.beginPath(); g.ellipse(0, 0, k * 0.8, k * 1.15, 0, 0.4, 5.6); g.stroke(); } g.restore(); }
  tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; return tex;
};
const Mat: React.FC<{ cor: string; liso?: boolean; rep?: number }> = ({ cor, liso, rep = 1.4 }) => {
  const m = useMemo(() => { const t = relevo().clone(); t.repeat.set(rep * 2, rep); t.needsUpdate = true; return t; }, [rep]);
  return <meshPhysicalMaterial color={cor} roughness={liso ? 0.25 : 0.66} bumpMap={liso ? undefined : m} bumpScale={liso ? 0 : 5} sheen={liso ? 0 : 0.35} sheenRoughness={0.6} sheenColor="#fff2df" side={THREE.DoubleSide} />;
};
const B: React.FC<{ p?: V3; r?: number; s?: V3; rot?: V3; cor: string; liso?: boolean; arg?: number[]; seg?: number }> = ({ p = [0, 0, 0], r = 1, s = [1, 1, 1], rot = [0, 0, 0], cor, liso, arg, seg = 28 }) => (
  <mesh position={p} scale={s} rotation={rot} castShadow receiveShadow><sphereGeometry args={[r, seg, seg, ...(arg ?? [])] as never} /><Mat cor={cor} liso={liso} /></mesh>
);
/** rolinho entre dois pontos */
const Rolo: React.FC<{ a: V3; b: V3; r: number; cor: string }> = ({ a, b, r, cor }) => {
  const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), L = D.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.clone().normalize());
  return <mesh position={A.clone().addScaledVector(D, 0.5)} quaternion={q} castShadow receiveShadow><capsuleGeometry args={[r, Math.max(0.01, L), 10, 22]} /><Mat cor={cor} rep={0.8} /></mesh>;
};
const Anel: React.FC<{ p: V3; r: number; t: number; cor: string; s?: V3; rot?: V3 }> = ({ p, r, t, cor, s = [1, 1, 1], rot = [Math.PI / 2, 0, 0] }) => <mesh position={p} rotation={rot} scale={s} castShadow receiveShadow><torusGeometry args={[r, t, 14, 48]} /><Mat cor={cor} /></mesh>;
const ESC = "#2b1a10";
type Cara = "ok" | "medo" | "susto" | "ri" | "triste" | "dorme" | "fala";
const Rosto: React.FC<{ e: Cara; dx: number; y: number; z: number; r?: number; boca?: number; bico?: boolean; pisca?: boolean; olho?: number; bar?: boolean }> = ({ e, dx, y, z, r = 0.105, boca = 0, bico, pisca: p, olho = 0, bar }) => {
  const fech = e === "dorme" || e === "ri" || p, gr = e === "susto" ? 1.3 : e === "medo" ? 1.15 : 1, abre = e === "susto" ? 0.9 : e === "ri" ? 1 : boca;
  return (
    <group>
      {[-1, 1].map((l) => fech ? (
        <mesh key={l} position={[l * dx, y - (e === "ri" ? 0.05 : -0.02), z + 0.03]} rotation={[0, 0, e === "ri" ? 0 : Math.PI]}><torusGeometry args={[r * 0.95, 0.028, 8, 20, Math.PI]} /><Mat cor={ESC} liso /></mesh>
      ) : (
        <group key={l}><B p={[l * dx + olho * 0.04, y, z]} r={r * gr} s={[0.85, 1.12, 0.55]} cor={ESC} liso /><B p={[l * dx + olho * 0.04 - 0.03, y + 0.05, z + 0.055 * gr]} r={0.032} cor="#ffffff" liso seg={12} /></group>
      ))}
      {(e === "medo" || e === "triste" || e === "susto") && [-1, 1].map((l) => <Rolo key={l} a={[l * (dx - 0.07), y + 0.27, z - 0.02]} b={[l * (dx + 0.09), y + 0.19, z - 0.05]} r={0.024} cor={ESC} />)}
      {bico && <B p={[0, y - 0.13, z + 0.12]} r={0.075} s={[1.25, 0.8, 0.8]} cor={ESC} liso />}
      {abre > 0.3 ? <B p={[0, y - 0.31, z + 0.05]} r={0.105} s={[e === "ri" ? 1.4 : 0.9, 0.5 + abre * 0.65, 0.4]} cor="#7a2d22" liso /> : (
        <mesh position={[0, y - (e === "medo" || e === "triste" ? 0.36 : 0.27), z + 0.07]} rotation={[0, 0, e === "medo" || e === "triste" ? 0 : Math.PI]}><torusGeometry args={[0.085, 0.022, 8, 18, Math.PI]} /><Mat cor={bar ? "#f6dcbc" : ESC} liso /></mesh>
      )}
      {[-1, 1].map((l) => <B key={l} p={[l * (dx + 0.2), y - 0.17, z - 0.09]} r={0.11} s={[1, 0.66, 0.35]} cor="#f3a99a" />)}
    </group>
  );
};
const LA = "#fdf0da";
const fib = (n: number, i: number): V3 => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), t = i * 2.39996; return [Math.cos(t) * r, y, Math.sin(t) * r]; };
const Ovelha3: React.FC<{ e: Cara; mE: V3; mD: V3; cab?: V3; boca?: number; olho?: number; pisca?: boolean; children?: React.ReactNode }> = ({ e, mE, mD, cab = [0, 0, 0], boca = 0, olho = 0, pisca: pi, children }) => (
  <group>
    {[-1, 1].map((l) => <B key={l} p={[l * 0.36, 0.13, 0.08]} r={0.24} s={[1, 0.68, 1.15]} cor="#8a5631" />)}
    <B p={[0, 0.98, 0]} r={0.82} s={[1, 0.9, 0.85]} cor={LA} />
    {Array.from({ length: 46 }, (_, i) => { const [x, y, z] = fib(46, i); return <B key={i} p={[x * 0.8, 0.98 + y * 0.7, z * 0.68]} r={0.235 + (i % 4) * 0.014} cor={LA} seg={16} />; })}
    <Anel p={[0, 1.08, 0]} r={0.99} t={0.085} s={[1, 0.86, 1.7]} cor="#b47543" />
    <Rolo a={[0.34, 1.0, 0.86]} b={[0.44, 0.58, 0.9]} r={0.075} cor="#b47543" /><Rolo a={[0.2, 1.0, 0.88]} b={[0.18, 0.66, 0.92]} r={0.075} cor="#8f5a32" />
    {([[mE, -1], [mD, 1]] as [V3, number][]).map(([m, l]) => { const o: V3 = [l * 0.72, 1.45, 0.2]; return <group key={l}>{[0, 0.3, 0.6, 0.86].map((t, i) => <B key={i} p={[lerp(o[0], m[0], t), lerp(o[1], m[1], t), lerp(o[2], m[2], t)]} r={0.215 - i * 0.008} cor={LA} seg={16} />)}<B p={m} r={0.165} cor="#8a5631" /></group>; })}
    <group position={[0, 1.72, 0.08]} rotation={cab}>
      <B p={[0, 0.62, 0]} r={0.86} s={[1.02, 0.9, 0.88]} cor={LA} />
      {Array.from({ length: 13 }, (_, i) => { const t = -0.35 + (i / 12) * (Math.PI + 0.7); return <B key={i} p={[-Math.cos(t) * 0.8, 0.56 - Math.sin(t) * 0.62, 0.22]} r={0.2} cor={LA} seg={16} />; })}
      {[-0.48, -0.24, 0, 0.24, 0.48].map((x, i) => <B key={i} p={[x, 0.98 + (i % 2 ? 0.02 : -0.02), 0.6 - Math.abs(x) * 0.26]} r={0.165} cor={LA} seg={16} />)}
      <Rosto e={e} dx={0.31} y={0.64} z={0.73} r={0.115} boca={boca} bico pisca={pi} olho={olho} />
      {[-1, 1].map((l) => <group key={l} position={[l * 0.88, 0.72, 0.05]} rotation={[0, l * 0.25, l * 0.62]}><B p={[l * 0.1, -0.26, 0]} r={0.36} s={[0.62, 1.05, 0.32]} cor={LA} /><B p={[l * 0.1, -0.28, 0.08]} r={0.25} s={[0.6, 1.05, 0.26]} cor="#f2b7a6" /></group>)}
      <group position={[0, 0.98, -0.06]} rotation={[-0.1, 0, 0]}>
        <B r={0.88} s={[1, 0.86, 0.96]} cor="#f3dfb6" arg={[0, Math.PI * 2, 0, Math.PI / 2]} /><Anel p={[0, 0.08, 0]} r={0.87} t={0.1} s={[1, 0.97, 1.25]} cor="#b47543" />
      </group>
      <B p={[0, 0.3, -0.62]} r={0.72} s={[1.05, 1.25, 0.36]} cor="#ead3a4" />
    </group>
    {children}
  </group>
);
type Pele = { tunica: string; pele: string; cabelo: string; barba?: boolean; veu?: string; cacho?: boolean };
const Pessoa3: React.FC<Pele & { e: Cara; mE: V3; mD: V3; cab?: V3; boca?: number; pisca?: boolean; olho?: number; cinza?: string }> = ({ tunica, pele, cabelo, barba, veu, cacho, e, mE, mD, cab = [0, 0, 0], boca = 0, pisca: pi, olho = 0, cinza }) => {
  const c = (x: string) => cinza ?? x;
  const perfil = useMemo(() => [[0, 0], [0.8, 0], [0.86, 0.08], [0.78, 0.5], [0.62, 1.05], [0.56, 1.5], [0.44, 1.78], [0.2, 1.9], [0, 1.92]].map(([x, y]) => new THREE.Vector2(x, y)), []);
  return (
    <group>
      {[-1, 1].map((l) => <B key={l} p={[l * 0.32, 0.08, 0.62]} r={0.2} s={[1, 0.6, 1.3]} cor={c(pele)} />)}
      <mesh castShadow receiveShadow position={[0, 0.06, 0]} scale={[1, 1, 0.86]}><latheGeometry args={[perfil, 40]} /><Mat cor={c(tunica)} rep={1} /></mesh>
      <Anel p={[0, 1.12, 0]} r={0.62} t={0.08} s={[1, 0.88, 1.5]} cor={c("#8a5631")} />
      {([[mE, -1], [mD, 1]] as [V3, number][]).map(([m, l]) => <group key={l}><Rolo a={[l * 0.46, 1.62, 0.05]} b={[lerp(l * 0.46, m[0], 0.8), lerp(1.62, m[1], 0.8), lerp(0.05, m[2], 0.8)]} r={0.185} cor={c(tunica)} /><B p={m} r={0.165} cor={c(pele)} /></group>)}
      <group position={[0, 1.88, 0.02]} rotation={cab}>
        <B p={[0, 0.62, 0]} r={0.72} s={[1, 0.98, 0.92]} cor={c(pele)} />
        {!cinza && <><Rosto e={e} dx={0.25} y={0.66} z={0.63} r={0.09} boca={boca} pisca={pi} olho={olho} bar={barba} /><B p={[0, 0.52, 0.7]} r={0.075} cor={pele} /></>}
        {barba && <><B p={[0, 0.6, 0.02]} r={0.75} s={[1.01, 1.0, 0.95]} cor={c(cabelo)} arg={[0, Math.PI * 2, Math.PI * 0.57, Math.PI * 0.43]} />{Array.from({ length: 11 }, (_, i) => { const t = -0.25 + (i / 10) * (Math.PI + 0.5); return <B key={i} p={[-Math.cos(t) * 0.68, 0.44 - Math.sin(t) * 0.1, Math.sin(t) * 0.6]} r={0.13} cor={c(cabelo)} seg={16} />; })}</>}
        {!veu && !cacho && <B p={[0, 0.7, -0.05]} r={0.76} s={[1, 0.98, 0.98]} cor={c(cabelo)} arg={[0, Math.PI * 2, 0, Math.PI * 0.4]} rot={[-0.2, 0, 0]} />}
        {cacho && Array.from({ length: 20 }, (_, i) => { const [x, y, z] = fib(40, i); return <B key={i} p={[x * 0.62, 0.74 + y * 0.6, z * 0.58 - 0.12]} r={0.24} cor={c(cabelo)} seg={16} />; })}
        {veu && <><B p={[0, 0.66, -0.07]} r={0.83} cor={c(veu)} arg={[Math.PI * 0.86, Math.PI * 1.28, 0, Math.PI * 0.86]} /><B p={[0, 0.7, -0.03]} r={0.82} s={[1, 1.02, 0.98]} cor={c(veu)} arg={[0, Math.PI * 2, 0, Math.PI * 0.3]} /><B p={[0, -0.02, -0.4]} r={0.78} s={[1.05, 1.15, 0.42]} cor={c(veu)} /></>}
      </group>
    </group>
  );
};
const Arv: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => <group position={[x, 0, z]} scale={s}><Rolo a={[0, 0, 0]} b={[0, 3.2, 0]} r={0.22} cor="#9a6a43" />{([[0, 4, 0, 1], [-0.8, 3.6, 0.2, 0.72], [0.8, 3.65, 0.1, 0.76], [0.2, 4.6, -0.2, 0.7]] as number[][]).map(([a, b, c, r], i) => <B key={i} p={[a, b, c]} r={r} cor={i % 2 ? "#8fbf62" : "#7aad52"} />)}</group>;
const Chao: React.FC<{ x: number; cor: string; morro: string }> = ({ x, cor, morro }) => (
  <group position={[x, 0, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[46, 24]} /><Mat cor={cor} rep={9} /></mesh>
    {([[-7, -7.5, 5], [1.5, -9, 6], [9, -7.5, 4.6]] as V3[]).map(([a, z, r], i) => <B key={i} p={[a, -r * 0.42, z]} r={r} s={[1.4, 0.8, 0.6]} cor={morro} seg={40} />)}
    {([[-4.4, 5.6, -8, 0.8], [5.2, 6.3, -8, 0.95]] as number[][]).map(([a, y, z, s], i) => <group key={i} position={[a, y, z]} scale={s}><B r={0.8} cor="#fffaf0" /><B p={[-0.85, -0.15, 0]} r={0.58} cor="#fffaf0" /><B p={[0.9, -0.12, 0]} r={0.62} cor="#fffaf0" /></group>)}
  </group>
);
const RedeM: React.FC = () => {
  const g = useMemo(() => { const p = new THREE.PlaneGeometry(4.6, 1.7, 40, 14), a = p.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getY(i), u = x / 2.3, est = 1 - 0.62 * u * u; a.setXYZ(i, x, 0.95 * u * u + 0.42 * Math.pow(Math.abs(z), 1.8) * est, z * est); } p.computeVertexNormals(); return p; }, []);
  return <mesh geometry={g} castShadow receiveShadow><Mat cor="#e9b83f" rep={2} /></mesh>;
};
const Prato3: React.FC = () => <group><mesh castShadow receiveShadow><cylinderGeometry args={[0.52, 0.36, 0.1, 36]} /><Mat cor="#fffaf0" /></mesh><B p={[0, 0.2, 0]} r={0.32} s={[1.1, 0.72, 0.85]} cor="#d68f45" />{[-0.12, 0.1].map((x, i) => <Rolo key={i} a={[x - 0.05, 0.42, 0.1]} b={[x + 0.05, 0.41, -0.06]} r={0.02} cor="#a9662c" />)}</group>;
const Cam: React.FC<{ p: V3; o: V3; fov?: number }> = ({ p, o, fov = 30 }) => { const { camera } = useThree(); const c = camera as THREE.PerspectiveCamera; c.position.set(...p); c.fov = fov; c.lookAt(...o); c.updateProjectionMatrix(); c.updateMatrixWorld(); return null; };

const IR: Pele = { tunica: "#3f8fae", pele: "#d8a077", cabelo: "#3f2718", barba: true }, MA: Pele = { tunica: "#d9694c", pele: "#ecbd96", cabelo: "#4a2f1e", veu: "#f6e5bd" }, PR: Pele = { tunica: "#7fae45", pele: "#f3c7a2", cabelo: "#a9552a", cacho: true };
/** texto de massinha (por cima do 3D) */
const Txt: React.FC<{ x: number; y: number; tam: number; cor: string; t: string; s?: number; rot?: number; b?: number }> = ({ x, y, tam, cor, t, s = 1, rot = 0, b }) => (s <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} ><text fontFamily="Lon" fontSize={tam} textAnchor="middle" fill="#4a2412" stroke="#4a2412" strokeWidth={tam * 0.13} strokeLinejoin="round" y={tam * 0.375}>{t}</text><text filter="url(#massa)" fontFamily="Lon" fontSize={tam} textAnchor="middle" fill={cor} stroke={cor} strokeWidth={b ?? tam * 0.012} strokeLinejoin="round" y={tam * 0.36}>{t}</text></g>);
const Placa: React.FC<{ x: number; y: number; w: number; h: number; cor: string; s: number; rot?: number; children: React.ReactNode }> = ({ x, y, w, h, cor, s, rot = 0, children }) => (s <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(60, h / 2.4)} fill={cor} filter="url(#massa)" />{children}</g>);

export const Massinha: React.FC = () => {
  const { width, height } = useVideoConfig(), f = useCurrentFrame(), a = Math.floor(f / 2.5) / 12;
  const j = (i: number, q = 0.018) => Math.sin(Math.floor(a * 12) * 12.9 + i * 78.2) * q; // cada pose "respira" como massinha remodelada
  const pop = (t: number, d = 11) => mola(a, t, { damping: d, stiffness: 190 });
  const kI = acao(a, TT.I + 0.2, 0, 1, { prep: 0.25, dur: 0.17, sobra: 0.15 }), kM = acao(a, TT.M + 0.1, 0, 1, { prep: 0.2, dur: 0.17, sobra: 0.15 }), puxa = c01(acao(a, TT.V + 0.9, 0, 1, { prep: 0.25, dur: 0.17, sobra: 0.12 }));
  const cena = a < TT.N - 0.15 ? 0 : a < TT.P1 - 0.05 ? 1 : 2;
  const e3 = (t0: number, t1: number) => { const k = k01(a, t0, t1); return k * k * (3 - 2 * k); };
  const mix = (A: V3, D: V3, k: number): V3 => [lerp(A[0], D[0], k), lerp(A[1], D[1], k), lerp(A[2], D[2], k)];
  const [tx, ty] = tremor(a, [TT.E + 0.1, TT.C + 0.1], 14, 0.4);
  let cp: V3, co: V3;
  if (cena === 0) { cp = mix(mix(mix([0, 2.7, 11.6], [0, 2.6, 11], k01(a, 0, TT.I)), [1.9, 2.4, 8.2], e3(TT.I - 0.1, TT.I + 0.35)), [-1.9, 2.4, 8.2], e3(TT.M - 0.05, TT.M + 0.35)); co = mix(mix([0, 2.15, 0], [1.15, 2.0, 0], e3(TT.I - 0.1, TT.I + 0.35)), [-1.15, 2.0, 0], e3(TT.M - 0.05, TT.M + 0.35)); if (a > TT.E - 0.35) { const k = e3(TT.E - 0.35, TT.E); cp = mix(cp, [0, 2.1, 6.6], k); co = mix(co, [0, 1.75, 0], k); } }
  else if (cena === 1) { cp = mix([0, 2.5, 12.2], [2.5, 2.2, 8.6], e3(TT.C - 0.1, TT.C + 0.3)); co = mix([0, 2.35, 0], [2.7, 2.1, 0], e3(TT.C - 0.1, TT.C + 0.3)); }
  else { const k = e3(TT.P1, TT.V); cp = mix([1.2, 2.9, 11.8], [0.2, 2.6, 11], k); co = mix([0, 2.1, 0], [0, 1.75, 0], k); }
  const susto = a > TT.E, bal = Math.sin(a * 1.9) * 0.05, ac = a > TT.V + 1;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#7ecbd6, #cdeadf 62%, #fbeecb)" }}>
      <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px)` }}>
        <ThreeCanvas width={width} height={height} shadows={{ type: THREE.PCFShadowMap }} gl={{ antialias: true, toneMapping: THREE.NoToneMapping }} camera={{ fov: 30, position: cp, near: 0.1, far: 80 }}>
          <Cam p={cp} o={co} />
          <hemisphereLight args={["#eaf6ff", "#e2b27c", 1.35]} />
          <directionalLight position={[-5, 8.5, 7]} intensity={2.5} color="#fff0d2" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={9} shadow-camera-bottom={-6} shadow-radius={7} shadow-normalBias={0.03} />
          <directionalLight position={[6, 4, -5]} intensity={1.1} color="#ffd9b0" />
          <Chao x={0} cor={cena === 1 ? "#f0b65a" : cena === 2 ? "#a9cf6d" : "#efc27c"} morro={cena === 1 ? "#ec9a56" : cena === 2 ? "#7fb867" : "#a3cc77"} />
          {cena === 0 && <>
            <group position={[-2.55 + kM * 0.15, 0, -0.35]} rotation={[0, 0.32, -kM * 0.05 + j(1)]} scale={[1, 1 + j(2), 1]}><Pessoa3 {...MA} e={a > TT.M && a < TT.M + 1.3 ? "fala" : "ok"} boca={falando(a, TT.M + 0.1, TT.M + 1.2)} mE={[-0.95, 1.0, 0.25]} mD={[1.05, lerp(1.75, 2.35, kM), 0.62]} cab={[0.03, 0.2, kM * 0.07 + j(3)]} pisca={pisca(a, 2)} olho={1} /></group>
            <group position={[2.55 - kI * 0.25, 0, -0.25]} rotation={[0, -0.32, kI * 0.06 + j(4)]} scale={[1, 1 + j(5), 1]}><Pessoa3 {...IR} e={a > TT.I && a < TT.I + 1.3 ? "fala" : "triste"} boca={falando(a, TT.I + 0.2, TT.I + 1.2)} mE={[lerp(-1.0, -1.25, kI), lerp(1.45, 1.75, kI), 0.75]} mD={[0.9, 1.05, 0.3]} cab={[0.05, -0.2, 0.06 + j(6)]} pisca={pisca(a, 1)} olho={-1} /></group>
            <group position={[0, 0, 0.75]} scale={[1, 1 + j(7), 1]} rotation={[0, 0, j(8)]}><Ovelha3 e={susto ? "susto" : a > TT.M + 0.9 ? "triste" : "medo"} mE={[-0.42, 1.15, 1.12]} mD={[0.42, 1.15, 1.12]} cab={[0, a < TT.I ? 0.1 * Math.sin(a * 3) : a < TT.M ? 0.35 : a < TT.E - 0.35 ? -0.35 : 0, 0.05 * Math.sin(a * 2)]} olho={a < TT.I ? 0 : a < TT.M ? 1 : a < TT.E - 0.35 ? -1 : 0} pisca={pisca(a, 1.4)}>
              <group position={[0, 1.08, 1.2]} rotation={[-0.15, 0, 0.06]}><mesh castShadow><boxGeometry args={[0.76, 0.46, 0.16]} /><Mat cor="#a4623a" /></mesh><B p={[0.24, 0, 0.1]} r={0.06} cor="#f0c768" /><mesh position={[0, 0.27 + 0.05 * Math.sin(a * 3), -0.02]} castShadow><boxGeometry args={[0.6, 0.36, 0.04]} /><Mat cor="#8fca78" /></mesh></group>
            </Ovelha3></group>
          </>}
          {cena === 1 && ["#8cb85c", "#e2694a", "#4b9aa6", "#f3c13f"].map((c, i) => { const k = pop(TT.N - 0.1 + i * 0.1), u = i === 3 ? acao(a, TT.C, 0, 1, { prep: 0.2, dur: 0.17, sobra: 0.15 }) : 0; return <group key={i} position={[-3.75 + i * 2.5, u * 0.18, 0]} scale={[Math.max(0.01, k), Math.max(0.01, k) * (1 + j(i)), Math.max(0.01, k)]}><Pessoa3 {...[PR, IR, MA, IR][i]} cinza={c} e="ok" mE={i === 1 ? [-0.95, 2.6, 0.2] : [-0.9, 1.05, 0.3]} mD={i === 1 ? [0.95, 2.6, 0.2] : [0.9, 1.05, 0.3]} />{i === 3 && a > TT.C - 0.1 && <group position={[0, lerp(8, 3.35, pop(TT.C + 0.05)), 0]}><mesh rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[1.5, 1.0, 4]} /><Mat cor="#c8432c" /></mesh><mesh position={[0.55, 0.35, 0.1]} castShadow><boxGeometry args={[0.26, 0.6, 0.26]} /><Mat cor="#9a5a34" /></mesh></group>}</group>; })}
          {cena === 2 && <>
            <Arv x={-4.55} z={-0.6} s={1.02} /><Arv x={1.35} z={-0.6} s={1.02} />
            <group position={[-1.6, 1.15, -0.2]} rotation={[bal * 1.4, 0, bal * 0.4]}>
              <RedeM /><Rolo a={[-2.25, 0.95, 0]} b={[-2.9, 1.75, -0.35]} r={0.05} cor="#8a5631" /><Rolo a={[2.25, 0.95, 0]} b={[2.9, 1.75, -0.35]} r={0.05} cor="#8a5631" />
              <group position={[1.35, 0.42, 0]} rotation={[0, 0, Math.PI / 2 - 0.16]} scale={0.88}><group rotation={[0, 0.75, 0]}><Pessoa3 {...PR} e={ac ? "susto" : "dorme"} mE={[-0.5, 1.2, 0.72]} mD={[0.45, 1.3, 0.75]} cab={[ac ? 0.35 : 0, 0, 0]} /></group></group>
            </group>
            <group position={[3.35 + puxa * 0.2, 0, 0.7]} rotation={[0, lerp(-0.45, 0, puxa), j(8)]} scale={[1.05, 1.05 * (1 + j(7)), 1.05]}><Ovelha3 e={a > TT.V + 0.9 ? "ri" : a > TT.V ? "susto" : "ok"} mE={mix([-1.15, 1.6, 0.95], [-0.45, 1.15, 1.1], puxa)} mD={mix([-0.3, 1.5, 1.2], [0.45, 1.15, 1.1], puxa)} pisca={pisca(a, 1.4)} cab={[0, lerp(-0.25, 0, puxa), 0.05 * Math.sin(a * 3)]}><group position={mix([-1.15, 1.83, 1.1], [0, 1.28, 1.25], puxa)}><Prato3 /></group></Ovelha3></group>
          </>}
        </ThreeCanvas>
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs><style>{FONTES_CSS}</style>
            <filter id="massa" x="-10%" y="-20%" width="120%" height="150%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves={2} seed={3 + (Math.floor(a * 12) % 3)} result="t" /><feDisplacementMap in="SourceGraphic" in2="t" scale={5} result="g" />
              <feGaussianBlur in="g" stdDeviation={4.5} result="b" /><feColorMatrix in="b" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0" result="alt0" /><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={9} result="n" /><feComposite in="alt0" in2="n" operator="arithmetic" k1={0.16} k2={0.92} result="alt" />
              <feDiffuseLighting in="alt" surfaceScale={9} diffuseConstant={1.12} lightingColor="#fff6e6" result="dif"><feDistantLight azimuth={235} elevation={58} /></feDiffuseLighting>
              <feComposite in="dif" in2="g" operator="arithmetic" k1={1.08} k2={0} k3={0.06} result="cor0" /><feSpecularLighting in="alt" surfaceScale={7} specularConstant={0.4} specularExponent={22} lightingColor="#ffffff" result="sp"><feDistantLight azimuth={235} elevation={50} /></feSpecularLighting>
              <feComposite in="sp" in2="g" operator="in" result="sp1" /><feComposite in="cor0" in2="g" operator="in" result="cor1" />
              <feGaussianBlur in="g" stdDeviation={7} result="s0" /><feOffset in="s0" dx={5} dy={13} result="s1" /><feFlood floodColor="#5a2a10" floodOpacity={0.45} /><feComposite in2="s1" operator="in" result="s2" />
              <feMerge><feMergeNode in="s2" /><feMergeNode in="cor1" /><feMergeNode in="sp1" /></feMerge>
            </filter>
          </defs>
          {a < TT.I + 0.2 && <g transform={`translate(0 ${-460 * k01(a, TT.I - 0.15, TT.I + 0.15)})`}><Txt x={960} y={96} tam={112} cor="#fffaf0" t="VOCÊ TEM QUE" /><Txt x={960} y={232} tam={156} cor="#e0482e" t="AJUDAR TODO MUNDO?" /></g>}
          <Placa x={1330} y={150} w={880} h={150} cor="#fffaf0" rot={2} s={a >= TT.I + 0.1 && a < TT.M ? pop(TT.I + 0.15) : 0}><text y={32} fontFamily="Lon" fontSize={92} fill="#3b2416" textAnchor="middle">“me empresta de novo?”</text></Placa>
          <Placa x={620} y={150} w={1000} h={150} cor="#e0482e" rot={-2} s={a >= TT.M + 0.05 && a < TT.E - 0.15 ? pop(TT.M + 0.1) : 0}><text y={32} fontFamily="Lon" fontSize={92} fill="#fffaf0" textAnchor="middle">“crente tem que ajudar!”</text></Placa>
          {a >= TT.E && a < TT.N + 0.25 && <Txt x={960} y={840 + 600 * Math.pow(k01(a, TT.N - 0.05, TT.N + 0.2), 2)} tam={360} cor="#e0482e" t="ESQUECE." s={lerp(2.2, 1, k01(a, TT.E, TT.E + 0.17))} rot={-4} />}
          {cena === 1 && <><Txt x={960} y={110} tam={150} cor="#e0482e" t="4 PESSOAS" s={pop(TT.N) * (1 - k01(a, TT.C - 0.1, TT.C + 0.1))} /><Placa x={960} y={245} w={1360} h={112} cor="#fffaf0" s={pop(TT.N + 0.15) * (1 - k01(a, TT.C - 0.1, TT.C + 0.1))}><text y={28} fontFamily="Lon" fontSize={80} fill="#3b2416" textAnchor="middle">que você tem que parar de socorrer</text></Placa><Placa x={1100} y={985} w={640} h={130} cor="#e0482e" rot={-3} s={a >= TT.C ? pop(TT.C + 0.1) : 0}><text y={32} fontFamily="Lon" fontSize={92} fill="#fffaf0" textAnchor="middle">4ª: na tua casa</text></Placa></>}
          {cena === 2 && <Placa x={960} y={118} w={1240} h={164} cor="#f3c13f" rot={-1.5} s={pop(TT.P1 + 0.15)}><text y={40} fontFamily="Lon" fontSize={118} fill="#3b2416" textAnchor="middle"><tspan fill="#c8321c">1ª</tspan> NÃO QUER TRABALHAR</text></Placa>}
          {a >= TT.V && <Placa x={960} y={946} w={1600} h={214} cor="#fffaf0" rot={0.8} s={pop(TT.V, 15)}><text y={-14} fontFamily="Lon" fontSize={86} fill="#3b2416" textAnchor="middle">“se alguém não quiser trabalhar,</text><text y={76} fontFamily="Lon" fontSize={86} fill="#c8321c" textAnchor="middle">também não coma.” <tspan fill="#2f7f83" fontSize={62}>2 Ts 3:10</tspan></text></Placa>}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
