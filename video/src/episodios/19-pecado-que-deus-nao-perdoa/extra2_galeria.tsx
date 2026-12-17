// PARTE 2 do ep. 19 — a GALERIA DOS PERDOADOS (I1b): uma parede com 3 quadros (Pedro, Paulo, Davi).
// Cada quadro é uma cena viva de 1920×1080 encolhida dentro da moldura; a câmera entra no quadro (zoom 3,5 = tela cheia),
// a cena acontece, a câmera recua e o carimbo PERDOADO bate na moldura — cada vez MAIOR. No fim os três ficam na parede.
//  Mural {a, cinza?}           a parede inteira (svg 1920×1080). QUADROS = centros/tamanho. CAM_QUADRO(i) = câmera de tela cheia.
//  CenaPedro/CenaPaulo/CenaDavi {a, id}   as cenas (coordenadas de tela 1920×1080)
//  G = instantes da fala (I1b)
import React from "react";
import { Easing } from "remotion";
import { COR } from "../../estilo/tintaPapel";
import { amassa, QuadroImpacto } from "../../estilo/dinamica";
import { Caminho2, Casa2, Estrelas2, Fogueira2, Lua2, Morro2, Muralha2, Nuvem2, Palmeira2, Pedra2, Tufos, Vila2 } from "../../estilo/v2/cenario2";
import { PEDRO2, Pessoa2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Cam3, Em, Impacto, mola, pisca, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { Corrente, Davi, MAE18, Paulo, PessoaSentada, RaioLuz, TIAGO18 } from "../18-ansiedade-falta-de-fe/elenco";
import { CarimboMao, MarcaCarimbo, VERDE } from "./elenco";
import { CartaPrisao, carimbada, Confete19, Galo, Halo19, Lampada, Moldura, Placa, Rotulo } from "./extra2_pecas";
import { palavra, T } from "./tempos";

type Pt = [number, number];
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
const w = (b: string, t: string, n = 1) => { try { return palavra(b, t, n); } catch { return T[b]; } };

export const G = {
  pedro: w("I1b", "Pedro"), negou: w("I1b", "negou"), jesus: w("I1b", "Jesus"), perd1: w("I1b", "perdoado", 1),
  paulo: w("I1b", "Paulo"), perseguia: w("I1b", "perseguia"), cristaos: w("I1b", "cristãos"), perd2: w("I1b", "perdoado", 2),
  davi: w("I1b", "Davi"), adulterio: w("I1b", "adultério"), assassinato: w("I1b", "assassinato"), perd3: w("I1b", "perdoado", 3),
};
/** instantes derivados (eventos visuais) */
export const NEGA = [G.negou, G.negou + 0.3, G.negou + 0.6];
export const CANTA = G.jesus + 0.42;
export const LUZ_PAULO = G.perd2 - 0.48;

// ================================================================== parede
export const QW = 560, QH = 315;
export const QUADROS: Pt[] = [[330, 540], [960, 540], [1590, 540]];
export const TAM_MARCA = [0.5, 0.72, 1.06];
export const T_MARCA = [G.perd1, G.perd2, G.perd3];
const NOMES = ["PEDRO", "PAULO", "DAVI"];
/** câmera que enche a tela com o quadro i */
export const CAM_QUADRO = (i: number, z = 3.5): Cam3 => [z, QUADROS[i][0], QUADROS[i][1]];

const Parede: React.FC = () => (
  <g>
    <rect x={-40} y={-40} width={2000} height={1160} fill="#efe2c6" />
    {Array.from({ length: 32 }, (_, i) => <rect key={i} x={i * 64 + 18} y={0} width={24} height={812} fill="#e3d1ac" opacity={0.55} />)}
    <rect x={-40} y={0} width={2000} height={26} fill="#d9c49a" />
    <path d="M-40 26 L1960 26" stroke={COR.tinta} strokeWidth={4} opacity={0.6} />
    {/* lambri */}
    <rect x={-40} y={812} width={2000} height={300} fill="#b98d5e" stroke={COR.tinta} strokeWidth={5} />
    <rect x={-40} y={800} width={2000} height={24} fill="#a27548" stroke={COR.tinta} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={20 + i * 280} y={852} width={236} height={200} rx={6} fill="none" stroke="#8d6440" strokeWidth={5} />)}
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${30 + i * 280} 862 L${246 + i * 280} 862`} stroke="#d3a876" strokeWidth={4} opacity={0.7} />)}
  </g>
);

/** quadro ainda não revelado: papel com "?" */
const Vazio: React.FC = () => (
  <g>
    <rect x={-QW / 2} y={-QH / 2} width={QW} height={QH} fill="#e9dcc0" />
    <text x={0} y={70} fontFamily="Lon" fontSize={200} fill={COR.tinta} opacity={0.22} textAnchor="middle">?</text>
  </g>
);

const CENAS = [(a: number, id: string) => <CenaPedro a={a} id={id} />, (a: number, id: string) => <CenaPaulo a={a} id={id} />, (a: number, id: string) => <CenaDavi a={a} id={id} />];
const INICIO = [G.pedro - 0.2, G.paulo - 0.2, G.davi - 0.2];

/** a parede com os 3 quadros, marcas e carimbos (svg 1920×1080). `so` = desenha só o conteúdo do quadro i (economia no zoom). */
export const Mural: React.FC<{ a: number; id?: string; so?: number }> = ({ a, id = "mu", so }) => (
  <g>
    <Parede />
    {QUADROS.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y - QH / 2 - 70})`}><Lampada id={`${id}l${i}`} k={0.7} alto={420} /></g>)}
    {QUADROS.map(([x, y], i) => (
      <g key={i}>
        <rect x={x - QW / 2 + 14} y={y - QH / 2 + 18} width={QW + 40} height={QH + 40} fill="#000" opacity={0.13} />
        <g transform={`translate(${x} ${y})`}>
          <defs><clipPath id={`${id}c${i}`}><rect x={-QW / 2} y={-QH / 2} width={QW} height={QH} /></clipPath></defs>
          <g clipPath={`url(#${id}c${i})`}>
            {a >= INICIO[i] && (so === undefined || so === i)
              ? <g transform={`translate(${-QW / 2} ${-QH / 2}) scale(${QW / 1920})`}>{CENAS[i](a, `${id}${i}`)}</g>
              : <Vazio />}
          </g>
          <Moldura w={QW} h={QH} />
        </g>
        <g transform={`translate(${x} ${y + QH / 2 + 74})`}><Placa texto={NOMES[i]} /></g>
      </g>
    ))}
    {/* marcas PERDOADO (cada vez maiores) */}
    {QUADROS.map(([x, y], i) => {
      const t = T_MARCA[i];
      if (a < t) return null;
      const k = 0.55 + 0.45 * k01(a, t, t + 0.09);
      return <g key={i} transform={`translate(${x} ${y + 8})`}><MarcaCarimbo texto="PERDOADO" cor={VERDE} k={k} tam={TAM_MARCA[i]} rot={i === 1 ? -6 : -9} /></g>;
    })}
    {/* carimbos de mão descendo/batendo */}
    {QUADROS.map(([x, y], i) => {
      const t = T_MARCA[i], s = 1.83 * TAM_MARCA[i];
      const off = carimbada(a, t, { alto: 200, chega: 0.4, longe: 1500 });
      if (off <= -1499) return null;
      const [sx, sy] = amassa(a, [t], 0.16, 0.28);
      return (
        <g key={i} transform={`translate(${x} ${y + 8 + off}) rotate(${i === 1 ? -6 : -9}) scale(${(s * sx).toFixed(3)} ${(s * sy).toFixed(3)})`} filter="url(#t2)">
          <CarimboMao />
        </g>
      );
    })}
    {QUADROS.map(([x, y], i) => (
      <g key={i}>
        <Impacto a={a} de={T_MARCA[i] + 0.02} x={x} y={y} r={170 + i * 90} n={12} />
        <QuadroImpacto a={a} t={T_MARCA[i]} x={x} y={y + 8} r={150 + 90 * i} />
      </g>
    ))}
    <Confete19 a={a} t={G.perd3 + 0.04} x={QUADROS[2][0]} y={QUADROS[2][1]} w={700} n={34} seed={7} />
    <Confete19 a={a} t={G.perd2 + 0.04} x={QUADROS[1][0]} y={QUADROS[1][1]} w={500} n={16} seed={4} />
  </g>
);

