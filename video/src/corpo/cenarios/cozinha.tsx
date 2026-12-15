// CENÁRIO · COZINHA/LANCHONETE (mundo de fora) — ep01, cena 8. Quente, claro e fofo (contraste com o "dentro").
//
// MUNDO: 1920x1080 padrão; desenhado de x −240…2160, y −160…1240.
// CAMADAS: <CozinhaFundo/> → personagem "Você" sentado (Voce sentado, pés em COZ.voce) → <Mesa/> (na frente; cobre colo e banqueta).
// MESA: origem = pés do Você. Tampo (superfície) em y = −96·s (padrão s=1,5 ⇒ tampo em y=866 do mundo); a toalha cai até o chão.
//       O hambúrguer nas mãos do Você (≈ −132 em escala 1) fica logo acima do tampo.
import React from "react";
import { C, FONTE, Massa, Pt, Risco, useUid } from "../base";
import { curvaPor, seededList } from "./comum";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
const X0 = -240, X1 = 2160, Y0 = -160, Y1 = 1240;

export const COZ = {
  area: { x0: X0, x1: X1, y0: Y0, y1: Y1 },
  /** pés do Você sentado (escala sugerida 1,5) — a Mesa usa a mesma origem */
  voce: { x: 960, y: 1010, s: 1.5 },
  /** y do tampo da mesa no mundo (com os padrões) */
  tampo: 1010 - 96 * 1.5,
  /** chão (rodapé) */
  chao: 860,
  janela: { x: 1170, y: 130, w: 470, h: 390 },
};

const PAREDE = "#ffe6c2", PAREDE_S = "#f6cf9c", AZUL = "#bfeee0", MADEIRA = "#c98a52", MADEIRA_S = "#93592f";

/* ================================================================== FUNDO */
export const CozinhaFundo: React.FC<{ a: number }> = ({ a }) => {
  const id = useUid("cz");
  const chao = COZ.chao;
  return (
    <g>
      <defs>
        <pattern id={id + "p"} width={60} height={60} patternUnits="userSpaceOnUse">
          <rect width={60} height={60} fill={PAREDE} />
          <circle cx={15} cy={15} r={4} fill={PAREDE_S} />
          <circle cx={45} cy={45} r={4} fill={PAREDE_S} />
          <path d="M45 10 l3 6 l-6 0 Z" fill="#ffd0a6" />
        </pattern>
        <pattern id={id + "z"} width={64} height={64} patternUnits="userSpaceOnUse" patternTransform="translate(0 560)">
          <rect width={64} height={64} fill="#f6fffc" />
          <rect width={32} height={32} fill={AZUL} />
          <rect x={32} y={32} width={32} height={32} fill={AZUL} />
          <path d="M0 0 L64 0 M0 32 L64 32 M0 0 L0 64 M32 0 L32 64" stroke="#8cc9b8" strokeWidth={2.5} />
          <ellipse cx={10} cy={8} rx={6} ry={2.5} fill="#fff" opacity={0.8} />
        </pattern>
      </defs>
      {/* parede com papel de bolinhas */}
      <rect x={X0} y={Y0} width={X1 - X0} height={chao - Y0} fill={`url(#${id}p)`} />
      {/* luz da janela na parede */}
      <path d={`M${COZ.janela.x - 60} ${COZ.janela.y + 40} L${COZ.janela.x - 480} ${chao} L${COZ.janela.x + 200} ${chao} L${COZ.janela.x + COZ.janela.w} ${COZ.janela.y + COZ.janela.h}`} fill="#fff6d8" opacity={0.35} />
      {/* azulejos (barrado) */}
      <rect x={X0} y={560} width={X1 - X0} height={chao - 560} fill={`url(#${id}z)`} />
      <Massa d={`M${X0} 546 L${X1} 546 L${X1} 572 L${X0} 572 Z`} cor={C.verm} sombra="#c42a2a" luz={5} brilho={null} />
      <path d={`M${X0} 552 L${X1} 552`} stroke="#ff8a8a" strokeWidth={4} />
      {/* chão quadriculado em perspectiva */}
      <Chao />
      <Massa d={`M${X0} ${chao - 18} L${X1} ${chao - 18} L${X1} ${chao + 4} L${X0} ${chao + 4} Z`} cor={MADEIRA} sombra={MADEIRA_S} luz={4} brilho={null} />
      <Janela a={a} />
      <Cardapio a={a} />
      <Relogio a={a} x={1790} y={210} />
      <Balcao a={a} />
      <Prateleira a={a} />
      {/* luminária pendente sobre a mesa */}
      <Luminaria a={a} />
      {/* vaso grande no canto direito */}
      <Planta a={a} x={1860} y={chao + 40} s={1.3} />
    </g>
  );
};

