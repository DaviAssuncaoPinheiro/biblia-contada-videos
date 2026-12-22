// Kit MASSINHA 3D (three.js): material com relevo e marca de dedo, ovelha, pessoas, bichos, objetos, cenário e letreiros de massinha.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { continueRender, delayRender, staticFile } from "remotion";

export type V3 = [number, number, number];
export const PI = Math.PI;
export const c01 = (x: number) => Math.max(0, Math.min(1, x));
export const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
export const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
export const suave = (a: number, t0: number, t1: number) => { const k = k01(a, t0, t1); return k * k * (3 - 2 * k); };
export const mix = (A: V3, D: V3, k: number): V3 => [lerp(A[0], D[0], k), lerp(A[1], D[1], k), lerp(A[2], D[2], k)];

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
const cacheRel = new Map<number, THREE.Texture>();
const rel = (rep: number) => { let t = cacheRel.get(rep); if (!t) { t = relevo().clone(); t.repeat.set(rep * 2, rep); t.needsUpdate = true; cacheRel.set(rep, t); } return t; };
export const Mat: React.FC<{ cor: string; liso?: boolean; rep?: number }> = ({ cor, liso, rep = 1.4 }) => (
  <meshPhysicalMaterial color={cor} roughness={liso ? 0.25 : 0.66} bumpMap={liso ? undefined : rel(rep)} bumpScale={liso ? 0 : 5} sheen={liso ? 0 : 0.35} sheenRoughness={0.6} sheenColor="#fff2df" side={THREE.DoubleSide} />
);
export const G: React.FC<{ p?: V3; r?: V3; s?: number | V3; children?: React.ReactNode }> = ({ p = [0, 0, 0], r = [0, 0, 0], s = 1, children }) => {
  const e: V3 = Array.isArray(s) ? s : [s, s, s];
  return e[0] <= 0.02 || e[1] <= 0.02 ? null : <group position={p} rotation={r} scale={e}>{children}</group>;
};
export const B: React.FC<{ p?: V3; r?: number; s?: V3; rot?: V3; cor: string; liso?: boolean; arg?: number[]; seg?: number }> = ({ p = [0, 0, 0], r = 1, s = [1, 1, 1], rot = [0, 0, 0], cor, liso, arg, seg = 28 }) => (
  <mesh position={p} scale={s} rotation={rot} castShadow receiveShadow><sphereGeometry args={[r, seg, seg, ...(arg ?? [])] as never} /><Mat cor={cor} liso={liso} /></mesh>
);
export const Cx: React.FC<{ p?: V3; t: V3; r?: V3; cor: string; liso?: boolean }> = ({ p = [0, 0, 0], t, r = [0, 0, 0], cor, liso }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={t} /><Mat cor={cor} liso={liso} rep={1} /></mesh>;
export const Cil: React.FC<{ p?: V3; r1: number; r2: number; h: number; r?: V3; cor: string; seg?: number }> = ({ p = [0, 0, 0], r1, r2, h, r = [0, 0, 0], cor, seg = 32 }) => <mesh position={p} rotation={r} castShadow receiveShadow><cylinderGeometry args={[r1, r2, h, seg]} /><Mat cor={cor} rep={1} /></mesh>;
/** rolinho entre dois pontos */
export const Rolo: React.FC<{ a: V3; b: V3; r: number; cor: string }> = ({ a, b, r, cor }) => {
  const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), Ln = D.length(), qt = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.clone().normalize());
  return <mesh position={A.clone().addScaledVector(D, 0.5)} quaternion={qt} castShadow receiveShadow><capsuleGeometry args={[r, Math.max(0.01, Ln), 10, 20]} /><Mat cor={cor} rep={0.8} /></mesh>;
};
export const Anel: React.FC<{ p: V3; r: number; t: number; cor: string; s?: V3; rot?: V3 }> = ({ p, r, t, cor, s = [1, 1, 1], rot = [PI / 2, 0, 0] }) => <mesh position={p} rotation={rot} scale={s} castShadow receiveShadow><torusGeometry args={[r, t, 14, 48]} /><Mat cor={cor} /></mesh>;

