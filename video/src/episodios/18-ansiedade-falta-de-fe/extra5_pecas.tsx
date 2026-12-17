// Ep. 18 — peças só da PARTE 5 (objeção do espinho + fecho): luz/tingimento dos personagens ao vivo, balão de pensamento,
// contador de pedidos, palavras douradas ("A MINHA GRAÇA TE BASTA"), braços da ovelha deitada (lança a bola), coração com
// bpm que muda sem pular, brilho na janela e o letreiro final (CTA).
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { mola } from "../04-como-vai-ser-o-ceu/kit";
import { cl, f1, L, lerp, mixCor, OURO, OURO_C, OURO_E } from "./elenco_util";
import { M } from "../../estilo/v2/ovelha2";

type Pt = [number, number];
export type Mat = [number, number, number];
/** luz sobre os personagens ao vivo (mais clara que a do cenário, pra eles saltarem do fundo) */
export const LUZ5 = { noite: [0.8, 0.82, 0.97] as Mat, paz: [1.0, 0.95, 0.86] as Mat, cela: [0.97, 0.92, 0.88] as Mat, ouro: [1.0, 0.96, 0.84] as Mat, tarde: [1.0, 0.94, 0.88] as Mat };
export const mixMat = (x: Mat, y: Mat, k: number): Mat => [0, 1, 2].map((i) => lerp(x[i], y[i], cl(k))) as Mat;

/** grupo com tremor de tinta (t2) e tingimento de luz (feColorMatrix); `id` único por plano */
export const Luz: React.FC<{ id: string; m?: Mat; children: React.ReactNode }> = ({ id, m, children }) => {
  const g = <g filter="url(#t2)">{children}</g>;
  if (!m || m.every((v) => Math.abs(v - 1) < 0.004)) return g;
  return (
    <g>
      <defs>
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={`${m[0]} 0 0 0 0  0 ${m[1]} 0 0 0  0 0 ${m[2]} 0 0  0 0 0 1 0`} />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{g}</g>
    </g>
  );
};

/** fase integrada de um coração cujo bpm vai de b0 a b1 entre t0 e t1 → devolve [a efetivo, bpm atual] para PulsoCoracao/Coracao */
export const pulsoVariavel = (a: number, b0: number, b1: number, t0: number, t1: number): [number, number] => {
  const bpm = a <= t0 ? b0 : a >= t1 ? b1 : lerp(b0, b1, (a - t0) / (t1 - t0));
  let fase: number;
  if (a <= t0) fase = (b0 * a) / 60;
  else if (a <= t1) { const d = a - t0; fase = (b0 * t0 + b0 * d + ((b1 - b0) * d * d) / (2 * (t1 - t0))) / 60; }
  else fase = (b0 * t0 + ((b0 + b1) / 2) * (t1 - t0) + b1 * (a - t1)) / 60;
  return [(fase * 60) / bpm, bpm];
};