const Chao: React.FC = () => {
  const chao = COZ.chao, vp: Pt = [960, 200];
  const linhas = [0, 22, 50, 86, 132, 190, 262, 350, 460];
  const cols = Array.from({ length: 25 }, (_, i) => X0 - 400 + i * 130);
  const xAt = (xb: number, y: number) => vp[0] + (xb - vp[0]) * ((y - vp[1]) / (Y1 - vp[1]));
  return (
    <g>
      <rect x={X0} y={chao} width={X1 - X0} height={Y1 - chao} fill="#fff1e0" />
      {linhas.slice(0, -1).map((d0, r) => cols.slice(0, -1).map((xb, c) => {
        if ((r + c) % 2) return null;
        const y0 = chao + d0, y1 = chao + linhas[r + 1];
        return <path key={r * 40 + c} d={`M${f1(xAt(xb, y0))} ${y0} L${f1(xAt(cols[c + 1], y0))} ${y0} L${f1(xAt(cols[c + 1], y1))} ${y1} L${f1(xAt(xb, y1))} ${y1} Z`} fill="#ef6a5e" />;
      }))}
      <rect x={X0} y={chao} width={X1 - X0} height={Y1 - chao} fill="#fff" opacity={0.08} />
    </g>
  );
};

/** janela com céu, nuvens andando, morros e cortina xadrez; vaso no peitoril */
const Janela: React.FC<{ a: number }> = ({ a }) => {
  const { x, y, w, h } = COZ.janela;
  const id = useUid("jn");
  return (
    <g>
      <defs>
        <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
        <pattern id={id + "x"} width={36} height={36} patternUnits="userSpaceOnUse">
          <rect width={36} height={36} fill="#fff" />
          <rect width={18} height={36} fill="#ff7b7b" opacity={0.75} />
          <rect width={36} height={18} fill="#ff7b7b" opacity={0.75} />
        </pattern>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill="#8fd3ff" />
        <rect x={x} y={y + h * 0.55} width={w} height={h * 0.45} fill="#bfe8ff" />
        <circle cx={x + w * 0.78} cy={y + 90} r={44} fill="#ffe36a" stroke={C.linha} strokeWidth={4} />
        <circle cx={x + w * 0.78} cy={y + 90} r={62} fill="#fff3a0" opacity={0.35} />
        {[0, 1, 2].map((i) => {
          const cx = x + ((((a * (10 + i * 6) + i * 190) % (w + 260)) + w + 260) % (w + 260)) - 130, cy = y + 60 + i * 70;
          return <Massa key={i} d={curvaPor([[cx - 70, cy + 18], [cx - 50, cy - 10], [cx - 10, cy - 24], [cx + 30, cy - 12], [cx + 66, cy + 4], [cx + 60, cy + 22]], true)} cor="#fff" sombra="#d9ecf8" luz={6} brilho={null} sw={3.5} />;
        })}
        <path d={`M${x} ${y + h * 0.78} Q${x + w * 0.3} ${y + h * 0.6} ${x + w * 0.6} ${y + h * 0.75} T${x + w} ${y + h * 0.68} L${x + w} ${y + h} L${x} ${y + h} Z`} fill="#8fd16a" stroke={C.linha} strokeWidth={3.5} />
        <path d={`M${x} ${y + h * 0.88} Q${x + w * 0.4} ${y + h * 0.76} ${x + w} ${y + h * 0.86} L${x + w} ${y + h} L${x} ${y + h} Z`} fill="#6cbf55" stroke={C.linha} strokeWidth={3.5} />
        {[0.15, 0.32, 0.7].map((k, i) => (
          <g key={i} transform={`translate(${x + w * k} ${y + h * 0.74 - i * 8})`}>
            <path d="M0 0 L0 -30" stroke={C.linha} strokeWidth={6} />
            <circle cx={0} cy={-40} r={20} fill="#4fae4a" stroke={C.linha} strokeWidth={3.5} />
          </g>
        ))}
      </g>
      {/* caixilho */}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#fffaf3" strokeWidth={22} />
      <path d={`M${x + w / 2} ${y} L${x + w / 2} ${y + h} M${x} ${y + h * 0.48} L${x + w} ${y + h * 0.48}`} stroke="#fffaf3" strokeWidth={14} />
      <rect x={x - 11} y={y - 11} width={w + 22} height={h + 22} fill="none" stroke={C.linha} strokeWidth={4.5} />
      <rect x={x + 11} y={y + 11} width={w - 22} height={h - 22} fill="none" stroke={C.linha} strokeWidth={3} />
      <path d={`M${x + 30} ${y + 30} L${x + 90} ${y + 30} L${x + 30} ${y + 120} Z`} fill="#fff" opacity={0.35} />
      {/* peitoril */}
      <Massa d={`M${x - 40} ${y + h + 6} L${x + w + 40} ${y + h + 6} L${x + w + 40} ${y + h + 30} L${x - 40} ${y + h + 30} Z`} cor="#fffaf3" sombra="#e6d8c8" luz={5} brilho={null} />
      {/* bando de cortina + cortinas presas */}
      {[-1, 1].map((l) => {
        const bx = l < 0 ? x - 46 : x + w + 46, sw = Math.sin(a * 1.1 + l) * 6;
        const d = l < 0
          ? `M${bx} ${y - 30} L${bx + 120} ${y - 30} C${bx + 100} ${y + 120} ${bx + 40 + sw} ${y + 200} ${bx + 46} ${y + 260} C${bx + 60} ${y + 320} ${bx + 70} ${y + 380} ${bx + 80} ${y + h + 20} L${bx - 10} ${y + h + 20} Z`
          : `M${bx} ${y - 30} L${bx - 120} ${y - 30} C${bx - 100} ${y + 120} ${bx - 40 + sw} ${y + 200} ${bx - 46} ${y + 260} C${bx - 60} ${y + 320} ${bx - 70} ${y + 380} ${bx - 80} ${y + h + 20} L${bx + 10} ${y + h + 20} Z`;
        return (
          <g key={l}>
            <path d={d} fill={`url(#${id}x)`} stroke={C.linha} strokeWidth={4.5} strokeLinejoin="round" />
            <path d={`M${bx + l * -30} ${y} Q${bx + l * -50} ${y + 120} ${bx + l * -36} ${y + 250}`} stroke="#d94a4a" strokeWidth={5} fill="none" opacity={0.5} />
            <ellipse cx={bx + (l < 0 ? 46 : -46)} cy={y + 262} rx={30} ry={12} fill={C.amarelo} stroke={C.linha} strokeWidth={3.5} />
          </g>
        );
      })}
      <Massa d={`M${x - 70} ${y - 46} L${x + w + 70} ${y - 46} L${x + w + 70} ${y + 10} Q${x + w * 0.75} ${y + 40} ${x + w / 2} ${y + 10} Q${x + w * 0.25} ${y + 40} ${x - 70} ${y + 10} Z`} cor="#ff7b7b" sombra="#d94a4a" luz={6} brilho={null}>
        <path d={`M${x - 70} ${y - 30} L${x + w + 70} ${y - 30}`} stroke="#fff" strokeWidth={8} strokeDasharray="18 18" />
      </Massa>
      <Tubo2 x0={x - 90} x1={x + w + 90} y={y - 52} />
      {/* plantinhas no peitoril */}
      <Planta a={a} x={x + 90} y={y + h + 8} s={0.7} />
      <g transform={`translate(${x + w - 90} ${y + h + 8})`}>
        <Massa d="M-24 0 L24 0 L20 -36 L-20 -36 Z" cor="#e07a4a" sombra="#b85a30" luz={4} brilho={null} sw={4} />
        <Massa d="M-12 -36 C-14 -70 14 -70 12 -36 Z" cor="#6cbf55" sombra="#4a9a3a" luz={4} brilho={[-4, -58, 3, 6, 0]} sw={4}>
          {[-48, -60, -44].map((yy, i) => <path key={i} d={`M${-6 + i * 6} ${yy} l-5 -3 M${-6 + i * 6} ${yy} l5 -3`} stroke="#fff" strokeWidth={2} />)}
        </Massa>
        <circle cx={0} cy={-68} r={6} fill="#ff7ab0" stroke={C.linha} strokeWidth={2.5} />
      </g>
    </g>
  );
};

