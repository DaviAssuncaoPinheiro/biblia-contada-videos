// Peças só da PARTE 2 do ep. 19 (item 1 "DEUS PERDOA QUASE TUDO"). Estilo Mascote v2 (linha marrom, cor chapada).
//  Rotulo {a,t,x,y,texto,tam,rot,cor,fundo,bate}      etiqueta de papel pura em `a` (não usa useCurrentFrame: pode congelar)
//  Faiscas19 {a,t,x,y,n,seed,forca}                  faíscas do clank (sobem e caem com gravidade) + clarão no 1º quadro
//  Onoma {a,t,x,y,texto,tam,rot,cor}                  onomatopeia ("CLANK!") que estoura e some
//  Confete19 {a,t,x,y,w,n,seed,cores}                 confete que sobe e cai balançando
//  PapelEscuro {linhas, ks, w, h, brilho, a}          o papel "imperdoável" grande, com as linhas aparecendo uma a uma (ks[i] 0..1)
//  Moldura {w,h,b}  Placa {texto,w}  Lampada {a,k}   peças da galeria (moldura em volta do retângulo w×h centrado na origem)
//  Galo {a, canta 0..1}                               galo de perfil (olha pra esquerda), pés na origem, ≈ 210 de altura
//  CartaPrisao {s, rot}                               rolo com lacre (as "cartas" de prisão do Saulo), centro na origem
//  carimbada(a, t, op)                                deslocamento vertical do carimbo que desce, bate em t e sobe (0 = encostado)
import React from "react";
import { Easing } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { ir, mola } from "../04-como-vai-ser-o-ceu/kit";

const L = "#3b2416";
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const f1 = (n: number) => n.toFixed(1);
/** gerador pseudo-aleatório determinístico */
export const rnd = (seed: number) => {
  let s = seed * 9301 + 49297;
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
};

/** deslocamento vertical do carimbo de mão: chega de cima, sobe um tico (antecipação), bate em t, fica `fica` s, sobe e sai */
export const carimbada = (a: number, t: number, o: { chega?: number; alto?: number; longe?: number; fica?: number; sai?: number } = {}) => {
  const { chega = 0.42, alto = 230, longe = 1300, fica = 0.14, sai = 0.45 } = o;
  if (a < t - chega) return -longe;
  if (a < t - 0.16) return lerp(-longe, -alto, Easing.out(Easing.cubic)(c01((a - (t - chega)) / (chega - 0.16))));
  if (a < t - 0.07) return lerp(-alto, -alto - 70, Easing.out(Easing.quad)(c01((a - (t - 0.16)) / 0.09)));
  if (a < t) return lerp(-alto - 70, 0, Easing.in(Easing.quad)(c01((a - (t - 0.07)) / 0.07)));
  if (a < t + fica) return 0;
  return -longe * Easing.in(Easing.quad)(c01((a - t - fica) / sai));
};

