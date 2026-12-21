// Ep. 22 — peças da PARTE 2 (item 1 "QUEM TÁ BRIGADO" + CTA-cena): envelope de oferta (cópia local idêntica à da parte 1),
// envelope "vivo" esperando no altar, altar da igreja, ampulheta, etiqueta ESPERANDO, fachada da casa (porta que bate),
// camiseta do irmão, fumacinha de briga, nuvem de briga, círculo vermelho à mão, tela com print REAL do app e o amanhecer dourado.
// Estilo Mascote v2: traço #3b2416, cor chapada, sombra mínima; quem usa põe filter="url(#t2)" no grupo.
import React from "react";
import { staticFile } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Fio, Somb } from "../../estilo/v2/base";
import { Arvore2, Ceu2, Flores2, Morro2, Nuvem2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { SH, SW } from "../17-como-vencer-a-tentacao/extra2";

const L = "#3b2416";
type Pt = [number, number];
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);

// =====================================================================================================================
// ENVELOPE DE OFERTA (brief item 7: branco #fbf3e2, contorno #3b2416, coração #c2513a, "OFERTA" à mão)
// =====================================================================================================================
export const ENV = { papel: "#fbf3e2", papelS: "#eedfc0", cor: "#c2513a", corS: "#9e3d2b" } as const;
const CORACAO = "M0 14 C-22 -2 -22 -22 -10 -22 C-4 -22 0 -16 0 -12 C0 -16 4 -22 10 -22 C22 -22 22 -2 0 14 Z";

/** Envelope de oferta, centro na origem (≈160 × 108). amassa 0..1 entorta; brilho 0..1 = luz macia + brilhinhos; aberto 0..1 levanta a aba. */
export const EnvelopeOferta2: React.FC<{ a?: number; amassa?: number; brilho?: number; aberto?: number; s?: number; id?: string }> = ({ a = 0, amassa = 0, brilho = 0, aberto = 0, s = 1 }) => {
  const sk = amassa * 7 * Math.sin(a * 9);
  const aba = 1 - 2 * c01(aberto);
  return (
    <g key={`q${Math.round(a * 30)}`} transform={`scale(${s})`} strokeLinejoin="round">
      {brilho > 0.01 && (
        <g>
          <ellipse cx={0} cy={0} rx={150} ry={118} fill="#fff3c4" opacity={0.85 * brilho} filter="url(#bri2)" />
          {[[-104, -64, 16], [108, -50, 13], [96, 66, 11], [-96, 58, 10]].map(([x, y, r], i) => {
            const R = r * brilho * (0.55 + 0.45 * Math.abs(Math.sin(a * 4 + i * 1.9)));
            return <path key={i} d={`M${x} ${y - R} Q${x + R * 0.2} ${y - R * 0.2} ${x + R} ${y} Q${x + R * 0.2} ${y + R * 0.2} ${x} ${y + R} Q${x - R * 0.2} ${y + R * 0.2} ${x - R} ${y} Q${x - R * 0.2} ${y - R * 0.2} ${x} ${y - R} Z`} fill="#fffaf0" stroke={L} strokeWidth={2.4} />;
          })}
        </g>
      )}
      <g transform={`skewX(${f1(sk)}) scale(${f1(1 - 0.06 * amassa)} ${f1(1 + 0.04 * amassa)})`}>
        <rect x={-80} y={-54} width={160} height={108} rx={9} fill={ENV.papel} stroke={L} strokeWidth={4.5} />
        <Somb d="M-80 34 L80 34 L80 54 L-80 54 Z" op={0.1} />
        <Fio d="M-76 50 L-26 14 M76 50 L26 14" sw={2.6} op={0.4} cor={L} />
        {amassa > 0.05 && <Fio d="M-30 -40 l18 30 l-10 22" sw={2.4} op={0.5 * amassa} cor={L} />}
        {/* aba (triângulo de cima); aberta = virada pra cima */}
        <g transform={`translate(0 -54) scale(1 ${f1(aba)}) translate(0 54)`}>
          <path d="M-78 -52 L0 12 L78 -52 Z" fill={aba > 0 ? ENV.papelS : "#f7ecd6"} stroke={L} strokeWidth={4} />
        </g>
        {/* selo de coração na ponta da aba */}
        <g transform={`translate(0 ${aba > 0 ? 6 : -60}) scale(1.05)`}>
          <path d={CORACAO} fill={ENV.cor} stroke={L} strokeWidth={3.4} />
          <path d="M-12 -14 q4 -5 9 -3" stroke="#f2a08a" strokeWidth={3.4} fill="none" strokeLinecap="round" />
        </g>
        <text x={0} y={44} textAnchor="middle" fontFamily={FONTE.mao} fontSize={30} fill={L} letterSpacing={1}>OFERTA</text>
      </g>
    </g>
  );
};

/** relogio de pulso pequeno (origem = centro do mostrador) */
const RelogioPulso: React.FC<{ a: number }> = ({ a }) => (
  <g strokeLinejoin="round">
    <rect x={-6} y={-16} width={12} height={32} rx={3} fill="#6e3b22" stroke={L} strokeWidth={2.4} />
    <circle r={11} fill="#fffaf0" stroke={L} strokeWidth={3} />
    <path d={`M0 0 L${f1(7 * Math.sin(a * 6))} ${f1(-7 * Math.cos(a * 6))} M0 0 L0 -5`} stroke={L} strokeWidth={2.2} strokeLinecap="round" />
  </g>
);

/**
 * Envelope "vivo" sentado (origem = assento, na quina do altar): pernas cruzadas penduradas, braços, olhos de tédio e relógio de pulso.
 * olha 0..1 = levanta o pulso e olha o relógio; bate = pé que bate; suspiro 0..1 = sopro de tédio.
 */