const Tubo2: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <g>
    <path d={`M${x0} ${y} L${x1} ${y}`} stroke={C.linha} strokeWidth={16} strokeLinecap="round" />
    <path d={`M${x0} ${y} L${x1} ${y}`} stroke={MADEIRA} strokeWidth={8} strokeLinecap="round" />
    <circle cx={x0} cy={y} r={13} fill={MADEIRA_S} stroke={C.linha} strokeWidth={4} />
    <circle cx={x1} cy={y} r={13} fill={MADEIRA_S} stroke={C.linha} strokeWidth={4} />
  </g>
);

/** planta em vaso com folhas balançando */
const Planta: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-60, -30, 0, 30, 60, -45, 45].map((g, i) => {
      const bal = 4 * Math.sin(a * 1.6 + i);
      const L = 110 + (i % 3) * 20;
      return (
        <g key={i} transform={`translate(0 -70) rotate(${g + bal})`}>
          <Massa d={`M0 0 C-22 ${-L * 0.3} -18 ${-L * 0.8} 0 ${-L} C18 ${-L * 0.8} 22 ${-L * 0.3} 0 0 Z`} cor={i % 2 ? "#5cb85a" : "#4aa64a"} sombra="#2f7f3a" luz={6} brilho={null} sw={4}>
            <path d={`M0 -6 L0 ${-L + 10}`} stroke="#8fd16a" strokeWidth={3} />
          </Massa>
        </g>
      );
    })}
    <Massa d="M-56 0 L56 0 L64 -76 L-64 -76 Z" cor="#e07a4a" sombra="#b85a30" luz={8} brilho={[-30, -60, 12, 4, 0]} corBrilho="#ffb08a" opBrilho={0.8}>
      <path d="M-62 -50 L62 -50" stroke="#fff" strokeWidth={6} opacity={0.6} />
    </Massa>
    <Massa d="M-70 -76 L70 -76 L70 -92 L-70 -92 Z" cor="#e98a5a" sombra="#b85a30" luz={3} brilho={null} />
  </g>
);

