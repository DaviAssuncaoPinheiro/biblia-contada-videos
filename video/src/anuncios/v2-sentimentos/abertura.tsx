// Anúncio V2 — ABERTURA (0 → T_PRODUTO ≈ 4,8 s), estilo mascote. H1 Jesus aponta os passarinhos · os passarinhos de perto
// · H2 "Tá em Mateus seis." Jesus ensinando no monte + carimbo MT 6:26-28. Tempos em episodios/anuncio-v2-sentimentos/decupagem.md.
import React from "react";
import { Ps } from "../../episodios/14-trombetas-nao-sao-o-fim/comum";
import { JESUS2, MARIA2, PEDRO2 } from "../../estilo/v2/pessoa2";
import { Morro2, Nuvem2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Quadro } from "../../stories/01-site/comum";
import { COR } from "../../estilo/tintaPapel";
import { T, w, ir, c01, mix, hs, gesto, pulinho, Easing, T_PRODUTO } from "./comum";
import type { Plano, Pt } from "./comum";
import { Passarinho, CORES_PASSARINHO, Notinha, Lirio, Carimbo } from "./elenco";

// ================================================================== TEMPOS
const tOlhando = w("H1", "olhando"), tPassarinhos = w("H1", "passarinhos");
const P1 = tOlhando - 0.05;
const P2 = T.H2 - 0.05, tSeis = w("H2", "seis");
export const FIM_LETREIRO = P2;