export const EnvelopeVivo: React.FC<{ a: number; olha?: number; bate?: number; suspiro?: number; brilho?: number }> = ({ a, olha = 0, bate = 0, suspiro = 0, brilho = 0 }) => {
  const resp = Math.sin(a * 2.6) * 1.5;
  const pe = bate * Math.abs(Math.sin(a * 9)) * 10;
  const mao: Pt = [70 - 26 * olha, -40 - 66 * olha];
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* perna de baixo (reta) e perna cruzada por cima */}
      <path d="M-18 -4 L-22 62" stroke={L} strokeWidth={13} fill="none" />
      <path d="M-18 -4 L-22 62" stroke="#f6edd8" strokeWidth={6} fill="none" />
      <ellipse cx={-14} cy={66} rx={17} ry={9} fill="#6e3b22" stroke={L} strokeWidth={3} />
      <g transform={`rotate(${f1(-pe * 0.6)} -22 24)`}>
        <path d="M22 -4 Q-8 14 -34 22 L-44 50" stroke={L} strokeWidth={13} fill="none" />
        <path d="M22 -4 Q-8 14 -34 22 L-44 50" stroke="#f6edd8" strokeWidth={6} fill="none" />
        <ellipse cx={-50} cy={54} rx={17} ry={9} fill="#6e3b22" stroke={L} strokeWidth={3} transform="rotate(-20 -50 54)" />
      </g>
      {/* corpo (envelope de pé) */}
      <g transform={`translate(0 ${f1(-58 + resp)})`}>
        {brilho > 0 && <ellipse cx={0} cy={0} rx={140} ry={110} fill="#fff3c4" opacity={0.6 * brilho} filter="url(#bri2)" />}
        <EnvelopeOferta2 a={a} />
        {/* braço esquerdo apoiado no altar */}
        <path d="M-78 10 Q-104 30 -100 54" stroke={L} strokeWidth={11} fill="none" />
        <path d="M-78 10 Q-104 30 -100 54" stroke="#f6edd8" strokeWidth={5} fill="none" />
        <circle cx={-100} cy={56} r={8} fill="#f6edd8" stroke={L} strokeWidth={3} />
        {/* braço direito com o relógio */}
        <path d={`M76 0 Q${f1(mao[0] + 40)} ${f1(mao[1] + 30)} ${f1(mao[0])} ${f1(mao[1])}`} stroke={L} strokeWidth={11} fill="none" />
        <path d={`M76 0 Q${f1(mao[0] + 40)} ${f1(mao[1] + 30)} ${f1(mao[0])} ${f1(mao[1])}`} stroke="#f6edd8" strokeWidth={5} fill="none" />
        <g transform={`translate(${f1(mao[0] + 10)} ${f1(mao[1] + 10)}) rotate(${f1(-30 - 30 * olha)})`}><RelogioPulso a={a} /></g>
        <circle cx={mao[0]} cy={mao[1]} r={8} fill="#f6edd8" stroke={L} strokeWidth={3} />
        {/* olhos de tédio (pálpebra caída) olhando pro relógio */}
        {[-24, 24].map((x) => (
          <g key={x} transform={`translate(${x} -20)`}>
            <ellipse rx={12} ry={14} fill="#fffaf0" stroke={L} strokeWidth={3} />
            <circle cx={f1(3 + 5 * olha)} cy={f1(3 - 7 * olha)} r={5.5} fill={L} />
            <path d="M-13 -2 Q0 -10 13 -2 L13 -16 L-13 -16 Z" fill={ENV.papelS} stroke={L} strokeWidth={2.6} />
          </g>
        ))}
        <path d="M-10 6 Q0 2 10 6" stroke={L} strokeWidth={3} fill="none" />
      </g>
      {suspiro > 0.02 && (
        <g opacity={1 - suspiro} transform={`translate(${f1(-30 - 40 * suspiro)} ${f1(-60 - 30 * suspiro)}) scale(${f1(0.5 + suspiro)})`}>
          <circle cx={0} cy={0} r={12} fill="#fffaf0" stroke={L} strokeWidth={2.6} />
          <circle cx={-16} cy={6} r={8} fill="#fffaf0" stroke={L} strokeWidth={2.6} />
        </g>
      )}
    </g>
  );
};

/** etiqueta de papel amarrada (ESPERANDO + ampulhetinha); origem = furo do barbante */
export const TagEsperando: React.FC<{ k?: number; rot?: number }> = ({ k = 1, rot = 0 }) => {
  if (k <= 0.01) return null;
  return (
    <g transform={`rotate(${f1(rot)}) scale(${f1(k)})`} strokeLinejoin="round">
      <path d="M0 0 C-10 -30 -30 -40 -54 -36" stroke={L} strokeWidth={3} fill="none" />
      <path d="M0 -14 L34 -34 L250 -34 L250 34 L34 34 L0 14 Z" fill="#f4e2b4" stroke={L} strokeWidth={5} />
      <circle cx={18} cy={0} r={7} fill="#fffaf0" stroke={L} strokeWidth={3} />
      <g transform="translate(58 0) scale(0.36)"><Ampulheta2 areia={0.4} /></g>
      <text x={160} y={13} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={38} fill={COR.verm} letterSpacing={1}>ESPERANDO</text>
    </g>
  );
};

