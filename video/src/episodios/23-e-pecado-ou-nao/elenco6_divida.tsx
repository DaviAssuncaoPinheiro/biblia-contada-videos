// Peças da PARTE 6 (Q9 dívida): boleto comprido tipo rolo, coração, carnê, loja de empréstimo com porta e calçada, bolsa de moedas, banana.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { Moeda6 } from "../22-oferta-que-deus-recusa/elenco6";
import { c01, L } from "./elenco6_base";

// ================================================================== boleto
const LINHAS: [string, string][] = [["CARTÃO", "1.240,00"], ["ÁGUA", "96,10"], ["LUZ", "187,40"], ["LOJA", "3.480,00"]];
/** Boleto/conta comprido (rolo de papel) pendurado do alto: origem = centro do topo; `h` = comprimento solto (px).
 * `zera` 0..4+ = quantas linhas já viraram "0,00" (verdes); `desfaz` 0..1 = encolhe (vira coração). */
export const BoletoRolo: React.FC<{ h: number; w?: number; zera?: number; desfaz?: number; a?: number; total?: boolean }> = ({ h, w = 380, zera = 0, desfaz = 0, a = 0, total = true }) => {
  return (
    <g transform={`rotate(${Math.sin(a * 1.6) * 0.8} 0 0)`} opacity={1 - desfaz * 0.8} filter="url(#t2)">
      <path d={`M${-w / 2} -60 L${w / 2} -62 L${w / 2 + 3} ${h} L${-w / 2 - 3} ${h + 2} Z`} fill="#fffaf0" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${-w / 2} 28 L${w / 2} 26 L${w / 2} 88 L${-w / 2} 90 Z`} fill="#3f6a8a" stroke={L} strokeWidth={4} />
      <text x={0} y={72} fontFamily={FONTE.titulo} fontSize={54} fill="#fffaf0" textAnchor="middle" letterSpacing={6}>BOLETO</text>
      {LINHAS.map(([n, v], i) => {
        const y = 170 + i * 96, z = zera > i;
        return (
          <g key={n}>
            <text x={-w / 2 + 28} y={y} fontFamily={FONTE.titulo} fontSize={36} fill={L} opacity={0.75}>{n}</text>
            <text x={w / 2 - 26} y={y} fontFamily={FONTE.titulo} fontSize={44} fill={z ? "#3f7d4c" : "#b4452f"} textAnchor="end">{z ? "R$ 0,00" : `R$ ${v}`}</text>
            <path d={`M${-w / 2 + 22} ${y + 24} L${w / 2 - 22} ${y + 22}`} stroke={L} strokeWidth={2.6} strokeDasharray="10 8" opacity={0.4} />
          </g>
        );
      })}
      {total && (
        <g>
          <path d={`M${-w / 2 + 16} 540 L${w / 2 - 16} 538 L${w / 2 - 16} 612 L${-w / 2 + 16} 614 Z`} fill={zera >= 4 ? "#3f7d4c" : "#f4d58d"} stroke={L} strokeWidth={4} />
          <text x={-w / 2 + 34} y={592} fontFamily={FONTE.titulo} fontSize={40} fill={zera >= 4 ? "#fffaf0" : L}>TOTAL</text>
          <text x={w / 2 - 30} y={594} fontFamily={FONTE.titulo} fontSize={48} fill={zera >= 4 ? "#fffaf0" : "#b4452f"} textAnchor="end">{zera >= 4 ? "R$ 0,00" : "R$ 5.003,50"}</text>
        </g>
      )}
      {/* código de barras */}
      {Array.from({ length: 28 }, (_, i) => <rect key={i} x={-w / 2 + 30 + i * ((w - 60) / 28)} y={660} width={i % 3 === 0 ? 8 : 4} height={92} fill={L} opacity={zera >= 4 ? 0.2 : 0.9} />)}
      {/* ponta enrolada */}
      <g transform={`translate(0 ${h})`}>
        <path d={`M${-w / 2 - 6} 0 L${w / 2 + 6} 0 L${w / 2 + 6} 38 L${-w / 2 - 6} 38 Z`} fill="#f6edd8" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={w / 2 + 6} cy={19} rx={22} ry={19} fill="#fffaf0" stroke={L} strokeWidth={5} />
        <path d={`M${w / 2 + 6} 19 m-9 0 a9 9 0 1 1 9 9`} fill="none" stroke={L} strokeWidth={3} />
      </g>
    </g>
  );
};

// ================================================================== coração
/** coração vermelho (origem = centro). `brilho` 0..1 = halo e pulso */
export const CoracaoBol: React.FC<{ s?: number; a?: number; brilho?: number }> = ({ s = 1, a = 0, brilho = 0 }) => {
  const p = 1 + 0.06 * Math.sin(a * 8) * brilho;
  return (
    <g transform={`scale(${s * p})`}>
      {brilho > 0.02 && <circle r={250} fill="#fff1c4" opacity={0.7 * brilho} filter="url(#bri2)" />}
      <g filter="url(#t2)">
        <path d="M0 150 C-150 40 -190 -40 -150 -100 C-110 -160 -30 -150 0 -90 C30 -150 110 -160 150 -100 C190 -40 150 40 0 150 Z" fill="#c2513a" stroke={L} strokeWidth={8} strokeLinejoin="round" />
        <path d="M-120 -80 C-110 -110 -80 -122 -52 -112" fill="none" stroke="#fffaf0" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
      </g>
    </g>
  );
};

// ================================================================== carnê
/** carnê de parcelas (origem = centro). 6 parcelas; `ck` = quantas já têm ✓ (a última é parcial, 0..1 desenhando) */
export const Carne: React.FC<{ ck: number; s?: number; rot?: number }> = ({ ck, s = 1, rot = -4 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} filter="url(#t2)">
    <path d="M-250 -190 L250 -196 L256 190 L-256 196 Z" fill="#fffaf0" stroke={L} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-250 -190 L250 -196 L252 -126 L-252 -120 Z" fill="#3f6a8a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <text x={0} y={-146} fontFamily={FONTE.titulo} fontSize={56} fill="#fffaf0" textAnchor="middle" letterSpacing={6}>CARNÊ</text>
    {Array.from({ length: 6 }, (_, i) => {
      const cx = -150 + (i % 3) * 150, cy = -50 + Math.floor(i / 3) * 130;
      const p = c01(ck - i);
      return (
        <g key={i}>
          <rect x={cx - 62} y={cy - 46} width={124} height={98} rx={8} fill="#f6edd8" stroke={L} strokeWidth={4} />
          <text x={cx} y={cy - 8} fontFamily={FONTE.titulo} fontSize={34} fill={L} textAnchor="middle" opacity={0.7}>{`${i + 1}/6`}</text>
          {p > 0 && <path d={`M${cx - 30} ${cy + 22} L${cx - 8} ${cy + 42} L${cx + 34} ${cy - 6}`} fill="none" stroke="#3f7d4c" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={120} strokeDashoffset={120 * (1 - p)} />}
        </g>
      );
    })}
  </g>
);

// ================================================================== loja de empréstimo (por dentro + calçada)
const PORTA_X = 1290;
export { PORTA_X };
/** loja: parede e balcão à esquerda, porta aberta em x≈1290, calçada à direita (1920×1080). `abre` 0..1 = porta aberta */
export const LojaFundo: React.FC<{ a: number; abre?: number }> = ({ a, abre = 1 }) => (
  <g>
    {/* interior */}
    <rect x={-200} y={-200} width={1490 + 200} height={1000} fill="#e8cf9f" />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-200 + i * 92} y={-200} width={28} height={1000} fill="#d8bb86" opacity={0.3} />)}
    <rect x={-200} y={770} width={1490 + 200} height={22} fill="#8b5a35" stroke={L} strokeWidth={4} />
    <rect x={-200} y={792} width={1490 + 200} height={520} fill="#c99a6b" />
    <path d="M-200 900 L1290 900 M-200 1050 L1290 1050" stroke={L} strokeWidth={2.6} opacity={0.2} />
    {/* exterior (visto pela porta aberta e à direita) */}
    <rect x={PORTA_X} y={-200} width={1000} height={1000} fill="#cfe4ef" />
    <ellipse cx={1650} cy={230} rx={150} ry={46} fill="#fffaf0" opacity={0.9} />
    <ellipse cx={1850} cy={380} rx={110} ry={36} fill="#fffaf0" opacity={0.8} />
    <g filter="url(#t2)">
      <rect x={1560} y={300} width={170} height={500} fill="#d9c7a8" stroke={L} strokeWidth={4} />
      <rect x={1740} y={430} width={200} height={370} fill="#cdb68f" stroke={L} strokeWidth={4} />
      {[0, 1, 2].map((i) => <rect key={i} x={1590} y={340 + i * 110} width={44} height={60} fill="#8fb3c9" stroke={L} strokeWidth={3} />)}
    </g>
    <rect x={PORTA_X} y={790} width={1000} height={540} fill="#c9c3b6" />
    <path d="M1290 840 L2120 840 M1290 1010 L2120 1010" stroke={L} strokeWidth={3} opacity={0.3} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${1360 + i * 120} 840 l-20 170`} stroke={L} strokeWidth={2.6} opacity={0.25} />)}
    {/* batente + porta aberta */}
    <g filter="url(#t2)">
      <path d={`M${PORTA_X - 30} 800 L${PORTA_X - 30} 250 L${PORTA_X + 30} 250 L${PORTA_X + 30} 800`} fill="none" stroke={L} strokeWidth={22} strokeLinejoin="round" />
      <path d={`M${PORTA_X - 30} 800 L${PORTA_X - 30} 250 L${PORTA_X + 30} 250 L${PORTA_X + 30} 800`} fill="none" stroke="#8b5a35" strokeWidth={12} strokeLinejoin="round" />
      <path d={`M${PORTA_X - 22} 256 L${PORTA_X - 22 - 120 * abre} ${290} L${PORTA_X - 22 - 120 * abre} ${770} L${PORTA_X - 22} 800 Z`} fill="#a86b3c" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={PORTA_X - 22 - 100 * abre} cy={540} r={9} fill="#e6c36b" stroke={L} strokeWidth={3} />
    </g>
    {/* plaquinha "EMPRÉSTIMO" e prateleiras */}
    <g filter="url(#t2)">
      <path d="M-200 260 L40 260 M-200 420 L40 420" stroke={L} strokeWidth={0} />
      <g transform="translate(520 170)">
        <path d="M-150 -34 L-150 -90 M150 -34 L150 -90" stroke={L} strokeWidth={4} />
        <path d="M-210 -34 L210 -40 L214 40 L-206 46 Z" fill="#8b5a35" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <text x={2} y={22} fontFamily={FONTE.titulo} fontSize={58} fill="#f4d58d" textAnchor="middle" letterSpacing={4}>EMPRÉSTIMO</text>
      </g>
      {[300, 440].map((y, k) => (
        <g key={y}>
          <rect x={80 + k * 40} y={y} width={300} height={14} rx={4} fill="#8b5a35" stroke={L} strokeWidth={4} />
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${130 + k * 40 + i * 90} ${y})`}><path d="M-26 0 L-30 -50 Q0 -64 30 -50 L26 0 Z" fill={["#d98f87", "#8bb589", "#8fb3c9"][(i + k) % 3]} stroke={L} strokeWidth={3.4} strokeLinejoin="round" /></g>)}
        </g>
      ))}
    </g>
  </g>
);
/** balcão (origem = chão no centro; esquerda → direita `w`). Desenhar DEPOIS de quem está atrás dele. */
export const Balcao: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`} filter="url(#t2)">
    <path d={`M${-w / 2 - 14} -258 L${w / 2 + 14} -262 L${w / 2 + 14} -232 L${-w / 2 - 14} -228 Z`} fill="#a86b3c" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${-w / 2} -228 L${w / 2} -232 L${w / 2} 0 L${-w / 2} 0 Z`} fill="#8b5a35" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: Math.floor(w / 150) }, (_, i) => <rect key={i} x={-w / 2 + 24 + i * 150} y={-200} width={118} height={150} rx={6} fill="#7a4a2b" stroke={L} strokeWidth={3.4} />)}
  </g>
);
/** bolsa de moedas (origem = base, centro) com algumas moedas saltando para fora */
export const BolsaMoedas: React.FC<{ s?: number; a?: number; moedas?: number; balanca?: number }> = ({ s = 1, a = 0, moedas = 0, balanca = 0 }) => (
  <g transform={`scale(${s}) rotate(${balanca})`} filter="url(#t2)">
    <path d="M-44 0 C-72 -30 -64 -78 -26 -92 L26 -92 C64 -78 72 -30 44 0 Z" fill="#a8793f" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-28 -90 C-20 -78 20 -78 28 -90" fill="none" stroke={L} strokeWidth={4} />
    <path d="M-22 -96 L-34 -118 M22 -96 L34 -118 M-26 -92 Q0 -84 26 -92" stroke={L} strokeWidth={5} strokeLinecap="round" fill="none" />
    <text x={0} y={-30} fontFamily={FONTE.titulo} fontSize={44} fill="#f4d58d" textAnchor="middle">$</text>
    {Array.from({ length: Math.floor(moedas) }, (_, i) => {
      const t = ((a * 1.4 + i * 0.37) % 1);
      return <g key={i} transform={`translate(${(i - 1) * 34} ${-108 - Math.sin(t * Math.PI) * 40})`}><Moeda6 r={13} brilho={0.2} /></g>;
    })}
  </g>
);
/** casca de banana (origem = chão, centro) */
export const Banana: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} filter="url(#t2)">
    <path d="M-70 -6 Q-30 -40 10 -22 Q50 -40 78 -8 Q40 -4 14 6 Q-30 10 -70 -6 Z" fill="#f2d24b" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M10 -22 Q4 -52 -14 -62 M10 -22 Q30 -56 52 -58 M10 -22 L10 4" stroke={L} strokeWidth={4.6} strokeLinecap="round" fill="none" />
    <path d="M-52 -4 Q-20 -22 6 -10" stroke="#b9962a" strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);