/** etiqueta de papel (mesmo desenho da Etiqueta do Tinta e Papel), pura em `a`. bate = entra grande e "cola" */
export const Rotulo: React.FC<{ a: number; t: number; x: number; y: number; texto: string; tam?: number; rot?: number; cor?: string; fundo?: string; bate?: boolean }> = ({
  a, t, x, y, texto, tam = 56, rot = -2, cor = COR.tinta, fundo = COR.papelClaro, bate,
}) => {
  if (a < t) return null;
  const k = mola(a, t, bate ? { damping: 10, stiffness: 320 } : { damping: 12, stiffness: 240 });
  const s = bate ? lerp(1.9, 1, k) : lerp(0.6, 1, k);
  const w = texto.length * tam * 0.5 + tam * 0.9, h = tam * 1.3;
  return (
    <g filter="url(#tinta)" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s.toFixed(3)})`} opacity={Math.min(1, k * 2.5)}>
      <path d={`M${-w / 2 - 4} ${-h / 2 + 3} L${w / 2 + 2} ${-h / 2 - 2} L${w / 2 + 5} ${h / 2 + 1} L${-w / 2 - 2} ${h / 2 + 4} Z`} fill={fundo} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
      <text x={0} y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} fill={cor} textAnchor="middle" letterSpacing={1}>{texto}</text>
    </g>
  );
};

/** faíscas de metal batendo (clank): saem pra cima e pros lados, caem; clarão em estrela nos 2 primeiros quadros */
export const Faiscas19: React.FC<{ a: number; t: number; x: number; y: number; n?: number; seed?: number; forca?: number }> = ({ a, t, x, y, n = 16, seed = 1, forca = 1 }) => {
  const dt = a - t;
  if (dt < 0 || dt > 0.6) return null;
  const r = rnd(seed);
  const fl = dt < 0.075;
  const R = 150 * forca;
  return (
    <g strokeLinecap="round">
      {fl && (
        <g>
          <path d={Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2, rr = i % 2 ? R * 0.28 : R * (0.8 + (i % 4) * 0.12); return `${i ? "L" : "M"}${f1(x + Math.cos(g) * rr)} ${f1(y + Math.sin(g) * rr * 0.7)}`; }).join(" ") + "Z"}
            fill="#ffe27a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={x} cy={y} r={R * 0.2} fill="#fffbe8" />
        </g>
      )}
      {Array.from({ length: n }, (_, i) => {
        const ang = -Math.PI / 2 + (r() - 0.5) * 3.0, v = (520 + r() * 760) * forca, vida = 0.32 + r() * 0.26;
        if (dt > vida) return null;
        const vx = Math.cos(ang) * v, vy = Math.sin(ang) * v + 2000 * dt;
        const px = x + Math.cos(ang) * v * dt, py = y + Math.sin(ang) * v * dt * 0.8 + 1000 * dt * dt;
        const m = Math.hypot(vx, vy) || 1, len = 34 * (1 - dt / vida) + 6;
        const x0 = px - (vx / m) * len, y0 = py - (vy / m) * len;
        return (
          <g key={i}>
            <path d={`M${f1(x0)} ${f1(y0)} L${f1(px)} ${f1(py)}`} stroke={L} strokeWidth={10} />
            <path d={`M${f1(x0)} ${f1(y0)} L${f1(px)} ${f1(py)}`} stroke={i % 3 ? "#ffd257" : "#fff6c9"} strokeWidth={5} />
          </g>
        );
      })}
    </g>
  );
};

/** onomatopeia em letra de quadrinho (CLANK!) */
export const Onoma: React.FC<{ a: number; t: number; x: number; y: number; texto?: string; tam?: number; rot?: number; cor?: string; dur?: number }> = ({ a, t, x, y, texto = "CLANK!", tam = 96, rot = -8, cor = "#ffd257", dur = 0.7 }) => {
  const dt = a - t;
  if (dt < 0 || dt > dur) return null;
  const k = mola(a, t, { damping: 9, stiffness: 380 });
  const sai = 1 - c01((dt - dur + 0.18) / 0.18);
  const tr = dt < 0.25 ? Math.sin(dt * 90) * 4 : 0;
  return (
    <g transform={`translate(${x + tr} ${y}) rotate(${rot}) scale(${lerp(0.3, 1, k).toFixed(3)})`} opacity={sai}>
      <text x={0} y={0} fontFamily={FONTE.titulo} fontSize={tam} textAnchor="middle" letterSpacing={3} fill={cor} stroke={L} strokeWidth={tam * 0.13} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>{texto}</text>
    </g>
  );
};

/** confete (papelzinho colorido) que estoura pra cima e cai balançando */
export const Confete19: React.FC<{ a: number; t: number; x: number; y: number; w?: number; n?: number; seed?: number; cores?: string[]; dur?: number }> = ({
  a, t, x, y, w = 600, n = 28, seed = 3, cores = ["#3f7a4f", "#e3b150", "#fffaf0", "#8fb0a6", "#e7bf55"], dur = 1.8,
}) => {
  const dt = a - t;
  if (dt < 0 || dt > dur) return null;
  const r = rnd(seed);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x0 = x + (r() - 0.5) * w, vy = -(500 + r() * 700), vx = (r() - 0.5) * 500, sz = 9 + r() * 9, fase = r() * 6;
        const px = x0 + vx * dt + Math.sin(dt * 7 + fase) * 22, py = y + vy * dt + 900 * dt * dt;
        const op = 1 - c01((dt - dur + 0.4) / 0.4);
        return <rect key={i} x={-sz / 2} y={-sz * 0.35} width={sz} height={sz * 0.7} fill={cores[i % cores.length]} stroke={L} strokeWidth={2}
          transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(dt * 400 + fase * 60)}) scale(1 ${f1(Math.cos(dt * 11 + fase))})`} opacity={op} />;
      })}
    </g>
  );
};