// =====================================================================================================================
// ALTAR, AMPULHETA, VELA
// =====================================================================================================================
const Vela: React.FC<{ a: number; h?: number }> = ({ a, h = 64 }) => {
  const t = Math.sin(a * 11) * 2 + Math.sin(a * 17) * 1.4;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={0} cy={-h - 18} rx={22} ry={30} fill="#fff1c4" opacity={0.6} filter="url(#bri2)" />
      <rect x={-11} y={-h} width={22} height={h} rx={3} fill="#fbf6ea" stroke={L} strokeWidth={3.6} />
      <path d={`M0 ${-h - 2} C${f1(-9 + t)} ${-h - 14} ${f1(-3 + t)} ${-h - 26} ${f1(t * 1.6)} ${-h - 34} C${f1(6 + t)} ${-h - 22} ${f1(9 + t * 0.5)} ${-h - 12} 0 ${-h - 2} Z`} fill="#f3b44a" stroke={L} strokeWidth={3} />
      <path d={`M0 ${-h - 6} q${f1(-3 + t * 0.4)} -8 ${f1(t * 0.6)} -14`} stroke="#fff1c4" strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Altar (mesa de madeira com toalha branca e faixa vermelha, 2 velas). Origem = centro da base; 360 × 230. TOPO = -230. */
export const ALTAR_TOPO = -230;
export const Altar2: React.FC<{ a: number; velas?: boolean }> = ({ a, velas = true }) => (
  <g strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={210} ry={16} fill={L} opacity={0.14} />
    {/* pés */}
    {[-150, 150].map((x) => <rect key={x} x={x - 14} y={-90} width={28} height={92} fill="#87532f" stroke={L} strokeWidth={4} />)}
    {/* tampo */}
    <rect x={-182} y={-240} width={364} height={26} rx={6} fill="#a86d40" stroke={L} strokeWidth={4.5} />
    {/* toalha */}
    <path d="M-176 -232 L176 -232 L172 -94 Q150 -80 128 -94 Q106 -80 84 -94 Q62 -80 40 -94 Q18 -80 -4 -94 Q-26 -80 -48 -94 Q-70 -80 -92 -94 Q-114 -80 -136 -94 Q-158 -80 -174 -94 Z" fill="#fbf6ea" stroke={L} strokeWidth={4.5} />
    <Fio d="M-130 -200 q4 40 0 80 M120 -200 q4 40 -2 82" sw={2.4} op={0.35} cor={L} />
    {/* faixa vermelha com cruz */}
    <path d="M-34 -232 L34 -232 L34 -70 L0 -50 L-34 -70 Z" fill="#b4452f" stroke={L} strokeWidth={4} />
    <path d="M0 -206 L0 -126 M-22 -182 L22 -182" stroke="#f0c768" strokeWidth={7} strokeLinecap="round" />
    {velas && <g transform="translate(-140 -240)"><Vela a={a} /></g>}
    {velas && <g transform="translate(140 -240)"><Vela a={a + 1.3} /></g>}
  </g>
);

/** ampulheta (centro na origem, ≈ 90 × 140); areia 0..1 = quanto já caiu; corre = filete caindo */
export const Ampulheta2: React.FC<{ areia?: number; corre?: boolean; a?: number }> = ({ areia = 0.3, corre = false, a = 0 }) => {
  const top = 1 - c01(areia);
  return (
    <g strokeLinejoin="round">
      <rect x={-48} y={-74} width={96} height={16} rx={5} fill="#a86d40" stroke={L} strokeWidth={4} />
      <rect x={-48} y={58} width={96} height={16} rx={5} fill="#a86d40" stroke={L} strokeWidth={4} />
      <path d="M-34 -58 L34 -58 C34 -24 8 -10 6 0 C8 10 34 24 34 58 L-34 58 C-34 24 -8 10 -6 0 C-8 -10 -34 -24 -34 -58 Z" fill="#eef4f4" opacity={0.9} />
      {/* areia de cima e de baixo */}
      {top > 0.02 && <path d={`M${f1(-30 * Math.sqrt(top))} ${f1(-6 - 44 * top)} L${f1(30 * Math.sqrt(top))} ${f1(-6 - 44 * top)} L4 -4 L-4 -4 Z`} fill="#e3b45c" />}
      <path d={`M-32 56 L32 56 L${f1(10 + 20 * c01(areia))} ${f1(56 - 40 * c01(areia))} L${f1(-10 - 20 * c01(areia))} ${f1(56 - 40 * c01(areia))} Z`} fill="#e3b45c" />
      {corre && top > 0.02 && <path d={`M0 -2 L0 ${f1(54 - 40 * c01(areia))}`} stroke="#e3b45c" strokeWidth={3} strokeDasharray="6 4" strokeDashoffset={f1(-a * 60)} />}
      <path d="M-34 -58 L34 -58 C34 -24 8 -10 6 0 C8 10 34 24 34 58 L-34 58 C-34 24 -8 10 -6 0 C-8 -10 -34 -24 -34 -58 Z" fill="none" stroke={L} strokeWidth={4} />
      <path d="M-22 -48 q-4 18 6 30" stroke="#fffaf0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.9} />
      {[-42, 42].map((x) => <rect key={x} x={x - 5} y={-60} width={10} height={120} rx={3} fill="#87532f" stroke={L} strokeWidth={3} />)}
    </g>
  );
};

// =====================================================================================================================
// CASA (fachada de manhã) — porta com dobradiça à ESQUERDA; o lado de fora (onde ela fica) é à direita
// =====================================================================================================================
export const PORTA = { x0: 410, x1: 710, topo: 430, chao: 1004 } as const;
const PW = PORTA.x1 - PORTA.x0, PH = PORTA.chao - PORTA.topo;

/** fundo da casa: céu de manhã, morro, árvore, muro, fachada, janela com floreira. `pula` = vasos pulando (batida). */
export const CasaFundo: React.FC<{ id: string; a: number; pula?: number; treme?: number }> = ({ id, a, pula = 0, treme = 0 }) => (
  <g strokeLinejoin="round">
    <Ceu2 tipo="aurora" id={`${id}c`} />
    <Sol2 x={1640} y={210} r={58} />
    <Nuvem2 x={1180 + a * 6} y={150} s={0.9} />
    <Nuvem2 x={1820 - a * 4} y={360} s={0.6} op={0.85} />
    <Morro2 id={`${id}m1`} longe d="M800 760 C1100 690 1400 720 1700 690 C1850 680 1950 700 2120 690 L2120 1300 L800 1300 Z" cor="#cfe0b8" />
    <Arvore2 x={1560} y={900} s={1.25} seed={4} />
    <Arvore2 x={1840} y={930} s={0.95} seed={7} />
    <Morro2 id={`${id}m2`} d="M700 905 C1100 885 1500 900 2120 880 L2120 1300 L700 1300 Z" cor="#b9d08f">
      <path d="M900 1010 C1300 980 1700 990 2120 970" stroke="#efdcae" strokeWidth={60} fill="none" opacity={0.9} />
    </Morro2>
    <Tufos pts={[[1180, 960, 1.3], [1420, 990, 1.1], [1760, 980, 1.2]]} />
    <Flores2 pts={[[1320, 985, 1.1], [1660, 1000, 1]]} />
    {/* fachada */}
    <g transform={`translate(${f1(treme * 0.4)} 0)`}>
      <path d="M-120 170 L1010 170 L1010 1012 L-120 1012 Z" fill="#f1dcb0" stroke={L} strokeWidth={6} />
      <Somb d="M960 170 L1010 170 L1010 1012 L960 1012 Z" op={0.14} />
      <Fio d="M60 320 q30 -6 60 2 M820 760 q30 -6 60 2 M180 860 q24 -6 48 0" sw={2.6} op={0.35} cor={L} />
      {/* telhado */}
      <path d="M-160 92 L1060 92 L1040 186 L-140 186 Z" fill="#c46a4a" stroke={L} strokeWidth={6} />
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-130 + i * 92} 186 q46 26 92 0`} fill="#b45a3d" stroke={L} strokeWidth={4} />)}
      {/* janela com floreira (à esquerda da porta) */}
      <g transform="translate(150 430)">
        <rect x={-96} y={0} width={192} height={220} rx={8} fill="#cfe2ea" stroke={L} strokeWidth={5} />
        <path d="M0 0 L0 220 M-96 110 L96 110" stroke={L} strokeWidth={5} />
        <rect x={-96} y={0} width={192} height={220} rx={8} fill="#fff8e0" opacity={0.25} />
        <rect x={-150} y={-6} width={54} height={232} rx={4} fill="#7f9c6c" stroke={L} strokeWidth={4} />
        <rect x={96} y={-6} width={54} height={232} rx={4} fill="#7f9c6c" stroke={L} strokeWidth={4} />
        <g transform={`translate(0 ${f1(-pula * 18)})`}>
          <rect x={-110} y={214} width={220} height={44} rx={6} fill="#a86d40" stroke={L} strokeWidth={4.5} />
          <Flores2 pts={[[-70, 214, 1.1], [-10, 212, 1.2], [56, 214, 1.1]]} />
        </g>
      </g>
      {/* vaso na porta (lado de fora) */}
      <g transform={`translate(860 1004) rotate(${f1(-pula * 14)}) translate(0 ${f1(-pula * 26)})`}>
        <path d="M-40 -84 L40 -84 L30 0 L-30 0 Z" fill="#c46a4a" stroke={L} strokeWidth={4.5} />
        <rect x={-46} y={-96} width={92} height={16} rx={4} fill="#b45a3d" stroke={L} strokeWidth={4} />
        <g transform="translate(0 -96)">
          <path d="M0 0 C-30 -40 -60 -60 -70 -100 C-40 -90 -14 -60 0 0 M0 0 C20 -50 50 -80 72 -110 C72 -70 30 -40 0 0 M0 0 C-6 -60 4 -100 10 -130 C24 -90 12 -50 0 0" fill="#93a573" stroke={L} strokeWidth={4} />
        </g>
      </g>
      {/* batente + vão escuro da porta */}
      <path d={`M${PORTA.x0 - 34} ${PORTA.chao} L${PORTA.x0 - 34} ${PORTA.topo - 34} L${PORTA.x1 + 34} ${PORTA.topo - 34} L${PORTA.x1 + 34} ${PORTA.chao} Z`} fill="#a86d40" stroke={L} strokeWidth={6} />
      <rect x={PORTA.x0} y={PORTA.topo} width={PW} height={PH} fill="#5c3a22" stroke={L} strokeWidth={5} />
      <ellipse cx={(PORTA.x0 + PORTA.x1) / 2} cy={PORTA.topo + 160} rx={110} ry={150} fill="#f3c47a" opacity={0.35} filter="url(#bri2)" />
      {/* soleira */}
      <rect x={PORTA.x0 - 60} y={PORTA.chao - 6} width={PW + 120} height={30} rx={4} fill="#d9c7a2" stroke={L} strokeWidth={5} />
    </g>
  </g>
);

/** folha da porta (dobradiça em PORTA.x0). fecha 0..1: 0 = aberta (de quina, dentro), 1 = fechada. */
export const FolhaPorta: React.FC<{ fecha: number; treme?: number }> = ({ fecha, treme = 0 }) => {
  const k = 0.13 + 0.87 * c01(fecha);
  return (
    <g transform={`translate(${PORTA.x0} 0) scale(${f1(k)} 1) translate(${-PORTA.x0} 0) translate(${f1(treme)} 0)`} strokeLinejoin="round">
      <rect x={PORTA.x0} y={PORTA.topo} width={PW} height={PH} fill="#b5784a" stroke={L} strokeWidth={6} />
      <rect x={PORTA.x0 + 34} y={PORTA.topo + 40} width={PW - 68} height={200} rx={6} fill="none" stroke={L} strokeWidth={4} opacity={0.6} />
      <rect x={PORTA.x0 + 34} y={PORTA.topo + 290} width={PW - 68} height={230} rx={6} fill="none" stroke={L} strokeWidth={4} opacity={0.6} />
      <circle cx={PORTA.x1 - 36} cy={PORTA.topo + 290} r={13} fill="#e9b949" stroke={L} strokeWidth={4} />
      {fecha < 0.6 && <rect x={PORTA.x0} y={PORTA.topo} width={PW} height={PH} fill="#3b2416" opacity={0.35 * (1 - fecha / 0.6)} />}
    </g>
  );
};

// =====================================================================================================================
// IRMÃO (camiseta) E BRIGA
// =====================================================================================================================
/** camiseta do irmão (vai em objPeito da Ovelha2) */
export const Camiseta: React.FC<{ cor?: string }> = ({ cor = "#e0934f" }) => (
  <g strokeLinejoin="round">
    <path d="M-64 -132 C-40 -142 -24 -140 -16 -136 C-10 -124 10 -124 16 -136 C24 -140 40 -142 64 -132 C76 -104 76 -60 68 -30 C40 -22 -40 -22 -68 -30 C-76 -60 -76 -104 -64 -132 Z" fill={cor} stroke={L} strokeWidth={4} />
    <path d="M-16 -136 C-10 -124 10 -124 16 -136" fill="none" stroke={L} strokeWidth={3} />
    <path d="M-70 -76 L70 -76" stroke="#fbf3e2" strokeWidth={10} opacity={0.75} />
    <Fio d="M-50 -60 q10 6 18 18 M40 -110 q8 8 10 20" sw={2.4} op={0.4} cor={L} />
  </g>
);

/** fumacinha de briga: nuvenzinhas cinzas que sobem de (x,y) enquanto `k` > 0 (0..1 = intensidade) */
export const FumacaBrava: React.FC<{ a: number; x: number; y: number; k: number; s?: number; seed?: number }> = ({ a, x, y, k, s = 1, seed = 0 }) => {
  if (k <= 0.02) return null;
  return (
    <g strokeLinejoin="round">
      {[0, 1, 2, 3].map((i) => {
        const t = (a * 1.6 + i / 4 + seed * 0.13) % 1;
        const px = x + (Math.sin(i * 2.1 + seed) * 22 + Math.sin(a * 3 + i) * 10) * s, py = y - t * 150 * s;
        const r = (12 + 22 * t) * s * k;
        return (
          <g key={i} opacity={(1 - t) * k}>
            <circle cx={f1(px)} cy={f1(py)} r={f1(r)} fill="#8d827d" stroke={L} strokeWidth={3} />
            <circle cx={f1(px - r * 0.7)} cy={f1(py + r * 0.3)} r={f1(r * 0.6)} fill="#8d827d" stroke={L} strokeWidth={3} />
            <circle cx={f1(px - r * 0.25)} cy={f1(py - r * 0.2)} r={f1(r * 0.45)} fill="#b5aca6" />
          </g>
        );
      })}
    </g>
  );
};

/** raiozinho de briga (zigue-zague) entre dois pontos; pisca */
export const RaioBriga: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => (
  Math.floor(a * 10) % 3 === 2 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${f1(Math.sin(a * 13) * 8)})`}>
      <path d="M-40 -20 L-10 -6 L-20 6 L40 22 L6 2 L16 -8 Z" fill="#f3c24a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    </g>
  )
);

