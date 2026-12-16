// Peças extras da PARTE 1 do ep. 17 (gancho + item 1): barra de força de vontade, casa à noite, relógio, abajur,
// Golias (flash de memória), funda, cadeado, espada, bandeira, telhados ao longe. Origem no chão (ou no centro, objetos de mão).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import type { PessoaProps, Pt } from "../../estilo/personagens";

const T = COR.tinta;
type Pre = Omit<PessoaProps, "id">;
const c01 = (x: number) => Math.min(1, Math.max(0, x));

/** medidor vertical "FORÇA DE VONTADE". Origem = base do tubo no centro. nivel 0..1 · alerta 0..1 (pisca vermelho) · a = tempo */
export const BarraForca: React.FC<{ nivel: number; alerta?: number; a?: number; h?: number; w?: number }> = ({ nivel, alerta = 0, a = 0, h = 420, w = 96 }) => {
  const n = c01(nivel);
  const cor = n > 0.6 ? "#7fa35a" : n > 0.3 ? "#d6a13e" : COR.verm;
  const pisca = alerta > 0 && Math.floor(a * 8) % 2 === 0 ? alerta : 0;
  const hy = -h + 14;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${-w / 2 - 34} ${-h - 132} L${w / 2 + 34} ${-h - 136} L${w / 2 + 38} ${-h - 30} L${-w / 2 - 30} ${-h - 26} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={5} />
      <text x={0} y={-h - 90} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={T}>FORÇA DE</text>
      <text x={0} y={-h - 46} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={T}>VONTADE</text>
      <path d={`M${-w / 2} 0 L${-w / 2} ${-h} Q0 ${-h - 18} ${w / 2} ${-h} L${w / 2} 0 Z`} fill="#efe4cc" stroke={T} strokeWidth={7} />
      {n > 0.005 && <path d={`M${-w / 2 + 12} -12 L${-w / 2 + 12} ${-12 + (hy + 12) * n} L${w / 2 - 12} ${-12 + (hy + 12) * n} L${w / 2 - 12} -12 Z`} fill={cor} stroke={T} strokeWidth={3} />}
      {n > 0.005 && <path d={`M${-w / 2 + 24} -24 L${-w / 2 + 24} ${-12 + (hy + 12) * n + 14}`} stroke="#fff6dc" strokeWidth={7} opacity={0.6} />}
      {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${w / 2 - 4} ${-12 + (hy + 12) * k} l-22 0`} stroke={T} strokeWidth={4} />)}
      {pisca > 0 && <path d={`M${-w / 2 - 14} 12 L${-w / 2 - 14} ${-h - 10} L${w / 2 + 14} ${-h - 10} L${w / 2 + 14} 12 Z`} fill="none" stroke={COR.verm} strokeWidth={12} opacity={pisca} />}
      <path d={`M${-w / 2 - 20} 0 L${w / 2 + 20} 0 L${w / 2 + 16} 26 L${-w / 2 - 16} 26 Z`} fill="#8a5a34" stroke={T} strokeWidth={5} />
    </g>
  );
};

/** fachada de casa à noite com UMA janela acesa (centro da janela em (0,-300)). Origem = chão no centro. dentro = conteúdo
 *  desenhado dentro da janela (coord. com origem no centro da janela, recortado). luz 0..1 */
export const CasaNoite: React.FC<{ id: string; dentro?: React.ReactNode; luz?: number }> = ({ id, dentro, luz = 1 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-380 0 L-380 -560 L380 -560 L380 0 Z" fill="#b9a383" stroke={T} strokeWidth={7} />
    <path d="M-404 -560 L404 -560 L404 -600 L-404 -600 Z" fill="#9d8766" stroke={T} strokeWidth={6} />
    {[[-330, -90], [-250, -430], [230, -200], [300, -480], [-120, -520], [140, -60]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l48 -2 l2 26 l-48 2 Z`} fill="none" stroke={T} strokeWidth={2.6} opacity={0.4} />)}
    {/* porta */}
    <path d="M180 0 L180 -220 C180 -280 300 -280 300 -220 L300 0 Z" fill="#5f3a22" stroke={T} strokeWidth={6} />
    <circle cx={280} cy={-110} r={8} fill={COR.ouro} stroke={T} strokeWidth={3} />
    {/* janela escura da esquerda */}
    <path d="M-300 -380 L-300 -250 L-190 -250 L-190 -380 Z" fill="#2a2430" stroke={T} strokeWidth={6} />
    <path d="M-245 -380 L-245 -250 M-300 -315 L-190 -315" stroke={T} strokeWidth={4} />
    {/* janela acesa */}
    <clipPath id={`${id}j`}><rect x={-130} y={-390} width={260} height={180} /></clipPath>
    <rect x={-130} y={-390} width={260} height={180} fill="#f2c46a" opacity={0.25 + 0.75 * luz} />
    <g clipPath={`url(#${id}j)`}><g transform="translate(0 -300)">{dentro}</g></g>
    <path d="M-130 -390 L130 -390 L130 -210 L-130 -210 Z" fill="none" stroke={T} strokeWidth={8} />
    <path d="M-150 -206 L150 -206 L144 -188 L-144 -188 Z" fill="#9d8766" stroke={T} strokeWidth={5} />
    <path d="M-150 -400 C-100 -380 -110 -260 -136 -214 L-150 -214 Z M150 -400 C100 -380 110 -260 136 -214 L150 -214 Z" fill="#8e3a3a" stroke={T} strokeWidth={4} />
  </g>
);

