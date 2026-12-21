// Peças da PARTE 4 do ep. 23 (Q5 remédio): caixinha de remédio com cartela, Bíblia fechada, muleta, faixa de cabeça,
// maleta de médico, pena, pergaminho que vai sendo escrito, prateleira de boticário e o pátio dos doentes (cenário).
// Tudo no traço v2 (#3b2416, cor chapada); o filtro t2 vai no grupo de quem desenha.
import React from "react";
import { Ceu2, Muralha2, Pedra2, Tenda2, Tufos } from "../../estilo/v2/cenario2";
import { M as MO } from "../../estilo/v2/ovelha2";

const L = MO.linha;

/** Caixinha de remédio (origem = centro da base, em pé na mesa). `cartela` 0..1 = quanto da cartela de comprimidos sai pela lateral. */
export const CaixaRemedio4: React.FC<{ s?: number; cartela?: number }> = ({ s = 1, cartela = 0.4 }) => (
  <g transform={`scale(${s})`}>
    <g transform={`translate(${64 + 40 * cartela} -42) rotate(-4)`}>
      <rect x={-36} y={-36} width={104} height={72} rx={9} fill="#dfe8ec" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {[0, 1, 2].flatMap((i) => [0, 1].map((j) => (
        <ellipse key={`${i}${j}`} cx={-12 + i * 28} cy={-14 + j * 28} rx={10} ry={11} fill={(i + j) % 2 ? "#f4d58d" : "#f2b7a6"} stroke={L} strokeWidth={3} />
      )))}
    </g>
    <path d="M75 -92 L98 -112 L98 -22 L75 0 Z" fill="#c4d7d0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-75 -92 L-52 -112 L98 -112 L75 -92 Z" fill="#e6f0ec" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-75 0 L-75 -92 L75 -92 L75 0 Z" fill="#f6faf7" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-72 -58 L72 -58 L72 -32 L-72 -32 Z" fill="#5f9f78" />
    <g transform="translate(-34 -74) rotate(-35)"><rect x={-22} y={-9} width={44} height={18} rx={9} fill="#f6faf7" stroke={L} strokeWidth={3.4} /><path d="M0 -9 L0 9" stroke={L} strokeWidth={3} /><rect x={0} y={-9} width={22} height={18} rx={9} fill="#d8604a" stroke={L} strokeWidth={3.4} /></g>
    <path d="M10 -76 L58 -76 M10 -66 L48 -66" stroke={L} strokeWidth={4} strokeLinecap="round" opacity={0.55} />
  </g>
);

/** Bíblia fechada deitada (origem = centro da base). Capa marrom com cruz dourada, páginas creme na lateral. */
export const BibliaFechada4: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-70 -8 L-48 -60 L86 -60 L64 -8 Z" fill="#6a4128" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-62 -14 L-44 -54 L78 -54 L58 -14 Z" fill="none" stroke="#dcaa48" strokeWidth={2.6} strokeLinejoin="round" opacity={0.85} />
    <path d="M10 -48 L10 -20 M-4 -38 L24 -38" stroke="#dcaa48" strokeWidth={6} strokeLinecap="round" />
    <path d="M-70 -8 L64 -8 L64 8 L-70 8 Z" fill="#f3e7c9" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-66 -2 L60 -2 M-66 3 L60 3" stroke={L} strokeWidth={2} opacity={0.45} />
    <path d="M64 -8 L86 -60 L86 -46 L64 8 Z" fill="#f3e7c9" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-70 -8 L-48 -60 L-48 -52 L-70 0 Z" fill="#4a2f1e" stroke={L} strokeWidth={3} strokeLinejoin="round" />
  </g>
);

/** Muleta (origem = a mão que segura o punho). Apoio de axila acima, ponteira abaixo. */
export const Muleta4: React.FC = () => (
  <g stroke={L} strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 -112 L-2 128" stroke={L} strokeWidth={17} fill="none" />
    <path d="M6 -112 L-2 128" stroke="#c08350" strokeWidth={9} fill="none" />
    <path d="M-26 -120 Q6 -136 38 -120 L38 -104 Q6 -118 -26 -104 Z" fill="#a86b3c" strokeWidth={4} />
    <path d="M-16 -6 L22 -6" stroke={L} strokeWidth={14} fill="none" />
    <path d="M-16 -6 L22 -6" stroke="#a86b3c" strokeWidth={7} fill="none" />
    <ellipse cx={-2} cy={130} rx={10} ry={5} fill="#3b2416" stroke="none" />
  </g>
);

/** Faixa de cabeça (bandagem): vai no slot `frente` do Ps, mesmo sistema de coordenadas do rosto. */
export const FaixaCabeca4: React.FC<{ incl?: number; vira?: number }> = ({ incl = 0, vira = 0 }) => (
  <g transform={`rotate(${incl} 0 -246) translate(${vira * 3} 0)`} filter="url(#t2)">
    <path d="M-51 -336 C-26 -350 26 -350 51 -336 L53 -320 C26 -334 -26 -334 -53 -320 Z" fill="#f7f0e0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-30 -341 L-26 -326 M-6 -344 L-4 -329 M20 -343 L22 -328" stroke={L} strokeWidth={2.2} opacity={0.4} />
    <path d="M50 -330 L72 -342 L70 -324 Z M50 -330 L74 -318 L58 -310 Z" fill="#f7f0e0" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
  </g>
);