/** nuvem de briga de desenho animado (as duas ovelhas brigando lá dentro), com despertador tocando em cima. Centro na origem. */
export const NuvemBriga: React.FC<{ a: number; k?: number; toca?: number }> = ({ a, k = 1, toca = 1 }) => {
  if (k <= 0.01) return null;
  const j = (n: number) => Math.sin(a * 23 + n) * 6;
  const cs: [number, number, number][] = [[-170, 10, 110], [-60, -60, 130], [70, -50, 125], [180, 20, 105], [90, 80, 110], [-60, 90, 115], [0, 10, 140]];
  return (
    <g transform={`scale(${f1(k)}) rotate(${f1(Math.sin(a * 17) * 2)})`} strokeLinejoin="round" strokeLinecap="round">
      {/* cascos, orelhas e mangas saindo da nuvem */}
      <g transform={`translate(${f1(-230 + j(1))} ${f1(-40 + j(2))}) rotate(-30)`}><rect x={-34} y={-14} width={60} height={28} rx={12} fill="#2f3f63" stroke={L} strokeWidth={4} /><circle cx={-40} cy={0} r={16} fill="#8a5631" stroke={L} strokeWidth={4} /></g>
      <g transform={`translate(${f1(240 + j(3))} ${f1(40 + j(4))}) rotate(20)`}><rect x={-26} y={-14} width={60} height={28} rx={12} fill="#e0934f" stroke={L} strokeWidth={4} /><circle cx={40} cy={0} r={16} fill="#8a5631" stroke={L} strokeWidth={4} /></g>
      <g transform={`translate(${f1(-120 + j(5))} ${f1(160 + j(6))})`}><circle r={18} fill="#8a5631" stroke={L} strokeWidth={4} /></g>
      <g transform={`translate(${f1(150 + j(7))} ${f1(-150 + j(8))}) rotate(30)`}><ellipse rx={18} ry={34} fill="#fff7ea" stroke={L} strokeWidth={4} /></g>
      <g stroke={L} strokeWidth={10}>{cs.map(([x, y, r], i) => <circle key={i} cx={f1(x + j(i) * 0.6)} cy={f1(y + j(i + 9) * 0.6)} r={r} fill={L} />)}</g>
      <g>{cs.map(([x, y, r], i) => <circle key={i} cx={f1(x + j(i) * 0.6)} cy={f1(y + j(i + 9) * 0.6)} r={r} fill={i % 2 ? "#e6ded2" : "#d8cfc2"} />)}</g>
      {/* poeira e estrelinhas */}
      {[[-90, -20], [60, 30], [-20, 70], [120, -30]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${f1(a * 200 + i * 60)}) scale(${f1(0.7 + 0.3 * Math.abs(Math.sin(a * 8 + i)))})`}>
          <path d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" fill="#f3c24a" stroke={L} strokeWidth={3.4} />
        </g>
      ))}
      <path d="M-150 60 q14 -10 28 0 q14 10 28 0 M100 -100 q10 -12 22 -4" stroke={L} strokeWidth={4} fill="none" opacity={0.6} />
      {/* olhos bravos dentro da nuvem */}
      {[[-70, -10, 1], [70, 0, -1]].map(([x, y, l], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse rx={16} ry={18} fill="#fffaf0" stroke={L} strokeWidth={3.4} />
          <circle cx={l * 5} cy={2} r={7} fill={L} />
          <path d={`M${-22} ${-22 - l * 6} L${22} ${-22 + l * 6}`} stroke={L} strokeWidth={6} />
        </g>
      ))}
      {/* despertador tocando */}
      <g transform={`translate(0 -240) rotate(${f1(toca * Math.sin(a * 40) * 9)})`}>
        <path d="M-58 -34 l-22 -22 M58 -34 l22 -22" stroke={L} strokeWidth={8} />
        <circle cx={-44} cy={-52} r={20} fill="#c8392b" stroke={L} strokeWidth={4} />
        <circle cx={44} cy={-52} r={20} fill="#c8392b" stroke={L} strokeWidth={4} />
        <circle r={58} fill="#fffaf0" stroke={L} strokeWidth={6} />
        <circle r={58} fill="none" stroke="#c8392b" strokeWidth={8} opacity={0.9} />
        <path d="M0 0 L0 -34 M0 0 L24 10" stroke={L} strokeWidth={6} />
        {toca > 0.1 && <path d="M-92 -10 q-14 10 0 22 M92 -10 q14 10 0 22 M-108 -24 q-22 20 0 46 M108 -24 q22 20 0 46" stroke={L} strokeWidth={5} fill="none" opacity={toca} />}
      </g>
    </g>
  );
};

// =====================================================================================================================
// CTA: círculo vermelho, print real no celular, amanhecer
// =====================================================================================================================
/** círculo vermelho à mão que se desenha (k 0..1), centro (x,y), raios rx/ry */
export const CirculoMao: React.FC<{ x: number; y: number; rx: number; ry: number; k: number; sw?: number; rot?: number }> = ({ x, y, rx, ry, k, sw = 7, rot = -4 }) => {
  if (k <= 0) return null;
  const n = 60, voltas = 1.12;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const t = (i / n) * voltas * Math.PI * 2 - 2.2;
    const r = 1 + 0.06 * Math.sin(i * 0.37) + 0.05 * (i / n);
    return `${i ? "L" : "M"}${f1(Math.cos(t) * rx * r)} ${f1(Math.sin(t) * ry * r)}`;
  }).join(" ");
  const comp = Math.PI * (rx + ry) * voltas * 1.08;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot})`}>
      <path d={pts} fill="none" stroke={COR.verm} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={f1(comp)} strokeDashoffset={f1(comp * (1 - c01(k)))} />
    </g>
  );
};

