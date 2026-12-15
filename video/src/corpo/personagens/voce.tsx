// VOCÊ — o humano dono do corpo. Come tranquilo sem saber da guerra lá dentro. Fofo no mesmo estilo do elenco:
// cabeça grande e redonda, cabelo em massa castanha com franja e redemoinho, moletom laranja com capuz (forro azul,
// cordão branco, bolso canguru), calça jeans e tênis. Variante sentado (com banqueta; `mesa` opcional na frente),
// segura HAMBÚRGUER (`HamburguerMao`), mastiga (`mastiga` + `a`) e pode ter uma JANELA DE RAIO-X na barriga (`janela`).
// Pés na origem; altura ≈ 380 em pé (≈ 340 sentado).
import React from "react";
import { C, Em, Expr, Mao, Massa, Membro, Pt, Risco, Rosto, SombraChao, SW, SWD, curva, useUid } from "../base";

export type VoceProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number;
  /** sentado numa banqueta (o tronco desce 40) */ sentado?: boolean;
  /** desenha a mesa na frente (com batata e refri) — use com `sentado` */ mesa?: boolean;
  /** hambúrguer entre as mãos; número = mordidas já dadas (0…3) */ hamburguer?: boolean | number;
  /** 0…1 bochecha cheia + boca mastigando (o ciclo usa `a`) */ mastiga?: number; a?: number;
  /** conteúdo da janela de raio-X na barriga: desenhe centrado em (0,0), raio útil 44 */ janela?: React.ReactNode;
  /** curvatura do braço (cotovelo); padrão 0,16 — 0,5 = braço dobrado (muque) */ dobraE?: number; dobraD?: number;
  objD?: React.ReactNode; objE?: React.ReactNode; sombra?: boolean; s?: [number, number];
};

const MOL = C.laranja, MOL_S = "#d9621a", MOL_B = "#ffc08a", FORRO = C.azul, FORRO_S = C.azulS;
const JEANS = "#4a78c2", JEANS_S = "#2f5596";
const CAB = "#7a4a2a", CAB_S = "#4f2e18", CAB_B = "#b9875a";
const TENIS = "#fffaf3", TENIS_S = "#d8d2e6";
const MADEIRA = "#c98a52", MADEIRA_S = "#93592f", MADEIRA_B = "#efc08d";
const HY = -280, HRX = 92, HRY = 84; // cabeça
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** contorno da cabeça; `buch` (0…1) estufa as bochechas */
const cabeca = (cx: number, buch: number, lE: number, lD: number) => {
  const N = 48;
  let d = "";
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2;
    const g = (c: number) => Math.exp(-Math.pow((t - c) / 0.32, 2));
    const r = 1 + buch * (0.1 * lD * g(0.62) + 0.1 * lE * g(Math.PI - 0.62));
    const x = cx + Math.cos(t) * HRX * r, y = HY + Math.sin(t) * HRY * r * (Math.sin(t) > 0 ? 0.97 : 1);
    d += (i ? " L" : "M") + f1(x) + " " + f1(y);
  }
  return d + " Z";
};

