// Ep. 18 — PARTE 4: "DENTRO, a paz de Deus guardava a mente dele." O mergulho na cabeça do Paulo (CasteloMente) e o
// INTERIOR da mente: castelo com o PORTÃO no MESMO lugar/tamanho da porta da cela do plano "FORA", e a SentinelaLuz
// na mesma posição/pose do soldado (paralelo visual). Nuvenzinhas de ansiedade tentam entrar e quicam no escudo.
import React from "react";
import { Easing } from "remotion";
import { Pt } from "../../estilo/v2/base";
import { amassa, arco, SS } from "../../estilo/dinamica";
import { COR } from "../../estilo/tintaPapel";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { CASTELO, CasteloMente, NuvemAnsiedade, SentinelaLuz } from "./elenco";
import { c01 } from "./extra4_cela";

const L = "#3b2416";
const st = (sw = 4) => ({ stroke: L, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

/** composição espelhada FORA/DENTRO: pés do guarda, porta (x0..x1, topo) — em tela */
export const ESPELHO = { pe: [1180, 962] as Pt, porta: { x0: 974, x1: 1386, topo: 150 }, solS: 1.42, sentS: 1.72 } as const;
/** centro e raio da janela da mente (tela) */
export const JAN = { c: [960, 520] as Pt, r: 610 };

/** um ataque de nuvem: chega em `hit` vindo de `de`, quica e sai voando para `sai` */
export type Ataque = { hit: number; de: Pt; sai: Pt; y: number; s?: number; seed?: number };

const Torre: React.FC<{ x: number; a: number; w?: number; topo?: number }> = ({ x, a, w = 190, topo = 300 }) => (
  <g>
    <rect x={x - w / 2} y={topo} width={w} height={962 - topo} fill="#e3d4b4" {...st(5)} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${x - w / 2} ${topo + 70 + i * 74} L${x + w / 2} ${topo + 70 + i * 74} M${x - w / 2 + 40 + (i % 2) * 50} ${topo + 70 + i * 74} L${x - w / 2 + 40 + (i % 2) * 50} ${topo + 144 + i * 74}`} stroke={L} strokeWidth={2.6} opacity={0.3} />)}
    <path d={`M${x - w / 2 - 22} ${topo} L${x} ${topo - 190} L${x + w / 2 + 22} ${topo} Z`} fill="#c96a52" {...st(5)} />
    <path d={`M${x - 30} ${topo - 120} L${x - 10} ${topo - 20}`} stroke="#e48d74" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    <path d={`M${x} ${topo - 190} L${x} ${topo - 270}`} {...st(5)} />
    <path d={`M${x} ${topo - 268} C${x + 30} ${topo - 278 + 8 * Math.sin(a * 5 + x)} ${x + 50} ${topo - 250 + 6 * Math.sin(a * 5 + x + 1)} ${x + 74} ${topo - 258 + 8 * Math.sin(a * 5 + x + 2)} L${x + 70} ${topo - 218} C${x + 46} ${topo - 212} ${x + 26} ${topo - 230} ${x} ${topo - 226} Z`} fill="#edbd4f" {...st(4)} />
    <rect x={x - 18} y={topo + 60} width={36} height={56} rx={18} fill="#6b4a3a" {...st(3.4)} />
  </g>
);

/** o interior da mente (desenho para a tela inteira; a janela redonda recorta) */
export const InteriorMente: React.FC<{ a: number; ataques?: Ataque[]; firme?: number; luz?: number; borda?: boolean }> = ({ a, ataques = [], firme = 0, luz = 1, borda = true }) => {
  const { pe, porta } = ESPELHO;
  const cx = (porta.x0 + porta.x1) / 2, rA = (porta.x1 - porta.x0) / 2, yA = porta.topo + rA;
  const arcoP = `M${porta.x0} 962 L${porta.x0} ${yA} A${rA} ${rA} 0 0 1 ${porta.x1} ${yA} L${porta.x1} 962 Z`;
  const [jx, jy] = JAN.c;
  return (
    <g>
      <defs>
        <clipPath id="jan4"><circle cx={jx} cy={jy} r={JAN.r} /></clipPath>
        <linearGradient id="ceu4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dccff0" /><stop offset="0.7" stopColor="#fbefda" /></linearGradient>
        <clipPath id="arco4"><path d={arcoP} /></clipPath>
      </defs>
      <g clipPath="url(#jan4)">
        <rect x={-100} y={-100} width={2120} height={1280} fill="url(#ceu4)" />
        <Brilho cx={pe[0]} cy={pe[1] - 360} rx={760} ry={620} cor="#fff4cf" op={0.75 * luz} />
        {[[520, 230, 1], [1580, 170, 0.8], [880, 120, 0.7]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x + 14 * Math.sin(a * 0.4 + i)} ${y}) scale(${s})`}>
            <path d="M-90 20 C-110 -10 -70 -40 -40 -26 C-30 -60 30 -66 44 -30 C80 -44 112 -10 90 20 Z" fill="#fffaf0" {...st(4)} opacity={0.9} />
          </g>
        ))}
        {/* morros */}
        <path d="M-100 780 C200 700 500 740 760 720 C1100 690 1500 700 2020 760 L2020 1200 L-100 1200 Z" fill="#b7d39a" {...st(5)} />
        {/* muralha */}
        <path d={`M200 962 L200 420 ${Array.from({ length: 14 }, (_, i) => `L${200 + i * 110} 420 L${200 + i * 110} 380 L${255 + i * 110} 380 L${255 + i * 110} 420`).join(" ")} L1740 420 L1740 962 Z`} fill="#efe3c8" {...st(5)} />
        {Array.from({ length: 7 }, (_, r) => Array.from({ length: 12 }, (_, i) => {
          const x = 230 + i * 130 + (r % 2) * 65, y = 470 + r * 72;
          return <path key={`${r}-${i}`} d={`M${x} ${y} l70 0`} stroke={L} strokeWidth={2.6} opacity={0.25} />;
        }))}
        <Torre x={600} a={a} w={170} />
        <Torre x={1520} a={a} w={150} topo={300} />
        {/* portão (espelha a porta da cela): vão escuro em arco + portas de madeira com ferragens */}
        <path d={`M${porta.x0 - 34} 962 L${porta.x0 - 34} ${yA} A${rA + 34} ${rA + 34} 0 0 1 ${porta.x1 + 34} ${yA} L${porta.x1 + 34} 962 Z`} fill="#d9c8a6" {...st(5)} />
        <path d={arcoP} fill="#9a6a44" {...st(5)} />
        <g clipPath="url(#arco4)">
          {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${porta.x0 + ((i + 1) * (porta.x1 - porta.x0)) / 6} ${porta.topo} L${porta.x0 + ((i + 1) * (porta.x1 - porta.x0)) / 6} 962`} stroke={L} strokeWidth={3} opacity={0.5} />)}
          {[0.36, 0.62, 0.88].map((k) => {
            const y = porta.topo + (962 - porta.topo) * k;
            return (
              <g key={k}>
                <rect x={porta.x0 - 10} y={y} width={porta.x1 - porta.x0 + 20} height={28} rx={4} fill="#5e5a64" {...st(3)} />
                {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={porta.x0 + 24 + i * ((porta.x1 - porta.x0 - 48) / 6)} cy={y + 14} r={5} fill="#8a8590" stroke={L} strokeWidth={2} />)}
              </g>
            );
          })}
          <path d={`M${cx} ${porta.topo} L${cx} 962`} stroke={L} strokeWidth={5} />
        </g>
        {/* chão de terra na frente do portão */}
        <path d={`M-100 940 C400 930 800 950 ${cx} 948 C1500 944 1800 936 2020 946 L2020 1200 L-100 1200 Z`} fill="#9cc07c" {...st(5)} />
        <path d={`M${cx - 260} 948 C${cx - 300} 1000 ${cx - 340} 1100 ${cx - 380} 1200 L${cx + 380} 1200 C${cx + 340} 1100 ${cx + 300} 1000 ${cx + 260} 948 Z`} fill="#e2cfa6" {...st(4)} />
        {/* a sentinela de luz: mesma posição e altura do soldado */}
        <g transform={`translate(${pe[0]} ${pe[1]}) scale(${ESPELHO.sentS})`}><SentinelaLuz id="sent4" a={a} k={luz} firme={firme} /></g>
        {/* nuvens de ansiedade atacando */}
        {ataques.map((at, i) => {
          const t0 = at.hit - 0.6, t1 = at.hit + 0.75;
          if (a < t0 || a > t1) return null;
          const alvo: Pt = [pe[0] - 238, at.y];
          let x: number, y: number, r: number, ss: [number, number] = [1, 1];
          const bateu = a >= at.hit;
          if (!bateu) {
            [x, y] = arco(a, t0, at.hit, at.de, alvo, 60, Easing.in(Easing.quad));
            r = 6 * Math.sin(a * 9 + i);
          } else {
            [x, y] = arco(a, at.hit, t1, alvo, at.sai, 170, Easing.out(Easing.quad));
            r = -400 * (a - at.hit);
            const sq = amassa(a, [at.hit], 0.3, 0.3);
            ss = [sq[1], sq[0]];
          }
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <SS s={ss}><NuvemAnsiedade s={at.s ?? 1.25} a={a} seed={at.seed ?? i + 2} cara={bateu ? "tonta" : "brava"} /></SS>
            </g>
          );
        })}
        {ataques.map((at, i) => <Impacto key={`i${i}`} a={a} de={at.hit} x={pe[0] - 180} y={at.y} r={70} n={9} />)}
      </g>
      {/* a borda: pele da cabeça em volta da janela */}
      {borda && (
        <g>
          <path d={`M-100 -100 L2020 -100 L2020 1180 L-100 1180 Z M${jx - JAN.r - 14} ${jy} A${JAN.r + 14} ${JAN.r + 14} 0 1 0 ${jx + JAN.r + 14} ${jy} A${JAN.r + 14} ${JAN.r + 14} 0 1 0 ${jx - JAN.r - 14} ${jy} Z`} fill="#ecbd96" fillRule="evenodd" />
          <circle cx={jx} cy={jy} r={JAN.r + 14} fill="none" stroke="#f2c9a6" strokeWidth={24} />
          <circle cx={jx} cy={jy} r={JAN.r} fill="none" stroke={L} strokeWidth={6} strokeDasharray="26 16" />
          <circle cx={jx} cy={jy} r={JAN.r + 26} fill="none" stroke={L} strokeWidth={5} />
          <path d="M1560 1180 C1620 1080 1720 990 1860 960 C1900 990 1960 1010 2020 1010 L2020 1180 Z" fill="#cfc8bc" {...st(5)} />
          <path d="M1700 1100 q30 -30 70 -40 M1800 1140 q20 -30 60 -46" stroke={L} strokeWidth={3} opacity={0.4} fill="none" />
          <ellipse cx={1800} cy={860} rx={60} ry={30} fill="#eda79c" opacity={0.5} />
        </g>
      )}
    </g>
  );
};

/** "FORA": parede de pedra da cela com a porta pesada no MESMO lugar/tamanho do portão da mente (o soldado fica na frente) */
export const PortaFora: React.FC<{ a: number }> = ({ a }) => {
  const { porta } = ESPELHO, chao = 928;
  const w = porta.x1 - porta.x0;
  const blocos: React.ReactNode[] = [];
  for (let r = 0; r < 14; r++) {
    const y = -20 + r * 74; if (y >= chao) break;
    let x = -60 - (r % 2) * 80, i = 0;
    while (x < 1980) {
      const bw = 150 + (((i * 37 + r * 53) % 7) / 7) * 70;
      blocos.push(<rect key={`${r}-${i}`} x={x + 4} y={y + 4} width={bw - 8} height={Math.min(66, chao - y - 4)} rx={9} fill={(i + r) % 3 ? "#ab9a80" : "#a3917a"} stroke={L} strokeWidth={2.8} />);
      x += bw; i++;
    }
  }
  return (
    <g>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#8f7f6a" />
      <g filter="url(#t2)">{blocos}</g>
      <g filter="url(#t2)">
        {/* batente de pedra */}
        <path d={`M${porta.x0 - 46} ${chao} L${porta.x0 - 46} ${porta.topo - 46} L${porta.x1 + 46} ${porta.topo - 46} L${porta.x1 + 46} ${chao} L${porta.x1} ${chao} L${porta.x1} ${porta.topo} L${porta.x0} ${porta.topo} L${porta.x0} ${chao} Z`} fill="#c2b294" {...st(5)} />
        {/* porta */}
        <rect x={porta.x0} y={porta.topo} width={w} height={chao - porta.topo} fill="#8f6240" {...st(5)} />
        {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${porta.x0 + ((i + 1) * w) / 5} ${porta.topo} L${porta.x0 + ((i + 1) * w) / 5} ${chao}`} stroke={L} strokeWidth={3} opacity={0.5} />)}
        {[0.36, 0.62, 0.88].map((k) => {
          const y = porta.topo + (chao - porta.topo) * k;
          return (
            <g key={k}>
              <rect x={porta.x0 - 10} y={y} width={w + 20} height={28} rx={4} fill="#5e5a64" {...st(3)} />
              {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={porta.x0 + 24 + i * ((w - 48) / 6)} cy={y + 14} r={5} fill="#8a8590" stroke={L} strokeWidth={2} />)}
            </g>
          );
        })}
        <rect x={porta.x0 + w / 2 - 80} y={porta.topo + 60} width={160} height={110} rx={8} fill="#2a2228" {...st(4)} />
        {[-40, 0, 40].map((dx) => <path key={dx} d={`M${porta.x0 + w / 2 + dx} ${porta.topo + 60} L${porta.x0 + w / 2 + dx} ${porta.topo + 170}`} stroke="#6f6a72" strokeWidth={9} />)}
        {/* chão de lajes */}
        <path d={`M-60 ${chao} L1980 ${chao} L1980 1140 L-60 1140 Z`} fill="#a99c86" {...st(5)} />
        {[-700, -350, 0, 350, 700, 1050].map((dx) => <path key={dx} d={`M${960 + dx * 0.6} ${chao} L${960 + dx * 1.6} 1100`} stroke={L} strokeWidth={2.6} opacity={0.4} />)}
        <path d={`M-60 1010 L1980 1010`} stroke={L} strokeWidth={2.6} opacity={0.35} />
      </g>
      {/* luz da janelinha (fora de quadro, à esquerda) */}
      <g style={{ mixBlendMode: "screen" }}>
        <path d="M-200 -100 L420 -100 L1000 1140 L180 1140 Z" fill="#ffe2a0" opacity={0.18 + 0.03 * Math.sin(a * 1.4)} filter="url(#bri2)" />
      </g>
      <rect x={-60} y={-60} width={2040} height={1200} fill="url(#vinF)" />
      <defs>
        <radialGradient id="vinF" cx="0.6" cy="0.5" r="0.8"><stop offset="0.5" stopColor="#1e1520" stopOpacity={0} /><stop offset="1" stopColor="#1e1520" stopOpacity={0.5} /></radialGradient>
      </defs>
    </g>
  );
};

