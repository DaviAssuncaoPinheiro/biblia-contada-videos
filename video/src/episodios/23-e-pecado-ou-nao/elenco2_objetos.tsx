// Ep. 23 — PARTE 2: objetos desenhados (Estilo Mascote v2: traço #3b2416, cor chapada, filtro t2 no grupo).
// Caneca de cerveja, balão de palavrão, martelo, dedo enfaixado, casco inchado, boca com zíper, copo gigante com bracinhos, garrafa, estrelinhas.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { mola } from "../04-como-vai-ser-o-ceu/kit";

const L = M.linha;
type Pt = [number, number];
export const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
export const c01 = (x: number) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------------ caneca de cerveja (sem marca)
/** origem = centro da base. `espuma` 0..1 (altura da espuma), `derrama` 0..1 (espuma escorrendo) */
export const Caneca: React.FC<{ a: number; x: number; y: number; s?: number; espuma?: number; derrama?: number; rot?: number }> = ({ a, x, y, s = 1, espuma = 1, derrama = 0, rot = 0 }) => {
  const bol = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const p = (a * 0.65 + i * 0.147) % 1;
    return { x: -30 + i * 10 + Math.sin(a * 5 + i * 2) * 3, y: -10 - p * 84, r: 3.6 * (1 - p * 0.45), o: Math.sin(p * Math.PI) };
  });
  const es = [-38, -14, 12, 36].map((cx, i) => ({ cx, cy: -112 - 8 * espuma + Math.sin(a * 3 + i * 1.6) * 3, r: (20 + (i % 2) * 6) * (0.6 + 0.4 * espuma) }));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter="url(#t2)">
      <path d="M46 -92 C92 -92 92 -26 46 -26" fill="none" stroke={L} strokeWidth={17} strokeLinecap="round" />
      <path d="M46 -92 C92 -92 92 -26 46 -26" fill="none" stroke="#e8f0f2" strokeWidth={8} strokeLinecap="round" />
      <path d="M-50 0 L-54 -114 L54 -114 L50 0 Z" fill="#f0b73a" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M-50 0 L-54 -114 L-38 -114 L-34 0 Z" fill="#d99a22" opacity={0.55} />
      <path d="M-40 -96 L-42 -24" stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      <path d="M-52 -12 L52 -12" stroke={L} strokeWidth={3} opacity={0.5} />
      {bol.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="#fff3c4" stroke={L} strokeWidth={1.6} opacity={b.o} />)}
      {es.map((e, i) => <circle key={i} cx={e.cx} cy={e.cy} r={e.r} fill="#fffaf0" stroke={L} strokeWidth={3.6} />)}
      {derrama > 0 && (
        <g fill="#fffaf0" stroke={L} strokeWidth={3.4} strokeLinejoin="round">
          <path d={`M-58 -112 q-10 ${20 + 50 * derrama} 4 ${40 * derrama + 14} q14 -${10 * derrama} 12 -${34 * derrama + 10} Z`} />
          <path d={`M48 -112 q10 ${16 + 40 * derrama} -2 ${30 * derrama + 12} q-12 -${8 * derrama} -10 -${26 * derrama + 8} Z`} />
        </g>
      )}
    </g>
  );
};

