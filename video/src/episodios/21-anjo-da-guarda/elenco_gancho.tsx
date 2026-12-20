// Ep. 21 — peças do GANCHO, parte 1: a RUA DE DIA do quadro 0 (ids SVG com prefixo "g21"). Estilo Mascote v2.
//   RuaDia      rua de manhã: céu claro, sol, casinhas pastel, calçada do fundo, asfalto, faixa de pedestre e calçada da frente.
//               `horiz` = base das casas; `rua1` = meio-fio da frente; `x0` = rolagem horizontal (as casas se repetem); `faixaX` (null = sem faixa).
//   Carrinho    carrinho fofo amarelo-mostarda de LADO, nariz pra direita. Pés (chão) na origem; ≈ 546 × 340. `inclina` = mergulho do nariz
//               na freada (graus, roda da frente de pivô; a traseira levanta), `amassa` = [sx, sy] contra o para-choque, motorista carneiro na janela.
//   CARRO       pontos do carro (para-choque, farol, rodas) em coordenadas locais — use `pontoCarro` pra levar pra cena.
//   MaoLuz      mão grande de luz dourada (palma aberta) com antebraço de manga creme e punho dourado, saindo de um brilho.
//   Fumaca      nuvenzinha de fumaça de pneu (k = 0..1 da vida).
//   Celular21   celular (centro na origem).  Gota = gotinha de suor.  Brilhinho = estrelinha de 4 pontas.
import React from "react";
import { Easing } from "remotion";
import { L, CEU_DIA, CEU_DIA2, ASFALTO, ASFALTO_S, FAIXA, CALCADA, CALCADA_S, TUNICA_ANJO, LUZ_ANJO, OURO_ANJO } from "./comum";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
import type { Ovelha2Props } from "../../estilo/v2/ovelha2";
import { Sol2, Nuvem2, Arvore2 } from "../../estilo/v2/cenario2";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
export type Pt = [number, number];
const LONGE = "#8a6c58";

// ================================================================== RUA DE DIA
const CASAS: { x: number; w: number; h: number; cor: string; teto: "duas" | "reto" | "uma" }[] = [
  { x: -70, w: 180, h: 150, cor: "#f7c6b6", teto: "duas" },
  { x: 128, w: 150, h: 186, cor: "#bfe3d2", teto: "reto" },
  { x: 300, w: 190, h: 140, cor: "#f9e09a", teto: "duas" },
  { x: 516, w: 160, h: 196, cor: "#c6d8f2", teto: "uma" },
  { x: 700, w: 186, h: 146, cor: "#f5c9a3", teto: "duas" },
  { x: 908, w: 164, h: 180, cor: "#cfe9c2", teto: "reto" },
  { x: 1094, w: 176, h: 156, cor: "#f7c6b6", teto: "uma" },
];
const PERIODO = 1300;
const Casa21: React.FC<{ x: number; y: number; w: number; h: number; cor: string; teto: "duas" | "reto" | "uma"; i: number }> = ({ x, y, w, h, cor, teto, i }) => {
  const sw = 3;
  const topo = y - h;
  const telha = "#e08a5f";
  return (
    <g>
      {teto === "duas" && <path d={`M${x - 12} ${topo + 4} L${x + w / 2} ${topo - 62} L${x + w + 12} ${topo + 4} Z`} fill={telha} stroke={LONGE} strokeWidth={sw} strokeLinejoin="round" />}
      {teto === "uma" && <path d={`M${x - 10} ${topo + 2} L${x + w + 12} ${topo - 34} L${x + w + 12} ${topo + 4} Z`} fill={telha} stroke={LONGE} strokeWidth={sw} strokeLinejoin="round" />}
      <rect x={x} y={topo} width={w} height={h} fill={cor} stroke={LONGE} strokeWidth={sw} />
      {teto === "reto" && <rect x={x - 8} y={topo - 14} width={w + 16} height={16} rx={3} fill="#fffaf0" stroke={LONGE} strokeWidth={sw} />}
      {/* janelas e porta */}
      {[0.16, 0.6].map((fx, j) => (
        <g key={j}>
          <rect x={x + w * fx} y={topo + h * 0.18} width={w * 0.24} height={h * 0.26} rx={4} fill="#9fd0e6" stroke={LONGE} strokeWidth={2.6} />
          <path d={`M${x + w * fx + w * 0.12} ${topo + h * 0.18} v${h * 0.26} M${x + w * fx} ${topo + h * 0.31} h${w * 0.24}`} stroke="#fffaf0" strokeWidth={4} />
          <rect x={x + w * fx - 4} y={topo + h * 0.44} width={w * 0.24 + 8} height={6} rx={2} fill="#fffaf0" stroke={LONGE} strokeWidth={2} />
        </g>
      ))}
      <path d={`M${x + w * 0.4} ${y} v${-h * 0.34} q${w * 0.1} ${-h * 0.1} ${w * 0.2} 0 v${h * 0.34} z`} fill={i % 2 ? "#a8603a" : "#5f8fb0"} stroke={LONGE} strokeWidth={2.6} />
      {i % 3 === 1 && <path d={`M${x + w * 0.12} ${y - 4} q10 -26 22 0 q10 -22 22 0`} fill="#7fb06a" stroke={LONGE} strokeWidth={2.4} />}
    </g>
  );
};

