// CTA do ep. 23 — entre a pergunta 1 e a 2 (~0:40). Fala (P1): "No app da Bíblia Contada tem a história de cada livro,
// esse quiz, e leitura pra cada sentimento. Comenta EU QUERO."
// Pedido do dono: nada de cara de anúncio. A cena continua na sala do quiz: a ovelhinha tira o celular da lã e mostra
// o app como se fosse dela (prints REAIS), um celular só, grande, câmera parada:
//   1) o texto da história com a fala dos personagens (José) rolando  2) o quiz: o casco toca e a resposta fica verde
//   3) "Como você está hoje?": toque em "Com ansiedade". No "Comenta", um balãozinho de comentário digita EU QUERO.
import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { mola } from "../04-como-vai-ser-o-ceu/kit";
import { boca, ET, Ov, T, w } from "./comum";
import { SalaTia } from "./quiz";

type Pt = [number, number];
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;

export const C = {
  ini: T.P1 - 0.12,
  no: w("P1", "No"),
  biblia: w("P1", "Bíblia"),
  historia: w("P1", "história"),
  livro: w("P1", "livro,"),
  esse: w("P1", "esse"),
  quiz: w("P1", "quiz,"),
  leitura: w("P1", "leitura"),
  cada2: w("P1", "cada", 2),
  sentimento: w("P1", "sentimento."),
  comenta: w("P1", "Comenta"),
  eu: w("P1", "EU"),
  quero: w("P1", "QUERO."),
  fim: T.Q2 - 0.12,
};
/** trocas de tela (swipe dentro do celular): história → quiz → sentimento */
const TROCA = [C.esse - 0.3, C.cada2 - 0.1];
/** toques do casco: alternativa do quiz e "Com ansiedade" */
const T_TOQUE = C.quiz + 0.1;
const T_TOQUE2 = TROCA[1] + 0.75;

type Tela = { img: string[]; alto: number; rola: number; tag: string; tagDe: number };
const TELAS: Tela[] = [
  { img: ["conversa_jose"], alto: 2532, rola: 330, tag: "a história", tagDe: C.historia },
  { img: ["quiz", "quiz_ok"], alto: 1992, rola: 0, tag: "o quiz", tagDe: TROCA[0] + 0.2 },
  { img: ["sentir"], alto: 2532, rola: 120, tag: "pra cada sentimento", tagDe: TROCA[1] + 0.2 },
];
const iniTela = (i: number) => (i === 0 ? C.ini + 0.4 : TROCA[i - 1]);
const fimTela = (i: number) => (i < TROCA.length ? TROCA[i] : C.fim);

// geometria do celular na posição final (print 1170 px de largura)
const ESC = 0.425;
const SW = 1170 * ESC, SH = 1992 * ESC; // ≈ 497 x 847
const SX = 890, SY = 112;
const PAD = 18;
/** 1ª alternativa do quiz e chip "Com ansiedade" (px do print → tela, com a rolagem do fim já aplicada) */
const OPC: Pt = [SX + 580 * ESC, SY + 1440 * ESC];
const CHIP: Pt = [SX + 360 * ESC, SY + (890 - 120) * ESC];

// ovelha (narradora da pausa), olhando para o celular
const OX = 560, OY = 1032, OS = 2.05;
const loc = (p: Pt): Pt => [(p[0] - OX) / OS, (p[1] - OY) / OS];

/** casquinho que toca a tela (a outra pata da ovelha, com punho de lã) */
const Casco: React.FC<{ x: number; y: number; ap: number }> = ({ x, y, ap }) => (
  <g transform={`translate(${x} ${y}) rotate(-28) scale(${1 - 0.1 * ap})`} filter="url(#t2)">
    <path d="M-40 34 Q-46 200 -44 340 L44 340 Q46 200 40 34 Z" fill="#fff7ea" stroke="#3b2416" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-34 32 Q-36 -30 0 -34 Q36 -30 34 32 Z" fill="#8a5631" stroke="#3b2416" strokeWidth={5} strokeLinejoin="round" />
    <path d="M0 -32 L0 26" stroke="#3b2416" strokeWidth={4.5} strokeLinecap="round" />
    {[-30, -10, 10, 30].map((dx, i) => <circle key={i} cx={dx} cy={42 + (i % 2) * 6} r={19} fill="#fff7ea" stroke="#3b2416" strokeWidth={4.5} />)}
  </g>
);