/** quadro-negro de cardápio */
const Cardapio: React.FC<{ a: number }> = ({ a }) => (
  <g transform={`translate(240 150) rotate(${-2 + 0.3 * Math.sin(a * 0.8)})`}>
    <path d="M150 -60 L40 0 M150 -60 L260 0" stroke={C.linha} strokeWidth={3} />
    <circle cx={150} cy={-60} r={7} fill={C.metal} stroke={C.linha} strokeWidth={3} />
    <Massa d="M0 0 L300 0 L300 250 L0 250 Z" cor={MADEIRA} sombra={MADEIRA_S} luz={8} brilho={null} />
    <rect x={16} y={16} width={268} height={218} rx={4} fill="#2f4a3a" stroke={C.linha} strokeWidth={3.5} />
    <text x={150} y={62} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill="#fff8e0">LANCHES</text>
    <path d="M60 74 Q150 84 240 74" stroke="#ffd45a" strokeWidth={3} fill="none" />
    {[["X-BÚRGUER", "12"], ["BATATA", "8"], ["REFRI", "5"]].map(([t, p], i) => (
      <g key={i}>
        <text x={36} y={118 + i * 40} fontFamily={FONTE.mao} fontSize={30} fill="#fff8e0">{t}</text>
        <text x={264} y={118 + i * 40} textAnchor="end" fontFamily={FONTE.mao} fontSize={30} fill="#ffd45a">{p}</text>
        <path d={`M${150} ${110 + i * 40} L${220} ${110 + i * 40}`} stroke="#fff8e0" strokeWidth={2} strokeDasharray="3 6" opacity={0.6} />
      </g>
    ))}
    <path d="M232 210 q10 -18 20 0" stroke="#ff8fa3" strokeWidth={3} fill="none" />
    <circle cx={238} cy={204} r={2.5} fill="#ff8fa3" /><circle cx={248} cy={204} r={2.5} fill="#ff8fa3" />
  </g>
);

