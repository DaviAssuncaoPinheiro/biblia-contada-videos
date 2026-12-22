// Ep. 26 — CTA (8 s, depois do item 1) e CTA do fecho. Molde aprovado nos eps. 24/25: personagens conversando + app por dentro + ovelhinha digitando EU QUERO.
// Conversa: os irmãos com medo e José ("por acaso eu estou no lugar de Deus?", Gn 50:19): texto igual ao do app. "Como você tá" = página "Com medo".
import React from "react";
import { Easing, Img, staticFile } from "remotion";
import { tremor } from "../../estilo/dinamica";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2 } from "../../estilo/v2/pessoa2";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import { FundoRaios } from "../23-e-pecado-ou-nao/elenco1";
import { TextoDestaque } from "../23-e-pecado-ou-nao/quiz";
import { COR } from "../../estilo/tintaPapel";
import { INI, k01, lerp, lerpP, Ov, Plano, salta, Sfx, suave, T, V, w } from "./comum";
import { AGAR_PRE, Balao, Barriga, GolaOuro, JACO_PRE, JOSE_PRE, Quadrinho } from "./kit26";
import { Ceu2, Morro2 } from "../../estilo/v2/cenario2";

const L = MASC.linha, s = Math.sin;
type Tela = { t: number; img: string; alto: number; rol?: (a: number) => number; fixa?: boolean };
const src = (n: string) => staticFile(`episodios/26-como-e-o-inferno/app/${n}.png`);
/** celular com telas altas do app rolando sob o cabeçalho; toques: [t, u, v] em 0..1 da tela */
export const Celular26: React.FC<{ a: number; id: string; x: number; y: number; s?: number; rot?: number; telas: Tela[]; toques?: [number, number, number][] }> = ({ a, id, x, y, s: sc = 1, rot = 0, telas, toques = [] }) => {
  let i = 0; while (i < telas.length - 1 && a >= telas[i + 1].t) i++;
  const k = i ? suave(a, telas[i].t, telas[i].t + 0.26) : 1, e = 440 / 390;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}>
    <rect x={-242} y={-462} width={484} height={924} rx={58} fill={L} opacity={0.25} transform="translate(14 14)" /><rect x={-242} y={-462} width={484} height={924} rx={58} fill="#4a3a78" stroke={L} strokeWidth={8} /><clipPath id={id}><rect x={-220} y={-440} width={440} height={880} rx={40} /></clipPath>
    <g clipPath={`url(#${id})`}><foreignObject x={-220} y={-440} width={440} height={880}><div style={{ position: "relative", width: 440, height: 880, overflow: "hidden", background: "#fff" }}>
      {telas.map((q, j) => <div key={j} style={{ position: "absolute", left: 0, top: 0, width: 440, height: 880, overflow: "hidden", background: "#fff", opacity: j === i || (j === i - 1 && k < 1) ? 1 : 0, zIndex: j === i ? 2 : 1, transform: `translateX(${j === i ? 440 * (1 - k) : -150 * k}px)` }}>
        <Img src={src(q.img)} style={{ position: "absolute", left: 0, width: 440, height: q.alto * e, top: q.fixa ? 0 : (64 - (q.rol?.(a) ?? 0)) * e }} />{!q.fixa && <Img src={src("cab")} style={{ position: "absolute", left: 0, top: 0, width: 440, height: 64 * e }} />}</div>)}</div></foreignObject>
      {toques.map(([t, u, v], q) => { const z = k01(a, t, t + 0.45); return z > 0 && z < 1 ? <circle key={q} cx={-220 + u * 440} cy={-440 + v * 880} r={18 + 46 * z} fill="#5a3ca0" opacity={0.55 * (1 - z)} /> : null; })}</g>
    <rect x={-220} y={-440} width={440} height={880} rx={40} fill="none" stroke={L} strokeWidth={5} /></g>;
};
const Tit: React.FC<{ a: number; t: number; x: number; y: number; tam: number; txt: string; rot?: number; verde?: boolean }> = ({ a, t, x, y, tam, txt, rot = -1, verde }) => { const n = txt.replace(/\*/g, "").length, wd = n * tam * 0.48 + tam * 0.9, k = salta(a, t, 0.24); return k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} filter="url(#tinta)"><path d={`M${-wd / 2} ${-tam * 0.66} L${wd / 2 - 4} ${-tam * 0.7} L${wd / 2} ${tam * 0.62} L${-wd / 2 + 4} ${tam * 0.68} Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" /><TextoDestaque txt={txt} x={0} y={tam * 0.36} tam={tam} corD={verde ? "#4f7d45" : COR.verm} /></g>; };
const pedido = (a: number, id: string, t0: number, tEu: number, t1: number, x: number, y: number, sc: number, bx: number, by: number) => {
  const n = Math.floor(k01(a, tEu - 0.12, tEu + 0.4) * 8.99), fim = tEu + 0.45, dig = a > tEu - 0.15 && a < fim;
  return <g>
    <g filter="url(#t2)"><Ov id={id} a={a} k={1} x={x} y={y + 640 * (1 - Easing.out(Easing.back(1.2))(k01(a, t0 - 0.05, t0 + 0.3)))} s={sc} expr={a > t1 ? "ri" : a > fim ? "doce" : "fala"} boca={dig ? 0.3 + 0.6 * Math.abs(s(a * 14)) : 0} vira={a > fim ? 0.5 : -0.25} incl={3 * s(a * 3)} maoE={[-52, -96 + (dig ? 6 * s(a * 26) : 0)]} maoD={lerpP([56, -96], [104, -168], suave(a, fim - 0.1, fim + 0.2))} /></g>
    <Balao x={bx} y={by} w={660} h={250} txt={[n ? "*" + "EU QUERO".slice(0, n) + "*" : "…"]} tam={156} ponta={id === "fco" ? [x - 175, y - 262 * sc] : [x - 178, y - 215 * sc + 60]} s={salta(a, t0 + 0.02, 0.24) * (1 + 0.1 * Math.exp(-7 * Math.max(0, a - fim)) * (a > fim ? 1 : 0))} rot={s(a * 2) * 0.8} />
  </g>;
};

// ================================================================= CTA de 8 s
const c = (t: string, n = 1) => w("C2", t, n);
const K = { jo: T.C2 + 0.02, ja: c("tem") - 0.12, qz: c("quiz") - 0.1, le: c("leitura") - 0.02, to: c("como") - 0.02, com: c("Comenta"), eu: c("EU"), g: c("mando") - 0.3 };
/** JUDÁ (turbante vermelho e barba, igual ao retrato do app) e outro irmão */
const JUDA_PRE = { tunica: "#cf7f5c", faixa: "#8a5631", cabeca: "turbante", cabecaCor: "#b8432e", barba: "cheia", barbaCor: "#2f2018", cabelo: "#2f2018", pele: PELE.escura } as const;
const IRMAO_PRE = { tunica: "#8fb0a6", faixa: "#8a5631", cabeca: "turbante", cabecaCor: "#e6c06a", barba: "curta", barbaCor: "#4a2f1e", cabelo: "#4a2f1e", pele: PELE.morena } as const;
const SALA = <><rect x={-60} y={-60} width={1300} height={560} fill="#fbe2ae" />{[140, 420, 700, 980].map((x) => <g key={x}><rect x={x - 34} y={-40} width={68} height={440} fill="#f0c98a" stroke={L} strokeWidth={4.5} /><path d={`M${x - 48} 20 L${x + 48} 20 M${x - 48} 40 L${x + 48} 40`} stroke="#4b9aa6" strokeWidth={12} /></g>)}<rect x={-60} y={300} width={1300} height={200} fill="#e2b578" stroke={L} strokeWidth={4.5} /></>;
const cenaCta = (a: number) => {
  const kC = suave(a, K.com - 0.14, K.com + 0.2), turno = a < K.ja ? 0 : a < K.qz ? 1 : Math.floor((a - K.qz) / 1.1) % 2, fala = (q: number) => (a > K.jo && turno === q ? 0.25 + 0.55 * Math.abs(s(a * 13)) : 0);
  return <V>
    <FundoRaios a={a} cx={1500} cy={540} />
    {a > K.com - 0.1 && <g>{pedido(a, "ctao", K.com, K.eu, K.g, 905, 850, 1.85, 420, 330)}
      <Tit a={a} t={K.com + 0.03} x={330} y={118} tam={84} txt="COMENTA AQUI:" rot={-2} /><Tit a={a} t={K.g} x={430} y={545} tam={88} txt="GÊNESIS É *DE GRAÇA*" verde rot={-1.5} /></g>}
    <g transform={`translate(${40 * kC} ${lerp(0, 556, kC)}) scale(${lerp(1, 0.46, kC)})`}>
      <Quadrinho id="ctj" x={56} y={220} w={1060} h={372} k={salta(a, K.jo - 0.14, 0.26, 1.2)} rot={-0.6}>{SALA}
        <g filter="url(#t2)" transform={`translate(336 610) rotate(${-2 * s(a * 5)}) scale(1.24)`}><Pessoa2 id="ctji" {...IRMAO_PRE} expr="triste" vira={0.4} piscar={pisca(a, 3)} maoD={[14, -190]} maoE={[-14, -190]} /></g>
        <g filter="url(#t2)" transform={`translate(160 596) rotate(${2 * s(a * 5)}) scale(1.42)`}><Pessoa2 id="ctjp" {...JUDA_PRE} expr={turno === 0 ? "clama" : "triste"} boca={fala(0)} vira={0.5} piscar={pisca(a, 2)} maoD={[70, -200 + 8 * s(a * 9)]} maoE={[-24, -190]} /></g></Quadrinho>
      <Balao x={786} y={400} w={570} h={262} txt={["E SE JOSÉ", "*SE VINGAR?*"]} tam={104} ponta={[252, 446]} s={salta(a, K.jo + 0.1, 0.24)} rot={s(a * 2) * 0.6} />
      <Tit a={a} t={K.jo + 0.12} x={210} y={572} tam={56} txt="OS IRMÃOS" rot={-3} />
    </g>
    <g transform={`translate(${576 * kC} ${lerp(0, 370, kC)}) scale(${lerp(1, 0.46, kC)})`}>
      <Quadrinho id="cta" x={56} y={626} w={1060} h={384} k={salta(a, K.jo + 0.32, 0.26, 1.2)} rot={0.5} fundo="#dcebe4">{SALA}
        <g filter="url(#t2)" transform={`translate(868 600) rotate(${2 * s(a * 4)}) scale(-1.42 1.42)`}><Pessoa2 id="ctap" {...JOSE_PRE} expr={turno === 1 ? "fala" : "chora"} boca={fala(1)} vira={0.45} lagrima={0.5} piscar={pisca(a, 5)} maoE={[-50, -150]} maoD={[100, -206 + 8 * s(a * 6)]} /><GolaOuro /></g></Quadrinho>
      <Balao x={420} y={810} w={670} h={290} txt={["*NÃO TENHAM MEDO.*", "EU ESTOU NO", "LUGAR DE DEUS?"]} tam={74} ponta={[790, 830]} s={salta(a, K.ja + 0.12, 0.24)} rot={-s(a * 2) * 0.6} />
      <Tit a={a} t={K.ja + 0.12} x={940} y={984} tam={56} txt="JOSÉ" rot={2} />
    </g>
    {a < K.qz ? <Tit a={a} t={T.C2 - 0.08} x={588} y={112} tam={92} txt="NÃO É UMA BÍBLIA *COMUM*" /> : a < K.le ? <Tit a={a} t={K.qz} x={588} y={112} tam={108} txt="TEM *QUIZ*" rot={1} /> : a < K.com - 0.05 ? <Tit a={a} t={K.le} x={588} y={112} tam={86} txt="LEITURA PRA *COMO VOCÊ TÁ*" /> : null}
    <Celular26 a={a} id="ctt" x={1500} y={742} s={1.5} rot={1.5 + s(a * 1.6) * 0.5} telas={[
      { t: 0, img: "jose_irmaos", alto: 1387.33, rol: (q) => lerp(lerp(340, 440, suave(q, T.C2, T.C2 + 0.7)), 730, suave(q, K.ja, K.ja + 0.5)) }, { t: K.qz - 0.06, img: "quiz_ok", alto: 780, fixa: true }, { t: K.le, img: "sentir", alto: 780, fixa: true },
      { t: K.to + 0.38, img: "medo", alto: 1500, rol: (q) => lerp(64, 520, suave(q, K.com + 0.35, K.com + 1.25)) }]} toques={[[K.to, 0.73, 0.73]]} />
  </V>;
};
export const PLANO_CTA: Plano = { de: INI.cta, tremor: (a) => tremor(a, [K.eu + 0.45], 7, 0.24), cena: cenaCta };

// ================================================================= CTA do fecho: três histórias da Bíblia pulam, a biblioteca do app rola, a ovelha pede
const z = (t: string, n = 1) => w("C3", t, n);
const Z = { bi: z("Bíblia"), int: z("inteira"), ex: z("explicada"), com: z("Comenta"), eu: z("EU"), g: z("graça") - 0.2 };
const DUNA = <><Ceu2 id="cj" /><Morro2 id="cjm" d="M-100 330 Q300 240 1300 320 L1300 700 L-100 700 Z" cor="#ecd09a" /></>;
const cenaFecho = (a: number) => {
  const kC = suave(a, Z.com - 0.14, Z.com + 0.2), q = (i: number) => salta(a, [INI.fecho + 0.02, Z.int - 0.08, Z.ex - 0.04][i], 0.26, 1.3);
  return <V>
    <FundoRaios a={a} cx={1500} cy={540} cor="#dcebe4" cor2="#bfe0d6" />
    <g transform={`translate(${30 * kC} ${lerp(0, 640, kC)}) scale(${lerp(1, 0.4, kC)})`}>
      <Quadrinho id="fc1" x={60} y={250} w={330} h={700} k={q(0)} rot={-1.2}>{DUNA}<g filter="url(#t2)" transform="translate(166 860) scale(1.75)"><Pessoa2 id="fc1p" {...JACO_PRE} expr="sorri" piscar={pisca(a, 1)} vira={0.3} maoE={[-46, -140]} maoD={[70, -230 + 6 * s(a * 5)]} /></g></Quadrinho>
      <Quadrinho id="fc2" x={424} y={250} w={330} h={700} k={q(1)} rot={0.8} fundo="#fbe2ae">{SALA}<g filter="url(#t2)" transform="translate(166 860) scale(1.75)"><Pessoa2 id="fc2p" {...JOSE_PRE} expr="fala" boca={0.2 + 0.4 * Math.abs(s(a * 11))} piscar={pisca(a, 2)} maoE={[-70, -200]} maoD={[60, -140]} /><GolaOuro /></g></Quadrinho>
      <Quadrinho id="fc3" x={788} y={250} w={330} h={700} k={q(2)} rot={-0.7} fundo="#dcebe4">{DUNA}<g filter="url(#t2)" transform="translate(166 860) scale(1.75)"><Pessoa2 id="fc3p" {...AGAR_PRE} expr="sorri" piscar={pisca(a, 3)} vira={-0.2} maoE={[-34, -110]} maoD={[60, -190 + 6 * s(a * 4)]} /><Barriga /></g></Quadrinho>
      {["JACÓ", "JOSÉ", "AGAR"].map((n, i) => <Tit key={n} a={a} t={[INI.fecho + 0.12, Z.int, Z.ex + 0.04][i]} x={225 + i * 364} y={930} tam={70} txt={n} rot={-2 + i * 2} />)}
    </g>
    {kC < 1 && <g opacity={1 - kC}><Tit a={a} t={INI.fecho + 0.02} x={588} y={128} tam={86} txt="A BÍBLIA *EXPLICADA ASSIM*" /></g>}
    {a > Z.com - 0.1 && <g>{pedido(a, "fco", Z.com, Z.eu, Z.g, 930, 1110, 1.95, 480, 300)}<Tit a={a} t={Z.com + 0.03} x={400} y={118} tam={88} txt="COMENTA AQUI:" rot={-2} /><Tit a={a} t={Z.g} x={440} y={505} tam={86} txt="GÊNESIS É *DE GRAÇA*" verde rot={-1.5} /></g>}
    <Celular26 a={a} id="fct" x={1510} y={730} s={1.48} rot={1.5 + s(a * 1.6) * 0.5} telas={[{ t: 0, img: "biblioteca", alto: 1700, rol: (q2) => lerp(64, 620, suave(q2, INI.fecho + 0.3, INI.fecho + 2.4)) }]} />
  </V>;
};
export const PLANO_FECHO: Plano = { de: INI.fecho, tremor: (a) => tremor(a, [Z.eu + 0.45], 7, 0.24), cena: cenaFecho };
export const SFX_CTA: Sfx[] = [
  { t: INI.cta, sfx: "whoosh", forca: 0.4 }, { t: K.jo + 0.1, sfx: "pop", forca: 0.4 }, { t: K.ja + 0.1, sfx: "pop", forca: 0.4 }, { t: K.qz, sfx: "ding", forca: 0.4 }, { t: K.to, sfx: "pop", forca: 0.4 }, { t: K.com, sfx: "pop", forca: 0.4 }, { t: K.eu + 0.4, sfx: "tum", forca: 0.45 },
  { t: INI.fecho, sfx: "whoosh", forca: 0.35 }, { t: Z.int, sfx: "pop", forca: 0.3 }, { t: Z.ex, sfx: "pop", forca: 0.3 }, { t: Z.com, sfx: "pop", forca: 0.4 }, { t: Z.eu + 0.4, sfx: "tum", forca: 0.45 },
];