// ------------------------------------------------------------------ rosto
const ESC = "#2b1a10";
export type Cara = "ok" | "medo" | "susto" | "ri" | "triste" | "dorme" | "raiva" | "firme" | "manha";
const Rosto: React.FC<{ e: Cara; dx: number; y: number; z: number; r?: number; boca?: number; bico?: boolean; pisca?: boolean; olho?: number; clara?: boolean }> = ({ e, dx, y, z, r = 0.105, boca = 0, bico, pisca: p, olho = 0, clara }) => {
  const fech = e === "dorme" || e === "ri" || p, gr = e === "susto" ? 1.3 : e === "medo" || e === "manha" ? 1.15 : 1, abre = e === "susto" ? 0.9 : e === "ri" ? 1 : e === "raiva" ? Math.max(0.75, boca) : boca, tri = e === "medo" || e === "triste" || e === "manha";
  return (
    <group>
      {[-1, 1].map((l) => fech ? (
        <mesh key={l} position={[l * dx, y - (e === "ri" ? 0.05 : -0.02), z + 0.03]} rotation={[0, 0, e === "ri" ? 0 : PI]}><torusGeometry args={[r * 0.95, 0.028, 8, 20, PI]} /><Mat cor={ESC} liso /></mesh>
      ) : (
        <group key={l}><B p={[l * dx + olho * 0.04, y, z]} r={r * gr} s={[0.85, e === "raiva" ? 0.95 : 1.12, 0.55]} cor={ESC} liso /><B p={[l * dx + olho * 0.04 - 0.03, y + 0.05, z + 0.055 * gr]} r={0.032} cor="#ffffff" liso seg={12} /></group>
      ))}
      {(tri || e === "susto") && [-1, 1].map((l) => <Rolo key={l} a={[l * (dx - 0.07), y + 0.27, z - 0.02]} b={[l * (dx + 0.09), y + 0.19, z - 0.05]} r={0.024} cor={ESC} />)}
      {(e === "raiva" || e === "firme") && [-1, 1].map((l) => <Rolo key={l} a={[l * (dx - 0.12), y + 0.13, z + 0.04]} b={[l * (dx + 0.12), y + 0.25, z - 0.03]} r={e === "raiva" ? 0.038 : 0.027} cor={ESC} />)}
      {bico && <B p={[0, y - 0.13, z + 0.12]} r={0.075} s={[1.25, 0.8, 0.8]} cor={ESC} liso />}
      {abre > 0.3 ? <B p={[0, y - 0.31, z + (clara ? 0.13 : 0.05)]} r={0.105} s={[e === "ri" || e === "raiva" ? 1.4 : 0.9, 0.5 + abre * 0.65, 0.4]} cor="#7a2d22" liso /> : (
        <mesh position={[0, y - (tri ? 0.36 : 0.27), z + (clara ? 0.15 : 0.07)]} rotation={[0, 0, tri ? 0 : PI]}><torusGeometry args={[0.085, 0.022, 8, 18, PI]} /><Mat cor={clara ? "#f6dcbc" : ESC} liso /></mesh>
      )}
      {[-1, 1].map((l) => <B key={l} p={[l * (dx + 0.2), y - 0.17, z - 0.09]} r={0.11} s={[1, 0.66, 0.35]} cor={e === "raiva" ? "#e2583f" : "#f3a99a"} />)}
    </group>
  );
};

// ------------------------------------------------------------------ ovelha
const LA = "#fdf0da";
export const fib = (n: number, i: number): V3 => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), t = i * 2.39996; return [Math.cos(t) * r, y, Math.sin(t) * r]; };
export type Pose = { e: Cara; mE?: V3; mD?: V3; cab?: V3; boca?: number; olho?: number; pisca?: boolean; passo?: number; children?: React.ReactNode };
export const Ovelha: React.FC<Pose> = ({ e, mE = [-1.05, 1.0, 0.45], mD = [1.05, 1.0, 0.45], cab = [0, 0, 0], boca = 0, olho = 0, pisca: pi, passo = 0, children }) => (
  <group>
    {[-1, 1].map((l) => <B key={l} p={[l * 0.36, 0.13 + Math.max(0, l * passo) * 0.18, 0.08 + l * passo * 0.35]} r={0.24} s={[1, 0.68, 1.15]} cor="#8a5631" />)}
    <B p={[0, 0.98, 0]} r={0.82} s={[1, 0.9, 0.85]} cor={LA} />
    {Array.from({ length: 46 }, (_, i) => { const [x, y, z] = fib(46, i); return <B key={i} p={[x * 0.8, 0.98 + y * 0.7, z * 0.68]} r={0.235 + (i % 4) * 0.014} cor={LA} seg={16} />; })}
    <Anel p={[0, 1.08, 0]} r={0.99} t={0.085} s={[1, 0.86, 1.7]} cor="#b47543" />
    <Rolo a={[0.34, 1.0, 0.86]} b={[0.44, 0.58, 0.9]} r={0.075} cor="#b47543" /><Rolo a={[0.2, 1.0, 0.88]} b={[0.18, 0.66, 0.92]} r={0.075} cor="#8f5a32" />
    {([[mE, -1], [mD, 1]] as [V3, number][]).map(([m, l]) => { const o: V3 = [l * 0.72, 1.45, 0.2]; return <group key={l}>{[0, 0.3, 0.6, 0.86].map((t, i) => <B key={i} p={mix(o, m, t)} r={0.215 - i * 0.008} cor={LA} seg={16} />)}<B p={m} r={0.165} cor="#8a5631" /></group>; })}
    <group position={[0, 1.72, 0.08]} rotation={cab}>
      <B p={[0, 0.62, 0]} r={0.86} s={[1.02, 0.9, 0.88]} cor={LA} />
      {Array.from({ length: 13 }, (_, i) => { const t = -0.35 + (i / 12) * (PI + 0.7); return <B key={i} p={[-Math.cos(t) * 0.8, 0.56 - Math.sin(t) * 0.62, 0.22]} r={0.2} cor={LA} seg={16} />; })}
      {[-0.48, -0.24, 0, 0.24, 0.48].map((x, i) => <B key={i} p={[x, 0.98 + (i % 2 ? 0.02 : -0.02), 0.6 - Math.abs(x) * 0.26]} r={0.165} cor={LA} seg={16} />)}
      <Rosto e={e} dx={0.31} y={0.64} z={0.73} r={0.115} boca={boca} bico pisca={pi} olho={olho} />
      {[-1, 1].map((l) => <group key={l} position={[l * 0.88, 0.72, 0.05]} rotation={[0, l * 0.25, l * (e === "susto" ? 1.0 : e === "triste" ? 0.35 : 0.62)]}><B p={[l * 0.1, -0.26, 0]} r={0.36} s={[0.62, 1.05, 0.32]} cor={LA} /><B p={[l * 0.1, -0.28, 0.08]} r={0.25} s={[0.6, 1.05, 0.26]} cor="#f2b7a6" /></group>)}
      <group position={[0, 0.98, -0.06]} rotation={[-0.1, 0, 0]}>
        <B r={0.88} s={[1, 0.86, 0.96]} cor="#f3dfb6" arg={[0, PI * 2, 0, PI / 2]} /><Anel p={[0, 0.08, 0]} r={0.87} t={0.1} s={[1, 0.97, 1.25]} cor="#b47543" />
      </group>
      <B p={[0, 0.3, -0.62]} r={0.72} s={[1.05, 1.25, 0.36]} cor="#ead3a4" />
    </group>
    {children}
  </group>
);