/** HAMBÚRGUER de mão (≈ 88 × 70), centro na origem. `mordidas` 0…3 come pelo lado direito. */
export const HamburguerMao: React.FC<{ mordidas?: number; s?: number }> = ({ mordidas = 0, s = 1 }) => {
  const id = useUid("hb");
  const n = Math.max(0, Math.min(3, Math.round(mordidas)));
  const mord: Pt[] = ([[44, -18], [42, 12], [26, -44]] as Pt[]).slice(0, n);
  const furos = mord.flatMap(([x, y]) => [-11, 0, 11].map((o) => [x + Math.abs(o) * 0.3, y + o] as Pt));
  return (
    <g transform={`scale(${s})`}>
      <mask id={id + "m"}>
        <rect x={-80} y={-80} width={160} height={160} fill="#fff" />
        {furos.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#000" />)}
      </mask>
      <clipPath id={id + "c"}>
        <path d="M-42 -14 C-44 -40 -20 -50 0 -50 C20 -50 44 -40 42 -14 L46 -12 C46 -6 44 -2 44 2 C46 10 42 16 38 16 C42 24 36 30 26 30 L-26 30 C-36 30 -42 22 -40 16 C-46 10 -44 -6 -46 -12 Z" />
      </clipPath>
      <g mask={`url(#${id}m)`}>
        {/* borda escura da mordida (anel, só dentro do lanche) */}
        <g clipPath={`url(#${id}c)`}>{furos.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11 + SWD + 0.5} fill={C.linha} />)}</g>
        {/* pão de baixo */}
        <Massa d="M-40 12 L40 12 C42 22 36 30 26 30 L-26 30 C-36 30 -42 22 -40 12 Z" cor="#f0a64a" sombra="#c97a26" luz={4} brilho={null} sw={SW * 0.8} />
        {/* carne */}
        <Massa d="M-44 2 C-44 -6 44 -6 44 2 C46 10 42 16 36 16 L-36 16 C-42 16 -46 10 -44 2 Z" cor="#7a3f22" sombra="#53260f" luz={4} brilho={[-20, 0, 10, 2, 0]} corBrilho="#b06a40" sw={SW * 0.8}>
          {[-28, -10, 8, 26].map((x) => <path key={x} d={`M${x} 4 l6 4`} stroke="#53260f" strokeWidth={2.5} strokeLinecap="round" />)}
        </Massa>
        {/* queijo escorrendo */}
        <Massa d="M-42 -4 L42 -4 L40 2 L30 2 L26 14 L20 2 L-6 2 L-12 12 L-18 2 L-40 2 Z" cor={C.amarelo} sombra={C.amareloS} luz={2} brilho={null} sw={SW * 0.7} />
        {/* tomate */}
        <Massa d="M-38 -10 L38 -10 C40 -10 40 -4 38 -4 L-38 -4 C-40 -4 -40 -10 -38 -10 Z" cor="#ff4a4a" sombra="#c42a2a" luz={2} brilho={null} sw={SW * 0.7} />
        {/* alface ondulada */}
        <Massa d="M-46 -12 Q-40 -20 -32 -12 Q-24 -20 -16 -12 Q-8 -20 0 -12 Q8 -20 16 -12 Q24 -20 32 -12 Q40 -20 46 -12 Q42 -6 36 -6 L-38 -6 Q-44 -6 -46 -12 Z" cor="#7bd34a" sombra="#4c9a26" luz={2} brilho={null} sw={SW * 0.7} />
        {/* pão de cima */}
        <Massa d="M-42 -14 C-44 -40 -20 -50 0 -50 C20 -50 44 -40 42 -14 C42 -10 38 -8 34 -8 L-34 -8 C-38 -8 -42 -10 -42 -14 Z" cor="#f5ad52" sombra="#c97a26" luz={7} brilho={[-18, -36, 12, 5, -18]} corBrilho="#ffe0a8" opBrilho={0.85}>
          {[[-22, -32], [-6, -40], [10, -34], [24, -26], [-14, -22], [6, -24], [-30, -20]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx={3.6} ry={2} transform={`rotate(${(i * 47) % 70 - 35} ${x} ${y})`} fill="#fff6dc" stroke="#c97a26" strokeWidth={0.8} />
          ))}
        </Massa>
      </g>
    </g>
  );
};

const Tenis: React.FC<{ x: number; y: number; lado: number }> = ({ x, y, lado }) => (
  <g transform={`translate(${x} ${y}) scale(${lado} 1)`}>
    <Massa d="M-20 -18 C-20 -30 4 -32 14 -20 C28 -18 38 -10 38 -2 C38 4 34 6 28 6 L-18 6 C-24 6 -24 -8 -20 -18 Z" cor={TENIS} sombra={TENIS_S} luz={5} brilho={[-4, -20, 9, 4]} sw={SW * 0.9} />
    <path d="M-6 -6 Q12 -2 26 -12" fill="none" stroke={MOL} strokeWidth={5} strokeLinecap="round" />
    <path d="M0 -22 L8 -16 M6 -24 L13 -18" stroke={C.linha} strokeWidth={2.4} strokeLinecap="round" />
    <path d="M-22 1 L37 1" stroke={MOL_S} strokeWidth={4} strokeLinecap="round" />
  </g>
);