/** relógio digital de mesa (origem = base no centro). txt "02:47"; brilho 0..1 */
export const Relogio: React.FC<{ txt?: string; brilho?: number; a?: number }> = ({ txt = "02:47", brilho = 1, a = 0 }) => {
  const dois = Math.floor(a * 2) % 2 === 0;
  const t = dois ? txt : txt.replace(":", " ");
  return (
    <g strokeLinejoin="round">
      <ellipse cx={0} cy={-46} rx={130 * brilho} ry={60 * brilho} fill="#ff5a4a" opacity={0.18} />
      <path d="M-92 0 L-84 -92 L84 -92 L92 0 Z" fill="#3a3238" stroke={T} strokeWidth={5} />
      <rect x={-70} y={-78} width={140} height={62} rx={6} fill="#1a1418" stroke={T} strokeWidth={3} />
      <text x={0} y={-30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill="#ff6a50" letterSpacing={2}>{t}</text>
    </g>
  );
};

/** mesinha lateral (origem = chão no centro; tampo em y≈-170) */
export const Mesinha17: React.FC<{ w?: number }> = ({ w = 220 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2 + 20} 0 L${-w / 2 + 30} -160 M${w / 2 - 20} 0 L${w / 2 - 30} -160`} stroke={T} strokeWidth={14} strokeLinecap="round" />
    <path d={`M${-w / 2 + 20} 0 L${-w / 2 + 30} -160 M${w / 2 - 20} 0 L${w / 2 - 30} -160`} stroke="#7a4a2a" strokeWidth={7} strokeLinecap="round" />
    <path d={`M${-w / 2} -160 L${w / 2} -160 L${w / 2 - 6} -182 L${-w / 2 + 6} -182 Z`} fill="#8a5a34" stroke={T} strokeWidth={5} />
  </g>
);

/** abajur (origem = base no centro). acesa 0..1 */
export const Abajur: React.FC<{ acesa?: number }> = ({ acesa = 0 }) => (
  <g strokeLinejoin="round">
    {acesa > 0 && <g opacity={c01(acesa)}><ellipse cx={0} cy={-150} rx={260} ry={220} fill="#ffe7a0" opacity={0.35} /><path d="M-64 -120 L-180 120 L180 120 L64 -120 Z" fill="#ffe7a0" opacity={0.25} /></g>}
    <path d="M-40 0 L40 0 L30 -16 L-30 -16 Z" fill="#6b4a3a" stroke={T} strokeWidth={4} />
    <path d="M0 -16 L0 -110" stroke={T} strokeWidth={10} /><path d="M0 -16 L0 -110" stroke="#9a8a6a" strokeWidth={4} />
    <path d="M-46 -110 L46 -110 L30 -200 L-30 -200 Z" fill={acesa > 0.5 ? "#fff0c0" : "#c9a46a"} stroke={T} strokeWidth={5} />
  </g>
);

/** Golias (Pessoa grande de armadura): preset + elmo/couraça por cima (coord. de Pessoa) */
export const GOLIAS: Pre = { tunica: "#7a6a5a", tunicaSombra: true, manto: { cor: "#5a4636", tipo: "faixa" }, cabelo: "#2a1d17", barba: "cheia", cabeloTipo: "curto", pele: "#c98e66" };
export const Elmo: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-48 -318 C-52 -382 52 -382 48 -318 L40 -330 C30 -350 -30 -350 -40 -330 Z" fill="#a8a29a" stroke={T} strokeWidth={5} />
    <path d="M0 -374 L0 -408" stroke={T} strokeWidth={8} />
    <path d="M0 -404 C24 -420 52 -404 60 -384 C40 -396 20 -396 0 -392 Z" fill={COR.verm} stroke={T} strokeWidth={3.4} />
  </g>
);
export const Couraca: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-60 -240 C-30 -252 30 -252 60 -240 L66 -150 C30 -136 -30 -136 -66 -150 Z" fill="#a8a29a" stroke={T} strokeWidth={5} />
    {[-40, -14, 14, 40].map((x) => <circle key={x} cx={x} cy={-196} r={4} fill="#6a655e" />)}
  </g>
);
/** lança (vertical, origem no pé) */
export const Lanca: React.FC<{ h?: number }> = ({ h = 520 }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <path d={`M0 0 L0 ${-h}`} stroke={T} strokeWidth={16} /><path d={`M0 0 L0 ${-h}`} stroke="#8a5a34" strokeWidth={8} />
    <path d={`M-14 ${-h} L0 ${-h - 70} L14 ${-h} Z`} fill="#c3c7cc" stroke={T} strokeWidth={4} />
  </g>
);
/** pedra da funda */
export const Pedra: React.FC<{ r?: number }> = ({ r = 16 }) => <ellipse rx={r} ry={r * 0.86} fill="#9a9288" stroke={T} strokeWidth={4} />;
/** funda girando: mão em (0,0); ang em graus; carregada mostra a pedra na bolsa */
export const Funda: React.FC<{ ang: number; carregada?: boolean; L?: number }> = ({ ang, carregada = true, L = 120 }) => {
  const r = (ang * Math.PI) / 180, x = Math.cos(r) * L, y = Math.sin(r) * L;
  return (
    <g strokeLinecap="round">
      <path d={`M0 0 Q${x * 0.5 + 10} ${y * 0.5 - 14} ${x} ${y}`} stroke={T} strokeWidth={5} fill="none" />
      <ellipse cx={x} cy={y} rx={16} ry={11} fill="#8a5a34" stroke={T} strokeWidth={3.4} />
      {carregada && <Pedra r={10} />}
    </g>
  );
};

/** cadeado com etiqueta (centro) */
export const Cadeado: React.FC<{ txt?: string }> = ({ txt = "SEGREDO" }) => (
  <g strokeLinejoin="round">
    <path d="M-40 -40 L-40 -80 C-40 -130 40 -130 40 -80 L40 -40" fill="none" stroke={T} strokeWidth={20} />
    <path d="M-40 -40 L-40 -80 C-40 -130 40 -130 40 -80 L40 -40" fill="none" stroke="#9a979c" strokeWidth={10} />
    <path d="M-66 -44 L66 -48 L70 60 L-70 64 Z" fill={COR.ouro} stroke={T} strokeWidth={6} />
    <circle cx={0} cy={0} r={12} fill={T} /><path d="M0 4 L0 30" stroke={T} strokeWidth={10} />
    <path d={`M${-txt.length * 14 - 20} 80 L${txt.length * 14 + 20} 76 L${txt.length * 14 + 24} 130 L${-txt.length * 14 - 16} 134 Z`} fill={COR.papelClaro} stroke={T} strokeWidth={4.5} />
    <text x={0} y={120} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={COR.verm}>{txt}</text>
  </g>
);

/** espada simples (centro, apontando para cima) */
export const Espada: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-12 40 L-12 -150 L0 -180 L12 -150 L12 40 Z" fill="#c3c7cc" stroke={T} strokeWidth={5} />
    <path d="M0 -150 L0 30" stroke="#eef0f2" strokeWidth={3} />
    <path d="M-50 40 L50 40 L46 58 L-46 58 Z" fill="#8a5a34" stroke={T} strokeWidth={5} />
    <path d="M-10 58 L10 58 L10 120 L-10 120 Z" fill="#6b4226" stroke={T} strokeWidth={5} />
    <circle cx={0} cy={132} r={14} fill={COR.ouro} stroke={T} strokeWidth={4} />
  </g>
);

/** bandeira de vitória (mastro na origem, tremulando com a) */
export const Bandeira: React.FC<{ a?: number; h?: number }> = ({ a = 0, h = 300 }) => {
  const o = (k: number) => Math.sin(a * 7 + k) * 10;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M0 0 L0 ${-h}`} stroke={T} strokeWidth={12} /><path d={`M0 0 L0 ${-h}`} stroke="#8a5a34" strokeWidth={5} />
      <path d={`M0 ${-h + 6} C50 ${-h - 10 + o(0)} 100 ${-h + 10 + o(1)} 160 ${-h + o(2)} L160 ${-h + 100 + o(2)} C100 ${-h + 110 + o(1)} 50 ${-h + 90 + o(0)} 0 ${-h + 100} Z`} fill="#5f8a4e" stroke={T} strokeWidth={5} />
      <path d={`M50 ${-h + 52 + o(0) * 0.5} l18 18 l34 -40`} stroke="#f6edd8" strokeWidth={9} fill="none" />
      <circle cx={0} cy={-h - 8} r={10} fill={COR.ouro} stroke={T} strokeWidth={3} />
    </g>
  );
};