/** Pena de escrever (origem = a ponta; sobe para a direita). */
export const Pena4: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0 L40 -118" stroke={L} strokeWidth={5} fill="none" />
    <path d="M22 -66 C70 -118 112 -128 128 -138 C124 -108 96 -62 38 -50 Z" fill="#fffaf0" stroke={L} strokeWidth={4} />
    <path d="M30 -64 C62 -92 92 -112 120 -130" stroke={L} strokeWidth={2.4} fill="none" opacity={0.6} />
    <path d="M0 0 L6 -16" stroke="#3b2416" strokeWidth={6} />
  </g>
);

/** Maleta de médico (origem = centro da base). `abre` 0..1 levanta a tampa e mostra os frasquinhos. */
export const Maleta4: React.FC<{ s?: number; abre?: number; a?: number }> = ({ s = 1, abre = 0, a = 0 }) => (
  <g transform={`scale(${s})`}>
    {abre > 0 && (
      <g>
        <path d="M-84 -92 L84 -92 L84 -106 L-84 -106 Z" fill="#2e1c12" stroke={L} strokeWidth={4} />
        {[[-46, "#9fcbe0", 40], [-10, "#d8604a", 54], [26, "#9dbb7c", 46], [58, "#f4d58d", 36]].map(([x, c, h], i) => {
          const sob = abre * (h as number) + Math.sin(a * 5 + i) * 2 * abre;
          return (
            <g key={i} transform={`translate(${x} ${-98 - sob})`}>
              <rect x={-11} y={-10} width={22} height={sob + 12} rx={5} fill={c as string} stroke={L} strokeWidth={3.4} />
              <rect x={-6} y={-20} width={12} height={12} rx={3} fill="#c08350" stroke={L} strokeWidth={3} />
            </g>
          );
        })}
      </g>
    )}
    <path d="M-90 0 L-98 -86 Q-98 -102 -80 -102 L80 -102 Q98 -102 98 -86 L90 0 Z" fill="#8b5a35" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
    <path d="M-92 -26 L92 -26" stroke={L} strokeWidth={3} opacity={0.5} />
    <path d="M-46 -102 Q-46 -134 0 -134 Q46 -134 46 -102" fill="none" stroke={L} strokeWidth={9} strokeLinecap="round" />
    <path d="M-46 -102 Q-46 -134 0 -134 Q46 -134 46 -102" fill="none" stroke="#c08350" strokeWidth={4} strokeLinecap="round" />
    <circle cx={0} cy={-58} r={25} fill="#f6faf7" stroke={L} strokeWidth={4} />
    <path d="M0 -72 L0 -44 M-14 -58 L14 -58" stroke="#5f9f78" strokeWidth={9} strokeLinecap="round" />
    <rect x={-70} y={-98} width={12} height={20} rx={3} fill="#dcaa48" stroke={L} strokeWidth={3} />
    <rect x={58} y={-98} width={12} height={20} rx={3} fill="#dcaa48" stroke={L} strokeWidth={3} />
    {/* tampa levantada (fica atrás/acima quando abre) */}
    {abre > 0 && <path d={`M-90 -102 L-84 ${-102 - 62 * abre} Q0 ${-122 - 62 * abre} 84 ${-102 - 62 * abre} L90 -102 Z`} fill="#7a4d2c" stroke={L} strokeWidth={4} strokeLinejoin="round" opacity={0.98} />}
  </g>
);

/** Pergaminho deitado na mesa com linhas de texto que vão aparecendo (`k` 0..1). Origem = canto esquerdo da borda de cima. */
export const PergaminhoEscrito4: React.FC<{ k: number; brilho?: number }> = ({ k, brilho = 0 }) => {
  const linhas = [0, 1, 2, 3];
  return (
    <g>
      {brilho > 0 && <ellipse cx={170} cy={22} rx={250} ry={90} fill="#ffe9a0" opacity={0.75 * brilho} filter="url(#bri2)" />}
      <path d="M0 0 L350 -8 L372 40 L-16 48 Z" fill="#f4e6c4" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx={-6} cy={24} rx={12} ry={26} fill="#e6d2a4" stroke={L} strokeWidth={4} />
      <ellipse cx={362} cy={16} rx={12} ry={26} fill="#e6d2a4" stroke={L} strokeWidth={4} />
      {linhas.map((i) => {
        const p = Math.max(0, Math.min(1, k * linhas.length - i));
        const y = 6 + i * 9, x0 = 18 - i * 1.2, comp = 300 - (i % 2) * 40;
        let d = `M${x0} ${y}`;
        for (let x = 0; x < comp * p; x += 14) d += ` q4 -5 8 0 t6 0`;
        return <path key={i} d={d} fill="none" stroke={L} strokeWidth={2.8} strokeLinecap="round" opacity={p > 0 ? 0.8 : 0} />;
      })}
    </g>
  );
};

