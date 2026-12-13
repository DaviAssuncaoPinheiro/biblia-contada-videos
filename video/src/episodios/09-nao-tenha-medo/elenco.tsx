// Elenco do ep. 9: os seres descritos na Bíblia (só o que o texto descreve), presets de pessoas e objetos.
// Serafim (Is 6:2) · Querubim de 4 rostos (Ez 1:6-10) · Roda dentro de roda, cheia de olhos (Ez 1:15-18)
// Homem vestido de linho (Dn 10:5-6) · Anjo disfarçado com a sombra que não bate (2Co 11:14) · quadro do anjinho
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Pessoa, PessoaProps } from "../../estilo/personagens";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { CintoOuro } from "../06-miguel-vs-diabo/elenco";

const T = COR.tinta;
type Pre = Omit<PessoaProps, "id">;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------------------------------------------------------------- presets
export const ISAIAS: Pre = { tunica: "#8a6a9a", manto: { cor: "#d9c49a", tipo: "faixa" }, cabelo: "#4a3020", barba: "cheia", cabeloTipo: "curto", idade: 0.3 };
export const EZEQUIEL: Pre = { tunica: "#7d8f9a", manto: { cor: "#b8946a", tipo: "capa" }, cabelo: "#3a2618", barba: "cheia", cabeloTipo: "lenco", lenco: "#e2d2ae", idade: 0.2 };
export const PASTOR = (i: number): Pre => ([
  { tunica: "#a8865a", manto: { cor: "#6b4a2c", tipo: "capa" }, cabelo: "#3a2618", barba: "cheia", cabeloTipo: "lenco", lenco: "#d9c49a", cajado: true },
  { tunica: "#c9b68f", manto: { cor: "#7a5a3c", tipo: "xale" }, cabelo: "#d8d0c2", barba: "longa", barbaCor: "#e6dfd2", idade: 0.7, cabeloTipo: "lenco", lenco: "#8f3427" },
  { tunica: "#9a8a6a", cabelo: "#2a1d17", barba: "nenhuma", cabeloTipo: "curto" },
] as Pre[])[i % 3];
export const BONITO: Pre = { tunica: "#fffaf0", cabelo: "#f0cf6a", barba: "nenhuma", cabeloTipo: "longo", pele: "#f2c9a4" };

