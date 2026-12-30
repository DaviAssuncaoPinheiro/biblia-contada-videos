// CTA APROVADO (dez/2026) — versão vertical curta (~7 s) do modelo do ep. 44: COMENTA EU QUERO + telas REAIS da Bíblia explicada + lista marcando + círculo + recorte grande.
// Sem Devocional, sem preço, sem celular digitando comentário. Prints em public/episodios/44-tatuagem/app (390 px de largura @2x).
// Versão horizontal de 12 s: src/episodios/44-tatuagem/cta44.tsx. Uso: <CtaBiblia a={a} t={{ de, eu, biblia, conversa, caim, sabia, aprofunde, quiz, certo }} />
import React from "react";
import { Easing, Img, staticFile } from "remotion";
import { FONTE } from "./tintaPapel";
import { M } from "./v2/ovelha2";
import { Ov } from "../episodios/14-trombetas-nao-sao-o-fim/comum";
const L = M.linha, s_ = Math.sin, src = (n: string) => staticFile(`episodios/44-tatuagem/app/${n}.png`);
const c01 = (v: number) => Math.min(1, Math.max(0, v)), k01 = (a: number, x: number, y: number) => c01((a - x) / (y - x)), suave = (a: number, x: number, y: number) => Easing.inOut(Easing.cubic)(k01(a, x, y));
const salta = (a: number, t: number, d = 0.3, o = 1.4) => (a < t ? 0 : Easing.out(Easing.back(o))(k01(a, t, t + d)));
export type TemposCta = { de: number; eu: number; biblia: number; conversa: number; caim: number; sabia: number; aprofunde: number; quiz: number; certo: number };
type Tela = { t: number; img: string; alto: number; rol?: (a: number) => number; fixa?: boolean };
const LG = 560, E = LG / 390, AL = 940;
const telas = (t: TemposCta): Tela[] => [
  { t: 0, img: "home", alto: 844, fixa: true },
  { t: t.conversa, img: "conversa", alto: 900, rol: (a) => 150 * suave(a, t.conversa + 0.1, t.conversa + 0.6) },
  { t: t.sabia, img: "sabia", alto: 900, rol: () => 190 },
  { t: t.aprofunde, img: "aprofunde", alto: 1500, rol: (a) => 560 * suave(a, t.aprofunde + 0.1, t.quiz) },
  { t: t.quiz, img: "quiz1", alto: 844, fixa: true },
  { t: t.certo, img: "quiz2", alto: 844, fixa: true },
];
const Tela: React.FC<{ a: number; t: TemposCta }> = ({ a, t }) => { const T = telas(t); let i = 0; while (i < T.length - 1 && a >= T[i + 1].t) i++; const k = i && T[i].img !== "quiz2" ? suave(a, T[i].t, T[i].t + 0.22) : 1, W = LG + 52, H = AL + 52;
  return <g><rect x={-W / 2 + 14} y={-H / 2 + 18} width={W} height={H} rx={70} fill={L} opacity={0.22} /><rect x={-W / 2} y={-H / 2} width={W} height={H} rx={70} fill="#7a2c20" stroke={L} strokeWidth={10} /><clipPath id="ctaBib"><rect x={-LG / 2} y={-AL / 2} width={LG} height={AL} rx={48} /></clipPath>
    <g clipPath="url(#ctaBib)"><foreignObject x={-LG / 2} y={-AL / 2} width={LG} height={AL}><div style={{ position: "relative", width: LG, height: AL, overflow: "hidden", background: "#fbf6ea" }}>
      {T.map((q, j) => <div key={j} style={{ position: "absolute", left: 0, top: 0, width: LG, height: AL, overflow: "hidden", background: "#fbf6ea", opacity: j === i || (j === i - 1 && k < 1) ? 1 : 0, zIndex: j === i ? 2 : 1, transform: `translateX(${j === i ? LG * (1 - k) : -170 * k}px)` }}>
        <Img src={src(q.img)} style={{ position: "absolute", left: 0, width: LG, height: q.alto * E, top: q.fixa ? 0 : (66 - (q.rol?.(a) ?? 0)) * E }} />
        {!q.fixa && <><Img src={src("cab")} style={{ position: "absolute", left: 0, top: 0, width: LG, height: 66 * E }} /><Img src={src("nav")} style={{ position: "absolute", left: 0, top: AL - 76 * E, width: LG, height: 76 * E }} /></>}</div>)}</div></foreignObject></g>
    <rect x={-LG / 2} y={-AL / 2} width={LG} height={AL} rx={48} fill="none" stroke={L} strokeWidth={5} /></g>; };