// ------------------------------------------------------------------ pessoas
export type Vis = { tunica: string; pele: string; cabelo: string; barba?: boolean | "longa"; veu?: string; cacho?: boolean; longo?: boolean; calvo?: boolean; listras?: string[]; nemes?: boolean; faixa?: string; manto?: string };
const PERFIL = [[0, 0], [0.8, 0], [0.86, 0.08], [0.78, 0.5], [0.62, 1.05], [0.56, 1.5], [0.44, 1.78], [0.2, 1.9], [0, 1.92]].map(([x, y]) => new THREE.Vector2(x, y));
const raioEm = (y: number) => { for (let i = 1; i < PERFIL.length; i++) if (y <= PERFIL[i].y) { const A = PERFIL[i - 1], D = PERFIL[i]; return lerp(A.x, D.x, (y - A.y) / Math.max(0.001, D.y - A.y)); } return 0.2; };
export const Pessoa: React.FC<Vis & Pose & { cinza?: string }> = ({ tunica, pele, cabelo, barba, veu, cacho, longo, calvo, listras, nemes, faixa = "#8a5631", manto, e, mE = [-0.9, 1.05, 0.3], mD = [0.9, 1.05, 0.3], cab = [0, 0, 0], boca = 0, pisca: pi, olho = 0, passo = 0, cinza, children }) => {
  const c = (x: string) => cinza ?? x;
  return (
    <group>
      {[-1, 1].map((l) => <B key={l} p={[l * 0.32, 0.08 + Math.max(0, l * passo) * 0.25, 0.62 + l * passo * 0.35]} r={0.2} s={[1, 0.6, 1.3]} cor={c(pele)} />)}
      <mesh castShadow receiveShadow position={[0, 0.06, 0]} scale={[1, 1, 0.86]}><latheGeometry args={[PERFIL, 40]} /><Mat cor={c(tunica)} rep={1} /></mesh>
      {listras && !cinza && listras.map((x, i) => { const y = 0.24 + i * 0.27; return <Anel key={i} p={[0, y + 0.06, 0]} r={raioEm(y) + 0.005} t={0.062} s={[1, 0.86, 1.7]} cor={x} />; })}
      <Anel p={[0, 1.12, 0]} r={0.62} t={0.08} s={[1, 0.88, 1.5]} cor={c(faixa)} />
      {manto && !cinza && <><Rolo a={[-0.4, 1.78, 0.28]} b={[0.42, 1.08, 0.56]} r={0.13} cor={manto} /><Rolo a={[0.42, 1.08, 0.56]} b={[0.5, 0.45, 0.62]} r={0.12} cor={manto} /></>}
      {([[mE, -1], [mD, 1]] as [V3, number][]).map(([m, l]) => <group key={l}><Rolo a={[l * 0.46, 1.62, 0.05]} b={mix([l * 0.46, 1.62, 0.05], m, 0.8)} r={0.185} cor={c(listras ? listras[l > 0 ? 1 : 2] : tunica)} /><B p={m} r={0.165} cor={c(pele)} /></group>)}
      <group position={[0, 1.88, 0.02]} rotation={cab}>
        <B p={[0, 0.62, 0]} r={0.72} s={[1, 0.98, 0.92]} cor={c(pele)} />
        {!cinza && <><Rosto e={e} dx={0.25} y={0.66} z={0.63} r={0.09} boca={boca} pisca={pi} olho={olho} clara={!!barba} /><B p={[0, 0.52, 0.7]} r={0.075} cor={pele} /></>}
        {barba && <><B p={[0, 0.6, 0.02]} r={0.75} s={[1.01, 1, 0.95]} cor={c(cabelo)} arg={[0, PI * 2, PI * 0.57, PI * 0.43]} />{Array.from({ length: 11 }, (_, i) => { const t = -0.25 + (i / 10) * (PI + 0.5); return <B key={i} p={[-Math.cos(t) * 0.68, 0.44 - Math.sin(t) * 0.1, Math.sin(t) * 0.6]} r={0.13} cor={c(cabelo)} seg={16} />; })}</>}
        {barba === "longa" && [[-0.26, -0.12, 0.5], [0, -0.16, 0.58], [0.26, -0.12, 0.5], [-0.13, -0.34, 0.56], [0.13, -0.34, 0.56], [0, -0.52, 0.56]].map((p, i) => <B key={i} p={p as V3} r={0.21} cor={c(cabelo)} seg={16} />)}
        {!veu && !cacho && !calvo && !nemes && <B p={[0, 0.7, -0.05]} r={0.76} s={[1, 0.98, 0.98]} cor={c(cabelo)} arg={[0, PI * 2, 0, PI * 0.4]} rot={[-0.2, 0, 0]} />}
        {calvo && !cinza && Array.from({ length: 9 }, (_, i) => { const t = PI + (i / 8) * PI; return <B key={i} p={[Math.cos(t) * 0.68, 0.62, Math.sin(t) * 0.6 + 0.02]} r={0.17} cor={cabelo} seg={16} />; })}
        {longo && !cinza && <>{[-1, 1].map((l) => <group key={l}>{[0.92, 0.66, 0.4, 0.14, -0.1].map((y, i) => <B key={i} p={[l * (0.64 + (i % 2) * 0.07), y, 0.06 + (i % 2) * 0.05]} r={0.2 + (i === 4 ? 0.02 : 0)} cor={cabelo} seg={16} />)}</group>)}<B p={[0, 0.35, -0.34]} r={0.72} s={[1, 1.15, 0.6]} cor={cabelo} /></>}
        {cacho && Array.from({ length: 20 }, (_, i) => { const [x, y, z] = fib(40, i); return <B key={i} p={[x * 0.62, 0.74 + y * 0.6, z * 0.58 - 0.12]} r={0.24} cor={c(cabelo)} seg={16} />; })}
        {veu && <><B p={[0, 0.66, -0.07]} r={0.83} cor={c(veu)} arg={[PI * 0.86, PI * 1.28, 0, PI * 0.86]} /><B p={[0, 0.7, -0.03]} r={0.82} s={[1, 1.02, 0.98]} cor={c(veu)} arg={[0, PI * 2, 0, PI * 0.3]} /><B p={[0, -0.02, -0.4]} r={0.78} s={[1.05, 1.15, 0.42]} cor={c(veu)} /></>}
        {nemes && <><B p={[0, 0.72, -0.04]} r={0.8} s={[1.02, 1, 1]} cor="#f2bd3a" arg={[0, PI * 2, 0, PI * 0.4]} rot={[-0.15, 0, 0]} />{[0.24, 0.12].map((k, i) => <Anel key={i} p={[0, 0.98 + i * 0.2, -0.03 - i * 0.03]} r={0.76 - i * 0.16} t={0.05} s={[1.02, 1, 1.4]} cor="#2f66a8" rot={[PI / 2 - 0.15, 0, 0]} />)}{[-1, 1].map((l) => <group key={l}><Rolo a={[l * 0.76, 0.85, 0]} b={[l * 0.72, -0.05, 0.22]} r={0.17} cor="#f2bd3a" />{[0.6, 0.3, 0.02].map((y, i) => <Anel key={i} p={[l * 0.745, y, 0.06 + i * 0.07]} r={0.165} t={0.04} cor="#2f66a8" />)}</group>)}<B p={[0, 1.2, 0.66]} r={0.1} cor="#d9432e" /></>}
      </group>
      {children}
    </group>
  );
};
export const IRMAO: Vis = { tunica: "#3f8fae", pele: "#d8a077", cabelo: "#3f2718", barba: true };
export const MAE: Vis = { tunica: "#d9694c", pele: "#ecbd96", cabelo: "#4a2f1e", veu: "#f6e5bd" };
export const PRIMO: Vis = { tunica: "#7fae45", pele: "#f3c7a2", cabelo: "#a9552a", cacho: true };
export const JESUS: Vis = { tunica: "#fbf4e4", pele: "#e0ab82", cabelo: "#5b3620", barba: true, longo: true, manto: "#c8432c", faixa: "#d8a94a" };
export const PAULO: Vis = { tunica: "#8f6bb0", pele: "#e8b78f", cabelo: "#b9aa9a", barba: "longa", calvo: true };
export const BRAVO: Vis = { tunica: "#c23a28", pele: "#e59a78", cabelo: "#221510", barba: true, faixa: "#4a2a18" };
export const FOFOCA: Vis = { tunica: "#7a4a9e", pele: "#ecbd96", cabelo: "#6b3a1e", cacho: true };
export const VELHO: Vis = { tunica: "#c9a877", pele: "#ecc4a0", cabelo: "#f3ece0", barba: "longa", calvo: true };
export const FILHO: Vis = { tunica: "#f0b93a", pele: "#e8b48a", cabelo: "#4a2a18" };
export const SUJO: Vis = { tunica: "#a98a55", pele: "#cf9c74", cabelo: "#4a2a18", faixa: "#6b4a2a" };
export const PAI: Vis = { tunica: "#2f7f83", pele: "#ecc4a0", cabelo: "#f3ece0", barba: "longa", faixa: "#d8a94a", manto: "#d8a94a" };
export const JOSE: Vis = { tunica: "#e2694a", pele: "#dba67c", cabelo: "#3f2718", listras: ["#f0b93a", "#4b9aa6", "#8cb85c", "#e2694a", "#8f6bb0", "#f0b93a"] };
export const JOSE_EG: Vis = { tunica: "#fffaf0", pele: "#dba67c", cabelo: "#3f2718", nemes: true, faixa: "#f2bd3a", manto: "#2f66a8" };