// ================================================================== PEDRO — pátio à noite, a fogueira, a serva aponta, o galo canta
const SERVA = { mulher: true, tunica: "#c98a5a", faixa: "#775638", cabeca: "veu" as const, cabecaCor: "#ead9b4", cabecaCor2: "#9b6a45", cabelo: "#3f2718", pele: "#d8a077" };
export const CenaPedro: React.FC<{ a: number; id: string }> = ({ a, id }) => {
  const ng = NEGA.findIndex((t, i) => a >= t && (i === 2 || a < NEGA[i + 1]));
  const negando = a >= NEGA[0] - 0.05 && a < NEGA[2] + 0.45;
  const chora = a >= CANTA + 0.08 && a < G.perd1 + 0.15;
  const perdoado = a >= G.perd1 + 0.15;
  const shake = negando ? 8 * Math.sin((a - NEGA[0]) * 30) * Math.exp(-2.4 * ((a - NEGA[0]) % 0.3)) : 0;
  const [sx, sy] = amassa(a, NEGA, 0.07, 0.25);
  const kc = a < CANTA ? 0 : a < CANTA + 0.55 ? 1 : Math.max(0, 1 - (a - CANTA - 0.55) / 0.2);
  const fl = 1 + 0.06 * Math.sin(a * 17) + 0.04 * Math.sin(a * 29);
  const pedroExpr = perdoado ? "sorri" : chora ? "chora" : negando ? "fala" : "espanto";
  const maoP: [Pt, Pt] = negando ? [[-100, -222], [100, -222]] : chora || perdoado ? [[-24, -196], [24, -196]] : [[36, -160], [84, -168]];
  return (
    <g>
      <defs><linearGradient id={`${id}ce`} x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#26305a" /><stop offset={1} stopColor="#4d5487" /></linearGradient></defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#${id}ce)`} />
      <Estrelas2 n={34} seed={8} y1={380} />
      <Lua2 x={1500} y={150} r={52} />
      {/* muro do pátio */}
      <path d="M0 412 L1920 412 L1920 862 L0 862 Z" fill="#8b87a6" stroke={COR.tinta} strokeWidth={4} />
      <path d={Array.from({ length: 6 }, (_, r) => `M0 ${488 + r * 76} L1920 ${488 + r * 76}`).join(" ") + " " + Array.from({ length: 6 }, (_, r) => Array.from({ length: 13 }, (_, c) => `M${c * 160 + (r % 2) * 80} ${412 + r * 76} l0 76`).join(" ")).join(" ")}
        stroke="#5f5b7c" strokeWidth={3} opacity={0.45} />
      <path d="M0 384 L1920 384 L1920 414 L0 414 Z" fill="#a9a5c2" stroke={COR.tinta} strokeWidth={4} />
      <path d="M250 862 L250 640 C250 540 470 540 470 640 L470 862 Z" fill="#3e3a58" stroke={COR.tinta} strokeWidth={4} />
      <path d="M0 862 L1920 862 L1920 1080 L0 1080 Z" fill="#706987" stroke={COR.tinta} strokeWidth={4} />
      <Tufos pts={[[160, 990], [1720, 1010], [1320, 1050]]} cor="#3e3a58" />
      {/* galo em cima do muro */}
      <g transform="translate(1690 386) scale(1.15)" filter="url(#t2)"><Galo a={a} canta={kc} /></g>
      {kc > 0 && (
        <g stroke={COR.tinta} strokeWidth={6} strokeLinecap="round" opacity={kc}>
          {[0, 1, 2].map((i) => { const r = 40 + ((a * 3 + i / 3) % 1) * 60; return <path key={i} d={`M${1612 - r} ${168 - r * 0.5} q${-14} ${r * 0.5} 0 ${r}`} fill="none" />; })}
        </g>
      )}
      {/* fogueira */}
      <g transform={`translate(1010 960) scale(${(2 - fl).toFixed(3)} ${fl.toFixed(3)}) translate(-1010 -960)`}><Fogueira2 x={1010} y={960} s={1.3} brilho={0.9} /></g>
      {/* serva apontando (olha pra esquerda) */}
      <g filter="url(#t2)">
        <Em x={1380} y={1000} s={1.5} espelho>
          <Pessoa2 id={`${id}sv`} {...SERVA} expr={a > CANTA ? "espanto" : "fala"} maoD={[108, -236 + Math.sin(a * 9) * 4]} maoE={[-60, -140]} dedoD vira={0.35} piscar={pisca(a, 5)} />
        </Em>
        <Em x={690} y={990} s={1.55}>
          <g transform={`scale(${sx.toFixed(3)} ${sy.toFixed(3)})`}>
            <PessoaSentada id={`${id}pd`} {...PEDRO2} assento="rocha" expr={pedroExpr} incl={shake + (chora ? 6 : 0)} vira={negando ? 0.5 : chora ? 0.25 : 0.35}
              maoE={maoP[0]} maoD={maoP[1]} lagrima={chora ? k01(a, CANTA, CANTA + 0.5) : perdoado ? 0.7 : 0} piscar={pisca(a, 2)} />
          </g>
        </Em>
      </g>
      {/* noite por cima, fogo esquentando */}
      <rect x={0} y={0} width={1920} height={1080} fill="#7f8cc4" opacity={0.3} style={{ mixBlendMode: "multiply" }} />
      <Halo19 id={`${id}fg`} x={1010} y={860} rx={640} ry={460} cor="#ffb35a" op={0.4 * fl + (perdoado ? 0.2 : 0)} />
      {/* NÃO CONHEÇO! ×3 */}
      {NEGA.map((t, i) => {
        if (a < t) return null;
        const k = mola(a, t, { damping: 10, stiffness: 300 });
        const pos: Pt[] = [[940, 470], [1020, 345], [1100, 220]];
        const cau: Pt[] = [[-230, 110], [-90, 90], [-90, 90]];
        return <Balao key={i} x={pos[i][0]} y={pos[i][1]} texto="NÃO CONHEÇO!" tam={50} k={k} cauda={cau[i]} rot={[-3, 2, -4][i]} cor={i === 2 ? COR.verm : COR.tinta} />;
      })}
      {ng >= 0 && <Impacto a={a} de={NEGA[ng]} x={940 + ng * 80} y={470 - ng * 125} r={90} n={8} />}
      {kc > 0 && <Rotulo a={a} t={CANTA} x={1560} y={150} texto="CÓCORICÓ!" tam={52} rot={-6} />}
    </g>
  );
};