/** Rua de manhã. horiz = base das casas (calçada do fundo começa aí); a rua vai de horiz+62 até rua1; calçada da frente abaixo. */
export const RuaDia: React.FC<{ horiz?: number; rua1?: number; x0?: number; faixaX?: number | null; sol?: Pt | null; nuvens?: boolean; ceu?: boolean; id?: string }> = ({
  horiz = 880, rua1 = 1560, x0 = 0, faixaX = 700, sol = [250, 520], nuvens = true, ceu = true, id = "g21r",
}) => {
  const rua0 = horiz + 62;
  const copias = [-1, 0, 1, 2];
  const xx = (x: number) => ((x + x0) % PERIODO + PERIODO) % PERIODO - 130;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}ceu`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9ed3ee" /><stop offset="0.6" stopColor={CEU_DIA} /><stop offset="1" stopColor={CEU_DIA2} />
        </linearGradient>
      </defs>
      {ceu && <rect x={-300} y={-300} width={1680} height={horiz + 320} fill={`url(#${id}ceu)`} />}
      {ceu && sol && <Sol2 x={sol[0]} y={sol[1]} r={62} cor="#ffe08a" />}
      {ceu && nuvens && (
        <g>
          <Nuvem2 x={xx(780) + 130} y={horiz - 330} s={0.85} />
          <Nuvem2 x={xx(240) + 130} y={horiz - 250} s={0.6} espelha />
        </g>
      )}
      {/* casinhas pastel (lavadas: longe) */}
      <g filter="url(#t2)">
        {copias.map((k) => CASAS.map((c, i) => {
          const x = c.x + k * PERIODO + x0;
          if (x > 1400 || x + c.w < -320) return null;
          return <Casa21 key={`${k}-${i}`} {...c} x={x} y={horiz} i={i} />;
        }))}
        {copias.map((k) => [282, 690, 1082].map((ax, i) => {
          const x = ax + k * PERIODO + x0;
          if (x > 1400 || x < -320) return null;
          return <Arvore2 key={`a${k}-${i}`} x={x} y={horiz + 4} s={0.5} seed={i + 2} cor="#8fbf6c" longe />;
        }))}
      </g>
      {/* calçada do fundo + meio-fio */}
      <rect x={-300} y={horiz} width={1680} height={50} fill={CALCADA} />
      <rect x={-300} y={horiz + 48} width={1680} height={14} fill={CALCADA_S} />
      <path d={`M-300 ${horiz} H1380 M-300 ${horiz + 48} H1380`} stroke={LONGE} strokeWidth={2.6} />
      {/* asfalto */}
      <rect x={-300} y={rua0} width={1680} height={rua1 - rua0} fill={ASFALTO} />
      <rect x={-300} y={rua0} width={1680} height={18} fill={ASFALTO_S} opacity={0.5} />
      {/* pintinhas do asfalto (rolam com x0) */}
      <g fill="#7d7975" opacity={0.6}>
        {Array.from({ length: 26 }, (_, i) => {
          const x = ((i * 173 + x0 * 1.0) % 1500 + 1500) % 1500 - 210, y = rua0 + 40 + ((i * 97) % Math.max(60, rua1 - rua0 - 70));
          return <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={6 + (i % 3) * 3} ry={2.6} />;
        })}
      </g>
      {/* faixa amarela do meio (interrompida na faixa de pedestre) */}
      {(() => {
        const y = rua0 + (rua1 - rua0) * 0.24;
        return (
          <g>
            {Array.from({ length: 14 }, (_, i) => {
              const x = ((i * 150 + x0) % 2100 + 2100) % 2100 - 400;
              if (faixaX !== null && Math.abs(x + 40 - faixaX) < 230) return null;
              return <rect key={i} x={f1(x)} y={f1(y - 7)} width={84} height={14} rx={5} fill="#f2cf5b" opacity={0.95} />;
            })}
          </g>
        );
      })()}
      {/* faixa de pedestre (barras brancas, mais finas e estreitas lá atrás) */}
      {faixaX !== null && (
        <g>
          {Array.from({ length: 8 }, (_, i) => {
            const k = i / 7;
            const y0 = lerp(rua0 + 12, rua1 - 64, Math.pow(k, 1.05));
            const h = lerp(26, 48, k);
            const hw = lerp(150, 230, k);
            return <path key={i} d={`M${f1(faixaX - hw)} ${f1(y0)} L${f1(faixaX + hw)} ${f1(y0)} L${f1(faixaX + hw + 4)} ${f1(y0 + h)} L${f1(faixaX - hw - 4)} ${f1(y0 + h)} Z`} fill={FAIXA} opacity={0.96} />;
          })}
        </g>
      )}
      {/* meio-fio e calçada da frente */}
      <rect x={-300} y={rua1} width={1680} height={22} fill={CALCADA_S} />
      <rect x={-300} y={rua1 + 22} width={1680} height={900} fill={CALCADA} />
      <path d={`M-300 ${rua1} H1380 M-300 ${rua1 + 22} H1380`} stroke={L} strokeWidth={3.4} />
      <g stroke={CALCADA_S} strokeWidth={4}>
        {Array.from({ length: 9 }, (_, i) => {
          const x = ((i * 190 + x0 * 1.0) % 1710 + 1710) % 1710 - 300;
          return <path key={i} d={`M${f1(x)} ${rua1 + 22} L${f1(x - 60)} ${rua1 + 420}`} />;
        })}
        <path d={`M-300 ${rua1 + 150} H1380`} />
      </g>
    </g>
  );
};

