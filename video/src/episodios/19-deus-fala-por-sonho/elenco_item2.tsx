// Ep. 19 — ELENCO DO ITEM 2 ("de mentira"). Peças só desta parte (ids SVG com prefixo "i2", todo componente recebe `id`).
//   FundoMentira   palco roxo-acinzentado sinistro: parede com névoa lilás, chão escuro, foco de luz e vinheta. `ouro` 0..1 = luz dourada voltando à direita.
//   Sonhador       o "sonhador" mentiroso (Pessoa2 de roupa chamativa: túnica magenta com estrelas, capa e turbante dourados, medalhão).
//                  `mascara` 0..1 = máscara sorridente no rosto (0) → escorregada no peito (1); `malvado` 0..1 = cara ruim por baixo.
//   SombraParede   sombra grande do sonhador na parede (cabeça + ombros + olhos lilás acesos).
//   MoedaOuro · Caixote · BalaoGrito ("SONHEI!") · XGrande · Palha (feixe que voa) · FeixeTrigo · VentoRisco · FILTRO_ROXO
// Estilo Mascote v2: linha #3b2416, cor chapada, url(#t2) nos grupos desenhados ao vivo; brilho largo com url(#bri2)/url(#nev2).
import React from "react";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { PELE } from "../../estilo/v2/pessoa2";
import { FONTE, COR } from "../../estilo/tintaPapel";
import { L, ROXO_MENTIRA, LILAS, DOURADO } from "./comum";
import { mix } from "./elenco19";

const f1 = (n: number) => n.toFixed(1);
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** hash determinístico 0..1 */
export const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
type Pt = [number, number];

// ================================================================== FUNDO
/** filtro que pinta um grupo de roxo-sombra (para "fulano" virar suspeito e as silhuetas dos falsos profetas). Coloque <FiltroRoxo id=…/> na cena. */
export const FiltroRoxo: React.FC<{ id: string; escuro?: number }> = ({ id, escuro = 0.55 }) => {
  const k = 1 - escuro;
  return (
    <defs>
      <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
        <feColorMatrix type="matrix" values={`${0.3 * k} ${0.25 * k} ${0.1 * k} 0 ${0.1}  ${0.15 * k} ${0.2 * k} ${0.1 * k} 0 ${0.06}  ${0.35 * k} ${0.3 * k} ${0.25 * k} 0 ${0.18}  0 0 0 1 0`} />
      </filter>
    </defs>
  );
};

/**
 * Palco roxo-acinzentado (coordenadas da cena 1080×1920). `chao` = linha do chão (y). `foco` = centro do foco de luz lilás.
 * `ouro` 0..1 = luz dourada entrando pela direita (fim do item, prepara o item 3). `a` anima a névoa.
 */
