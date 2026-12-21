// Ep. 22 — CTA v2 (pedido do dono): SÓ TELAS REAIS do app, sem personagens, sem zoom (câmera parada).
// 3 celulares: o do centro mostra o que a fala diz; os dos lados mostram OUTRAS seções (valor), cada troca com etiqueta.
//   "comenta eu quero"            → o celular do centro sobe com a tela inicial; COMENTA / EU QUERO em letreiro
//   "te mando a Bíblia inteira"   → entram os laterais: BIBLIOTECA (66 livros) · LIVRO EM PARTES
//   "contada"                     → centro: a história contada (diálogo) · lados: PERSONAGENS · ÁRVORE DA FAMÍLIA
//   "de um jeito fácil"           → centro: QUIZ, o dedo toca e a resposta fica verde · lados: COMO ESTOU · TEXTO BÍBLICO
//   "com mapas"                   → centro: MAPA de Gênesis · lados: CRIAÇÃO · CONVERSA DE JOSÉ
//   "e linha do tempo"            → centro: LINHA DO TEMPO, círculo vermelho em "Caim e Abel" (a ponte pro item 2)
//   I2a "Agora volta"             → os laterais saem, ⏸ vira ▶, AGORA VOLTA; o "Caim e Abel" acende e o amanhecer abre dali (sem zoom)
import React from "react";
import { Easing } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { amassa, QuadroImpacto } from "../../estilo/dinamica";
import { Brilhos, CarimboGrande, Impacto, ir, mola } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { k01 } from "../07-juizo-final/fx";
import { Pausa } from "../08-o-que-deus-nao-pode/elenco";
import { CelularGrande, SH, SW } from "../17-como-vencer-a-tentacao/extra2";
import { IgrejaFundo18 } from "../18-nunca-te-conheci/elenco2";
import { H, T, T_VOLTA, w, wf } from "./comum";
import { Amanhecer, PRINTS, ptPrint, TelaPrint22 } from "./elenco2";

type Pt = [number, number];
const sai = Easing.out(Easing.cubic);

// ------------------------------------------------------------------------------------------------ âncoras
export const C = {
  rapidinho: T.Q1, comenta: w("Q1", "comenta"), eu: w("Q1", "eu"), fimQuero: wf("Q1", "quero,"), mando: w("Q1", "mando"),
  biblia: w("Q1", "Bíblia"), inteira: w("Q1", "inteira"), contada: w("Q1", "contada"), jeito: w("Q1", "jeito"), facil: w("Q1", "fácil,"),
  mapas: w("Q1", "mapas"), linha: w("Q1", "linha"), tempo: w("Q1", "tempo."),
  agora: T.I2a, volta: w("I2a", "volta,"), porque: w("I2a", "porque"),
};
const T_ENTRA = C.comenta - 0.08; // o celular do centro sobe
const T_LADOS = C.mando - 0.12; // os laterais entram
const T_TOQUE = C.facil + 0.12; // o dedo toca a resposta do quiz
const T_SAI = C.agora - 0.05; // os laterais saem

// ------------------------------------------------------------------------------------------------ geometria (câmera parada)
const PC: Pt = [960, 500], SC = 1.0; // centro
const PE: Pt = [408, 470], PD: Pt = [1512, 470], SL = 0.8; // laterais
const RE = -7, RD = 7;