// ================================================================== CARRINHO
/** pontos do carrinho (local, s = 1; chão y = 0; nariz pra direita). Kombi fofa: frente reta, motorista logo atrás do para-brisa. */
export const CARRO = {
  roda: [[-150, -54], [132, -54]] as Pt[],
  raio: 54,
  nariz: 250,
  farol: [242, -146] as Pt,
  parachoque: [256, -86] as Pt,
  /** meio da frente reta (onde a mão de cima empurra) */
  frente: [248, -236] as Pt,
  motorista: [168, -306] as Pt,
  /** pivô do amassado (frente) */
  pivo: [248, -150] as Pt,
} as const;
const CORPO_CARRO =
  "M-226 -56 C-238 -60 -240 -84 -240 -120 C-242 -250 -240 -350 -214 -384 C-196 -402 -150 -406 -60 -406 L150 -404 C212 -402 240 -380 244 -320 " +
  "C248 -260 252 -170 250 -104 C249 -76 240 -58 214 -56 A62 62 0 0 0 70 -56 L-88 -56 A62 62 0 0 0 -212 -56 Z";
const JANELAS =
  " M-208 -372 C-206 -384 -196 -390 -178 -390 L-140 -390 L-140 -276 L-208 -276 Z" +
  " M-124 -390 L-24 -390 L-24 -276 L-124 -276 Z" +
  " M-8 -390 L92 -390 L92 -276 L-8 -276 Z" +
  " M110 -390 L176 -390 C214 -388 230 -370 234 -330 L236 -268 L110 -268 Z";
/** mesma transformação do corpo do carrinho (pivô na roda da frente) → ponto local (do corpo) em coordenadas do carrinho */
export const pontoCorpo = (p: Pt, inclina: number, amassa: [number, number] = [1, 1]): Pt => {
  // squash em volta da frente
  const [sx, sy] = amassa;
  const [nx, ny] = CARRO.pivo;
  const x1 = nx + (p[0] - nx) * sx, y1 = ny + (p[1] - ny) * sy;
  // rotação em volta da roda da frente
  const [cx, cy] = CARRO.roda[1];
  const g = (inclina * Math.PI) / 180;
  const dx = x1 - cx, dy = y1 - cy;
  return [cx + dx * Math.cos(g) - dy * Math.sin(g), cy + dx * Math.sin(g) + dy * Math.cos(g)];
};
/** ponto do carrinho → cena (carro em (x, y) com escala s) */
export const pontoCarro = (p: Pt, x: number, y: number, s: number, inclina: number, amassa: [number, number] = [1, 1]): Pt => {
  const q = pontoCorpo(p, inclina, amassa);
  return [x + q[0] * s, y + q[1] * s];
};

