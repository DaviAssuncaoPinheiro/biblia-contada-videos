// Ep. 29 — PARTE 2: item 1, DESCULPA (I1–I1h). Bia esconde o celular; Jacó e Esaú (fuga, 20 anos, luta até o sol nascer, abraço); o altar; a mensagem.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Arvore2, Ceu2, Flores2, Morro2, Nuvem2, Pedra2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Lencinho } from "../27-nao-vai-existir-no-ceu/elenco2";
import { Sala7 } from "../27-nao-vai-existir-no-ceu/elenco7";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Bia, Campo27, Celular29, ESAU, JACO, JESUS2, Placa, Ref26, Sofa29, Terra29, Tio } from "./kit29";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pre = Partial<Pessoa2Props>;

const M = {
  pedir: w("I1", "pedir"), lugar: w("I1", "lugar"),
  eng: w("I1b", "enganou"), esau: w("I1b", "Esaú"), fugiu: w("I1b", "fugiu"), foram: w("I1b", "Foram"), vinte: w("I1b", "vinte"), sem: w("I1b", "sem"),
  mandou: w("I1c", "mandou"), voltar: w("I1c", "voltar"), e: w("I1c", "E"), lutou: w("I1c", "lutou"), sol: w("I1c", "sol"), nascer: w("I1c", "nascer"), foi: w("I1c", "foi"), abenc: w("I1c", "abençoado"),
  bencao: w("I1d", "bênção"), conversa: w("I1d", "conversa"), jaco: w("I1d", "Jacó"), manc: w("I1d", "mancando"), irmao: w("I1d", "irmão"),
  matar: w("I1e", "matar"), correu: w("I1e", "correu"), abrac: w("I1e", "Abraçou"), beijou: w("I1e", "Beijou"), eos: w("I1e", "E", 2), chor: w("I1e", "choraram"),
  jesus: w("I1f", "Jesus"), deixa: w("I1f", "deixa"), oferta: w("I1f", "oferta"), altar: w("I1f", "altar"), evai: w("I1f", "e"), prim: w("I1f", "primeiro"), pazes: w("I1f", "pazes"),
  perdoa: w("I1g", "perdoa"), mas: w("I1g", "Mas"), msg: w("I1g", "mensagem"), pessoa: w("I1g", "pessoa"), quem: w("I1g", "quem"), manda: w("I1g", "manda"), voce: w("I1g", "você", 2),
  seela: w("I1h", "E"), resp: w("I1h", "responder"), vfez: w("I1h", "Você"), parte: w("I1h", "parte"), rom: w("I1h", "Romanos"), depender: w("I1h", "depender"), paz: w("I1h", "paz"),
};
const GOLPE = D(M.correu - 0.06);
const C = {
  b1: D(M.eng - 0.12), b2: D(M.foram - 0.08), c1: D(w("I1c", "Um") - 0.08), c2: D(M.e - 0.06), c3: D(M.foi - 0.08), d1: D(w("I1d", "Só") - 0.08), d2: D(M.jaco - 0.06),
  e1: D(w("I1e", "E") - 0.08), e3: D(M.abrac - 0.08), e4: D(M.eos - 0.06), f1: D(M.jesus - 0.08), f2: D(M.evai - 0.06), g1: D(w("I1g", "Deus") - 0.08), g2: D(M.mas - 0.06), g3: D(M.quem - 0.06),
  h1: D(M.seela - 0.08), h2: D(M.vfez - 0.06), h3: D(M.rom - 0.08),
};

