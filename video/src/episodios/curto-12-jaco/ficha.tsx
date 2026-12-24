// Prova dos personagens (para aprovação do dono).
import React from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile } from "remotion";
import { Lutador, Pose2, Cabeca2, Cara, Quem } from "./lutadores";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
const fontFamily = "Londrina12", hf = delayRender("fonte"); new FontFace(fontFamily, `url(${staticFile("fonts/LondrinaSolid-Black.ttf")})`).load().then((f) => { document.fonts.add(f); continueRender(hf); });
export const GUARDA: Pose2 = { q: [0, -258], tr: 16, curva: 8, giro: 0.35, cab: -14, mP: [116, -318], mL: [150, -400], tP: "agarra", tL: "agarra", pP: [-122, -24], pL: [98, -30], v: [-36, 4], vs: [-26, 4], cara: "esforco" };
export const POUSO: Pose2 = { q: [-6, -286], tr: -3, curva: -2, giro: -0.2, cab: 4, mP: [-92, -262], mL: [128, -404], tP: "punho", tL: "aberta", dL: 1, pP: [-74, -24], pL: [66, -30], v: [-26, 10], vs: [-22, 0], cara: "firme", asa: [0.9, -26] };
const Nome: React.FC<{ x: number; y: number; t: string; s?: number; c?: string }> = ({ x, y, t, s = 120, c = "#fff8e6" }) => <text x={x} y={y} fontFamily={fontFamily} fontSize={s} fill={c} stroke="#2b1520" strokeWidth={s * 0.13} paintOrder="stroke" strokeLinejoin="round" letterSpacing={3}>{t}</text>;
const Raios: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => <g fill={c}>{Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * 6.283, b = a + 0.14; return <path key={i} d={`M${x} ${y}L${x + Math.cos(a) * 1500} ${y + Math.sin(a) * 1500}L${x + Math.cos(b) * 1500} ${y + Math.sin(b) * 1500}Z`} />; })}</g>;
const Caras: React.FC<{ q: Quem; l: [Cara, string][]; x: number; y: number }> = ({ q, l, x, y }) => <>{l.map(([c, t], i) => <g key={c} transform={`translate(${x} ${y + i * 232})`}><circle r={104} fill={q === "jaco" ? "#ffe2a6" : "#fff0cf"} stroke="#2b1520" strokeWidth={6} /><clipPath id={`cc${q}${i}`}><circle r={101} /></clipPath><g clipPath={`url(#cc${q}${i})`}><g transform="translate(4 -2) scale(1.12)"><Cabeca2 q={q} cara={c} v={q === "jaco" ? [10, -14] : [40, -20]} /></g></g><g transform="translate(0 112)"><text textAnchor="middle" fontFamily={fontFamily} fontSize={38} fill="#fff8e6" stroke="#2b1520" strokeWidth={8} paintOrder="stroke">{t}</text></g></g>)}</>;
export const Ficha: React.FC = () => <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}>
  <clipPath id="ca"><path d="M0 0H1080V870L0 990Z" /></clipPath><clipPath id="cb"><path d="M0 990L1080 870V1920H0Z" /></clipPath>
  <g clipPath="url(#ca)"><rect width={1080} height={1000} fill="#f79a4b" /><Raios x={400} y={520} c="#fbb062" /><ellipse cx={400} cy={868} rx={330} ry={34} fill="#c4602f" /></g>
  <g clipPath="url(#cb)"><rect y={860} width={1080} height={1060} fill="#59b7dc" /><Raios x={480} y={1400} c="#7acbe8" /><ellipse cx={510} cy={1786} rx={360} ry={36} fill="#3583b4" /></g><path d="M0 990L1080 870" stroke="#2b1520" strokeWidth={14} />
  <g transform="translate(390 870) scale(1.16)"><Lutador q="jaco" p={GUARDA} /></g><Nome x={44} y={150} t="JACÓ" />
  <Caras q="jaco" x={930} y={170} l={[["firme", "FIRME"], ["grito", "GRITO"], ["dor", "DOR"]]} />
  <g transform="translate(520 1790) scale(1.04)"><Lutador q="anjo" p={POUSO} /></g><Nome x={44} y={1888} t="O ANJO" s={104} />
  <Caras q="anjo" x={930} y={1130} l={[["calmo", "CALMO"], ["esforco", "FORÇA"]]} />
  <g transform="translate(930 1852) scale(.78)"><Ovelha2 id="ov" expr="medo" reacao maoE={[-44, -150]} maoD={[44, -150]} vira={-0.6} orelha={0.3} /></g>
</svg></AbsoluteFill>;
