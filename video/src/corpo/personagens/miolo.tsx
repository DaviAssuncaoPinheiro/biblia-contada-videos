// DR. MIOLO — o cérebro. Comandante dramático da sala de controle: grita ordens no megafone, aponta no mapa de guerra.
// Cérebro rosa-lilás (2 hemisférios com sulco central e giros "minhoca" em relevo), óculos redondos grandes de aro fino
// (olhos atrás das lentes, com reflexo), gravatinha borboleta vermelha, corpinho curto de jaleco branco, braços de macarrão.
// Pés na origem, y negativo pra cima; altura ≈ 320 (cérebro = cabeça, Ø ≈ 250).
import React from "react";
import { C, Em, Expr, Mao, Massa, Membro, Pt, Risco, Rosto, SombraChao, SW, SWD, curva, useUid } from "../base";

export type MioloProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number;
  /** megafone na mão direita */ megafone?: boolean;
  /** ângulo do megafone (graus; 0 = boca do megafone pra direita) */ megaAng?: number;
  /** 0…1 ondas de som / linhas saindo do megafone (precisa de `a` para animar) */ grito?: number;
  /** 0…1 tinge o cérebro de vermelho (alerta) */ alerta?: number;
  /** tempo (s) para ondas do megafone e giros pulsando */ a?: number;
  objD?: React.ReactNode; objE?: React.ReactNode; sombra?: boolean; s?: [number, number];
};

const RX = 126, RY = 98, CY = -222; // cérebro
const LENTE = 32, DX = 39, TAM = 15; // óculos e olhos
const JALECO = "#fbfcff", JALECO_S = "#cfd5e6", JALECO_B = "#ffffff";
const CAMISA = "#bfe3ff", CALCA = "#5b4a72", SAPATO = "#6b3f2a", SAPATO_S = "#45261a";
const VERM_ALERTA = "#ff4a4a", VERM_ALERTA_S = "#c4202f", VERM_ALERTA_B = "#ffb0a8";

/** mistura duas cores #rrggbb */
const mix = (c1: string, c2: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** contorno do cérebro: lóbulos (bolhas) em volta de uma elipse, com o entalhe entre os hemisférios em cima */
const contorno = (rx: number, ry: number, cy: number, sx: number) => {
  const N = 16;
  const pts: Pt[] = [];
  for (let i = 0; i < N; i++) {
    const t = -Math.PI / 2 + (i / N) * Math.PI * 2;
    let x = Math.cos(t) * rx, y = Math.sin(t) * ry;
    if (i === 0) { x = sx; y = -ry * 0.9; } // entalhe da fissura
    if (Math.sin(t) > 0.3) y *= 0.92; // base um pouco mais reta
    pts.push([x, y + cy]);
  }
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < N; i++) {
    const p = pts[i], q = pts[(i + 1) % N];
    const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2 - cy;
    const emb = Math.sin(-Math.PI / 2 + ((i + 0.5) / N) * Math.PI * 2) > 0.7 ? 1.07 : 1.15; // lóbulos menores embaixo
    d += ` Q${f1(mx * emb)} ${f1(my * emb + cy)} ${f1(q[0])} ${f1(q[1])}`;
  }
  return d + " Z";
};

// giros do hemisfério ESQUERDO, coordenadas relativas ao centro do cérebro (o direito é espelhado)
const GIROS = [
  "M-14 -84 C-32 -80 -34 -64 -22 -58 C-10 -52 -14 -38 -34 -38",
  "M-60 -82 C-46 -70 -68 -60 -58 -46 C-50 -34 -64 -26 -78 -32",
  "M-100 -58 C-84 -52 -90 -36 -102 -32 C-114 -28 -110 -12 -96 -12",
  "M-122 4 C-108 8 -112 22 -100 28",
  "M-116 40 C-102 36 -98 50 -106 58 C-112 66 -100 74 -88 68",
  "M-46 -30 C-60 -30 -62 -44 -48 -48",
  "M-90 -82 C-82 -92 -66 -98 -46 -96",
  "M-122 -32 C-118 -20 -126 -8 -120 -2",
  "M-82 66 C-70 74 -56 70 -50 80",
  "M-124 58 C-120 70 -110 76 -112 86",
];