/** fileira de telhados/casas ao longe (silhuetas chapadas), base em y = 0, de x0 a x1 */
export const TelhadosLonge: React.FC<{ x0: number; x1: number; cor?: string; seed?: number; alt?: number }> = ({ x0, x1, cor = "#a5846a", seed = 3, alt = 1 }) => {
  const casas: [number, number, number][] = [];
  let x = x0, i = seed;
  while (x < x1) {
    const w = 110 + ((i * 53) % 90), h = (90 + ((i * 37) % 120)) * alt;
    casas.push([x, w, h]);
    x += w - 6; i++;
  }
  return (
    <g strokeLinejoin="round">
      {casas.map(([cx, w, h], k) => (
        <g key={k}>
          <path d={`M${cx} 0 L${cx} ${-h} L${cx + w} ${-h} L${cx + w} 0 Z`} fill={cor} stroke={T} strokeWidth={4} />
          <path d={`M${cx - 4} ${-h} L${cx + w + 4} ${-h} L${cx + w + 4} ${-h - 10} L${cx - 4} ${-h - 10} Z`} fill={cor} stroke={T} strokeWidth={3.4} />
          {k % 2 === 0 && <path d={`M${cx + w * 0.3} ${-h * 0.6} l0 -26 l18 0 l0 26 Z`} fill="#3a2f2a" stroke={T} strokeWidth={2.6} />}
          {k % 3 === 1 && <path d={`M${cx + w * 0.62} ${-h * 0.55} l0 -22 l16 0 l0 22 Z`} fill="#f2c46a" stroke={T} strokeWidth={2.6} />}
        </g>
      ))}
    </g>
  );
};

/** rasgo vertical de papel (divisória do split-screen), centrado em x, de cima a baixo */
export const Rasgo: React.FC<{ x: number; w?: number }> = ({ x, w = 30 }) => {
  const pts = Array.from({ length: 23 }, (_, i) => [x + ((i * 37) % 11) - 5, -20 + i * 52] as Pt);
  const esq = pts.map(([px, py]) => `${px - w / 2},${py}`).join(" L");
  const dir = pts.slice().reverse().map(([px, py], i) => `${px + w / 2 + ((i * 17) % 7) - 3},${py}`).join(" L");
  return <path d={`M${esq} L${dir} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={5} strokeLinejoin="round" />;
};
