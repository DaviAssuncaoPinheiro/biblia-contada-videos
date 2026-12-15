// TUM-TUM — o coração. Medroso, entra em pânico com qualquer alarme: bate mais rápido, sua em jatos, se abraça.
// Coração vermelho gordinho; no topo a AORTA (tubo vermelho em arco com 2 galhinhos) e a VEIA CAVA (tubo azul) fazem
// um topetinho de tubos. Vasinhos coronários desenhados na lateral. Braços e perninhas finas, tênis branco de cano alto
// com sola azul. Pulsa com "tum-tum" duplo (`bate` = tempo em s, `bpm`). Pés na origem; altura ≈ 260 (com os tubos).
import React from "react";
import { C, Em, Expr, Mao, Massa, Membro, Pt, Risco, Rosto, SombraChao, Suor, SW, curva } from "../base";

export type TumTumProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number;
  /** tempo (s) — liga a pulsação; sem ele fica parado em escala 1 */ bate?: number; bpm?: number;
  /** 0…1 gotas de suor saindo em arco (usa `bate` ou `a` como relógio) */ suor?: number;
  /** 0…1 tremedeira de medo */ treme?: number;
  /** relógio (s) para suor/tremor quando não há `bate` */ a?: number;
  /** se abraça: braços contornam o corpo e as mãos se agarram na ponta (ignora maoE/maoD) */ abraca?: boolean;
  objD?: React.ReactNode; objE?: React.ReactNode; sombra?: boolean; s?: [number, number];
};

/** escala da batida "tum-tum" (1 → 1,08 no 1º tum, 1,05 no 2º) para o tempo `a` (s) e `bpm` */
export const batida = (a: number, bpm = 70) => {
  const T = 60 / Math.max(20, bpm);
  const t = ((a % T) + T) % T;
  const d2 = Math.min(0.2, T * 0.36); // 2º tum logo depois do 1º
  const pulso = (dt: number) => (dt < 0 ? 0 : dt < 0.045 ? dt / 0.045 : Math.exp(-(dt - 0.045) / Math.min(0.1, T * 0.2)));
  return 1 + 0.08 * pulso(t) + 0.05 * pulso(t - d2);
};

const HC = -142; // centro do coração (pivô da batida)
const CORPO = "M0 -190 C16 -236 98 -246 102 -172 C106 -118 52 -80 8 -54 Q0 -49 -8 -54 C-52 -80 -106 -118 -102 -172 C-98 -246 -16 -236 0 -190 Z";
const TENIS = "#fffaf3", TENIS_S = "#d8d2e6";

/** tubo (vaso) com contorno, brilho e boca aberta na ponta */
const Tubo: React.FC<{ d: string; larg: number; cor: string; sombra: string; brilho: string; ponta: Pt; angPonta: number }> = ({ d, larg, cor, sombra, brilho, ponta, angPonta }) => (
  <g fill="none" strokeLinecap="round">
    <path d={d} stroke={C.linha} strokeWidth={larg + SW * 2} />
    <path d={d} stroke={sombra} strokeWidth={larg} />
    <path d={d} stroke={cor} strokeWidth={larg * 0.62} transform={`translate(${-larg * 0.12} ${-larg * 0.1})`} />
    <path d={d} stroke={brilho} strokeWidth={larg * 0.16} opacity={0.75} transform={`translate(${-larg * 0.26} ${-larg * 0.22})`} />
    <g transform={`translate(${ponta[0]} ${ponta[1]}) rotate(${angPonta})`}>
      <ellipse cx={0} cy={0} rx={larg * 0.5 + 1} ry={larg * 0.26 + 1} fill={cor} stroke={C.linha} strokeWidth={SW * 0.9} />
      <ellipse cx={0} cy={1} rx={larg * 0.32} ry={larg * 0.14} fill={C.bocaDentro} />
    </g>
  </g>
);