/** Prateleira de boticário (potes, ervas, frascos). Origem = canto esquerdo da tábua. */
export const Prateleira4: React.FC<{ w?: number; a?: number }> = ({ w = 700, a = 0 }) => (
  <g>
    <path d={`M0 0 L${w} -4 L${w} 22 L0 26 Z`} fill="#a86b3c" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
    {[[70, "#c46a3a"], [180, "#dfe8ec"], [300, "#c9a96b"], [430, "#9fcbe0"], [560, "#c46a3a"]].map(([x, c], i) => {
      const h = 70 + (i % 3) * 16;
      return (
        <g key={i} transform={`translate(${x} 0)`}>
          <path d={`M-30 0 Q-38 ${-h * 0.5} -22 ${-h} L22 ${-h} Q38 ${-h * 0.5} 30 0 Z`} fill={c as string} stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <rect x={-20} y={-h - 14} width={40} height={16} rx={4} fill="#a86b3c" stroke={L} strokeWidth={3.4} />
          <rect x={-18} y={-h * 0.62} width={36} height={22} rx={3} fill="#fffaf0" stroke={L} strokeWidth={2.6} opacity={0.9} />
          <path d={`M-9 ${-h * 0.62 + 11} L9 ${-h * 0.62 + 11}`} stroke={L} strokeWidth={2.4} />
        </g>
      );
    })}
    {[240, 500].map((x, i) => (
      <g key={i} transform={`translate(${x} 0)`}>
        <path d={`M-12 0 L-8 -34 L8 -34 L12 0 Z`} fill="#9dbb7c" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <path d={`M0 -34 Q${-16 + Math.sin(a * 1.4 + i) * 3} -64 -26 -80 M0 -34 Q4 -66 0 -92 M0 -34 Q20 -62 28 -78`} fill="none" stroke="#5f8a62" strokeWidth={5} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/** Cenário dos doentes: pátio de pedra com tenda, muralha ao fundo e céu claro (o chão começa em y=770). */
export const PatioDoentes4: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <Ceu2 tipo="dia" id="ceuP4" />
    <circle cx={1500} cy={210} r={92} fill="#fff0bf" opacity={0.7} filter="url(#bri2)" />
    <Muralha2 x={1020} y={780} s={2.7} />
    <Tenda2 x={290} y={800} s={1.7} />
    <rect x={-200} y={770} width={2320} height={420} fill="#e7cf9d" />
    <path d="M-200 770 L2120 770" stroke={L} strokeWidth={4} opacity={0.5} />
    <path d="M-200 880 Q400 860 960 886 T2120 876 M-200 990 Q500 976 1000 996 T2120 984" stroke={L} strokeWidth={2.6} fill="none" opacity={0.2} />
    <Tufos pts={[[110, 930, 1], [1780, 900, 1], [1600, 1010, 1], [610, 1030, 1]]} />
    <Pedra2 x={1480} y={900} s={1.3} />
    <Pedra2 x={140} y={1010} s={1.1} />
    <g opacity={0.5}>{[0, 1, 2, 3].map((i) => <circle key={i} cx={420 + i * 380 + Math.sin(a * 0.7 + i) * 18} cy={380 + ((i * 97 + a * 14) % 280)} r={3.2} fill="#fffaf0" />)}</g>
  </g>
);

/** Cobertor com remendos (para o doente sentado na esteira). Cobre do topo `y0` até o fim da tela. */
export const Cobertor4: React.FC<{ x: number; y0: number; w?: number; resp?: number }> = ({ x, y0, w = 470, resp = 0 }) => (
  <g transform={`translate(${x} ${y0 - resp})`} filter="url(#t2)">
    <path d={`M${-w / 2 - 70} 190 L${w / 2 + 70} 190 L${w / 2 + 60} 150 L${-w / 2 - 60} 150 Z`} fill="#c9a96b" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M${-w / 2} 190 C${-w / 2} 30 ${-w / 2 + 70} 0 ${-w / 2 + 160} 0 L${w / 2 - 160} 0 C${w / 2 - 70} 0 ${w / 2} 30 ${w / 2} 190 Z`} fill="#a65f56" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
    <path d={`M${-w / 2 + 40} 60 C${-w / 4} 40 ${w / 4} 40 ${w / 2 - 40} 60`} fill="none" stroke="#e7c9a0" strokeWidth={6} strokeLinecap="round" strokeDasharray="4 12" />
    <rect x={w / 6} y={86} width={92} height={66} rx={6} fill="#d8b46a" stroke={L} strokeWidth={3.4} transform="rotate(-4)" />
    <path d={`M${w / 6 + 6} 94 L${w / 6 + 86} 90 M${w / 6 + 6} 144 L${w / 6 + 86} 140`} stroke={L} strokeWidth={2.4} strokeDasharray="3 7" opacity={0.7} />
    <rect x={-w / 3} y={60} width={78} height={60} rx={6} fill="#7fa3c4" stroke={L} strokeWidth={3.4} transform="rotate(3)" />
  </g>
);