const Roda: React.FC<{ x: number; y: number; trava?: number; giro?: number }> = ({ x, y, giro = 0 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(giro)})`}>
    <circle r={54} fill="#3a3433" stroke={L} strokeWidth={4} />
    <circle r={42} fill="none" stroke="#57504d" strokeWidth={5} />
    <circle r={28} fill="#ece6da" stroke={L} strokeWidth={3.6} />
    {[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={f1(15 * Math.cos((g * Math.PI) / 180))} cy={f1(15 * Math.sin((g * Math.PI) / 180))} r={3.6} fill="#a99f90" />)}
    <circle r={7} fill="#c9bfae" stroke={L} strokeWidth={2.4} />
    <path d="M-22 -14 q10 -12 26 -12" stroke="#fffaf0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/** chifre enrolado do carneiro (lado +1 direita / −1 esquerda), em coordenadas da Ovelha2 */
const Chifre: React.FC<{ l: number }> = ({ l }) => (
  <g transform={`translate(${l * 56} -236) scale(${l} 1)`} fill="none" strokeLinecap="round">
    <path d="M0 0 C22 -20 58 -10 60 18 C62 42 38 52 24 40 C12 30 20 14 32 18" stroke={L} strokeWidth={22} />
    <path d="M0 0 C22 -20 58 -10 60 18 C62 42 38 52 24 40 C12 30 20 14 32 18" stroke="#e7cf9f" strokeWidth={14} />
    <path d="M14 -10 l4 10 M30 -14 l1 11 M46 -8 l-3 10 M56 8 l-9 4" stroke="#b9975f" strokeWidth={2.6} />
  </g>
);

export type CarrinhoProps = {
  id: string;
  /** graus: o nariz mergulha (freada), a traseira levanta */
  inclina?: number;
  amassa?: [number, number];
  /** tremidinha da suspensão (px) */
  sacode?: number;
  /** atuação do motorista (Ovelha2) */
  motorista?: Partial<Ovelha2Props>;
  /** 0..1 luz de freio acesa */
  freio?: number;
};
/** Carrinho fofo de lado (Kombi amarela, nariz pra direita). Chão na origem; ≈ 500 × 410. Use dentro de um grupo com filter="url(#t2)". */
export const Carrinho: React.FC<CarrinhoProps> = ({ id, inclina = 0, amassa = [1, 1], sacode = 0, motorista = {}, freio = 1 }) => {
  const [sx, sy] = amassa;
  const [cx, cy] = CARRO.roda[1];
  const [px, py] = CARRO.pivo;
  const corpo = `rotate(${f1(inclina)} ${cx} ${cy}) translate(${px} ${py}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-px} ${-py}) translate(0 ${f1(sacode)})`;
  const COR = "#eaa82a", COR_S = "#c9881a", TETO = "#fff6e2";
  const [mx, my] = CARRO.motorista;
  return (
    <g>
      {/* sombra no chão */}
      <ellipse cx={0} cy={2} rx={280} ry={16} fill={L} opacity={0.22} />
      <g transform={corpo}>
        {/* vão das rodas */}
        <circle cx={-150} cy={-56} r={60} fill="#4a3f39" />
        <circle cx={132} cy={-56} r={60} fill="#4a3f39" />
        {/* motorista carneiro (atrás da lataria, aparece pela janela da frente) */}
        <g transform={`translate(${mx} ${my + 104}) scale(0.56)`}>
          <Ovelha2 id={`${id}mo`} expr="medo" maoE={[-40, -150]} maoD={[60, -150]} vira={0.6} olhar={[8, 0]} reacao {...motorista}
            objFrente={<g><Chifre l={-1} /><Chifre l={1} /></g>} />
        </g>
        {/* volante */}
        <ellipse cx={214} cy={-282} rx={10} ry={30} transform="rotate(14 214 -282)" fill="none" stroke={L} strokeWidth={8} />
        {/* lataria com as janelas vazadas */}
        <clipPath id={`${id}cl`}><path d={CORPO_CARRO} /></clipPath>
        <path d={CORPO_CARRO + JANELAS} fill={COR} fillRule="evenodd" />
        <g clipPath={`url(#${id}cl)`}>
          {/* parte de cima creme (duas cores, como a Kombi) */}
          <path d={"M-300 -500 L320 -500 L320 -252 C200 -246 -100 -246 -300 -252 Z" + JANELAS} fill={TETO} fillRule="evenodd" />
          <path d="M-300 -252 C-100 -246 200 -246 320 -252" stroke={L} strokeWidth={3.4} fill="none" />
          <path d="M-300 -110 C-100 -98 120 -100 320 -112 L320 0 L-300 0 Z" fill={COR_S} opacity={0.8} />
          <path d="M-250 -212 C-120 -206 120 -208 300 -214" stroke="#ffd877" strokeWidth={10} fill="none" opacity={0.8} />
        </g>
        <path d={CORPO_CARRO + JANELAS} fill="none" fillRule="evenodd" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
        {/* vidro */}
        <path d={JANELAS} fill="#d8f0f8" opacity={0.28} />
        <path d="M-196 -372 L-170 -300 M-110 -380 L-80 -300 M6 -380 L34 -304 M150 -384 L176 -330 M170 -386 L196 -336" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.75} />
        {/* porta da frente, maçaneta */}
        <path d="M102 -270 L104 -66" stroke={L} strokeWidth={3.4} opacity={0.85} />
        <path d="M-30 -270 L-28 -70" stroke={L} strokeWidth={3} opacity={0.6} />
        <rect x={116} y={-236} width={32} height={10} rx={5} fill="#f8e7bd" stroke={L} strokeWidth={2.6} />
        {/* adesivo de florzinha */}
        <g transform="translate(-120 -170)">
          {[0, 72, 144, 216, 288].map((g) => <ellipse key={g} cx={0} cy={-13} rx={8} ry={13} fill="#fffaf0" stroke={L} strokeWidth={2.2} transform={`rotate(${g})`} />)}
          <circle r={7} fill="#f08a6c" stroke={L} strokeWidth={2.2} />
        </g>
        {/* retrovisor */}
        <path d="M236 -292 L254 -304" stroke={L} strokeWidth={6} strokeLinecap="round" />
        <ellipse cx={262} cy={-310} rx={11} ry={16} fill={COR} stroke={L} strokeWidth={3.4} />
        {/* farol + seta */}
        <path d={`M236 ${CARRO.farol[1] - 22} C254 ${CARRO.farol[1] - 22} 258 ${CARRO.farol[1] + 22} 236 ${CARRO.farol[1] + 22} Z`} fill="#fff6c9" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <rect x={228} y={-114} width={20} height={12} rx={5} fill="#f29b3a" stroke={L} strokeWidth={2.6} />
        {/* lanterna de freio (traseira) */}
        <rect x={-248} y={-190} width={16} height={38} rx={6} fill={freio > 0.5 ? "#ff4b3a" : "#b8432e"} stroke={L} strokeWidth={3} />
        {freio > 0.5 && <ellipse cx={-252} cy={-170} rx={40} ry={36} fill="#ff6a4a" opacity={0.35} filter="url(#bri2)" />}
        {/* para-choques */}
        <rect x={226} y={-104} width={44} height={34} rx={14} fill="#ebe5d8" stroke={L} strokeWidth={4} />
        <rect x={-258} y={-106} width={40} height={34} rx={14} fill="#ebe5d8" stroke={L} strokeWidth={4} />
        {/* roda de trás (levanta junto com a traseira) */}
        <Roda x={-150} y={-54} />
      </g>
      {/* roda da frente: fica no chão (pivô) */}
      <Roda x={132} y={-54} />
    </g>
  );
};