/** sequência de telas de um celular: [instante, print, etiqueta] */
type Passo = { t: number; n: string; rot?: string };
const CENTRO: Passo[] = [
  { t: -1, n: "home", rot: "O APP" },
  { t: C.contada - 0.08, n: "queda2", rot: "A HISTÓRIA *CONTADA*" },
  { t: C.jeito - 0.06, n: "quiz", rot: "*QUIZ* DE CADA LIVRO" },
  { t: T_TOQUE, n: "quiz_ok" },
  { t: C.mapas - 0.1, n: "mapa_gn", rot: "*MAPAS*" },
  { t: C.linha - 0.1, n: "origens_caim", rot: "*LINHA* DO TEMPO" },
];
const ESQ: Passo[] = [
  { t: -1, n: "biblioteca", rot: "*66* LIVROS" },
  { t: C.contada + 0.1, n: "personagens_gn", rot: "*PERSONAGENS*" },
  { t: C.jeito + 0.12, n: "sentimentos", rot: "*COMO ESTOU*" },
  { t: C.mapas + 0.08, n: "criacao", rot: "A *CRIAÇÃO*" },
];
const DIR: Passo[] = [
  { t: -1, n: "livro_gn2", rot: "CADA LIVRO EM *PARTES*" },
  { t: C.contada + 0.22, n: "familia", rot: "ÁRVORE DA *FAMÍLIA*" },
  { t: C.jeito + 0.24, n: "biblia_gn4", rot: "TEXTO *BÍBLICO*" },
  { t: C.mapas + 0.2, n: "conversa_jose", rot: "*CONVERSAS*" },
];
const idx = (seq: Passo[], a: number) => { let i = 0; seq.forEach((p, j) => { if (a >= p.t) i = j; }); return i; };

/** o "Caim e Abel" na cena (celular do centro, sem giro) */
const provaCena = (n: string): Pt => {
  const c = PRINTS[n].c!;
  const [sx, sy] = ptPrint(n, c[0], c[1]);
  return [PC[0] + SC * (-200 + 16 + sx), PC[1] + SC * (-410 + 16 + sy)];
};
export const PROVA_CAIM2 = provaCena("origens_caim");
/** a resposta certa do quiz (fração da imagem) */
const QUIZ_OK: Pt = [0.5, 0.705];

/** tela que troca deslizando (como passar o dedo); quiz → quiz_ok troca no toque, sem deslizar */
const TelaSeq: React.FC<{ a: number; seq: Passo[]; circCaim?: number }> = ({ a, seq, circCaim = 0 }) => {
  const i = idx(seq, a);
  const el = (j: number) => <TelaPrint22 n={seq[j].n} circ={seq[j].n === "origens_caim" ? circCaim : 0} />;
  const p = ir(a, seq[i].t, seq[i].t + 0.24, 0, 1, sai);
  const toque = seq[i].n === "quiz_ok";
  if (i === 0 || p >= 1 || toque) {
    if (!toque) return el(i);
    const [tx, ty] = ptPrint("quiz_ok", QUIZ_OK[0], QUIZ_OK[1]);
    const r = ir(a, seq[i].t, seq[i].t + 0.45, 10, 150, sai);
    return (
      <g>
        {el(i)}
        <circle cx={tx} cy={ty} r={r} fill="#2e9b57" opacity={0.28 * (1 - k01(a, seq[i].t + 0.1, seq[i].t + 0.5))} />
      </g>
    );
  }
  return (
    <g>
      <g transform={`translate(${-SW * p} 0)`}>{el(i - 1)}</g>
      <g transform={`translate(${SW * (1 - p)} 0)`}>{el(i)}</g>
    </g>
  );
};

/** dedo que toca a tela (desenhado à mão), coordenadas da tela do celular */
const Dedo: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  const k = ir(a, t - 0.35, t - 0.02, 0, 1, sai);
  const fora = 1 - ir(a, t + 0.35, t + 0.6, 0, 1);
  if (k <= 0.01 || fora <= 0.01) return null;
  const aperta = a > t - 0.02 && a < t + 0.12 ? 0.9 : 1;
  return (
    <g transform={`translate(${x + (1 - k) * 160} ${y + 40 + (1 - k) * 260}) rotate(-18) scale(${aperta})`} opacity={fora}>
      <path d="M-22 0 C-24 -30 22 -30 20 0 L26 120 C28 150 -30 150 -28 120 Z" fill="#f2c9a0" stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-12 -2 C-10 -16 10 -16 10 -2" fill="#fbe3cc" stroke={COR.tinta} strokeWidth={3} />
    </g>
  );
};