// ================================================================== CENÁRIO
/** céu vertical de dia (degradê suave do v2) + manchas claras */
const Ceu: React.FC<{ id: string; tipo?: "dia" | "dourado" }> = ({ id, tipo = "dia" }) => {
  const [c0, c1, c2] = tipo === "dia" ? ["#8fc3df", "#cfe5e6", "#fbefcf"] : ["#f3cf7c", "#fbe4ad", "#fff4d8"];
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c0} /><stop offset="0.6" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
      <rect x={-400} y={-400} width={1880} height={2720} fill={`url(#${id})`} />
      <ellipse cx={300} cy={520} rx={420} ry={120} fill="#fff" opacity={0.3} filter="url(#nev2)" />
      <ellipse cx={860} cy={980} rx={380} ry={110} fill="#fff" opacity={0.26} filter="url(#nev2)" />
    </g>
  );
};
const Nuvens: React.FC<{ a: number; y0?: number }> = ({ a, y0 = 0 }) => (
  <g>
    <Nuvem2 x={140 + a * 12} y={620 + y0} s={1.5} />
    <Nuvem2 x={930 - a * 9} y={820 + y0} s={1.15} espelha />
    <Nuvem2 x={520 + a * 6} y={300 + y0} s={0.9} op={0.85} />
  </g>
);
/** morros verdes do Sermão (vertical) */
const Morros: React.FC<{ y?: number; id: string }> = ({ y = 1320, id }) => (
  <g>
    <Morro2 longe d={`M-300 ${y + 40} C-60 ${y - 140} 260 ${y - 120} 520 ${y - 30} C760 ${y - 170} 1040 ${y - 140} 1380 ${y + 20} L1380 2300 L-300 2300 Z`} cor="#b8cf98" />
    <Morro2 id={id} d={`M-300 ${y + 170} C40 ${y + 60} 340 ${y + 70} 620 ${y + 140} C860 ${y + 80} 1100 ${y + 90} 1380 ${y + 150} L1380 2300 L-300 2300 Z`} cor="#9dbb7c" />
  </g>
);
/** bando voando: x vai de x0 a x1 entre t0 e t1 (s = escala); sobe e desce em onda */
const Bando: React.FC<{ a: number; t0: number; t1: number; aves: { x0: number; x1: number; y: number; s: number; cor: number; fase: number }[]; esp?: boolean }> = ({ a, t0, t1, aves, esp }) => (
  <g>
    {aves.map((b, i) => {
      const u = (a - t0) / (t1 - t0);
      const x = mix(b.x0, b.x1, u), y = b.y + Math.sin(a * 3.2 + b.fase) * 16;
      const [cor, bar] = CORES_PASSARINHO[b.cor % CORES_PASSARINHO.length];
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${-8 + Math.cos(a * 3.2 + b.fase) * 6}) scale(${esp ? -b.s : b.s} ${b.s})`}>
          <Passarinho a={a} cor={cor} barriga={bar} voo={2.6 + i * 0.3} fase={b.fase} />
        </g>
      );
    })}
  </g>
);

/** letreiro do laço aberto: "JESUS E A / ANSIEDADE" (no quadro 0 já inteiro) */
export const LetreiroAnsiedade: React.FC<{ a: number }> = ({ a }) => {
  const sai = Easing.in(Easing.cubic)(c01((a - (FIM_LETREIRO - 0.25)) / 0.25));
  if (sai >= 1) return null;
  const k2 = 1 + 0.06 * pulinho(a, w("H1", "ansiedade") - 0.04, 0.3);
  return (
    <g transform={`translate(0 ${-420 * sai})`}>
      <Quadro x={540} y={432} rot={-2 + Math.sin(a * 1.4) * 0.5} k={1} larg={560} pad={26} linhas={[
        { t: "JESUS E A", tam: 64 },
        { t: "ANSIEDADE", tam: 112, cor: COR.verm, k: k2 },
      ]} />
    </g>
  );
};

// ================================================================== PLANOS
const LIRIOS_FRENTE: [number, number, number, number, string, string][] = [
  // x, base y, altura, escala, cor, miolo
  [700, 1990, 330, 1.45, "#fbf3ff", "#c7b3f0"], [860, 2010, 420, 1.6, "#fff7ea", "#f2c4b8"], [1010, 1980, 300, 1.4, "#fbf3ff", "#c7b3f0"],
  [40, 2000, 300, 1.4, "#fff7ea", "#f2c4b8"],
];

/** H1 · QUADRO 0: Jesus em close apontando os passarinhos no céu */
const PL0: Plano = {
  de: 0,
  cam: (a) => [ir(a, 0, P1, 1.04, 1.1, (x) => x), 540, 1010],
  cena: (a) => {
    const aponta: Pt = [128 + 6 * Math.sin(a * 2.2), -322 - 8 * Math.sin(a * 1.6)];
    return (
      <g>
        <Ceu id="v2c0" />
        <Sol2 x={960} y={590} r={56} />
        <Nuvens a={a} />
        <Morros id="v2m0" y={1420} />
        <Bando a={a} t0={-0.9} t1={2.4} aves={[
          { x0: 560, x1: 1080, y: 860, s: 1.7, cor: 0, fase: 0 },
          { x0: 700, x1: 1160, y: 720, s: 1.35, cor: 1, fase: 1.3 },
          { x0: 470, x1: 960, y: 1010, s: 1.1, cor: 2, fase: 2.4 },
        ]} />
        <Ps a={a} x={320} y={2000} s={2.9} id="v2j0" {...JESUS2} expr="calmo" vira={0.55} incl={-7} dedoD maoD={aponta} maoE={[-58, -150]} />
        {LIRIOS_FRENTE.map(([x, y, h, s, c, m], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><Lirio a={a} h={h / s} cor={c} miolo={m} fase={i * 1.7} /></g>)}
      </g>
    );
  },
  hud: (a) => <LetreiroAnsiedade a={a} />,
};

/** H1 · "olhando pros passarinhos": os passarinhos de perto, o da frente dá uma pirueta e pia */
const PL1: Plano = {
  de: P1,
  cam: (a) => [ir(a, P1, P2, 1.0, 1.06), 540, 1020],
  cena: (a) => {
    const u = (a - P1) / (P2 - P1);
    const giro = 360 * Easing.inOut(Easing.cubic)(c01((a - (tPassarinhos - 0.08)) / 0.5));
    const xL = mix(260, 700, u), yL = 1030 + Math.sin(a * 3) * 22 - 80 * pulinho(a, tPassarinhos - 0.08, 0.5);
    const kNota = gesto(a, tPassarinhos + 0.1, 0.3) * (1 - c01((a - (tPassarinhos + 0.7)) / 0.3));
    return (
      <g>
        <Ceu id="v2c1" />
        <Sol2 x={900} y={560} r={84} />
        <g transform={`translate(${-(a - P1) * 60} 0)`}><Nuvem2 x={200} y={700} s={2.2} /><Nuvem2 x={1000} y={1300} s={1.8} espelha /><Nuvem2 x={620} y={1640} s={2.4} op={0.9} /></g>
        <Bando a={a} t0={P1} t1={P2} aves={[
          { x0: 120, x1: 430, y: 760, s: 1.35, cor: 1, fase: 0.7 },
          { x0: 40, x1: 330, y: 1300, s: 1.15, cor: 2, fase: 2.1 },
        ]} />
        <g transform={`translate(${xL} ${yL}) rotate(${-6 + giro}) scale(2.4)`}>
          <Passarinho a={a} voo={2.4} bico={pulinho(a, tPassarinhos + 0.05, 0.35)} />
        </g>
        <g transform={`translate(${xL + 190} ${yL - 150 - 60 * kNota})`}><Notinha k={kNota * 1.6} rot={12} /></g>
      </g>
    );
  },
  hud: (a) => <LetreiroAnsiedade a={a} />,
};

/** H2 · "Tá em Mateus seis.": Jesus ensinando no alto do monte; carimbo MT 6:26-28 */
const PL2: Plano = {
  de: P2,
  cam: (a) => [ir(a, P2, T_PRODUTO, 1.0, 1.08), 540, 1180],
  cena: (a) => {
    const fala = Math.sin(a * 2.4);
    return (
      <g>
        <Ceu id="v2c2" />
        <Sol2 x={180} y={760} r={60} halo={0.8} />
        <Nuvens a={a} y0={120} />
        <Bando a={a} t0={P2 - 0.4} t1={T_PRODUTO + 0.4} aves={[
          { x0: 1100, x1: 640, y: 860, s: 0.8, cor: 0, fase: 0.3 },
          { x0: 1180, x1: 740, y: 780, s: 0.65, cor: 3, fase: 1.9 },
          { x0: 1240, x1: 820, y: 900, s: 0.6, cor: 1, fase: 2.9 },
        ]} esp />
        <Morro2 d="M-300 1500 C60 1460 300 1230 540 1220 C780 1230 1020 1460 1380 1500 L1380 2400 L-300 2400 Z" cor="#a7c585" />
        <Tufos pts={[[300, 1380, 1.2], [760, 1370, 1.2], [180, 1520, 1.4], [920, 1530, 1.4]]} />
        <Ps a={a} x={540} y={1290} s={1.5} id="v2j2" {...JESUS2} expr={fala > 0.2 ? "sorri" : "calmo"} vira={0} maoE={[-104 - 10 * fala, -196]} maoD={[104 + 10 * fala, -190]} />
        <Ps a={a + 1.3} x={170} y={2010} s={1.35} id="v2p2" {...PEDRO2} expr="calmo" vira={0.6} incl={-5} />
        <Ps a={a + 2.1} x={920} y={2030} s={1.35} id="v2m2" {...MARIA2} expr="calmo" vira={-0.6} incl={5} />
      </g>
    );
  },
  hud: (a) => <g transform="translate(540 470)"><Carimbo a={a} t={tSeis} texto="MT 6:26-28" tam={92} /></g>,
};

export const PLANOS_ABERTURA: Plano[] = [PL0, PL1, PL2];
export { hs };