// ================================================================== MÃO DE LUZ
/**
 * Mão grande de luz (palma aberta, dedos pra cima no local) com antebraço de manga creme saindo de um brilho.
 * (x, y) = centro da palma na cena; `raiz` = de onde sai o antebraço (dentro do brilho); `rot` = giro da mão (graus);
 * `espelha` = mão esquerda (polegar do outro lado); `s` = escala; `brilho` 0..1.5; `k` 0..1 = a mão sai do brilho (encolhida → inteira).
 */
export const MaoLuz: React.FC<{ x: number; y: number; raiz: Pt; rot?: number; espelha?: boolean; s?: number; brilho?: number; k?: number; a?: number; parte?: "tudo" | "manga" | "mao" | "brilho" }> = ({
  x, y, raiz, rot = 0, espelha, s = 1, brilho = 1, k = 1, a = 0, parte = "tudo",
}) => {
  const manga = parte === "tudo" || parte === "manga", mao = parte === "tudo" || parte === "mao", luz = parte === "tudo" || parte === "brilho";
  const kk = c01(k);
  if (kk <= 0.01) return null;
  // a mão viaja da raiz até (x, y)
  const px = lerp(raiz[0], x, Easing.out(Easing.cubic)(kk)), py = lerp(raiz[1], y, Easing.out(Easing.cubic)(kk));
  const ss = s * lerp(0.35, 1, kk);
  // punho: um pouco atrás da palma, na direção da raiz
  const dx = raiz[0] - px, dy = raiz[1] - py, d = Math.hypot(dx, dy) || 1;
  const pu: Pt = [px + (dx / d) * 52 * ss, py + (dy / d) * 52 * ss];
  const larg = 50 * ss;
  const pulsa = 1 + 0.06 * Math.sin(a * 7);
  return (
    <g>
      {/* brilho dourado embaixo */}
      {luz && <ellipse cx={f1(px)} cy={f1(py - 30 * ss)} rx={f1(118 * ss * pulsa)} ry={f1(130 * ss * pulsa)} fill="#ffd45e" opacity={0.85 * c01(brilho)} filter="url(#bri2)" />}
      {manga && (
        <g>
          <path d={`M${f1(raiz[0])} ${f1(raiz[1])} L${f1(pu[0])} ${f1(pu[1])}`} stroke={L} strokeWidth={f1(larg + 9)} strokeLinecap="round" />
          <path d={`M${f1(raiz[0])} ${f1(raiz[1])} L${f1(pu[0])} ${f1(pu[1])}`} stroke={TUNICA_ANJO} strokeWidth={f1(larg)} strokeLinecap="round" />
          <path d={`M${f1(raiz[0] + (pu[0] - raiz[0]) * 0.3)} ${f1(raiz[1] + (pu[1] - raiz[1]) * 0.3 + 10 * ss)} L${f1(pu[0])} ${f1(pu[1] + 10 * ss)}`} stroke="#efe2c8" strokeWidth={f1(larg * 0.32)} strokeLinecap="round" opacity={0.8} />
          {/* punho dourado */}
          {(() => {
            const nx = -dy / d, ny = dx / d;
            const cx = pu[0] + (dx / d) * 6 * ss, cy = pu[1] + (dy / d) * 6 * ss;
            return <path d={`M${f1(cx + nx * larg * 0.55)} ${f1(cy + ny * larg * 0.55)} L${f1(cx - nx * larg * 0.55)} ${f1(cy - ny * larg * 0.55)}`} stroke={L} strokeWidth={f1(17 * ss)} strokeLinecap="round" />;
          })()}
          {(() => {
            const nx = -dy / d, ny = dx / d;
            const cx = pu[0] + (dx / d) * 6 * ss, cy = pu[1] + (dy / d) * 6 * ss;
            return <path d={`M${f1(cx + nx * larg * 0.55)} ${f1(cy + ny * larg * 0.55)} L${f1(cx - nx * larg * 0.55)} ${f1(cy - ny * larg * 0.55)}`} stroke={OURO_ANJO} strokeWidth={f1(10 * ss)} strokeLinecap="round" />;
          })()}
        </g>
      )}
      {luz && <g transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)}) scale(${f1(ss)})`}><ellipse cx={0} cy={-34} rx={74} ry={90} fill="#fff6d0" opacity={0.75 * c01(brilho)} filter="url(#bri2)" /></g>}
      {/* a mão */}
      {mao && <g transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)}) scale(${f1(espelha ? -ss : ss)} ${f1(ss)})`}>
        
        {/* dedos */}
        {[[-27, -112, -4], [-9, -128, -1], [9, -124, 2], [26, -106, 6]].map(([fx, fy, r], i) => (
          <g key={i} transform={`rotate(${r} ${fx} -40)`}>
            <path d={`M${fx - 9} -40 L${fx - 9} ${fy} A9 9 0 0 1 ${fx + 9} ${fy} L${fx + 9} -40 Z`} fill="#ffe592" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          </g>
        ))}
        {/* polegar */}
        <path d="M30 -18 C44 -30 56 -52 62 -66 C66 -76 80 -72 78 -60 C74 -40 62 -14 44 4 Z" fill="#ffe592" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        {/* palma */}
        <path d="M-38 -46 C-40 -20 -38 4 -28 18 C-14 30 16 30 30 18 C42 4 42 -22 38 -46 C20 -54 -20 -54 -38 -46 Z" fill="#ffe592" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-20 -10 q16 10 34 -2 M-10 8 q12 6 24 -2" stroke="#e3b955" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
        {/* brilho no meio */}
        <ellipse cx={0} cy={-18} rx={22} ry={20} fill="#ffffff" opacity={0.7} />
      </g>}
    </g>
  );
};