// ------------------------------------------------------------------ peças
/** pessoa de costas: cobre o rosto com o cabelo (use em `frente`) */
const Costas: React.FC<{ cor: string; cacho?: boolean }> = ({ cor, cacho }) => <g>{cacho
  ? <><g fill={L} stroke={L} strokeWidth={9}>{[[-34, -330, 28], [0, -346, 32], [34, -330, 28], [-40, -296, 24], [40, -296, 24], [0, -300, 42], [-20, -266, 24], [20, -266, 24]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g><g fill={cor}>{[[-34, -330, 28], [0, -346, 32], [34, -330, 28], [-40, -296, 24], [40, -296, 24], [0, -300, 42], [-20, -266, 24], [20, -266, 24]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g></>
  : <path d="M-58 -310 C-62 -350 -32 -366 0 -366 C32 -366 62 -350 58 -310 C66 -270 66 -240 56 -222 C30 -208 -30 -208 -56 -222 C-66 -240 -66 -270 -58 -310 Z" fill={cor} {...J} />}
  <path d="M0 -360 q-6 40 2 70 M-30 -300 q-4 40 4 70 M30 -300 q4 40 -4 70" stroke={L} strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" /></g>;
/** pele de cabrito enrolada na mão */
const Pele: React.FC = () => <g transform="translate(10 0)"><path d="M-30 -16 q6 -14 20 -8 q10 -14 24 -2 q18 -4 18 14 q14 10 0 22 q2 18 -18 16 q-8 14 -24 4 q-18 8 -22 -10 q-16 -8 -4 -20 q-8 -10 6 -16 Z" fill="#efe0bd" {...J} strokeWidth={4} /><path d="M-14 -4 q8 -4 12 4 M8 8 q8 -6 14 2 M-6 18 q6 -2 10 4" stroke="#8a5631" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
const Fumaca: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => <g>{[-1, 1].map((l) => [0, 1, 2].map((i) => { const t = (a * 2.2 + i / 3) % 1; return <circle key={`${l}${i}`} cx={x + l * (80 + 60 * t) * s} cy={y - 70 * t * s} r={(13 + 18 * t) * s} fill="#fffaf0" {...J} strokeWidth={3.5} opacity={1 - t} />; }))}</g>;
const Risco: React.FC<{ x: number; y: number; a: number; dir?: number }> = ({ x, y, a, dir = 1 }) => <g stroke={L} strokeWidth={7} strokeLinecap="round" opacity={0.55}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x + dir * ((a * 300 + i * 37) % 60)} ${y + i * 62} l${dir * (90 - (i % 2) * 30)} 0`} />)}</g>;
/** altar de pedra com toalha, origem = chão */
const Altar: React.FC<{ a: number }> = ({ a }) => <g><ellipse cy={6} rx={230} ry={24} fill={L} opacity={0.14} />
  <path d="M-170 0 L-150 -200 L150 -200 L170 0 Z" fill="#d3c2a0" {...J} strokeWidth={6} /><path d="M-160 -68 L160 -68 M-154 -136 L154 -136 M-60 -200 L-64 -136 M40 -136 L44 -68 M-90 -68 L-94 0 M90 -68 L94 0 M80 -200 L82 -136" stroke={L} strokeWidth={4} opacity={0.45} />
  <path d="M-196 -236 L196 -236 L188 -196 L-188 -196 Z" fill="#e6d8b8" {...J} strokeWidth={6} /><path d="M-60 -238 L60 -238 L52 -150 L0 -122 L-52 -150 Z" fill="#c25a41" {...J} />
  {[-148, 148].map((x) => <g key={x} transform={`translate(${x} -236)`}><path d="M-14 0 L14 0 L10 -46 L-10 -46 Z" fill="#fffaf0" {...J} strokeWidth={3.5} /><path d={`M0 ${-84 - 4 * s_(a * 9 + x)} C13 -68 12 -52 0 -52 C-12 -52 -13 -68 0 ${-84 - 4 * s_(a * 9 + x)} Z`} fill="#f2a83c" {...J} strokeWidth={3} /></g>)}
</g>;
/** cesto de oferta (origem = base) */
const Oferta: React.FC = () => <g>{[[-38, -52, "#e2705a"], [0, -66, "#f6c945"], [36, -52, "#e2705a"], [-14, -46, "#8fb36a"], [20, -44, "#b79ad0"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={22} fill={c as string} {...J} strokeWidth={4} />)}<path d="M-72 -44 L72 -44 L54 14 L-54 14 Z" fill="#c99a5c" {...J} strokeWidth={5} /><path d="M-66 -24 L66 -24 M-60 -4 L60 -4 M-30 -44 L-22 14 M30 -44 L22 14" stroke={L} strokeWidth={3.4} opacity={0.5} /></g>;
/** figura luminosa sem rosto (pés na origem, ~390 de altura); `bracos` = alvos das mãos em coordenadas locais */
const Luz: React.FC<{ a: number; bracos: [number, number][]; arco?: number }> = ({ a, bracos, arco = 30 }) => <g>
  <path d="M-34 -248 C-62 -240 -70 -200 -66 -160 C-72 -100 -88 -46 -96 -6 C-52 14 52 14 96 -6 C88 -46 72 -100 66 -160 C70 -200 62 -240 34 -248 Z" fill="#ffe58a" stroke="#a86f1c" strokeWidth={8} strokeLinejoin="round" />
  <circle cy={-306} r={62} fill="#fff0b0" stroke="#a86f1c" strokeWidth={8} />
  <path d="M-24 -170 C-30 -110 -40 -60 -46 -16 M24 -170 C30 -110 40 -60 46 -16" stroke="#e8b95a" strokeWidth={5} fill="none" strokeLinecap="round" />
  {bracos.map(([x, y], i) => { const d = `M${-30} ${-222 + i * 22} Q${(x - 30) / 2} ${(y - 222) / 2 + arco} ${x} ${y}`; return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#a86f1c" strokeWidth={40} /><path d={d} stroke="#ffe58a" strokeWidth={27} /><circle cx={x} cy={y} r={19} fill="#fff0b0" stroke="#a86f1c" strokeWidth={6} /></g>; })}
</g>;
const Cajado: React.FC = () => <g fill="none" strokeLinecap="round"><path d="M6 150 L-4 -150 q0 -44 34 -40 q26 8 14 36" stroke={L} strokeWidth={18} /><path d="M6 150 L-4 -150 q0 -44 34 -40 q26 8 14 36" stroke="#c98a4b" strokeWidth={9} /></g>;
const Casinha: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-130 0 L-130 -170 L130 -170 L130 0 Z" fill="#f0dcae" {...J} strokeWidth={6} /><path d="M-160 -166 L0 -280 L160 -166 Z" fill="#c25a41" {...J} strokeWidth={6} /><path d="M-34 0 L-34 -92 Q0 -124 34 -92 L34 0 Z" fill="#8a5631" {...J} /><rect x={58} y={-126} width={46} height={46} fill="#a9d6ea" {...J} /><rect x={-108} y={-126} width={46} height={46} fill="#a9d6ea" {...J} /></g>;
const ceuDia = (id: string, a: number) => <><Ceu2 id={id} /><Sol2 x={1700} y={150} r={66} /><Nuvem2 x={1180 + 20 * s_(a * 0.4)} y={130} s={0.9} /><Nuvem2 x={420 - 16 * s_(a * 0.4)} y={320} s={0.8} /></>;

// ---------------------------------------------------------------- A — Bia ora de joelhos com o celular escondido; a ovelha puxa
const cenaA = (a: number) => {
  const q = suave(a, M.pedir - 0.1, M.pedir + 0.45), pego = a > M.pedir - 0.1, p = pulso(a, [M.pedir + 0.45], 6);
  const BX = 720, BY = 1070, S = 2.9, OX = 1560, OY = 1160, OS = 2.5;
  const px = lerp(905, 1215, q), py = lerp(720, 640, q) - 140 * s_(q * Math.PI), ps = lerp(0.62, 1.12, q);
  const hx = pego ? px + 150 * ps : 1300, hy = pego ? py + 40 : 900;
  const fone = <g transform={`translate(${px} ${py + (q >= 1 ? 6 * s_(a * 4) : 0)}) scale(${1 + 0.07 * p})`}><Celular29 estado="bloqueado" s={ps} rot={lerp(-20, 6, q)} a={a} /></g>;
  return <V>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      {q < 0.5 && fone}
      <ellipse cx={BX} cy={BY + 4} rx={360} ry={46} fill="#7fb6cf" {...J} strokeWidth={6} />
      <g transform={`translate(${BX} ${BY}) scale(${S})`}>
        <clipPath id="p2joelho"><rect x={-300} y={-600} width={600} height={564} /></clipPath>
        {[-1, 1].map((l) => <ellipse key={l} cx={l * 82} cy={-10} rx={22} ry={13} fill={PELE.media} {...J} strokeWidth={3} />)}
        <g clipPath="url(#p2joelho)"><Bia id="p2a" a={a} k={2} x={0} y={52} s={1} expr={a > M.pedir + 0.25 ? "espanto" : "olhos-fechados"} olho={a > M.pedir + 0.25 ? [16, 2] : [0, 0]} incl={a > M.pedir + 0.25 ? 4 : -4 + 2 * s_(a * 3)} maoE={[-11, -172]} maoD={[11, -172]} /></g>
        <path d="M-90 -6 C-94 -46 -62 -56 0 -56 C62 -56 94 -46 90 -6 C50 6 -50 6 -90 -6 Z" fill="#6fab8a" {...J} strokeWidth={1.8} />
        <path d="M-40 -46 q-6 20 -16 36 M36 -46 q8 20 18 36" stroke={L} strokeWidth={1.2} fill="none" opacity={0.45} />
      </g>
      {q >= 0.5 && fone}
      <Ov id="p2ao" a={a} k={1} x={OX} y={OY} s={OS} expr={a > M.lugar ? "firme" : pego ? "fala" : "surpresa"} vira={-0.6} olho={[-22, pego ? -6 : 6]} incl={pego ? lerp(-10, 5, q) : -6} maoE={[(hx - OX) / OS, (hy - OY) / OS]} maoD={[68, -90]} />
    </g>
    {a > M.pedir + 0.45 && <Impacto a={a} de={M.pedir + 0.45} x={px} y={py} r={330} n={12} />}
  </V>;
};
// ---------------------------------------------------------------- B1 — Jacó novo com pele de cabrito; Esaú chega bufando; Jacó foge
const JACO_NOVO: Pre = { ...JACO, barba: "nenhuma", cabeloTipo: "curto" };
const cenaB1 = (a: number) => {
  const chega = suave(a, M.esau - 0.2, M.esau + 0.15), foge = suave(a, M.fugiu - 0.05, M.fugiu + 0.8), bravo = a > M.esau - 0.05, corre = a > M.fugiu - 0.05;
  const jx = lerp(820, 340, foge), bob = corre ? 34 * abs(s_(a * 13)) : 6 * abs(s_(a * 5));
  const ex = lerp(2300, 1450, chega) - 260 * suave(a, M.fugiu + 0.2, M.foram);
  return <V>
    <Terra29 id="p2b1" a={a} />
    <g filter="url(#t2)">
      <g transform="translate(1180 780)"><path d="M-170 0 L0 -250 L170 0 Z" fill="#d9a566" {...J} strokeWidth={6} /><path d="M-44 0 L0 -110 L44 0 Z" fill="#8a5631" {...J} /></g>
      <Ps id="p2j1" a={a} k={2} x={jx} y={1110 - bob} s={2.45} {...JACO_NOVO} rot={corre ? -11 : 0} expr={bravo ? "espanto" : "sorri"} olho={bravo ? [18, 0] : [-12, 4]} maoE={corre ? [-90, -230 + 30 * s_(a * 13)] : [-84, -200 + 8 * s_(a * 6)]} maoD={corre ? [88, -170 - 30 * s_(a * 13)] : [84, -200 - 8 * s_(a * 6)]} objE={<Pele />} objD={<Pele />} />
      <Ps id="p2e1" a={a} k={4} x={ex} y={1140 - 24 * abs(s_(a * 9))} s={2.7} {...ESAU} rot={-4} expr="firme" olho={[-20, 0]} maoE={[-110, -170 + 20 * s_(a * 12)]} maoD={[90, -130]} />
      <Ov id="p2b1o" a={a} k={1} x={lerp(230, 800, foge)} y={corre ? 1230 : 1190} s={corre ? 1.5 : 1.8} expr={corre ? "medo" : bravo ? "surpresa" : "doce"} vira={0.6} olho={[20, -8]} pulo={corre ? 30 * abs(s_(a * 12)) : 0} maoE={[-70, -130]} maoD={bravo ? [60, -190] : [70, -70]} />
    </g>
    {bravo && <Fumaca a={a} x={ex} y={1140 - 300 * 2.7} s={1.5} />}
    {corre && <><Risco x={jx + 210} y={560} a={a} /><Poeira a={a} de={M.fugiu} x={820} y={1090} s={2} /></>}
  </V>;
};
// ---------------------------------------------------------------- B2 — vinte anos de costas um pro outro, as estações passam
const COPAS = ["#8fb86a", "#f2b7a6", "#d98a3d", "#fffaf0"];
const cenaB2 = (a: number) => {
  const u = k01(a, C.b2 + 0.15, C.c1 - 0.45), ano = 1 + Math.round(19 * u), est = Math.floor(u * 9.9) % 4, p = pulso(a, [M.vinte], 6);
  return <V>
    {ceuDia("p2b2", a)}
    <Morro2 id="p2b2a" longe d="M-200 690 Q400 520 960 660 Q1500 520 2120 650 L2120 1300 L-200 1300 Z" cor={["#c9dcae", "#d5dfa8", "#e6c98c", "#e8eee6"][est]} />
    <Morro2 id="p2b2b" d="M-200 880 Q500 800 960 850 Q1500 800 2120 880 L2120 1300 L-200 1300 Z" cor={["#a9c77f", "#bfd08a", "#d8b06a", "#f3f1e6"][est]} />
    <g filter="url(#t2)">
      <g transform="translate(960 900)"><path d="M-34 0 Q-18 -150 -30 -300 L30 -300 Q18 -150 40 0 Z" fill="#8a5631" {...J} strokeWidth={6} />{[0, 1].map((f) => <g key={f} fill={f ? COPAS[est] : L} stroke={L} strokeWidth={f ? 0 : 11}>{[[-100, -340, 92], [100, -340, 92], [0, -420, 116], [0, -310, 96]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>)}</g>
      {Array.from({ length: 8 }, (_, i) => { const t = (a * 0.9 + i / 8) % 1; return <path key={i} transform={`translate(${760 + ((i * 137) % 400) + 40 * s_(a * 3 + i)} ${420 + 540 * t}) rotate(${a * 160 + i * 50}) scale(1.5)`} d="M0 -16 C16 -8 16 8 0 16 C-16 8 -16 -8 0 -16 Z" fill={COPAS[est]} {...J} strokeWidth={2.6} />; })}
      <Ps id="p2j2" a={a} k={2} x={420} y={1130} s={2.4} {...JACO} expr="triste" incl={-7} maoE={[-62, -130]} maoD={[62, -130]} frente={<Costas cor="#5a3923" />} />
      <Ps id="p2e2" a={a} k={4} x={1540} y={1220} s={2.35} {...ESAU} expr="firme" incl={7} maoE={[-62, -130]} maoD={[62, -130]} frente={<Costas cor="#c25a2c" cacho />} />
      <Ov id="p2b2o" a={a} k={1} x={960} y={1240} s={1.65} expr={a > M.sem ? "triste" : "surpresa"} vira={s_(a * 2.6) * 0.8} olho={[20 * s_(a * 2.6), -6]} maoE={[-72, -74]} maoD={[72, -74]} />
    </g>
    <Placa x={1180} y={170} w={540} rot={-2} linhas={[[`*${ano}* ${ano === 1 ? "ANO" : "ANOS"}`, 140]]} s={1 + 0.07 * p} />
  </V>;
};
// ---------------------------------------------------------------- C1 — Deus manda voltar: Jacó vira na estrada
const cenaC1 = (a: number) => {
  const vira = a > M.voltar - 0.05, lz = suave(a, M.mandou - 0.25, M.mandou + 0.2), pa = a > M.voltar + 0.2 ? suave(a, M.voltar + 0.2, C.c2) : 0, bob = vira ? 16 * abs(s_(a * 9)) : 0;
  return <V>
    <Terra29 id="p2c1" a={a} estrada />
    <path d="M820 -200 L1100 -200 L1340 1100 L580 1100 Z" fill="#fff6c8" opacity={0.75 * lz} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p2j3" a={a} k={2} x={960 + 110 * pa} y={1110 - bob} s={2.5} {...JACO} esp={!vira} cajado expr={vira ? "firme" : lz > 0.5 ? "espanto" : "calmo"} olho={vira ? [14, 0] : [4, lz > 0.5 ? -14 : 0]} maoE={lz > 0.5 && !vira ? [-84, -230] : [-62, -130]} maoD={[86, -150]} />
      <Ov id="p2c1o" a={a} k={1} x={450 + 110 * pa} y={1180 - bob} s={2.15} expr={lz > 0.5 && !vira ? "surpresa" : "feliz"} vira={0.6} olho={[20, vira ? -4 : -16]} maoE={[-70, -70]} maoD={vira ? [100, -160] : [70, -110]} />
    </g>
    {lz > 0.5 && <Brilhos a={a} pts={[[800, 210, 34], [1240, 320, 28], [1150, 130, 22]]} />}
    {vira && <Poeira a={a} de={M.voltar} x={960} y={1100} s={1.8} />}
  </V>;
};
// ---------------------------------------------------------------- C2/C3 — luta até o sol nascer; abençoado
const alvorada = (a: number, sy: number, id: string, sx = 960) => <>
  <Ceu2 tipo="aurora" id={id} />
  <g transform={`translate(${sx} ${sy}) rotate(${a * 6})`} opacity={k01(920 - sy, 0, 400)}>{Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M0 0 L1500 -90 L1500 90 Z" fill="#ffd95e" opacity={0.42} />)}</g>
  <circle cx={sx} cy={sy} r={300} fill="#ffc94a" opacity={0.6} filter="url(#bri2)" />
  <Sol2 x={sx} y={sy} r={140} n={18} cor="#ffd257" />
  <Morro2 id={`${id}a`} longe d="M-200 700 Q300 580 760 680 Q1300 580 2120 690 L2120 1300 L-200 1300 Z" cor="#e3b77c" />
  <Morro2 id={`${id}b`} d="M-200 920 Q500 860 960 900 Q1500 860 2120 920 L2120 1300 L-200 1300 Z" cor="#edc983" />
  <Tufos pts={[[200, 960], [560, 1030], [1500, 960], [1780, 1040]]} />
</>;
const cenaC2 = (a: number) => {
  const sy = lerp(900, 330, suave(a, M.lutou, M.nascer + 0.5)), sw = 40 * s_(a * 7), bob = 8 * abs(s_(a * 9));
  const jx = 760 + sw, lx = 1210 + sw, js = 2.55, ls = 2.6, y = 1120 - bob;
  const maoJ: [number, number] = [116, -196];
  return <V>
    {alvorada(a, sy, "p2c2", 1640)}
    <ellipse cx={lx} cy={560} rx={270} ry={420} fill="#fffbe6" opacity={0.85} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <g transform={`translate(${lx} ${y + 2 * bob}) rotate(${-4 - 3 * s_(a * 7)}) scale(${ls})`}><Luz a={a} bracos={[[(jx + maoJ[0] * js - lx) / ls, (maoJ[1] * js) / ls], [(jx + 50 * js - lx) / ls, -232]]} /></g>
      <Ps id="p2j4" a={a} k={2} x={jx} y={y} s={js} {...JACO} rot={7 + 3 * s_(a * 7)} expr="firme" olho={[20, 0]} maoD={maoJ} maoE={[84, -150]} />
      <Ov id="p2c2o" a={a} k={1} x={260} y={1190} s={1.9} expr={a > M.sol ? "surpresa" : "medo"} vira={0.6} olho={[22, -10]} pulo={16 * abs(s_(a * 7))} maoE={[-20, -190 + 10 * s_(a * 9)]} maoD={[86, -180 - 10 * s_(a * 9)]} />
    </g>
    <Poeira a={(a % 0.7)} de={0} x={960} y={1110} s={2.4} />
  </V>;
};
const cenaC3 = (a: number) => {
  const q = suave(a, C.c3, M.abenc + 0.2), l = suave(a, M.abenc - 0.15, M.abenc + 0.3), js = 2.9, jx = 700, jy = 1390, lx = 1280, ls = 2.9;
  return <V>
    {alvorada(a, 360, "p2c3", 1660)}
    <ellipse cx={lx} cy={640} rx={280} ry={440} fill="#fffbe6" opacity={0.8} filter="url(#bri2)" />
    <ellipse cx={jx} cy={620} rx={360} ry={520} fill="#fffbe6" opacity={0.85 * l} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p2j5" a={a} k={2} x={jx} y={jy} s={js} {...JACO} expr={l > 0.7 ? "sorri" : "olhos-fechados"} incl={lerp(2, 9, q)} maoE={[-10, -168]} maoD={[10, -168]} />
      <g transform={`translate(${lx} ${jy}) scale(${ls})`}><Luz a={a} arco={-150} bracos={[[(jx + 40 - lx) / ls, lerp(-440, -372, q)]]} /></g>
      <Ov id="p2c3o" a={a} k={1} x={220} y={1230} s={2.0} expr={l > 0.5 ? "doce" : "surpresa"} vira={0.6} olho={[22, -14]} maoE={[-12, -126]} maoD={[14, -126]} />
    </g>
    {l > 0.2 && <Brilhos a={a} pts={[[480, 330, 36], [950, 300, 30], [500, 660, 26], [930, 620, 34], [720, 160, 24]]} />}
  </V>;
};
// ---------------------------------------------------------------- D1 — ele quer voltar pra casa feliz; a ovelha vira ele pro irmão
const cenaD1 = (a: number) => {
  const vira = suave(a, M.conversa - 0.2, M.conversa + 0.1), virou = a > M.conversa - 0.06, anda = !virou ? suave(a, C.d1, M.bencao) : 1, jx = lerp(1010, 900, anda);
  return <V>
    <Terra29 id="p2d1" a={a} estrada />
    <g filter="url(#t2)">
      <g transform="translate(330 790)"><Casinha s={1.25} /></g>
      <g transform="translate(1580 920)"><rect x={-14} y={-290} width={28} height={300} fill="#8a5631" {...J} /><path d="M-190 -420 L170 -420 L250 -350 L170 -280 L-190 -280 Z" fill="#f0dcae" {...J} strokeWidth={7} /><text x={6} y={-322} fontFamily={FONTE.titulo} fontSize={106} fill={L} textAnchor="middle">ESAÚ</text></g>
      <ellipse cx={jx} cy={560} rx={300} ry={450} fill="#fff1b8" opacity={0.6 * (1 - 0.5 * vira)} filter="url(#bri2)" />
      <Ps id="p2j6" a={a} k={2} x={jx} y={1110 - (virou ? 0 : 20 * abs(s_(a * 9)))} s={2.5} {...JACO} ss={[1 - 0.5 * s_(vira * Math.PI), 1]} esp={!virou} expr={virou ? "espanto" : "sorri"} olho={[10, 0]} maoE={virou ? [-70, -140] : [-94, -250]} maoD={virou ? [70, -140] : [90, -170]} />
      <Ov id="p2d1o" a={a} k={1} x={jx - 370} y={1180} s={2.2} expr={virou ? "firme" : "fala"} boca={boca(a, "I1d")} vira={0.7} olho={[18, -6]} incl={lerp(2, 9, vira)} maoE={[108, -150]} maoD={[130, -178]} />
    </g>
    {virou && <Impacto a={a} de={M.conversa - 0.06} x={jx} y={600} r={330} n={10} />}
  </V>;
};
// ---------------------------------------------------------------- D2 — anda mancando até o irmão
const manco = (a: number) => { const f = ((a - C.d2) * 1.55) % 1; return f < 0.6 ? { y: -26 * s_((f / 0.6) * Math.PI), r: 2 } : { y: 34 * s_(((f - 0.6) / 0.4) * Math.PI), r: 10 * s_(((f - 0.6) / 0.4) * Math.PI) }; };
const cenaD2 = (a: number) => {
  const u = k01(a, C.d2, C.e1), m = manco(a), m2 = manco(a - 0.18), jx = lerp(650, 920, u);
  return <V>
    <Terra29 id="p2d2" a={a} estrada />
    <g filter="url(#t2)">
      <Ps id="p2e3" a={a} k={4} x={1270} y={795} s={0.5 + 0.07 * u} {...ESAU} expr="firme" />
      <Ps id="p2j7" a={a} k={2} x={jx} y={1130 + m.y} s={2.55} {...JACO} rot={m.r} cajado expr={a > M.irmao - 0.3 ? "triste" : "firme"} olho={[20, -4]} maoE={[-60, -130]} maoD={[86, -150]} />
      <Ov id="p2d2o" a={a} k={1} x={jx - 390} y={1190 + m2.y} s={2.1} rot={m2.r * 0.7} expr={a > M.manc ? "triste" : "firme"} vira={0.7} olho={[20, -6]} maoE={[-70, -70]} maoD={[92, -140]} objD={<g transform="scale(0.5)"><Cajado /></g>} />
    </g>
    {a > M.manc - 0.1 && <path d={`M${jx - 110} 1150 q30 10 60 0 M${jx + 70} 1160 q24 8 48 0`} stroke={L} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />}
  </V>;
};
// ---------------------------------------------------------------- E1 — Esaú, que tinha prometido matar Jacó, vem chegando
const cenaE1 = (a: number) => {
  const u = k01(a, C.e1, GOLPE), tr = 3 * s_(a * 42) * k01(a, M.matar - 0.2, M.matar);
  return <V>
    <Terra29 id="p2e1c" a={a} estrada />
    <g filter="url(#t2)">
      <Ps id="p2e4" a={a} k={4} x={1360} y={lerp(830, 910, u) - 8 * abs(s_(a * 6))} s={lerp(0.85, 1.45, u)} {...ESAU} expr="firme" olho={[-20, 0]} maoE={[-84, -140]} maoD={[84, -140]} />
      <Ps id="p2j8" a={a} k={2} x={560 + tr} y={1260} s={2.8} {...JACO} expr={a > M.matar ? "chora" : "espanto"} olho={[22, -4]} incl={-5} maoE={[-20, -180]} maoD={[40, -186]} />
      <Ov id="p2e1o" a={a} k={1} x={170 - tr} y={1200} s={2.0} expr="medo" vira={0.6} olho={[22, -8]} incl={8} maoE={[-30, -180]} maoD={[60, -150]} />
    </g>
    <g fill="#bfdcea" {...J} strokeWidth={3}>{[0, 1].map((i) => { const t = (a * 1.6 + i * 0.5) % 1; return <path key={i} transform={`translate(${750 + i * 30} ${380 + 110 * t})`} opacity={1 - t} d="M0 -22 q18 30 0 42 q-18 -12 0 -42 Z" />; })}</g>
  </V>;
};
// ---------------------------------------------------------------- E2 — GOLPE: Esaú enorme correndo; Jacó fecha os olhos
const cenaE2 = (a: number) => {
  const u = k01(a, GOLPE, C.e3), ex = lerp(1720, 1150, u);
  return <V>
    <Terra29 id="p2e2c" a={a} estrada />
    <g filter="url(#t2)">
      <Ps id="p2e5" a={a} k={4} x={ex} y={1360 - 50 * abs(s_(a * 12))} s={lerp(2.6, 3.4, u)} {...ESAU} rot={-10} expr="firme" olho={[-20, 0]} maoE={[-130, -210 + 30 * s_(a * 14)]} maoD={[110, -250 - 30 * s_(a * 14)]} />
      <Ps id="p2j9" a={a} k={2} x={430} y={1310} s={2.75} {...JACO} rot={-7 * u} expr="olhos-fechados" incl={-9} maoE={[-20, -224]} maoD={[62, -222]} />
      <Ov id="p2e2o" a={a} k={1} x={160} y={1220} s={1.8} expr="medo" vira={0.6} olho={[20, 0]} maoE={[-20, -186]} maoD={[22, -186]} />
    </g>
    <Risco x={ex + 330} y={420} a={a} />
    <Poeira a={a} de={GOLPE} x={ex + 180} y={1000} s={3.4} /><Poeira a={a} de={GOLPE + 0.35} x={ex + 200} y={1010} s={3} />
    <Impacto a={a} de={GOLPE} x={ex} y={520} r={470} n={14} />
  </V>;
};
// ---------------------------------------------------------------- E3 — abraçou, beijou
const cenaE3 = (a: number) => {
  const q = suave(a, C.e3, M.abrac + 0.3), b = suave(a, M.beijou - 0.1, M.beijou + 0.15), aperta = pulso(a, [M.abrac + 0.3, M.beijou + 0.15], 6);
  return <V>
    {alvorada(a, 420, "p2e3c")}
    <g filter="url(#t2)">
      <Ps id="p2j10" a={a} k={2} x={lerp(600, 760, q)} y={1280} s={2.85} {...JACO} ss={[1 - 0.03 * aperta, 1]} expr={a > M.beijou + 0.5 ? "chora" : "espanto"} olho={[14, 0]} incl={lerp(0, 3, q)} maoE={[-62, -140]} maoD={[lerp(70, 140, q), lerp(-140, -196, q)]} lagrima={a > M.beijou + 0.5 ? (a * 1.4) % 1 : 0} />
      <Ps id="p2e6" a={a} k={4} x={lerp(1500, 1200, q)} y={1300} s={3.0} {...ESAU} rot={-2 * q - 1 * b} expr={b > 0.4 ? "olhos-fechados" : "chora"} olho={[-18, 0]} incl={-3 * q - 5 * b} maoE={[lerp(-90, -150, q), lerp(-200, -180, q)]} maoD={[lerp(90, -100, q), lerp(-200, -120, q)]} />
      <Ov id="p2e3o" a={a} k={1} x={270} y={1200} s={2.0} expr={a > M.beijou ? "ri" : "surpresa"} vira={0.6} olho={[22, -10]} pulo={a > M.beijou ? 26 * abs(s_(a * 8)) : 0} maoE={[-84, -190]} maoD={[86, -190]} />
    </g>
    {a > M.beijou && [0, 1, 2].map((i) => { const e = salta(a, M.beijou + i * 0.12, 0.3); return <path key={i} transform={`translate(${[920, 1060, 800][i]} ${[190, 270, 300][i] - 40 * k01(a, M.beijou, C.e4)}) scale(${e * [1.9, 1.3, 1.1][i]})`} d="M0 30 C-46 2 -42 -34 -20 -34 Q-6 -34 0 -18 Q6 -34 20 -34 C42 -34 46 2 0 30 Z" fill="#e2453a" {...J} />; })}
  </V>;
};
// ---------------------------------------------------------------- E4 — close: os dois choraram
const cenaE4 = (a: number) => <V>
  {alvorada(a, 400, "p2e4c")}
  <g filter="url(#t2)">
    <Ps id="p2j11" a={a} k={2} x={660} y={1800} s={4.2} {...JACO} expr="chora" incl={6 + s_(a * 6)} maoE={[-70, -160]} maoD={[118, -190]} lagrima={(a * 1.5) % 1 || 0.05} />
    <Ps id="p2e7" a={a} k={4} x={1270} y={1830} s={4.3} {...ESAU} expr="chora" incl={-6 - s_(a * 6 + 1)} maoE={[-118, -172]} maoD={[70, -160]} lagrima={(a * 1.5 + 0.5) % 1 || 0.05} />
    <Ov id="p2e4o" a={a} k={1} x={220} y={1230} s={2.4} expr="chora" vira={0.5} olho={[18, -8]} lagrima={(a * 1.2) % 1 || 0.05} maoE={[-66, -80]} maoD={[24, -168 + 8 * s_(a * 7)]} objD={<g transform="scale(1.5)"><Lencinho /></g>} />
  </g>
  <Ref26 x={1630} y={150} txt="GN 33:4" s={salta(a, M.chor - 0.1, 0.3)} />
</V>;
// ---------------------------------------------------------------- F — o altar (Jesus à direita)
const HOMEM: Pre = { tunica: "#c98a5a", faixa: "#775638", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "curta", pele: PELE.morena };
const patio = (a: number, id: string) => <>{ceuDia(id, a)}
  <Morro2 id={`${id}a`} longe d="M-200 640 Q400 480 960 620 Q1500 480 2120 600 L2120 1300 L-200 1300 Z" cor="#c9dcae" />
  <g filter="url(#t2)"><Arvore2 x={120} y={790} s={0.95} />{[1700, 1850].map((x) => <g key={x} transform={`translate(${x} 800)`}><rect x={-34} y={-430} width={68} height={430} fill="#f3e6c6" {...J} strokeWidth={6} /><path d="M-54 -430 L54 -430 L46 -470 L-46 -470 Z M-48 0 L48 0 L40 -36 L-40 -36 Z" fill="#e6c06a" {...J} strokeWidth={5} /></g>)}</g>
  <Morro2 id={`${id}b`} d="M-200 800 Q500 760 960 790 Q1500 760 2120 800 L2120 1300 L-200 1300 Z" cor="#ecd6a2" />
  <path d="M-200 930 Q300 860 900 900 L900 960 Q300 940 -200 1060 Z" fill="#fbeec6" {...J} />
  <Tufos pts={[[520, 850], [1340, 850], [1820, 1000]]} /></>;
const cenaF1 = (a: number) => {
  const q = suave(a, M.oferta - 0.2, M.altar + 0.15), ox = lerp(700, 1110, q), oy = lerp(800, 1000 - 236 * 1.3, q) - 70 * s_(q * Math.PI);
  return <V>
    {patio(a, "p2f1")}
    <g filter="url(#t2)">
      <g transform="translate(1110 1000) scale(1.3)"><Altar a={a} /></g>
      <Ps id="p2jes" a={a} k={5} x={1570} y={1150} s={2.55} {...JESUS2} expr="fala" boca={boca(a, "I1f")} vira={-0.6} olho={[-14, 0]} maoE={[-110, -186 + 8 * s_(a * 4)]} maoD={[62, -130]} />
      <Ps id="p2h1" a={a} k={2} x={570} y={1140} s={2.4} {...HOMEM} expr={a > M.deixa ? "calmo" : "sorri"} olho={[20, -4]} maoD={[(lerp(ox - 80, 700, k01(a, M.altar + 0.2, M.altar + 0.5)) - 570) / 2.4, (lerp(oy, 800, k01(a, M.altar + 0.2, M.altar + 0.5)) - 1140) / 2.4]} maoE={[-60, -130]} />
      <g transform={`translate(${ox} ${oy - 18}) scale(1.35)`}><Oferta /></g>
      <Ov id="p2f1o" a={a} k={1} x={210} y={1200} s={2.0} expr="doce" vira={0.6} olho={[22, -10]} maoE={[-70, -70]} maoD={[78, -130 + 8 * s_(a * 5)]} />
    </g>
  </V>;
};
const cenaF2 = (a: number) => {
  const q = k01(a, C.f2 + 0.25, C.g1), sai = a > C.f2 + 0.25;
  return <V>
    {patio(a, "p2f2")}
    <g filter="url(#t2)">
      <g transform="translate(1110 1000) scale(1.3)"><Altar a={a} /></g><g transform={`translate(1110 ${1000 - 236 * 1.3 - 18}) scale(1.35)`}><Oferta /></g>
      <Ps id="p2jes2" a={a} k={5} x={1570} y={1150} s={2.55} {...JESUS2} expr="sorri" vira={-0.6} olho={[-14, 0]} maoE={[-132, -200 + 4 * s_(a * 3)]} maoD={[62, -130]} />
      <Ps id="p2h2" a={a} k={2} x={lerp(640, 170, q)} y={1140 - (sai ? 18 * abs(s_(a * 9)) : 0)} s={lerp(2.4, 1.9, q)} {...HOMEM} expr="firme" olho={[-22, 0]} rot={sai ? -4 : 0} maoE={[-84, -150 + 20 * s_(a * 9)]} maoD={[60, -140 - 20 * s_(a * 9)]} />
      <Ov id="p2f2o" a={a} k={1} x={800} y={1200} s={1.9} expr={a > M.pazes ? "ri" : "feliz"} vira={-0.6} olho={[-20, -10]} maoE={[-66, -190 + 14 * s_(a * 10)]} maoD={[68, -76]} />
    </g>
    <Ref26 x={1300} y={150} txt="MT 5:24" s={salta(a, M.prim - 0.1, 0.3) * 1.15} />
  </V>;
};
// ---------------------------------------------------------------- G1 — Deus perdoa você
const cenaG1 = (a: number) => {
  const l = suave(a, C.g1, M.perdoa + 0.35);
  return <V>
    <Sala7 a={a} />
    <path d="M820 -200 L1100 -200 L1520 1200 L400 1200 Z" fill="#fff6c8" opacity={0.8 * l} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Bia id="p2g1" a={a} k={3} x={960} y={1410} s={3.1} expr={a > M.perdoa + 0.2 ? "sorri" : "olhos-fechados"} incl={-5 + 2 * s_(a * 3)} maoE={[-6, -166]} maoD={[14, -180]} />
      <Ov id="p2g1o" a={a} k={1} x={430} y={1240} s={2.4} expr="doce" vira={0.6} olho={[20, -8]} incl={8} maoE={[-60, -96]} maoD={[118, -150]} />
    </g>
    <Brilhos a={a} pts={[[640, 320, 34], [1300, 260, 40], [1420, 560, 28], [560, 560, 22]]} />
  </V>;
};
// ---------------------------------------------------------------- G2 — a mensagem (digitando)
const cenaG2 = (a: number) => {
  const k = k01(a, M.msg, M.pessoa + 0.35), e = salta(a, C.g2, 0.3, 1.2);
  return <V>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      <g transform={`translate(1180 ${lerp(1300, 560, e)})`}><Celular29 estado="digitando" k={k} s={1.45} rot={3} a={a} /></g>
      <Bia id="p2g2" a={a} k={3} x={540} y={1400} s={2.9} expr={k > 0.9 ? "triste" : "firme"} olho={[22, 2]} incl={3} maoD={[152, -212 + 3 * s_(a * 16) * (k < 1 ? 1 : 0)]} maoE={[-56, -130]} />
      <Ov id="p2g2o" a={a} k={1} x={1680} y={1230} s={2.15} expr={k > 0.9 ? "surpresa" : "doce"} vira={-0.6} olho={[-22, -10]} maoE={[-84, -150]} maoD={[68, -80]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- G3 — quem manda é você: ela aperta enviar
const cenaG3 = (a: number) => {
  const toca = M.voce, ap = suave(a, M.manda - 0.1, toca), volta = suave(a, toca + 0.12, toca + 0.4), foi = a >= toca, p = pulso(a, [toca], 6);
  const bx = 1180 + 98 * 1.55, by = 520 + 218 * 1.55, fx = lerp(bx + 300, bx, ap) + 620 * volta, fy = lerp(by + 240, by, ap) + 420 * volta;
  return <V>
    <Sala7 a={a} />
    <ellipse cx={1180} cy={520} rx={480} ry={520} fill="#fff6c8" opacity={0.75} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Bia id="p2g3" a={a} k={3} x={500} y={1420} s={3.0} expr={foi ? "sorri" : "firme"} olho={[22, 4]} incl={foi ? -4 : 4} maoE={[-30, -180]} maoD={[30, -180]} />
      <g transform={`translate(1180 520) scale(${1 + 0.05 * p})`}><Celular29 estado={foi ? "enviado" : "digitando"} k={1} s={1.55} a={a} /></g>
      <g transform={`translate(${fx} ${fy}) rotate(-52)`}><path d="M40 -46 L420 -70 L420 90 L60 50 Z" fill="#6fab8a" {...J} strokeWidth={7} /><path d="M0 -20 Q-22 0 0 20 L70 26 Q84 62 130 46 L130 -44 Q96 -60 70 -26 Z" fill={PELE.media} {...J} strokeWidth={7} /></g>
      <Ov id="p2g3o" a={a} k={1} x={1720} y={1230} s={2.1} expr={foi ? "ri" : "surpresa"} vira={-0.6} olho={[-22, -8]} pulo={foi ? 40 * abs(s_((a - toca) * 8)) : 0} maoE={[-86, foi ? -200 : -110]} maoD={[76, foi ? -200 : -80]} />
    </g>
    {foi && <><Impacto a={a} de={toca} x={1180} y={480} r={420} n={14} /><Brilhos a={a} pts={[[880, 230, 34], [1500, 300, 40], [1520, 640, 26]]} /></>}
  </V>;
};
// ---------------------------------------------------------------- H1 — do outro lado, o Tio lê e não responde
const Relogio: React.FC<{ a: number }> = ({ a }) => <g><circle r={96} fill="#fffaf0" {...J} strokeWidth={12} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -74 L0 -62" stroke={L} strokeWidth={5} />)}<path transform={`rotate(${a * 40})`} d="M0 0 L0 -44" stroke={L} strokeWidth={11} strokeLinecap="round" /><path transform={`rotate(${a * 480})`} d="M0 0 L0 -68" stroke="#c8392b" strokeWidth={7} strokeLinecap="round" /><circle r={9} fill={L} /></g>;
const cenaH1 = (a: number) => <V>
  <rect x={-300} y={-300} width={2520} height={1600} fill="#d7e6d0" />{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${-200 + i * 140} -300 L${-200 + i * 140} 900`} stroke="#c8dbc2" strokeWidth={40} />)}
  <rect x={-300} y={890} width={2520} height={500} fill="#c98f5a" /><path d="M-300 890 L2220 890" stroke={L} strokeWidth={6} />
  <g filter="url(#t2)">
    <g transform="translate(1520 330)"><Relogio a={a} /></g>
    <g transform="translate(330 330)"><rect x={-170} y={-60} width={340} height={300} rx={14} fill="#a9d6ea" {...J} strokeWidth={14} /><path d="M0 -60 L0 240 M-170 90 L170 90" stroke={L} strokeWidth={9} /></g>
    <g transform="translate(900 1150) scale(2.15)"><Sofa29 parte="tras" cor="#c9785a" cor2="#a85f45" />
      <Tio id="p2t" a={a} k={4} x={0} y={-6} s={1.3} expr="firme" olho={[a > M.resp ? 18 : 0, a > M.resp ? -6 : 10]} incl={a > M.resp ? 8 : 3} maoE={[-66, -170]} maoD={[44, -150]} />
      <Sofa29 parte="frente" cor="#c9785a" cor2="#a85f45" pernas="#5b5a70" />
      <g transform="translate(92 -205)"><Celular29 estado="enviado" s={0.32} rot={8} /></g>
    </g>
    <Ov id="p2h1o" a={a} k={1} x={1710} y={1200} s={2.1} expr={a > M.resp ? "triste" : "surpresa"} vira={-0.6} olho={[-22, -6]} incl={-6} maoE={[-96, -140]} maoD={[68, -80]} />
  </g>
  {[0, 1, 2].map((i) => <circle key={i} cx={1170 + i * 70} cy={340 - 12 * abs(s_(a * 6 - i * 0.8))} r={22} fill="#fffaf0" {...J} />)}