/** o papel escuro "imperdoável", grande. Centro na origem. linhas aparecem com ks[i] (0..1). brilho = aura vermelho-escura. */
export const PapelEscuro: React.FC<{ linhas: string[]; ks?: number[]; w?: number; h?: number; brilho?: number; a?: number; id?: string }> = ({
  linhas, ks = [], w = 440, h = 560, brilho = 0, a = 0, id = "pe19",
}) => {
  const pul = 0.8 + 0.2 * Math.sin(a * 3.1);
  return (
    <g strokeLinejoin="round">
      {brilho > 0 && (
        <g>
          <defs><radialGradient id={`${id}g`}><stop offset={0} stopColor="#9b2a22" stopOpacity={0.75} /><stop offset={0.55} stopColor="#6e1b17" stopOpacity={0.3} /><stop offset={1} stopColor="#6e1b17" stopOpacity={0} /></radialGradient></defs>
          <ellipse cx={0} cy={0} rx={w * 1.05} ry={h * 0.9} fill={`url(#${id}g)`} opacity={brilho * pul} />
        </g>
      )}
      <path d={`M${-w / 2 + 8} ${-h / 2 + 14} L${w / 2 + 8} ${-h / 2 + 14} L${w / 2 + 8} ${h / 2 + 14} L${-w / 2 + 8} ${h / 2 + 14} Z`} fill="#000" opacity={0.22} />
      <path d={`M${-w / 2} ${-h / 2} L${w / 2 - 44} ${-h / 2} L${w / 2} ${-h / 2 + 44} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} Z`} fill="#3b3436" stroke={L} strokeWidth={7} />
      <path d={`M${-w / 2 + 6} ${-h / 2 + 6} L${-w / 2 + 6} ${h / 2 - 6}`} stroke="#5a5153" strokeWidth={10} opacity={0.7} />
      <path d={`M${w / 2 - 44} ${-h / 2} L${w / 2 - 44} ${-h / 2 + 44} L${w / 2} ${-h / 2 + 44}`} fill="#574d50" stroke={L} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-w / 2 + 40} ${h * 0.14 + i * 40} L${w / 2 - 46 - (i % 2) * 50} ${h * 0.14 + i * 40}`} stroke="#e9dfcf" strokeWidth={4} opacity={0.16} />)}
      {linhas.map((l, i) => {
        const k = ks[i] ?? 1;
        if (k <= 0) return null;
        const tam = Math.min(86, ((w - 56) / Math.max(4, l.length)) * 1.78);
        const yy = -h / 2 + 118 + i * 96;
        return (
          <g key={i} transform={`translate(0 ${yy - tam * 0.34}) scale(${lerp(1.5, 1, Math.min(1, k)).toFixed(3)}) translate(0 ${tam * 0.34})`} opacity={Math.min(1, k * 2.5)}>
            <text x={0} y={0} fontFamily={FONTE.titulo} fontSize={tam} fill="#efe4d0" textAnchor="middle" letterSpacing={2}>{l}</text>
          </g>
        );
      })}
    </g>
  );
};

/** moldura de quadro (dourado-madeira) em volta de um retângulo w×h centrado na origem; b = largura da moldura */
export const Moldura: React.FC<{ w: number; h: number; b?: number }> = ({ w, h, b = 26 }) => {
  const W = w / 2, H = h / 2, o = (d: number) => `M${-W - d} ${-H - d} L${W + d} ${-H - d} L${W + d} ${H + d} L${-W - d} ${H + d} Z`;
  return (
    <g strokeLinejoin="round">
      <path d={`${o(b)} ${o(0)}`} fillRule="evenodd" fill="#c8964a" stroke={L} strokeWidth={5} />
      <path d={o(b * 0.55)} fill="none" stroke="#e8c47c" strokeWidth={5} opacity={0.9} />
      <path d={o(4)} fill="none" stroke="#8a5f2c" strokeWidth={7} />
      <path d={`M${-W - b} ${H + b} L${W + b} ${H + b} L${W} ${H} L${-W} ${H} Z`} fill="#a87634" opacity={0.55} />
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => <circle key={i} cx={sx * (W + b * 0.5)} cy={sy * (H + b * 0.5)} r={b * 0.32} fill="#f0d08c" stroke={L} strokeWidth={3} />)}
    </g>
  );
};

/** plaquinha de latão com o nome (centro na origem) */
export const Placa: React.FC<{ texto: string; w?: number }> = ({ texto, w = 210 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2} -30 L${w / 2} -30 L${w / 2} 30 L${-w / 2} 30 Z`} fill="#d9b25c" stroke={L} strokeWidth={5} />
    <path d={`M${-w / 2 + 8} -22 L${w / 2 - 8} -22`} stroke="#f3dc9a" strokeWidth={4} opacity={0.9} />
    {[-1, 1].map((l) => <circle key={l} cx={l * (w / 2 - 14)} cy={0} r={5} fill="#a9822f" stroke={L} strokeWidth={2} />)}
    <text x={0} y={15} fontFamily={FONTE.titulo} fontSize={44} fill={L} textAnchor="middle" letterSpacing={3}>{texto}</text>
  </g>
);

