// Ep. 20 — ITEM 1 ("o versículo que assusta"): peças próprias. Estilo Mascote v2 (linha #3b2416, cor chapada; quem chama põe url(#t2)).
//   Mesinha20i      mesinha de centro com estante de leitura (a Bíblia fica em pé em cima)
//   FumacaRoxa      fumaça roxa que sai da Bíblia e vira um fantasminha de olhos acesos (piada, não terror)
//   RetratoCasal    foto de casamento (noivo de camisa xadrez + noiva de véu) que RASGA ao meio (`rasga`) e os dois viram a cara (`briga`)
//   MesaJantar      mesa com toalha (parte "tampo" atrás de quem senta e "frente" = toalha caindo) + Xicara
//   Silhueta        qualquer coisa em silhueta chapada (filtro próprio por id), cor em 0..1 do escuro ao roxo
//   PaginaEx20      página de Êxodo 20 em close (versículos 5 e 6 só com as palavras-chave)
//   BracoTia        braço da tia (manga florida, lã, casco) que tampa metade do versículo
//   PilhaDourada    a "multidão de mil" ovelhinhas douradas empilhadas no prato da balança
//   Placar4x1000    "4 × 1000" com cada parte entrando na sua palavra
// Brilho (bri2) sempre FORA do url(#t2).
import React from "react";
import { Easing } from "remotion";
import { FONTE, COR } from "../../estilo/tintaPapel";
import { laPath } from "../../estilo/v2/base";
import { M as M2 } from "../../estilo/v2/ovelha2";
import { L, DOURADO, BRILHO_MALDICAO, ROXO_MALDICAO } from "./comum";
import { OvelhaFam } from "./elenco20";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));
type Pt = [number, number];
/** hash 0..1 determinístico */
const hs = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// ================================================================== MESINHA DE CENTRO + ESTANTE
/** mesinha de centro baixa: centro do tampo em (0,0), pernas até +h. A estante de leitura (se `estante`) fica no tampo, apoio em y −8. */
export const Mesinha20i: React.FC<{ w?: number; h?: number; estante?: boolean }> = ({ w = 320, h = 140, estante = true }) => (
  <g strokeLinejoin="round">
    <ellipse cx={0} cy={h + 4} rx={w * 0.55} ry={14} fill={L} opacity={0.16} />
    {[-1, 1].map((l) => <path key={l} d={`M${l * (w / 2 - 34) - 10} 18 L${l * (w / 2 - 30) - 8} ${h} L${l * (w / 2 - 30) + 10} ${h} L${l * (w / 2 - 34) + 12} 18 Z`} fill="#7a4a2c" stroke={L} strokeWidth={4} />)}
    <rect x={-w / 2 + 30} y={h * 0.62} width={w - 60} height={12} rx={5} fill="#7a4a2c" stroke={L} strokeWidth={3.4} />
    <path d={`M${-w / 2} -10 L${w / 2} -10 L${w / 2 + 8} 18 L${-w / 2 - 8} 18 Z`} fill="#9a6440" stroke={L} strokeWidth={4.4} />
    <path d={`M${-w / 2 + 16} -2 L${w / 2 - 40} -2`} stroke="#c58e5f" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    {estante && (
      <g>
        <path d="M-70 -10 L-40 -120 L40 -120 L70 -10 Z" fill="#8a5634" stroke={L} strokeWidth={4} />
        <path d="M-150 -60 L150 -60 L144 -40 L-144 -40 Z" fill="#7a4a2c" stroke={L} strokeWidth={4} />
      </g>
    )}
  </g>
);

// ================================================================== FUMAÇA ROXA
/**
 * Fumaça roxa que sobe de (0,0) até `alvo` (relativo). k 0..1 = quanto já saiu; rosto 0..1 = vira fantasminha (olhos acesos + boca "oh");
 * boo 0..1 = o fantasminha estufa (o susto). some 0..1 = dissipa.
 */