export const Miolo: React.FC<MioloProps> = ({
  expr = "determinado", olhar = [0, 0], pisca = 0, boca = 0, vira = 0, incl = 0, maoE = [-84, -62], maoD = [84, -62],
  fechaE = 0.5, fechaD = 0.5, dedoD, dedoE, passo = 0, megafone = false, megaAng = -12, grito = 0, alerta = 0, a = 0,
  objD, objE, sombra = true, s = [1, 1],
}) => {
  const idOlhos = useUid("mo"), idFaixa = useUid("mf"), idBoca = useUid("mb"), idLente = useUid("ml");
  const al = Math.max(0, Math.min(1, alerta));
  const cor = mix(C.miolo, VERM_ALERTA, al * 0.75), corS = mix(C.mioloS, VERM_ALERTA_S, al * 0.75), corB = mix(C.mioloB, VERM_ALERTA_B, al * 0.6);
  const sx = vira * RX * 0.38; // sulco central acompanha o giro
  const rx = RX * (1 - Math.abs(vira) * 0.08);
  const cerebro = contorno(rx, RY, CY, sx);
  // rosto (mesma conta que o Rosto faz, para casar lentes e olhos)
  const v = vira * 0.6, dist = (DX * 2) / TAM;
  const dx = TAM * dist * 0.5, sh = v * TAM * 1.4, esq = 1 - Math.abs(v) * 0.28;
  const fx = sx * 0.9, fy = CY + 14; // centro do rosto (linha dos olhos)
  const xE = sh - dx * esq * (v < 0 ? 0.85 : 1), xD = sh + dx * esq * (v > 0 ? 0.85 : 1);
  const lE = LENTE * (v > 0 ? 1 - v * 0.14 : 1), lD = LENTE * (v < 0 ? 1 + v * 0.14 : 1);
  // pernas e braços
  const pE: Pt = [-20 - passo * 20, -4 + Math.max(0, passo) * -10], pD: Pt = [20 + passo * 20, -4 + Math.max(0, -passo) * -10];
  const oE: Pt = [-44 + vira * 6, -108], oD: Pt = [44 + vira * 6, -108];
  const bE = curva(oE, maoE, 0.16, 1), bD = curva(oD, maoD, 0.16, -1);
  // sobrancelhas grossas POR CIMA do aro (o Rosto deixa as dele escondidas atrás da lente)
  const sobr = (cx: number, lado: number, r: number) => {
    const y = -r - 9, o = cx + lado * r * 0.75, i = cx - lado * r * 0.55;
    switch (expr) {
      case "bravo": case "determinado": return `M${o} ${y - 10} Q${cx} ${y - 6} ${i} ${y + 7}`;
      case "triste": case "medo": case "panico": return `M${o} ${y + 4} Q${cx} ${y - 4} ${i} ${y - 14}`;
      case "surpresa": return `M${o} ${y - 6} Q${cx} ${y - 22} ${i} ${y - 8}`;
      case "maroto": return lado > 0 ? `M${o} ${y - 14} Q${cx} ${y - 22} ${i} ${y - 8}` : `M${o} ${y} L${i} ${y}`;
      case "nojo": return `M${o} ${y + 2} Q${cx} ${y + 8} ${i} ${y - 2}`;
      case "sono": return `M${o} ${y + 2} Q${cx} ${y - 2} ${i} ${y + 2}`;
      default: return `M${o} ${y - 2} Q${cx} ${y - 10} ${i} ${y - 3}`;
    }
  };
  const giro = (d: string, k: number) => (
    <g key={k}>
      <path d={d} fill="none" stroke={corB} strokeWidth={3} strokeLinecap="round" opacity={0.75} transform="translate(-2.5 -3)" />
      <path d={d} fill="none" stroke={corS} strokeWidth={4.6} strokeLinecap="round" />
    </g>
  );
  // megafone: ondas
  const ondas = grito > 0.01 ? [0, 1, 2].map((k) => {
    const ph = (a * 2.6 + k / 3) % 1;
    return { r: 30 + ph * 90, op: grito * Math.sin(ph * Math.PI) };
  }) : [];
  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {sombra && <SombraChao rx={92} />}
      {/* pernas */}
      <Membro de={[-18, -50]} ate={pE} larg={14} cor={CALCA} k={0.08} lado={1} />
      <Membro de={[18, -50]} ate={pD} larg={14} cor={CALCA} k={0.08} lado={-1} />
      <Sapato x={pE[0] - 4} y={pE[1] + 4} lado={-1} />
      <Sapato x={pD[0] + 4} y={pD[1] + 4} lado={1} />
      <g transform={`rotate(${incl} 0 -50)`}>
        {/* jaleco (corpinho) */}
        <g transform={`translate(${vira * 6} 0)`}>
          <Massa d="M-46 -128 C-50 -100 -60 -70 -64 -48 C-64 -40 -58 -36 -50 -36 L50 -36 C58 -36 64 -40 64 -48 C60 -70 50 -100 46 -128 Z" cor={JALECO} sombra={JALECO_S} luz={12} brilho={[-30, -96, 10, 22, 8]} corBrilho={JALECO_B}>
            {/* camisa no decote em V */}
            <path d={`M-24 -130 L${vira * 4} -78 L24 -130 Z`} fill={CAMISA} />
            <path d={`M${vira * 4} -78 L${vira * 4} -36`} stroke={C.linha} strokeWidth={SWD} />
          </Massa>
          {/* lapelas */}
          <Massa d={`M-26 -128 L${vira * 4 - 2} -78 L-14 -84 L-34 -100 Z`} cor={JALECO} sombra={JALECO_S} luz={3} brilho={null} sw={SWD} />
          <Massa d={`M26 -128 L${vira * 4 + 2} -78 L14 -84 L34 -100 Z`} cor={JALECO} sombra={JALECO_S} luz={3} brilho={null} sw={SWD} />
          {/* bolso com canetas */}
          <g transform="translate(-36 -74)">
            <rect x={-4} y={-22} width={6} height={18} rx={3} fill={C.azul} stroke={C.linha} strokeWidth={2.4} />
            <rect x={4} y={-19} width={6} height={15} rx={3} fill={C.verm} stroke={C.linha} strokeWidth={2.4} />
            <path d="M-10 -6 L14 -6 L13 12 Q2 16 -9 12 Z" fill={JALECO} stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
          </g>
          {/* botões */}
          {[-62, -48].map((y) => <circle key={y} cx={vira * 4 + 9} cy={y} r={3.6} fill={JALECO_S} stroke={C.linha} strokeWidth={2.2} />)}
        </g>
        {/* tronco encefálico (pescoço) */}
        <Membro de={[sx * 0.3, CY + RY - 20]} ate={[vira * 5, -124]} larg={20} cor={corS} k={0} />
        {/* CÉREBRO */}
        <Massa d={cerebro} cor={cor} sombra={corS} luz={18} brilho={[-rx * 0.5 + sx * 0.3, CY - RY * 0.55, rx * 0.22, RY * 0.12, -28]} corBrilho={corB} opBrilho={0.85}>
          <g transform={`translate(${sx} ${CY}) scale(${1 + sx / RX} 1)`}>{GIROS.map(giro)}</g>
          <g transform={`translate(${sx} ${CY + 3}) scale(${-(1 - sx / RX)} 1)`}>{GIROS.map((d, k) => giro(d, k + 20))}</g>
          {/* sulco central (fissura entre os hemisférios) */}
          <path d={`M${sx} ${CY - RY} C${sx - 6} ${CY - 70} ${sx + 7} ${CY - 54} ${sx} ${CY - 34}`} fill="none" stroke={corS} strokeWidth={6} strokeLinecap="round" />
          <path d={`M${sx - 3} ${CY - RY} C${sx - 9} ${CY - 72} ${sx + 4} ${CY - 56} ${sx - 3} ${CY - 38}`} fill="none" stroke={corB} strokeWidth={2.5} strokeLinecap="round" opacity={0.6} />
        </Massa>
        {/* ROSTO */}
        <g transform={`translate(${fx} ${fy})`}>
          {/* bochechas fora das lentes */}
          <ellipse cx={xE - lE * 0.55} cy={lE + 6} rx={15} ry={8.5} fill={C.rosaBochecha} opacity={0.75} />
          <ellipse cx={xD + lD * 0.55} cy={lD + 6} rx={15} ry={8.5} fill={C.rosaBochecha} opacity={0.75} />
          {/* olhos: recortados nas lentes e numa faixa (esconde as sobrancelhas do Rosto) */}
          <clipPath id={idOlhos}><ellipse cx={xE} cy={0} rx={lE * 0.96} ry={LENTE * 0.96} /><ellipse cx={xD} cy={0} rx={lD * 0.96} ry={LENTE * 0.96} /></clipPath>
          <clipPath id={idFaixa}><rect x={-200} y={-TAM * 1.4} width={400} height={200} /></clipPath>
          {/* fundo da lente: pele um pouco mais clara (parece vidro) */}
          <ellipse cx={xE} cy={0} rx={lE} ry={LENTE} fill={mix(cor, "#ffffff", 0.35)} />
          <ellipse cx={xD} cy={0} rx={lD} ry={LENTE} fill={mix(cor, "#ffffff", 0.35)} />
          <g clipPath={`url(#${idOlhos})`}>
            <g clipPath={`url(#${idFaixa})`}>
              <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={0} tam={TAM} dist={dist} vira={v} semBoca corBochecha={null} pele={mix(cor, "#ffffff", 0.35)} />
            </g>
          </g>
          {/* boca: um segundo Rosto mais abaixo, recortado só na boca */}
          <clipPath id={idBoca}><rect x={-90} y={LENTE + 7} width={180} height={90} /></clipPath>
          <g clipPath={`url(#${idBoca})`}>
            <g transform="translate(0 21)"><Rosto expr={expr} olhar={olhar} pisca={0} boca={boca} tam={TAM} dist={2} vira={v} corBochecha={null} pele={cor} /></g>
          </g>
          {/* hastes */}
          {v > -0.2 && <path d={`M${xE - lE} -6 Q${xE - lE - 14} -12 ${xE - lE - 24} -8`} fill="none" stroke={C.linha} strokeWidth={5} strokeLinecap="round" />}
          {v < 0.2 && <path d={`M${xD + lD} -6 Q${xD + lD + 14} -12 ${xD + lD + 24} -8`} fill="none" stroke={C.linha} strokeWidth={5} strokeLinecap="round" />}
          {/* lentes: vidro + reflexo + aro fino */}
          {[[xE, lE], [xD, lD]].map(([x, r], k) => (
            <g key={k}>
              <clipPath id={idLente + k}><ellipse cx={x} cy={0} rx={r} ry={LENTE} /></clipPath>
              <ellipse cx={x} cy={0} rx={r} ry={LENTE} fill="#e2f4ff" opacity={0.22} />
              <g clipPath={`url(#${idLente + k})`} opacity={0.85}>
                <path d={`M${x - r * 1.1} ${-LENTE * 0.1} L${x - r * 0.1} ${-LENTE * 1.1} L${x + r * 0.22} ${-LENTE * 1.1} L${x - r * 1.1} ${LENTE * 0.32} Z`} fill="#fff" opacity={0.55} />
                <path d={`M${x - r * 1.1} ${LENTE * 0.52} L${x + r * 0.52} ${-LENTE * 1.1} L${x + r * 0.66} ${-LENTE * 1.1} L${x - r * 1.1} ${LENTE * 0.66} Z`} fill="#fff" opacity={0.45} />
              </g>
              <ellipse cx={x} cy={0} rx={r} ry={LENTE} fill="none" stroke={C.linha} strokeWidth={7.5} />
              <ellipse cx={x} cy={0} rx={r} ry={LENTE} fill="none" stroke="#d6a948" strokeWidth={2.6} />
            </g>
          ))}
          {/* ponte */}
          <path d={`M${xE + lE * 0.92} -8 Q${(xE + xD) / 2} -18 ${xD - lD * 0.92} -8`} fill="none" stroke={C.linha} strokeWidth={6} strokeLinecap="round" />
          <path d={`M${xE + lE * 0.92} -8 Q${(xE + xD) / 2} -18 ${xD - lD * 0.92} -8`} fill="none" stroke="#d6a948" strokeWidth={2} strokeLinecap="round" />
          {/* sobrancelhas */}
          <Risco d={sobr(xE, -1, lE)} sw={7} />
          <Risco d={sobr(xD, 1, lD)} sw={7} />
        </g>
        {/* gravatinha borboleta */}
        <g transform={`translate(${vira * 6} -118)`}>
          <Massa d="M0 0 C-10 -12 -26 -16 -28 -6 C-30 4 -28 14 -24 16 C-16 16 -8 8 0 0 Z" cor="#e5323f" sombra="#a81d2e" luz={4} brilho={[-18, -6, 5, 3]} sw={SWD} />
          <Massa d="M0 0 C10 -12 26 -16 28 -6 C30 4 28 14 24 16 C16 16 8 8 0 0 Z" cor="#e5323f" sombra="#a81d2e" luz={4} brilho={null} sw={SWD} />
          <Massa d="M-8 -8 L8 -8 L8 8 L-8 8 Z" cor="#e5323f" sombra="#a81d2e" luz={3} brilho={null} sw={SWD} />
          <circle cx={-16} cy={2} r={2.3} fill="#fff" opacity={0.85} /><circle cx={16} cy={2} r={2.3} fill="#fff" opacity={0.85} />
        </g>
      </g>
      {/* braços (mangas do jaleco) */}
      <Membro de={oE} ate={maoE} larg={13} cor={JALECO} k={0.16} lado={1} />
      <Membro de={oD} ate={maoD} larg={13} cor={JALECO} k={0.16} lado={-1} />
      {objE && <Em x={maoE[0]} y={maoE[1]}>{objE}</Em>}
      {objD && <Em x={maoD[0]} y={maoD[1]}>{objD}</Em>}
      {megafone && (
        <g transform={`translate(${f1(maoD[0])} ${f1(maoD[1])}) rotate(${megaAng})`}>
          {ondas.map((o, k) => (
            <g key={k} opacity={o.op}>
              <path d={`M${74 + o.r * 0.55} ${-16 - o.r * 0.62} Q${74 + o.r * 0.95} -16 ${74 + o.r * 0.55} ${-16 + o.r * 0.62}`} fill="none" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
              <path d={`M${74 + o.r * 0.55} ${-16 - o.r * 0.62} Q${74 + o.r * 0.95} -16 ${74 + o.r * 0.55} ${-16 + o.r * 0.62}`} fill="none" stroke={C.amarelo} strokeWidth={4} strokeLinecap="round" />
            </g>
          ))}
          {grito > 0.01 && [-40, -22, 22, 40].map((g, k) => {
            const r0 = 70 + ((a * 260 + k * 11) % 22), r1 = r0 + 26 + grito * 22, t = (g * Math.PI) / 180;
            return <path key={k} d={`M${72 + Math.cos(t) * r0} ${-16 + Math.sin(t) * r0} L${72 + Math.cos(t) * r1} ${-16 + Math.sin(t) * r1}`} stroke={C.linha} strokeWidth={5} strokeLinecap="round" opacity={grito} />;
          })}
          <Megafone />
        </g>
      )}
      <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={15} cor={cor} sombra={corS} lado={-1} fecha={fechaE} dedo={dedoE} />
      <Mao x={maoD[0]} y={maoD[1]} ang={megafone ? megaAng - 90 : bD.ang} r={15} cor={cor} sombra={corS} lado={1} fecha={megafone ? 0.9 : fechaD} dedo={megafone ? false : dedoD} />
    </g>
  );
};