/** relógio de parede com ponteiros andando */
const Relogio: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => {
  const seg = (a * 6) % 360, min = 120 + a * 0.4;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Massa d="M-70 0 A70 70 0 1 1 70 0 A70 70 0 1 1 -70 0 Z" cor={C.verm} sombra="#c42a2a" luz={8} brilho={[-30, -40, 16, 8, -30]} />
      <circle r={54} fill="#fffaf3" stroke={C.linha} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -46 L0 -38" transform={`rotate(${i * 30})`} stroke={C.linha} strokeWidth={i % 3 ? 2.5 : 4.5} strokeLinecap="round" />)}
      <path d="M0 0 L0 -26" transform={`rotate(${min / 12 + 300})`} stroke={C.linha} strokeWidth={6} strokeLinecap="round" />
      <path d="M0 0 L0 -40" transform={`rotate(${min})`} stroke={C.linha} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M0 8 L0 -44" transform={`rotate(${seg})`} stroke={C.verm} strokeWidth={2.5} strokeLinecap="round" />
      <circle r={5} fill={C.linha} />
    </g>
  );
};

/** balcão com armário, liquidificador, cúpula de bolo e pote de biscoito */
const Balcao: React.FC<{ a: number }> = () => {
  const y0 = 650, chao = COZ.chao;
  return (
    <g>
      <Massa d={`M${X0} ${chao} L${X0} ${y0} L620 ${y0} L620 ${chao} Z`} cor="#ff9a8a" sombra="#e0705f" luz={10} brilho={null}>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-200 + i * 205} y={y0 + 40} width={180} height={chao - y0 - 60} rx={10} fill="none" stroke="#e0705f" strokeWidth={6} />)}
      </Massa>
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x={-200 + i * 205} y={y0 + 40} width={180} height={chao - y0 - 60} rx={10} fill="none" stroke={C.linha} strokeWidth={3} /><circle cx={-200 + i * 205 + (i % 2 ? 24 : 156)} cy={y0 + 110} r={8} fill={C.amarelo} stroke={C.linha} strokeWidth={3} /></g>)}
      <Massa d={`M${X0} ${y0 - 26} L640 ${y0 - 26} L640 ${y0 + 6} L${X0} ${y0 + 6} Z`} cor="#fffaf3" sombra="#e2d6c8" luz={5} brilho={[300, y0 - 20, 200, 3, 0]} corBrilho="#fff" opBrilho={0.9} />
      {/* liquidificador */}
      <g transform={`translate(110 ${y0 - 26})`}>
        <Massa d="M-34 0 L34 0 L28 -46 L-28 -46 Z" cor={C.azul} sombra={C.azulS} luz={5} brilho={null} />
        <circle cx={0} cy={-22} r={8} fill="#fff" stroke={C.linha} strokeWidth={3} />
        <Massa d="M-30 -46 L30 -46 L38 -150 L-38 -150 Z" cor="#d8f3ff" sombra="#a9d9ee" luz={6} brilho={[-18, -110, 6, 26, 6]} corBrilho="#fff" opBrilho={0.9}>
          <path d="M-34 -100 C-20 -110 20 -92 36 -104 L34 -50 L-30 -50 Z" fill="#ff9ab8" opacity={0.85} />
        </Massa>
        <Massa d="M-42 -150 L42 -150 L42 -166 L-42 -166 Z" cor="#3a3640" sombra="#24212a" luz={3} brilho={null} sw={4} />
      </g>
      {/* cúpula de bolo */}
      <g transform={`translate(270 ${y0 - 26})`}>
        <path d="M-70 0 L70 0 M0 0 L0 -14" stroke={C.linha} strokeWidth={8} strokeLinecap="round" />
        <Massa d="M-80 -14 L80 -14 L80 -22 L-80 -22 Z" cor="#fffaf3" sombra="#e2d6c8" luz={2} brilho={null} sw={4} />
        <Massa d="M-56 -22 L56 -22 L56 -76 L-56 -76 Z" cor="#ffd0e0" sombra="#f3a9c2" luz={6} brilho={null} sw={4}>
          <path d="M-56 -50 L56 -50" stroke="#fffaf3" strokeWidth={8} />
          <path d="M-56 -76 Q-42 -64 -28 -76 Q-14 -64 0 -76 Q14 -64 28 -76 Q42 -64 56 -76" fill="#fffaf3" />
        </Massa>
        <circle cx={0} cy={-86} r={10} fill={C.verm} stroke={C.linha} strokeWidth={3} />
        <path d="M-74 -18 C-80 -140 80 -140 74 -18 Z" fill="#e8f8ff" opacity={0.35} stroke={C.linha} strokeWidth={4} />
        <path d="M-52 -40 C-54 -90 -30 -110 -10 -112" stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />
        <circle cx={0} cy={-128} r={8} fill={C.metal} stroke={C.linha} strokeWidth={3} />
      </g>
      {/* pote de biscoito */}
      <g transform={`translate(470 ${y0 - 26})`}>
        <Massa d="M-40 0 L40 0 L44 -84 L-44 -84 Z" cor="#e8f8ff" sombra="#bfe2f0" luz={5} brilho={[-26, -60, 5, 18, 0]} corBrilho="#fff" opBrilho={0.9}>
          {[[-18, -20], [14, -26], [-4, -48], [20, -58], [-22, -62]].map(([cx, cy], i) => <g key={i}><circle cx={cx} cy={cy} r={15} fill="#d9a05a" stroke={C.linha} strokeWidth={2.5} /><circle cx={cx - 4} cy={cy - 3} r={2.5} fill="#5a3218" /><circle cx={cx + 5} cy={cy + 4} r={2.5} fill="#5a3218" /></g>)}
        </Massa>
        <Massa d="M-48 -84 L48 -84 L44 -100 L-44 -100 Z" cor={C.verm} sombra="#c42a2a" luz={3} brilho={null} sw={4} />
        <circle cx={0} cy={-106} r={9} fill={C.verm} stroke={C.linha} strokeWidth={3.5} />
      </g>
    </g>
  );
};