/** prints REAIS do app (sem preço): altura de cada PNG (todos têm 1170 de largura) e a prova a circular (centro e raios, em fração da imagem) */
export const PRINTS: Record<string, { h: number; c?: [number, number, number, number] }> = {
  home: { h: 2532, c: [0.5, 0.5, 0.46, 0.07] },
  criacao: { h: 2532, c: [0.5, 0.515, 0.47, 0.14] },
  conversa_jose: { h: 2532, c: [0.52, 0.72, 0.47, 0.17] },
  mapa_gn: { h: 1992, c: [0.56, 0.645, 0.42, 0.19] },
  origens_caim: { h: 1992, c: [0.255, 0.415, 0.2, 0.055] },
  quiz: { h: 1992 },
  quiz_ok: { h: 1992 },
  familia: { h: 1992 },
  personagens_gn: { h: 1992 },
  sentimentos: { h: 1992 },
  livro_gn2: { h: 1992 },
  queda2: { h: 1992 },
  biblia_gn4: { h: 1992 },
};
/** geometria do print dentro da tela do celular (SW × SH, barra de status de 40 px): escala "preenche" e corta as bordas */
export const geoPrint = (n: string) => {
  const h = PRINTS[n]?.h ?? 2532;
  const k = Math.max(SW / 1170, (SH - 40) / h);
  const w = 1170 * k, hh = h * k;
  return { k, w, h: hh, x: (SW - w) / 2, y: 40 };
};
/** ponto (fração da imagem) → coordenada da tela do celular */
export const ptPrint = (n: string, fx: number, fy: number): Pt => {
  const g = geoPrint(n);
  return [g.x + fx * g.w, g.y + fy * g.h];
};