const Roda: React.FC<{ a: number; t: number; ate: number; x: number; y: number; rx: number; ry: number }> = ({ a, t, ate, x, y, rx, ry }) => (a < t || a > ate ? null : <path d={`M${x - rx * 0.7} ${y - ry * 0.86} C${x + rx * 0.7} ${y - ry * 1.5} ${x + rx * 1.35} ${y - ry * 0.2} ${x + rx * 0.9} ${y + ry * 0.62} C${x + rx * 0.3} ${y + ry * 1.32} ${x - rx * 1.2} ${y + ry * 1.2} ${x - rx * 1.05} ${y - ry * 0.1} C${x - rx * 0.95} ${y - ry * 0.75} ${x - rx * 0.3} ${y - ry * 1.12} ${x + rx * 0.35} ${y - ry * 1.12}`} fill="none" stroke="#d63426" strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${k01(a, t, t + 0.3)} 2`} />);
/** recorte real em papel, grande */
const Rec: React.FC<{ a: number; t: number; ate: number; x: number; y: number; w: number; h: number; r?: number; img: string; iw?: number; ix?: number; iy?: number; ih: number }> = ({ a, t, ate, x, y, w: W, h, r = 0, img, iw, ix = 0, iy = 0, ih }) => { const k = salta(a, t, 0.28, 1.3) * (1 - suave(a, ate - 0.12, ate)); return k <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}><path d={`M${-W / 2 - 14} ${-h / 2 - 10} L${W / 2 + 34} ${-h / 2 - 2} L${W / 2 + 38} ${h / 2 + 36} L${-W / 2 - 8} ${h / 2 + 34} Z`} fill={L} opacity={0.22} /><path d={`M${-W / 2 - 24} ${-h / 2 - 22} L${W / 2 + 22} ${-h / 2 - 27} L${W / 2 + 26} ${h / 2 + 20} L${-W / 2 - 20} ${h / 2 + 24} Z`} fill="#fffdf6" stroke={L} strokeWidth={8} strokeLinejoin="round" />
  <foreignObject x={-W / 2} y={-h / 2} width={W} height={h}><div style={{ width: W, height: h, position: "relative", overflow: "hidden" }}><Img src={src(img)} style={{ position: "absolute", left: -ix, top: -iy, width: iw ?? W, height: ih }} /></div></foreignObject></g>; };
/** tudo dentro de y 240..1600 (fora da área coberta pelo Instagram) */
export const CtaBiblia: React.FC<{ a: number; t: TemposCta }> = ({ a, t }) => {
  const LISTA: [string, number][] = [["CONVERSA", t.conversa + 0.1], ["VOCÊ SABIA?", t.sabia + 0.08], ["APROFUNDE", t.aprofunde + 0.08], ["QUIZ", t.quiz + 0.08]], bate = Math.max(0, 1 - Math.abs(a - t.eu - 0.06) / 0.18), kL = salta(a, t.de + 0.22, 0.34, 1.2), Y = 1156, fim = 999;
  return <g><g transform={`translate(${540 + 0} ${Y + 1300 * (1 - salta(a, t.de + 0.02, 0.4, 0.9))}) rotate(${(0.5 * s_(a * 1.7)).toFixed(2)})`}><Tela a={a} t={t} /></g>
    <Roda a={a} t={t.conversa + 0.3} ate={t.caim - 0.02} x={540} y={960} rx={262} ry={150} />
    <Rec a={a} t={t.conversa + 0.42} ate={t.sabia} x={520} y={965} w={800} h={427} img="c_deus" ih={427} r={-1.8} /><Rec a={a} t={t.caim} ate={t.sabia} x={570} y={1400} w={760} h={423} img="c_caim" ih={423} r={1.6} />
    <Rec a={a} t={t.sabia + 0.14} ate={t.aprofunde} x={545} y={1150} w={840} h={540} img="c_sabia" ih={540} r={-1.6} />
    <Rec a={a} t={t.aprofunde + 0.12} ate={t.quiz} x={540} y={1120} w={840} h={286} img="aprofunde" iw={1000} ix={84} iy={2292} ih={3846} r={1.6} />
    <Rec a={a} t={t.quiz + 0.12} ate={t.certo + 0.02} x={540} y={1130} w={820} h={690} img="quiz1" iw={900} ix={40} iy={790} ih={1948} r={-1.5} />{a >= t.certo && <Rec a={a + 9} t={0} ate={fim} x={540} y={1130} w={820} h={690} img="quiz2" iw={900} ix={40} iy={790} ih={1948} r={-1.5} />}
    {a >= t.certo && Array.from({ length: 22 }, (_, i) => { const u = k01(a, t.certo, t.certo + 1.2), g = i * 2.399, r = (260 + (i % 5) * 80) * (1 - (1 - u) ** 2); return u < 1 ? <rect key={i} x={-11} y={-18} width={22} height={36} rx={4} fill={["#c8392b", "#7fb069", "#f2c94c", "#5f9aa8"][i % 4]} stroke={L} strokeWidth={3.5} transform={`translate(${540 + r * Math.cos(g)} ${1080 + r * s_(g) + 320 * u * u}) rotate(${a * 300 + i * 40})`} opacity={1 - k01(u, 0.75, 1)} /> : null; })}
    {a > t.quiz && <g filter="url(#t2)"><Ov id="ctaOv" a={a} k={2} x={880} y={1690 + 420 * (1 - suave(a, t.quiz + 0.05, t.quiz + 0.35))} s={1.35} expr={a > t.certo ? "ri" : "surpresa"} vira={-0.5} olho={[-14, -14]} pulo={a > t.certo ? 30 * Math.abs(s_((a - t.certo) * 8)) : 0} maoE={a > t.certo ? [-96, -176] : [-70, -62]} maoD={a > t.certo ? [96, -176] : [70, -62]} /></g>}
    <g transform={`translate(540 318) rotate(-1.6) scale(${(salta(a, t.de + 0.04, 0.26, 1.6) * (1 + 0.09 * bate)).toFixed(3)})`}><path d="M-452 -76 L462 -84 L468 96 L-444 100 Z" fill={L} opacity={0.22} /><path d="M-462 -88 L454 -96 L460 84 L-456 90 Z" fill="#fbf2dc" stroke={L} strokeWidth={8} strokeLinejoin="round" /><text y={42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={124} fill={L}>COMENTA <tspan fill="#c8392b">EU QUERO</tspan></text></g>
    {LISTA.map(([txt, q], i) => { const on = a >= q, k = salta(a, q, 0.24, 2.2), x = i % 2 ? 556 : 78, y = 478 + Math.floor(i / 2) * 116; return <g key={txt} transform={`translate(${x + 223} ${y}) rotate(${i % 2 ? 0.8 : -0.8}) scale(${(kL * (1 + 0.06 * Math.max(0, 1 - Math.abs(a - q - 0.05) / 0.14))).toFixed(3)}) translate(-223 0)`}><path d="M0 -48 L446 -52 L442 48 L4 52 Z" fill={on ? "#fffaf0" : "#efe1bf"} stroke={L} strokeWidth={6} strokeLinejoin="round" /><rect x={18} y={-32} width={62} height={62} rx={12} fill={on ? "#7fb069" : "#fffaf0"} stroke={L} strokeWidth={6} />{on && <path d="M30 0 L48 20 L94 -42" transform={`translate(52 0) scale(${k}) translate(-52 0)`} fill="none" stroke="#c8392b" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />}<text x={106} y={26} fontFamily={FONTE.titulo} fontSize={69} fill={on ? L : "#a48b66"}>{txt}</text></g>; })}
  </g>;
};