/** contorno de nuvem (lóbulos) em volta da origem */
const nuvemPath = (rx: number, ry: number, n: number, seed = 1) => {
  let d = "";
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    const x = Math.cos(t) * rx, y = Math.sin(t) * ry;
    if (i === 0) { d += `M${f1(x)} ${f1(y)}`; continue; }
    const tm = ((i - 0.5) / n) * Math.PI * 2, bulge = 1.32 + 0.08 * Math.sin(i * 7.1 + seed);
    d += ` Q${f1(Math.cos(tm) * rx * bulge)} ${f1(Math.sin(tm) * ry * bulge)} ${f1(x)} ${f1(y)}`;
  }
  return d + " Z";
};
/** Balão de PENSAMENTO (nuvem + bolinhas até `cauda`, em coordenadas locais). Centro na origem. k 0..1 = surge. */
export const BalaoPensa: React.FC<{ rx?: number; ry?: number; k?: number; cauda?: Pt; children?: React.ReactNode; fundo?: string }> = ({ rx = 150, ry = 118, k = 1, cauda = [-200, 200], children, fundo = "#fffaf0" }) => {
  const kk = cl(k);
  if (kk <= 0) return null;
  const bol = [0.52, 0.72, 0.9].map((u, i) => {
    const r = [24, 16, 10][i];
    return { x: cauda[0] * u, y: cauda[1] * u, r: r * cl(kk * 3 - i * 0.4) };
  });
  const s = 0.4 + 0.6 * kk;
  return (
    <g>
      {bol.map((b, i) => b.r > 0.5 && <circle key={i} cx={f1(b.x)} cy={f1(b.y)} r={f1(b.r)} fill={fundo} stroke={L} strokeWidth={4} />)}
      <g transform={`scale(${f1(s)})`} opacity={cl(kk * 2)}>
        <path d={nuvemPath(rx, ry, 9)} fill={fundo} stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
        <path d={nuvemPath(rx * 0.86, ry * 0.8, 9, 3)} fill="none" stroke="#e8dcc6" strokeWidth={6} opacity={0.6} />
        {children}
      </g>
    </g>
  );
};

/** Contador de pedidos (disco de papel com número vermelho). Centro na origem; ≈ 2r. `k` = pop. */
export const Contador: React.FC<{ n: number | string; r?: number; k?: number; aceso?: boolean }> = ({ n, r = 70, k = 1, aceso = true }) => (
  <g transform={`scale(${f1(k)})`} opacity={cl(k * 2)}>
    <circle r={r + 6} fill={L} opacity={0.18} transform="translate(5 7)" />
    <circle r={r} fill={aceso ? "#fffaf0" : "#efe4cc"} stroke={L} strokeWidth={5} />
    <circle r={r - 11} fill="none" stroke="#c8372d" strokeWidth={4} strokeDasharray="10 7" opacity={aceso ? 0.8 : 0.3} />
    <text x={0} y={r * 0.42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 1.25} fill={aceso ? "#c8372d" : "#b9ab90"}>{n}</text>
  </g>
);