// ------------------------------------------------------------------ bichos e objetos
export const Porco: React.FC<{ a: number }> = ({ a }) => (
  <group><B p={[0, 0.7, 0]} r={0.62} s={[1, 0.88, 1.25]} cor="#f0a0a0" />{[[-0.3, 0.45], [0.3, 0.45], [-0.3, -0.45], [0.3, -0.45]].map(([x, z], i) => <Rolo key={i} a={[x, 0.4, z]} b={[x, 0.12, z]} r={0.13} cor="#e08c8c" />)}
    <group position={[0, 0.95, 0.78]} rotation={[0.15 * Math.sin(a * 5), 0, 0]}><B r={0.46} cor="#f4abab" /><Cil p={[0, -0.05, 0.45]} r1={0.2} r2={0.22} h={0.16} r={[PI / 2, 0, 0]} cor="#e88f92" />{[-1, 1].map((l) => <group key={l}><B p={[l * 0.08, -0.05, 0.54]} r={0.04} cor="#8a4040" /><B p={[l * 0.2, 0.14, 0.38]} r={0.06} cor={ESC} liso /><B p={[l * 0.3, 0.4, 0.05]} r={0.17} s={[0.8, 1.1, 0.4]} cor="#e88f92" rot={[0.4, 0, -l * 0.4]} /></group>)}</group>
    <Anel p={[0, 0.9, -0.82]} r={0.11} t={0.04} cor="#e88f92" rot={[0, 0.6, 0]} /></group>
);
export const Prato: React.FC<{ vazio?: boolean }> = ({ vazio }) => <group><Cil r1={0.52} r2={0.36} h={0.1} cor="#fffaf0" />{!vazio && <><B p={[0, 0.2, 0]} r={0.32} s={[1.1, 0.72, 0.85]} cor="#d68f45" />{[-0.12, 0.1].map((x, i) => <Rolo key={i} a={[x - 0.05, 0.42, 0.1]} b={[x + 0.05, 0.41, -0.06]} r={0.02} cor="#a9662c" />)}</>}</group>;
export const Arv: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => <group position={[x, 0, z]} scale={s}><Rolo a={[0, 0, 0]} b={[0, 3.2, 0]} r={0.22} cor="#9a6a43" />{([[0, 4, 0, 1], [-0.8, 3.6, 0.2, 0.72], [0.8, 3.65, 0.1, 0.76], [0.2, 4.6, -0.2, 0.7]] as number[][]).map(([a, b, c, r], i) => <B key={i} p={[a, b, c]} r={r} cor={i % 2 ? "#8fbf62" : "#7aad52"} />)}</group>;
export const Rede: React.FC = () => {
  const g = useMemo(() => { const p = new THREE.PlaneGeometry(4.6, 1.7, 40, 14), a = p.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getY(i), u = x / 2.3, est = 1 - 0.62 * u * u; a.setXYZ(i, x, 0.95 * u * u + 0.42 * Math.pow(Math.abs(z), 1.8) * est, z * est); } p.computeVertexNormals(); return p; }, []);
  return <><mesh geometry={g} castShadow receiveShadow><Mat cor="#e9b83f" rep={2} /></mesh><Rolo a={[-2.25, 0.95, 0]} b={[-2.9, 1.75, -0.35]} r={0.05} cor="#8a5631" /><Rolo a={[2.25, 0.95, 0]} b={[2.9, 1.75, -0.35]} r={0.05} cor="#8a5631" /></>;
};
export const Carteira: React.FC<{ nota?: number; aba?: number; s?: number }> = ({ nota = 0, aba = 1, s = 1 }) => (
  <group scale={s}><Cx t={[0.76, 0.46, 0.1]} p={[0, 0, -0.04]} cor="#8f5230" />{nota > 0.02 && <G p={[0, -0.02 + 0.3 * nota, 0.02]}><Cx t={[0.6, 0.36, 0.03]} cor="#8fca78" /><Cil r1={0.09} r2={0.09} h={0.045} r={[PI / 2, 0, 0]} cor="#dcefcf" /></G>}
    <group position={[0, -0.23, 0.04]} rotation={[(1 - aba) * 1.9, 0, 0]}><Cx t={[0.76, 0.46, 0.08]} p={[0, 0.23, 0.02]} cor="#a4623a" /><B p={[0.24, 0.24, 0.08]} r={0.06} cor="#f0c768" /></group></group>
);
export const Moeda: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [PI / 2, 0, 0], s = 1 }) => <group position={p} rotation={r} scale={s}><Cil r1={0.2} r2={0.2} h={0.07} cor="#f3c13f" /><Cil r1={0.13} r2={0.13} h={0.09} cor="#e0a52c" /></group>;
export const Livro: React.FC<{ ab?: number }> = ({ ab = 1 }) => (
  <group>{[-1, 1].map((l) => <group key={l} rotation={[0, 0, l * (0.12 + (1 - ab) * 1.35)]}><Cx t={[0.98, 0.07, 1.25]} p={[l * 0.5, -0.03, 0]} cor="#8f3a26" /><Cx t={[0.88, 0.12, 1.12]} p={[l * 0.46, 0.05, 0]} cor="#fff7e2" />{[0, 1, 2, 3, 4].map((i) => <Cx key={i} t={[0.6 - (i % 2) * 0.12, 0.02, 0.05]} p={[l * 0.47, 0.12, -0.38 + i * 0.19]} cor="#8a7256" />)}</group>)}</group>
);
const VASO = [[0, 0], [0.32, 0], [0.38, 0.05], [0.6, 0.5], [0.55, 0.85], [0.28, 1.1], [0.26, 1.2], [0.38, 1.32], [0.33, 1.34], [0.2, 1.2]].map(([x, y]) => new THREE.Vector2(x, y));
/** vaso: q = 0 inteiro → 1 estourado; fita = remendos */
export const Vaso: React.FC<{ q?: number; fita?: boolean }> = ({ q = 0, fita }) => {
  const n = 7;
  return <group>{Array.from({ length: n }, (_, i) => { const t0 = (i / n) * PI * 2, m = t0 + PI / n, r = [1.5, 1.1, 1.7, 1.25, 1.6, 1.0, 1.4][i] * q, alto = Math.sin(Math.min(1, q) * PI) * 1.3 * (0.6 + (i % 3) * 0.3); return (
    <group key={i} position={[Math.sin(m) * r, alto + (q > 0.98 ? 0.1 : 0), Math.cos(m) * r]} rotation={[q * (1.5 + i * 0.4), q * i, q * (1.2 - i * 0.3)]}><mesh castShadow receiveShadow><latheGeometry args={[VASO, 8, t0, (PI * 2) / n]} /><Mat cor={i % 2 ? "#d9793f" : "#cf6d35"} /></mesh></group>); })}
    {fita && q < 0.02 && [[0, 0.62, 0.62, 0.7], [0.3, 0.4, 0.5, -0.6], [-0.28, 0.82, 0.46, -0.5]].map(([x, y, z, r], i) => <Cx key={i} t={[0.42, 0.13, 0.04]} p={[x, y, z]} r={[0, x * 1.1, r]} cor="#fffaf0" />)}</group>;
};
export const Saco: React.FC<{ cor?: string }> = ({ cor = "#c79a5e" }) => <group><B p={[0, 0.5, 0]} r={0.55} s={[1, 0.95, 0.85]} cor={cor} /><Anel p={[0, 0.98, 0]} r={0.2} t={0.06} cor="#8a5631" /><B p={[0, 1.12, 0]} r={0.24} s={[1, 0.6, 1]} cor={cor} /></group>;
export const Fumaca: React.FC<{ a: number; n?: number; cor?: string }> = ({ a, n = 6, cor = "#fffaf0" }) => <group>{Array.from({ length: n }, (_, i) => { const t = (a * 0.9 + i / n) % 1, l = i % 2 ? 1 : -1; return <B key={i} p={[l * (0.6 + t * 0.7), t * 1.3, 0]} r={0.24 * Math.sin(PI * Math.min(1, t * 1.1 + 0.05))} cor={cor} seg={16} />; })}</group>;
const forma = (() => { const s = new THREE.Shape(); s.moveTo(0, -0.9); s.bezierCurveTo(-1.5, 0.1, -1.0, 1.15, -0.45, 1.0); s.bezierCurveTo(-0.15, 0.95, 0, 0.7, 0, 0.55); s.bezierCurveTo(0, 0.7, 0.15, 0.95, 0.45, 1.0); s.bezierCurveTo(1.0, 1.15, 1.5, 0.1, 0, -0.9); return s; })();
export const Coracao: React.FC<{ cor?: string }> = ({ cor = "#e0483a" }) => <mesh castShadow receiveShadow position={[0, 0, -0.15]}><extrudeGeometry args={[forma, { depth: 0.3, bevelEnabled: true, bevelSize: 0.16, bevelThickness: 0.2, bevelSegments: 8, curveSegments: 20 }]} /><Mat cor={cor} rep={0.5} /></mesh>;
export const Casa: React.FC<{ porta?: string }> = ({ porta = "#5a3420" }) => (
  <group><Cx t={[4.4, 3.1, 2.4]} p={[0, 1.55, -1.4]} cor="#f7e3bb" /><mesh position={[0, 4.0, -1.4]} rotation={[0, PI / 4, 0]}><coneGeometry args={[3.7, 1.9, 4]} /><Mat cor="#c8432c" /></mesh><Cx t={[0.5, 1.2, 0.5]} p={[1.3, 4.3, -1.4]} cor="#9a5a34" />
    <Cx t={[1.5, 2.45, 0.12]} p={[0, 1.22, -0.2]} cor="#a4623a" /><Cx t={[1.24, 2.25, 0.14]} p={[0, 1.13, -0.17]} cor={porta} />{[-1, 1].map((l) => <group key={l}><Cx t={[0.9, 0.9, 0.12]} p={[l * 1.5, 1.9, -0.2]} cor="#a4623a" /><Cx t={[0.7, 0.7, 0.14]} p={[l * 1.5, 1.9, -0.17]} cor="#ffe08a" /><Cx t={[0.07, 0.7, 0.16]} p={[l * 1.5, 1.9, -0.17]} cor="#a4623a" /></group>)}</group>
);
export const Mesa: React.FC<{ w?: number }> = ({ w = 3.2 }) => <group><Cx t={[w, 0.18, 1.4]} p={[0, 1.15, 0]} cor="#b47543" />{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z], i) => <Rolo key={i} a={[x * (w / 2 - 0.2), 1.05, z * 0.5]} b={[x * (w / 2 - 0.2), 0.1, z * 0.5]} r={0.1} cor="#8f5a32" />)}</group>;