export const FumacaRoxa: React.FC<{ a: number; k: number; alvo?: Pt; rosto?: number; boo?: number; some?: number }> = ({ a, k, alvo = [160, -330], rosto = 0, boo = 0, some = 0 }) => {
  if (k <= 0.001 || some >= 0.999) return null;
  const N = 8;
  const op = (1 - some) * c01(k * 3);
  const cx = alvo[0] * eo(k), cy = alvo[1] * eo(k);
  const rr = (60 + 50 * eo(k)) * (1 + 0.25 * boo) * (1 + 0.3 * some);
  return (
    <g opacity={op}>
      <ellipse cx={cx} cy={cy} rx={rr * 2} ry={rr * 1.7} fill={BRILHO_MALDICAO} opacity={0.35} filter="url(#bri2)" />
      <g filter="url(#t2)">
        {/* rastro: bolinhas do livro até a nuvem */}
        {Array.from({ length: N }, (_, i) => {
          const t = (i + 1) / (N + 1);
          if (t > k + 0.05) return null;
          const x = cx * t + 22 * Math.sin(a * 3 + i * 1.7) * (1 - t);
          const y = cy * t;
          const r = 16 + 34 * t;
          return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill={i % 2 ? "#7c5aa8" : "#8d6bbb"} stroke={L} strokeWidth={3.4} />;
        })}
        {/* nuvem principal (lóbulos) */}
        <g transform={`translate(${f1(cx)} ${f1(cy + 6 * Math.sin(a * 2.2))})`}>
          <path d={laPath(0, 0, rr, rr * 0.82, 11, 5, 0.25)} fill="#8d6bbb" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d={laPath(-rr * 0.12, -rr * 0.1, rr * 0.62, rr * 0.45, 9, 8, 0.2)} fill="#a184cc" opacity={0.75} />
          {rosto > 0.01 && (
            <g opacity={c01(rosto)} transform={`scale(${f1(0.7 + 0.3 * eo(rosto))})`}>
              {[-1, 1].map((l) => <ellipse key={l} cx={l * rr * 0.3} cy={-rr * 0.12} rx={rr * 0.15} ry={rr * 0.2} fill="#f2dcff" stroke={L} strokeWidth={3.4} />)}
              {[-1, 1].map((l) => <circle key={`p${l}`} cx={l * rr * 0.3 - 2} cy={-rr * 0.08} r={rr * 0.07} fill={L} />)}
              <ellipse cx={0} cy={rr * 0.3} rx={rr * (0.1 + 0.08 * boo)} ry={rr * (0.12 + 0.12 * boo)} fill="#3a2550" stroke={L} strokeWidth={3.4} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

// ================================================================== FOTO DE CASAMENTO QUE RASGA
/** véu da noiva (objFrente da Ovelha2, coordenadas da ovelha) */
const Veu: React.FC = () => (
  <g>
    <path d="M-70 -250 C-110 -200 -120 -120 -104 -60 L-60 -70 C-74 -140 -64 -200 -40 -250 Z" fill="#ffffff" opacity={0.85} stroke={L} strokeWidth={3} strokeLinejoin="round" />
    <path d="M70 -250 C110 -200 120 -120 104 -60 L60 -70 C74 -140 64 -200 40 -250 Z" fill="#ffffff" opacity={0.85} stroke={L} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-62 -256 C-40 -292 40 -292 62 -256 C40 -266 -40 -266 -62 -256 Z" fill="#ffffff" stroke={L} strokeWidth={3.4} />
    {[-30, 0, 30].map((x) => <circle key={x} cx={x} cy={-276 + Math.abs(x) * 0.2} r={7} fill="#f6c3cf" stroke={L} strokeWidth={2.4} />)}
  </g>
);
const Buque: React.FC = () => (
  <g>
    <path d="M-6 0 L-10 36 L10 36 L6 0 Z" fill="#7fa65a" stroke={L} strokeWidth={3} />
    {[[-14, -6], [12, -8], [0, -18], [-4, 4], [14, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={i % 2 ? "#f6c3cf" : "#ffffff"} stroke={L} strokeWidth={2.6} />)}
  </g>
);
const Gravata: React.FC = () => (
  <g transform="translate(0 -128)">
    <path d="M0 0 L-22 -12 L-22 12 Z M0 0 L22 -12 L22 12 Z" fill="#3b2a44" stroke={L} strokeWidth={3} strokeLinejoin="round" />
    <circle r={6} fill="#3b2a44" stroke={L} strokeWidth={2.6} />
  </g>
);
/**
 * Foto de casamento (moldura retangular deitada), centro (0,0). rasga 0..1 = rasga em zigue-zague no meio e as metades se afastam;
 * briga 0..1 = noivo e noiva viram a cara um pro outro (antes: se olham com um coração entre eles).
 */
export const RetratoCasal: React.FC<{ a: number; w?: number; h?: number; rasga?: number; briga?: number; id: string }> = ({ a, w = 380, h = 270, rasga = 0, briga = 0, id }) => {
  const iw = w - 34, ih = h - 34;
  const s = (ih / 300) * 0.78;
  const br = briga > 0.5;
  const conteudo = (
    <g>
      {/* moldura */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#c9a24a" stroke={L} strokeWidth={5} />
      <rect x={-w / 2 + 7} y={-h / 2 + 7} width={w - 14} height={h - 14} rx={5} fill="none" stroke="#f0d68a" strokeWidth={4} />
      <clipPath id={`${id}cl`}><rect x={-iw / 2} y={-ih / 2} width={iw} height={ih} rx={5} /></clipPath>
      <g clipPath={`url(#${id}cl)`}>
        <rect x={-w} y={-h} width={w * 2} height={h * 2} fill="#f3e4c4" />
        <circle cx={0} cy={-ih * 0.1} r={iw * 0.42} fill="#fff7e6" opacity={0.5} />
        {/* coração entre os dois */}
        <path transform={`translate(0 ${f1(-ih * 0.3)}) scale(${f1(1 + 0.06 * Math.sin(a * 6))})`} d="M0 10 C-26 -8 -20 -32 0 -20 C20 -32 26 -8 0 10 Z" fill="#e0697c" stroke={L} strokeWidth={3} />
        <g transform={`translate(${f1(-iw * 0.22)} ${f1(ih / 2 + 6)}) scale(${f1(s)})`}>
          <OvelhaFam id={`${id}n`} papel="pai" expr={br ? "firme" : "feliz"} vira={br ? -0.9 : 0.6} olhar={br ? [-6, -2] : [6, 0]} incl={br ? -8 : 6}
            objPeito={<Gravata />} maoE={[-70, -62]} maoD={[60, -90]} />
        </g>
        <g transform={`translate(${f1(iw * 0.22)} ${f1(ih / 2 + 6)}) scale(${f1(s)})`}>
          <OvelhaFam id={`${id}a`} papel="voce" expr={br ? "firme" : "doce"} vira={br ? 0.9 : -0.6} olhar={br ? [6, -2] : [-6, 0]} incl={br ? 8 : -6}
            objFrente={<Veu />} maoE={[-44, -96]} objE={<Buque />} maoD={[70, -62]} />
        </g>
      </g>
      <path d={`M${-iw * 0.42} ${-ih * 0.05} L${-iw * 0.2} ${-ih * 0.42}`} stroke="#ffffff" strokeWidth={6} opacity={0.25} strokeLinecap="round" />
    </g>
  );
  const r = eo(rasga);
  if (r <= 0.001) return conteudo;
  // zigue-zague do rasgo (x em função de y)
  const zz: Pt[] = Array.from({ length: 9 }, (_, i) => [((i % 2) * 2 - 1) * 14 + (hs(i, 3) - 0.5) * 10, -h / 2 - 20 + ((h + 40) * i) / 8]);
  const esq = `M${-w} ${-h} ${zz.map(([x, y]) => `L${f1(x)} ${f1(y)}`).join(" ")} L${-w} ${h} Z`;
  const dir = `M${w} ${-h} ${zz.map(([x, y]) => `L${f1(x)} ${f1(y)}`).join(" ")} L${w} ${h} Z`;
  const borda = `M${zz.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(" L")}`;
  return (
    <g>
      <clipPath id={`${id}ce`}><path d={esq} /></clipPath>
      <clipPath id={`${id}cd`}><path d={dir} /></clipPath>
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${f1(l * 46 * r)} ${f1(18 * r * r)}) rotate(${f1(l * 9 * r)} 0 ${-h / 2})`}>
          <g clipPath={`url(#${id}${l < 0 ? "ce" : "cd"})`}>{conteudo}</g>
          <path d={borda} fill="none" stroke="#fffaf0" strokeWidth={7} transform={`translate(${l * 2} 0)`} clipPath={`url(#${id}${l < 0 ? "ce" : "cd"})`} />
        </g>
      ))}
      {/* pedacinhos de papel */}
      {rasga < 1 && Array.from({ length: 6 }, (_, i) => {
        const u = c01(rasga * 1.2);
        const x = (hs(i, 9) - 0.5) * 60 + (hs(i, 4) - 0.5) * 160 * u, y = -h * 0.3 + (h * 0.6 * i) / 5 + 200 * u * u;
        return <rect key={i} x={f1(x)} y={f1(y)} width={12} height={9} fill="#f3e4c4" stroke={L} strokeWidth={2} transform={`rotate(${f1(400 * u * (hs(i, 2) - 0.5))} ${f1(x)} ${f1(y)})`} opacity={1 - u} />;
      })}
    </g>
  );
};

// ================================================================== MESA DE JANTAR + XÍCARA
/** mesa com toalha creme e renda. Centro do tampo (frente) em (0,0). "tampo" desenha o tampo (atrás de quem está do outro lado); "frente" = toalha caindo. */
export const MesaJantar: React.FC<{ parte: "tampo" | "frente"; w?: number }> = ({ parte, w = 820 }) => {
  const h2 = w / 2;
  if (parte === "tampo") return (
    <g strokeLinejoin="round">
      <path d={`M${-h2 + 30} -40 L${h2 - 30} -40 L${h2} 0 L${-h2} 0 Z`} fill="#f3e6c8" stroke={L} strokeWidth={4.6} />
      <path d={`M${-h2 + 60} -28 L${h2 - 60} -28`} stroke="#e3cfa5" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
  return (
    <g strokeLinejoin="round">
      <path d={`M${-h2} 0 L${h2} 0 L${h2 + 14} 190 L${-h2 - 14} 190 Z`} fill="#efe0bf" stroke={L} strokeWidth={4.6} />
      {/* renda */}
      <path d={`M${-h2 - 14} 190 ${Array.from({ length: Math.floor(w / 40) + 1 }, (_, i) => `q20 22 40 0`).join(" ")}`} fill="#f7efdb" stroke={L} strokeWidth={3.4} transform="translate(0 -2)" />
      {Array.from({ length: Math.floor(w / 120) }, (_, i) => <path key={i} d={`M${-h2 + 60 + i * 120} 20 L${-h2 + 56 + i * 120} 176`} stroke="#d9c49a" strokeWidth={4} strokeLinecap="round" opacity={0.7} />)}
      <path d={`M${-h2} 0 L${h2} 0`} stroke={L} strokeWidth={4.6} />
    </g>
  );
};
/** xícara com pires (base em 0,0) */
export const Xicara: React.FC = () => (
  <g strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={46} ry={10} fill="#f7efdb" stroke={L} strokeWidth={3.4} />
    <path d="M-30 -48 L30 -48 C30 -16 20 -4 0 -4 C-20 -4 -30 -16 -30 -48 Z" fill="#7fb7c9" stroke={L} strokeWidth={3.6} />
    <path d="M30 -40 C48 -40 48 -18 26 -18" fill="none" stroke={L} strokeWidth={4} />
    <ellipse cx={0} cy={-48} rx={30} ry={7} fill="#6b3f26" stroke={L} strokeWidth={3} />
  </g>
);

// ================================================================== SILHUETA
/** pinta tudo dentro de `children` de uma cor só (silhueta). cor = mistura do ferro escuro ao roxo da maldição. id único. */
export const Silhueta: React.FC<{ id: string; cor: string; children: React.ReactNode }> = ({ id, cor, children }) => (
  <g>
    <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
      <feFlood floodColor={cor} result="f" />
      <feComposite in="f" in2="SourceAlpha" operator="in" />
    </filter>
    <g filter={`url(#${id})`}>{children}</g>
  </g>
);
/** olhos acesos de uma ovelha em silhueta (coordenadas da ovelha) */
export const OlhosAcesos: React.FC<{ k: number; a: number }> = ({ k, a }) => (k <= 0.01 ? null : (
  <g opacity={k}>
    {[-25, 25].map((x) => <ellipse key={x} cx={x} cy={-189} rx={16} ry={11} fill={BRILHO_MALDICAO} opacity={0.8 + 0.2 * Math.sin(a * 7 + x)} filter="url(#bri2)" />)}
    {[-25, 25].map((x) => <ellipse key={`c${x}`} cx={x} cy={-189} rx={8} ry={10} fill="#f2dcff" />)}
  </g>
));

// ================================================================== PÁGINA DE ÊXODO 20 (close)
/** linha de "texto" ilegível (rabisco) */
const Rabisco: React.FC<{ x0: number; x1: number; y: number; seed: number }> = ({ x0, x1, y, seed }) => {
  const segs: React.ReactNode[] = [];
  let x = x0, i = 0;
  while (x < x1 - 20) {
    const len = 40 + hs(i, seed) * 90;
    const xe = Math.min(x1, x + len);
    segs.push(<path key={i} d={`M${f1(x)} ${f1(y + (hs(i, seed + 1) - 0.5) * 4)} L${f1(xe)} ${f1(y + (hs(i, seed + 2) - 0.5) * 4)}`} />);
    x = xe + 18; i++;
  }
  return <g stroke="#8c7863" strokeWidth={10} strokeLinecap="round" opacity={0.55}>{segs}</g>;
};
/** posições (cena) das linhas da página, usadas também pela câmera */
export const PAG = {
  titulo: 300, r5: [385, 445] as [number, number], geracao: 535, odeiam: 630, r5b: 710,
  r6: [1060, 1120] as [number, number], miseri: 1205, mil: 1300, amam: 1392, r6b: [1470, 1530] as [number, number],
  x0: 270, x1: 820,
} as const;
/**
 * Página aberta de Êxodo 20 em close (cena 1080 × 1920, ocupa tudo; lombada à esquerda).
 * maldicao 0..1 = "3ª E 4ª GERAÇÃO" sublinhado em roxo (o pedaço que todo mundo cita) · grifo 0..1 = marca-texto vermelho em "DOS QUE ME ODEIAM"
 * miseri 0..1 = "MISERICÓRDIA" acende · ouro 0..1 = "ATÉ MIL GERAÇÕES" em luz dourada · amam 0..1 = sublinhado dourado em "DOS QUE ME AMAM"
 */
export const PaginaEx20: React.FC<{ a: number; maldicao?: number; grifo?: number; miseri?: number; ouro?: number; amam?: number }> = ({ a, maldicao = 0, grifo = 0, miseri = 0, ouro = 0, amam = 0 }) => {
  const P = PAG, cx = 545;
  const texto = (y: number, t: string, tam: number, cor: string = COR.tinta, extra?: React.ReactNode) => (
    <g>
      {extra}
      <text x={cx} y={y} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} letterSpacing={1.5}>{t}</text>
    </g>
  );
  const marca = (y: number, k: number, cor: string, op: number, alt = 62) => k > 0.001 && (
    <path d={`M${P.x0 - 6} ${y - 22} L${f1(P.x0 - 6 + (P.x1 - P.x0 + 12) * eo(k))} ${y - 24}`} stroke={cor} strokeWidth={alt} strokeLinecap="round" opacity={op} />
  );
  const sub = (y: number, k: number, cor: string) => k > 0.001 && (
    <path d={`M${P.x0} ${y + 16} Q${(P.x0 + P.x1) / 2} ${y + 26} ${f1(P.x0 + (P.x1 - P.x0) * eo(k))} ${y + 14}`} stroke={cor} strokeWidth={10} fill="none" strokeLinecap="round" />
  );
  const kO = c01(ouro);
  return (
    <g>
      {/* mesa de madeira por trás + página da esquerda */}
      <rect x={-400} y={-400} width={1880} height={2720} fill="#7a4f33" />
      <path d="M-400 80 L150 60 L150 1880 L-400 1900 Z" fill="#efe3c6" stroke={L} strokeWidth={5} />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M-120 ${160 + i * 74} L110 ${156 + i * 74}`} stroke="#8c7863" strokeWidth={9} strokeLinecap="round" opacity={0.35} />)}
      {/* página da direita */}
      <path d="M150 60 C400 40 760 50 1010 70 L1020 1880 C760 1862 400 1870 150 1880 Z" fill="#f8efd8" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <defs><linearGradient id="i1pgLomb" x1="0" x2="1"><stop offset="0" stopColor="#6e5038" stopOpacity={0.45} /><stop offset="1" stopColor="#6e5038" stopOpacity={0} /></linearGradient></defs>
      <rect x={150} y={60} width={110} height={1820} fill="url(#i1pgLomb)" />
      <path d="M150 60 L150 1880" stroke={L} strokeWidth={6} />
      {/* fita marcadora vermelha */}
      <path d="M860 60 L860 250 L884 226 L908 250 L908 60 Z" fill={COR.verm} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {/* título do capítulo */}
      <text x={cx} y={P.titulo} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill="#8a6a4a" letterSpacing={6}>ÊXODO 20</text>
      <path d={`M${cx - 150} ${P.titulo + 24} L${cx + 150} ${P.titulo + 24}`} stroke="#c9a77a" strokeWidth={4} />
      {/* versículo 5 */}
      <text x={P.x0 - 34} y={P.r5[0] + 12} fontFamily={FONTE.titulo} fontSize={40} fill={COR.verm}>5</text>
      <Rabisco x0={P.x0} x1={P.x1} y={P.r5[0]} seed={1} />
      <Rabisco x0={P.x0} x1={P.x1 - 40} y={P.r5[1]} seed={2} />
      {texto(P.geracao, "3ª E 4ª GERAÇÃO", 66, COR.tinta, <g>{marca(P.geracao, maldicao, BRILHO_MALDICAO, 0.35)}{sub(P.geracao, maldicao, ROXO_MALDICAO)}</g>)}
      {texto(P.odeiam, "DOS QUE ME ODEIAM", 66, COR.tinta, marca(P.odeiam, grifo, "#e2574c", 0.55))}
      <Rabisco x0={P.x0} x1={P.x1 - 120} y={P.r5b} seed={3} />
      {/* versículo 6 */}
      <text x={P.x0 - 34} y={P.r6[0] + 12} fontFamily={FONTE.titulo} fontSize={40} fill={COR.verm}>6</text>
      <Rabisco x0={P.x0} x1={P.x1} y={P.r6[0]} seed={4} />
      <Rabisco x0={P.x0} x1={P.x1 - 60} y={P.r6[1]} seed={5} />
      <g transform={`translate(${cx} ${P.miseri - 22}) scale(${f1(1 + 0.08 * Math.sin(Math.PI * c01(miseri)))}) translate(${-cx} ${-(P.miseri - 22)})`}>
        {texto(P.miseri, "MISERICÓRDIA", 66, miseri > 0.3 ? "#a0661c" : COR.tinta, marca(P.miseri, miseri, "#f6d98a", 0.55))}
      </g>
      {/* ATÉ MIL GERAÇÕES: luz dourada */}
      {kO > 0.001 && (
        <g>
          <ellipse cx={cx} cy={P.mil - 24} rx={360 * (0.6 + 0.4 * eo(kO))} ry={120} fill="#ffd970" opacity={0.5 * kO} filter="url(#bri2)" />
          <g opacity={0.5 * kO} transform={`translate(${cx} ${P.mil - 24}) rotate(${f1(a * 8)})`}>
            {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M0 -90 L-18 ${-90 - 260 * eo(kO)} L18 ${-90 - 260 * eo(kO)} Z`} fill="#ffe7a3" />)}
          </g>
        </g>
      )}
      <g transform={`translate(${cx} ${P.mil - 24}) scale(${f1(1 + 0.12 * eo(kO) - 0.04 * Math.max(0, kO - 0.5))}) translate(${-cx} ${-(P.mil - 24)})`}>
        <text x={cx} y={P.mil} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={72} fill={kO > 0.15 ? "#b87a12" : COR.tinta} stroke={kO > 0.15 ? "#fff3c4" : "none"} strokeWidth={10} paintOrder="stroke" letterSpacing={1.5}>ATÉ MIL GERAÇÕES</text>
      </g>
      {kO > 0.05 && Array.from({ length: 10 }, (_, i) => {
        const t = (a * 0.7 + hs(i, 7)) % 1;
        const x = P.x0 + hs(i, 8) * (P.x1 - P.x0), y = P.mil - 40 - 160 * t;
        return <path key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(0.6 + 0.6 * Math.sin(Math.PI * t))})`} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill="#ffe38a" stroke={L} strokeWidth={2} opacity={kO * Math.sin(Math.PI * t)} />;
      })}
      {texto(P.amam, "DOS QUE ME AMAM", 66, amam > 0.3 ? "#a0661c" : COR.tinta, sub(P.amam, amam, DOURADO))}
      <Rabisco x0={P.x0} x1={P.x1} y={P.r6b[0]} seed={6} />
      <Rabisco x0={P.x0} x1={P.x1 - 200} y={P.r6b[1]} seed={7} />
    </g>
  );
};

// ================================================================== BRAÇO DA TIA (tampa o versículo)
/** braço deitado de `ombro` (fora da tela) até `casco` (ponta), grosso (r = raio da lã). Manga florida rosa da tia na metade de trás. */
export const BracoTia: React.FC<{ ombro: Pt; casco: Pt; r?: number }> = ({ ombro, casco, r = 64 }) => {
  const [x0, y0] = ombro, [x1, y1] = casco;
  const d = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / d, uy = (y1 - y0) / d;
  const ang = (Math.atan2(uy, ux) * 180) / Math.PI;
  const n = Math.ceil((d * 0.45) / (r * 0.8));
  const tufos = Array.from({ length: n }, (_, i) => {
    const t = 0.55 + (0.42 * i) / Math.max(1, n - 1);
    return [x0 + ux * d * t, y0 + uy * d * t, r * (1 - 0.06 * i / n)] as const;
  });
  return (
    <g strokeLinejoin="round">
      {/* sombra no papel */}
      <path d={`M${x0} ${y0 + r} L${x1 - ux * 20} ${y1 + r * 0.9}`} stroke="#5a4030" strokeWidth={r * 1.6} strokeLinecap="round" opacity={0.18} />
      {/* manga florida */}
      <g transform={`translate(${f1(x0)} ${f1(y0)}) rotate(${f1(ang)})`}>
        <path d={`M-40 ${-r * 1.15} L${f1(d * 0.56)} ${-r * 1.05} L${f1(d * 0.6)} ${r * 1.05} L-40 ${r * 1.15} Z`} fill="#d8708c" stroke={L} strokeWidth={5} />
        {Array.from({ length: Math.floor((d * 0.56) / 46) }, (_, i) => (
          <g key={i} transform={`translate(${10 + i * 46} ${f1(((i % 2) * 2 - 1) * r * 0.45)})`}>
            {[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={f1(9 * Math.cos((g * Math.PI) / 180))} cy={f1(9 * Math.sin((g * Math.PI) / 180))} r={7} fill="#ffe3a3" />)}
            <circle r={4.6} fill="#e98a3c" />
          </g>
        ))}
        <path d={`M${f1(d * 0.56)} ${-r * 1.05} C${f1(d * 0.6 + 14)} 0 ${f1(d * 0.6 + 14)} 0 ${f1(d * 0.6)} ${r * 1.05}`} fill="#b9566f" stroke={L} strokeWidth={4} />
      </g>
      {/* lã do antebraço */}
      <g>
        {tufos.map(([x, y, rr], i) => <circle key={`s${i}`} cx={f1(x)} cy={f1(y)} r={f1(rr + 5)} fill={L} />)}
        {tufos.map(([x, y, rr], i) => <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(rr)} fill={M2.la} />)}
        {tufos.map(([x, y, rr], i) => <path key={`f${i}`} d={`M${f1(x - rr * 0.4)} ${f1(y - rr * 0.2)} q${f1(rr * 0.3)} ${f1(-rr * 0.3)} ${f1(rr * 0.6)} 0`} stroke={L} strokeWidth={3} fill="none" opacity={0.5} />)}
      </g>
      {/* casco */}
      <g transform={`translate(${f1(x1)} ${f1(y1)}) rotate(${f1(ang + 90)})`}>
        <ellipse cx={0} cy={0} rx={r * 0.95} ry={r * 1.05} fill={M2.casco} stroke={L} strokeWidth={5} />
        <path d={`M0 ${-r * 0.95} L0 ${-r * 0.1}`} stroke={L} strokeWidth={4} />
        <path d={`M${-r * 0.5} ${-r * 0.4} q${r * 0.3} ${-r * 0.35} ${r * 0.7} ${-r * 0.2}`} stroke="#b98557" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

// ================================================================== MULTIDÃO DOURADA / OVELHINHAS
/** cabecinha de ovelha (centro 0,0, raio ~22) */
const Cabecinha: React.FC<{ cor: string; corO: string; olho?: string; vira?: number }> = ({ cor, corO, olho = L, vira = 0 }) => (
  <g>
    {[-1, 1].map((l) => <ellipse key={l} cx={l * 22} cy={-2} rx={10} ry={6} fill={corO} stroke={L} strokeWidth={2.6} transform={`rotate(${l * 24} ${l * 22} -2)`} />)}
    <path d={laPath(0, 0, 21, 19, 9, 3, 0.2)} fill={cor} stroke={L} strokeWidth={3} />
    {[-7, 7].map((x) => <circle key={x} cx={x + vira * 3} cy={-1} r={2.8} fill={olho} />)}
    <path d={`M${-4 + vira * 3} 7 q4 4 8 0`} stroke={L} strokeWidth={2.2} fill="none" strokeLinecap="round" />
  </g>
);
/** pilha de ovelhinhas douradas (a "multidão de mil") no prato: base em (0,0), largura ~280. k 0..1 = cresce de baixo pra cima. */
export const PilhaDourada: React.FC<{ a: number; k: number; pula?: number }> = ({ a, k, pula = 0 }) => {
  const filas = [7, 7, 6, 6, 5, 4, 3, 2, 1];
  const cabs: React.ReactNode[] = [];
  let idx = 0;
  const total = filas.reduce((s, n) => s + n, 0);
  filas.forEach((n, f) => {
    for (let j = 0; j < n; j++) {
      const ordem = idx / total;
      const kk = c01((k - ordem * 0.75) / 0.25);
      if (kk > 0.001) {
        const x = (j - (n - 1) / 2) * 36 + (f % 2) * 4 + (hs(idx, 1) - 0.5) * 6;
        const y = -18 - f * 30 - (hs(idx, 2) - 0.2) * 6 - pula * 14 * Math.max(0, Math.sin(a * 14 + idx));
        cabs.push(
          <g key={idx} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(0.9 * Easing.out(Easing.back(2.2))(kk))})`}>
            <Cabecinha cor={idx % 3 ? "#f6d77c" : "#f2c14e"} corO="#d9a441" vira={(hs(idx, 5) - 0.5) * 2} />
          </g>,
        );
      }
      idx++;
    }
  });
  return <g>{cabs}</g>;
};
/** "4 × 1000" (HUD): cada parte entra no seu tempo. Centro (x,y). */
export const Placar4x1000: React.FC<{ a: number; t4: number; tx: number; t1000: number; x: number; y: number }> = ({ a, t4, tx, t1000, x, y }) => {
  const k4 = c01((a - t4) / 0.3), kx = c01((a - tx) / 0.3), k1 = c01((a - t1000) / 0.3);
  if (k4 <= 0) return null;
  const pop = (k: number) => Easing.out(Easing.back(2.4))(k);
  const w = 520, h = 140;
  return (
    <g transform={`translate(${x} ${y}) rotate(-2)`} filter="url(#tintaFixa)">
      <g transform={`scale(${f1(pop(k4))})`}>
        <path d={`M${-w / 2} ${-h / 2 + 6} L${w / 2} ${-h / 2 - 4} L${w / 2 + 8} ${h / 2} L${-w / 2 - 4} ${h / 2 + 8} Z`} fill={COR.tinta} opacity={0.24} transform="translate(9 13)" />
        <path d={`M${-w / 2} ${-h / 2 + 6} L${w / 2} ${-h / 2 - 4} L${w / 2 + 8} ${h / 2} L${-w / 2 - 4} ${h / 2 + 8} Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} />
      </g>
      <g transform={`translate(-170 0) scale(${f1(pop(k4))})`}><text x={0} y={36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={104} fill="#4a3d5c">4</text></g>
      {kx > 0 && <g transform={`translate(-80 0) scale(${f1(pop(kx))})`}><path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke={COR.tinta} strokeWidth={13} strokeLinecap="round" /></g>}
      {k1 > 0 && (
        <g transform={`translate(90 0) scale(${f1(pop(k1) * (1 + 0.1 * Math.sin(Math.PI * c01((a - t1000) / 0.4))))})`}>
          <text x={0} y={38} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={112} fill="#c98a12" stroke="#fff3c4" strokeWidth={8} paintOrder="stroke">1000</text>
        </g>
      )}
    </g>
  );
};