/** brilho de onde as mãos saem (fica POR CIMA da raiz das mangas) */
export const RaizLuz: React.FC<{ x: number; y: number; k: number; s?: number; a?: number }> = ({ x, y, k, s = 1, a = 0 }) => {
  if (k <= 0.01) return null;
  const p = 1 + 0.05 * Math.sin(a * 5);
  return (
    <g opacity={c01(k)}>
      <ellipse cx={x} cy={y} rx={f1(130 * s * p)} ry={f1(120 * s * p)} fill={OURO_ANJO} opacity={0.5} filter="url(#bri2)" />
      <ellipse cx={x} cy={y} rx={f1(78 * s * p)} ry={f1(72 * s * p)} fill={LUZ_ANJO} opacity={0.95} filter="url(#bri2)" />
      <ellipse cx={x} cy={y} rx={f1(40 * s)} ry={f1(36 * s)} fill="#fffdf2" opacity={0.95} filter="url(#bri2)" />
    </g>
  );
};

/** estrelinha de 4 pontas */
export const Brilhinho: React.FC<{ x: number; y: number; s?: number; cor?: string; op?: number; rot?: number }> = ({ x, y, s = 1, cor = "#fff6cf", op = 1, rot = 0 }) => (
  <path transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})`} d="M0 -22 Q4 -4 22 0 Q4 4 0 22 Q-4 4 -22 0 Q-4 -4 0 -22 Z" fill={cor} stroke={L} strokeWidth={2.6 / Math.max(0.3, s)} strokeLinejoin="round" opacity={op} />
);

// ================================================================== FUMAÇA, MARCAS, CELULAR, SUOR
/** nuvenzinha de fumaça de pneu: k = 0..1 da vida (cresce, sobe, some). Centro em (x, y). */
export const Fumaca: React.FC<{ x: number; y: number; k: number; s?: number; seed?: number }> = ({ x, y, k, s = 1, seed = 0 }) => {
  if (k <= 0 || k >= 1) return null;
  const r = s * lerp(16, 52, Easing.out(Easing.quad)(k));
  const op = (k < 0.12 ? k / 0.12 : 1) * (1 - Math.pow(k, 1.6)) * 0.95;
  const rot = seed * 47 + k * 40;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})`} opacity={f1(op)}>
      <path d={`M${f1(-r)} ${f1(r * 0.2)} C${f1(-r * 1.3)} ${f1(-r * 0.5)} ${f1(-r * 0.4)} ${f1(-r * 1.1)} ${f1(-r * 0.05)} ${f1(-r * 0.7)} C${f1(r * 0.3)} ${f1(-r * 1.25)} ${f1(r * 1.25)} ${f1(-r * 0.8)} ${f1(r * 0.95)} ${f1(-r * 0.05)} C${f1(r * 1.35)} ${f1(r * 0.4)} ${f1(r * 0.7)} ${f1(r * 0.95)} ${f1(r * 0.1)} ${f1(r * 0.7)} C${f1(-r * 0.4)} ${f1(r * 1.05)} ${f1(-r * 1.1)} ${f1(r * 0.8)} ${f1(-r)} ${f1(r * 0.2)} Z`}
        fill="#f4efe6" stroke="#9a8f86" strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${f1(-r * 0.4)} ${f1(-r * 0.2)} q${f1(r * 0.3)} ${f1(-r * 0.3)} ${f1(r * 0.6)} 0`} stroke="#c9beb2" strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** marca de pneu no asfalto, de x0 até x1 na altura y (afina no começo) */
export const MarcaPneu: React.FC<{ x0: number; x1: number; y: number; larg?: number }> = ({ x0, x1, y, larg = 14 }) => {
  if (x1 - x0 < 4) return null;
  const meio = (x0 + x1) / 2;
  return (
    <g opacity={0.6}>
      <path d={`M${f1(x0)} ${f1(y)} Q${f1(meio)} ${f1(y - larg * 0.4)} ${f1(x1)} ${f1(y - larg / 2)} L${f1(x1)} ${f1(y + larg / 2)} Q${f1(meio)} ${f1(y + larg * 0.6)} ${f1(x0)} ${f1(y + 1)} Z`} fill="#3b3533" />
      <path d={`M${f1(x0 + (x1 - x0) * 0.3)} ${f1(y - 1)} L${f1(x1 - 6)} ${f1(y - 2)}`} stroke="#5a5250" strokeWidth={2} />
    </g>
  );
};

/** celular (centro na origem, ≈ 40 × 70), tela com um coraçãozinho */
export const Celular21: React.FC<{ s?: number; rot?: number; tela?: string }> = ({ s = 1, rot = 0, tela = "#9fd8f2" }) => (
  <g transform={`rotate(${f1(rot)}) scale(${f1(s)})`}>
    <rect x={-21} y={-36} width={42} height={72} rx={9} fill="#2f3542" stroke={L} strokeWidth={4} />
    <rect x={-15} y={-28} width={30} height={54} rx={4} fill={tela} />
    <path d="M0 4 c-6 -7 -15 -1 -8 7 l8 7 l8 -7 c7 -8 -2 -14 -8 -7 z" fill="#ff7a8a" />
    <path d="M-10 -22 l9 0" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
  </g>
);

/** gotinha de suor (ponta pra cima) */
export const Gota: React.FC<{ x: number; y: number; s?: number; rot?: number; op?: number }> = ({ x, y, s = 1, rot = 0, op = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})`} opacity={op}>
    <path d="M0 -16 C7 -6 11 2 9 7 C7 13 -7 13 -9 7 C-11 2 -7 -6 0 -16 Z" fill="#bfe6f6" stroke={L} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-3 0 q-1 4 2 6" stroke="#ffffff" strokeWidth={2.6} fill="none" strokeLinecap="round" />
  </g>
);