/** etiqueta que pula quando a tela troca (tinta + papel, igual às do canal) */
const Rotulo: React.FC<{ a: number; seq: Passo[]; x: number; y: number; tam?: number; ate: number }> = ({ a, seq, x, y, tam = 40, ate }) => {
  const i = idx(seq, a);
  let j = i;
  while (j > 0 && !seq[j].rot) j--;
  const p = seq[j];
  if (!p.rot) return null;
  const t0 = Math.max(p.t, T_LADOS);
  const k = mola(a, t0, { damping: 11, stiffness: 260 });
  const fora = 1 - ir(a, ate - 0.12, ate + 0.08, 0, 1);
  if (k <= 0.01 || fora <= 0.01) return null;
  const partes = p.rot.split("*").map((s, n) => ({ s, d: n % 2 === 1 })).filter((q) => q.s);
  const n = p.rot.replace(/\*/g, "").length;
  const wd = n * tam * 0.52 + tam * 1.1, h = tam * 1.4;
  const rot = j % 2 ? 2 : -2;
  return (
    <g filter="url(#tinta)" transform={`translate(${x} ${y}) rotate(${rot}) scale(${(0.6 + 0.4 * k) * fora})`}>
      <path d={`M${-wd / 2 - 4} ${-h / 2 + 3} L${wd / 2 + 2} ${-h / 2 - 2} L${wd / 2 + 5} ${h / 2 + 1} L${-wd / 2 - 2} ${h / 2 + 4} Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
      <text x={0} y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} textAnchor="middle" letterSpacing={1}>
        {partes.map((q, m) => <tspan key={m} fill={q.d ? COR.verm : COR.tinta}>{q.s}</tspan>)}
      </text>
    </g>
  );
};

/** fundo: a igreja, desfocada e quente, com raios lentos atrás dos celulares */
const Fundo: React.FC<{ a: number }> = ({ a }) => (
  <>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, filter: "blur(7px)" }}>
      <g transform="translate(960 560) scale(1.2) translate(-960 -560)"><g filter="url(#t2)"><IgrejaFundo18 a={a} luz={0.9} /></g></g>
      <rect x={-100} y={-100} width={2120} height={1300} fill="#f6ead0" opacity={0.55} />
    </svg>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <g transform={`translate(960 492) rotate(${a * 9})`} opacity={0.22}>
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d="M0 0 L-70 -1200 L70 -1200 Z" fill="#fff3c8" transform={`rotate(${(i * 360) / 14})`} />
        ))}
      </g>
    </svg>
  </>
);

/** um celular com sua sequência; `ent` 0..1 entrada, `fora` 0..1 saída para o lado */
const Cel: React.FC<{ a: number; id: string; p: Pt; s: number; rot: number; seq: Passo[]; ent: number; de: Pt; fora?: number; para?: Pt; circ?: number; extra?: React.ReactNode }> = ({
  a, id, p, s, rot, seq, ent, de, fora = 0, para = [0, 0], circ, extra,
}) => {
  if (ent <= 0.001 || fora >= 0.999) return null;
  const flutua = Math.sin(a * 1.6 + p[0] * 0.01) * 7;
  const x = de[0] + (p[0] - de[0]) * ent + para[0] * fora;
  const y = de[1] + (p[1] - de[1]) * ent + para[1] * fora + flutua;
  const r = rot * Math.min(1, ent) + (1 - Math.min(1, ent)) * rot * 3 + fora * rot * 3;
  const tr = seq.map((q) => q.t).filter((t) => t > 0);
  const [sx, sy] = amassa(a, tr, 0.035, 0.25);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s * sy})`}>
      <CelularGrande id={id} luz={1}><TelaSeq a={a} seq={seq} circCaim={circ} />{extra}</CelularGrande>
    </g>
  );
};