export const Voce: React.FC<VoceProps> = ({
  expr = "feliz", olhar = [0, 0], pisca = 0, boca = 0, vira = 0, incl = 0, maoE, maoD, fechaE = 0.5, fechaD = 0.5, dedoD, dedoE,
  passo = 0, sentado = false, mesa = false, hamburguer = false, mastiga = 0, a = 0, janela, dobraE = 0.16, dobraD = 0.16, objD, objE, sombra = true, s = [1, 1],
}) => {
  const idJ = useUid("vj");
  const dy = sentado ? 40 : 0;
  const temHb = hamburguer !== false;
  const mE: Pt = maoE ?? (temHb ? [-46, -172 + dy] : [-80, -108 + dy]);
  const mD: Pt = maoD ?? (temHb ? [46, -172 + dy] : [80, -108 + dy]);
  const bx = vira * 8; // corpo acompanha pouco o giro
  const oE: Pt = [-56 + bx, -186 + dy], oD: Pt = [56 + bx, -186 + dy];
  const bE = curva(oE, mE, dobraE, 1), bD = curva(oD, mD, dobraD, -1);
  const fx = vira * 40; // rosto
  const m = Math.max(0, Math.min(1, mastiga));
  const chew = Math.sin(a * 11);
  const lE = 1 + 0.35 * chew, lD = 1 - 0.35 * chew; // bochecha que estufa alterna
  const pE: Pt = sentado ? [-30, -2] : [-26 - passo * 22, -2 + Math.max(0, passo) * -12];
  const pD: Pt = sentado ? [30, -2] : [26 + passo * 22, -2 + Math.max(0, -passo) * -12];
  const quadril = -96 + dy;
  const cabY = dy + m * 1.5 * Math.abs(chew);
  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {sombra && <SombraChao rx={sentado ? 130 : 100} />}
      {/* banqueta */}
      {sentado && (
        <g>
          <path d="M-62 -50 L-70 0 M62 -50 L70 0 M-30 -50 L-34 -6 M30 -50 L34 -6" stroke={C.linha} strokeWidth={14} strokeLinecap="round" />
          <path d="M-62 -50 L-70 0 M62 -50 L70 0" stroke={MADEIRA_S} strokeWidth={7} strokeLinecap="round" />
          <path d="M-66 -24 L66 -24" stroke={C.linha} strokeWidth={10} strokeLinecap="round" />
          <path d="M-66 -24 L66 -24" stroke={MADEIRA_S} strokeWidth={4} strokeLinecap="round" />
          <Massa d="M-84 -62 C-84 -70 84 -70 84 -62 L84 -52 C84 -46 -84 -46 -84 -52 Z" cor={MADEIRA} sombra={MADEIRA_S} luz={4} brilho={null} sw={SW * 0.9} />
        </g>
      )}
      {/* pernas */}
      {sentado ? (
        <g>
          {[-1, 1].map((l) => (
            <g key={l}>
              <Membro de={[l * 26, -70]} ate={[l * 30, -12]} larg={24} cor={JEANS} k={0} />
              <Massa d={`M${l * 26 - 20} -84 C${l * 26 - 22} -64 ${l * 26 + 22} -64 ${l * 26 + 20} -84 C${l * 26 + 16} -94 ${l * 26 - 16} -94 ${l * 26 - 20} -84 Z`} cor={JEANS} sombra={JEANS_S} luz={4} brilho={[l * 26 - 6, -84, 6, 3]} sw={SW} />
            </g>
          ))}
        </g>
      ) : (
        <g>
          <Membro de={[-24, -96]} ate={pE} larg={24} cor={JEANS} k={0.06} lado={1} />
          <Membro de={[24, -96]} ate={pD} larg={24} cor={JEANS} k={0.06} lado={-1} />
          <path d={`M${pE[0] - 1} ${pE[1] - 30} L${pE[0] - 1} ${pE[1] - 14}`} stroke={JEANS_S} strokeWidth={3} strokeLinecap="round" />
        </g>
      )}
      <Tenis x={pE[0] - 6} y={pE[1]} lado={-1} />
      <Tenis x={pD[0] + 6} y={pD[1]} lado={1} />
      <g transform={`rotate(${incl} 0 ${quadril})`}>
        {/* capuz atrás da cabeça */}
        <g transform={`translate(${bx * 0.6} ${dy})`}>
          <Massa d="M-80 -196 C-96 -236 -60 -262 0 -262 C60 -262 96 -236 80 -196 C60 -186 -60 -186 -80 -196 Z" cor={MOL} sombra={MOL_S} luz={8} brilho={null} />
        </g>
        {/* tronco: moletom */}
        <g transform={`translate(${bx} ${dy})`}>
          <Massa d="M-58 -206 C-66 -170 -72 -130 -72 -104 C-72 -96 -66 -92 -58 -92 L58 -92 C66 -92 72 -96 72 -104 C72 -130 66 -170 58 -206 C30 -214 -30 -214 -58 -206 Z" cor={MOL} sombra={MOL_S} luz={14} brilho={[-40, -180, 12, 26, 10]} corBrilho={MOL_B}>
            {/* barra canelada */}
            <path d="M-80 -108 L80 -108 L80 -80 L-80 -80 Z" fill={MOL_S} opacity={0.55} />
            {[-56, -42, -28, -14, 0, 14, 28, 42, 56].map((x) => <path key={x} d={`M${x} -106 L${x} -94`} stroke={MOL_S} strokeWidth={2.4} strokeLinecap="round" />)}
          </Massa>
          <Risco d="M-71 -108 Q0 -112 71 -108" sw={SWD} />
          {/* bolso canguru (some quando tem janela) */}
          {!janela && (
            <g transform={`translate(${vira * 10} 0)`}>
              <Massa d="M-40 -150 L40 -150 L50 -114 L-50 -114 Z" cor={MOL} sombra={MOL_S} luz={4} brilho={null} sw={SWD} />
              <Risco d="M-40 -150 L-50 -114 M40 -150 L50 -114" sw={SWD} />
              <path d="M-36 -146 L36 -146" stroke={MOL_B} strokeWidth={2} strokeDasharray="5 5" opacity={0.8} />
            </g>
          )}
          {/* gola do capuz (forro azul) */}
          <Massa d="M-48 -212 C-36 -186 36 -186 48 -212 C40 -200 -40 -200 -48 -212 Z" cor={FORRO} sombra={FORRO_S} luz={3} brilho={null} sw={SWD} />
          {/* cordões */}
          {[-14, 14].map((x, i) => (
            <g key={x} transform={`translate(${vira * 14} 0)`}>
              <path d={`M${x} -196 Q${x + (i ? 3 : -3)} -178 ${x + (i ? 1 : -1) + Math.sin(a * 3 + i) * 1.5} -160`} stroke={C.linha} strokeWidth={7} fill="none" strokeLinecap="round" />
              <path d={`M${x} -196 Q${x + (i ? 3 : -3)} -178 ${x + (i ? 1 : -1) + Math.sin(a * 3 + i) * 1.5} -160`} stroke={C.branco} strokeWidth={3.2} fill="none" strokeLinecap="round" />
              <rect x={x + (i ? 1 : -1) + Math.sin(a * 3 + i) * 1.5 - 3.5} y={-162} width={7} height={10} rx={2} fill={C.metal} stroke={C.linha} strokeWidth={2.2} />
            </g>
          ))}
          {/* janela de raio-X */}
          {janela && (
            <g transform={`translate(${vira * 10} -140)`}>
              <clipPath id={idJ}><circle r={44} /></clipPath>
              <circle r={44} fill="#3a0d1f" />
              <g clipPath={`url(#${idJ})`}>{janela}</g>
              <circle r={44} fill="none" stroke={C.linha} strokeWidth={16} />
              <circle r={44} fill="none" stroke={C.metal} strokeWidth={9} />
              <path d="M-38 -14 A40 40 0 0 1 -14 -38" fill="none" stroke={C.metalB} strokeWidth={3} strokeLinecap="round" />
              {[45, 135, 225, 315].map((g) => <circle key={g} cx={Math.cos((g * Math.PI) / 180) * 44} cy={Math.sin((g * Math.PI) / 180) * 44} r={3} fill={C.metalS} stroke={C.linha} strokeWidth={1.6} />)}
              <path d="M-26 -22 A34 34 0 0 1 -6 -33" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
            </g>
          )}
        </g>
        {/* CABEÇA */}
        <g transform={`translate(0 ${cabY})`}>
          {/* orelhas */}
          {vira > -0.5 && <g transform={`translate(${-HRX + 2 + vira * 14} ${HY + 6})`}><Massa d="M0 -16 A16 18 0 1 0 0 16 Z" cor={C.pele} sombra={C.peleS} luz={4} brilho={null} sw={SW * 0.9} /><Risco d="M-6 -6 Q-10 0 -5 7" sw={2.6} cor={C.peleS} /></g>}
          {vira < 0.5 && <g transform={`translate(${HRX - 2 + vira * 14} ${HY + 6}) scale(-1 1)`}><Massa d="M0 -16 A16 18 0 1 0 0 16 Z" cor={C.pele} sombra={C.peleS} luz={4} brilho={null} sw={SW * 0.9} /><Risco d="M-6 -6 Q-10 0 -5 7" sw={2.6} cor={C.peleS} /></g>}
          <Massa d={cabeca(vira * 6, m, lE, lD)} cor={C.pele} sombra={C.peleS} luz={14} brilho={[-46, HY - 30, 16, 10, -30]} corBrilho={C.peleB} opBrilho={0.8} />
          {/* rosto */}
          <g transform={`translate(${fx} ${HY + 8})`}>
            <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={15} dist={2.8} vira={vira * 0.8} pele={C.pele} semBoca={m > 0.05} corBochecha={m > 0.05 ? null : C.rosaBochecha} />
            {/* narizinho */}
            <ellipse cx={vira * 14} cy={17} rx={6} ry={4} fill={C.peleS} opacity={0.9} />
            {m > 0.05 && (
              <g>
                {/* bochechas cheias */}
                <ellipse cx={-38 + vira * 8} cy={30} rx={20 * (0.6 + 0.4 * m) * lE} ry={13 * (0.6 + 0.4 * m) * lE} fill={C.rosaBochecha} opacity={0.75} />
                <ellipse cx={38 + vira * 8} cy={30} rx={20 * (0.6 + 0.4 * m) * lD} ry={13 * (0.6 + 0.4 * m) * lD} fill={C.rosaBochecha} opacity={0.75} />
                <Risco d={`M${-50 + vira * 8} ${40 + 4 * m * lE} Q${-40 + vira * 8} ${46 + 5 * m * lE} ${-28 + vira * 8} ${42 + 3 * m}`} sw={2.8} cor={C.peleS} />
                <Risco d={`M${50 + vira * 8} ${40 + 4 * m * lD} Q${40 + vira * 8} ${46 + 5 * m * lD} ${28 + vira * 8} ${42 + 3 * m}`} sw={2.8} cor={C.peleS} />
                {/* boca fechada mastigando (vai de lado a lado) */}
                <Risco d={`M${-11 + vira * 16 + chew * 3} ${35 - chew * 1.5} Q${vira * 16 + chew * 4} ${41 + 3 * Math.abs(chew)} ${11 + vira * 16 + chew * 3} ${35 + chew * 1.5}`} sw={4.2} />
              </g>
            )}
          </g>
          {/* CABELO */}
          <g transform={`translate(${vira * 14} 0)`}>
            <Massa d={`M-96 -276 C-104 -352 -54 -378 0 -376 C58 -378 104 -352 96 -276 C90 -286 86 -298 80 -308 C66 -296 ${46 + vira * 10} -300 ${34 + vira * 14} -316 C${22 + vira * 14} -298 ${-4 + vira * 14} -298 ${-16 + vira * 14} -316 C${-28 + vira * 12} -300 ${-54 + vira * 8} -298 -68 -312 C-76 -300 -86 -288 -96 -276 Z`} cor={CAB} sombra={CAB_S} luz={12} brilho={null}>
              <path d="M-62 -350 Q-20 -368 30 -358" fill="none" stroke={CAB_B} strokeWidth={9} strokeLinecap="round" opacity={0.75} />
              <path d="M44 -352 Q56 -346 64 -336" fill="none" stroke={CAB_B} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
              <path d={`M${-30 + vira * 10} -340 Q${-20 + vira * 12} -330 ${-16 + vira * 14} -318 M${22 + vira * 12} -342 Q${30 + vira * 14} -330 ${34 + vira * 14} -318`} fill="none" stroke={CAB_S} strokeWidth={3} strokeLinecap="round" />
            </Massa>
            {/* redemoinho / topete */}
            <Massa d="M-8 -374 C-14 -398 12 -408 22 -392 C12 -398 4 -390 8 -376 Z" cor={CAB} sombra={CAB_S} luz={3} brilho={null} sw={SW * 0.9} />
          </g>
        </g>
      </g>
      {/* braços (mangas do moletom) */}
      <Membro de={oE} ate={mE} larg={20} cor={MOL} k={dobraE} lado={1} />
      <Membro de={oD} ate={mD} larg={20} cor={MOL} k={dobraD} lado={-1} />
      {temHb && (
        Math.hypot(mE[0] - mD[0], mE[1] - mD[1]) < 120
          ? <Em x={(mE[0] + mD[0]) / 2} y={(mE[1] + mD[1]) / 2 - 8}><HamburguerMao mordidas={typeof hamburguer === "number" ? hamburguer : 0} s={0.95} /></Em>
          : <Em x={mD[0] - 4} y={mD[1] - 26} rot={8} sx={-1}><HamburguerMao mordidas={typeof hamburguer === "number" ? hamburguer : 0} s={0.8} /></Em>
      )}
      {objE && <Em x={mE[0]} y={mE[1]}>{objE}</Em>}
      {objD && <Em x={mD[0]} y={mD[1]}>{objD}</Em>}
      {/* punho canelado + mão */}
      <Mao x={mE[0]} y={mE[1]} ang={bE.ang} r={16} cor={C.pele} sombra={C.peleS} lado={-1} fecha={temHb ? 0.8 : fechaE} dedo={dedoE} />
      <Mao x={mD[0]} y={mD[1]} ang={bD.ang} r={16} cor={C.pele} sombra={C.peleS} lado={1} fecha={temHb ? 0.8 : fechaD} dedo={dedoD} />
      {/* mesa na frente */}
      {mesa && <Mesa />}
    </g>
  );
};