const Tenis: React.FC<{ x: number; y: number; lado: number }> = ({ x, y, lado }) => (
  <g transform={`translate(${x} ${y}) scale(${lado} 1)`}>
    {/* cano alto */}
    <Massa d="M-12 -30 C-12 -36 8 -36 8 -30 L10 -14 C22 -12 30 -6 30 0 L30 2 L-14 2 Z" cor={TENIS} sombra={TENIS_S} luz={5} brilho={[-4, -24, 4, 7]} sw={SW * 0.85} />
    <path d="M-5 -24 L6 -22 M-5 -17 L8 -15" stroke={C.coracao} strokeWidth={3} strokeLinecap="round" />
    <circle cx={-6} cy={-8} r={4.5} fill={C.coracao} stroke={C.linha} strokeWidth={2} />
    {/* sola azul */}
    <Massa d="M-16 0 L32 0 C34 0 34 7 30 7 L-14 7 C-18 7 -18 0 -16 0 Z" cor={C.veia} sombra={C.veiaS} luz={2} brilho={null} sw={SW * 0.8} />
  </g>
);

export const TumTum: React.FC<TumTumProps> = ({
  expr = "medo", olhar = [0, 0], pisca = 0, boca = 0, vira = 0, incl = 0, maoE = [-112, -112], maoD = [112, -112],
  fechaE = 0.5, fechaD = 0.5, dedoD, dedoE, passo = 0, bate, bpm = 70, suor = 0, treme = 0, a, abraca = false, objD, objE, sombra = true, s = [1, 1],
}) => {
  if (abraca) { maoE = [-14, -58]; maoD = [14, -56]; fechaE = 0.9; fechaD = 0.9; }
  const rel = a ?? bate ?? 0;
  const k = bate === undefined ? 1 : batida(bate, bpm);
  const pul = (k - 1) / 0.08; // 0…1 força do tum (pras linhas e tubos)
  const tx = treme * 3.2 * Math.sin(rel * 63), ty = treme * 1.6 * Math.cos(rel * 47);
  const fx = vira * 30;
  const pE: Pt = [-24 - passo * 18, -2 + Math.max(0, passo) * -10], pD: Pt = [24 + passo * 18, -2 + Math.max(0, -passo) * -10];
  const oE: Pt = [-88 + vira * 10, -150], oD: Pt = [88 + vira * 10, -150];
  const kb = abraca ? 0.32 : 0.16;
  const bE = curva(oE, maoE, kb, 1), bD = curva(oD, maoD, kb, -1);
  const ginga = 3 * pul; // tubos chicoteiam na batida
  // gotas de suor em arco
  const gotas = suor > 0.01 ? Array.from({ length: 6 }, (_, i) => {
    const per = 0.75, ph = ((rel + i * per / 6 * 1.7) % per) / per;
    const lado = i % 2 ? 1 : -1, ax = 70 + (i % 3) * 14;
    const x = lado * (ax + ph * (70 + (i % 3) * 25)), y = -205 - Math.sin(ph * Math.PI) * 60 + ph * ph * 90;
    return { x, y, op: i < Math.ceil(suor * 6) ? Math.min(1, (1 - ph) * 2.5) : 0, rot: lado * (20 + ph * 70), sc: 0.7 + 0.3 * suor };
  }) : [];
  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {sombra && <SombraChao rx={88} />}
      {/* pernas finas */}
      <Membro de={[-20, -62]} ate={pE} larg={9} cor={C.coracaoS} k={0.08} lado={1} sw={SW * 0.85} />
      <Membro de={[20, -62]} ate={pD} larg={9} cor={C.coracaoS} k={0.08} lado={-1} sw={SW * 0.85} />
      <Tenis x={pE[0] - 4} y={pE[1] - 4} lado={-1} />
      <Tenis x={pD[0] + 4} y={pD[1] - 4} lado={1} />
      <g transform={`translate(${tx} ${ty}) rotate(${incl} 0 -60)`}>
        <g transform={`translate(0 ${HC}) scale(${k} ${k * (1 + (k - 1) * 0.3)}) translate(0 ${-HC})`}>
          {/* linhas de batida */}
          {bate !== undefined && pul > 0.15 && [-1, 1].map((l) => (
            <g key={l} opacity={Math.min(1, pul * 1.3)}>
              <Risco d={`M${l * 118} -206 Q${l * 132} -184 ${l * 124} -160`} sw={5} />
              <Risco d={`M${l * 134} -222 Q${l * 152} -186 ${l * 140} -148`} sw={4} op={0.6} />
            </g>
          ))}
          <g transform={`translate(${-vira * 18} 0)`}>
          {/* VEIA CAVA (azul) — atrás */}
          <Tubo d={`M-36 -200 C-40 -228 -44 -246 ${-62 - ginga} -256`} larg={24} cor={C.veia} sombra={C.veiaS} brilho="#a9c6ff" ponta={[-64 - ginga, -257]} angPonta={-62} />
          {/* AORTA (vermelha) em arco, com 2 galhinhos */}
          <Tubo d={`M-2 -236 C-2 -254 -6 -270 ${-2 + ginga} -278`} larg={13} cor={C.coracao} sombra={C.coracaoS} brilho={C.coracaoB} ponta={[-2 + ginga, -279]} angPonta={4} />
          <Tubo d={`M20 -238 C22 -254 24 -264 ${30 + ginga} -272`} larg={12} cor={C.coracao} sombra={C.coracaoS} brilho={C.coracaoB} ponta={[31 + ginga, -273]} angPonta={22} />
          <Tubo d={`M14 -200 C12 -240 20 -262 48 -262 C70 -262 80 -246 ${80 + ginga} -228`} larg={28} cor={C.coracao} sombra={C.coracaoS} brilho={C.coracaoB} ponta={[80 + ginga, -226]} angPonta={8} />
          </g>
          {/* corpo do coração */}
          <g transform={`scale(${1 - Math.abs(vira) * 0.07} 1)`}>
          <Massa d={CORPO} cor={C.coracao} sombra={C.coracaoS} luz={20} brilho={[-58, -196, 22, 12, -36]} corBrilho={C.coracaoB} opBrilho={0.75}>
            {/* vasinhos coronários */}
            <path d="M66 -214 C60 -186 74 -160 70 -128 M70 -164 C80 -150 86 -144 92 -140 M68 -142 C58 -128 52 -118 44 -108" fill="none" stroke={C.coracaoS} strokeWidth={4.5} strokeLinecap="round" opacity={0.8} />
            <path d="M-74 -206 C-82 -180 -78 -160 -86 -138 M-80 -170 C-90 -164 -96 -160 -100 -150" fill="none" stroke={C.coracaoS} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
            {/* brilho secundário no lóbulo direito */}
            <ellipse cx={44} cy={-214} rx={12} ry={6} transform="rotate(-20 44 -214)" fill={C.coracaoB} opacity={0.5} />
          </Massa>
          </g>
          {/* rosto grande e medroso */}
          <g transform={`translate(${fx} -150)`}>
            <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={19} dist={2.6} vira={vira * 0.7} pele={C.coracao} corBochecha="#ff9aa8" />
          </g>
          {/* gota de suor fixa na testa quando sua */}
          {suor > 0.25 && <Suor x={fx + 60} y={-196} s={0.9} rot={-10} />}
        </g>
      </g>
      {gotas.map((g, i) => g.op > 0 && <g key={i} opacity={g.op}><Suor x={g.x} y={g.y} s={g.sc} rot={g.rot} /></g>)}
      {/* braços finos */}
      <Membro de={oE} ate={maoE} larg={10} cor={C.coracaoS} k={kb} lado={1} sw={SW * 0.85} />
      <Membro de={oD} ate={maoD} larg={10} cor={C.coracaoS} k={kb} lado={-1} sw={SW * 0.85} />
      {objE && <Em x={maoE[0]} y={maoE[1]}>{objE}</Em>}
      {objD && <Em x={maoD[0]} y={maoD[1]}>{objD}</Em>}
      <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={14} cor={C.coracao} sombra={C.coracaoS} lado={-1} fecha={fechaE} dedo={dedoE} />
      <Mao x={maoD[0]} y={maoD[1]} ang={bD.ang} r={14} cor={C.coracao} sombra={C.coracaoS} lado={1} fecha={fechaD} dedo={dedoD} />
    </g>
  );
};