// ------------------------------------------------------------------ balão de palavrão (só símbolos)
/** origem = centro; rabinho aponta para baixo-esquerda (`esp` espelha). `k` 0..1 = quanto do texto já saiu */
export const BalaoXingo: React.FC<{ a: number; x: number; y: number; s?: number; esp?: boolean; rot?: number; txt?: string; k?: number; tremer?: number }> = ({
  a, x, y, s = 1, esp, rot = -4, txt = "#@!%", k = 1, tremer = 0,
}) => {
  const n = Math.round(txt.length * c01(k));
  const jx = tremer * Math.sin(a * 70), jy = tremer * Math.cos(a * 55);
  return (
    <g transform={`translate(${x + jx} ${y + jy}) rotate(${rot}) scale(${esp ? -s : s} ${s})`} filter="url(#t2)">
      <path d="M-110 -62 Q-120 -78 -90 -80 L96 -84 Q126 -82 122 -52 L126 34 Q122 62 92 60 L-8 62 L-50 104 L-44 64 L-92 66 Q-124 64 -122 34 Z" fill={COR.papelClaro} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <g transform={esp ? "scale(-1 1)" : undefined}>
        <text x={4} y={26} fontFamily={FONTE.titulo} fontSize={92} fill={COR.tinta} textAnchor="middle" letterSpacing={6}>{txt.slice(0, n)}</text>
      </g>
      {/* raiozinhos de bravura */}
      {[[-130, -78, -34], [136, -70, 30], [140, 40, 74]].map(([px, py, ang], i) => (
        <path key={i} d={`M${px} ${py} l${Math.cos((ang * Math.PI) / 180) * 26} ${Math.sin((ang * Math.PI) / 180) * 26}`} stroke={L} strokeWidth={5} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(a * 12 + i)} />
      ))}
    </g>
  );
};

// ------------------------------------------------------------------ martelo
/** origem = a mão (cabo na vertical, cabeça no alto). Gire com rot. */
export const Martelo: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} filter="url(#t2)">
    <path d="M-9 20 L-9 -150 L9 -150 L9 20 Z" fill="#a86b3c" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
    <path d="M-4 10 L-4 -140" stroke="#c9915a" strokeWidth={3} strokeLinecap="round" />
    <path d="M-50 -150 L50 -150 L56 -202 L-44 -202 Z" fill="#8f9aa3" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
    <path d="M-44 -202 L56 -202 L52 -188 L-40 -188 Z" fill="#b9c3ca" opacity={0.8} />
    <path d="M-50 -150 L-82 -170 L-76 -186 L-44 -190 Z" fill="#8f9aa3" stroke={L} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// ------------------------------------------------------------------ dedo enfaixado (em pé na mesa)