/** sapatinho social marrom */
const Sapato: React.FC<{ x: number; y: number; lado: number }> = ({ x, y, lado }) => (
  <g transform={`translate(${x} ${y}) scale(${lado} 1)`}>
    <Massa d="M-14 -12 C-14 -22 4 -22 12 -14 C24 -12 30 -6 30 0 C30 5 26 6 22 6 L-12 6 C-18 6 -18 -4 -14 -12 Z" cor={SAPATO} sombra={SAPATO_S} luz={5} brilho={[2, -12, 7, 3]} sw={SW * 0.85} />
    <path d="M-15 3 L29 3" stroke={C.linha} strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** megafone amarelo; origem na alça (onde a mão segura); eixo do cone em y = −16 */
export const Megafone: React.FC = () => (
  <g>
    {/* alça */}
    <Massa d="M-8 -18 L8 -18 L9 10 C9 14 -9 14 -9 10 Z" cor="#5b5f6b" sombra="#3a3d46" luz={3} brilho={null} sw={SW * 0.8} />
    {/* bocal */}
    <Massa d="M-46 -24 L-22 -24 L-22 -8 L-46 -8 C-52 -8 -52 -24 -46 -24 Z" cor="#5b5f6b" sombra="#3a3d46" luz={3} brilho={null} sw={SW * 0.8} />
    {/* cone */}
    <Massa d="M-24 -28 L62 -54 C70 -40 70 8 62 22 L-24 -4 Z" cor={C.amarelo} sombra={C.amareloS} luz={9} brilho={[8, -34, 20, 5, -16]} corBrilho={C.amareloB} opBrilho={0.8}>
      <path d="M30 -48 L30 16" stroke={C.amareloS} strokeWidth={6} opacity={0.6} />
    </Massa>
    {/* boca do cone */}
    <Massa d="M62 -54 C76 -54 82 -32 82 -16 C82 0 76 22 62 22 C54 22 52 0 52 -16 C52 -32 54 -54 62 -54 Z" cor={C.branco} sombra="#d8d2e6" luz={4} brilho={null} sw={SW * 0.9}>
      <ellipse cx={68} cy={-16} rx={9} ry={28} fill="#3a3640" />
    </Massa>
  </g>
);