/** luminária de galeria (braço de latão + cúpula) com o cone de luz pra baixo; origem = presa na parede, em cima do quadro */
export const Lampada: React.FC<{ k?: number; id: string; alto?: number }> = ({ k = 1, id, alto = 360 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#fff3c4" stopOpacity={0.75} /><stop offset={1} stopColor="#fff3c4" stopOpacity={0} /></linearGradient>
    </defs>
    <path d={`M-50 40 L50 40 L${200} ${alto} L${-200} ${alto} Z`} fill={`url(#${id}l)`} opacity={0.55 * k} style={{ mixBlendMode: "screen" }} />
    <path d="M0 -6 L0 14 M-40 14 L40 14" stroke={L} strokeWidth={4} />
    <path d="M-12 -10 L12 -10 L12 4 L-12 4 Z" fill="#b48a3c" stroke={L} strokeWidth={3.5} />
    <path d="M-60 14 C-58 8 58 8 60 14 L52 40 L-52 40 Z" fill="#c99a45" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-44 40 C-24 48 24 48 44 40" fill="#fff6d0" stroke={L} strokeWidth={3} />
  </g>
);

/** galo de perfil (olhando pra esquerda), pés na origem. canta 0..1: estica o pescoço e abre o bico */
export const Galo: React.FC<{ a?: number; canta?: number }> = ({ a = 0, canta = 0 }) => {
  const c = c01(canta);
  const ang = -18 * c + Math.sin(a * 2.2) * 2 * (1 - c);
  const ab = 14 * c;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={4} cy={2} rx={60} ry={8} fill={L} opacity={0.14} />
      {/* pernas */}
      <path d="M-6 -52 L-12 -6 M16 -52 L20 -6" stroke={L} strokeWidth={10} />
      <path d="M-6 -52 L-12 -6 M16 -52 L20 -6" stroke="#e5a33c" strokeWidth={5} />
      <path d="M-30 -2 L-12 -6 L-4 0 M2 -2 L20 -6 L32 0" stroke={L} strokeWidth={4} fill="none" />
      {/* rabo */}
      <path d="M44 -110 C80 -170 128 -170 136 -128 C120 -146 96 -140 84 -112 C110 -128 134 -112 128 -84 C112 -104 88 -98 76 -84 Z" fill="#3e6a57" stroke={L} strokeWidth={4.5} />
      <path d="M50 -98 C88 -150 118 -128 112 -100 C100 -114 82 -108 70 -90 Z" fill="#b4452f" stroke={L} strokeWidth={4} />
      {/* corpo */}
      <path d="M-46 -112 C-60 -80 -40 -46 6 -44 C52 -44 78 -70 70 -104 C64 -128 34 -132 6 -122 C-14 -116 -30 -122 -46 -112 Z" fill="#f7efe0" stroke={L} strokeWidth={4.5} />
      <path d="M-6 -100 C14 -110 44 -106 52 -86 C40 -74 14 -70 -4 -80 Z" fill="#e8c27a" stroke={L} strokeWidth={3.5} />
      <path d="M2 -88 q14 -4 26 2 M6 -80 q12 -3 22 2" stroke={L} strokeWidth={2.4} fill="none" opacity={0.5} />
      {/* pescoço + cabeça (giram pra cima ao cantar) */}
      <g transform={`rotate(${ang.toFixed(1)} -30 -112)`}>
        <path d="M-50 -110 C-58 -140 -56 -166 -40 -180 C-24 -192 -8 -178 -10 -158 C-12 -140 -16 -124 -18 -112 Z" fill="#d8823e" stroke={L} strokeWidth={4.5} />
        <circle cx={-36} cy={-176} r={21} fill="#f7efe0" stroke={L} strokeWidth={4.5} />
        {/* crista */}
        <path d="M-56 -190 C-58 -206 -46 -210 -42 -198 C-40 -214 -26 -216 -26 -200 C-20 -212 -8 -206 -14 -190 C-26 -186 -44 -186 -56 -190 Z" fill="#c83a2c" stroke={L} strokeWidth={4} />
        {/* bico */}
        <path d={`M-54 -180 L-74 ${-176 - ab * 0.4} L-54 -172 Z`} fill="#f0b43c" stroke={L} strokeWidth={3.5} />
        <path d={`M-54 -170 L-70 ${-166 + ab} L-52 -164 Z`} fill="#e09a2c" stroke={L} strokeWidth={3.5} />
        {/* barbela */}
        <path d="M-52 -164 C-58 -150 -48 -142 -42 -152 C-40 -158 -44 -164 -48 -166 Z" fill="#c83a2c" stroke={L} strokeWidth={3.5} />
        <circle cx={-38} cy={-180} r={4.6} fill={L} />
        <circle cx={-39.5} cy={-181.5} r={1.5} fill="#fff" />
      </g>
    </g>
  );
};