/** origem = base do dedo (no tampo). `treme` 0..1 */
export const DedoEnfaixado: React.FC<{ a: number; x: number; y: number; s?: number; treme?: number }> = ({ a, x, y, s = 1, treme = 0.4 }) => (
  <g transform={`translate(${x + treme * 3 * Math.sin(a * 40)} ${y}) rotate(${treme * 3 * Math.sin(a * 33)}) scale(${s})`} filter="url(#t2)">
    <path d="M-34 0 L-34 -120 Q-34 -168 0 -168 Q34 -168 34 -120 L34 0 Z" fill="#f2a58d" stroke={L} strokeWidth={4.6} strokeLinejoin="round" />
    <path d="M-34 -60 L34 -74 L34 -40 L-34 -28 Z" fill="#fffaf0" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M-20 -50 l8 8 M2 -56 l8 8 M16 -62 l8 8" stroke={L} strokeWidth={2.4} />
    <path d="M-17 -146 Q0 -158 17 -146" fill="none" stroke="#fffaf0" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    <path d="M-34 -120 q-6 -10 0 -20 M34 -120 q6 -10 0 -20" stroke="#b4452f" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/** estrelinhas orbitando a cabeça */
export const Estrelinhas: React.FC<{ a: number; x: number; y: number; rx?: number; ry?: number; n?: number; r?: number; vel?: number }> = ({ a, x, y, rx = 80, ry = 22, n = 4, r = 15, vel = 3.4 }) => (
  <g filter="url(#t2)">
    {Array.from({ length: n }, (_, i) => {
      const ang = a * vel + (i / n) * Math.PI * 2;
      const px = x + Math.cos(ang) * rx, py = y + Math.sin(ang) * ry, back = Math.sin(ang) < 0;
      const R = r * (back ? 0.75 : 1);
      const d = Array.from({ length: 10 }, (_, j) => { const aa = (j / 10) * Math.PI * 2 - Math.PI / 2, rr = j % 2 ? R * 0.45 : R; return `${j ? "L" : "M"}${(px + Math.cos(aa) * rr).toFixed(1)} ${(py + Math.sin(aa) * rr).toFixed(1)}`; }).join(" ") + "Z";
      return <path key={i} d={d} fill="#f4c542" stroke={L} strokeWidth={3} strokeLinejoin="round" />;
    })}
  </g>
);

// ------------------------------------------------------------------ casco inchado (close-up da martelada)
/** origem = centro do casco (a pata de lã desce do alto). `inch` 0..1 (inchaço/vermelho), `dor` 0..1 (tremedeira) */
export const CascoInchado: React.FC<{ a: number; x: number; y: number; s?: number; inch: number; dor?: number }> = ({ a, x, y, s = 1, inch, dor = 0 }) => {
  const j = dor * 5;
  const lat = inch > 0.05 ? 1 + 0.07 * Math.sin(a * 11) * inch : 1; // latejando
  const R = (1 + 0.42 * inch) * lat;
  return (
    <g transform={`translate(${x + j * Math.sin(a * 80)} ${y + j * 0.6 * Math.cos(a * 63)}) rotate(${dor * 4 * Math.sin(a * 45)}) scale(${s})`} filter="url(#t2)">
      {/* pata de lã: fileira de tufos descendo até o casco */}
      <g fill={L} stroke={L} strokeWidth={10}>{[-400, -340, -280, -220, -160].map((cy, i) => <circle key={i} cx={Math.sin(i * 1.7) * 6} cy={cy} r={62 - i * 1.5} />)}</g>
      <g fill={M.la}>{[-400, -340, -280, -220, -160].map((cy, i) => <circle key={i} cx={Math.sin(i * 1.7) * 6} cy={cy} r={62 - i * 1.5} />)}</g>
      <path d="M-30 -330 q12 -10 26 0 M10 -250 q12 -10 26 0 M-34 -190 q12 -10 26 0" fill="none" stroke={L} strokeWidth={3} opacity={0.5} strokeLinecap="round" />
      {/* casco */}
      <g transform={`translate(0 ${-100 + 20 * inch}) scale(${R})`}>
        <path d="M-72 -20 C-80 -80 -40 -100 0 -100 C40 -100 80 -80 72 -20 C70 40 40 70 0 70 C-40 70 -70 40 -72 -20 Z" fill={M.casco} stroke={L} strokeWidth={5.4} strokeLinejoin="round" />
        <path d="M0 -100 L0 30" stroke={L} strokeWidth={4} opacity={0.6} />
        <path d="M-72 -20 C-80 -80 -40 -100 0 -100 C40 -100 80 -80 72 -20 C70 40 40 70 0 70 C-40 70 -70 40 -72 -20 Z" fill="#e0402f" opacity={c01(inch * 1.2) * 0.5} />
        <path d="M-44 -70 q22 -20 46 -10" stroke="#fff3c4" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75 * inch} />
        {/* prego torto afundado */}
        {inch > 0.1 && <path d="M30 -40 l26 -26 M44 -72 l20 14" stroke="#8f9aa3" strokeWidth={8} strokeLinecap="round" />}
      </g>
    </g>
  );
};

/** caixote de madeira com uma tábua em cima (origem = centro da base; topo em y = −120·s) */
export const Caixote: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#t2)">
    <path d="M-110 0 L-110 -110 L110 -110 L110 0 Z" fill="#c08350" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-110 -74 L110 -74 M-110 -36 L110 -36" stroke={L} strokeWidth={3.4} opacity={0.6} />
    <path d="M-110 0 L110 -110 M-110 -110 L110 0" stroke={L} strokeWidth={3} opacity={0.25} />
    <path d="M-124 -110 L124 -110 L124 -128 L-124 -128 Z" fill="#a86b3c" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
    <path d="M-90 -122 q20 -4 46 0 M20 -118 q30 -4 60 0" stroke="#c9915a" strokeWidth={3} fill="none" />
  </g>
);