/** palavras douradas que entram uma por vez no tempo da fala. linhas: [palavra, t][] por linha. */
export const PalavrasOuro: React.FC<{ a: number; linhas: [string, number][][]; x: number; y: number; fs: number[]; dy: number; id: string }> = ({ a, linhas, x, y, fs, dy, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff6c8" /><stop offset="0.45" stopColor="#f7cf5c" /><stop offset="1" stopColor="#d99a2b" />
      </linearGradient>
    </defs>
    {linhas.map((l, i) => {
      const tam = fs[i] ?? fs[0];
      // largura estimada de cada palavra (Londrina ≈ 0,5 em por letra) para centralizar a linha
      const ws = l.map(([t]) => t.length * tam * 0.47);
      const esp = tam * 0.3, tot = ws.reduce((s, v) => s + v, 0) + esp * (l.length - 1);
      let cx = x - tot / 2;
      return (
        <g key={i}>
          {l.map(([t, de], j) => {
            const px = cx + ws[j] / 2; cx += ws[j] + esp;
            if (a < de - 0.08) return null;
            const k = mola(a, de - 0.08, { damping: 10, stiffness: 230 });
            const s = 1.4 - 0.4 * k, op = cl(k * 2.2);
            const py = y + i * dy;
            const brilho = Math.exp(-Math.max(0, a - de) * 3);
            return (
              <g key={j} transform={`translate(${f1(px)} ${f1(py)}) scale(${f1(s)}) rotate(${j % 2 ? 2 : -2})`} opacity={op}>
                <ellipse cx={0} cy={-tam * 0.32} rx={ws[j] * 0.7} ry={tam * 0.62} fill="#fff3c4" opacity={0.55 + 0.4 * brilho} filter="url(#bri2)" />
                <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={`url(#${id}g)`} stroke={L} strokeWidth={tam * 0.075} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>{t}</text>
                <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill="none" stroke="#fffbe6" strokeWidth={2} opacity={0.5} letterSpacing={2}>{t}</text>
              </g>
            );
          })}
        </g>
      );
    })}
  </g>
);

/**
 * Braços da ovelha DEITADA saindo de baixo do cobertor (coordenadas da OvelhaDeitada: origem = borda do cobertor).
 * `mE`/`mD` = onde ficam os cascos. Desenhar POR CIMA da CamaFrente.
 */
export const BracosDeitada: React.FC<{ mE: Pt; mD: Pt; k?: number }> = ({ mE, mD, k = 1 }) => (
  <g opacity={cl(k * 3)}>
    {([[-1, mE], [1, mD]] as [number, Pt][]).map(([l, m]) => {
      const o: Pt = [l * 70, 10];
      const c: Pt = [(o[0] + m[0]) / 2 + l * 34, (o[1] + m[1]) / 2 + 10];
      const d = `M${f1(o[0])} ${f1(o[1])} Q${f1(c[0])} ${f1(c[1])} ${f1(m[0])} ${f1(m[1])}`;
      return (
        <g key={l} fill="none" strokeLinecap="round">
          <path d={d} stroke={L} strokeWidth={34} />
          <path d={d} stroke={M.la} strokeWidth={25} />
          <path d={`M${f1(o[0] - 22)} ${f1(o[1] + 2)} q22 -8 44 0`} stroke="#f6f0e2" strokeWidth={10} />
          <ellipse cx={f1(m[0])} cy={f1(m[1])} rx={15} ry={13} fill={M.casco} stroke={L} strokeWidth={4} />
          <path d={`M${f1(m[0] - 7)} ${f1(m[1] - 5)} q6 -5 13 -3`} stroke="#b98557" strokeWidth={2.4} />
        </g>
      );
    })}
  </g>
);

/** brilho dourado sobre a janela (o vidro acende) */
export const JanelaOuro: React.FC<{ k: number; a: number; x: number; y: number; w: number; h: number; flash?: number; id: string }> = ({ k, a, x, y, w, h, flash = 0, id }) => {
  if (k <= 0.001 && flash <= 0.001) return null;
  const pul = 0.9 + 0.1 * Math.sin(a * 2.2);
  return (
    <g>
      <defs>
        <radialGradient id={`${id}r`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffeeb0" stopOpacity={0.95} /><stop offset="0.5" stopColor="#f6c860" stopOpacity={0.55} /><stop offset="1" stopColor="#f6c860" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill="#f4b83e" opacity={0.38 * k * pul} />
      <ellipse cx={x + w / 2} cy={y + h * 0.45} rx={w * 0.75} ry={h * 0.62} fill={`url(#${id}r)`} opacity={0.6 * k * pul + 0.5 * flash} />
      {flash > 0 && <circle cx={x + w / 2} cy={y + h / 2} r={240 * (1.3 - 0.3 * flash)} fill="#ffe9a0" opacity={0.75 * flash} filter="url(#nev2)" />}
    </g>
  );
};

/** halo dourado genérico (gradiente radial) */
export const Halo: React.FC<{ x: number; y: number; rx: number; ry?: number; op?: number; id: string; cor?: string }> = ({ x, y, rx, ry, op = 1, id, cor = OURO_C }) => (
  <g>
    <defs>
      <radialGradient id={`${id}h`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fffbe8" stopOpacity={0.95} /><stop offset="0.45" stopColor={cor} stopOpacity={0.5} /><stop offset="1" stopColor={cor} stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={`url(#${id}h)`} opacity={op} />
  </g>
);

/** Letreiro final (CTA): cartão de papel com duas linhas; a 2ª em vermelho. Centro na origem. */
export const CartazCTA: React.FC<{ a: number; l1: string; l2: string; t1: number; t2: number; w?: number }> = ({ a, l1, l2, t1, t2, w = 1060 }) => {
  if (a < t1 - 0.1) return null;
  const k1 = mola(a, t1 - 0.1, { damping: 11, stiffness: 210 });
  const k2 = a < t2 - 0.08 ? 0 : mola(a, t2 - 0.08, { damping: 9, stiffness: 260 });
  const h = 250;
  return (
    <g transform={`rotate(-1.5) scale(${f1(0.6 + 0.4 * k1)})`} opacity={cl(k1 * 2.5)}>
      <path d={`M${-w / 2 + 8} ${-h / 2 + 14} L${w / 2} ${-h / 2} L${w / 2 + 6} ${h / 2 + 4} L${-w / 2 + 2} ${h / 2 + 10} Z`} fill={L} opacity={0.2} transform="translate(8 10)" />
      <path d={`M${-w / 2 + 8} ${-h / 2 + 14} L${w / 2} ${-h / 2} L${w / 2 + 6} ${h / 2 + 4} L${-w / 2 + 2} ${h / 2 + 10} Z`} fill="#f8efdb" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {[[-1, -1], [1, -1]].map(([sx, sy], i) => <rect key={i} x={sx * (w / 2 - 10) - 34} y={sy * (h / 2) - 14} width={68} height={28} fill="#efe3b8" opacity={0.9} stroke={L} strokeWidth={2.4} transform={`rotate(${sx * 24} ${sx * (w / 2 - 10)} ${sy * (h / 2)})`} />)}
      <text x={0} y={-22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={88} fill={L} letterSpacing={2}>{l1}</text>
      <g transform={`translate(0 82) scale(${f1(0.5 + 0.5 * k2)})`} opacity={cl(k2 * 2.5)}>
        <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={112} fill="#c8372d" stroke="#f8efdb" strokeWidth={8} paintOrder="stroke" letterSpacing={3}>{l2}</text>
        <path d={`M${-l2.length * 30} 18 Q0 ${30 + 4 * Math.sin(a * 3)} ${l2.length * 30} 14`} stroke="#c8372d" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} strokeDasharray={`${f1(l2.length * 64 * cl((a - t2) / 0.4))} 2000`} />
      </g>
    </g>
  );
};

/** estrelinhas douradas de 4 pontas que sobem (faíscas) numa área */
export const Faisca5: React.FC<{ a: number; x: number; y: number; w: number; h: number; n?: number; op?: number; seed?: number }> = ({ a, x, y, w, h, n = 8, op = 1, seed = 1 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const ph = (a * 0.4 + i / n + seed * 0.17) % 1;
      const px = x + (Math.sin(i * 12.9898 + seed) * 0.5) * w + Math.sin(a * 2 + i) * 8, py = y - ph * h;
      const r = 7 + (i % 3) * 4;
      return <path key={i} transform={`translate(${f1(px)} ${f1(py)}) scale(${f1(r / 12)})`} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill="#fffbe6" stroke={OURO_E} strokeWidth={1.4} opacity={op * Math.sin(ph * Math.PI)} />;
    })}
  </g>
);

void OURO; void mixCor;

/** Zzz legível (creme com contorno marrom) subindo da cabeça de quem dorme */
export const Zzz5: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => (
  <g fontFamily={FONTE.titulo} fill="#fff3d6" stroke="#6b4426" strokeWidth={5} strokeLinejoin="round" style={{ paintOrder: "stroke" }} transform={`scale(${s})`}>
    {[0, 1, 2].map((i) => {
      const ph = (a * 0.45 + i / 3) % 1;
      const x = ph * 120 + 10 * Math.sin(ph * 6.3), y = -ph * 190;
      return <text key={i} x={f1(x)} y={f1(y)} fontSize={f1(46 + ph * 58)} opacity={f1(Math.min(1, ph * 5) * Math.min(1, (1 - ph) * 2.2))} transform={`rotate(${f1(-12 + ph * 18)} ${f1(x)} ${f1(y)})`}>Z</text>;
    })}
  </g>
);