/** rolo de cartas com lacre vermelho (as cartas de prisão), centro na origem, ≈ 110×60 */
export const CartaPrisao: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} strokeLinejoin="round">
    <path d="M-50 -24 L50 -30 L52 24 L-48 30 Z" fill="#f4e6c2" stroke={L} strokeWidth={4.5} />
    <path d="M-56 -26 C-66 -16 -66 22 -54 32 C-44 30 -42 -22 -56 -26 Z M50 -32 C62 -24 62 18 54 26 C42 24 40 -28 50 -32 Z" fill="#e2cd9c" stroke={L} strokeWidth={4} />
    <path d="M-30 -8 L30 -12 M-30 4 L22 1" stroke={L} strokeWidth={3} opacity={0.4} />
    <circle cx={8} cy={16} r={13} fill={COR.verm} stroke={L} strokeWidth={3.5} />
    <circle cx={8} cy={16} r={6} fill={COR.verm2} />
  </g>
);

/** brilho redondo (gradiente) — luz, fogo */
export const Halo19: React.FC<{ id: string; x: number; y: number; rx: number; ry?: number; cor: string; op?: number; screen?: boolean }> = ({ id, x, y, rx, ry, cor, op = 1, screen = true }) => (
  <g style={screen ? { mixBlendMode: "screen" } : undefined}>
    <defs><radialGradient id={id}><stop offset={0} stopColor={cor} stopOpacity={1} /><stop offset={0.5} stopColor={cor} stopOpacity={0.42} /><stop offset={1} stopColor={cor} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={`url(#${id})`} opacity={op} />
  </g>
);

/** ir() com easing de saída (atalho) */
export const sai = (a: number, t0: number, t1: number, v0: number, v1: number) => ir(a, t0, t1, v0, v1, Easing.out(Easing.cubic));