/** Tela do celular com o print REAL do app; `z` 0..1 = zoom na prova; `circ` 0..1 = círculo vermelho se desenhando. */
export const TelaPrint22: React.FC<{ n: string; z?: number; circ?: number }> = ({ n, z = 0, circ = 0 }) => {
  const g = geoPrint(n);
  const c = PRINTS[n]?.c;
  const [cx, cy] = c ? ptPrint(n, c[0], c[1]) : [SW / 2, SH / 2];
  const zz = 1 + 0.45 * c01(z);
  return (
    <g>
      <rect x={0} y={0} width={SW} height={SH} fill="#ffffff" />
      <g transform={`translate(${f1(cx)} ${f1(cy)}) scale(${f1(zz)}) translate(${f1(-cx)} ${f1(-cy)})`}>
        <image href={staticFile(`episodios/22-oferta-que-deus-recusa/app/${n}.png`)} x={g.x} y={g.y} width={g.w} height={g.h} preserveAspectRatio="none" />
        {c && <CirculoMao x={cx} y={cy} rx={c[2] * g.w + 10} ry={c[3] * g.h + 10} k={circ} sw={6} />}
      </g>
      <rect x={0} y={0} width={SW} height={40} fill="#ffffff" />
      <text x={34} y={28} fontFamily="Arial, sans-serif" fontWeight={700} fontSize={16} fill="#111">9:41</text>
      <g transform={`translate(${SW - 66} 16)`} fill="none" stroke="#111" strokeWidth={1.8}>
        <rect x={0} y={0} width={26} height={12} rx={3} /><rect x={3} y={3} width={17} height={6} fill="#111" stroke="none" /><path d="M28 4 l0 5" />
      </g>
    </g>
  );
};