// ---------------------------------------------------------------- SERAFIM (Is 6:2) — 6 asas de fogo
/** uma asa de fogo apontando para +x a partir da origem */
const AsaFogo: React.FC<{ s?: number; claro?: boolean }> = ({ s = 1, claro }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M0 0 C50 -50 150 -84 270 -70 C236 -52 250 -36 222 -24 C262 -10 240 14 206 14 C236 34 210 56 176 50 C190 74 150 86 120 70 C80 54 30 30 0 0 Z" fill={claro ? "#f6c35a" : "#f2a63a"} stroke={T} strokeWidth={4.5} />
    <path d="M10 -2 C60 -36 140 -60 230 -60 C200 -44 210 -30 186 -20 C210 -8 196 6 170 8 C180 26 160 38 136 34 C100 26 50 12 10 -2 Z" fill="#fbd77a" />
    <path d="M30 -10 C90 -40 160 -52 240 -62 M40 0 C100 -14 150 -16 200 -14 M50 10 C100 18 130 28 160 44" stroke="#c0582a" strokeWidth={3} fill="none" opacity={0.75} />
    <path d="M270 -70 l14 -10 M222 -24 l18 -4 M206 14 l18 6 M176 50 l12 14 M120 70 l4 16" stroke="#d0582a" strokeWidth={5} strokeLinecap="round" />
  </g>
);
export type SerafimProps = { rosto?: number; pes?: number; bat?: number; brilho?: number; a?: number };
/** Serafim: centro do corpo em (0,0), cabeça em (0,-200). rosto/pes: 0 = asas abertas, 1 = cobrindo. bat: batida das asas do meio (graus). */
export const Serafim: React.FC<SerafimProps> = ({ rosto = 1, pes = 1, bat = 0, brilho = 1, a = 0 }) => {
  const fl = (k: number) => Math.sin(a * 9 + k) * 6;
  return (
    <g>
      {brilho > 0 && <Brilho cx={0} cy={-60} rx={420} ry={420} cor="#ffe7a0" op={0.75 * brilho} />}
      {/* asas do meio (voam) — atrás do corpo */}
      {[-1, 1].map((l) => <g key={`m${l}`} transform={`scale(${l} 1) translate(26 -110) rotate(${-14 - bat})`}><AsaFogo s={1.35} /></g>)}
      {/* corpo de fogo e luz */}
      <path d={`M0 -250 C50 -250 70 -180 66 -110 C64 -40 80 40 92 120 C70 ${150 + fl(1)} 60 ${190 + fl(2)} 40 ${200 + fl(3)} C24 ${170 + fl(4)} 10 ${210 + fl(5)} 0 ${240 + fl(6)} C-10 ${210 + fl(7)} -24 ${170 + fl(8)} -40 ${200 + fl(9)} C-60 ${190 + fl(10)} -70 ${150 + fl(11)} -92 120 C-80 40 -64 -40 -66 -110 C-70 -180 -50 -250 0 -250 Z`} fill="#fff1c8" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M0 -150 C30 -100 40 0 50 110 C30 ${140 + fl(2)} 10 ${170 + fl(4)} 0 ${200 + fl(6)} C-10 ${170 + fl(8)} -30 ${140 + fl(10)} -50 110 C-40 0 -30 -100 0 -150 Z`} fill="#fbd77a" opacity={0.9} />
      <circle cx={0} cy={-200} r={54} fill="#fffaf0" stroke={T} strokeWidth={4.5} />
      <circle cx={0} cy={-200} r={34} fill="#fff3c4" />
      {/* asas de cima (cobrem o rosto) e de baixo (cobrem os pés) */}
      {[-1, 1].map((l) => <g key={`c${l}`} transform={`scale(${l} 1) translate(30 -168) rotate(${lerp(-38, -138, c01(rosto))})`}><AsaFogo s={0.78} claro /></g>)}
      {[-1, 1].map((l) => <g key={`b${l}`} transform={`scale(${l} 1) translate(30 70) rotate(${lerp(28, 128, c01(pes))})`}><AsaFogo s={0.82} claro /></g>)}
    </g>
  );
};

// ---------------------------------------------------------------- QUERUBIM (Ez 1:5-11) — 4 rostos, 4 asas, pés de bronze
const RostoHomem: React.FC = () => (
  <g stroke={T} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={46} ry={54} fill={COR.pele} />
    <path d="M-46 -6 C-50 -60 50 -60 46 -6 C34 -34 -34 -34 -46 -6 Z" fill="#6b4630" />
    <path d="M-40 14 C-38 60 38 60 40 14 C26 30 -26 30 -40 14 Z" fill="#6b4630" />
    <ellipse cx={-16} cy={-4} rx={5} ry={6.5} fill={T} stroke="none" /><ellipse cx={16} cy={-4} rx={5} ry={6.5} fill={T} stroke="none" />
    <path d="M-26 -18 l16 -3 M10 -21 l16 3 M0 2 L-4 18 L4 18" fill="none" strokeWidth={3} />
    <path d="M-10 30 q10 5 20 0" fill="none" strokeWidth={3} />
  </g>
);
const RostoLeao: React.FC = () => (
  <g stroke={T} strokeWidth={4} strokeLinejoin="round">
    <path d="M-50 0 L-62 -28 L-40 -36 L-44 -62 L-16 -58 L-4 -80 L18 -60 L44 -70 L44 -40 L68 -30 L56 -4 L70 20 L44 30 L40 58 L12 50 L-4 72 L-20 48 L-46 56 L-42 28 L-66 18 Z" fill="#d98b3a" />
    <path d="M-20 -30 C10 -40 40 -20 46 0 L66 6 C70 20 60 30 46 30 C30 34 0 34 -20 20 Z" fill="#e9b06a" />
    <path d="M58 4 l10 -2 l-2 10 Z" fill={T} />
    <circle cx={22} cy={-12} r={5} fill={T} stroke="none" />
    <path d="M10 -22 l20 -2 M40 26 q-10 6 -24 2" fill="none" strokeWidth={3} />
  </g>
);
const RostoBoi: React.FC = () => (
  <g stroke={T} strokeWidth={4} strokeLinejoin="round">
    <path d="M30 -40 C-10 -40 -40 -20 -56 10 C-64 30 -50 44 -30 42 C-10 40 20 36 36 20 C46 0 46 -30 30 -40 Z" fill="#8b5a35" />
    <ellipse cx={-48} cy={26} rx={20} ry={18} fill="#c9a07a" />
    <circle cx={-52} cy={22} r={3} fill={T} stroke="none" />
    <circle cx={4} cy={-12} r={5} fill={T} stroke="none" />
    <path d="M24 -36 C30 -70 10 -84 -10 -80 C6 -70 10 -56 8 -38 Z" fill="#f1e3c4" />
    <path d="M36 -20 l26 -10 l-6 20 Z" fill="#7a4a2a" />
  </g>
);
const RostoAguia: React.FC = () => (
  <g stroke={T} strokeWidth={4} strokeLinejoin="round">
    <path d="M-40 40 C-46 0 -30 -40 6 -44 C30 -46 46 -30 50 -14 L82 -4 C76 10 62 16 48 12 C40 30 10 46 -40 40 Z" fill="#f6efe2" />
    <path d="M50 -14 C64 -16 80 -10 86 2 C80 14 70 16 60 10 Z" fill="#f2c14e" />
    <circle cx={20} cy={-18} r={6} fill="#f2c14e" /><circle cx={21} cy={-18} r={3} fill={T} stroke="none" />
    <path d="M-40 40 C-30 50 -10 56 10 50 M-34 20 l-14 8 M-30 4 l-16 4" fill="none" strokeWidth={3} />
    <path d="M-44 40 C-50 60 -30 70 0 62 C20 56 30 46 30 40 Z" fill="#8b5a35" />
  </g>
);
export type QuerubimProps = { rostos?: number; asas?: number; bat?: number; pes?: number; maos?: number };
/** Querubim: pés em (0,0); rostos 0..4 (homem, leão, boi, águia entram em ordem); asas 0..1 abrem; pes 0..1 brilho do bronze. */
export const Querubim: React.FC<QuerubimProps> = ({ rostos = 4, asas = 1, bat = 0, pes = 0, maos = 1 }) => {
  const k = (i: number) => c01(rostos - i);
  const pop = (i: number) => { const x = k(i); return x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2); };
  return (
    <g>
      {/* asas de cima (abertas para o alto) */}
      {[-1, 1].map((l) => (
        <g key={`a${l}`} transform={`scale(${l} 1) translate(40 -320) rotate(${lerp(40, -40, asas) - bat})`}>
          <path d="M0 0 C40 -120 160 -230 300 -260 C280 -220 270 -190 240 -170 C270 -150 250 -110 214 -110 C230 -80 200 -50 170 -60 C150 -30 110 -20 90 -30 C60 -20 20 -6 0 0 Z" fill="#f3e6c4" stroke={T} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M30 -30 C80 -120 170 -200 270 -240 M60 -40 C110 -100 170 -140 230 -164 M90 -46 C130 -80 170 -100 200 -110" stroke={T} strokeWidth={2.2} fill="none" opacity={0.55} />
        </g>
      ))}
      {/* pernas retas e pés de bezerro, cor de bronze polido */}
      {[-1, 1].map((l) => (
        <g key={`p${l}`} stroke={T} strokeWidth={4.5} strokeLinejoin="round">
          <path d={`M${l * 30 - 16} -80 L${l * 30 - 16} -30 L${l * 30 + 16} -30 L${l * 30 + 16} -80 Z`} fill="#d9b07a" />
          <path d={`M${l * 30 - 26} -30 L${l * 30 + 26} -30 L${l * 30 + 22} 0 L${l * 30 + 2} 0 L${l * 30} -12 L${l * 30 - 2} 0 L${l * 30 - 22} 0 Z`} fill={pes > 0.3 ? "#f0c060" : "#b8822e"} />
          {pes > 0 && <path d={`M${l * 30 - 14} -22 l8 -4`} stroke="#fffaf0" strokeWidth={4} opacity={pes} strokeLinecap="round" />}
        </g>
      ))}
      {pes > 0 && <Brilho cx={0} cy={-14} rx={130} ry={50} cor="#ffe39a" op={0.9 * pes} />}
      {/* corpo, coberto pelas duas asas de baixo */}
      <path d="M-60 -330 C-80 -250 -76 -150 -64 -76 L64 -76 C76 -150 80 -250 60 -330 C30 -344 -30 -344 -60 -330 Z" fill="#e9c98a" stroke={T} strokeWidth={5} strokeLinejoin="round" />
      {[-1, 1].map((l) => (
        <g key={`b${l}`} transform={`scale(${l} 1)`}>
          <path d="M8 -320 C70 -300 104 -220 100 -150 C96 -110 80 -84 60 -70 C40 -100 20 -200 8 -320 Z" fill="#f3e6c4" stroke={T} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M30 -290 C60 -240 76 -180 74 -120 M20 -250 C40 -200 50 -150 52 -110" stroke={T} strokeWidth={2.2} fill="none" opacity={0.55} />
        </g>
      ))}
      {/* mãos de homem debaixo das asas */}
      {maos > 0 && [-1, 1].map((l) => (
        <g key={`m${l}`} opacity={maos}>
          <path d={`M${l * 92} -250 C${l * 120} -230 ${l * 130} -200 ${l * 126} -176`} stroke={T} strokeWidth={26} strokeLinecap="round" fill="none" />
          <path d={`M${l * 92} -250 C${l * 120} -230 ${l * 130} -200 ${l * 126} -176`} stroke="#e9c98a" strokeWidth={18} strokeLinecap="round" fill="none" />
          <circle cx={l * 126} cy={-170} r={14} fill={COR.pele} stroke={T} strokeWidth={4} />
        </g>
      ))}
      {/* os 4 rostos: águia atrás e em cima, leão à direita, boi à esquerda, homem na frente */}
      <g transform="translate(0 -390)">
        {k(3) > 0 && <g transform={`translate(0 -78) scale(${pop(3)})`}><RostoAguia /></g>}
        {k(1) > 0 && <g transform={`translate(70 0) scale(${pop(1)})`}><RostoLeao /></g>}
        {k(2) > 0 && <g transform={`translate(-70 4) scale(${pop(2)})`}><RostoBoi /></g>}
        {k(0) > 0 && <g transform={`scale(${pop(0)})`}><RostoHomem /></g>}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- RODA dentro de roda, cheia de olhos (Ez 1:15-18)
/** olho amendoado; abre 0..1 */
export const Olho: React.FC<{ x: number; y: number; r?: number; abre?: number; ol?: [number, number]; rot?: number }> = ({ x, y, r = 22, abre = 1, ol = [0, 0], rot = 0 }) => {
  const h = r * 0.62 * c01(abre);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M${-r} 0 Q0 ${-h * 1.6 - 1} ${r} 0 Q0 ${h * 1.6 + 1} ${-r} 0 Z`} fill="#fffaf0" stroke={T} strokeWidth={3.4} strokeLinejoin="round" />
      {abre > 0.25 && <g><circle cx={ol[0] * r * 0.35} cy={ol[1] * r * 0.2} r={Math.min(r * 0.42, h * 1.2)} fill="#4f7397" /><circle cx={ol[0] * r * 0.35} cy={ol[1] * r * 0.2} r={Math.min(r * 0.2, h * 0.6)} fill={T} /></g>}
    </g>
  );
};
const BERILO = "#9fcfb8", BERILO2 = "#6fa892";
/** Roda: centro em (0,0). gira: graus (olhos correm no aro). olhos 0..1 quantos abertos. cruz 0..1 mostra a roda de dentro. vira: fase da roda de dentro. */
export const Roda: React.FC<{ r?: number; gira?: number; olhos?: number; cruz?: number; vira?: number; ol?: [number, number]; brilho?: number; ro?: number }> = ({ r = 300, gira = 0, olhos = 0, cruz = 1, vira = 0, ol = [0, 0], brilho = 0.6, ro = 20 }) => {
  const n = 16, g = 46;
  const rx2 = r * (0.28 + 0.12 * Math.sin(vira));
  return (
    <g>
      {brilho > 0 && <Brilho cx={0} cy={0} rx={r * 1.5} ry={r * 1.5} cor="#e6fff4" op={0.6 * brilho} />}
      {/* aro de fora */}
      <circle cx={0} cy={0} r={r} fill="none" stroke={T} strokeWidth={g + 10} />
      <circle cx={0} cy={0} r={r} fill="none" stroke={BERILO} strokeWidth={g} />
      <circle cx={0} cy={0} r={r - g * 0.28} fill="none" stroke={BERILO2} strokeWidth={4} opacity={0.6} />
      {Array.from({ length: n }, (_, i) => {
        const ang = ((i / n) * 360 + gira) * (Math.PI / 180);
        return <Olho key={i} x={Math.cos(ang) * r} y={Math.sin(ang) * r} r={ro} abre={c01((olhos - i / n) * n * 0.5)} ol={ol} rot={(ang * 180) / Math.PI + 90} />;
      })}
      {/* roda de dentro, atravessada */}
      {cruz > 0 && (
        <g opacity={cruz}>
          <ellipse cx={0} cy={0} rx={rx2} ry={r} fill="none" stroke={T} strokeWidth={g * 0.8 + 10} />
          <ellipse cx={0} cy={0} rx={rx2} ry={r} fill="none" stroke={BERILO} strokeWidth={g * 0.8} />
          {Array.from({ length: 8 }, (_, i) => {
            const t = ((i / 8) * 360 + gira * 1.3 + 22) * (Math.PI / 180);
            return <Olho key={i} x={Math.cos(t) * rx2} y={Math.sin(t) * r} r={16} abre={c01((olhos - 0.3 - i / 16) * 4)} ol={ol} />;
          })}
        </g>
      )}
      <circle cx={0} cy={0} r={46} fill={BERILO} stroke={T} strokeWidth={5} />
      <circle cx={0} cy={0} r={18} fill="#fffaf0" stroke={T} strokeWidth={3.4} />
    </g>
  );
};

