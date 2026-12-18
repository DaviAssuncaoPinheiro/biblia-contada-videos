// Curto 07 — ELENCO DA COZINHA DE MADRUGADA (gancho, item 1 e final). Visual v2: linha única #3b2416, cor chapada, longe = lavado.
// Tudo em coordenadas de TELA 1080×1920 (cenário com sangria de ~220 px pra câmera). Coordenadas úteis em COZ.
// Precisa de <TintaDefs/> + <Defs2/> no svg raiz (a Montagem já põe).
//
// LUZ (`luz` 0..1): 0 = madrugada azul fria, 1 = quente dourada. O cenário é desenhado em cores "de dia" e tingido por uma
// matriz de cor (mesma ideia do curto 05). Personagens novos podem entrar na mesma luz com <NaCozinha luz={…}>.
// Camadas: <CozinhaMadrugada parte="fundo"/> → personagens/mesa → <CozinhaMadrugada parte="luz"/> (cone da lâmpada, luar, poeira).
//
// As peças soltas (NuvemCastigo, ContaPapel, Recibo…) JÁ TRAZEM o filter t2 (tremor de tinta): não embrulhe de novo.
// Ids de SVG começam com "cz" (ou com o `id` que você passar).
import React from "react";
import { Pt, laPath } from "../../estilo/v2/base";
import { Lua2, Massa } from "../../estilo/v2/cenario2";
import { FONTE } from "../../estilo/tintaPapel";
import { Carneiro, ExprCasal } from "../05-celular-na-cama/elenco_casal";
import { Glow } from "../06-anjo-na-casa/elenco_casa_anjo";

// ------------------------------------------------------------------ utilidades
const L = "#3b2416";
const SW = 4;
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const mixP = (p: Pt, q: Pt, t: number): Pt => [mix(p[0], q[0], t), mix(p[1], q[1], t)];
const seg = (k: number, a: number, b: number) => c01((k - a) / (b - a));
const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3);
const sino = (t: number) => Math.sin(Math.PI * c01(t));
/** hash determinístico 0..1 */
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const cor = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
const st = (sw = SW, ln: string = L) => ({ stroke: ln, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const poly = (pts: Pt[]) => `M${pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")} Z`;
const estrela4 = (x: number, y: number, R: number) =>
  `M${f1(x)} ${f1(y - R)} Q${f1(x + R * 0.18)} ${f1(y - R * 0.18)} ${f1(x + R)} ${f1(y)} Q${f1(x + R * 0.18)} ${f1(y + R * 0.18)} ${f1(x)} ${f1(y + R)} Q${f1(x - R * 0.18)} ${f1(y + R * 0.18)} ${f1(x - R)} ${f1(y)} Q${f1(x - R * 0.18)} ${f1(y - R * 0.18)} ${f1(x)} ${f1(y - R)} Z`;
const coracao = (x: number, y: number, s: number) =>
  `M${f1(x)} ${f1(y + s * 0.9)} C${f1(x - s * 1.4)} ${f1(y)} ${f1(x - s * 0.9)} ${f1(y - s * 1.1)} ${f1(x)} ${f1(y - s * 0.4)} C${f1(x + s * 0.9)} ${f1(y - s * 1.1)} ${f1(x + s * 1.4)} ${f1(y)} ${f1(x)} ${f1(y + s * 0.9)} Z`;
/** entrada de carimbo (k 0..1): cai grande, amassa no impacto e assenta */
const batida = (k: number) => {
  const kk = c01(k);
  const s = kk < 0.55 ? mix(2.3, 0.9, (kk / 0.55) ** 2) : kk < 0.8 ? mix(0.9, 1.05, (kk - 0.55) / 0.25) : mix(1.05, 1, (kk - 0.8) / 0.2);
  const sq = 0.14 * sino((kk - 0.5) / 0.35);
  return { s, sq, op: c01(kk * 3), imp: sino((kk - 0.5) / 0.3) };
};

const VERM_C = "#c8372d", OURO_C = "#e2a323", OURO_L = "#ffe27a", PAPEL = "#fbf6ea", PAPEL2 = "#ece2cc", GRAFITE = "#3d3a46";
const MAD = "#b07a4e", MAD2 = "#8f5c38", MAD3 = "#c99363";
const CASCO = "#8a5631", CASCO_L = "#b98557", LA = "#fff7ea";

// ================================================================== COORDENADAS
/** Coordenadas de TELA da cozinha (1080×1920). */
export const COZ = {
  /** teto (fim da sanca) e encontro parede/chão */
  teto: 158, chao: 1420,
  /** mesa: tampo de trás (y 1140) → borda da frente (y 1205); "topo" = meio do tampo; barra = bainha da toalha */
  mesa: { topo: 1180, tras: 1140, frente: 1205, barra: 1300, x0: 85, x1: 995, centro: [540, 1172] as Pt, pes: 1690 },
  /** Carneiro sentado atrás da mesa: pés (origem) e escala (o Carneiro ainda multiplica por 1,05 por dentro → 2,415 efetivo) */
  carneiro: {
    pes: [540, 1325] as Pt, s: 2.3, escala: 2.415,
    cabeca: [540, 861] as Pt, olhos: 869, boca: 924, topo: 692, testa: [540, 822] as Pt,
    ombros: [[414, 1045], [666, 1045]] as Pt[],
    /** largura da cabeça com orelhas: x 290..790 */
    x0: 290, x1: 790,
  },
  /** onde a NuvemCastigo fica (s 1) chovendo SÓ nele (base encosta no topete); gotas até o tampo: queda 514 */
  nuvem: [540, 608] as Pt, quedaNuvem: 514,
  /** lâmpada pendente: fio sai do teto, cúpula, lâmpada (centro do brilho) */
  lampada: { teto: [540, 150] as Pt, cupula: [540, 432] as Pt, lamp: [540, 478] as Pt },
  /** relógio de parede (acima da janela) */
  relogio: { c: [855, 236] as Pt, r: 70 },
  /** vidro da janela grande (bandeira em cima até y 500; folha grande abaixo, abre pra fora com `janelaAberta`) */
  janela: { x: 690, y: 400, w: 330, h: 480, bandeira: 500, centro: [855, 690] as Pt },
  /** janela da VIZINHA do outro lado da rua (o slot `vizinha` é desenhado aqui dentro, recortado). Ovelhinha escala ≈ 0,42 */
  vizinha: { x: 820, y: 630, w: 160, h: 120, centro: [900, 690] as Pt, mesa: 734, pes: [900, 768] as Pt, escala: 0.42 },
  /** lugares bons na MESA (centro de cada objeto apoiado; os braços dele ocupam x 330..750) */
  naMesa: { conta: [215, 1168] as Pt, exame: [862, 1168] as Pt, caneca: [944, 1180] as Pt, papel: [520, 1176] as Pt, lista: [640, 1205] as Pt, recibo: [700, 1190] as Pt },
  /** cesta de lixo no chão (origem = base) e pia/fogão/geladeira */
  lixo: [150, 1760] as Pt,
  pia: [235, 1000] as Pt, fogao: [950, 1000] as Pt, geladeira: { x0: -70, x1: 160, topo: 560 },
} as const;

/** ponto em coordenadas locais do Carneiro (CASAL_REF, antes da escala) → tela */
export const carneiroTela = (p: Pt): Pt => [COZ.carneiro.pes[0] + p[0] * COZ.carneiro.escala, COZ.carneiro.pes[1] + p[1] * COZ.carneiro.escala];

// ================================================================== LUZ
const NOITE: [number, number, number] = [0.5, 0.56, 0.86];
const QUENTE: [number, number, number] = [1.0, 0.94, 0.8];
/** multiplicadores R,G,B da luz da cozinha (0 = madrugada, 1 = quente) com `forca` 0..1 */
export const matrizCozinha = (luz: number, forca = 1): [number, number, number] =>
  [0, 1, 2].map((i) => 1 - forca * (1 - mix(NOITE[i], QUENTE[i], c01(luz)))) as [number, number, number];
const FiltroCz: React.FC<{ id: string; luz: number; forca?: number }> = ({ id, luz, forca = 1 }) => {
  const m = matrizCozinha(luz, forca);
  return (
    <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values={`${m[0].toFixed(3)} 0 0 0 0  0 ${m[1].toFixed(3)} 0 0 0  0 0 ${m[2].toFixed(3)} 0 0  0 0 0 1 0`} />
    </filter>
  );
};
/** grupo tingido pela luz da cozinha + tremor de tinta */
const Tinto: React.FC<{ id: string; children: React.ReactNode; t2?: boolean }> = ({ id, children, t2 = true }) => (
  <g filter={`url(#${id})`}>{t2 ? <g filter="url(#t2)">{children}</g> : children}</g>
);
/** Tinge os filhos com a luz da cozinha (personagens: forca ≈ 0,5). */
export const NaCozinha: React.FC<{ id: string; luz?: number; forca?: number; children: React.ReactNode }> = ({ id, luz = 0, forca = 0.55, children }) => (
  <g>
    <defs><FiltroCz id={`${id}NC`} luz={luz} forca={forca} /></defs>
    <g filter={`url(#${id}NC)`}>{children}</g>
  </g>
);

// ================================================================== OBJETOS PEQUENOS (desenho puro, sem t2)

/** relógio redondo de parede (desenho). Origem = centro. */
const RelogioDesenho: React.FC<{ hora: number; min: number; r: number }> = ({ hora, min, r }) => {
  const aH = (((hora % 12) + min / 60) * 30 * Math.PI) / 180, aM = ((min % 60) * 6 * Math.PI) / 180;
  const ponteiro = (ang: number, comp: number, larg: number) => {
    const x = Math.sin(ang) * comp, y = -Math.cos(ang) * comp;
    return (
      <g>
        <path d={`M0 0 L${f1(x)} ${f1(y)}`} stroke={L} strokeWidth={larg + 5} strokeLinecap="round" />
        <path d={`M0 0 L${f1(x)} ${f1(y)}`} stroke="#4a3a52" strokeWidth={larg} strokeLinecap="round" />
      </g>
    );
  };
  const tam = r * 0.36;
  return (
    <g>
      <circle r={r + 14} fill="#c4573f" {...st()} />
      <circle r={r + 6} fill="none" stroke="#e98a6c" strokeWidth={3} opacity={0.8} />
      <circle r={r} fill="#fbf3e1" {...st(3.4)} />
      {Array.from({ length: 12 }, (_, i) => {
        const ang = (i * 30 * Math.PI) / 180, g = i % 3 === 0;
        if (g) return null;
        return <path key={i} d={`M${f1(Math.sin(ang) * r * 0.8)} ${f1(-Math.cos(ang) * r * 0.8)} L${f1(Math.sin(ang) * r * 0.9)} ${f1(-Math.cos(ang) * r * 0.9)}`} stroke={L} strokeWidth={3.4} strokeLinecap="round" />;
      })}
      <g fontFamily={FONTE.titulo} fontSize={tam} fill={L} textAnchor="middle">
        <text x={0} y={-r * 0.62 + tam * 0.36}>12</text>
        <text x={r * 0.68} y={tam * 0.36}>3</text>
        <text x={0} y={r * 0.66 + tam * 0.36}>6</text>
        <text x={-r * 0.68} y={tam * 0.36}>9</text>
      </g>
      {ponteiro(aH, r * 0.46, 7)}
      {ponteiro(aM, r * 0.7, 4.4)}
      <circle r={7} fill="#c4573f" {...st(3)} />
    </g>
  );
};

/** Relógio redondo de parede. Origem = centro. `hora`/`min` aceitam número fracionado (o ponteiro anda). r padrão 84 (números 30 px). */
export const RelogioParede: React.FC<{ hora?: number; min?: number; r?: number; s?: number; t2?: boolean }> = ({ hora = 3, min = 0, r = 84, s = 1, t2 = true }) => (
  <g transform={`scale(${s})`} filter={t2 ? "url(#t2)" : undefined}><RelogioDesenho hora={hora} min={min} r={r} /></g>
);

/** Caneca de cozinha (creme, faixa azul, coração). Origem = centro da base (apoiada). Altura ≈ 104. `quente` 0..1 = fumacinha. */
export const CanecaCozinha: React.FC<{ a?: number; quente?: number; s?: number; rot?: number; cheia?: boolean; corFaixa?: string }> = ({ a = 0, quente = 0, s = 1, rot = 0, cheia = true, corFaixa = "#5f86b5" }) => {
  const q = c01(quente);
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      <g filter="url(#t2)">
        <ellipse cx={4} cy={2} rx={50} ry={8} fill={L} opacity={0.16} />
        <path d="M40 -84 C74 -86 78 -34 40 -30" fill="none" stroke={L} strokeWidth={17} strokeLinecap="round" />
        <path d="M40 -84 C74 -86 78 -34 40 -30" fill="none" stroke="#f4ead6" strokeWidth={9} strokeLinecap="round" />
        <path d="M-44 -104 L44 -104 L40 -12 Q38 0 26 0 L-26 0 Q-38 0 -40 -12 Z" fill="#f4ead6" {...st()} />
        <path d="M-43 -76 L43 -76 L42.4 -62 L-42.4 -62 Z" fill={corFaixa} />
        <path d={coracao(0, -38, 11)} fill="#e0685a" {...st(2.6)} />
        <path d="M26 -96 L24 -14" stroke="#ffffff" strokeWidth={6} opacity={0.45} strokeLinecap="round" />
        <ellipse cx={0} cy={-104} rx={44} ry={10} fill={cheia ? "#6b4329" : "#e7dcc4"} {...st(3.4)} />
        {cheia && <path d="M-20 -106 q12 -3 24 0" stroke="#a9744a" strokeWidth={3} fill="none" strokeLinecap="round" />}
      </g>
      {q > 0.01 && [0, 1, 2].map((i) => {
        const ph = (a * 0.55 + i / 3) % 1;
        return <path key={i} d={`M${-14 + i * 14} ${f1(-118 - ph * 70)} q-9 -12 0 -24 q9 -12 0 -24`} fill="none" stroke="#fffaf0" strokeWidth={5} strokeLinecap="round" opacity={f1(q * Math.sin(ph * Math.PI) * 0.85)} />;
      })}
    </g>
  );
};

/** Lápis amarelo. Origem = ponto de pegada; ponta pra baixo-esquerda. */
export const Lapis: React.FC<{ rot?: number; s?: number }> = ({ rot = 38, s = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-7 -40 L7 -40 L7 18 L-7 18 Z" fill="#f3c34a" {...st(3)} />
    <path d="M-2.3 -38 L-2.3 16" stroke="#d99b2a" strokeWidth={3} />
    <path d="M-7 18 L7 18 L0 36 Z" fill="#f1d3a1" {...st(3)} />
    <path d="M-2.6 29 L2.6 29 L0 36 Z" fill={L} />
    <path d="M-7.6 -46 L7.6 -46 L7.6 -39 L-7.6 -39 Z" fill="#c9c3b5" {...st(2.6)} />
    <path d="M-7 -46 L-7 -54 Q0 -60 7 -54 L7 -46 Z" fill="#f29a9a" {...st(3)} />
  </g>
);

/** Envelope de exame de hospital (cruz vermelha pequena, "EXAME"). Origem = centro. 300×200. */
export const ExameEnvelope: React.FC<{ s?: number; rot?: number; texto?: string }> = ({ s = 1, rot = 0, texto = "EXAME" }) => (
  <g transform={`rotate(${rot}) scale(${s})`} filter="url(#t2)">
    <ellipse cx={6} cy={104} rx={150} ry={10} fill={L} opacity={0.14} />
    <rect x={-150} y={-100} width={300} height={200} rx={10} fill="#eef3f6" {...st()} />
    <path d="M-148 66 L148 66 L148 90 Q148 98 140 98 L-140 98 Q-148 98 -148 90 Z" fill="#8fb4d4" />
    <path d="M-150 -96 L0 10 L150 -96" fill="#e1e9ef" {...st(3.4)} />
    <path d="M-150 -96 L0 10 L150 -96" fill="none" {...st(3.4)} />
    {/* cruz vermelha */}
    <g transform="translate(-104 -48)">
      <rect x={-30} y={-26} width={60} height={52} rx={8} fill="#ffffff" {...st(3)} />
      <path d="M-7 -19 L7 -19 L7 -7 L19 -7 L19 7 L7 7 L7 19 L-7 19 L-7 7 L-19 7 L-19 -7 L-7 -7 Z" fill="#d8423a" {...st(2.6)} />
    </g>
    <text x={0} y={58} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill="#2f5274" style={{ letterSpacing: 2 }}>{texto}</text>
    <rect x={-150} y={-100} width={300} height={200} rx={10} fill="none" {...st()} />
  </g>
);

/** Bolinha de papel amassado. Origem = centro. r ≈ 40. */
export const BolaPapel: React.FC<{ r?: number; rot?: number; s?: number; seed?: number }> = ({ r = 40, rot = 0, s = 1, seed = 3 }) => {
  const n = 11;
  const pts: Pt[] = Array.from({ length: n }, (_, i) => {
    const ang = (i / n) * Math.PI * 2, rr = r * (0.84 + hs(i, seed) * 0.26);
    return [Math.cos(ang) * rr, Math.sin(ang) * rr];
  });
  return (
    <g transform={`rotate(${rot}) scale(${s})`} filter="url(#t2)">
      <path d={poly(pts)} fill={PAPEL} {...st()} />
      <path d={`M${f1(-r * 0.5)} ${f1(-r * 0.2)} L${f1(-r * 0.05)} ${f1(r * 0.05)} L${f1(r * 0.45)} ${f1(-r * 0.35)} M${f1(-r * 0.05)} ${f1(r * 0.05)} L${f1(r * 0.05)} ${f1(r * 0.6)} M${f1(-r * 0.6)} ${f1(r * 0.4)} L${f1(-r * 0.2)} ${f1(r * 0.3)} M${f1(r * 0.2)} ${f1(-r * 0.7)} L${f1(r * 0.1)} ${f1(-r * 0.3)}`}
        stroke={L} strokeWidth={2.6} fill="none" opacity={0.55} strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M${f1(r * 0.05)} ${f1(r * 0.05)} L${f1(r * 0.45)} ${f1(-r * 0.35)} L${f1(r * 0.8)} ${f1(r * 0.1)} L${f1(r * 0.3)} ${f1(r * 0.55)} Z`} fill={PAPEL2} opacity={0.8} />
    </g>
  );
};

/** Cesta de lixo de vime. Origem = centro da base (no chão). Altura 170, boca ±92. `dentro` = coisas na boca (coordenadas locais, boca em y −170). `balanca` −1..1 sacode. */
export const CestaLixo: React.FC<{ dentro?: React.ReactNode; balanca?: number; s?: number }> = ({ dentro, balanca = 0, s = 1 }) => {
  const corpo = "M-92 -170 L-68 -6 Q-66 0 -58 0 L58 0 Q66 0 68 -6 L92 -170 Z";
  return (
    <g transform={`scale(${s}) rotate(${f1(balanca * 6)} 0 0)`}>
      <ellipse cx={6} cy={4} rx={86} ry={12} fill={L} opacity={0.16} />
      <g filter="url(#t2)">
        <ellipse cx={0} cy={-170} rx={92} ry={20} fill="#5a4030" {...st()} />
      </g>
      {dentro}
      <g filter="url(#t2)">
        <path d={corpo} fill="#c99a5c" {...st()} />
        <clipPath id="czCestaCl"><path d={corpo} /></clipPath>
        <g clipPath="url(#czCestaCl)">
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-130 + i * 22} -180 L${-90 + i * 22} 10`} stroke={L} strokeWidth={2.6} opacity={0.4} />)}
          {Array.from({ length: 14 }, (_, i) => <path key={`b${i}`} d={`M${-90 + i * 22} -180 L${-130 + i * 22} 10`} stroke="#e8c48a" strokeWidth={3} opacity={0.6} />)}
          <path d="M-100 -120 L100 -120 M-100 -60 L100 -60" stroke="#8f6a3e" strokeWidth={9} />
          <path d="M30 -170 L52 0 L90 0 L92 -170 Z" fill="#7a5a48" opacity={0.18} />
        </g>
        <path d={corpo} fill="none" {...st()} />
        <path d="M-92 -170 Q0 -146 92 -170" fill="none" stroke="#a87a44" strokeWidth={12} strokeLinecap="round" />
        <path d="M-92 -170 Q0 -146 92 -170" fill="none" {...st(3)} />
      </g>
    </g>
  );
};