// ------------------------------------------------------------------ cenário
export type Set = { ceu: string; chao: string; morro?: string; parede?: string; limpo?: boolean };
export const Chao: React.FC<{ s: Set }> = ({ s }) => (
  <group>
    <mesh rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[60, 34]} /><Mat cor={s.chao} rep={9} /></mesh>
    {s.parede && <mesh position={[0, 6, -4.2]} receiveShadow><planeGeometry args={[40, 14]} /><Mat cor={s.parede} rep={5} /></mesh>}
    {s.morro && ([[-7, -7.5, 5], [1.5, -9, 6], [9, -7.5, 4.6], [-15, -9, 6]] as V3[]).map(([a, z, r], i) => <B key={i} p={[a, -r * 0.42, z]} r={r} s={[1.4, 0.8, 0.6]} cor={s.morro!} seg={40} />)}
    {s.morro && !s.limpo && ([[-4.4, 5.6, -8, 0.8], [5.2, 6.3, -8, 0.95]] as number[][]).map(([a, y, z, e], i) => <group key={i} position={[a, y, z]} scale={e}>{([[0, 0, 0.8], [-0.85, -0.15, 0.58], [0.9, -0.12, 0.62]] as number[][]).map(([x, h, r], q) => <mesh key={q} position={[x, h, 0]}><sphereGeometry args={[r, 28, 28]} /><meshStandardMaterial color="#fffaf0" emissive="#fff3e0" emissiveIntensity={0.42} roughness={0.8} bumpMap={rel(1.4)} bumpScale={4} /></mesh>)}</group>)}
  </group>
);
export const Cam: React.FC<{ p: V3; o: V3; fov?: number }> = ({ p, o, fov = 30 }) => { const { camera } = useThree(); const c = camera as THREE.PerspectiveCamera; c.position.set(...p); c.fov = fov; c.lookAt(...o); c.updateProjectionMatrix(); c.updateMatrixWorld(); return null; };