// ---------------------------------------------------------------- HOMEM VESTIDO DE LINHO (Dn 10:5-6)
/** por cima de uma Pessoa com LINHO: cinto, corpo como pedra preciosa, rosto como relâmpago, olhos como tochas, voz. */
export const HomemLinho: React.FC<{ a: number; cinto?: number; corpo?: number; rosto?: number; olhos?: number; voz?: number; maoE?: [number, number]; maoD?: [number, number]; expr?: PessoaProps["expr"] }> = ({ a, cinto = 1, corpo = 1, rosto = 1, olhos = 1, voz = 0, maoE = [-90, -150], maoD = [90, -150], expr = "calmo" }) => {
  const fl = Math.sin(a * 22) * 3;
  return (
    <g>
      {corpo > 0 && <Brilho cx={0} cy={-200} rx={340} ry={380} cor="#e6f4c8" op={0.8 * corpo} />}
      {rosto > 0 && <Brilho cx={0} cy={-318} rx={240} ry={240} cor="#ffffff" op={rosto} />}
      <Pessoa id="linho" tunica="#fffdf6" cabelo="#e9c46a" barba="nenhuma" cabeloTipo="curto" expr={expr} maoE={maoE} maoD={maoD} />
      {/* corpo como pedra preciosa (crisólito): brilho facetado na túnica */}
      {corpo > 0 && (
        <g opacity={corpo} style={{ mixBlendMode: "multiply" }}>
          <path d="M-60 -250 L60 -250 L90 0 L-90 0 Z" fill="#d8e8a0" opacity={0.55} />
          <path d="M-40 -220 L0 -160 L40 -220 M-60 -100 L0 -40 L60 -100 M-30 -10 L0 -60 L30 -10" stroke="#8fae5a" strokeWidth={3} fill="none" />
        </g>
      )}
      {cinto > 0 && <g opacity={cinto}><CintoOuro /></g>}
      {/* rosto como relâmpago */}
      {rosto > 0 && (
        <g opacity={rosto}>
          <ellipse cx={0} cy={-318} rx={40} ry={45} fill="#fffaf0" opacity={0.85} />
          {[-150, -110, -70, -30, 30, 70, 110, 150].map((g, i) => {
            const ang = ((g - 90) * Math.PI) / 180, r0 = 60, r1 = 120 + (i % 2) * 30;
            const x0 = Math.cos(ang) * r0, y0 = -318 + Math.sin(ang) * r0, x1 = Math.cos(ang) * r1, y1 = -318 + Math.sin(ang) * r1;
            const mx = (x0 + x1) / 2 + 10, my = (y0 + y1) / 2;
            return <path key={g} d={`M${x0} ${y0} L${mx} ${my} L${mx - 14} ${my + 4} L${x1} ${y1}`} stroke="#f2d27a" strokeWidth={6} fill="none" strokeLinejoin="round" />;
          })}
        </g>
      )}
      {/* olhos como tochas de fogo */}
      {olhos > 0 && [-12, 13].map((x) => (
        <g key={x} opacity={olhos} transform={`translate(${x} -320)`}>
          <path d={`M0 6 C-10 0 -8 -12 0 ${-26 - fl} C8 -12 10 0 0 6 Z`} fill="#f2a63a" stroke={T} strokeWidth={2.4} />
          <path d={`M0 4 C-4 0 -3 -6 0 ${-14 - fl} C3 -6 4 0 0 4 Z`} fill="#fbe7a6" />
        </g>
      ))}
      {/* voz como o barulho de uma multidão */}
      {voz > 0 && [0, 1, 2].map((i) => {
        const k = (a * 1.6 + i / 3) % 1;
        return <path key={i} d={`M${40 + k * 160} ${-360 - k * 40} Q${70 + k * 200} -300 ${40 + k * 160} ${-240 + k * 40}`} stroke={COR.ouro} strokeWidth={10 * (1 - k)} fill="none" opacity={voz * (1 - k)} strokeLinecap="round" />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- ANJO DISFARÇADO (2Co 11:14) — bonito; a sombra no chão não bate
/** pés em (0,0). sombra 0..1: 0 = a sombra é a do corpo; 1 = outro contorno (chifres, asas pontudas). apaga 0..1: o brilho falso se apaga. */
export const Disfarcado: React.FC<{ a: number; sombra?: number; apaga?: number; expr?: PessoaProps["expr"]; maoE?: [number, number]; maoD?: [number, number]; treme?: number }> = ({ a, sombra = 0, apaga = 0, expr = "sorriso", maoE = [-80, -130], maoD = [96, -170], treme = 0 }) => {
  const tr = treme * Math.sin(a * 40) * 4;
  const viva = 1 - apaga;
  return (
    <g>
      {/* sombra projetada no chão (achatada para a direita) */}
      <g transform={`translate(${tr} 0) matrix(1 0 -1.1 0.32 0 0)`} opacity={0.55}>
        <g opacity={1 - sombra}>
          <Pessoa id="dsfS" silhueta="#2b1d17" maoE={maoE} maoD={maoD} />
          <path d="M-40 -240 C-140 -320 -260 -300 -300 -250 C-220 -220 -140 -180 -40 -190 Z M40 -240 C140 -320 260 -300 300 -250 C220 -220 140 -180 40 -190 Z" fill="#2b1d17" />
        </g>
        <g opacity={sombra} fill="#1a0f0c">
          <path d="M-70 0 C-80 -80 -70 -180 -46 -250 L46 -250 C70 -180 80 -80 70 0 Z" />
          <path d="M-30 -330 L-46 -420 L-10 -356 Z M30 -330 L46 -420 L10 -356 Z" />
          <ellipse cx={0} cy={-318} rx={42} ry={46} />
          <path d="M-40 -240 L-180 -380 L-170 -300 L-260 -330 L-220 -250 L-320 -240 L-200 -200 Z M40 -240 L180 -380 L170 -300 L260 -330 L220 -250 L320 -240 L200 -200 Z" />
          <path d={`M-40 -232 L${maoE[0] - 10} ${maoE[1]} l-20 14 l10 -26 l-24 -4 l26 -12 Z M40 -232 L${maoD[0] + 10} ${maoD[1]} l20 14 l-10 -26 l24 -4 l-26 -12 Z`} />
        </g>
      </g>
      {/* brilho bonito */}
      {viva > 0 && <Brilho cx={0} cy={-220} rx={320} ry={340} cor="#fff3c4" op={0.85 * viva} />}
      <g transform="translate(0 0)">
        <g opacity={0.95}>
          {[-1, 1].map((l) => (
            <g key={l} transform={`scale(${l} 1)`}>
              <path d="M30 -240 C110 -330 230 -350 300 -300 C270 -270 250 -246 220 -236 C240 -214 228 -186 200 -178 C206 -156 186 -136 160 -140 C120 -150 70 -180 30 -200 Z" fill={viva > 0.5 ? "#fffaf0" : "#cfc8bb"} stroke={T} strokeWidth={4.5} strokeLinejoin="round" />
              <path d="M70 -236 C130 -270 200 -290 270 -294 M90 -210 C140 -226 190 -222 220 -212" stroke={T} strokeWidth={2} fill="none" opacity={0.5} />
            </g>
          ))}
        </g>
        <Pessoa id="dsf" {...BONITO} tunica={viva > 0.5 ? BONITO.tunica : "#c9c2b6"} expr={expr} maoE={maoE} maoD={maoD} />
        {viva > 0 && <g opacity={viva}>
          <ellipse cx={0} cy={-392} rx={50} ry={12} fill="none" stroke={COR.ouro} strokeWidth={8} />
          {[[-120, -380, 16], [130, -300, 12], [-150, -200, 10], [120, -120, 14], [-60, -460, 10]].map(([x, y, r], i) => {
            const s = r * (0.7 + 0.3 * Math.sin(a * 5 + i));
            return <path key={i} transform={`translate(${x} ${y})`} d={`M0 ${-s} Q${s * 0.2} ${-s * 0.2} ${s} 0 Q${s * 0.2} ${s * 0.2} 0 ${s} Q${-s * 0.2} ${s * 0.2} ${-s} 0 Q${-s * 0.2} ${-s * 0.2} 0 ${-s} Z`} fill="#fff6d0" stroke={T} strokeWidth={2.4} />;
          })}
        </g>}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- O QUADRO DO ANJINHO (a imagem popular)
export const Anjinho: React.FC<{ a?: number; toca?: boolean }> = ({ a = 0, toca = true }) => {
  const d = toca ? Math.sin(a * 8) * 4 : 0;
  return (
    <g strokeLinejoin="round" stroke={T}>
      {[-1, 1].map((l) => <path key={l} transform={`scale(${l} 1) rotate(${Math.sin(a * 12) * 6} 30 -70)`} d="M30 -70 C60 -130 120 -140 140 -110 C120 -100 120 -86 100 -80 C110 -64 96 -50 76 -54 C70 -40 50 -40 30 -50 Z" fill="#fffaf0" strokeWidth={4} />)}
      <ellipse cx={0} cy={-20} rx={70} ry={64} fill="#f6c9a6" strokeWidth={5} />
      <path d="M-34 30 C-40 50 -30 60 -14 56 M34 30 C40 50 30 60 14 56" fill="#f6c9a6" strokeWidth={4} />
      <circle cx={0} cy={-120} r={62} fill="#f6c9a6" strokeWidth={5} />
      {[[-50, -150], [-30, -172], [0, -180], [30, -172], [50, -150], [56, -120], [-56, -120]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={18} fill="#f2cf6a" strokeWidth={3.4} />)}
      <circle cx={-34} cy={-104} r={14} fill="#eba39a" stroke="none" opacity={0.8} /><circle cx={34} cy={-104} r={14} fill="#eba39a" stroke="none" opacity={0.8} />
      <path d="M-26 -126 q8 -8 16 0 M10 -126 q8 -8 16 0" fill="none" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M-10 -96 q10 10 20 0" fill="none" strokeWidth={3.4} />
      {/* harpinha */}
      <g transform={`translate(70 -30) rotate(${10 + d})`}>
        <path d="M0 0 C-10 -60 10 -100 40 -110 C40 -60 50 -20 60 10 Z" fill="none" stroke={COR.ouro} strokeWidth={10} />
        <path d="M0 0 C-10 -60 10 -100 40 -110 C40 -60 50 -20 60 10 Z" fill="none" strokeWidth={3} />
        {[10, 20, 30, 40].map((x) => <path key={x} d={`M${x} ${-90 + x} L${x + 4} 4`} strokeWidth={1.6} />)}
      </g>
      <circle cx={52} cy={-20} r={14} fill="#f6c9a6" strokeWidth={4} />
      <circle cx={-56} cy={-16} r={14} fill="#f6c9a6" strokeWidth={4} />
    </g>
  );
};
/** moldura dourada barroca com o quadro dentro; racha 0..1 (vidro trincado) */
export const QuadroAnjinho: React.FC<{ a?: number; w?: number; h?: number; racha?: number }> = ({ a = 0, w = 560, h = 700, racha = 0 }) => (
  <g strokeLinejoin="round">
    <rect x={-w / 2 - 60} y={-h / 2 - 60} width={w + 120} height={h + 120} rx={30} fill={COR.ouro} stroke={T} strokeWidth={7} />
    <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} rx={14} fill="#c18a33" stroke={T} strokeWidth={4} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => (
      <path key={i} transform={`translate(${sx * (w / 2 + 40)} ${sy * (h / 2 + 40)}) scale(${sx} ${sy})`} d="M-10 -10 C40 -60 90 -30 70 0 C60 20 30 10 40 -6 M-10 -10 C-60 40 -30 90 0 70 C20 60 10 30 -6 40" fill="none" stroke={T} strokeWidth={5} />
    ))}
    {[-1, 1].map((sy) => <path key={sy} d={`M-60 ${sy * (h / 2 + 46)} C-30 ${sy * (h / 2 + 70)} 30 ${sy * (h / 2 + 70)} 60 ${sy * (h / 2 + 46)}`} fill="#f3d27a" stroke={T} strokeWidth={4} />)}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#a9c8de" stroke={T} strokeWidth={5} />
    <Brilho cx={0} cy={-h * 0.2} rx={w * 0.6} ry={h * 0.45} cor="#fff6dc" op={0.9} />
    <g transform={`translate(0 ${h * 0.28})`}>
      <path d={`M${-w / 2 + 20} 60 C${-w / 2 + 20} 0 -120 -20 -60 -10 C-40 -50 40 -50 60 -10 C120 -20 ${w / 2 - 20} 0 ${w / 2 - 20} 60 Z`} fill="#fbf6ea" stroke={T} strokeWidth={4} />
    </g>
    <g transform={`translate(0 ${h * 0.16}) scale(1.25)`}><Anjinho a={a} /></g>
    {racha > 0 && (
      <g stroke={T} strokeWidth={3} fill="none" opacity={racha}>
        <path d={`M40 -60 L${-w / 2 + 10} ${-h / 2 + 40} M40 -60 L${w / 2 - 10} ${-h / 2 + 120} M40 -60 L${w / 2 - 30} ${h / 2 - 20} M40 -60 L-120 ${h / 2 - 10} M40 -60 L${-w / 2} 60`} />
        <path d="M0 -40 L80 -90 L100 -20 L20 0 Z" />
      </g>
    )}
  </g>
);

// ---------------------------------------------------------------- OBJETOS
/** brasa viva (Is 6:6) segurada por uma tenaz; a origem é a brasa */
export const Brasa: React.FC<{ a: number; tenaz?: boolean; s?: number }> = ({ a, tenaz = true, s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    {tenaz && <path d="M10 -6 L160 -60 M10 6 L160 -40 M160 -60 L190 -44 L160 -40" stroke={T} strokeWidth={9} fill="none" strokeLinecap="round" />}
    {tenaz && <path d="M10 -6 L160 -60 M10 6 L160 -40" stroke="#8a8a8a" strokeWidth={4} fill="none" strokeLinecap="round" />}
    <Brilho cx={0} cy={0} rx={90} ry={90} cor="#ffb04a" op={0.75 + 0.2 * Math.sin(a * 14)} />
    <path d="M-26 6 C-30 -14 -14 -26 4 -24 C22 -26 32 -10 26 8 C18 24 -16 26 -26 6 Z" fill="#d0402a" stroke={T} strokeWidth={4} />
    <path d="M-14 0 C-10 -10 4 -14 12 -8 M-6 10 C4 6 12 6 18 0" stroke="#f6c35a" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/** espada de fogo que gira (Gn 3:24); centro na origem */
export const EspadaFogo: React.FC<{ a: number; gira?: number; comp?: number }> = ({ a, gira = 0, comp = 520 }) => {
  const f = (k: number) => Math.sin(a * 18 + k) * 10;
  const h = comp / 2;
  return (
    <g transform={`rotate(${gira})`} strokeLinejoin="round">
      <Brilho cx={0} cy={0} rx={h + 80} ry={110} cor="#ffb04a" op={0.7} />
      <path d={`M${-h} 0 C${-h + 80} ${-40 - f(1)} ${-h + 200} ${-30 + f(2)} ${-h + 260} ${-50 - f(3)} C${-h + 300} ${-30} ${h - 200} ${-50 + f(4)} ${h} 0 C${h - 200} ${50 - f(5)} ${-h + 300} 30 ${-h + 260} ${50 + f(6)} C${-h + 200} ${30 - f(7)} ${-h + 80} ${40 + f(8)} ${-h} 0 Z`} fill="#f2a63a" stroke={T} strokeWidth={4} />
      <path d={`M${-h + 80} -10 L${h - 40} -4 L${h - 40} 4 L${-h + 80} 10 Z`} fill="#fff1c8" stroke={T} strokeWidth={4} />
      <path d={`M${-h + 70} -40 L${-h + 90} -40 L${-h + 90} 40 L${-h + 70} 40 Z`} fill={COR.ouro} stroke={T} strokeWidth={4} />
      <path d={`M${-h} -12 L${-h + 70} -12 L${-h + 70} 12 L${-h} 12 Z`} fill={COR.couro} stroke={T} strokeWidth={4} />
    </g>
  );
};

/** incensário de ouro (Lc 1:9) com fumaça */
export const Incensario: React.FC<{ a: number; fumaca?: number }> = ({ a, fumaca = 1 }) => (
  <g strokeLinejoin="round">
    <path d="M0 -120 L0 -40" stroke={T} strokeWidth={4} strokeDasharray="6 5" />
    <path d="M-50 -40 C-50 10 50 10 50 -40 Z" fill={COR.ouro} stroke={T} strokeWidth={4.5} />
    <path d="M-56 -40 L56 -40" stroke={T} strokeWidth={6} strokeLinecap="round" />
    {fumaca > 0 && [0, 1, 2].map((i) => {
      const k = (a * 0.5 + i / 3) % 1;
      return <circle key={i} cx={Math.sin(a * 2 + i) * 16} cy={-50 - k * 160} r={14 + k * 26} fill="#e8e2d6" stroke={T} strokeWidth={2.4} opacity={fumaca * (1 - k) * 0.9} />;
    })}
  </g>
);

/** altar do incenso (Êx 30:1-3): pequeno, de ouro, com chifres */
export const AltarIncenso: React.FC<{ a: number }> = ({ a }) => (
  <g strokeLinejoin="round">
    <path d="M-80 0 L-80 -200 L80 -200 L80 0 Z" fill={COR.ouro} stroke={T} strokeWidth={5} />
    <path d="M-90 -200 L90 -200 L90 -220 L-90 -220 Z" fill="#f3d27a" stroke={T} strokeWidth={4.5} />
    {[-80, 80].map((x) => <path key={x} d={`M${x - 14} -220 L${x} -250 L${x + 14} -220 Z`} fill="#f3d27a" stroke={T} strokeWidth={4} />)}
    <path d="M-60 -170 L60 -170 M-60 -40 L60 -40" stroke={COR.ouro2} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => {
      const k = (a * 0.4 + i / 4) % 1;
      return <circle key={i} cx={Math.sin(a * 1.6 + i * 2) * 24} cy={-230 - k * 300} r={18 + k * 40} fill="#efe8da" stroke={T} strokeWidth={2.4} opacity={(1 - k) * 0.85} />;
    })}
  </g>
);

/** fumaça que enche o quadro de baixo para cima (Is 6:4); k 0..1 */
export const Fumaca: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  const els: React.ReactNode[] = [];
  for (let i = 0; i < 26; i++) {
    const x = ((i * 157) % 2100) - 90, base = 1180 - k * (900 + (i % 5) * 60);
    const y = base + ((i * 71) % 200) + Math.sin(a * 0.8 + i) * 20;
    const r = 120 + (i % 4) * 50;
    const cx = x + Math.sin(a * 0.5 + i * 2) * 30, cor = ["#ddd4c8", "#cdc3b7", "#e8e0d3", "#c2b8ad"][i % 4];
    els.push(
      <g key={i} opacity={0.88}>
        {[[-0.55, 0.1, 0.62], [0.5, 0.05, 0.7], [0, -0.25, 0.8], [0, 0.15, 1]].map(([dx, dy, rr], j) => (
          <circle key={j} cx={cx + dx * r} cy={y + dy * r} r={r * rr} fill={cor} stroke={T} strokeWidth={3} />
        ))}
        <path d={`M${cx - r * 0.5} ${y - r * 0.15} q${r * 0.3} ${-r * 0.35} ${r * 0.7} ${-r * 0.1}`} fill="none" stroke="#efe8dc" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
      </g>,
    );
  }
  return <g opacity={Math.min(1, k * 1.6)}>{els}</g>;
};

/** carta virada (H4): número em cima; dourada = a 5ª, bonita; sombra treme embaixo */
export const CartaSer: React.FC<{ n: number; dourada?: boolean; a?: number; vira?: number }> = ({ n, dourada, a = 0, vira = 0 }) => {
  const w = 230, h = 340;
  const tr = dourada ? Math.sin(a * 30) * 6 : 0;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={tr * 2 + 30} cy={h / 2 + 34} rx={w * 0.62} ry={22} fill="#000" opacity={dourada ? 0.75 : 0.4} transform={dourada ? `skewX(${tr * 3})` : undefined} />
      {dourada && <Brilho cx={0} cy={0} rx={w * 1.2} ry={h * 1.0} cor="#ffe39a" op={0.85} />}
      <g transform={`scale(${Math.cos(vira * Math.PI) || 0.001} 1)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={dourada ? "#f3d27a" : "#3f3a52"} stroke={T} strokeWidth={6} />
        <rect x={-w / 2 + 18} y={-h / 2 + 18} width={w - 36} height={h - 36} rx={10} fill="none" stroke={dourada ? "#fffaf0" : "#8a83a6"} strokeWidth={4} />
        <text x={0} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={150} fill={dourada ? COR.tinta : "#cfc8e6"}>{n}</text>
        <text x={0} y={h / 2 - 44} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={dourada ? COR.verm : "#8a83a6"}>?</text>
      </g>
    </g>
  );
};

/** mão de luz (Dn 10:10) */
export const MaoLuz: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <g opacity={k} strokeLinejoin="round">
    <Brilho cx={0} cy={0} rx={160} ry={160} cor="#fff3c4" op={0.9} />
    <path d="M-60 -20 C-40 -40 0 -46 40 -40 L90 -44 C100 -40 100 -30 90 -28 L50 -24 L96 -22 C106 -18 106 -8 96 -6 L52 -6 L92 0 C102 4 100 14 90 14 L50 12 L80 22 C90 26 86 36 76 36 C40 30 0 36 -30 30 C-50 26 -66 10 -60 -20 Z" fill="#fffaf0" stroke={T} strokeWidth={4} />
  </g>
);