export const FundoMentira: React.FC<{ a: number; id: string; chao?: number; foco?: Pt; ouro?: number; facho?: number }> = ({ a, id, chao = 1300, foco = [480, 1000], ouro = 0, facho = 0 }) => {
  const parede = mix("#3b3049", ROXO_MENTIRA, 0.45);
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2720} fill={parede} />
      {/* foco lilás atrás dos personagens */}
      <ellipse cx={foco[0]} cy={foco[1] - 120} rx={430} ry={560} fill={LILAS} opacity={0.32} filter="url(#nev2)" />
      {/* névoa andando devagar */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = ((a * (22 + i * 7) + i * 290) % 1500) - 220;
        const y = 380 + i * 230 + 30 * Math.sin(a * 0.7 + i);
        return <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={260 + 40 * i} ry={70 + 10 * (i % 2)} fill="#b4a6cf" opacity={0.12} filter="url(#nev2)" />;
      })}
      {/* luz dourada voltando pela direita */}
      {ouro > 0.01 && <ellipse cx={980} cy={900} rx={520} ry={900} fill={DOURADO} opacity={0.42 * ouro} filter="url(#nev2)" />}
      {/* facho de luz (Deus: vem do alto à direita) */}
      {facho > 0.01 && (
        <g opacity={facho}>
          <path d={`M780 -300 L1300 -300 L${f1(840)} ${chao + 40} L${f1(470)} ${chao + 40} Z`} fill="#f6dc8f" opacity={0.2} filter="url(#bri2)" />
          <path d={`M880 -300 L1150 -300 L${f1(780)} ${chao + 40} L${f1(560)} ${chao + 40} Z`} fill="#fbe9b4" opacity={0.16} filter="url(#bri2)" />
        </g>
      )}
      {/* chão */}
      <rect x={-400} y={chao} width={1880} height={1400} fill="#2a2136" />
      <path d={`M-400 ${chao} H1480`} stroke={L} strokeWidth={5} opacity={0.6} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-400 ${chao + 50 + i * i * 22} H1480`} stroke="#4a3d5e" strokeWidth={3} opacity={0.5} />)}
      <ellipse cx={foco[0]} cy={chao + 30} rx={420} ry={60} fill={LILAS} opacity={0.22} filter="url(#bri2)" />
      {ouro > 0.01 && <ellipse cx={760} cy={chao + 30} rx={360} ry={70} fill={DOURADO} opacity={0.35 * ouro} filter="url(#bri2)" />}
      {/* vinheta */}
      <defs>
        <radialGradient id={`${id}vn`} cx="0.5" cy="0.5" r="0.7">
          <stop offset="0.55" stopColor="#140d1c" stopOpacity={0} />
          <stop offset="1" stopColor="#140d1c" stopOpacity={0.7} />
        </radialGradient>
      </defs>
      <rect x={-60} y={-60} width={1200} height={2040} fill={`url(#${id}vn)`} />
    </g>
  );
};

// ================================================================== O SONHADOR
/** roupa chamativa: túnica magenta, capa e turbante dourados, sem barba (para a boca falsa/ruim aparecer bem) */
export const SONHADOR: Omit<Pessoa2Props, "id"> = {
  tunica: "#b2508e", faixa: null, manto: { tipo: "capa", cor: "#e3b341", cor2: "#b98a2c" }, cabeca: "turbante", cabecaCor: "#e9bd4c",
  cabeloTipo: "curto", cabelo: "#2a1d22", barba: "nenhuma", pele: PELE.media,
};