/** Poça d'água (da chuva da nuvem, na mesa). Origem = centro. `k` 0..1 cresce; `a` faz as ondinhas. */
export const PocaChuva: React.FC<{ k?: number; a?: number; s?: number }> = ({ k = 1, a = 0, s = 1 }) => {
  const kk = c01(k);
  if (kk <= 0) return null;
  return (
    <g transform={`scale(${f1(s * (0.3 + 0.7 * kk))} ${f1(s * (0.3 + 0.7 * kk))})`} filter="url(#t2)">
      <path d="M-80 0 C-80 -12 -40 -16 -6 -14 C30 -18 82 -12 80 0 C78 12 40 14 0 13 C-40 15 -80 12 -80 0 Z" fill="#8fb3e6" opacity={0.85} {...st(3)} />
      <path d="M-50 -5 q20 -5 40 -2" stroke="#ffffff" strokeWidth={4} opacity={0.6} fill="none" strokeLinecap="round" />
      {[0, 1].map((i) => {
        const ph = (a * 0.9 + i * 0.5) % 1;
        return <ellipse key={i} cx={10 - i * 30} cy={0} rx={f1(8 + ph * 36)} ry={f1(2 + ph * 6)} fill="none" stroke="#e8f1ff" strokeWidth={2.6} opacity={f1(0.8 * (1 - ph))} />;
      })}
    </g>
  );
};

// ================================================================== NUVEM DE CASTIGO

/** carimbo retangular com texto (desenho), centrado na origem */
const CarimboCz: React.FC<{ txt: string; tam: number; w: number; h: number; tinta: string; ouro?: boolean; seed?: number }> = ({ txt, tam, w, h, tinta, ouro, seed = 1 }) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={ouro ? "#fff3c8" : "none"} fillOpacity={ouro ? 0.55 : 0} stroke={tinta} strokeWidth={9} />
    <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={8} fill="none" stroke={tinta} strokeWidth={3.4} />
    {ouro && <rect x={-w / 2 - 4.5} y={-h / 2 - 4.5} width={w + 9} height={h + 9} rx={17} fill="none" stroke={L} strokeWidth={2.4} />}
    <text textAnchor="middle" y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} fill={tinta}
      stroke={ouro ? L : undefined} strokeWidth={ouro ? 2.6 : undefined} paintOrder="stroke" style={{ letterSpacing: 2 }}>{txt}</text>
    {ouro && <text textAnchor="middle" y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} fill="none" stroke={OURO_L} strokeWidth={1.6} opacity={0.8} style={{ letterSpacing: 2 }} transform="translate(-1.5 -2)">{txt}</text>}
    {!ouro && Array.from({ length: 8 }, (_, i) => (
      <circle key={i} cx={f1((hs(i, seed) - 0.5) * w * 0.9)} cy={f1((hs(i, seed + 7) - 0.5) * h * 0.8)} r={f1(2 + hs(i, seed + 3) * 4)} fill="#fffaf0" opacity={0.6} />
    ))}
  </g>
);

export type NuvemCastigoProps = {
  /** tempo (s): gotas caindo, balanço */
  a?: number;
  /** escala (s 1 ≈ 320 de largura) */
  s?: number;
  /** 0..1 intensidade da chuva */
  chuva?: number;
  /** distância que as gotas caem a partir da base da nuvem (px locais). Na cozinha: COZ.quedaNuvem */
  queda?: number;
  /** 0..1 carimbo vermelho "CASTIGO" batendo (impacto em ≈ 0,55: a nuvem amassa) */
  carimbo?: number;
  /** 0..1 o carimbo racha em dois e os pedaços caem */
  racha?: number;
  /** 0..1 espremida (0–.55 apertada dos lados; .55–1 vira um tufo cinza e some) */
  espreme?: number;
  /** 0..1 raiozinho embaixo */
  raio?: number;
  rosto?: "bravo" | "triste" | "nenhum";
  /** texto do carimbo */
  texto?: string;
  id?: string;
};

/**
 * Nuvenzinha de chuva escura (roxo-acinzentada) que chove SÓ embaixo dela. Origem = centro da nuvem.
 * Largura ≈ 320·s, base em y ≈ 70·s; as gotas caem de y 60 até y 60+queda (em px locais, antes do `s`).
 */