</V>;
// ---------------------------------------------------------------- H2 — você fez a sua parte: respira e guarda o celular
const cenaH2 = (a: number) => {
  const r = suave(a, C.h2, C.h2 + 0.7), solta = suave(a, C.h2 + 0.7, C.h2 + 1.15), g = suave(a, M.parte - 0.15, M.parte + 0.4);
  return <V>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      <Bia id="p2h2" a={a} k={3} x={960} y={1420} s={3.0} ss={[1 + 0.02 * r - 0.02 * solta, 1 + 0.035 * r - 0.035 * solta]} expr={a > C.h2 + 1.1 ? "sorri" : "olhos-fechados"} incl={-3} maoE={[-60, -128]} maoD={[lerp(70, 34, g), lerp(-200, -88, g)]} />
      <g transform={`translate(${960 + lerp(70, 34, g) * 3 + 20} ${1420 + lerp(-200, -88, g) * 3 - 30})`}>{g < 0.95 && <Celular29 estado="enviado" s={lerp(0.62, 0.3, g)} rot={lerp(8, 30, g)} />}</g>
      <Ov id="p2h2o" a={a} k={1} x={470} y={1260} s={2.3} expr="doce" vira={0.6} olho={[20, -8]} incl={7 + 3 * s_(a * 4)} maoE={[-60, -96]} maoD={[118 + 6 * s_(a * 6), -176 + 10 * s_(a * 6)]} />
    </g>
    {a > C.h2 + 0.75 && <g fill="#fffaf0" {...J} strokeWidth={4}>{[0, 1, 2].map((i) => { const t = k01(a, C.h2 + 0.75 + i * 0.1, C.h2 + 1.5 + i * 0.1); return t > 0 && t < 1 ? <circle key={i} cx={1150 + 150 * t + i * 26} cy={640 - 60 * t + i * 8} r={14 + 16 * t} opacity={1 - t} /> : null; })}</g>}
  </V>;
};
// ---------------------------------------------------------------- H3 — tenha paz (RM 12:18)
const cenaH3 = (a: number) => <V>
  <Campo27 id="p2h3" />
  <ellipse cx={960} cy={560} rx={560} ry={520} fill="#fff6c8" opacity={0.6 + 0.3 * suave(a, M.paz - 0.3, M.paz + 0.3)} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Bia id="p2h3b" a={a} k={3} x={1030} y={1310} s={2.9} expr={a > M.paz ? "olhos-fechados" : "sorri"} incl={-6 + 3 * s_(a * 2)} maoE={[-20, -170]} maoD={[22, -160]} />
    <Ov id="p2h3o" a={a} k={1} x={590} y={1230} s={2.35} expr={a > M.paz ? "ri" : "doce"} vira={0.5} olho={[18, -10]} incl={12 + 3 * s_(a * 2)} maoE={[-60, -96]} maoD={[122, -150 + 8 * s_(a * 5)]} />
    {[0, 1, 2].map((i) => { const x = 260 + ((a * 110 + i * 560) % 1500), y = 340 + i * 60 + 30 * s_(a * 3 + i), f = s_(a * 18 + i); return <g key={i} transform={`translate(${x} ${y}) scale(1.3)`}><ellipse rx={20} ry={13} fill="#fffaf0" {...J} strokeWidth={3} /><path d={`M-4 -6 q-10 ${-22 * f} 14 ${-16 * f} Z`} fill="#a9d6ea" {...J} strokeWidth={3} /><path d="M20 -2 l12 3 l-12 4" fill="#f6c945" {...J} strokeWidth={2.4} /></g>; })}
  </g>
  <Ref26 x={1520} y={160} txt="RM 12:18" s={salta(a, M.rom - 0.05, 0.3) * 1.1} />