/** prateleira com potes e pratos */
const Prateleira: React.FC<{ a: number }> = () => (
  <g>
    <Massa d="M-200 470 L640 470 L640 492 L-200 492 Z" cor={MADEIRA} sombra={MADEIRA_S} luz={4} brilho={null} />
    {[-120, 560].map((x) => <path key={x} d={`M${x} 492 L${x} 520 L${x - 30} 492`} stroke={C.linha} strokeWidth={6} fill="none" strokeLinejoin="round" />)}
    {[["#ffd45a", "AÇÚCAR"], ["#ff9a8a", "SAL"], ["#a6e0ff", "CAFÉ"]].map(([c, t], i) => (
      <g key={i} transform={`translate(${50 + i * 100} 470)`}>
        <Massa d="M-36 0 L36 0 L36 -80 L-36 -80 Z" cor="#e8f8ff" sombra="#bfe2f0" luz={4} brilho={[-22, -56, 4, 14, 0]} corBrilho="#fff" opBrilho={0.9}>
          <rect x={-36} y={-46} width={72} height={46} fill={c} />
        </Massa>
        <Massa d="M-40 -80 L40 -80 L40 -94 L-40 -94 Z" cor={c} sombra="#00000033" luz={2} brilho={null} sw={4} />
        <rect x={-28} y={-70} width={56} height={18} rx={3} fill="#fff" stroke={C.linha} strokeWidth={2} />
        <text x={0} y={-56} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={11} fill={C.linha}>{t}</text>
      </g>
    ))}
    {[0, 1, 2].map((i) => <ellipse key={i} cx={400 + i * 16} cy={430} rx={14} ry={40} fill="#fffaf3" stroke={C.linha} strokeWidth={3.5} />)}
    {[0, 1, 2].map((i) => <ellipse key={"c" + i} cx={400 + i * 16} cy={430} rx={6} ry={22} fill="none" stroke={C.azul} strokeWidth={3} />)}
    <g transform="translate(540 470)">
      <Massa d="M-26 0 L26 0 L30 -50 L-30 -50 Z" cor={C.amarelo} sombra={C.amareloS} luz={4} brilho={null} sw={4} />
      <path d="M30 -40 C48 -40 48 -14 28 -14" fill="none" stroke={C.linha} strokeWidth={9} />
      <path d="M30 -40 C48 -40 48 -14 28 -14" fill="none" stroke={C.amarelo} strokeWidth={4} />
    </g>
  </g>
);