/**
 * Mergulho: a cabeça do Paulo de perfil (CasteloMente) abre a janela (k) e a câmera entra (z 1 → 2,19);
 * o interior aparece por dentro (fade) e assume a tela. z ≥ 2,19 = só o interior.
 */
export const MenteMergulho: React.FC<{ a: number; k: number; z: number; ataques?: Ataque[]; firme?: number; luz?: number }> = ({ a, k, z, ataques, firme, luz = 1 }) => {
  const s0 = (JAN.r / CASTELO.raio) / 2.19; // escala da cabeça para a janela bater com o interior em z = 2,19
  const sH = s0 * z, sI = z / 2.19;
  const fade = c01((z - 1.5) / 0.6);
  const [jx, jy] = JAN.c;
  return (
    <g>
      {fade < 1 && (
        <g transform={`translate(${jx} ${jy}) scale(${sH}) translate(${-CASTELO.janela[0]} ${-CASTELO.janela[1]})`}>
          <CasteloMente id="cm4" a={a} k={k} porta={0} sentinela luz={luz} />
        </g>
      )}
      {fade > 0 && (
        <g opacity={fade} transform={`translate(${jx} ${jy}) scale(${sI}) translate(${-jx} ${-jy})`}>
          <InteriorMente a={a} ataques={ataques} firme={firme} luz={luz} borda={z >= 2.15} />
        </g>
      )}
      {fade > 0 && fade < 1 && <circle cx={jx} cy={jy} r={JAN.r * sI} fill="none" stroke={L} strokeWidth={6} strokeDasharray="26 16" opacity={fade} />}
    </g>
  );
};
void COR;
