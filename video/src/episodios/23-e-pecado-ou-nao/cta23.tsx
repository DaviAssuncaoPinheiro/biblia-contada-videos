// CTA do ep. 23 — "Pausa rápida: esse quiz tem no app da Bíblia Contada, um pra cada livro. Comenta EU QUERO, que eu te mando o link."
// Pedido do dono: UMA tela só, GRANDE, SEM zoom, sem personagem comentando. Câmera parada.
// Celular grande no centro com o print REAL do quiz de Gênesis; o dedo toca a 1ª alternativa e ela fica verde (print quiz_ok).
// À esquerda: "QUIZ / de cada livro". À direita: caixa de comentário digitando "EU QUERO" + link.
import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { mola } from "../04-como-vai-ser-o-ceu/kit";
import { T, w } from "./comum";

const c01 = (x: number) => Math.max(0, Math.min(1, x));
const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

export const C = {
  ini: T.P1 - 0.12,
  pausa: w("P1", "Pausa"),
  quiz: w("P1", "quiz"),
  app: w("P1", "app"),
  contada: w("P1", "Contada,"),
  um: w("P1", "um"),
  livro: w("P1", "livro."),
  comenta: w("P1", "Comenta"),
  eu: w("P1", "EU"),
  quero: w("P1", "QUERO,"),
  link: w("P1", "link."),
};
/** instante do toque na 1ª alternativa */
export const T_TOQUE = C.contada + 0.05;

// geometria do celular (print 1170x1992)
const ESC = 0.468;
const SW = 1170 * ESC, SH = 1992 * ESC; // ≈ 548 x 932
const SX = 960 - SW / 2, SY = 88;
const PAD = 20;
/** centro da 1ª alternativa no print (px do print) → tela */
const OPC: [number, number] = [SX + 580 * ESC, SY + 1440 * ESC];

const Dedo: React.FC<{ x: number; y: number; ap: number }> = ({ x, y, ap }) => (
  <g transform={`translate(${x} ${y}) rotate(-24) scale(${1 - 0.08 * ap})`} filter="url(#t2)">
    <path d="M-26 0 C-28 -40 -24 -70 0 -72 C24 -70 28 -40 26 0 L30 150 L-30 150 Z" fill="#e9b58d" stroke="#3b2416" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-14 -52 Q0 -62 14 -52 L12 -30 Q0 -24 -12 -30 Z" fill="#f6d9c4" stroke="#3b2416" strokeWidth={3} />
    <path d="M-30 150 L-40 260 L60 260 L52 140 Z" fill="#e9b58d" stroke="#3b2416" strokeWidth={5} strokeLinejoin="round" />
  </g>
);