/** luminária pendente (sem brilho; só um disco de luz quente no tampo) */
const Luminaria: React.FC<{ a: number }> = ({ a }) => {
  const bal = 1.2 * Math.sin(a * 0.9);
  return (
    <g transform={`rotate(${bal} 960 ${Y0})`}>
      <path d={`M960 ${Y0} L960 210`} stroke={C.linha} strokeWidth={6} />
      <Massa d="M890 290 C890 230 930 206 960 206 C990 206 1030 230 1030 290 Z" cor="#3fae9a" sombra="#2a8676" luz={8} brilho={[930, 240, 12, 6, -30]} />
      <Massa d="M880 290 L1040 290 L1040 300 L880 300 Z" cor="#2a8676" sombra="#1e6a5c" luz={2} brilho={null} sw={4} />
      <path d="M936 300 A24 18 0 0 0 984 300 Z" fill="#fff7c2" stroke={C.linha} strokeWidth={4} />
      <path d="M900 300 L700 860 L1220 860 L1020 300 Z" fill="#fff4c4" opacity={0.18} />
    </g>
  );
};

/* ================================================================== MESA (frente) */
/**
 * MESA redonda com toalha xadrez (na frente do Você). Origem = pés do Você (padrão COZ.voce, escala s=1,5).
 * `prato` = conteúdo no prato (centro do prato em (0,0) local, raio útil 70). Sem conteúdo: batata frita.
 */