/** raios de luz (clarão do golpe) em volta de (x, y): k 0..1 */
export const Clarao: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 420 }) => {
  if (k <= 0 || k >= 1) return null;
  const op = 1 - Math.pow(k, 1.3);
  const rr = r * (0.5 + 0.7 * Easing.out(Easing.cubic)(k));
  return (
    <g opacity={f1(op)}>
      <ellipse cx={x} cy={y} rx={f1(rr * 0.8)} ry={f1(rr * 0.7)} fill={LUZ_ANJO} opacity={0.75} filter="url(#bri2)" />
      <g stroke="#fff3c4" strokeLinecap="round" strokeWidth={f1(18 * (1 - k) + 4)}>
        {Array.from({ length: 12 }, (_, i) => {
          const g = (i / 12) * Math.PI * 2 + 0.2;
          const r0 = rr * 0.35, r1 = rr * (i % 2 ? 0.8 : 1.05);
          return <path key={i} d={`M${f1(x + Math.cos(g) * r0)} ${f1(y + Math.sin(g) * r0)} L${f1(x + Math.cos(g) * r1)} ${f1(y + Math.sin(g) * r1)}`} />;
        })}
      </g>
    </g>
  );
};

/**
 * Olhos ARREGALADOS por cima dos olhos da Ovelha2 (vai no objFrente): branco grande com contorno e pupila pequena.
 * Passe os mesmos `vira`, `incl` e `olhar` da ovelha (copia a conta de posição da Ovelha2).
 */