// ------------------------------------------------------------------ boca grande com zíper (palavrão guardado)
/** origem = centro da boca (largura ≈ 360). `zip` 0..1 fecha o zíper da esquerda pra direita; `aberta` 0..1 abertura da boca */
export const BocaZip: React.FC<{ a: number; x: number; y: number; s?: number; zip: number; aberta?: number; rot?: number }> = ({ a, x, y, s = 1, zip, aberta = 1, rot = 0 }) => {
  const h = 20 + 100 * aberta * (1 - zip * 0.9);
  const wZ = 360 * zip;
  const x0 = -180;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter="url(#t2)">
      {/* lábios */}
      <path d={`M-180 0 C-120 ${-60 - h * 0.2} -40 ${-70 - h * 0.15} 0 ${-52 - h * 0.12} C40 ${-70 - h * 0.15} 120 ${-60 - h * 0.2} 180 0 C120 ${50 + h} 40 ${60 + h} 0 ${60 + h} C-40 ${60 + h} -120 ${50 + h} -180 0 Z`} fill="#c4574a" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      {/* interior */}
      <path d={`M-160 0 C-110 ${-14} -40 ${-24} 0 ${-18} C40 ${-24} 110 ${-14} 160 0 C110 ${h * 0.9 + 24} 40 ${h + 30} 0 ${h + 30} C-40 ${h + 30} -110 ${h * 0.9 + 24} -160 0 Z`} fill="#5a1f23" stroke={L} strokeWidth={4} opacity={Math.max(0, 1 - zip * 1.4)} />
      {/* fecho */}
      {zip > 0.02 && (
        <g>
          <path d={`M${x0} 0 L${x0 + wZ} 0`} stroke={L} strokeWidth={14} strokeLinecap="round" />
          <path d={`M${x0} 0 L${x0 + wZ} 0`} stroke="#b9c3ca" strokeWidth={8} strokeLinecap="round" strokeDasharray="7 7" />
          {/* cursor do zíper */}
          <g transform={`translate(${x0 + wZ} 0)`}>
            <path d="M-8 -16 L22 -10 L22 10 L-8 16 Z" fill="#dcaa48" stroke={L} strokeWidth={4} strokeLinejoin="round" />
            <path d="M14 8 L26 40 L12 44 L6 12 Z" fill="#dcaa48" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          </g>
        </g>
      )}
      {/* dentinhos só aberta */}
      {zip < 0.4 && <path d={`M-90 ${-8} L90 ${-8}`} stroke="#fffaf0" strokeWidth={14} strokeLinecap="round" opacity={0.9 * (1 - zip * 2.5) * aberta} />}
    </g>
  );
};

// ------------------------------------------------------------------ garrafa (sem rótulo de marca)
export const Garrafa: React.FC<{ s?: number; rot?: number; nivel?: number }> = ({ s = 1, rot = 0, nivel = 0.5 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} filter="url(#t2)">
    <path d="M-16 18 L-16 -70 Q-16 -92 -9 -108 L-9 -150 L9 -150 L9 -108 Q16 -92 16 -70 L16 18 Q16 26 8 26 L-8 26 Q-16 26 -16 18 Z" fill="#6f9a5a" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
    <path d={`M-12 ${24} L-12 ${24 - 94 * nivel} L12 ${24 - 94 * nivel} L12 24 Z`} fill="#c58a1c" opacity={0.7} />
    <rect x={-9} y={-156} width={18} height={10} rx={3} fill="#dcaa48" stroke={L} strokeWidth={3.4} />
    <path d="M-9 -60 L9 -60 L9 -20 L-9 -20 Z" fill="#fffaf0" stroke={L} strokeWidth={2.6} opacity={0.9} />
    <path d="M-10 -100 L-10 -70" stroke="#fffaf0" strokeWidth={3.4} strokeLinecap="round" opacity={0.7} />
  </g>
);