export const Mesa: React.FC<{ a: number; x?: number; y?: number; s?: number; prato?: React.ReactNode }> = ({ a, x = COZ.voce.x, y = COZ.voce.y, s = COZ.voce.s, prato }) => {
  const id = useUid("ms");
  const T = -96; // tampo
  const bainha = curvaPor([[-276, T + 6], [-300, -60], [-306, -6], [-200, 8], [-90, -2], [0, 10], [90, -2], [200, 8], [306, -6], [300, -60], [276, T + 6]], false);
  const r = seededList(3, 6);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <pattern id={id} width={40} height={40} patternUnits="userSpaceOnUse">
          <rect width={40} height={40} fill="#fffaf3" />
          <rect width={20} height={40} fill="#ff6b6b" opacity={0.7} />
          <rect width={40} height={20} fill="#ff6b6b" opacity={0.7} />
        </pattern>
      </defs>
      <ellipse cx={0} cy={4} rx={300} ry={26} fill="#5a2a18" opacity={0.18} />
      {/* toalha caindo */}
      <path d={`${bainha} L276 ${T + 6} Z`} fill={`url(#${id})`} stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-210 -80 Q-220 -40 -230 0 M-90 -86 Q-92 -40 -96 0 M60 -86 Q64 -40 70 4 M200 -82 Q210 -40 222 4" stroke="#d94a4a" strokeWidth={4} fill="none" opacity={0.45} />
      <path d={`${bainha} L276 ${T + 6} Z`} fill="#7a2a18" opacity={0.12} transform="translate(8 0)" />
      {/* tampo (elipse vista de cima) */}
      <Massa d={`M-290 ${T} A290 40 0 1 1 290 ${T} A290 40 0 1 1 -290 ${T} Z`} cor="#fffaf3" sombra="#f0e2d2" luz={6} brilho={null}>
        <ellipse cx={0} cy={T} rx={290} ry={40} fill={`url(#${id})`} opacity={0.55} />
        <ellipse cx={-30} cy={T - 4} rx={200} ry={24} fill="#fff4c4" opacity={0.35} />
      </Massa>
      {/* ketchup e mostarda */}
      {[[-232, C.verm, "#c42a2a"], [-188, C.amarelo, C.amareloS]].map(([bx, c, cs], i) => (
        <g key={i} transform={`translate(${bx} ${T - 2})`}>
          <Massa d="M-15 0 L15 0 L17 -44 C17 -56 -17 -56 -17 -44 Z" cor={c as string} sombra={cs as string} luz={4} brilho={[-7, -36, 3, 9, 0]} corBrilho="#fff" opBrilho={0.7} sw={4} />
          <Massa d="M-8 -52 L8 -52 L3 -70 L-3 -70 Z" cor={c as string} sombra={cs as string} luz={2} brilho={null} sw={3.5} />
          <rect x={-11} y={-34} width={22} height={14} rx={3} fill="#fff" stroke={C.linha} strokeWidth={2} />
        </g>
      ))}
      {/* porta-guardanapo */}
      <g transform={`translate(-128 ${T - 6})`}>
        <Massa d="M-20 -26 L20 -26 L22 -50 L-22 -50 Z" cor="#fffaf3" sombra="#e2d6c8" luz={2} brilho={null} sw={3} />
        <Massa d="M-26 0 L26 0 L26 -30 L-26 -30 Z" cor={C.metal} sombra={C.metalS} luz={4} brilho={[-10, -22, 8, 3, 0]} corBrilho={C.metalB} opBrilho={0.9} sw={4} />
      </g>
      {/* prato */}
      <g transform={`translate(30 ${T + 4})`}>
        <ellipse cx={0} cy={4} rx={98} ry={20} fill="#c9b8a8" stroke={C.linha} strokeWidth={4} />
        <ellipse cx={0} cy={0} rx={98} ry={20} fill="#fffaf3" stroke={C.linha} strokeWidth={4} />
        <ellipse cx={0} cy={0} rx={70} ry={13} fill="none" stroke={C.azul} strokeWidth={3} />
        <g>{prato ?? (
          <g>
            {[-30, -16, -4, 8, 20, 32, -22, 14].map((fx, i) => (
              <g key={i} transform={`rotate(${-20 + r[i % 6] * 40} ${fx} 0)`}><rect x={fx - 4} y={-26 - (i % 3) * 4} width={8} height={30} rx={2.5} fill={C.amarelo} stroke={C.linha} strokeWidth={2.5} /></g>
            ))}
            <ellipse cx={-56} cy={2} rx={16} ry={6} fill={C.verm} stroke={C.linha} strokeWidth={2.5} />
          </g>
        )}</g>
      </g>
      {/* copo de refri com canudo */}
      <g transform={`translate(205 ${T + 2})`}>
        <path d={`M4 -78 L18 -122 L34 -122`} fill="none" stroke={C.linha} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M4 -78 L18 -122 L34 -122`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M8 -90 L12 -102 M14 -110 L16 -116`} stroke={C.verm} strokeWidth={6} strokeLinecap="round" />
        <Massa d="M-30 0 L30 0 L36 -84 L-36 -84 Z" cor="#d8f3ff" sombra="#a9d9ee" luz={6} brilho={null}>
          <path d="M-35 -66 L35 -66 L30 0 L-30 0 Z" fill="#8a3a1e" />
          {Array.from({ length: 5 }, (_, i) => { const q = ((a * 0.6 + i * 0.2) % 1); return <circle key={i} cx={-18 + i * 9} cy={-6 - q * 56} r={2.5 + (i % 2)} fill="#e8b08a" opacity={1 - q * 0.5} />; })}
          <rect x={-24} y={-80} width={9} height={70} rx={4} fill="#fff" opacity={0.55} />
        </Massa>
        <rect x={-14} y={-60} width={20} height={20} rx={4} fill="#e8f8ff" stroke={C.linha} strokeWidth={2.5} opacity={0.9} transform="rotate(12 -4 -50)" />
        <path d="M-36 -84 L36 -84" stroke={C.linha} strokeWidth={4} />
        <Risco d="M-28 -40 l0 18" sw={2} cor="#fff" op={0.6} />
      </g>
      {/* gotinhas de condensação */}
      <circle cx={232} cy={T - 30} r={3} fill="#fff" stroke={C.linha} strokeWidth={1.5} />
    </g>
  );
};
