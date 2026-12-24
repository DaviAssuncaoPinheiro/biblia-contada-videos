// Prova dos personagens e do estilo (para aprovação do dono).
import React from "react";
import { AbsoluteFill } from "remotion";
import { FONTE12, Ov } from "../curto-12-jaco/palco";
import { Boneco, Cabeca13, Pose13, Quem13 } from "./gente";
import type { Cara } from "../curto-12-jaco/lutadores";
export const FELIZ: Pose13 = { q: [0, -219], tr: 0, mP: [-62, -196], mL: [96, -224], tP: "punho", tL: "aberta", dP: 1, dL: 1, aP: 118, pP: [-34, -24], pL: [30, -26], cara: "calmo" };
const N: React.FC<{ x: number; y: number; t: string; s?: number; an?: "start" | "middle" }> = ({ x, y, t, s = 60, an = "middle" }) => <text x={x} y={y} textAnchor={an} fontFamily={FONTE12} fontSize={s} fill="#fff8e6" stroke="#3a1d22" strokeWidth={s * 0.17} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>{t}</text>;
const Raios: React.FC<{ x: number; y: number; c: string; id: string }> = ({ x, y, c, id }) => <g fill={c} clipPath={`url(#${id})`}>{Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * 6.283, b = a + 0.15; return <path key={i} d={`M${x} ${y}L${x + Math.cos(a) * 1500} ${y + Math.sin(a) * 1500}L${x + Math.cos(b) * 1500} ${y + Math.sin(b) * 1500}Z`} />; })}</g>;
const Caras: React.FC<{ q: Quem13; l: Cara[]; x: number; y: number; cor: string }> = ({ q, l, x, y, cor }) => <>{l.map((c, i) => <g key={c} transform={`translate(${x + i * 172} ${y})`}><circle r={78} fill={cor} stroke="#3a1d22" strokeWidth={6} /><clipPath id={`k${q}${i}`}><circle r={75} /></clipPath><g clipPath={`url(#k${q}${i})`}><g transform="translate(-2 8) scale(.8)"><Cabeca13 q={q} cara={c} /></g></g></g>)}</>;
export const Ficha13: React.FC = () => <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}>
  <clipPath id="A"><rect width={1080} height={1010} /></clipPath><clipPath id="B"><rect y={1010} width={1080} height={910} /></clipPath>
  <rect width={1080} height={1010} fill="#74cbee" /><Raios x={540} y={560} c="#8fd8f3" id="A" /><path d="M0 760C260 720 700 790 1080 740V1010H0Z" fill="#f2c879" /><rect y={1010} width={1080} height={910} fill="#ffb562" /><Raios x={540} y={1500} c="#ffc57d" id="B" /><path d="M0 1690C300 1660 760 1720 1080 1680V1920H0Z" fill="#d98a4c" /><path d="M0 1010H1080" stroke="#3a1d22" strokeWidth={12} />
  <g fill="#b5763f" opacity={0.5}><ellipse cx={270} cy={812} rx={130} ry={20} /><ellipse cx={690} cy={812} rx={125} ry={20} /><ellipse cx={255} cy={1716} rx={140} ry={20} /><ellipse cx={660} cy={1716} rx={150} ry={20} /></g>
  <N x={270} y={118} t="JÔNATAS" s={84} /><N x={270} y={172} t="FILHO DO REI" s={44} /><N x={700} y={118} t="AJUDANTE" s={84} /><N x={700} y={172} t="CARREGA AS ARMAS" s={44} />
  <g transform="translate(270 808) scale(1.12)"><Boneco q="jonatas" p={{ ...FELIZ, aP: 62, mP: [-70, -176], v: [-14, 0], vs: [-10, 0] }} P="espada" /></g>
  <g transform="translate(690 808) scale(1.1)"><Boneco q="ajudante" p={{ ...FELIZ, q: [0, -219], cara: "ri", mP: [-58, -190], mL: [84, -300], dL: -1 }} costas /></g><Ov x={956} y={812} s={0.78} t={0.4} expr="feliz" esp />
  <Caras q="jonatas" l={["firme", "grito", "triste"]} x={98} y={918} cor="#ffe9b8" /><Caras q="ajudante" l={["calmo", "medo", "esforco"]} x={638} y={918} cor="#d9f0c4" />
  <N x={255} y={1092} t="REI SAUL" s={66} /><N x={700} y={1092} t="FILISTEUS" s={66} />
  <g transform="translate(255 1712) scale(1.04)"><Boneco q="saul" p={{ ...FELIZ, cara: "triste", mL: [84, -210], tL: "punho" }} /></g><g transform="translate(560 1712) scale(1.0)"><Boneco q="filisteu" p={{ ...FELIZ, cara: "firme", mL: [92, -230], mP: [-40, -210], aL: -90, aP: 0 }} L="lanca" P="escudoI" /></g><g transform="translate(850 1712) scale(.96)"><Boneco q="filisteu2" p={{ ...FELIZ, cara: "ri", mP: [-70, -210], aP: 0 }} /></g>
  <Caras q="filisteu" l={["grito", "medo", "dor"]} x={638} y={1816} cor="#ffe0c2" /><Caras q="saul" l={["calmo", "medo", "grito"]} x={98} y={1816} cor="#eadcf7" />
</svg></AbsoluteFill>;