/** mesa de lanchonete com batata frita e refri (na frente do Você sentado). Origem = pés do Você. */
export const Mesa: React.FC = () => (
  <g>
    <path d="M-150 -60 L-150 0 M150 -60 L150 0" stroke={C.linha} strokeWidth={18} strokeLinecap="round" />
    <path d="M-150 -60 L-150 0 M150 -60 L150 0" stroke={MADEIRA_S} strokeWidth={9} strokeLinecap="round" />
    {/* batata frita */}
    <g transform="translate(-140 -100)">
      {[-14, -6, 2, 10, -10, 6].map((x, i) => (
        <g key={i} transform={`rotate(${(i - 2.5) * 6} ${x} 0)`}>
          <rect x={x - 3.5} y={-30 - (i % 3) * 6} width={7} height={34} rx={2} fill={C.amarelo} stroke={C.linha} strokeWidth={2.4} />
        </g>
      ))}
      <Massa d="M-22 -10 L22 -10 L16 22 L-16 22 Z" cor="#ff4a4a" sombra="#c42a2a" luz={4} brilho={null} sw={SW * 0.85}>
        <path d="M-6 2 L0 8 L6 2" fill="none" stroke={C.amarelo} strokeWidth={4} strokeLinecap="round" />
      </Massa>
    </g>
    {/* refri */}
    <g transform="translate(140 -100)">
      <path d="M4 -34 L12 -58 L22 -58" fill="none" stroke={C.linha} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 -34 L12 -58 L22 -58" fill="none" stroke={C.verm} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <Massa d="M-18 -34 L18 -34 L14 22 L-14 22 Z" cor={C.branco} sombra="#d8d2e6" luz={4} brilho={null} sw={SW * 0.85}>
        <path d="M-20 -6 L20 -6 L20 6 L-20 6 Z" fill={C.azul} />
      </Massa>
      <Massa d="M-22 -40 L22 -40 L22 -32 L-22 -32 Z" cor={C.branco} sombra="#d8d2e6" luz={2} brilho={null} sw={SW * 0.8} />
    </g>
    {/* tampo */}
    <Massa d="M-200 -78 L200 -78 C206 -78 206 -58 200 -58 L-200 -58 C-206 -58 -206 -78 -200 -78 Z" cor={MADEIRA} sombra={MADEIRA_S} luz={6} brilho={[-120, -74, 50, 3, 0]} corBrilho={MADEIRA_B} opBrilho={0.9} />
  </g>
);