export const cenaCta23 = (a: number) => {
  const kIn = mola(a, C.ini, { damping: 15, stiffness: 170 });
  const ok = a >= T_TOQUE + 0.08;
  // dedo: entra por baixo-direita, toca, sai
  const kD = easeOut(k01(a, T_TOQUE - 0.55, T_TOQUE - 0.05));
  const kSai = easeOut(k01(a, T_TOQUE + 0.35, T_TOQUE + 0.8));
  const ap = a >= T_TOQUE - 0.05 && a < T_TOQUE + 0.2 ? 1 : 0;
  const dx = interpolate(kD, [0, 1], [460, 0]) + kSai * 520, dy = interpolate(kD, [0, 1], [520, 0]) + kSai * 560;
  const rip = a - T_TOQUE;
  const raio = (a - C.ini) * 6;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      {/* fundo: papel quente + raios lentos */}
      <rect x={0} y={0} width={1920} height={1080} fill="#efe2c6" />
      <g transform={`translate(960 540) rotate(${raio})`} opacity={0.5}>
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d="M0 0 L-90 -1300 L90 -1300 Z" fill="#f7e7b4" transform={`rotate(${i * 22.5})`} />
        ))}
      </g>
      <ellipse cx={960} cy={560} rx={520} ry={560} fill="#fff6dc" opacity={0.75} filter="url(#bri2)" />

      {/* esquerda: QUIZ de cada livro */}
      {a >= C.quiz - 0.05 && (() => {
        const k = mola(a, C.quiz - 0.05, { damping: 12, stiffness: 200 });
        const k2 = mola(a, C.um - 0.05, { damping: 12, stiffness: 200 });
        return (
          <g filter="url(#tinta)">
            <g transform={`translate(${390} ${430}) rotate(-5) scale(${interpolate(k, [0, 1], [0.4, 1])})`} opacity={c01(k * 2)}>
              <text x={0} y={0} fontFamily={FONTE.titulo} fontSize={190} fill={COR.verm} textAnchor="middle" letterSpacing={6}>QUIZ</text>
            </g>
            {a >= C.um - 0.05 && (
              <g transform={`translate(390 560) rotate(-3) scale(${interpolate(k2, [0, 1], [0.5, 1])})`} opacity={c01(k2 * 2)}>
                <text x={0} y={0} fontFamily={FONTE.mao} fontSize={78} fill={COR.tinta} textAnchor="middle">de cada livro</text>
                <path d="M-190 26 Q0 44 190 20" stroke={COR.verm} strokeWidth={7} fill="none" strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })()}

      {/* celular grande, fixo (só sobe na entrada; nunca dá zoom) */}
      <g transform={`translate(0 ${interpolate(kIn, [0, 1], [1100, 0])})`}>
        <rect x={SX - PAD + 10} y={SY - PAD + 16} width={SW + 2 * PAD} height={SH + 2 * PAD} rx={64} fill="#000" opacity={0.18} />
        <rect x={SX - PAD} y={SY - PAD} width={SW + 2 * PAD} height={SH + 2 * PAD} rx={64} fill="#2b1d17" stroke="#3b2416" strokeWidth={5} />
        <foreignObject x={SX} y={SY} width={SW} height={SH}>
          <div style={{ width: SW, height: SH, borderRadius: 44, overflow: "hidden", position: "relative", background: "#fff" }}>
            <Img src={staticFile("episodios/23-e-pecado-ou-nao/app/quiz.png")} style={{ position: "absolute", left: 0, top: 0, width: SW, height: SH, opacity: ok ? 0 : 1 }} />
            <Img src={staticFile("episodios/23-e-pecado-ou-nao/app/quiz_ok.png")} style={{ position: "absolute", left: 0, top: 0, width: SW, height: SH, opacity: ok ? 1 : 0 }} />
          </div>
        </foreignObject>
        <rect x={960 - 70} y={SY - PAD + 8} width={140} height={20} rx={10} fill="#2b1d17" />
        {/* toque: onda */}
        {rip > 0 && rip < 0.7 && (
          <circle cx={OPC[0]} cy={OPC[1]} r={30 + rip * 260} fill="none" stroke="#3f7d4c" strokeWidth={10 * (1 - rip / 0.7)} opacity={1 - rip / 0.7} />
        )}
        {ok && a < T_TOQUE + 1.4 && (() => {
          const k = mola(a, T_TOQUE + 0.08, { damping: 10, stiffness: 260 });
          return (
            <g transform={`translate(${SX + SW + 8} ${OPC[1] - 10}) rotate(8) scale(${k})`} filter="url(#tinta)">
              <circle cx={0} cy={0} r={46} fill="#3f7d4c" stroke="#2b1d17" strokeWidth={5} />
              <path d="M-20 0 L-5 16 L22 -16" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })()}
      </g>
      {kD > 0 && kSai < 1 && <Dedo x={OPC[0] + 40 + dx} y={OPC[1] + 34 + dy} ap={ap} />}

      {/* direita: caixa de comentário digitando EU QUERO */}
      {a >= C.comenta - 0.08 && (() => {
        const k = mola(a, C.comenta - 0.08, { damping: 13, stiffness: 200 });
        const txt = "EU QUERO";
        const n = Math.floor(c01((a - C.eu + 0.05) / Math.max(0.3, C.quero + 0.45 - C.eu)) * txt.length);
        const cursor = Math.floor(a * 3) % 2 === 0;
        const kLink = mola(a, C.link - 0.1, { damping: 11, stiffness: 240 });
        return (
          <g transform={`translate(1530 ${470 + interpolate(k, [0, 1], [80, 0])}) rotate(2)`} opacity={c01(k * 2)} filter="url(#tinta)">
            <text x={0} y={-150} fontFamily={FONTE.titulo} fontSize={92} fill={COR.tinta} textAnchor="middle" letterSpacing={3}>COMENTA</text>
            <rect x={-250} y={-100} width={500} height={150} rx={75} fill="#fffaf0" stroke={COR.tinta} strokeWidth={6} />
            <text x={-200} y={2} fontFamily={FONTE.titulo} fontSize={80} fill={COR.verm} letterSpacing={2}>{txt.slice(0, n)}{cursor && n < txt.length ? "|" : ""}</text>
            <circle cx={180} cy={-25} r={44} fill={n >= txt.length ? COR.verm : "#cdbb9a"} stroke={COR.tinta} strokeWidth={5} />
            <path d="M162 -25 L198 -25 M184 -40 L199 -25 L184 -10" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {a >= C.link - 0.1 && (
              <g transform={`translate(0 160) scale(${kLink})`}>
                <rect x={-210} y={-50} width={420} height={100} rx={22} fill={COR.tinta} />
                <g transform="translate(-140 0)" stroke="#fffaf0" strokeWidth={9} fill="none" strokeLinecap="round">
                  <path d="M-12 10 L12 -10" />
                  <path d="M-4 -22 l10 -10 a18 18 0 0 1 26 26 l-10 10" />
                  <path d="M4 22 l-10 10 a18 18 0 0 1 -26 -26 l10 -10" />
                </g>
                <text x={30} y={20} fontFamily={FONTE.titulo} fontSize={58} fill="#fffaf0" textAnchor="middle">o link</text>
              </g>
            )}
          </g>
        );
      })()}

      {/* "PAUSA RÁPIDA" no começo */}
      {a < C.quiz + 0.2 && (() => {
        const k = mola(a, C.pausa - 0.05, { damping: 12, stiffness: 240 });
        const sai = c01((a - C.quiz + 0.15) / 0.3);
        return (
          <g transform={`translate(400 300) rotate(-6) scale(${interpolate(k, [0, 1], [1.8, 1]) * (1 - sai)})`} opacity={c01(k * 3)} filter="url(#tinta)">
            <rect x={-250} y={-70} width={500} height={140} rx={20} fill={COR.tinta} />
            <rect x={-205} y={-36} width={22} height={72} rx={6} fill="#fffaf0" />
            <rect x={-170} y={-36} width={22} height={72} rx={6} fill="#fffaf0" />
            <text x={40} y={24} fontFamily={FONTE.titulo} fontSize={64} fill="#fffaf0" textAnchor="middle">PAUSA RÁPIDA</text>
          </g>
        );
      })()}
    </svg>
  );
};

export const SFX_CTA23: { t: number; sfx: string; forca?: number }[] = [
  { t: C.ini, sfx: "whoosh", forca: 0.6 },
  { t: C.pausa, sfx: "tum", forca: 0.5 },
  { t: C.quiz, sfx: "pop", forca: 0.5 },
  { t: T_TOQUE, sfx: "pop", forca: 0.6 },
  { t: T_TOQUE + 0.1, sfx: "plim", forca: 0.6 },
  { t: C.comenta, sfx: "whoosh", forca: 0.4 },
  { t: C.quero + 0.3, sfx: "tum", forca: 0.6 },
  { t: C.link, sfx: "pop", forca: 0.5 },
];