// ------------------------------------------------------------------ copo gigante com bracinhos (a piada do "você, ou o copo")
/** origem = base do copo. Rosto sapeca; bracinhos; pernas quicando. `pontoMao` devolve onde a mão esquerda do copo fica (pra coleira) */
export const CopoGigante: React.FC<{ a: number; x: number; y: number; s?: number; passo?: number; bracoE?: Pt; bracoD?: Pt; expr?: "sapeca" | "feliz"; rot?: number }> = ({
  a, x, y, s = 1, passo = 0, bracoE = [-70, -120], bracoD = [70, -110], expr = "sapeca", rot = 0,
}) => {
  const bob = Math.abs(Math.sin(a * 7)) * 8 * passo;
  const perna = (l: number): Pt => [l * 30, Math.sin(a * 7 + (l > 0 ? 0 : Math.PI)) * 12 * passo];
  return (
    <g transform={`translate(${x} ${y - bob}) rotate(${rot}) scale(${s})`}>
      <g filter="url(#t2)">
        {[-1, 1].map((l) => { const p = perna(l); return <g key={l}><path d={`M${l * 30} -4 L${l * 30 + p[0] * 0.2} ${14 + p[1]}`} stroke={L} strokeWidth={10} strokeLinecap="round" /><ellipse cx={l * 30 + p[0] * 0.2 + l * 6} cy={18 + p[1]} rx={18} ry={9} fill={M.casco} stroke={L} strokeWidth={4} /></g>; })}
        {/* bracinhos */}
        {[[-1, bracoE], [1, bracoD]].map(([l, m], i) => {
          const mm = m as Pt, ll = l as number;
          return <g key={i}><path d={`M${ll * 52} -80 Q${(ll * 52 + mm[0]) / 2} ${(-80 + mm[1]) / 2 - 20} ${mm[0]} ${mm[1]}`} stroke={L} strokeWidth={11} fill="none" strokeLinecap="round" /><circle cx={mm[0]} cy={mm[1]} r={14} fill="#fffaf0" stroke={L} strokeWidth={4} /></g>;
        })}
        <path d="M46 -92 C92 -92 92 -26 46 -26" fill="none" stroke={L} strokeWidth={17} strokeLinecap="round" opacity={0} />
        <path d="M-50 0 L-54 -114 L54 -114 L50 0 Z" fill="#f0b73a" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M-50 0 L-54 -114 L-38 -114 L-34 0 Z" fill="#d99a22" opacity={0.55} />
        {[-38, -14, 12, 36].map((cx, i) => <circle key={i} cx={cx} cy={-116 + Math.sin(a * 3 + i * 1.6) * 3} r={20 + (i % 2) * 5} fill="#fffaf0" stroke={L} strokeWidth={3.6} />)}
        {/* rosto */}
        {expr === "sapeca" ? (
          <g>
            <ellipse cx={-17} cy={-70} rx={6} ry={9} fill={L} /><ellipse cx={17} cy={-70} rx={6} ry={9} fill={L} />
            <path d="M-26 -86 L-8 -80 M26 -86 L8 -80" stroke={L} strokeWidth={4} strokeLinecap="round" />
            <path d="M-16 -42 Q0 -26 18 -48" stroke={L} strokeWidth={4.4} fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path d="M-26 -70 q9 -12 18 0 M8 -70 q9 -12 18 0" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d="M-18 -46 Q0 -26 18 -46" stroke={L} strokeWidth={4.4} fill="none" strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );
};

/** coleira simples no pescoço (desenhada na origem do pescoço da Pessoa2: y ≈ -246) */
export const Coleira: React.FC = () => (
  <g>
    <path d="M-20 -250 Q0 -236 20 -250 L20 -240 Q0 -226 -20 -240 Z" fill="#b4452f" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <circle cx={0} cy={-232} r={6} fill="#dcaa48" stroke={L} strokeWidth={3} />
  </g>
);

/** cartaz-selo redondo (verde "OK", etc.) */
export const Selo: React.FC<{ a: number; de: number; x: number; y: number; txt: string; cor?: string; s?: number; rot?: number }> = ({ a, de, x, y, txt, cor = "#3f7d4c", s = 1, rot = -8 }) => {
  if (a < de) return null;
  const k = mola(a, de, { damping: 10, stiffness: 240 });
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (2 - k)})`} opacity={Math.min(1, k * 3)} filter="url(#t2)">
      <circle r={62} fill={COR.papelClaro} stroke={cor} strokeWidth={9} />
      <circle r={50} fill="none" stroke={cor} strokeWidth={3} />
      <text y={16} fontFamily={FONTE.titulo} fontSize={txt.length > 3 ? 40 : 52} fill={cor} textAnchor="middle" letterSpacing={2}>{txt}</text>
    </g>
  );
};