// ------------------------------------------------------------------ celular com as telas reais do app
export const TELAS = ["jose_topo", "jose_vinte", "jose_curvam", "quiz_q", "quiz_ok", "mapa_jose", "pers_jose"] as const;
export type Tela = (typeof TELAS)[number];
const IMG = new Map<Tela, HTMLImageElement>();
let pedido = false;
export const carregaTelas = () => {
  if (pedido || typeof window === "undefined") return; pedido = true;
  const h = delayRender("telas do app");
  Promise.all(TELAS.map((n) => new Promise<void>((ok, erro) => { const i = new Image(); i.onload = () => { IMG.set(n, i); ok(); }; i.onerror = erro; i.src = staticFile(`episodios/24-ajudar-todo-mundo/app/${n}.png`); }))).then(() => continueRender(h));
};
/** quadros: [t, tela]; a tela nova desliza por cima da anterior. toques: [t, x, y] em 0..1 da tela */
export const Celular: React.FC<{ a: number; quadros: [number, Tela][]; toques?: [number, number, number][] }> = ({ a, quadros, toques = [] }) => {
  const { cv, tx } = useMemo(() => { const c = document.createElement("canvas"); c.width = 780; c.height = 1560; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { cv: c, tx: t }; }, []);
  const g = cv.getContext("2d")!; let i = 0; while (i < quadros.length - 1 && a >= quadros[i + 1][0]) i++;
  const k = i === 0 ? 1 : suave(a, quadros[i][0], quadros[i][0] + 0.25), at = IMG.get(quadros[i][1]), an = i > 0 ? IMG.get(quadros[i - 1][1]) : undefined;
  g.fillStyle = "#fff"; g.fillRect(0, 0, 780, 1560);
  if (an && k < 1) g.drawImage(an, -260 * k, 0, 780, 1560); if (at) g.drawImage(at, 780 * (1 - k), 0, 780, 1560);
  for (const [t, x, y] of toques) { const u = k01(a, t, t + 0.4); if (u > 0 && u < 1) { g.beginPath(); g.arc(x * 780, y * 1560, 40 + 60 * u, 0, 7); g.fillStyle = `rgba(90,60,160,${0.45 * (1 - u)})`; g.fill(); } }
  tx.needsUpdate = true;
  const corpo = useMemo(() => { const s = new THREE.Shape(), w = 1.24, h = 2.44, r = 0.3; s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h); return new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 5 }); }, []);
  return <group><mesh geometry={corpo} position={[0, 0, -0.22]} castShadow><Mat cor="#4a3a78" rep={0.4} /></mesh><mesh position={[0, 0, 0.012]}><planeGeometry args={[2.3, 4.6]} /><meshBasicMaterial map={tx} toneMapped={false} /></mesh></group>;
};