export const OlhosArregalados: React.FC<{ vira?: number; incl?: number; olhar?: Pt; k?: number }> = ({ vira = 0, incl = 0, olhar = [0, 0], k = 1 }) => {
  if (k <= 0.01) return null;
  const dx = vira * 16;
  const sxE = 1 - 0.26 * Math.max(0, -vira), sxD = 1 - 0.26 * Math.max(0, vira);
  const exE = -25 * (1 - 0.16 * Math.max(0, -vira)), exD = 25 * (1 - 0.16 * Math.max(0, vira));
  const [gx, gy] = olhar;
  return (
    <g transform={`rotate(${f1(incl)} 0 -134) translate(${f1(dx)} 0)`} opacity={c01(k)}>
      {([[exE, sxE], [exD, sxD]] as [number, number][]).map(([x, sx], i) => (
        <g key={i}>
          <ellipse cx={x} cy={-190} rx={f1(13 * sx)} ry={19} fill="#ffffff" stroke={L} strokeWidth={2.6} />
          <ellipse cx={f1(x + gx * 0.6)} cy={f1(-189 + gy * 0.6)} rx={f1(7.6 * sx)} ry={10} fill={L} />
          <circle cx={f1(x + gx * 0.6 - 2.4 * sx)} cy={f1(-189 + gy * 0.6 - 4)} r={2.8} fill="#ffffff" />
        </g>
      ))}
    </g>
  );
};