/** amanhecer dourado e claro (tela 1920×1080) — a emenda com a parte 3 (primeira família ao amanhecer) */
export const Amanhecer: React.FC<{ id: string; a: number; sol?: number }> = ({ id, a, sol = 1 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f6d58c" />
        <stop offset="0.55" stopColor="#fbe7b6" />
        <stop offset="1" stopColor="#fff6de" />
      </linearGradient>
    </defs>
    <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#${id}g)`} />
    <ellipse cx={960} cy={900} rx={900} ry={420} fill="#fffaf0" opacity={0.75} filter="url(#nev2)" />
    <g filter="url(#t2)">
      <Sol2 x={960} y={1000 - 170 * sol} r={92} cor="#fde6a6" />
      <Nuvem2 x={420 + a * 10} y={300} s={1.1} cor="#fff4dc" />
      <Nuvem2 x={1500 - a * 8} y={220} s={0.85} cor="#fff4dc" espelha />
      <Nuvem2 x={1180 + a * 6} y={470} s={0.6} cor="#fff4dc" op={0.9} />
    </g>
  </g>
);

// =====================================================================================================================
// I1d: conversa com o irmão (tela de mensagem DESENHADA — não é print do app) e celular pequeno na mão
// =====================================================================================================================
const CH = { topo: "#5b3b2a", fundo: "#efe4d0", eles: "#fffdf7", meu: "#d6ecc0", cinza: "#8f8173", verde: "#5f8a4e" } as const;
/** relógio pequeno de "faz tempo" (centro na origem) */
const Relogim: React.FC<{ a: number; gira?: number; s?: number; cor?: string }> = ({ a, gira = 0, s = 1, cor = CH.cinza }) => (
  <g transform={`scale(${s})`}>
    <circle r={11} fill="#fffdf7" stroke={cor} strokeWidth={2.6} />
    <path d={`M0 0 L0 -7 M0 0 L${f1(6 * Math.cos(a * 9 * gira))} ${f1(6 * Math.sin(a * 9 * gira))}`} stroke={cor} strokeWidth={2.4} strokeLinecap="round" />
  </g>
);
/**
 * Conversa com o "Mano" (tela SW×SH). destaque 0..1 = a última mensagem dele pulsa; visto 0..1 = "Visto" e relógio em vermelho;
 * teia 0..1 = teia de aranha no canto (faz tempo); teclado 0..1 = teclado subindo; txt = o que ela digita; enviado ≥ 0 = s desde o envio.
 */
export const TelaChat: React.FC<{ a: number; destaque?: number; visto?: number; teia?: number; teclado?: number; txt?: string; enviado?: number }> = ({
  a, destaque = 0, visto = 0, teia = 0, teclado = 0, txt = "", enviado = -1,
}) => {
  const kb = c01(teclado);
  const yIn = SH - 92 - 250 * kb; // campo de digitar
  const env = enviado >= 0, kEnv = env ? c01(enviado / 0.3) : 0;
  const cursor = Math.floor(a * 2.5) % 2 === 0;
  const pul = 1 + 0.06 * destaque * Math.sin(a * 12);
  const vermelho = visto > 0.05;
  return (
    <g fontFamily={FONTE.corrido}>
      <rect x={0} y={0} width={SW} height={SH} fill={CH.fundo} />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 97) % SW} cy={130 + ((i * 53) % 620)} r={2.4} fill="#d9ccb4" />)}
      {/* topo: voltar, avatar do irmão (ovelha de camiseta), nome */}
      <rect x={0} y={0} width={SW} height={122} fill={CH.topo} />
      <text x={34} y={28} fontSize={18} fill="#f6edd8">9:41</text>
      <path d="M26 84 l-12 -12 l12 -12" stroke="#f6edd8" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(76 74)">
        <circle r={27} fill="#e0934f" stroke="#2b1d17" strokeWidth={2.6} />
        <ellipse cx={0} cy={-2} rx={17} ry={16} fill="#fff7ea" stroke="#2b1d17" strokeWidth={2.2} />
        <circle cx={-6} cy={-3} r={2.4} fill="#2b1d17" /><circle cx={6} cy={-3} r={2.4} fill="#2b1d17" />
        <ellipse cx={-19} cy={-6} rx={6} ry={4} fill="#fff7ea" stroke="#2b1d17" strokeWidth={2} /><ellipse cx={19} cy={-6} rx={6} ry={4} fill="#fff7ea" stroke="#2b1d17" strokeWidth={2} />
      </g>
      <text x={114} y={70} fontFamily={FONTE.titulo} fontSize={30} fill="#f6edd8">Mano</text>
      <text x={114} y={98} fontSize={17} fill="#e3cfb4">visto por último há 5 meses</text>
      {/* teia no canto (faz tempo) */}
      {teia > 0.02 && (
        <g transform={`translate(${SW} 122) scale(${f1(c01(teia))})`} stroke="#9a8b7a" strokeWidth={1.8} fill="none" opacity={0.85}>
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 0 L${f1(-120 * Math.cos((i * Math.PI) / 8))} ${f1(120 * Math.sin((i * Math.PI) / 8))}`} />)}
          {[40, 75, 110].map((r) => <path key={r} d={`M${-r} 0 Q${-r * 0.75} ${r * 0.25} ${f1(-r * 0.92)} ${f1(r * 0.38)} Q${-r * 0.6} ${r * 0.55} ${f1(-r * 0.71)} ${f1(r * 0.71)} Q${-r * 0.4} ${r * 0.75} ${f1(-r * 0.38)} ${f1(r * 0.92)} Q${-r * 0.15} ${r * 0.9} 0 ${r}`} />)}
        </g>
      )}
      {/* data */}
      <rect x={SW / 2 - 76} y={146} width={152} height={30} rx={15} fill="#e2d4bb" />
      <text x={SW / 2} y={167} textAnchor="middle" fontSize={17} fill="#6e5f50">14 DE MARÇO</text>
      {/* a última mensagem dele */}
      <g transform={`translate(16 192) translate(0 50) scale(${f1(pul)}) translate(0 -50)`}>
        {destaque > 0.02 && <rect x={-8} y={-8} width={330} height={120} rx={24} fill="#f6d55c" opacity={0.55 * destaque} />}
        <path d="M0 10 Q0 0 12 0 L302 0 Q314 0 314 12 L314 92 Q314 104 302 104 L18 104 L0 112 L4 94 Q0 90 0 82 Z" fill={CH.eles} stroke="#c9b89c" strokeWidth={2} />
        <text x={16} y={42} fontSize={30} fill="#2b1d17">oi… a gente pode</text>
        <text x={16} y={80} fontSize={30} fill="#2b1d17">conversar?</text>
        <text x={302} y={96} textAnchor="end" fontSize={17} fill={CH.cinza}>21:47</text>
      </g>
      {/* visto + relógio (sem resposta) */}
      <g transform="translate(30 340)">
        <Relogim a={a} gira={visto} s={1.3 + 0.3 * visto} cor={vermelho ? COR.verm : CH.cinza} />
        <text x={24} y={8} fontSize={24} fill={vermelho ? COR.verm : CH.cinza} fontFamily={vermelho ? FONTE.titulo : FONTE.corrido}>✓✓ Visto · sem resposta</text>
      </g>
      {/* a resposta dela, enviada */}
      {env && (
        <g transform={`translate(${SW - 14} ${lerpN(yIn - 30, 390, kEnv)}) scale(${f1(0.7 + 0.3 * kEnv)})`} opacity={kEnv}>
          <path d="M0 10 Q0 0 -12 0 L-318 0 Q-330 0 -330 12 L-330 70 Q-330 82 -318 82 L-18 82 L0 90 L-4 72 Q0 68 0 60 Z" fill={CH.meu} stroke="#a9c48e" strokeWidth={2} />
          <text x={-316} y={44} fontSize={29} fill="#2b1d17">me desculpa, mano 🙏</text>
          <text x={-14} y={74} textAnchor="end" fontSize={17} fill={CH.verde}>agora ✓✓</text>
        </g>
      )}
      {/* campo de digitar (+ teclado) */}
      <rect x={0} y={yIn - 14} width={SW} height={SH - yIn + 14} fill="#f7f0e2" />
      <rect x={14} y={yIn} width={SW - 92} height={58} rx={29} fill="#fff" stroke="#c9b89c" strokeWidth={2.4} />
      {txt ? (
        <text x={28} y={yIn + 39} fontSize={27} fill="#2b1d17">{txt}{cursor && !env ? "|" : ""}</text>
      ) : (
        <text x={32} y={yIn + 37} fontSize={21} fill="#a09078">Mensagem</text>
      )}
      <g transform={`translate(${SW - 44} ${yIn + 29})`}>
        <circle r={27} fill={txt ? CH.verde : "#b9ab92"} stroke="#2b1d17" strokeWidth={2.4} />
        <path d="M-11 -2 L13 -11 L4 13 L0 2 Z" fill="#fffdf7" stroke="#2b1d17" strokeWidth={1.8} strokeLinejoin="round" />
      </g>
      {kb > 0.01 && (
        <g transform={`translate(0 ${f1(SH - 250 * kb)})`}>
          <rect x={0} y={0} width={SW} height={250} fill="#ddd3c3" />
          {[0, 1, 2].map((r) => Array.from({ length: 10 - r }, (_, i) => (
            <rect key={`${r}${i}`} x={8 + r * 17 + i * 35.5} y={14 + r * 54} width={30} height={44} rx={6} fill="#fbf7ef" stroke="#c2b6a2" strokeWidth={1.2} />
          )))}
          <rect x={70} y={180} width={228} height={44} rx={8} fill="#fbf7ef" stroke="#c2b6a2" strokeWidth={1.2} />
        </g>
      )}
    </g>
  );
};
const lerpN = (x: number, y: number, k: number) => x + (y - x) * k;

/** celular pequeno na mão/no bolso (centro na origem, 54 × 100); vibra = 0..1 (risquinhos + tremida); luz = tela acesa */
export const CelularMini: React.FC<{ a: number; vibra?: number; luz?: number }> = ({ a, vibra = 0, luz = 1 }) => {
  const dx = vibra > 0 ? Math.sin(a * 80) * 3 * vibra : 0;
  return (
    <g strokeLinejoin="round">
      <g transform={`translate(${f1(dx)} 0)`}>
        <rect x={-27} y={-50} width={54} height={100} rx={10} fill="#2f2a2e" stroke={L} strokeWidth={3.6} />
        <rect x={-21} y={-42} width={42} height={82} rx={6} fill={luz > 0.5 ? CH.fundo : "#15121a"} />
        {luz > 0.5 && <rect x={-21} y={-42} width={42} height={18} rx={4} fill={CH.topo} />}
        {luz > 0.5 && <rect x={-17} y={-16} width={28} height={14} rx={5} fill="#fffdf7" />}
      </g>
      {vibra > 0.05 && (
        <g stroke={L} strokeWidth={3.4} strokeLinecap="round" fill="none" opacity={vibra}>
          <path d="M-40 -26 q-8 10 0 20 M-50 -34 q-12 18 0 36 M40 -26 q8 10 0 20 M50 -34 q12 18 0 36" />
        </g>
      )}
    </g>
  );
};