export const NuvemCastigo: React.FC<NuvemCastigoProps> = ({
  a = 0, s = 1, chuva = 1, queda = 360, carimbo = 0, racha = 0, espreme = 0, raio = 0, rosto = "bravo", texto = "CASTIGO", id = "czn",
}) => {
  const e = c01(espreme);
  const e1 = eo(seg(e, 0, 0.55)), e2 = eo(seg(e, 0.55, 1));
  const kc = batida(carimbo);
  const imp = carimbo > 0 ? kc.imp : 0;
  const ch = c01(chuva) * (1 - seg(e, 0, 0.3));
  const sx = (1 + 0.12 * imp) * mix(1, 0.5, e1) * mix(1, 0.3, e2);
  const sy = (1 - 0.18 * imp) * mix(1, 1.15, e1) * mix(1, 0.3, e2);
  const fundo = cor(cor("#6e6386", "#8c8796", e1), "#c4c1cb", e2);
  const escuro = cor("#554b6b", "#9a96a6", e);
  const opN = 1 - seg(e, 0.82, 1);
  const bob = Math.sin(a * 1.3) * 5 * (1 - e);
  const cs: [number, number, number][] = [[-100, 14, 50], [-46, -26, 66], [26, -40, 64], [92, -4, 54], [0, 24, 60], [-58, 34, 42], [62, 34, 44]];
  const rz = c01(raio);
  const rc = c01(racha);
  const r1 = eo(seg(rc, 0.12, 1));
  const gotas = ch > 0.01 && (
    <g>
      {Array.from({ length: 14 }, (_, i) => {
        if (hs(i, 9) > 0.35 + 0.65 * ch) return null;
        const x = -112 + (i / 13) * 224 + (hs(i, 2) - 0.5) * 14;
        const ph = (a * 1.25 + hs(i, 1)) % 1;
        const y = 58 + ph * queda;
        const op = ch * (ph < 0.08 ? ph / 0.08 : ph > 0.93 ? (1 - ph) / 0.07 : 1);
        return (
          <g key={i} opacity={f1(op)}>
            <path d={`M${f1(x)} ${f1(y - 13)} C${f1(x + 7)} ${f1(y - 2)} ${f1(x + 8)} ${f1(y + 8)} ${f1(x)} ${f1(y + 9)} C${f1(x - 8)} ${f1(y + 8)} ${f1(x - 7)} ${f1(y - 2)} ${f1(x)} ${f1(y - 13)} Z`} fill="#9cc0f0" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
            <path d={`M${f1(x - 2.5)} ${f1(y + 1)} q0 3 2 4`} stroke="#ffffff" strokeWidth={2} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      {/* respingos no fim da queda */}
      {Array.from({ length: 3 }, (_, i) => {
        const ph = (a * 1.7 + hs(i, 4)) % 1, x = -70 + i * 70;
        return <path key={i} d={`M${x - 14} ${f1(58 + queda + 6)} q-4 -12 -10 -16 M${x} ${f1(58 + queda + 2)} l0 -16 M${x + 14} ${f1(58 + queda + 6)} q4 -12 10 -16`} stroke="#cfe0ff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={f1(ch * sino(ph) * 0.9)} />;
      })}
    </g>
  );
  const carimboEl = (lado: 0 | -1 | 1) => {
    // lado 0 = inteiro; −1/1 = metade esquerda/direita (racha)
    const corte = "M8 -80 L-6 -40 L10 -8 L-8 22 L6 54 L-4 90";
    const clipId = `${id}rc${lado < 0 ? "e" : "d"}`;
    const el = <CarimboCz txt={texto} tam={60} w={300} h={100} tinta={VERM_C} seed={5} />;
    if (lado === 0) return el;
    return (
      <g transform={`translate(${f1(lado * 34 * r1)} ${f1(r1 * r1 * 120)}) rotate(${f1(lado * 22 * r1)} ${lado * 70} 0)`} opacity={f1(1 - seg(rc, 0.7, 1))}>
        <clipPath id={clipId}><path d={lado < 0 ? `${corte} L-200 90 L-200 -80 Z` : `${corte} L200 90 L200 -80 Z`} /></clipPath>
        <g clipPath={`url(#${clipId})`}>{el}</g>
      </g>
    );
  };
  return (
    <g transform={`translate(0 ${f1(bob)}) scale(${s})`}>
      {/* raio (atrás) */}
      {rz > 0.01 && (
        <g opacity={f1(rz)}>
          <Glow id={`${id}rg`} cx={10} cy={120} rx={150} ry={130} cor="#fff3b0" op={0.55} />
          <path d="M18 50 L-22 150 L6 150 L-20 250 L54 128 L22 128 L48 50 Z" fill="#ffe680" {...st(3.4)} filter="url(#t2)" />
        </g>
      )}
      <g filter="url(#t2)">
        {gotas}
        <g opacity={f1(opN)} transform={`scale(${f1(sx)} ${f1(sy)})`}>
          <Massa id={`${id}m`} cs={cs} fill={fundo}>
            <path d="M-170 30 C-80 60 80 60 170 26 L170 120 L-170 120 Z" fill={escuro} opacity={0.75} />
            <path d="M-80 -60 q30 -24 64 -14 M10 -78 q30 -20 62 -2" stroke="#a69cc0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7 * (1 - e)} />
          </Massa>
          {rosto !== "nenhum" && e < 0.55 && (
            <g opacity={f1(1 - seg(e, 0.2, 0.5))}>
              <ellipse cx={-30} cy={10} rx={6.5} ry={8.5} fill={L} /><ellipse cx={30} cy={10} rx={6.5} ry={8.5} fill={L} />
              <circle cx={-32} cy={7} r={2.2} fill="#fff" /><circle cx={28} cy={7} r={2.2} fill="#fff" />
              {rosto === "bravo"
                ? <path d="M-46 -10 L-18 -2 M46 -10 L18 -2" stroke={L} strokeWidth={4.4} strokeLinecap="round" />
                : <path d="M-44 -2 L-20 -10 M44 -2 L20 -10" stroke={L} strokeWidth={4} strokeLinecap="round" />}
              <path d="M-13 34 Q0 24 13 34" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" />
              {rosto === "triste" && <path d="M-36 22 C-31 30 -30 36 -36 38 C-42 36 -41 30 -36 22 Z" fill="#9cc0f0" stroke={L} strokeWidth={2.4} />}
              <ellipse cx={-50} cy={26} rx={9} ry={5} fill="#c58aa3" opacity={0.55} /><ellipse cx={50} cy={26} rx={9} ry={5} fill="#c58aa3" opacity={0.55} />
            </g>
          )}
        </g>
        {/* poof quando some */}
        {e2 > 0.3 && e < 1 && Array.from({ length: 6 }, (_, i) => {
          const ang = (i / 6) * Math.PI * 2 + 0.4, d = 30 + e2 * 70;
          return <circle key={i} cx={f1(Math.cos(ang) * d)} cy={f1(Math.sin(ang) * d * 0.7)} r={f1(10 * (1 - e2) + 3)} fill="#dcd9e2" stroke={L} strokeWidth={2.4} opacity={f1(sino((e2 - 0.3) / 0.7))} />;
        })}
        {/* carimbo CASTIGO */}
        {carimbo > 0 && (
          <g transform={`rotate(-8) scale(${f1(kc.s * (1 + kc.sq))} ${f1(kc.s * (1 - kc.sq))}) translate(0 -4)`} opacity={f1(kc.op * opN * (1 - seg(e, 0.4, 0.75)) * 0.95)}>
            {rc <= 0.001 ? carimboEl(0) : (
              <g>
                {carimboEl(-1)}{carimboEl(1)}
                {rc < 0.35 && <path d="M8 -50 L-6 -40 L10 -8 L-8 22 L6 50" stroke="#fffaf0" strokeWidth={5} fill="none" opacity={f1(1 - rc / 0.35)} strokeLinejoin="round" />}
              </g>
            )}
          </g>
        )}
      </g>
    </g>
  );
};

// ================================================================== CONTA DE PAPEL

export type ContaPapelProps = {
  carimbo?: "VENCIDA" | "PAGO" | null;
  /** 0..1 entrada do carimbo (impacto em ≈ .55). PAGO é dourado com brilho. */
  k?: number;
  /** 0..1 amassa o papel (o conteúdo some, vira um bolo) */
  amassa?: number;
  /** tempo (s): brilho do PAGO passando */
  a?: number;
  s?: number; rot?: number;
  titulo?: string; valor?: string;
  id?: string;
};

/** Conta de papel ("CONTA" no topo, linhas, valor "R$ ——", código de barras). Origem = centro. 240×320. */
export const ContaPapel: React.FC<ContaPapelProps> = ({ carimbo = null, k = 1, amassa = 0, a = 0, s = 1, rot = 0, titulo = "CONTA", valor = "R$ ——", id = "czc" }) => {
  const am = c01(amassa);
  const W = 120, H = 160;
  const kc = batida(k);
  const imp = carimbo ? kc.imp * (k > 0 ? 1 : 0) : 0;
  const pago = carimbo === "PAGO";
  const kp = pago ? c01(k) : 0;
  // contorno: retângulo com orelha; amassado = pontos puxados pra dentro
  const N = 32;
  const per: Pt[] = [];
  for (let i = 0; i < N; i++) {
    const t = i / N;
    let p: Pt;
    if (t < 0.25) p = [mix(-W, W, t / 0.25), -H];
    else if (t < 0.5) p = [W, mix(-H, H, (t - 0.25) / 0.25)];
    else if (t < 0.75) p = [mix(W, -W, (t - 0.5) / 0.25), H];
    else p = [-W, mix(H, -H, (t - 0.75) / 0.25)];
    const enc = 1 - 0.5 * am - 0.22 * am * hs(i, 3);
    const j = am * 18 * (hs(i, 5) - 0.5);
    per.push([p[0] * enc + j, p[1] * enc * (1 - 0.12 * am) + j * 0.6]);
  }
  const contorno = am > 0.001 ? poly(per) : `M${-W} ${-H} L${W - 30} ${-H} L${W} ${-H + 30} L${W} ${H} L${-W} ${H} Z`;
  const opC = 1 - seg(am, 0.12, 0.5);
  const cid = `${id}cl`;
  return (
    <g transform={`rotate(${rot}) scale(${s}) translate(0 ${f1(imp * 6)}) scale(1 ${f1(1 - imp * 0.04)})`}>
      {pago && kp > 0.4 && <Glow id={`${id}g`} rx={250} ry={290} cor="#ffd86a" op={0.55 * seg(kp, 0.4, 0.7)} />}
      <g filter="url(#t2)">
        <path d={contorno} fill={L} opacity={0.15} transform="translate(8 10)" />
        <path d={contorno} fill={PAPEL} {...st()} />
        <clipPath id={cid}><path d={contorno} /></clipPath>
        <g clipPath={`url(#${cid})`}>
          <g opacity={f1(opC)}>
            <rect x={-W} y={-H} width={2 * W} height={70} fill="#e6dcc6" />
            <path d={`M${-W} ${-H + 70} L${W} ${-H + 70}`} stroke={L} strokeWidth={3} />
            <text x={-W + 22} y={-H + 52} fontFamily={FONTE.titulo} fontSize={50} fill={L} style={{ letterSpacing: 2 }}>{titulo}</text>
            {[[-58, 170], [-34, 130], [-10, 190]].map(([y, w], i) => <rect key={i} x={-W + 22} y={y} width={w} height={11} rx={5} fill="#c4b8a2" />)}
            <path d={`M${-W + 18} 18 L${W - 18} 18`} stroke={L} strokeWidth={2.6} strokeDasharray="10 8" opacity={0.6} />
            <text x={-W + 22} y={78} fontFamily={FONTE.titulo} fontSize={46} fill={L}>{valor}</text>
            {Array.from({ length: 26 }, (_, i) => <rect key={i} x={-W + 24 + i * 7.6} y={102} width={hs(i, 2) > 0.5 ? 4.4 : 2.2} height={38} fill={L} />)}
          </g>
          {am > 0.01 && (
            <path d={Array.from({ length: 7 }, (_, i) => `M${f1((hs(i, 1) - 0.5) * 200)} ${f1((hs(i, 2) - 0.5) * 260)} L${f1((hs(i, 3) - 0.5) * 120)} ${f1((hs(i, 4) - 0.5) * 160)} L${f1((hs(i, 6) - 0.5) * 220)} ${f1((hs(i, 7) - 0.5) * 280)}`).join(" ")}
              stroke={L} strokeWidth={2.6} fill="none" opacity={f1(0.55 * am)} strokeLinejoin="round" />
          )}
        </g>
        {am < 0.001 && <path d={`M${W - 30} ${-H} L${W - 30} ${-H + 30} L${W} ${-H + 30} Z`} fill={PAPEL2} {...st(3)} />}
        <path d={contorno} fill="none" {...st()} />
        {/* carimbo */}
        {carimbo && k > 0 && (
          <g transform={`translate(0 34) rotate(${pago ? -10 : -16}) scale(${f1(kc.s * (1 + kc.sq))} ${f1(kc.s * (1 - kc.sq))})`} opacity={f1(kc.op * 0.95 * opC)}>
            {pago ? <CarimboCz txt="PAGO" tam={74} w={214} h={112} tinta={OURO_C} ouro /> : <CarimboCz txt={carimbo} tam={48} w={246} h={88} tinta={VERM_C} seed={2} />}
          </g>
        )}
      </g>
      {/* brilho do PAGO: faixa de luz passando + cintilas */}
      {pago && kp > 0.55 && opC > 0.5 && (
        <g>
          <g clipPath={`url(#${cid})`}>
            {(() => {
              const ph = ((a * 0.45) % 1.4) - 0.2;
              const x = mix(-260, 260, ph);
              return <path d={`M${f1(x - 30)} -200 L${f1(x + 20)} -200 L${f1(x - 80)} 200 L${f1(x - 130)} 200 Z`} fill="#fffbe0" opacity={0.55} />;
            })()}
          </g>
          {[[-150, -120, 22], [148, -60, 16], [-130, 150, 14], [140, 140, 24], [10, -200, 14]].map(([x, y, r], i) => {
            const tw = 0.55 + 0.45 * Math.sin(a * 3 + i * 1.7);
            return <path key={i} d={estrela4(x, y, r * (0.7 + 0.3 * tw) * seg(kp, 0.55, 0.8))} fill={OURO_L} stroke="#c18a33" strokeWidth={2} opacity={f1(tw)} />;
          })}
        </g>
      )}
    </g>
  );
};

// ================================================================== LISTA DE ERROS (rolo que desenrola)

export type ListaErrosProps = {
  /** 0 = enrolado em cima da mesa · 1 = desenrolado até `comprimento` (chão) */
  rola?: number;
  /** itens escritos à mão (um por linha, de cima pra baixo) */
  itens?: string[];
  /** 0..1 os itens viram cintilas douradas que sobem e somem (um depois do outro) */
  apaga?: number;
  /** 0..1 risco vermelho em cima de cada item (um depois do outro) */
  risca?: number;
  comprimento?: number; larg?: number;
  a?: number; s?: number; id?: string;
};

/**
 * Rolo de papel pautado que desenrola pra baixo. Origem = meio da borda de cima da tira (ponha na BORDA DA FRENTE da mesa:
 * COZ.naMesa.lista). Com rola 0 o rolo está deitado na mesa (acima da origem); conforme `rola` sobe ele desce até `comprimento`.
 * Itens a cada 58 px (o 1º em y 52), letra de mão 42 px. Cabem ⌊(comprimento − 20)/58⌋ itens.
 */
export const ListaErros: React.FC<ListaErrosProps> = ({ rola = 1, itens = [], apaga = 0, risca = 0, comprimento = 500, larg = 280, a = 0, s = 1, id = "czl" }) => {
  const k = c01(rola);
  const r = mix(26, 15, k);
  const hw = larg / 2;
  const yRolo = mix(-r - 6, comprimento, k);
  const yFim = Math.max(0, yRolo);
  const passo = 58, y0 = 52;
  const n = Math.max(1, itens.length);
  const cid = `${id}cl`;
  const sway = Math.sin(a * 1.1) * 1.5 * k;
  return (
    <g transform={`scale(${s}) rotate(${f1(sway)} 0 0)`}>
      <g filter="url(#t2)">
        {/* pedacinho deitado na mesa (dobra) */}
        {k > 0.02 && <path d={`M${-hw + 10} -18 L${hw - 10} -18 L${hw} 0 L${-hw} 0 Z`} fill={PAPEL2} {...st(3)} />}
        {yFim > 1 && (
          <g>
            <path d={`M${-hw} 0 L${hw} 0 L${hw + 2} ${f1(yFim)} L${-hw - 2} ${f1(yFim)} Z`} fill={PAPEL} {...st()} />
            <clipPath id={cid}><rect x={-hw - 4} y={0} width={larg + 8} height={yFim} /></clipPath>
            <g clipPath={`url(#${cid})`}>
              {Array.from({ length: Math.ceil(comprimento / passo) + 1 }, (_, i) => <path key={i} d={`M${-hw + 4} ${y0 + 12 + i * passo} L${hw - 4} ${y0 + 12 + i * passo}`} stroke="#8fb4d4" strokeWidth={2.4} opacity={0.75} />)}
              <path d={`M${-hw + 34} 0 L${-hw + 34} ${comprimento + 40}`} stroke="#e07a6c" strokeWidth={2.6} opacity={0.8} />
              {itens.map((t, i) => {
                const y = y0 + i * passo;
                const d = (i / n) * 0.4, p = seg(apaga, d, d + 0.45);
                const q = seg(risca, i * 0.08, i * 0.08 + 0.3);
                const len = Math.min(larg - 70, t.length * 17 + 10);
                return (
                  <g key={i} opacity={f1(1 - c01(p * 2.2))}>
                    <text x={-hw + 46} y={y} fontFamily={FONTE.mao} fontSize={42} fill={GRAFITE}>{t}</text>
                    {q > 0 && <path d={`M${-hw + 42} ${y - 12} L${f1(-hw + 42 + len * q)} ${f1(y - 14 + 4 * q)}`} stroke={VERM_C} strokeWidth={5} strokeLinecap="round" />}
                  </g>
                );
              })}
            </g>
            <path d={`M${-hw} 0 L${hw} 0 L${hw + 2} ${f1(yFim)} L${-hw - 2} ${f1(yFim)} Z`} fill="none" {...st()} />
          </g>
        )}
        {/* o rolo */}
        <g transform={`translate(0 ${f1(yRolo)})`}>
          <rect x={-hw - 6} y={-r} width={larg + 12} height={2 * r} fill="#f3ead6" {...st()} />
          <path d={`M${-hw} ${f1(-r * 0.45)} L${hw} ${f1(-r * 0.45)} M${-hw} ${f1(r * 0.4)} L${hw} ${f1(r * 0.4)}`} stroke={L} strokeWidth={2.2} opacity={0.35} />
          <path d={`M${-hw - 6} ${f1(r * 0.2)} L${hw + 6} ${f1(r * 0.2)} L${hw + 6} ${f1(r)} L${-hw - 6} ${f1(r)} Z`} fill="#7a6c94" opacity={0.16} />
          {[-1, 1].map((l) => (
            <g key={l} transform={`translate(${l * (hw + 6)} 0)`}>
              <ellipse rx={f1(r * 0.42)} ry={f1(r)} fill={PAPEL} {...st(3.4)} />
              <path d={`M0 ${f1(-r * 0.55)} a${f1(r * 0.22)} ${f1(r * 0.55)} 0 1 1 0 ${f1(r * 1.1)} a${f1(r * 0.12)} ${f1(r * 0.3)} 0 1 1 0 ${f1(-r * 0.6)}`} fill="none" stroke={L} strokeWidth={2} opacity={0.55} />
            </g>
          ))}
        </g>
      </g>
      {/* cintilas douradas subindo */}
      {apaga > 0 && itens.map((_, i) => {
        const d = (i / n) * 0.4, p = seg(apaga, d, d + 0.45);
        if (p <= 0 || p >= 1) return null;
        const y = y0 + i * passo - 14;
        if (y > yFim) return null;
        return (
          <g key={i}>
            {Array.from({ length: 5 }, (_, j) => {
              const x = -hw + 60 + j * ((larg - 100) / 4) + Math.sin(a * 3 + j + i) * 8;
              const yy = y - p * (150 + j * 22);
              return <path key={j} d={estrela4(x, yy, 9 + (j % 2) * 6)} fill={OURO_L} stroke="#c18a33" strokeWidth={1.8} opacity={f1(sino(p))} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== RECIBO (maquininha que cospe a tira)

export type ReciboProps = {
  /** 0..1 comprimento da tira pra fora (até `comprimento`) */
  sai?: number;
  /** 0..1 X vermelho riscando (0–.5) e a tira rasgando (.55–1: o pedaço de cima cai de lado) */
  rasga?: number;
  comprimento?: number;
  titulo?: string; texto?: string;
  a?: number; s?: number; id?: string;
  /** desenha a maquininha (padrão true) */
  maquina?: boolean;
};

/**
 * Maquininha de cartão em pé que cospe uma tira de recibo pra CIMA. Origem = centro da base da maquininha (apoiada).
 * Maquininha 190×240 (fenda em y −242). Tira 168 de largura; o texto anda junto com a ponta de cima:
 * "RECIBO" a 44 px da ponta, "PECADO" (grande) a 170 px — o X e o rasgo são em volta dele.
 */
export const Recibo: React.FC<ReciboProps> = ({ sai = 1, rasga = 0, comprimento = 470, titulo = "RECIBO", texto = "PECADO", a = 0, s = 1, id = "czr", maquina = true }) => {
  const H = 240, fenda = -H - 2, hw = 84;
  const len = c01(sai) * comprimento;
  const yTop = fenda - len;
  const dT = 170, yT = yTop + dT;
  const sway = Math.sin(a * 1.4) * 1.6 * c01(sai);
  const rs = c01(rasga);
  const x1 = seg(rs, 0, 0.28), x2 = seg(rs, 0.2, 0.48);
  const tr = eo(seg(rs, 0.55, 1));
  const zig = (y: number, amp = 7) => Array.from({ length: 13 }, (_, i) => `${f1(-hw + (i * 2 * hw) / 12)} ${f1(y + (i % 2 ? -amp : amp))}`);
  const topo = zig(yTop, 6);
  const fitaD = `M${topo.join(" L")} L${hw} ${fenda + 14} L${-hw} ${fenda + 14} Z`;
  const linhaX = (xa: number, ya: number, xb: number, yb: number, t: number) => {
    const len2 = Math.hypot(xb - xa, yb - ya);
    return <path d={`M${xa} ${f1(ya)} L${xb} ${f1(yb)}`} stroke={VERM_C} strokeWidth={17} strokeLinecap="round" strokeDasharray={f1(len2)} strokeDashoffset={f1(len2 * (1 - t))} opacity={t > 0 ? 1 : 0} />;
  };
  const fita = (
    <g>
      <path d={fitaD} fill="#fffdf6" {...st()} />
      <text x={0} y={f1(yTop + 44 + 12)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={34} fill={L} style={{ letterSpacing: 3 }}>{titulo}</text>
      <path d={`M${-hw + 14} ${f1(yTop + 74)} L${hw - 14} ${f1(yTop + 74)}`} stroke={L} strokeWidth={2.6} strokeDasharray="8 7" opacity={0.6} />
      {[96, 116].map((d, i) => <rect key={d} x={-hw + 16} y={f1(yTop + d)} width={i ? 90 : 120} height={9} rx={4} fill="#c4b8a2" />)}
      <text x={0} y={f1(yT + 17)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill={L}>{texto}</text>
      {Array.from({ length: Math.max(0, Math.floor((len - 220) / 30)) }, (_, i) => (
        <rect key={i} x={-hw + 16} y={f1(yTop + 226 + i * 30)} width={i % 3 === 2 ? 70 : 128 - (i % 2) * 30} height={9} rx={4} fill="#c4b8a2" />
      ))}
      <path d={`M${-hw + 14} ${f1(yTop + 206)} L${hw - 14} ${f1(yTop + 206)}`} stroke={L} strokeWidth={2.6} strokeDasharray="8 7" opacity={0.6} />
      {/* X vermelho */}
      {linhaX(-hw + 6, yT - 58, hw - 6, yT + 52, x1)}
      {linhaX(hw - 6, yT - 58, -hw + 6, yT + 52, x2)}
    </g>
  );
  const corteD = `M-300 ${f1(yT - 400)} L300 ${f1(yT - 400)} L300 ${f1(yT + 4)} L${zig(yT + 4, 8).reverse().join(" L")} L-300 ${f1(yT + 4)} Z`;
  const baixoD = `M-300 ${f1(yT + 4)} L${zig(yT + 4, 8).join(" L")} L300 ${f1(yT + 4)} L300 ${fenda + 2} L-300 ${fenda + 2} Z`;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={6} cy={3} rx={110} ry={13} fill={L} opacity={0.16} />
      {len > 1 && (
        <g filter="url(#t2)" transform={`rotate(${f1(sway)} 0 ${fenda})`}>
          <clipPath id={`${id}cf`}><rect x={-300} y={-3000} width={600} height={3000 + fenda + 2} /></clipPath>
          <g clipPath={`url(#${id}cf)`}>
            {tr <= 0.001 ? fita : (
              <g>
                <clipPath id={`${id}cb`}><path d={baixoD} /></clipPath>
                <clipPath id={`${id}cc`}><path d={corteD} /></clipPath>
                <g clipPath={`url(#${id}cb)`}>{fita}</g>
                <g transform={`translate(${f1(-50 * tr)} ${f1(-10 * tr + 220 * tr * tr)}) rotate(${f1(-30 * tr)} ${-hw} ${f1(yT)})`} opacity={f1(1 - seg(tr, 0.7, 1))}>
                  <g clipPath={`url(#${id}cc)`}>{fita}</g>
                </g>
              </g>
            )}
          </g>
        </g>
      )}
      {maquina && (
        <g filter="url(#t2)">
          <rect x={-95} y={-H} width={190} height={H} rx={28} fill="#3f6170" {...st()} />
          <path d={`M-88 ${-H + 10} L88 ${-H + 10}`} stroke="#1f2f38" strokeWidth={7} strokeLinecap="round" />
          <rect x={-70} y={-H + 28} width={140} height={74} rx={10} fill="#bfe3c8" {...st(3.4)} />
          <path d={`M-54 ${-H + 52} L20 ${-H + 52} M-54 ${-H + 74} L-4 ${-H + 74}`} stroke="#5f8a6a" strokeWidth={6} strokeLinecap="round" />
          {Array.from({ length: 12 }, (_, i) => {
            const c = i % 3, l = Math.floor(i / 3);
            const fill = l === 3 ? ["#e0685a", "#f3c34a", "#7fbf7a"][c] : "#eee7d8";
            return <rect key={i} x={-62 + c * 44} y={-H + 116 + l * 28} width={36} height={21} rx={7} fill={fill} {...st(2.6)} />;
          })}
          <path d={`M60 ${-H + 14} L60 -12`} stroke="#ffffff" strokeWidth={5} opacity={0.25} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// ================================================================== ENVELOPE DE COBRANÇA (imaginação)

export type EnvelopeCobrancaProps = {
  /** 0..1 X vermelho (dois riscos) */
  x?: number;
  /** 0..1 murcha (achata, desbota e cai) */
  murcha?: number;
  /** remetente, ex.: "DEUS" → "DE: DEUS" no canto */
  de?: string;
  texto?: string;
  a?: number; s?: number; id?: string;
};

/** Envelope ENORME de cobrança (o que a pessoa imagina). Origem = centro. 560×360. Flutua com `a`. */
export const EnvelopeCobranca: React.FC<EnvelopeCobrancaProps> = ({ x = 0, murcha = 0, de, texto = "COBRANÇA", a = 0, s = 1, id = "cze" }) => {
  const m = eo(c01(murcha));
  const W = 280, H = 180;
  const bob = Math.sin(a * 1.6) * 10 * (1 - m), rr = Math.sin(a * 1.1) * 2 * (1 - m);
  const xa = seg(x, 0, 0.5), xb = seg(x, 0.4, 0.9);
  const risco = (x0: number, y0: number, x1: number, y1: number, t: number) => {
    const l = Math.hypot(x1 - x0, y1 - y0);
    return (
      <g opacity={t > 0 ? 1 : 0}>
        <path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={L} strokeWidth={36} strokeLinecap="round" strokeDasharray={f1(l)} strokeDashoffset={f1(l * (1 - t))} />
        <path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={VERM_C} strokeWidth={28} strokeLinecap="round" strokeDasharray={f1(l)} strokeDashoffset={f1(l * (1 - t))} />
      </g>
    );
  };
  const borda = Array.from({ length: 30 }, (_, i) => {
    const t = i / 30, per = 2 * (2 * W + 2 * H), d = t * per;
    let px: number, py: number, ang: number;
    if (d < 2 * W) { px = -W + d; py = -H; ang = 0; } else if (d < 2 * W + 2 * H) { px = W; py = -H + (d - 2 * W); ang = 90; } else if (d < 4 * W + 2 * H) { px = W - (d - 2 * W - 2 * H); py = H; ang = 0; } else { px = -W; py = H - (d - 4 * W - 2 * H); ang = 90; }
    return <path key={i} d="M-14 -9 L6 -9 L14 9 L-6 9 Z" transform={`translate(${f1(px)} ${f1(py)}) rotate(${ang})`} fill={i % 2 ? VERM_C : "#3f6fa8"} />;
  });
  return (
    <g transform={`translate(0 ${f1(bob + m * 160)}) rotate(${f1(rr + m * 12)}) scale(${s}) scale(${f1(1 - 0.2 * m)} ${f1(1 - 0.55 * m)})`}>
      <g filter="url(#t2)">
        <clipPath id={`${id}cl`}><rect x={-W} y={-H} width={2 * W} height={2 * H} rx={14} /></clipPath>
        <rect x={-W} y={-H} width={2 * W} height={2 * H} rx={14} fill="#f6eedc" />
        <g clipPath={`url(#${id}cl)`}>
          {borda}
          <rect x={-W + 18} y={-H + 18} width={2 * W - 36} height={2 * H - 36} rx={6} fill="#f6eedc" />
          <path d={`M${-W} ${-H} L0 ${-H * 0.05} L${W} ${-H}`} fill="#ebdfc4" {...st(3.4)} />
          <rect x={-W} y={-H} width={2 * W} height={2 * H} fill="#8d8aa0" opacity={f1(0.45 * m)} />
        </g>
        <rect x={-W} y={-H} width={2 * W} height={2 * H} rx={14} fill="none" {...st(5)} />
        {/* selo de cera */}
        <circle cx={0} cy={f1(-H * 0.05)} r={30} fill="#b8322a" {...st(3.4)} />
        <text x={0} y={f1(-H * 0.05 + 14)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill="#ffe3d6">!</text>
        {/* selo postal */}
        <g transform={`translate(${W - 66} ${-H + 58}) rotate(6)`}>
          <rect x={-36} y={-42} width={72} height={84} fill="#f2c4b4" stroke={L} strokeWidth={3} strokeDasharray="6 4" />
          <rect x={-26} y={-32} width={52} height={64} fill="#e0685a" {...st(2.6)} />
          <path d="M-12 10 L0 -14 L12 10 Z" fill="#ffe3d6" />
        </g>
        {de && <text x={-W + 40} y={-H + 64} fontFamily={FONTE.titulo} fontSize={36} fill={L}>{`DE: ${de}`}</text>}
        <text x={0} y={128} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={92} fill={VERM_C} stroke={L} strokeWidth={4} paintOrder="stroke" style={{ letterSpacing: 3 }}>{texto}</text>
        {m > 0.05 && <path d={`M${-W + 40} -40 q60 20 120 -6 M60 -60 q50 30 110 10 M-200 60 q40 -16 90 4`} stroke={L} strokeWidth={3} fill="none" opacity={f1(0.6 * m)} strokeLinecap="round" />}
      </g>
      {risco(-W + 30, -H + 20, W - 30, H - 20, xa)}
      {risco(W - 30, -H + 20, -W + 30, H - 20, xb)}
    </g>
  );
};

// ================================================================== CENÁRIO: COZINHA DE MADRUGADA

/** piso de lajotas xadrez em perspectiva */
const Piso: React.FC = () => {
  const y0 = COZ.chao, vpY = 900;
  const ys: number[] = [y0];
  for (let n = 1; n < 7; n++) ys.push(vpY + (y0 - vpY) / (1 - n * 0.15));
  const X = (xi: number, y: number) => 540 + xi * ((y - vpY) / (y0 - vpY));
  const cel: React.ReactNode[] = [];
  for (let r = 0; r < ys.length - 1; r++) {
    for (let c = -14; c < 14; c++) {
      const xa = c * 84, xb = (c + 1) * 84;
      const p: Pt[] = [[X(xa, ys[r]), ys[r]], [X(xb, ys[r]), ys[r]], [X(xb, ys[r + 1]), ys[r + 1]], [X(xa, ys[r + 1]), ys[r + 1]]];
      cel.push(<path key={`${r}_${c}`} d={poly(p)} fill={(r + c) % 2 === 0 ? "#e9dcc2" : "#c97f5f"} />);
    }
  }
  return (
    <g>
      <rect x={-220} y={y0} width={1520} height={2140 - y0} fill="#e9dcc2" />
      {cel}
      <path d={Array.from({ length: 29 }, (_, i) => { const xi = (i - 14) * 84; return `M${f1(X(xi, y0))} ${y0} L${f1(X(xi, 2140))} 2140`; }).join(" ") + ys.map((y) => ` M-220 ${f1(y)} L1300 ${f1(y)}`).join("")} stroke={L} strokeWidth={2.4} opacity={0.35} />
    </g>
  );
};

/** parede: tinta em cima, azulejo embaixo com faixa decorada */
const Parede: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <rect x={-220} y={-220} width={1520} height={1660} fill="#eedcac" />
    {/* teto + sanca */}
    <rect x={-220} y={-220} width={1520} height={360} fill="#e6dccb" />
    <rect x={-220} y={138} width={1520} height={22} fill="#f6eedc" {...st(3.4)} />
    <path d="M-220 166 L1300 166" stroke={L} strokeWidth={2} opacity={0.25} />
    {/* azulejos */}
    <defs>
      <pattern id={`${id}az`} x={-220} y={664} width={64} height={64} patternUnits="userSpaceOnUse">
        <rect width={64} height={64} fill="#f1efe4" />
        <path d="M0 0.5 L64 0.5 M0.5 0 L0.5 64" stroke="#b9b3a2" strokeWidth={2.4} />
        <path d="M8 8 L18 8 M8 8 L8 18" stroke="#ffffff" strokeWidth={3} opacity={0.8} strokeLinecap="round" />
      </pattern>
    </defs>
    <rect x={-220} y={664} width={1520} height={COZ.chao - 664} fill={`url(#${id}az)`} />
    {/* faixa de azulejo português */}
    <rect x={-220} y={600} width={1520} height={64} fill="#f4f2ea" />
    {Array.from({ length: 24 }, (_, i) => {
      const x = -220 + i * 64 + 32, y = 632;
      return (
        <g key={i}>
          <rect x={x - 32} y={600} width={64} height={64} fill="none" stroke="#b9b3a2" strokeWidth={2.4} />
          <circle cx={x} cy={y} r={9} fill="#4f78a8" />
          {[0, 90, 180, 270].map((g) => <ellipse key={g} cx={x} cy={y - 18} rx={6} ry={10} fill="#6f97c4" transform={`rotate(${g} ${x} ${y})`} />)}
          {[45, 135, 225, 315].map((g) => <circle key={g} cx={x} cy={y - 26} r={3.4} fill="#4f78a8" transform={`rotate(${g} ${x} ${y})`} />)}
          <path d={`M${x - 32} 600 l8 0 l-8 8 Z M${x + 32} 600 l-8 0 l8 8 Z M${x - 32} 664 l8 0 l-8 -8 Z M${x + 32} 664 l-8 0 l8 -8 Z`} fill="#4f78a8" />
        </g>
      );
    })}
    <path d="M-220 600 L1300 600 M-220 664 L1300 664" stroke={L} strokeWidth={3} opacity={0.6} />
    {/* rodapé */}
    <rect x={-220} y={COZ.chao - 26} width={1520} height={26} fill="#c9b79a" {...st(3)} />
  </g>
);

/** geladeira retrô verde-água (esquerda) com ímãs e um bilhete "pagar" */
const Geladeira: React.FC = () => {
  const { x0, x1, topo } = COZ.geladeira;
  return (
    <g>
      <path d={`M${x0} ${COZ.chao} L${x0} ${topo + 50} Q${x0} ${topo} ${x0 + 50} ${topo} L${x1 - 50} ${topo} Q${x1} ${topo} ${x1} ${topo + 50} L${x1} ${COZ.chao} Z`} fill="#9cc7b8" {...st()} />
      <path d={`M${x1 - 34} ${topo + 30} L${x1 - 34} ${COZ.chao - 20}`} stroke="#ffffff" strokeWidth={10} opacity={0.3} strokeLinecap="round" />
      <path d={`M${x0} ${topo + 200} L${x1} ${topo + 200}`} {...st()} />
      <path d={`M${x0} ${COZ.chao - 40} L${x1} ${COZ.chao - 40}`} {...st(3)} />
      {/* puxadores */}
      <rect x={x1 - 30} y={topo + 70} width={16} height={90} rx={8} fill="#d9dde0" {...st(3.4)} />
      <rect x={x1 - 30} y={topo + 240} width={16} height={190} rx={8} fill="#d9dde0" {...st(3.4)} />
      {/* logo */}
      <rect x={x0 + 60} y={topo + 26} width={80} height={20} rx={8} fill="#d9dde0" {...st(2.6)} />
      {/* ímãs: coração, estrela, bilhete */}
      <path d={coracao(x0 + 120, topo + 290, 16)} fill="#e0685a" {...st(3)} />
      <path d={estrela4(x0 + 80, topo + 470, 18)} fill="#f3c34a" {...st(3)} />
      <g transform={`translate(${x0 + 120} ${topo + 380}) rotate(-6)`}>
        <rect x={-54} y={-40} width={108} height={84} fill="#fff3a8" {...st(3)} />
        <circle cx={0} cy={-40} r={8} fill="#5f86b5" {...st(2.4)} />
        <text x={0} y={14} textAnchor="middle" fontFamily={FONTE.mao} fontSize={32} fill={GRAFITE}>pagar</text>
      </g>
      {/* fruteira em cima */}
      <g transform={`translate(${x0 + 120} ${topo})`}>
        <path d="M-40 -60 C-40 -84 -10 -96 4 -80 C22 -100 46 -80 34 -58 Z" fill="#f3d36a" {...st(3)} />
        <circle cx={-22} cy={-60} r={20} fill="#e0685a" {...st(3)} />
        <path d="M-56 -46 L56 -46 L44 -2 Q0 4 -44 -2 Z" fill="#c99a5c" {...st(3.4)} />
        <path d="M-50 -30 L50 -30" stroke={L} strokeWidth={2.4} opacity={0.5} />
      </g>
    </g>
  );
};

/** armário aéreo, varal de utensílios, bancada com pia e torneira */
const Armarios: React.FC = () => (
  <g>
    {/* armário aéreo */}
    <rect x={-90} y={228} width={540} height={20} rx={4} fill={MAD3} {...st()} />
    <rect x={-80} y={244} width={520} height={318} fill={MAD} {...st()} />
    {[[-70, 160], [96, 168], [270, 160]].map(([x, w], i) => (
      <g key={i}>
        <rect x={x} y={256} width={w} height={294} rx={6} fill="#c08a5c" {...st(3.4)} />
        <rect x={x + 18} y={276} width={w - 36} height={254} rx={4} fill="none" stroke={L} strokeWidth={2.4} opacity={0.5} />
        <circle cx={i === 1 ? x + 22 : x + w - 22} cy={500} r={8} fill="#d9b25a" {...st(2.6)} />
      </g>
    ))}
    {/* varal de utensílios */}
    <path d="M170 700 L340 700" stroke={L} strokeWidth={9} strokeLinecap="round" />
    <path d="M170 700 L340 700" stroke="#c9c3b5" strokeWidth={4} strokeLinecap="round" />
    <g>
      <path d="M200 700 L200 772" stroke={L} strokeWidth={7} strokeLinecap="round" /><path d="M200 700 L200 772" stroke="#c9c3b5" strokeWidth={3} strokeLinecap="round" />
      <path d="M182 770 Q200 806 218 770 Z" fill="#c9c3b5" {...st(3)} />
      <path d="M250 700 L250 760" stroke={L} strokeWidth={8} strokeLinecap="round" /><path d="M250 700 L250 760" stroke={MAD3} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={250} cy={782} rx={13} ry={24} fill={MAD3} {...st(3)} />
      <path d="M300 700 L300 740" stroke={L} strokeWidth={6} strokeLinecap="round" />
      <path d="M300 740 C282 760 284 800 300 806 C316 800 318 760 300 740 Z M300 740 C292 764 294 796 300 806 M300 740 C308 764 306 796 300 806" fill="none" {...st(2.6)} />
    </g>
    {/* bancada */}
    <rect x={150} y={1010} width={320} height={COZ.chao - 1010} fill="#e7d6b8" {...st()} />
    <rect x={164} y={1046} width={140} height={340} rx={6} fill="#f0e2c6" {...st(3)} />
    <rect x={314} y={1046} width={140} height={340} rx={6} fill="#f0e2c6" {...st(3)} />
    <rect x={140} y={990} width={340} height={26} rx={6} fill="#a9b3b8" {...st()} />
    {/* torneira */}
    <path d="M228 992 L228 920 Q228 896 252 896 Q276 896 276 920 L276 934" fill="none" stroke={L} strokeWidth={16} strokeLinecap="round" />
    <path d="M228 992 L228 920 Q228 896 252 896 Q276 896 276 920 L276 934" fill="none" stroke="#d9dde0" strokeWidth={8} strokeLinecap="round" />
    <rect x={208} y={964} width={18} height={12} rx={4} fill="#d9dde0" {...st(2.6)} />
    {/* tábua de carne encostada */}
    <path d="M312 990 L320 880 Q340 862 360 880 L368 990 Z" fill={MAD3} {...st(3.4)} />
    <circle cx={340} cy={894} r={6} fill="#6e4630" />
  </g>
);

/** fogão branco + chaleira vermelha (direita, embaixo da janela) */
const Fogao: React.FC = () => (
  <g>
    <rect x={790} y={1012} width={330} height={COZ.chao - 1012} fill="#f2efe8" {...st()} />
    <rect x={810} y={1080} width={290} height={300} rx={10} fill="#e3dfd5" {...st(3)} />
    <rect x={850} y={1100} width={210} height={70} rx={8} fill="#3d3f4c" {...st(3)} />
    <rect x={780} y={990} width={350} height={26} rx={5} fill="#d6d1c6" {...st()} />
    {[830, 880, 930, 980].map((x) => <circle key={x} cx={x} cy={1046} r={11} fill="#3d3f4c" {...st(2.6)} />)}
    {/* chaleira */}
    <g transform="translate(940 990)">
      <path d="M-40 -6 C-50 -60 50 -60 40 -6 Z" fill="#d0533f" {...st()} />
      <path d="M-38 -24 C-60 -30 -72 -44 -76 -58 L-66 -60 C-60 -46 -50 -38 -40 -36" fill="#d0533f" {...st(3.4)} />
      <path d="M-26 -46 C-24 -86 24 -86 26 -46" fill="none" stroke={L} strokeWidth={11} strokeLinecap="round" />
      <path d="M-26 -46 C-24 -86 24 -86 26 -46" fill="none" stroke="#3d3f4c" strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={0} cy={-46} rx={14} ry={5} fill="#b8432e" {...st(2.6)} />
      <path d="M18 -36 q8 10 8 24" stroke="#ffffff" strokeWidth={5} opacity={0.4} fill="none" strokeLinecap="round" />
    </g>
  </g>
);

/** vista da janela: céu, lua, casa da vizinha com UMA janela (acende), rua */
const Rua: React.FC<{ a: number; vizinhaLuz: number; vizinha?: React.ReactNode; naRua?: React.ReactNode; amanhecer: number; id: string }> = ({ a, vizinhaLuz, vizinha, naRua, amanhecer, id }) => {
  const J = COZ.janela, V = COZ.vizinha;
  const am = c01(amanhecer), vl = c01(vizinhaLuz);
  const cN = (n: string, d: string) => cor(n, d, am);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}ceu`} x1={0} y1={J.y} x2={0} y2={J.y + J.h} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor={cN("#1b2350", "#9fc2dc")} />
          <stop offset={0.6} stopColor={cN("#2f3c76", "#f3d2b4")} />
          <stop offset={1} stopColor={cN("#4a5a96", "#fde3a8")} />
        </linearGradient>
      </defs>
      <rect x={J.x - 10} y={J.y - 10} width={J.w + 20} height={J.h + 20} fill={`url(#${id}ceu)`} />
      <g opacity={f1(1 - am)}>
        {Array.from({ length: 14 }, (_, i) => {
          const x = J.x + hs(i, 1) * J.w, y = J.y + hs(i, 2) * 170, r = 2 + hs(i, 3) * 7;
          const tw = 0.5 + 0.5 * Math.abs(Math.sin(a * (0.9 + hs(i, 4) * 1.4) + i));
          return r > 6.4 ? <path key={i} d={estrela4(x, y, r * 1.3)} fill="#fdf3cf" opacity={f1(tw)} /> : <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r * 0.4)} fill="#fdf3cf" opacity={f1(tw)} />;
        })}
        <Lua2 x={748} y={452} r={30} />
      </g>
      <g filter="url(#t2)">
        {/* telhados longe */}
        <path d={`M${J.x - 20} 660 L700 640 L720 640 L728 620 L760 620 L770 610 L800 610 L820 560 L840 600 L1040 600 L1040 ${J.y + J.h + 20} L${J.x - 20} ${J.y + J.h + 20} Z`} fill={cN("#28305e", "#a9b3c9")} stroke={cN("#1d2448", "#8a8fa8")} strokeWidth={2.6} />
        {/* árvore */}
        <path d="M708 880 L712 700 L722 700 L726 880 Z" fill={cN("#2a2c48", "#7a5a48")} />
        <Massa cs={[[716, 640, 48], [690, 680, 36], [744, 676, 38], [716, 700, 30]]} fill={cN("#2d4560", "#7da05c")} sw={2.6} linha={cN("#1d2448", L)} />
        {/* casa da vizinha */}
        <path d="M770 900 L770 606 L1060 606 L1060 900 Z" fill={cN("#4a5487", "#e2d0ae")} stroke={cN("#1d2448", L)} strokeWidth={3} />
        <path d="M748 612 L912 528 L1080 612 Z" fill={cN("#5b3e5c", "#b9614a")} stroke={cN("#1d2448", L)} strokeWidth={3} strokeLinejoin="round" />
        <path d="M770 650 L1060 650" stroke={cN("#1d2448", L)} strokeWidth={2} opacity={0.3} />
        {/* muro */}
        <path d="M680 838 L1040 838 L1040 900 L680 900 Z" fill={cN("#39416f", "#d8c9b0")} stroke={cN("#1d2448", L)} strokeWidth={3} />
        <path d="M680 852 L1040 852" stroke={cN("#5c6597", "#efe4cc")} strokeWidth={5} />
        <path d={Array.from({ length: 9 }, (_, i) => `M${700 + i * 40} 856 L${700 + i * 40} 898`).join(" ")} stroke={cN("#1d2448", L)} strokeWidth={2} opacity={0.4} />
      </g>
      {/* a janela da vizinha (vidro, luz, slot) */}
      <g>
        <clipPath id={`${id}vz`}><rect x={V.x} y={V.y} width={V.w} height={V.h} /></clipPath>
        <rect x={V.x} y={V.y} width={V.w} height={V.h} fill={cor("#232a52", "#f2cf8e", vl)} />
        <g clipPath={`url(#${id}vz)`}>
          {vl > 0.01 && (
            <g opacity={f1(vl)}>
              <rect x={V.x} y={V.mesa - 6} width={V.w} height={V.y + V.h - V.mesa + 6} fill="#e7b877" />
              <path d={`M${V.x + V.w / 2} ${V.y} L${V.x + V.w / 2} ${V.y + 22}`} stroke={L} strokeWidth={2.4} />
              <path d={`M${V.x + V.w / 2 - 16} ${V.y + 34} Q${V.x + V.w / 2} ${V.y + 16} ${V.x + V.w / 2 + 16} ${V.y + 34} Z`} fill="#d9604a" stroke={L} strokeWidth={2.4} />
              <Glow id={`${id}vzl`} cx={V.x + V.w / 2} cy={V.y + 40} rx={110} ry={90} cor="#fff3c4" op={0.7} />
            </g>
          )}
          {vizinha}
          {/* mesinha dela e cortininhas */}
          <rect x={V.x - 4} y={V.mesa} width={V.w + 8} height={V.y + V.h - V.mesa + 6} fill={cor("#2c3260", "#f3dcc0", vl)} stroke={L} strokeWidth={2.4} />
          <path d={`M${V.x} ${V.mesa + 10} L${V.x + V.w} ${V.mesa + 10}`} stroke={cor("#3a3f6e", "#d9574b", vl)} strokeWidth={5} />
          {[-1, 1].map((l) => {
            const xe = l < 0 ? V.x : V.x + V.w;
            return <path key={l} d={`M${xe} ${V.y - 2} L${xe - l * 40} ${V.y - 2} C${xe - l * 28} ${V.y + 40} ${xe - l * 12} ${V.y + 70} ${xe - l * 8} ${V.y + V.h + 2} L${xe} ${V.y + V.h + 2} Z`} fill={cor("#6c4a6a", "#f0a08a", 0.3 + 0.7 * vl)} stroke={L} strokeWidth={2.4} />;
          })}
          <path d={`M${V.x + 20} ${V.y + 60} L${V.x + 50} ${V.y + 20}`} stroke="#ffffff" strokeWidth={5} opacity={f1(0.15 * (1 - vl))} strokeLinecap="round" />
        </g>
        <rect x={V.x - 7} y={V.y - 7} width={V.w + 14} height={V.h + 14} fill="none" stroke={cor("#8a90b4", "#efe4cc", 0.3 + 0.5 * vl)} strokeWidth={10} />
        <rect x={V.x - 12} y={V.y - 12} width={V.w + 24} height={V.h + 24} fill="none" stroke={cN("#1d2448", L)} strokeWidth={2.6} />
        <rect x={V.x - 16} y={V.y + V.h + 8} width={V.w + 32} height={12} rx={3} fill={cor("#7a80a8", "#efe4cc", 0.3 + 0.5 * vl)} stroke={cN("#1d2448", L)} strokeWidth={2.4} />
        {vl > 0.01 && (
          <g style={{ mixBlendMode: "screen" }}>
            <Glow id={`${id}vzg`} cx={V.x + V.w / 2} cy={V.y + V.h / 2} rx={170} ry={150} cor="#ffc766" op={0.5 * vl} />
            <ellipse cx={V.x + V.w / 2} cy={850} rx={120} ry={26} fill="#ffcf7a" opacity={f1(0.3 * vl)} filter="url(#bri2)" />
          </g>
        )}
      </g>
      {naRua}
    </g>
  );
};

/** lâmpada pendente (objeto). Gira um pouquinho em volta do teto. */
const Lampada: React.FC<{ acesa: number; giro: number }> = ({ acesa, giro }) => {
  const [lx, ly] = COZ.lampada.teto;
  return (
    <g transform={`rotate(${f1(giro)} ${lx} ${ly})`}>
      <rect x={lx - 26} y={ly - 6} width={52} height={14} rx={5} fill="#f6eedc" {...st(3)} />
      <path d={`M${lx} ${ly + 8} L${lx} 398`} stroke={L} strokeWidth={4} />
      <rect x={lx - 13} y={388} width={26} height={22} rx={4} fill="#c9a55a" {...st(3)} />
      <path d={`M${lx} 402 C${lx - 44} 402 ${lx - 74} 424 ${lx - 80} 470 L${lx + 80} 470 C${lx + 74} 424 ${lx + 44} 402 ${lx} 402 Z`} fill="#d9604a" {...st()} />
      <path d={`M${lx - 46} 430 Q${lx - 30} 414 ${lx - 10} 410`} stroke="#f6a58c" strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={lx} cy={470} rx={80} ry={10} fill="#f6efe0" {...st(3.4)} />
      <circle cx={lx} cy={478} r={14} fill={cor("#e9e4d6", "#fff6cc", acesa)} {...st(3)} />
    </g>
  );
};

/** janela (moldura, bandeira, folha que abre, peitoril com vasinhos, cortinas) */
const JanelaMoldura: React.FC<{ a: number; aberta: number }> = ({ a, aberta }) => {
  const J = COZ.janela, ab = c01(aberta);
  const x0 = J.x, x1 = J.x + J.w, y0 = J.y, y1 = J.y + J.h, yb = J.bandeira;
  const xl = mix(x0, x1 - 60, ab);
  const sway = Math.sin(a * 0.8) * 5;
  const cortina = (l: -1 | 1) => {
    const xe = l < 0 ? x0 - 40 : x1 + 40;
    const xi = xe - l * 80, ya = 700, yb2 = 790;
    const d = `M${xe + l * 20} 352 L${xi} 352 C${xi + l * 6} 500 ${xe - l * 10 + sway} 640 ${xe - l * 2} ${ya} C${xe - l * 12} ${ya + 40} ${xe - l * 34} ${yb2 - 30} ${xe - l * 44} ${yb2} Q${xe + l * 2} ${yb2 + 12} ${xe + l * 34} ${yb2 - 4} C${xe + l * 30} ${ya + 40} ${xe + l * 26} ${ya + 10} ${xe + l * 24} ${ya} C${xe + l * 26} 560 ${xe + l * 22} 420 ${xe + l * 20} 352 Z`;
    return (
      <g key={l}>
        <path d={d} fill="#e9a08e" {...st()} />
        <path d={`M${xi + l * 26} 366 C${xi + l * 30} 500 ${xe - l * 4} 620 ${xe + l * 4} ${ya - 8} M${xe + l * 8} 366 C${xe + l * 10} 520 ${xe + l * 12} 640 ${xe + l * 12} ${ya - 6}`} stroke={L} strokeWidth={2.6} fill="none" opacity={0.38} />
        <path d={`M${xe - l * 14} ${ya - 6} Q${xe + l * 10} ${ya + 10} ${xe + l * 34} ${ya - 2}`} stroke="#e8c27a" strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d={`M${xe - l * 14} ${ya - 6} Q${xe + l * 10} ${ya + 10} ${xe + l * 34} ${ya - 2}`} stroke={L} strokeWidth={2.4} fill="none" opacity={0.6} />
      </g>
    );
  };
  return (
    <g>
      {/* moldura */}
      <path d={`M${x0 - 22} ${y0 - 22} L${x1 + 22} ${y0 - 22} L${x1 + 22} ${y1 + 22} L${x0 - 22} ${y1 + 22} Z M${x0} ${y0} L${x0} ${y1} L${x1} ${y1} L${x1} ${y0} Z`} fill="#f4ecdb" fillRule="evenodd" {...st()} />
      {/* bandeira (basculante) */}
      <rect x={x0} y={yb - 6} width={J.w} height={14} fill="#f4ecdb" {...st(3)} />
      <path d={`M${x0 + J.w / 2} ${y0} L${x0 + J.w / 2} ${yb - 6}`} stroke="#f4ecdb" strokeWidth={10} />
      <path d={`M${x0 + J.w / 2} ${y0} L${x0 + J.w / 2} ${yb - 6}`} stroke={L} strokeWidth={2.4} opacity={0.5} />
      {/* folha grande (abre pra fora, dobradiça à direita) */}
      <path d={`M${f1(xl)} ${f1(yb + 8 - 14 * ab)} L${x1} ${yb + 8} L${x1} ${y1} L${f1(xl)} ${f1(y1 + 14 * ab)} Z`} fill="none" stroke="#f4ecdb" strokeWidth={14} strokeLinejoin="round" />
      <path d={`M${f1(xl - 7)} ${f1(yb + 1 - 14 * ab)} L${x1} ${yb + 1} M${f1(xl - 7)} ${f1(y1 + 7 + 14 * ab)} L${x1} ${y1 + 7} M${f1(xl - 7)} ${f1(yb + 1 - 14 * ab)} L${f1(xl - 7)} ${f1(y1 + 7 + 14 * ab)} M${f1(xl + 7)} ${f1(yb + 15 - 14 * ab)} L${f1(xl + 7)} ${f1(y1 - 7 + 14 * ab)}`} stroke={L} strokeWidth={2.6} opacity={0.7} />
      <circle cx={f1(xl + 18)} cy={f1((yb + y1) / 2)} r={6} fill="#d9b25a" stroke={L} strokeWidth={2.4} />
      <path d={`M${x0} ${y0} L${x1} ${y0} L${x1} ${y1} L${x0} ${y1} Z`} fill="none" stroke={L} strokeWidth={3} />
      {/* peitoril + vasinhos */}
      <rect x={x0 - 44} y={y1 + 18} width={J.w + 88} height={26} rx={6} fill="#e6d6b6" {...st()} />
      <g transform={`translate(${x0 + 30} ${y1 + 18})`}>
        <path d="M-22 0 L-18 -34 L18 -34 L22 0 Z" fill="#c97b63" {...st(3)} />
        {[-16, -6, 6, 16].map((dx, i) => <ellipse key={i} cx={dx} cy={-50 - (i % 2) * 10} rx={9} ry={15} fill={i % 2 ? "#8fb06c" : "#6f9a5c"} stroke={L} strokeWidth={2.6} transform={`rotate(${dx * 1.6} ${dx} ${-50 - (i % 2) * 10})`} />)}
      </g>
      <g transform={`translate(${x1 - 26} ${y1 + 18})`}>
        <path d="M-18 0 L-15 -26 L15 -26 L18 0 Z" fill="#5f86b5" {...st(3)} />
        <path d="M0 -26 C-14 -26 -14 -66 0 -70 C14 -66 14 -26 0 -26 Z" fill="#7da05c" {...st(3)} />
        <circle cx={0} cy={-72} r={5} fill="#f08a6b" stroke={L} strokeWidth={2} />
      </g>
      {/* cortinas + bandô */}
      {cortina(-1)}{cortina(1)}
      <path d={`M${x0 - 70} 326 L${x1 + 70} 326 L${x1 + 70} 368 ${Array.from({ length: 8 }, (_, i) => { const xa = x1 + 70 - ((i + 1) * (J.w + 140)) / 8, xm = xa + (J.w + 140) / 16; return `Q${f1(xm)} 398 ${f1(xa)} 368`; }).join(" ")} Z`} fill="#f2b8a8" {...st()} />
      <path d={`M${x0 - 60} 346 L${x1 + 60} 346`} stroke={L} strokeWidth={2.4} opacity={0.4} strokeDasharray="10 7" />
      <path d={`M${x0 - 100} 320 L${x1 + 100} 320`} stroke={L} strokeWidth={13} strokeLinecap="round" />
      <path d={`M${x0 - 100} 320 L${x1 + 100} 320`} stroke="#c9a55a" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

export type CozinhaProps = {
  /** tempo (s): cortina, lâmpada balançando, poeira na luz, estrelas */
  a?: number;
  /** 0 = madrugada azul fria · 1 = quente dourada */
  luz?: number;
  /** 0..1 lâmpada acesa (padrão 0,3 + 0,7·luz) */
  lampada?: number;
  /** 0..1 janela da vizinha acesa */
  vizinhaLuz?: number;
  /** quem aparece na janela da vizinha (coordenadas de TELA; recortado no vidro dela; ver COZ.vizinha) */
  vizinha?: React.ReactNode;
  /** coisas na rua, entre a casa da vizinha e o vidro (ex.: o aviãozinho do lado de fora) */
  naRua?: React.ReactNode;
  /** 0..1 céu da janela clareando (padrão 0 = noite) */
  amanhecer?: number;
  /** 0..1 a folha grande da janela abre pra fora */
  janelaAberta?: number;
  /** relógio de parede */
  hora?: number; min?: number;
  /** "fundo" (cenário), "luz" (só cone da lâmpada, luar e poeira — pôr por cima dos personagens) ou "tudo" */
  parte?: "tudo" | "fundo" | "luz";
  id?: string;
};

/**
 * Cozinha simples à noite, de frente (1080×1920 + sangria). Esquerda: geladeira retrô, armário aéreo, bancada com pia;
 * centro: lâmpada pendente sobre a mesa; direita: fogão + janela grande (vê-se a casa da vizinha com UMA janela que acende)
 * e o relógio em cima. A mesa e o Carneiro NÃO estão aqui (MesaCozinha / CarneiroNaMesa). Ver COZ.
 */
export const CozinhaMadrugada: React.FC<CozinhaProps> = ({
  a = 0, luz = 0, lampada, vizinhaLuz = 0, vizinha, naRua, amanhecer = 0, janelaAberta = 0, hora = 3, min = 0, parte = "tudo", id = "cz",
}) => {
  const lz = c01(luz);
  const lp = c01(lampada ?? 0.3 + 0.7 * lz);
  const giro = Math.sin(a * 0.9) * 1.2;
  const fid = `${id}T`;
  const J = COZ.janela;
  const fundo = parte !== "luz" && (
    <g>
      <defs><FiltroCz id={fid} luz={lz} /></defs>
      <Tinto id={fid}>
        <Parede id={id} />
        <Piso />
        <Geladeira />
        <Armarios />
        <Fogao />
        <g transform={`translate(${COZ.relogio.c[0]} ${COZ.relogio.c[1]})`}><RelogioDesenho hora={hora} min={min} r={COZ.relogio.r} /></g>
      </Tinto>
      {/* lá fora (não é tingido pela luz de dentro) */}
      <g>
        <clipPath id={`${id}jv`}><rect x={J.x} y={J.y} width={J.w} height={J.h} /></clipPath>
        <g clipPath={`url(#${id}jv)`}>
          <Rua a={a} vizinhaLuz={vizinhaLuz} vizinha={vizinha} naRua={naRua} amanhecer={amanhecer} id={id} />
          {/* reflexo no vidro (só na parte fechada) */}
          <g opacity={f1(0.14 * (1 - c01(janelaAberta)))}>
            <path d={`M${J.x + 200} ${J.y + 150} L${J.x + 290} ${J.y + 40} M${J.x + 240} ${J.y + 200} L${J.x + 320} ${J.y + 100} M${J.x + 250} ${J.y + 460} L${J.x + 320} ${J.y + 370}`} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" />
          </g>
          <rect x={J.x} y={J.y} width={J.w} height={J.h} fill="#9fb4ff" opacity={f1(0.06 + 0.06 * (1 - lz))} />
        </g>
      </g>
      <Tinto id={fid}>
        <JanelaMoldura a={a} aberta={janelaAberta} />
        <Lampada acesa={lp} giro={giro} />
      </Tinto>
    </g>
  );
  const [bx, by] = COZ.lampada.lamp;
  const luzEl = parte !== "fundo" && (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <linearGradient id={`${id}cone`} x1={0} y1={470} x2={0} y2={1220} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#ffe3a0" stopOpacity={0.55} />
          <stop offset={1} stopColor="#ffd98a" stopOpacity={0.04} />
        </linearGradient>
        <linearGradient id={`${id}lua`} x1={J.x + J.w} y1={J.y} x2={300} y2={1500} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#b9c8ff" stopOpacity={0.4} />
          <stop offset={1} stopColor="#b9c8ff" stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* luar entrando pela janela */}
      {lz < 0.99 && <path d={`M${J.x} ${J.y + 100} L${J.x + J.w} ${J.y} L${J.x + J.w} ${J.y + J.h} L560 1560 L60 1640 Z`} fill={`url(#${id}lua)`} opacity={f1(0.55 * (1 - lz) * (1 - c01(amanhecer)))} filter="url(#nev2)" />}
      {/* luz quente geral */}
      {lz > 0.01 && <Glow id={`${id}gq`} cx={540} cy={860} rx={1000} ry={1100} cor="#ffcf7a" op={0.22 * lz} miolo={0.5} />}
      {/* lâmpada: brilho, cone e poça na mesa */}
      {lp > 0.01 && (
        <g transform={`rotate(${f1(giro)} ${COZ.lampada.teto[0]} ${COZ.lampada.teto[1]})`}>
          <path d={`M${bx - 74} 472 L${bx + 74} 472 L${bx + 440} 1200 L${bx - 440} 1200 Z`} fill={`url(#${id}cone)`} opacity={f1(lp)} filter="url(#bri2)" />
          <Glow id={`${id}gl`} cx={bx} cy={by} rx={170} ry={150} cor="#fff0b8" op={0.9 * lp} miolo={0.3} />
          {Array.from({ length: 18 }, (_, i) => {
            const t = (a * (0.03 + hs(i, 2) * 0.04) + hs(i, 1)) % 1;
            const y = mix(520, 1150, t), sp = mix(70, 400, (y - 470) / 730);
            const x = bx + (hs(i, 3) - 0.5) * 2 * sp * 0.8 + Math.sin(a * 0.7 + i) * 14;
            return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(2 + hs(i, 4) * 2.6)} fill="#fff6d0" opacity={f1(lp * 0.75 * sino(t))} />;
          })}
        </g>
      )}
      {lp > 0.01 && <ellipse cx={540} cy={1176} rx={420} ry={52} fill="#ffd98a" opacity={f1(0.3 * lp)} filter="url(#bri2)" />}
    </g>
  );
  return <g>{fundo}{luzEl}</g>;
};

// ================================================================== MESA

export type MesaCozinhaProps = {
  /** luz da cozinha (mesma do cenário) */
  luz?: number;
  toalha?: boolean;
  /** objetos em cima da mesa, TINGIDOS com a luz (coordenadas de tela) */
  naMesa?: React.ReactNode;
  /** objetos em cima da mesa SEM tingir (carimbo PAGO, recibo…) */
  sobreMesa?: React.ReactNode;
  id?: string;
};

/** a mesa (desenho, sem filtro) */
const MesaDesenho: React.FC<{ toalha: boolean; id: string }> = ({ toalha, id }) => {
  const M = COZ.mesa;
  const tampo: Pt[] = [[130, M.tras], [950, M.tras], [M.x1, M.frente], [M.x0, M.frente]];
  const bainha = `M${M.x0 - 16} ${M.frente} L${M.x1 + 16} ${M.frente} L${M.x1 + 22} ${M.barra} ${Array.from({ length: 16 }, (_, i) => {
    const xa = M.x1 + 22 - ((i + 1) * (M.x1 - M.x0 + 44)) / 16, xm = xa + (M.x1 - M.x0 + 44) / 32;
    return `Q${f1(xm)} ${M.barra + 22} ${f1(xa)} ${M.barra}`;
  }).join(" ")} Z`;
  return (
    <g>
      <defs>
        <pattern id={`${id}xd`} x={0} y={0} width={52} height={52} patternUnits="userSpaceOnUse">
          <rect width={52} height={52} fill="#fbf1e0" />
          <rect width={26} height={52} fill="#d9574b" opacity={0.5} />
          <rect width={52} height={26} fill="#d9574b" opacity={0.5} />
        </pattern>
        <pattern id={`${id}xt`} x={0} y={M.tras} width={52} height={20} patternUnits="userSpaceOnUse">
          <rect width={52} height={20} fill="#fbf1e0" />
          <rect width={26} height={20} fill="#d9574b" opacity={0.5} />
          <rect width={52} height={10} fill="#d9574b" opacity={0.5} />
        </pattern>
      </defs>
      {/* sombra no chão */}
      <ellipse cx={540} cy={M.pes - 20} rx={500} ry={46} fill={L} opacity={0.16} />
      {/* pernas */}
      {[[176, 1600, MAD2], [880, 1600, MAD2], [120, M.pes, MAD], [930, M.pes, MAD]].map(([x, y, c], i) => (
        <path key={i} d={`M${x} ${M.frente} L${(x as number) + 32} ${M.frente} L${(x as number) + 28} ${y} L${(x as number) + 4} ${y} Z`} fill={c as string} {...st()} />
      ))}
      {toalha ? (
        <g>
          <path d={poly(tampo)} fill={`url(#${id}xt)`} {...st()} />
          <path d={bainha} fill={`url(#${id}xd)`} {...st()} />
          <path d={`M${M.x0 - 16} ${M.frente} L${M.x1 + 16} ${M.frente}`} stroke={L} strokeWidth={3} />
          <path d={`M300 ${M.frente + 10} q4 40 -6 80 M700 ${M.frente + 10} q-4 40 6 82 M${M.x1 - 20} ${M.frente + 10} q6 40 14 80`} stroke={L} strokeWidth={2.6} fill="none" opacity={0.35} strokeLinecap="round" />
          <path d={`M130 ${M.tras} L950 ${M.tras} L${M.x1} ${M.frente} L${M.x0} ${M.frente} Z`} fill="#7a6c94" opacity={0.08} />
        </g>
      ) : (
        <g>
          <path d={poly(tampo)} fill={MAD3} {...st()} />
          <path d={`M${M.x0} ${M.frente} L${M.x1} ${M.frente} L${M.x1} ${M.frente + 34} L${M.x0} ${M.frente + 34} Z`} fill={MAD} {...st()} />
          <path d={`M200 1160 q200 -6 400 0 M300 1186 q200 6 500 0`} stroke={L} strokeWidth={2.4} fill="none" opacity={0.3} />
        </g>
      )}
    </g>
  );
};

/** Mesa de cozinha com toalha xadrez vermelha (NA FRENTE de quem senta atrás). Coordenadas de tela (COZ.mesa). */
export const MesaCozinha: React.FC<MesaCozinhaProps> = ({ luz = 0, toalha = true, naMesa, sobreMesa, id = "czm" }) => (
  <g>
    <defs><FiltroCz id={`${id}T`} luz={luz} /></defs>
    <Tinto id={`${id}T`}><MesaDesenho toalha={toalha} id={id} /></Tinto>
    {naMesa && <g filter={`url(#${id}T)`}>{naMesa}</g>}
    {sobreMesa}
  </g>
);

// ================================================================== CARNEIRO À MESA

/** moletom cinza-azulado */
const MOL = { c: "#7e8ca6", s: "#66738c", punho: "#5f6c86", capuz: "#72809a", dentro: "#4d5870", cordao: "#f4efe4" } as const;
const PUNHO = laPath(0, 0, 16, 13, 7, 2);

const MangaMol: React.FC<{ sh: Pt; el: Pt; mao: Pt; obj?: React.ReactNode; vira?: number }> = ({ sh, el, mao, obj }) => {
  const d = `M${f1(sh[0])} ${f1(sh[1])} L${f1(el[0])} ${f1(el[1])} L${f1(mao[0])} ${f1(mao[1])}`;
  const ang = (Math.atan2(mao[1] - el[1], mao[0] - el[0]) * 180) / Math.PI;
  return (
    <g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke={L} strokeWidth={38} />
        <path d={d} stroke={MOL.c} strokeWidth={30} />
        <path d={`M${f1(el[0])} ${f1(el[1])} L${f1(mix(el[0], sh[0], 0.4))} ${f1(mix(el[1], sh[1], 0.4))}`} stroke={MOL.s} strokeWidth={10} opacity={0.5} />
      </g>
      {obj && <g transform={`translate(${f1(mao[0])} ${f1(mao[1])})`}>{obj}</g>}
      <g transform={`translate(${f1(mao[0])} ${f1(mao[1])}) rotate(${f1(ang - 90)})`}>
        <g transform="translate(0 9)">
          <circle r={12.5} fill={CASCO} stroke={L} strokeWidth={SW} />
          <path d="M-6.2 -4.4 q5 -5 10.6 -3.1" stroke={CASCO_L} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </g>
        <rect x={-18} y={-24} width={36} height={14} rx={5} fill={MOL.punho} stroke={L} strokeWidth={3.4} />
        <path d="M-10 -22 L-10 -12 M-3 -22 L-3 -12 M4 -22 L4 -12 M11 -22 L11 -12" stroke={L} strokeWidth={1.8} opacity={0.45} />
        <path d={PUNHO} fill={LA} stroke={L} strokeWidth={SW} strokeLinejoin="round" transform="translate(0 -4) scale(0.92)" />
      </g>
    </g>
  );
};

export type CarneiroNaMesaProps = {
  id?: string;
  /** tempo (s): lápis mexendo, piscada automática */
  a?: number;
  /** luz da cozinha (tinge mesa e personagem) */
  luz?: number;
  /** força da luz no personagem (padrão .5; a mesa usa 1) */
  forca?: number;
  expr?: ExprCasal; olhar?: Pt; boca?: number; orelha?: number; vira?: number; incl?: number;
  piscar?: boolean; reacao?: boolean;
  /** 0..1 cotovelos na mesa, cascos nas bochechas, cabeça baixa */
  cabecaNasMaos?: number;
  /** 0..1 escrevendo (lápis na mão direita mexendo; mão esquerda segura o papel) */
  escreve?: number;
  /** 0..1 alívio: ombros caem, braços relaxam (use expr "doce"/"feliz") */
  alivio?: number;
  /** 0..1 levanta a cabeça e olha pra cima */
  olhaCima?: number;
  /** força a posição de um casco (coordenadas LOCAIS do Carneiro, CASAL_REF; ver carneiroTela) */
  maoE?: Pt; maoD?: Pt;
  objE?: React.ReactNode; objD?: React.ReactNode;
  /** desenha a mesa (padrão true) e a cadeira atrás dele */
  mesa?: boolean; cadeira?: boolean; toalha?: boolean;
  /** objetos na mesa: `naMesa` fica embaixo dos braços (tingido); `sobreMesa` por cima de tudo (sem tingir) */
  naMesa?: React.ReactNode; sobreMesa?: React.ReactNode;
  /** "tudo" | "corpo" (cadeira+tronco+cabeça) | "bracos" (só os braços) */
  camada?: "tudo" | "corpo" | "bracos";
};

/**
 * O Carneiro (curto 05) SOZINHO, de moletom cinza-azulado, sentado atrás da mesa da cozinha. Coordenadas de TELA (COZ.carneiro):
 * cabeça (540, 861), tampo da mesa y 1180. Ordem: cadeira → tronco → cabeça → MESA (+naMesa) → braços → sobreMesa.
 * Estados animáveis e misturáveis: cabecaNasMaos, escreve, alivio, olhaCima.
 */
export const CarneiroNaMesa: React.FC<CarneiroNaMesaProps> = ({
  id = "czcar", a = 0, luz = 0, forca = 0.5, expr = "triste", olhar, boca, orelha, vira = 0, incl = 0, piscar, reacao,
  cabecaNasMaos = 0, escreve = 0, alivio = 0, olhaCima = 0, maoE, maoD, objE, objD, mesa = true, cadeira = true, toalha = true, naMesa, sobreMesa, camada = "tudo",
}) => {
  const cm = c01(cabecaNasMaos), es = c01(escreve), al = c01(alivio), oc = c01(olhaCima);
  const [px, py] = COZ.carneiro.pes, S = COZ.carneiro.s;
  // cabeça
  const hy = 13 * cm + 5 * es - 5 * oc + 3 * al;
  const inclT = incl - 5 * es + 2 * cm * Math.sin(a * 0.8);
  let ol: Pt = [0, 0];
  ol = mixP(ol, [0, 3.5], cm); ol = mixP(ol, [3, 5], es); ol = mixP(ol, [0, -5], oc);
  const olharV = olhar ?? ol;
  const baseOrelha = expr === "triste" || expr === "sono" ? 0.6 : expr === "medo" ? 0.9 : 0;
  const orelhaV = orelha ?? baseOrelha + 0.3 * cm - 0.5 * oc - 0.2 * al;
  const piscaAuto = piscar ?? ((a + 0.3) % 3.9) < 0.11;
  // ombros e braços
  const desce = 5 * al - 3 * cm;
  const omb = (l: number): Pt => [l * 52, -116 + desce];
  type Pose = { el: Pt; mao: Pt };
  const pose = (l: number): Pose => {
    let el: Pt = [l * 88, -70], mao: Pt = [l * 34, -62];
    el = mixP(el, [l * 68, -60], cm); mao = mixP(mao, [l * 58, -152 + 13 * cm - 13], cm);
    const esE: Pose = l > 0 ? { el: [84, -72], mao: [24 + Math.sin(a * 13) * 4, -62 + Math.cos(a * 17) * 2] } : { el: [-88, -68], mao: [-46, -60] };
    el = mixP(el, esE.el, es); mao = mixP(mao, esE.mao, es);
    el = mixP(el, [l * 96, -66], al); mao = mixP(mao, [l * 52, -58], al);
    return { el, mao };
  };
  const pE = pose(-1), pD = pose(1);
  if (maoE) pE.mao = maoE;
  if (maoD) pD.mao = maoD;
  const lapis = es > 0.02 && <g opacity={f1(c01(es * 3))}><Lapis rot={38 + Math.sin(a * 11) * 6 * es} s={0.95} /></g>;
  const cid = `${id}hc`;
  const fC = `${id}Tc`;
  const Q = (children: React.ReactNode) => (
    <g filter={`url(#${fC})`}>
      <g filter="url(#t2)" transform={`translate(${px} ${py}) scale(${S})`}><g transform="scale(1.05)">{children}</g></g>
    </g>
  );
  const verCorpo = camada !== "bracos", verBracos = camada !== "corpo";
  const corpo = verCorpo && Q(
    <g>
      {cadeira && (
        <g>
          <path d="M-104 -60 L-100 -160 L-84 -160 L-86 -60 Z M104 -60 L100 -160 L84 -160 L86 -60 Z" fill={MAD} {...st(3.4)} />
          <path d="M-114 -176 C-60 -186 60 -186 114 -176 L112 -150 C60 -158 -60 -158 -112 -150 Z" fill={MAD3} {...st(3.4)} />
          <path d="M-96 -168 C-40 -174 40 -174 96 -168" stroke={L} strokeWidth={2} fill="none" opacity={0.35} />
        </g>
      )}
      <g transform={`translate(0 ${f1(4 * al - 2 * cm)})`}>
        <path d="M-58 -136 C-80 -126 -88 -98 -88 -64 L-88 -20 L88 -20 L88 -64 C88 -98 80 -126 58 -136 C30 -146 -30 -146 -58 -136 Z" fill={MOL.c} {...st()} />
        <path d="M40 -138 C70 -120 82 -90 84 -40 L90 -40 L90 -134 Z" fill="#7a6c94" opacity={0.18} />
        <path d="M-70 -96 q10 14 8 34 M66 -100 q-8 16 -6 36" stroke={L} strokeWidth={2.4} fill="none" opacity={0.4} strokeLinecap="round" />
        {/* capuz deitado nos ombros */}
        <path d="M-68 -128 C-78 -152 -52 -170 0 -168 C52 -170 78 -152 68 -128 C42 -140 -42 -140 -68 -128 Z" fill={MOL.capuz} {...st()} />
        <path d="M-52 -138 C-30 -150 30 -150 52 -138" stroke={MOL.dentro} strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* cordões */}
        {[-1, 1].map((l) => (
          <g key={l}>
            <path d={`M${l * 16} -132 C${l * 18} -118 ${l * 15} -106 ${l * 17} -92`} stroke={L} strokeWidth={7} fill="none" strokeLinecap="round" />
            <path d={`M${l * 16} -132 C${l * 18} -118 ${l * 15} -106 ${l * 17} -92`} stroke={MOL.cordao} strokeWidth={3.4} fill="none" strokeLinecap="round" />
            <rect x={l * 17 - 3.4} y={-92} width={6.8} height={10} rx={2} fill="#c9c3b5" stroke={L} strokeWidth={2} />
          </g>
        ))}
      </g>
      {/* cabeça do Carneiro (o corpo de pijama fica escondido pelo recorte) */}
      <g transform={`translate(${f1(vira * 2)} ${f1(hy)}) rotate(${f1(inclT)} 0 -134)`}>
        <clipPath id={cid}>
          <path d={laPath(0, -192, 67, 60, 13, 7, 0.2)} />
          <rect x={-300} y={-420} width={600} height={274} />
          <rect x={86} y={-420} width={220} height={420} />
          <rect x={-306} y={-420} width={220} height={420} />
        </clipPath>
        <g clipPath={`url(#${cid})`}>
          <g transform="scale(0.952381)">
            <Carneiro id={`${id}c`} pose="sentado" camada="corpo" expr={expr} olhar={olharV} boca={boca} orelha={orelhaV} vira={vira} piscar={piscaAuto} reacao={reacao} />
          </g>
        </g>
      </g>
    </g>
  );
  const bracos = verBracos && Q(
    <g>
      <MangaMol sh={omb(-1)} el={pE.el} mao={pE.mao} obj={objE} />
      <MangaMol sh={omb(1)} el={pD.el} mao={pD.mao} obj={objD ?? lapis} />
    </g>
  );
  return (
    <g>
      <defs><FiltroCz id={fC} luz={luz} forca={forca} /></defs>
      {corpo}
      {camada === "tudo" && mesa && <MesaCozinha luz={luz} toalha={toalha} naMesa={naMesa} id={`${id}m`} />}
      {camada === "tudo" && !mesa && naMesa}
      {bracos}
      {camada !== "corpo" && sobreMesa}
    </g>
  );
};