// ================================================================== PAULO — estrada de Damasco; Saulo com cartas e correntes
export const CenaPaulo: React.FC<{ a: number; id: string }> = ({ a, id }) => {
  const kl = k01(a, LUZ_PAULO - 0.05, LUZ_PAULO + 0.12) * (0.5 - 0.22 * k01(a, G.perd2, G.perd2 + 0.5));
  const flash = a > LUZ_PAULO ? Math.max(0, 0.32 - (a - LUZ_PAULO) * 1.4) : 0;
  const cego = a >= LUZ_PAULO;
  const sac = Math.sin(a * 10) * 5 * (cego ? 0 : 1);
  const ch = a > G.cristaos - 0.1 && !cego ? Math.sin((a - G.cristaos) * 12) * Math.exp(-1.5 * (a - G.cristaos)) : 0;
  const P0: Pt = [720, 1000], S = 1.62;
  const maoE: Pt = [-84, -150], maoD: Pt = cego ? [44, -300] : [104, -236 + sac];
  const hE: Pt = [P0[0] + maoE[0] * S, P0[1] + maoE[1] * S];
  // as cartas caem da mão quando a luz vem
  const tc = LUZ_PAULO + 0.05, pc = k01(a, tc, tc + 0.45);
  const cx = lerp(P0[0] + 104 * S, 980, pc), cy = lerp(P0[1] - 236 * S, 1010, Easing.in(Easing.quad)(pc)) - 140 * Math.sin(Math.PI * pc) * 0.5;
  const [sx, sy] = amassa(a, [LUZ_PAULO], 0.12, 0.4);
  return (
    <g>
      <defs><linearGradient id={`${id}ce`} x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#9fd0e6" /><stop offset={1} stopColor="#f6e6c2" /></linearGradient></defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#${id}ce)`} />
      <Nuvem2 x={420} y={190} s={1.1} /><Nuvem2 x={1300} y={130} s={0.9} espelha />
      <Morro2 d="M0 650 C300 600 600 630 900 610 C1200 590 1500 630 1920 605 L1920 1080 L0 1080 Z" cor="#cfdcc0" longe />
      <Muralha2 x={1560} y={668} s={0.62} />
      <Morro2 d="M0 770 C400 730 900 760 1300 740 C1600 728 1800 748 1920 742 L1920 1080 L0 1080 Z" cor="#e8d4a4">
        <Caminho2 d="M640 1080 C700 960 820 850 1000 772 L1090 770 C960 860 930 960 960 1080 Z" />
      </Morro2>
      <Pedra2 x={260} y={930} s={1.4} /><Pedra2 x={1640} y={1010} s={1.2} />
      <Tufos pts={[[180, 1000], [480, 960], [1500, 900], [1800, 980]]} />
      {/* cristãos fugindo (olham pra trás) */}
      <g filter="url(#t2)">
        {[{ x: 1330, y: 960, s: 1.12, pre: MAE18, d: 0 }, { x: 1530, y: 990, s: 1.2, pre: TIAGO18, d: 0.08 }].map((p, i) => {
          const f = Easing.in(Easing.quad)(k01(a, G.cristaos - 0.05 + p.d, G.cristaos + 0.75 + p.d));
          const x = p.x + f * 900, bob = f > 0 ? Math.abs(Math.sin(a * 16 + i)) * 22 : 0;
          return (
            <g key={i}>
              <Em x={x} y={p.y - bob} s={p.s} rot={f > 0 ? 9 : 0}>
                <Pessoa2 id={`${id}cr${i}`} {...p.pre} expr="espanto" vira={-0.6} maoE={f > 0 ? [-100, -200] : [-40, -250]} maoD={f > 0 ? [110, -150] : [40, -250]} piscar={pisca(a, 3 + i)} />
              </Em>
              {f > 0.05 && f < 0.9 && <Poeira a={a} de={G.cristaos + 0.1 + p.d} x={p.x + 80} y={p.y} s={0.8} />}
            </g>
          );
        })}
        {/* Saulo */}
        <Corrente de={hE} ate={[hE[0] - 50, hE[1] + 20]} folga={150} balanco={ch} elo={18} />
        <Em x={P0[0]} y={P0[1]} s={S}>
          <g transform={`scale(${sx.toFixed(3)} ${sy.toFixed(3)}) rotate(${cego ? -4 : 0})`}>
            <Paulo id={`${id}sl`} pose="pe" expr={cego ? "espanto" : "firme"} vira={cego ? 0 : 0.4} incl={cego ? -8 : 2} maoE={maoE} maoD={maoD}
              objD={!cego ? <g transform="translate(12 -26)"><CartaPrisao s={1.05} rot={-14} /></g> : undefined} piscar={cego ? true : pisca(a, 1)} />
          </g>
        </Em>
        {cego && pc < 1 && <g transform={`translate(${cx} ${cy}) rotate(${pc * 260})`}><CartaPrisao s={1.6} /></g>}
        {pc >= 1 && <g transform="translate(980 1010) rotate(8)"><CartaPrisao s={1.6} /></g>}
      </g>
      {/* a luz do céu */}
      {kl > 0 && <g transform={`translate(${P0[0]} ${P0[1]})`}><RaioLuz id={`${id}rl`} a={a} k={kl} w={380} h={1150} topo={150} /></g>}
      {flash > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#fff8dc" opacity={flash} />}
      <Rotulo a={a} t={G.perseguia} x={1180} y={460} texto="PERSEGUIDOR" tam={70} rot={-5} cor={COR.verm} bate />
    </g>
  );
};

// ================================================================== DAVI — terraço do palácio ao entardecer; etiquetas ADULTÉRIO / ASSASSINATO
export const CenaDavi: React.FC<{ a: number; id: string }> = ({ a, id }) => {
  const t1 = G.adulterio, t2 = G.assassinato;
  const ajoelha = a >= G.perd3 + 0.22;
  const [sx, sy] = amassa(a, [t1, t2], 0.1, 0.32);
  const expr = ajoelha ? "sorri" : a >= t2 ? "chora" : a >= t1 ? "espanto" : "sorri";
  // "Davi," — o rei orgulhoso: estufa o peito e a coroa brilha
  const [px, py] = amassa(a, [G.davi + 0.05], -0.08, 0.4);
  const incl = ajoelha ? -6 : a >= t2 ? 9 : a >= t1 ? -4 : Math.sin(a * 1.6) * 2;
  return (
    <g>
      <defs><linearGradient id={`${id}ce`} x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#4c4a84" /><stop offset={0.75} stopColor="#d99a83" /><stop offset={1} stopColor="#f2c08e" /></linearGradient></defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#${id}ce)`} />
      <Estrelas2 n={18} seed={4} y1={260} />
      <Lua2 x={1600} y={160} r={48} />
      <Vila2 x={1380} y={780} s={1.15} />
      <Casa2 x={1560} y={820} w={230} h={150} cor="#e9cf9e" porta={false} />
      <rect x={1640} y={710} width={44} height={40} rx={4} fill="#ffd77a" stroke={COR.tinta} strokeWidth={3} />
      <Halo19 id={`${id}jn`} x={1662} y={730} rx={90} cor="#ffd77a" op={0.6} />
      {/* terraço */}
      <path d="M0 840 L1920 840 L1920 1080 L0 1080 Z" fill="#d8c09a" stroke={COR.tinta} strokeWidth={4} />
      <path d={Array.from({ length: 10 }, (_, i) => `M${i * 220 - 80} 1080 L${i * 180 + 60} 840`).join(" ") + " M0 920 L1920 920 M0 1010 L1920 1010"} stroke="#b89e78" strokeWidth={3} opacity={0.6} />
      <path d="M0 760 L560 760 L560 850 L0 850 Z" fill="#ead6ae" stroke={COR.tinta} strokeWidth={4} />
      <path d="M0 744 L576 744 L576 764 L0 764 Z" fill="#f4e4c2" stroke={COR.tinta} strokeWidth={4} />
      <Palmeira2 x={250} y={760} s={1.05} />
      <g filter="url(#t2)">
        <Em x={860} y={1000} s={1.62}>
          <g transform={`scale(${(sx * px).toFixed(3)} ${(sy * py).toFixed(3)})`}>
            {ajoelha
              ? <Davi id={`${id}dv`} pose="alivio" expr="sorri" incl={incl} piscar={pisca(a, 4)} lagrima={0.6} />
              : <Davi id={`${id}dv`} pose="pe" expr={expr} incl={incl} maoE={a >= t1 ? [-40, -200] : [-74, -128]} maoD={a >= t2 ? [40, -200] : [74, -128]}
                vira={a >= t1 ? -0.2 : 0.2} lagrima={a >= t2 ? k01(a, t2, t2 + 0.5) : 0} piscar={pisca(a, 4)} />}
          </g>
        </Em>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#8a7fc0" opacity={0.16} style={{ mixBlendMode: "multiply" }} />
      {a > G.davi && a < t1 && <Brilhos a={a} cor="#fff1b0" pts={[[818, 392, 22], [912, 380, 16], [870, 350, 12]]} />}
      <Rotulo a={a} t={t1} x={ajoelha ? 700 : 760} y={ajoelha ? 700 : 690} texto="ADULTÉRIO" tam={66} rot={-9} cor={COR.verm} bate />
      <Rotulo a={a} t={t2} x={ajoelha ? 1020 : 980} y={ajoelha ? 830 : 820} texto="ASSASSINATO" tam={66} rot={5} cor={COR.verm} bate />
      <Impacto a={a} de={t1} x={760} y={690} r={160} n={10} />
      <Impacto a={a} de={t2} x={980} y={820} r={180} n={10} />
    </g>
  );
};