</V>;

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.05, 960, 540, 1020, 580), cena: cenaA },
  { de: C.b1, cam: push(1.0, 1.04), cena: cenaB1 },
  { de: C.b2, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: cenaB2 },
  { de: C.c1, cam: push(1.0, 1.06, 960, 540, 960, 580), cena: cenaC1 },
  { de: C.c2, cam: push(1.0, 1.07, 960, 540, 960, 540), cena: cenaC2 },
  { de: C.c3, cam: push(1.0, 1.06, 960, 540, 840, 520), cena: cenaC3 },
  { de: C.d1, cam: push(1.0, 1.04, 960, 540, 960, 560), cena: cenaD1 },
  { de: C.d2, cam: push(1.0, 1.08, 960, 540, 1100, 620), cena: cenaD2 },
  { de: C.e1, cam: push(1.0, 1.06, 960, 540, 960, 600), cena: cenaE1 },
  { de: GOLPE, tremor: (a) => tremor(a, [GOLPE + 0.03], 14, 0.4), cam: push(1.0, 1.05), cena: cenaE2 },
  { de: C.e3, cam: push(1.0, 1.07, 960, 540, 980, 500), cena: cenaE3 },
  { de: C.e4, cam: push(1.0, 1.05, 960, 540, 940, 520), cena: cenaE4 },
  { de: C.f1, cam: push(1.0, 1.05, 960, 540, 1060, 580), cena: cenaF1 },
  { de: C.f2, cam: push(1.0, 1.035), cena: cenaF2 },
  { de: C.g1, cam: push(1.0, 1.06, 960, 540, 960, 520), cena: cenaG1 },
  { de: C.g2, cam: push(1.0, 1.04, 960, 540, 1080, 540), cena: cenaG2 },
  { de: C.g3, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: cenaG3 },
  { de: C.h1, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: cenaH1 },
  { de: C.h2, cam: push(1.0, 1.06, 960, 540, 960, 560), cena: cenaH2 },
  { de: C.h3, cam: push(1.0, 1.06, 960, 540, 940, 560), cena: cenaH3 },
];
export const APOIO_2: Ap[] = [
  { t: w("I1", "Um") - 0.05, txt: "DEUS NÃO PEDE *DESCULPA* POR VOCÊ", ate: M.eng - 0.15 },
  { t: M.eng - 0.05, txt: "ENGANOU O PRÓPRIO *IRMÃO*", ate: M.foram - 0.15 },
  { t: M.sem - 0.05, txt: "SEM SE *FALAR*", ate: C.c1 - 0.05 },
  { t: M.mandou - 0.05, txt: "DEUS MANDOU *VOLTAR*", ate: M.lutou - 0.15 },
  { t: M.lutou - 0.05, txt: "LUTOU ATÉ O SOL *NASCER*", ate: M.abenc - 0.15 },
  { t: M.abenc - 0.05, txt: "E FOI *ABENÇOADO*", ate: C.d1 - 0.05 },
  { t: M.bencao - 0.05, txt: "A BÊNÇÃO NÃO CANCELOU A *CONVERSA*", ate: M.jaco - 0.15 },
  { t: M.manc - 0.05, txt: "*MANCANDO* ATÉ O IRMÃO", ate: C.e1 - 0.05 },
  { t: M.matar - 0.3, txt: "ELE PROMETEU *MATAR* JACÓ", ate: GOLPE - 0.05 },
  { t: GOLPE + 0.02, txt: "ESAÚ *CORREU*", ate: M.abrac - 0.1 },
  { t: M.abrac - 0.05, txt: "*ABRAÇOU.* BEIJOU.", ate: M.eos - 0.1 },
  { t: M.chor - 0.3, txt: "E OS DOIS *CHORARAM*", ate: C.f1 - 0.05 },
  { t: M.oferta - 0.3, txt: "DEIXA A OFERTA NO *ALTAR*", ate: M.prim - 0.15 },
  { t: M.prim - 0.05, txt: "PRIMEIRO FAÇA AS *PAZES*", ate: C.g1 - 0.05 },
  { t: M.perdoa - 0.05, txt: "DEUS *PERDOA* VOCÊ", ate: M.mas - 0.1 },
  { t: M.quem - 0.05, txt: "QUEM MANDA É *VOCÊ*", ate: C.h1 - 0.05 },
  { t: M.resp - 0.3, txt: "E SE NÃO *RESPONDER?*", ate: M.vfez - 0.1 },
  { t: M.vfez - 0.05, txt: "VOCÊ FEZ A *SUA PARTE*", ate: M.rom - 0.1 },
  { t: M.depender - 0.05, txt: "NO QUE DEPENDER DE *VOCÊ*", ate: M.paz - 0.3 },
  { t: M.paz - 0.25, txt: "TENHA *PAZ* COM TODOS", ate: INI.cta - 0.05 },
];
export const SFX_2: Sfx[] = [
  { t: M.pedir - 0.05, sfx: "whoosh", forca: 0.35 }, { t: M.pedir + 0.45, sfx: "cadeado", forca: 0.5 },
  { t: M.esau - 0.05, sfx: "baque", forca: 0.35 }, { t: M.fugiu, sfx: "whoosh", forca: 0.45 }, { t: C.b2 + 0.2, sfx: "pagina", forca: 0.35 }, { t: M.vinte, sfx: "pagina", forca: 0.35 }, { t: M.sem, sfx: "vento_seco", forca: 0.3 },
  { t: M.mandou - 0.2, sfx: "luz", forca: 0.4 }, { t: M.voltar, sfx: "poeira", forca: 0.35 }, { t: M.lutou, sfx: "vento_seco", forca: 0.3 }, { t: M.sol, sfx: "coral_brilho", forca: 0.5 }, { t: M.abenc, sfx: "luz", forca: 0.45 },
  { t: M.conversa - 0.1, sfx: "boing", forca: 0.3 }, { t: M.manc, sfx: "poeira", forca: 0.3 }, { t: M.matar, sfx: "tum", forca: 0.35 },
  { t: GOLPE, sfx: "impacto_luz", forca: 0.6 }, { t: GOLPE + 0.05, sfx: "poeira", forca: 0.5 }, { t: M.abrac, sfx: "abraco", forca: 0.55 }, { t: M.beijou, sfx: "coracao", forca: 0.4 }, { t: M.chor, sfx: "gota", forca: 0.35 },
  { t: M.altar + 0.15, sfx: "tum", forca: 0.3 }, { t: C.f2 + 0.3, sfx: "whoosh", forca: 0.3 }, { t: M.prim, sfx: "pop", forca: 0.35 },
  { t: M.perdoa, sfx: "coral_brilho", forca: 0.4 }, { t: C.g2, sfx: "whoosh", forca: 0.3 }, { t: M.msg, sfx: "caneta", forca: 0.3 }, { t: M.voce, sfx: "ding", forca: 0.55 },
  { t: M.resp, sfx: "pop", forca: 0.3 }, { t: M.parte, sfx: "pano", forca: 0.35 }, { t: M.rom, sfx: "pagina", forca: 0.35 }, { t: M.paz, sfx: "passaros", forca: 0.35 },
];