/** ⏸ pequenino no canto (lembra que o vídeo tá pausado) */
const PausaCanto: React.FC<{ a: number }> = ({ a }) => {
  const k = mola(a, C.comenta - 0.3, { damping: 12, stiffness: 200 });
  if (k <= 0.01 || a >= C.agora) return null;
  return <g transform={`translate(110 110) scale(${0.26 * k * (1 + 0.04 * Math.sin(a * 5))})`}><Pausa /></g>;
};

/** letreiro grande COMENTA / EU QUERO (só no "comenta eu quero"), sai quando os laterais entram */
const Comenta: React.FC<{ a: number }> = ({ a }) => {
  const sai2 = ir(a, T_LADOS - 0.05, T_LADOS + 0.2, 0, 1, Easing.in(Easing.cubic));
  if (sai2 >= 1) return null;
  const k1 = mola(a, C.comenta - 0.04, { damping: 10, stiffness: 260 });
  const k2 = mola(a, C.eu - 0.04, { damping: 10, stiffness: 260 });
  const txt = (t: string, x: number, y: number, k: number, rot: number, cor: string, tam: number) => k > 0.01 && (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} filter="url(#tinta)">
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke={COR.tinta} strokeWidth={4} paintOrder="stroke" letterSpacing={2}>{t}</text>
    </g>
  );
  return (
    <g transform={`translate(0 ${-sai2 * 500})`} opacity={1 - sai2}>
      {txt("COMENTA", 400, 500, k1, -6, COR.tinta, 120)}
      {txt("EU QUERO", 1520, 500, k2, 5, COR.verm, 130)}
      <Impacto a={a} de={C.eu} x={1520} y={460} r={190} n={12} />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------ cena do CTA
export const cenaCta2 = (a: number) => {
  const entC = mola(a, T_ENTRA, { damping: 13, stiffness: 150 });
  const entE = mola(a, T_LADOS, { damping: 13, stiffness: 170 });
  const entD = mola(a, T_LADOS + 0.08, { damping: 13, stiffness: 170 });
  const foraL = ir(a, T_SAI, T_SAI + 0.4, 0, 1, Easing.in(Easing.cubic));
  const circ = k01(a, C.tempo - 0.05, C.tempo + 0.35);
  const [qx, qy] = ptPrint("quiz_ok", QUIZ_OK[0], QUIZ_OK[1]);
  const trocas = [T_LADOS, ...CENTRO.slice(1).map((p) => p.t)];
  return (
    <>
      <Fundo a={a} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <Brilho cx={PC[0]} cy={PC[1]} rx={500} ry={600} cor="#fff1c4" op={0.6} />
        <Cel a={a} id="ce22" p={PE} s={SL} rot={RE} seq={ESQ} ent={entE} de={[-500, 560]} fora={foraL} para={[-1100, 0]} />
        <Cel a={a} id="cd22" p={PD} s={SL} rot={RD} seq={DIR} ent={entD} de={[2420, 560]} fora={foraL} para={[1100, 0]} />
        <Cel a={a} id="cc22" p={PC} s={SC} rot={0} seq={CENTRO} ent={entC} de={[960, 1600]} circ={circ}
          extra={<Dedo a={a} t={T_TOQUE} x={qx} y={qy} />} />
        <Brilhos a={a} pts={a > T_LADOS ? [[PC[0] - 230, PC[1] - 330, 18], [PC[0] + 236, PC[1] - 210, 14], [PC[0] + 224, PC[1] + 300, 12]] : []} />
        {trocas.map((t, i) => <Impacto key={i} a={a} de={t} x={PC[0] + 180} y={PC[1] - 340} r={70} n={7} />)}
        <Comenta a={a} />
      </svg>
    </>
  );
};
/** HUD do CTA: ⏸ do canto e as etiquetas das seções */
export const hudCta2 = (a: number) => (
  <H>
    <PausaCanto a={a} />
    <Rotulo a={a} seq={CENTRO} x={PC[0]} y={70} tam={44} ate={C.agora - 0.1} />
    {a >= T_LADOS && <Rotulo a={a} seq={ESQ} x={PE[0]} y={858} tam={38} ate={T_SAI} />}
    {a >= T_LADOS + 0.08 && <Rotulo a={a} seq={DIR} x={PD[0]} y={858} tam={38} ate={T_SAI} />}
  </H>
);

// ------------------------------------------------------------------------------------------------ I2a "Agora volta"
const PZ: Pt = [430, 470];
export const cenaVolta2 = (a: number) => {
  const hit = C.volta;
  const flip = k01(a, hit, hit + 0.2);
  const [sx, sy] = amassa(a, [hit], 0.25, 0.35);
  const chega = ir(a, C.agora - 0.05, C.agora + 0.25, 0, 1, sai);
  const pz: Pt = [110 + (PZ[0] - 110) * chega, 110 + (PZ[1] - 110) * chega];
  const sP = 0.26 + (0.55 - 0.26) * chega;
  const acende = k01(a, C.porque, C.porque + 0.4);
  return (
    <>
      {cenaCta2(a)}
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <g filter="url(#tinta)">
          {flip > 0.5 && <Brilho cx={pz[0]} cy={pz[1]} rx={240} ry={240} cor="#fff1c4" op={0.7} />}
          <g transform={`translate(${pz[0]} ${pz[1]}) rotate(${(1 - chega) * -200}) scale(${Math.max(0.05, Math.abs(Math.cos(Math.PI * flip))) * sx * sP} ${sy * sP})`}><Pausa play={flip > 0.5} /></g>
          <Impacto a={a} de={hit} x={pz[0]} y={pz[1]} r={150} n={12} />
        </g>
        <QuadroImpacto a={a} t={hit} x={pz[0]} y={pz[1]} r={170} />
        <CarimboGrande texto="AGORA VOLTA" a={a} de={hit + 0.14} x={1480} y={560} s={0.5} rot={-6} />
        <g opacity={acende}>
          <ellipse cx={PROVA_CAIM2[0]} cy={PROVA_CAIM2[1]} rx={84} ry={30} fill="#ffe7a0" opacity={0.4} />
        </g>
      </svg>
    </>
  );
};
/** amanhecer que se abre a partir do "Caim e Abel" (sem zoom) e cobre a tela */
export const hudAmanhecer2 = (a: number) => {
  const r = ir(a, T_VOLTA - 0.55, T_VOLTA - 0.04, 0, 1500, Easing.in(Easing.quad));
  if (r <= 1) return null;
  const [cx, cy] = PROVA_CAIM2;
  return (
    <H>
      <defs><clipPath id="aman3"><circle cx={cx} cy={cy} r={r} /></clipPath></defs>
      <g clipPath="url(#aman3)"><Amanhecer id="am3" a={a} sol={ir(a, T_VOLTA - 0.55, T_VOLTA + 0.4, 0.3, 1)} /></g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#fff6d6" strokeWidth={40 * (1 - r / 1500)} opacity={0.8} filter="url(#bri2)" />
    </H>
  );
};
export const SFX_CTA2: { t: number; sfx: string; forca?: number }[] = [
  { t: T_ENTRA, sfx: "whoosh", forca: 0.35 },
  { t: C.eu, sfx: "pop", forca: 0.4 },
  { t: T_LADOS, sfx: "whoosh", forca: 0.45 },
  ...CENTRO.slice(1).filter((p) => p.n !== "quiz_ok").map((p) => ({ t: p.t, sfx: "papel", forca: 0.3 })),
  { t: T_TOQUE, sfx: "plim", forca: 0.55 },
  { t: C.tempo, sfx: "pop", forca: 0.3 },
];
void SH;