// ------------------------------------------------------------------ letreiros de massinha (SVG por cima do 3D)
export const DefsMassa: React.FC<{ a: number }> = ({ a }) => (
  <filter id="massa" x="-10%" y="-20%" width="120%" height="150%" colorInterpolationFilters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves={2} seed={3 + (Math.floor(a * 12) % 3)} result="t" /><feDisplacementMap in="SourceGraphic" in2="t" scale={5} result="g" />
    <feGaussianBlur in="g" stdDeviation={4.5} result="b" /><feColorMatrix in="b" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0" result="alt0" /><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={9} result="n" /><feComposite in="alt0" in2="n" operator="arithmetic" k1={0.16} k2={0.92} result="alt" />
    <feDiffuseLighting in="alt" surfaceScale={9} diffuseConstant={1.12} lightingColor="#fff6e6" result="dif"><feDistantLight azimuth={235} elevation={58} /></feDiffuseLighting>
    <feComposite in="dif" in2="g" operator="arithmetic" k1={1.08} k2={0} k3={0.06} result="cor0" /><feSpecularLighting in="alt" surfaceScale={7} specularConstant={0.4} specularExponent={22} lightingColor="#ffffff" result="sp"><feDistantLight azimuth={235} elevation={50} /></feSpecularLighting>
    <feComposite in="sp" in2="g" operator="in" result="sp1" /><feComposite in="cor0" in2="g" operator="in" result="cor1" />
    <feGaussianBlur in="g" stdDeviation={7} result="s0" /><feOffset in="s0" dx={5} dy={13} result="s1" /><feFlood floodColor="#5a2a10" floodOpacity={0.45} /><feComposite in2="s1" operator="in" result="s2" />
    <feMerge><feMergeNode in="s2" /><feMergeNode in="cor1" /><feMergeNode in="sp1" /></feMerge>
  </filter>
);
export const VERM = "#e0482e", CREME = "#fffaf0", AMAR = "#f3c13f", TINTA = "#3b2416", TURQ = "#2f8f93";
export const Txt: React.FC<{ x: number; y: number; tam: number; cor?: string; t: string; s?: number; rot?: number }> = ({ x, y, tam, cor = VERM, t, s = 1, rot = 0 }) => (s <= 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><text fontFamily="Lon" fontSize={tam} textAnchor="middle" fill="#4a2412" stroke="#4a2412" strokeWidth={tam * 0.13} strokeLinejoin="round" y={tam * 0.375}>{t}</text><text filter="url(#massa)" fontFamily="Lon" fontSize={tam} textAnchor="middle" fill={cor} stroke={cor} strokeWidth={tam * 0.012} y={tam * 0.36}>{t}</text></g>);
/** placa de massinha com 1–2 linhas; `*palavra*` fica na cor de destaque */
export const Placa: React.FC<{ x?: number; y: number; txt: string | string[]; tam?: number; cor?: string; ct?: string; cd?: string; s: number; rot?: number; refe?: string }> = ({ x = 960, y, txt, tam = 86, cor = CREME, ct = TINTA, cd = "#c8321c", s, rot = 0, refe }) => {
  if (s <= 0.02) return null;
  const L = Array.isArray(txt) ? txt : [txt], larg = (t: string) => [...t.replace(/\*/g, "")].reduce((v, c) => v + (" .,:;!i“”'l1".includes(c) ? 0.27 : /[mwMW]/.test(c) ? 0.66 : /[A-ZÁÉÍÓÚÃÕÇÊÂ]/.test(c) ? 0.5 : 0.455), 0) * tam;
  const w = Math.max(...L.map(larg), refe ? 300 : 0) + tam * 1.0, h = L.length * tam * 1.02 + tam * 0.62;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(58, h / 2.6)} fill={cor} filter="url(#massa)" />
      {L.map((t, i) => <text key={i} y={(i - (L.length - 1) / 2) * tam * 1.02 + tam * 0.35} fontFamily="Lon" fontSize={tam} fill={ct} textAnchor="middle">{t.split("*").map((p, j) => <tspan key={j} fill={j % 2 ? cd : ct}>{p}</tspan>)}</text>)}
      {refe && <g transform={`translate(${w / 2 - 110} ${-h / 2 - 8}) rotate(4)`}><rect x={-128} y={-38} width={256} height={76} rx={34} fill={TURQ} filter="url(#massa)" /><text y={19} fontFamily="Lon" fontSize={54} fill={CREME} textAnchor="middle">{refe}</text></g>}
    </g>
  );
};
/** título do item: bola com número + placa amarela */
export const Item: React.FC<{ n: number; txt: string; s: number; y?: number }> = ({ n, txt, s, y = 120 }) => (s <= 0.02 ? null : <g><Placa x={1010} y={y} txt={txt} tam={104} cor={AMAR} s={s} rot={-1.2} /><g transform={`translate(${1010 - (txt.length * 0.47 * 104) / 2 - 130} ${y}) scale(${s})`}><circle r={86} fill={VERM} filter="url(#massa)" /><text y={46} fontFamily="Lon" fontSize={132} fill={CREME} textAnchor="middle">{n}</text></g></g>);