/** máscara sorridente (centro do rosto em (0,−298) da Pessoa2). `olhar` desloca os olhinhos que aparecem pelos furos. */
const Mascara: React.FC<{ olhar?: Pt; piscar?: boolean }> = ({ olhar = [0, 0], piscar }) => (
  <g>
    {/* fitinhas */}
    <path d="M-58 -306 C-72 -312 -80 -300 -84 -290 M58 -306 C72 -312 80 -300 84 -290" stroke="#7d5f96" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M0 -360 C42 -360 64 -332 64 -298 C64 -262 40 -236 0 -236 C-40 -236 -64 -262 -64 -298 C-64 -332 -42 -360 0 -360 Z" fill="#f7f1ff" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M30 -350 C50 -338 58 -318 58 -298" stroke="#d9cdf0" strokeWidth={7} fill="none" strokeLinecap="round" />
    {/* furos dos olhos em meia-lua (sorriso) com os olhos de verdade lá dentro */}
    {[-1, 1].map((l) => (
      <g key={l}>
        <path d={`M${l * 36 - 14} -300 Q${l * 36} -320 ${l * 36 + 14} -300 Q${l * 36} -308 ${l * 36 - 14} -300 Z`} fill="#241a2e" stroke={L} strokeWidth={3} strokeLinejoin="round" />
        {!piscar && <circle cx={f1(l * 36 + olhar[0])} cy={f1(-306 + olhar[1] * 0.4)} r={3} fill="#f3e9ff" />}
      </g>
    ))}
    {/* bochechas pintadas */}
    <ellipse cx={-38} cy={-276} rx={11} ry={7} fill="#f2a3b8" opacity={0.85} />
    <ellipse cx={38} cy={-276} rx={11} ry={7} fill="#f2a3b8" opacity={0.85} />
    {/* sorrisão pintado */}
    <path d="M-34 -280 Q0 -232 34 -280 Q0 -258 -34 -280 Z" fill="#c8392b" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M-24 -272 Q0 -262 24 -272" stroke="#fffaf0" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/** cara ruim por cima do rosto da Pessoa2 (expr "firme"): sobrancelhas em V, olheira roxa, sorriso torto */
const CaraRuim: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>
    <ellipse cx={-20} cy={-288} rx={13} ry={6} fill={ROXO_MENTIRA} opacity={0.2} />
    <ellipse cx={20} cy={-288} rx={13} ry={6} fill={ROXO_MENTIRA} opacity={0.2} />
    <path d="M-38 -326 L-8 -310 M38 -326 L8 -310" stroke={L} strokeWidth={7} strokeLinecap="round" />
    <path d="M-14 -270 L6 -270 Q14 -272 20 -282" stroke={L} strokeWidth={4.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 -273 l3 6 l3 -7" fill="#fffaf0" stroke={L} strokeWidth={2} strokeLinejoin="round" />
  </g>
);

export type SonhadorProps = Pessoa2Props & {
  /** 0 = máscara no rosto, 1 = escorregou até o peito */ mascara?: number;
  /** 0..1 cara ruim por baixo (só aparece sem máscara) */ malvado?: number;
  /** olhinhos pelos furos da máscara */ olharM?: Pt;
  /** quanto a máscara desce (px locais) quando mascara = 1 (padrão 112 = peito; maior = cai pra fora do quadro) */ queda?: number;
};
/** O sonhador mentiroso (pés na origem, altura ≈ 384 com turbante). */
export const Sonhador: React.FC<SonhadorProps> = ({ mascara = 0, malvado = 0, olharM = [0, 0], queda = 112, ...p }) => {
  const incl = p.incl ?? 0, vira = p.vira ?? 0;
  const m = c01(mascara);
  return (
    <g>
      <Pessoa2 {...SONHADOR} expr={p.expr ?? (malvado > 0.5 ? "firme" : "calmo")} {...p} />
      {/* estrelinhas douradas na túnica + medalhão */}
      <g>
        {[[-26, -110], [22, -76], [-8, -150], [30, -128], [-34, -56]].map(([x, y], i) => (
          <path key={i} transform={`translate(${x} ${y}) scale(${i % 2 ? 0.8 : 1})`} d="M0 -9 L2.6 -2.6 L9 0 L2.6 2.6 L0 9 L-2.6 2.6 L-9 0 L-2.6 -2.6 Z" fill="#f6d77a" stroke={L} strokeWidth={1.8} strokeLinejoin="round" />
        ))}
        <path d="M-20 -236 Q0 -196 20 -236" stroke="#e9bd4c" strokeWidth={4} fill="none" />
        <circle cx={0} cy={-200} r={14} fill="#f2c14e" stroke={L} strokeWidth={3.4} />
        <circle cx={0} cy={-200} r={6} fill="#b2508e" stroke={L} strokeWidth={2} />
      </g>
      {/* rosto: cara ruim e a máscara (girando com a cabeça) */}
      <g transform={`rotate(${f1(incl)} 0 -246) translate(${f1(vira * 3)} 0)`}>
        {/* joia do turbante */}
        <circle cx={0} cy={-370} r={8} fill="#8fd0c8" stroke={L} strokeWidth={3} />
        {malvado > 0.01 && <CaraRuim k={c01(malvado) * c01(m * 2.5)} />}
        <g transform={`translate(${f1(-46 * m)} ${f1(queda * m)}) rotate(${f1(-30 * m)} 0 -298)`} opacity={m > 0.97 ? 0.9 : 1}>
          <Mascara olhar={olharM} piscar={p.piscar} />
        </g>
      </g>
    </g>
  );
};

/** sombra do sonhador na parede: cabeça de turbante + ombros + olhos lilás acesos (k 0..1). Origem = base dos ombros. */
export const SombraParede: React.FC<{ k: number; olhos?: number; s?: number }> = ({ k, olhos = 0, s = 1 }) => {
  if (k <= 0.01) return null;
  return (
    <g transform={`scale(${f1(s)})`} opacity={c01(k)}>
      <path d="M-260 0 C-250 -120 -170 -190 -90 -210 C-150 -250 -170 -330 -150 -390 C-170 -420 -150 -480 -60 -500 C-20 -540 40 -540 70 -500 C160 -480 180 -420 160 -390 C180 -330 160 -250 100 -210 C180 -190 260 -120 270 0 Z" fill="#160f1f" opacity={0.85} />
      {olhos > 0.01 && (
        <g opacity={olhos}>
          <path d="M-70 -360 Q-40 -380 -14 -352 Q-44 -350 -70 -360 Z" fill="#cdb6ff" />
          <path d="M70 -360 Q40 -380 14 -352 Q44 -350 70 -360 Z" fill="#cdb6ff" />
          <path d="M-60 -290 Q0 -250 70 -300" stroke="#cdb6ff" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// ================================================================== OBJETOS
/** moeda de ouro de frente (`gira` 0..1 achata) — r ≈ 18 */
export const MoedaOuro: React.FC<{ gira?: number; s?: number }> = ({ gira = 0, s = 1 }) => {
  const sx = Math.max(0.15, Math.abs(Math.cos(gira * Math.PI)));
  return (
    <g transform={`scale(${f1(s * sx)} ${f1(s)})`}>
      <circle r={18} fill="#f2c14e" stroke={L} strokeWidth={3.4} />
      <circle r={11} fill="none" stroke="#b9862a" strokeWidth={2.6} />
      <path d="M-7 -10 q6 -4 11 0" stroke="#fff6d6" strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** montinho de moedas (base em 0,0) */
export const MonteMoedas: React.FC<{ n?: number }> = ({ n = 9 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const fila = i < 4 ? 0 : i < 7 ? 1 : 2, col = i < 4 ? i : i < 7 ? i - 4 : i - 7;
      const x = (col - (fila === 0 ? 1.5 : fila === 1 ? 1 : 0.5)) * 34, y = -14 - fila * 22;
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse rx={24} ry={10} fill="#f2c14e" stroke={L} strokeWidth={3} />
          <ellipse cx={0} cy={-2} rx={15} ry={5} fill="none" stroke="#b9862a" strokeWidth={2} />
        </g>
      );
    })}
  </g>
);

/** caixote de madeira (base em 0,0; topo em −h) */
export const Caixote: React.FC<{ w?: number; h?: number }> = ({ w = 170, h = 140 }) => (
  <g strokeLinejoin="round">
    <ellipse cx={4} cy={4} rx={w * 0.62} ry={14} fill="#0e0914" opacity={0.35} />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill="#8a6a4a" stroke={L} strokeWidth={5} />
    <path d={`M${-w / 2} ${-h * 0.5} H${w / 2}`} stroke={L} strokeWidth={4} />
    <path d={`M${-w / 2 + 10} ${-h + 10} L${w / 2 - 10} ${-h * 0.5 - 8} M${-w / 2 + 10} ${-h * 0.5 + 10} L${w / 2 - 10} -10`} stroke="#6b4f36" strokeWidth={6} strokeLinecap="round" />
    <path d={`M${-w / 2 + 14} ${-h + 22} H${-w / 2 + 50}`} stroke="#b08a62" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
  </g>
);

/** balão de grito pontudo com texto (centro 0,0); `cauda` = ponta (local); k 0..1 entra; `treme` = tremidinha */
export const BalaoGrito: React.FC<{ texto: string; k: number; cauda: Pt; tam?: number; treme?: number; seed?: number }> = ({ texto, k, cauda, tam = 66, treme = 0, seed = 0 }) => {
  if (k <= 0.01) return null;
  const w = texto.length * tam * 0.52 + 70, h = tam * 1.55;
  const n = 18;
  const pts = Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2, r = i % 2 ? 0.86 : 1.1 + 0.06 * hs(i, seed);
    return [Math.cos(t) * (w / 2) * r, Math.sin(t) * (h / 2) * r * 1.05] as Pt;
  });
  // cauda: substitui o ponto mais perto da ponta
  const iC = pts.reduce((b, p, i) => (Math.hypot(p[0] - cauda[0], p[1] - cauda[1]) < Math.hypot(pts[b][0] - cauda[0], pts[b][1] - cauda[1]) ? i : b), 0);
  pts[iC] = cauda;
  const d = "M" + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L") + " Z";
  const s = 0.5 + 0.5 * Math.min(1.08, k * 1.08);
  const tx = treme * Math.sin(seed * 3 + k * 50);
  return (
    <g transform={`translate(${f1(tx)} 0) scale(${f1(s)})`} opacity={c01(k * 2)}>
      <path d={d} fill="#0e0914" opacity={0.3} transform="translate(8 10)" />
      <path d={d} fill="#fffaf0" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <text x={0} y={tam * 0.34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={ROXO_MENTIRA} letterSpacing={1.5}>{texto}</text>
    </g>
  );
};

/** X grande de pincel vermelho: p1/p2 0..1 = 1º e 2º traço; centro (0,0), meio-tamanho `r` */
export const XGrande: React.FC<{ p1: number; p2: number; r?: number }> = ({ p1, p2, r = 330 }) => {
  const tr = (x0: number, y0: number, x1: number, y1: number, p: number, i: number) => {
    if (p <= 0.001) return null;
    const len = Math.hypot(x1 - x0, y1 - y0);
    const d = `M${x0} ${y0} Q${(x0 + x1) / 2 + 20 * (i ? 1 : -1)} ${(y0 + y1) / 2 - 16} ${x1} ${y1}`;
    return (
      <g>
        <path d={d} stroke="#5a1a14" strokeWidth={62} fill="none" strokeLinecap="round" strokeDasharray={f1(len * 1.1)} strokeDashoffset={f1(len * 1.1 * (1 - c01(p)))} opacity={0.35} transform="translate(8 10)" />
        <path d={d} stroke={COR.verm} strokeWidth={54} fill="none" strokeLinecap="round" strokeDasharray={f1(len * 1.1)} strokeDashoffset={f1(len * 1.1 * (1 - c01(p)))} />
        <path d={d} stroke="#e8705f" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={f1(len * 1.1)} strokeDashoffset={f1(len * 1.1 * (1 - c01(p)))} opacity={0.6} transform="translate(-8 -8)" />
      </g>
    );
  };
  return <g filter="url(#tintaFixa)">{tr(-r, -r * 0.9, r, r * 0.9, p1, 0)}{tr(r, -r * 0.9, -r, r * 0.9, p2, 1)}</g>;
};

// ================================================================== PALHA × TRIGO
/**
 * Monte de palha seca cinza (base em 0,0), ~26 fios. `voa` 0..1 = o vento leva os fios pra esquerda e pra cima (escalonado).
 * `a` = tempo (tremidinha no vento), `vento` 0..1 = força da tremida.
 */
export const Palha: React.FC<{ a: number; voa?: number; vento?: number; n?: number }> = ({ a, voa = 0, vento = 0, n = 26 }) => (
  <g strokeLinecap="round">
    {Array.from({ length: n }, (_, i) => {
      const x0 = (hs(i, 1) - 0.5) * 150, ang0 = (hs(i, 2) - 0.5) * 70 + (x0 / 150) * 30, len = 150 + 120 * hs(i, 3);
      const ki = c01((voa * 1.5 - hs(i, 4) * 0.5) / 1);
      const e = ki * ki;
      const dx = -1100 * e * (0.6 + 0.6 * hs(i, 5)), dy = -620 * ki * (0.3 + 0.9 * hs(i, 6)) + 160 * e;
      const rot = ang0 + 4 * vento * Math.sin(a * 11 + i) - 30 * vento - 560 * e * (hs(i, 7) - 0.3);
      const curva = 18 * (hs(i, 8) - 0.5);
      const d = `M0 0 Q${f1(curva)} ${f1(-len / 2)} ${f1(curva * 0.4)} ${f1(-len)}`;
      return (
        <g key={i} transform={`translate(${f1(x0 + dx)} ${f1(dy)}) rotate(${f1(rot)})`} opacity={1 - c01((ki - 0.85) / 0.15)}>
          <path d={d} stroke={L} strokeWidth={9} fill="none" />
          <path d={d} stroke={i % 3 ? "#b4ae9f" : "#9d978a"} strokeWidth={4.6} fill="none" />
          {i % 4 === 0 && <path d={`M${f1(curva * 0.3)} ${f1(-len * 0.7)} l14 -22`} stroke={L} strokeWidth={4} fill="none" />}
        </g>
      );
    })}
  </g>
);

/** espiga de trigo (base em 0,0, cresce pra cima `h`, dobra `inc` graus) */
const Espiga: React.FC<{ h: number; inc: number; ouro: string }> = ({ h, inc, ouro }) => {
  const tx = Math.sin((inc * Math.PI) / 180) * h, ty = -Math.cos((inc * Math.PI) / 180) * h;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M0 0 Q${f1(tx * 0.3)} ${f1(ty * 0.5)} ${f1(tx)} ${f1(ty)}`} stroke={L} strokeWidth={9} fill="none" />
      <path d={`M0 0 Q${f1(tx * 0.3)} ${f1(ty * 0.5)} ${f1(tx)} ${f1(ty)}`} stroke="#d7a83e" strokeWidth={4.4} fill="none" />
      <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(inc)})`}>
        {Array.from({ length: 5 }, (_, i) => (
          <g key={i} transform={`translate(0 ${-8 - i * 15})`}>
            <ellipse cx={-9} cy={0} rx={9} ry={15} transform="rotate(-24 -9 0)" fill={ouro} stroke={L} strokeWidth={3} />
            <ellipse cx={9} cy={0} rx={9} ry={15} transform="rotate(24 9 0)" fill={ouro} stroke={L} strokeWidth={3} />
          </g>
        ))}
        <ellipse cx={0} cy={-86} rx={8} ry={14} fill={ouro} stroke={L} strokeWidth={3} />
        <path d="M0 -98 L-6 -130 M-6 -92 L-18 -122 M6 -92 L16 -124" stroke={L} strokeWidth={2.4} opacity={0.7} />
      </g>
    </g>
  );
};
/** feixe de trigo dourado em pé (base no chão em 0,0; altura ≈ 560), amarrado com fita vermelha. `balanca` graus. */
export const FeixeTrigo: React.FC<{ balanca?: number }> = ({ balanca = 0 }) => {
  const ouro = "#ecc055";
  return (
    <g>
      <ellipse cx={0} cy={4} rx={120} ry={16} fill="#0e0914" opacity={0.3} />
      {/* talos de baixo (abertos no chão) */}
      {[-60, -40, -20, 0, 20, 40, 60].map((x, i) => (
        <path key={i} d={`M${x * 0.25} -230 L${x} 0`} stroke={L} strokeWidth={10} strokeLinecap="round" />
      ))}
      {[-60, -40, -20, 0, 20, 40, 60].map((x, i) => (
        <path key={i} d={`M${x * 0.25} -230 L${x} 0`} stroke={i % 2 ? "#d7a83e" : "#c99632"} strokeWidth={5} strokeLinecap="round" />
      ))}
      {/* espigas em leque */}
      <g transform={`rotate(${f1(balanca)} 0 -230)`}>
        {[-34, -24, -14, -5, 5, 14, 24, 34].map((inc, i) => (
          <g key={i} transform="translate(0 -230)"><Espiga h={170 + 40 * hs(i, 9)} inc={inc + 2 * Math.sin(i)} ouro={ouro} /></g>
        ))}
      </g>
      {/* fita */}
      <path d="M-30 -244 C-10 -232 10 -232 30 -244 L30 -222 C10 -210 -10 -210 -30 -222 Z" fill={COR.verm} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M8 -226 l26 40 l-14 4 Z M4 -226 l-10 44 l-14 -6 Z" fill={COR.verm} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    </g>
  );
};

/** riscos de vento (andando pra esquerda), em faixa y0..y1 */
export const VentoRisco: React.FC<{ a: number; k: number; y0: number; y1: number; n?: number }> = ({ a, k, y0, y1, n = 6 }) => {
  if (k <= 0.01) return null;
  return (
    <g fill="none" stroke="#e9e3ff" strokeLinecap="round" opacity={0.75 * k}>
      {Array.from({ length: n }, (_, i) => {
        const y = y0 + (y1 - y0) * hs(i, 21);
        const x = 1400 - ((a * (900 + 160 * hs(i, 22)) + i * 377) % 2000);
        return <path key={i} d={`M${f1(x)} ${f1(y)} q-90 -22 -180 0 t-180 0`} strokeWidth={6} />;
      })}
    </g>
  );
};