const Toque: React.FC<{ a: number; t: number; p: Pt; cor: string }> = ({ a, t, p, cor }) => {
  const r = a - t;
  if (r <= 0 || r >= 0.7) return null;
  return <circle cx={p[0]} cy={p[1]} r={26 + r * 240} fill="none" stroke={cor} strokeWidth={9 * (1 - r / 0.7)} opacity={1 - r / 0.7} />;
};

export const cenaCta23 = (a: number) => {
  // o celular sai da lã (do peito da ovelha) e sobe até a posição final
  const kS = mola(a, C.ini + 0.05, { damping: 14, stiffness: 150 });
  const peito: Pt = [OX + 60, OY - 300];
  const sc = interpolate(kS, [0, 1], [0.16, 1]);
  const cx = lerp(peito[0], SX + SW / 2, kS), cy = lerp(peito[1], SY + SH / 2, kS);
  const rotC = interpolate(kS, [0, 1], [-18, 2]) + 0.8 * Math.sin(a * 1.7);
  // ponto da borda esquerda do celular (onde fica a pata que segura), já transformado
  const rad = (rotC * Math.PI) / 180;
  const bx = -SW / 2 - PAD + 2, by = 110;
  const segura: Pt = [cx + sc * (bx * Math.cos(rad) - by * Math.sin(rad)), cy + sc * (bx * Math.sin(rad) + by * Math.cos(rad))];

  // casco que toca (entra por baixo-direita, toca, sai) — dois toques
  const casco = (t: number, alvo: Pt) => {
    const kD = easeOut(k01(a, t - 0.5, t - 0.05));
    const kSai = easeOut(k01(a, t + 0.35, t + 0.8));
    if (kD <= 0 || kSai >= 1) return null;
    const ap = a >= t - 0.05 && a < t + 0.2 ? 1 : 0;
    return <Casco x={alvo[0] + 30 + interpolate(kD, [0, 1], [380, 0]) + kSai * 420} y={alvo[1] + 26 + interpolate(kD, [0, 1], [520, 0]) + kSai * 560} ap={ap} />;
  };

  const okQuiz = a >= T_TOQUE + 0.08;
  const fala = boca(a, "P1");
  const expr = a >= T_TOQUE + 0.08 && a < T_TOQUE + 0.9 ? "ri" : fala > 0.05 ? "fala" : "feliz";

  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <SalaTia a={a} />
      {/* fiapos de lã soltando quando o celular sai */}
      {a < C.ini + 0.8 && [0, 1, 2, 3, 4].map((i) => {
        const r = k01(a, C.ini + 0.05, C.ini + 0.75);
        const ang = -2.4 + i * 0.45;
        return <circle key={i} cx={peito[0] + Math.cos(ang) * 160 * r} cy={peito[1] + Math.sin(ang) * 140 * r} r={16 * (1 - r)} fill="#fff7ea" stroke="#3b2416" strokeWidth={3.5 * (1 - r)} />;
      })}

      {/* celular */}
      <g transform={`translate(${cx} ${cy}) rotate(${rotC}) scale(${sc}) translate(${-SX - SW / 2} ${-SY - SH / 2})`}>
        <rect x={SX - PAD + 10} y={SY - PAD + 16} width={SW + 2 * PAD} height={SH + 2 * PAD} rx={58} fill="#000" opacity={0.16} />
        <rect x={SX - PAD} y={SY - PAD} width={SW + 2 * PAD} height={SH + 2 * PAD} rx={58} fill="#2b1d17" stroke="#3b2416" strokeWidth={5} />
        <foreignObject x={SX} y={SY} width={SW} height={SH}>
          <div style={{ width: SW, height: SH, borderRadius: 40, overflow: "hidden", position: "relative", background: "#fff" }}>
            {TELAS.map((tl, i) => {
              const pos = TROCA.reduce((acc, t0) => acc + easeOut(k01(a, t0, t0 + 0.32)), 0);
              const off = (i - pos) * SW;
              if (Math.abs(off) >= SW) return null;
              const h = tl.alto * ESC;
              const ky = tl.rola ? -tl.rola * ESC * easeOut(k01(a, iniTela(i) + 0.5, fimTela(i) - 0.15)) : 0;
              const src = tl.img.length > 1 && okQuiz ? tl.img[1] : tl.img[0];
              return (
                <div key={i} style={{ position: "absolute", left: off, top: 0, width: SW, height: SH, overflow: "hidden" }}>
                  <Img src={staticFile(`episodios/23-e-pecado-ou-nao/app/${src}.png`)} style={{ position: "absolute", left: 0, top: ky, width: SW, height: h }} />
                </div>
              );
            })}
          </div>
        </foreignObject>
        <rect x={SX + SW / 2 - 64} y={SY - PAD + 7} width={128} height={18} rx={9} fill="#2b1d17" />
        <Toque a={a} t={T_TOQUE} p={OPC} cor="#3f7d4c" />
        <Toque a={a} t={T_TOQUE2} p={CHIP} cor="#7a5bd0" />
      </g>

      {/* check verde quando acerta o quiz */}
      {okQuiz && a < TROCA[1] + 0.1 && (() => {
        const k = mola(a, T_TOQUE + 0.08, { damping: 10, stiffness: 260 });
        return (
          <g transform={`translate(${SX + SW + 22} ${OPC[1] - 14}) rotate(8) scale(${k})`} filter="url(#t2)">
            <circle cx={0} cy={0} r={42} fill="#3f7d4c" stroke="#2b1d17" strokeWidth={5} />
            <path d="M-18 0 L-4 15 L20 -15" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })()}

      {/* a ovelhinha segura o celular pela borda e conta */}
      <g filter="url(#t2)">
        <Ov id="ov23" a={a} k={1} x={OX} y={OY} s={OS} expr={expr} boca={fala}
          maoD={loc(segura)} maoE={[-62, -120 + 6 * Math.sin(a * 5)]} olho={[30, -10]} incl={-4 + 2 * Math.sin(a * 1.9)}
          ss={[1, 1 + 0.014 * Math.sin(a * 2.7 + 1)]} />
      </g>

      {casco(T_TOQUE, OPC)}
      {casco(T_TOQUE2, CHIP)}

      {/* etiqueta de cada tela (no estilo das etiquetas do vídeo, pequena, ao lado do celular) */}
      {TELAS.map((tl, i) => (a >= tl.tagDe && a < fimTela(i) + 0.05 ? <g key={i}>{ET(tl.tag, tl.tagDe, 1640, 250 + i * 6, 50, i % 2 ? 3 : -3)}</g> : null))}

      {/* "Comenta EU QUERO": balãozinho de comentário */}
      {a >= C.comenta - 0.08 && (() => {
        const k = mola(a, C.comenta - 0.08, { damping: 13, stiffness: 200 });
        const txt = "EU QUERO";
        const n = Math.floor(c01((a - C.eu + 0.05) / Math.max(0.3, C.quero + 0.4 - C.eu)) * txt.length);
        const cursor = Math.floor(a * 3) % 2 === 0;
        return (
          <g transform={`translate(1640 ${640 + interpolate(k, [0, 1], [70, 0])}) rotate(2) scale(${interpolate(k, [0, 1], [0.6, 0.8])})`} opacity={c01(k * 2)} filter="url(#tinta)">
            <text x={0} y={-130} fontFamily={FONTE.mao} fontSize={70} fill={COR.tinta} textAnchor="middle">comenta</text>
            <rect x={-250} y={-90} width={500} height={140} rx={70} fill="#fffaf0" stroke={COR.tinta} strokeWidth={6} />
            <path d="M-150 46 L-190 110 L-100 50 Z" fill="#fffaf0" stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />
            <rect x={-152} y={36} width={60} height={14} fill="#fffaf0" />
            <text x={-205} y={8} fontFamily={FONTE.titulo} fontSize={76} fill={COR.verm} letterSpacing={2}>{txt.slice(0, n)}{cursor && n < txt.length ? "|" : ""}</text>
            <circle cx={182} cy={-20} r={42} fill={n >= txt.length ? COR.verm : "#cdbb9a"} stroke={COR.tinta} strokeWidth={5} />
            <path d="M164 -20 L200 -20 M186 -35 L201 -20 L186 -5" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })()}
    </svg>
  );
};

export const SFX_CTA23: { t: number; sfx: string; forca?: number }[] = [
  { t: C.ini + 0.05, sfx: "whoosh", forca: 0.45 },
  { t: C.ini + 0.35, sfx: "pop", forca: 0.45 },
  { t: TROCA[0], sfx: "whoosh", forca: 0.3 },
  { t: T_TOQUE, sfx: "pop", forca: 0.5 },
  { t: T_TOQUE + 0.1, sfx: "plim", forca: 0.5 },
  { t: TROCA[1], sfx: "whoosh", forca: 0.3 },
  { t: T_TOQUE2, sfx: "pop", forca: 0.45 },
  { t: C.comenta, sfx: "pop", forca: 0.4 },
  { t: C.quero + 0.3, sfx: "tum", forca: 0.5 },
];
