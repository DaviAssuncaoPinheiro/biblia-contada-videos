// Ep. 19 — peças só do ITEM 1 ("da tua cabeça"). Estilo mascote v2: traço #3b2416, cor chapada.
//   GorroSolto      cópia do gorro da OvelhaPijama, para voar por cima do gaveteiro (use a ovelha com comGorro={false})
//   OvelhaGaveta    OvelhaPijama sentada cuja cabeça vira cômoda: o gaveteiro sai de dentro da cabeça (mola) e o gorro vai junto, por cima
//   Gaveteiro       cômoda de 3 gavetas (abre cada uma; conteúdo por gaveta)
//   FatiaPizza, CelularCobra, PlacaAviso, CarimboGrande, Relogio00, Bagunca, Meia, BolaPapel, Tarefa, Badge99
import React from "react";
import { L, OURO, FONTE, COR } from "./comum";
import { OvelhaPijama, PIJAMA, Cobra19 } from "./elenco19";
import type { OvelhaPijamaProps } from "./elenco19";
import { Fio } from "../../estilo/v2/base";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const mixN = (x: number, y: number, t: number) => x + (y - x) * t;
const MADEIRA = "#c98f5e", MADEIRA_S = "#a87452", MADEIRA_E = "#7a4e33";

// ================================================================== GORRO (cópia do elenco19, que não exporta o dele)
export const GorroSolto: React.FC<{ balanco?: number }> = ({ balanco = 0 }) => (
  <g>
    <path d="M-62 -236 C-66 -282 -30 -312 10 -308 C40 -306 62 -290 70 -262 C76 -244 72 -234 66 -228 C30 -244 -30 -244 -62 -236 Z" fill={PIJAMA.pano} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <g transform={`rotate(${f1(balanco)} 52 -292)`}>
      <path d="M30 -304 C70 -316 110 -300 128 -262 C134 -246 128 -236 118 -238 C104 -262 84 -276 58 -280 Z" fill={PIJAMA.pano} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M60 -296 q30 -4 52 22" stroke={PIJAMA.listra} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
      <circle cx={124} cy={-232} r={17} fill={PIJAMA.pompom} stroke={L} strokeWidth={4} />
    </g>
    <path d="M-24 -300 q10 -6 22 -6 M-40 -282 q8 -8 18 -10" stroke={PIJAMA.listra} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M-68 -244 C-30 -258 30 -258 72 -240 L70 -222 C30 -240 -30 -240 -66 -226 Z" fill={PIJAMA.listra} stroke={L} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// ================================================================== COISAS PEQUENAS (conteúdo das gavetas)
/** folha de tarefa (≈ 56×70), riscos de texto; `topo` = cor da faixa de cima (agenda/calendário) */
export const Tarefa: React.FC<{ topo?: string; check?: boolean }> = ({ topo, check }) => (
  <g>
    <path d="M-28 -36 L28 -34 L27 36 L-27 34 Z" fill="#fffdf6" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    {topo && <path d="M-28 -36 L28 -34 L28 -20 L-28 -22 Z" fill={topo} stroke={L} strokeWidth={3} strokeLinejoin="round" />}
    <Fio d="M-18 -8 L18 -7 M-18 4 L14 5 M-18 16 L18 17" sw={3} op={0.55} cor={L} />
    {check && <path d="M-20 -16 l6 6 l10 -12" stroke="#c8392b" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
  </g>
);
/** bolinha vermelha de notificação "99+" */
export const Badge99: React.FC = () => (
  <g>
    <rect x={-34} y={-20} width={68} height={40} rx={20} fill="#e0453a" stroke={L} strokeWidth={3.4} />
    <text x={0} y={11} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={28} fill="#ffffff">99+</text>
  </g>
);
/** meia listrada (≈ 70 px) */
export const Meia: React.FC<{ cor?: string }> = ({ cor = "#e86a5a" }) => (
  <g>
    <path d="M-12 -40 L14 -40 L14 8 C14 22 30 22 38 26 C48 32 44 48 30 48 L-2 46 C-14 46 -14 34 -12 20 Z" fill={cor} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M-12 -30 L14 -30 M-12 -18 L14 -18" stroke="#fffaf0" strokeWidth={5} />
  </g>
);
/** bola de papel amassado */
export const BolaPapel: React.FC<{ r?: number }> = ({ r = 18 }) => (
  <g>
    <circle r={r} fill="#f4efe2" stroke={L} strokeWidth={3} />
    <Fio d={`M${-r * 0.6} ${-r * 0.2} l${r * 0.5} ${r * 0.3} l${r * 0.4} ${-r * 0.5} M${-r * 0.2} ${r * 0.5} l${r * 0.6} ${-r * 0.1}`} sw={2.4} op={0.6} cor={L} />
  </g>
);

// ================================================================== PIZZA
/** fatia de pizza: PONTA em (0,0), borda (casca) em y = −h. `mordida` corta a ponta (dentadas). */
export const FatiaPizza: React.FC<{ w?: number; h?: number; mordida?: number }> = ({ w = 200, h = 250, mordida = 0 }) => {
  const hw = w / 2;
  const m = mordida * 0.22 * h; // altura cortada da ponta
  const xm = (m / h) * hw; // meia largura na linha da mordida
  const ponta = m > 1
    ? `L${f1(xm)} ${f1(-m)} C${f1(xm * 0.5)} ${f1(-m + 14)} ${f1(xm * 0.2)} ${f1(-m + 2)} 0 ${f1(-m + 10)} C${f1(-xm * 0.2)} ${f1(-m + 2)} ${f1(-xm * 0.5)} ${f1(-m + 14)} ${f1(-xm)} ${f1(-m)}`
    : "L0 0";
  const d = `M${-hw} ${-h} C${-hw * 0.4} ${-h - 22} ${hw * 0.4} ${-h - 22} ${hw} ${-h} ${ponta} Z`;
  return (
    <g>
      <path d={d} fill="#f7c948" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {/* pingos de queijo na borda */}
      <path d={`M${-hw * 0.55} ${-h * 0.55} q-10 26 4 36 q12 -6 6 -30`} fill="#f7c948" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {/* calabresas */}
      {[[-0.38, -0.82], [0.32, -0.8], [0.02, -0.56], [-0.12, -0.32]].filter(([, y]) => -y * h > m + 20).map(([x, y], i) => (
        <g key={i} transform={`translate(${f1(x * w)} ${f1(y * h)})`}>
          <circle r={w * 0.085} fill="#c8453a" stroke={L} strokeWidth={3.4} />
          <circle cx={-4} cy={-4} r={3} fill="#e27a6c" />
        </g>
      ))}
      {/* casca */}
      <path d={`M${-hw - 8} ${-h + 4} C${-hw * 0.4} ${-h - 26} ${hw * 0.4} ${-h - 26} ${hw + 8} ${-h + 4} C${hw + 10} ${-h - 22} ${hw * 0.4} ${-h - 52} 0 ${-h - 50} C${-hw * 0.4} ${-h - 52} ${-hw - 12} ${-h - 22} ${-hw - 8} ${-h + 4} Z`}
        fill="#d98f45" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <Fio d={`M${-hw * 0.5} ${-h - 30} q20 -6 40 -4 M${hw * 0.15} ${-h - 34} q20 -2 36 4`} sw={3} op={0.5} cor={L} />
    </g>
  );
};
/** fios de queijo entre dois pontos (puxando): `k` 0..1 = esticado */
export const FiosQueijo: React.FC<{ de: [number, number]; ate: [number, number]; k: number }> = ({ de, ate, k }) => {
  if (k <= 0.01) return null;
  const [x0, y0] = de, [x1, y1] = ate;
  return (
    <g>
      {[-14, 0, 14].map((o, i) => {
        const cx = (x0 + x1) / 2 + o, cy = (y0 + y1) / 2 + 26 * k + Math.abs(o);
        const d = `M${f1(x0 + o * 0.4)} ${f1(y0)} Q${f1(cx)} ${f1(cy)} ${f1(x1 + o)} ${f1(y1)}`;
        return (
          <g key={i}>
            <path d={d} stroke={L} strokeWidth={(i === 1 ? 12 : 9) * (1 - 0.35 * k) + 3} fill="none" strokeLinecap="round" />
            <path d={d} stroke="#f7c948" strokeWidth={(i === 1 ? 12 : 9) * (1 - 0.35 * k)} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== CELULAR COM VÍDEO DE COBRA
/** celular de frente (centro 0,0), tela com vídeo de cobra (Cobra19). `bote` = a cobra da tela dá o bote. `prog` = barrinha do vídeo. */
export const CelularCobra: React.FC<{ a: number; w?: number; h?: number; bote?: number; prog?: number; id: string }> = ({ a, w = 200, h = 360, bote = 0, prog = 0.3, id }) => {
  const hw = w / 2, hh = h / 2, m = 12;
  return (
    <g>
      <rect x={-hw} y={-hh} width={w} height={h} rx={28} fill="#2e2230" stroke={L} strokeWidth={6} />
      <clipPath id={`${id}tl`}><rect x={-hw + m} y={-hh + m + 10} width={w - 2 * m} height={h - 2 * m - 20} rx={14} /></clipPath>
      <g clipPath={`url(#${id}tl)`}>
        <rect x={-hw} y={-hh} width={w} height={h} fill="#3f6a4a" />
        <rect x={-hw} y={hh * 0.35} width={w} height={hh} fill="#2f5238" />
        {[-70, -30, 20, 60].map((x, i) => <path key={i} d={`M${x} ${hh * 0.38} l-8 -26 M${x + 8} ${hh * 0.38} l3 -30 M${x + 16} ${hh * 0.38} l10 -22`} stroke="#6fae5a" strokeWidth={5} strokeLinecap="round" />)}
        <g transform={`translate(${-hw * 0.55} ${hh * 0.5}) scale(0.42)`}><Cobra19 a={a} bote={bote} s={1} /></g>
        {/* barrinha do vídeo */}
        <rect x={-hw + m + 12} y={hh - m - 34} width={w - 2 * m - 24} height={7} rx={3} fill="#ffffff" opacity={0.45} />
        <rect x={-hw + m + 12} y={hh - m - 34} width={(w - 2 * m - 24) * c01(prog)} height={7} rx={3} fill="#e0453a" />
      </g>
      <rect x={-22} y={-hh + 8} width={44} height={8} rx={4} fill="#1b1622" />
      <path d={`M${-hw + 18} ${-hh + 40} L${-hw + 18} ${-hh + 120}`} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.25} />
    </g>
  );
};

// ================================================================== GAVETEIRO (a cabeça como cômoda)
export type ItemGaveta = "tarefa" | "agenda" | "check" | "99" | "meia" | "bola" | "pizza" | "cobra" | "raiva" | "celular";
const ItemG: React.FC<{ k: ItemGaveta; a: number }> = ({ k, a }) => {
  switch (k) {
    case "tarefa": return <Tarefa />;
    case "agenda": return <Tarefa topo="#e0453a" />;
    case "check": return <Tarefa check />;
    case "99": return <Badge99 />;
    case "meia": return <Meia />;
    case "bola": return <BolaPapel />;
    case "pizza": return <g transform="rotate(180) scale(0.32) translate(0 125)"><FatiaPizza /></g>;
    case "cobra": return <g transform="translate(-10 50) scale(0.26)"><Cobra19 a={a} s={1} lingua={false} /></g>;
    case "raiva": return <MarcaRaivaP />;
    case "celular": return <g transform="scale(0.28)"><rect x={-100} y={-180} width={200} height={360} rx={28} fill="#2e2230" stroke={L} strokeWidth={14} /><rect x={-80} y={-150} width={160} height={300} rx={14} fill="#bfe3ff" /></g>;
  }
};
/** 💢 (cópia simples) */
export const MarcaRaivaP: React.FC = () => (
  <g>
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`rotate(${i * 90})`}>
        <path d="M7 -28 C8 -14 13 -8 28 -7" stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d="M7 -28 C8 -14 13 -8 28 -7" stroke="#e0453a" strokeWidth={6.5} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);
export type GavetaCfg = { abre: number; itens?: { k: ItemGaveta; x: number; rot?: number; sobe?: number }[]; treme?: number };
/** dimensões do gaveteiro (unidades locais da ovelha) */
export const GAV = { w: 172, h: 226, gav: [[-206, -146], [-138, -78], [-70, -10]] as [number, number][] } as const;
/**
 * Cômoda de 3 gavetas, base (meio de baixo) em (0,0), sobe até y = −GAV.h. `gavs[i].abre` 0..1 puxa a gaveta pra frente;
 * os itens aparecem saindo de dentro (sobem `sobe`×abre). `treme` = gaveta chacoalha (cheia).
 */
export const Gaveteiro: React.FC<{ a: number; gavs: GavetaCfg[] }> = ({ a, gavs }) => {
  const hw = GAV.w / 2;
  return (
    <g>
      {/* corpo */}
      <rect x={-hw} y={-GAV.h + 8} width={GAV.w} height={GAV.h - 8} rx={10} fill={MADEIRA_S} stroke={L} strokeWidth={5} />
      <rect x={-hw - 10} y={-GAV.h - 6} width={GAV.w + 20} height={20} rx={8} fill={MADEIRA} stroke={L} strokeWidth={5} />
      {/* gavetas: de baixo pra cima, para a de cima (aberta) cobrir a de baixo */}
      {[2, 1, 0].sort((x, y) => (gavs[x]?.abre ?? 0) - (gavs[y]?.abre ?? 0) || y - x).map((i) => {
        const [y0, y1] = GAV.gav[i];
        const g = gavs[i] ?? { abre: 0 };
        const ab = c01(g.abre);
        const tr = (g.treme ?? 0) * Math.sin(a * 46 + i * 2) * 2.2;
        const s = 1 + 0.12 * ab; // vem pra frente (cresce)
        const dy = 10 * ab;
        const cy = (y0 + y1) / 2;
        const fw = hw - 12;
        const fundo = 26 * ab; // profundidade visível da gaveta (caixa por cima da frente)
        return (
          <g key={i} transform={`translate(${f1(tr)} ${f1(dy)})`}>
            {/* buraco escuro da gaveta no móvel */}
            <rect x={-fw} y={y0} width={fw * 2} height={y1 - y0} rx={6} fill={MADEIRA_E} opacity={ab > 0.02 ? 1 : 0} transform={`translate(0 ${f1(-dy)})`} />
            <g transform={`translate(0 ${f1(cy)}) scale(${f1(s)}) translate(0 ${f1(-cy)})`}>
              {/* caixa da gaveta (laterais) */}
              {ab > 0.02 && <path d={`M${-fw} ${y0} L${-fw + 8} ${f1(y0 - fundo)} L${fw - 8} ${f1(y0 - fundo)} L${fw} ${y0} Z`} fill="#8a5a3b" stroke={L} strokeWidth={4} strokeLinejoin="round" />}
              {/* itens saindo */}
              {ab > 0.02 && g.itens?.map((it, j) => (
                <g key={j} transform={`translate(${it.x} ${f1(y0 - fundo * 0.5 - (it.sobe ?? 30) * ab + Math.sin(a * 7 + j) * 2 * (g.treme ?? 0))}) rotate(${it.rot ?? 0})`}>
                  <ItemG k={it.k} a={a} />
                </g>
              ))}
              {/* frente */}
              <rect x={-fw} y={y0} width={fw * 2} height={y1 - y0} rx={8} fill={MADEIRA} stroke={L} strokeWidth={4.5} />
              <path d={`M${-fw + 12} ${y0 + 10} L${fw - 30} ${y0 + 10}`} stroke="#e2b384" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
              <ellipse cx={0} cy={cy} rx={14} ry={8} fill={OURO} stroke={L} strokeWidth={3.4} />
            </g>
          </g>
        );
      })}
      {/* pezinhos de bola (charme de cômoda) — atrás da cabeça, mas aparecem no pulo */}
    </g>
  );
};

/**
 * OvelhaPijama sentada com a CABEÇA-CÔMODA. Coordenadas locais da ovelha (pés na origem). `sai` 0..1(+mola) = o gaveteiro brota de dentro da cabeça
 * (escala Y em mola a partir da base escondida atrás da lã) e leva o gorro por cima. `pulo` 0..1 = gorro dá um pulinho extra.
 * Os demais props vão para a OvelhaPijama (sempre sentada, sem gorro próprio).
 */
export const OvelhaGaveta: React.FC<OvelhaPijamaProps & { a: number; sai: number; gavs: GavetaCfg[]; pulo?: number; gorroBal?: number }> = ({ a, sai, gavs, pulo = 0, gorroBal = 0, incl = 0, ...p }) => {
  const oy = 18;
  const base = -214 + oy; // atrás da lã do alto da cabeça
  const sy = Math.max(0, sai);
  const sx = mixN(0.55, 1, c01(sai));
  const topo = base - GAV.h * sy; // y do tampo
  // gorro: no sai=0 fica na cabeça (y original); depois acompanha o tampo + pulinho
  const gy = topo - base; // = −GAV.h × sai
  return (
    <g>
      <g transform={`rotate(${incl} 0 ${-134 + oy})`}>
        {sy > 0.01 && (
          <g transform={`translate(0 ${base}) scale(${f1(sx)} ${f1(sy)})`}>
            <Gaveteiro a={a} gavs={gavs} />
          </g>
        )}
      </g>
      <OvelhaPijama {...p} incl={incl} sentada comGorro={false} />
      <g transform={`rotate(${incl} 0 ${-134 + oy}) translate(0 ${f1(gy - 70 * pulo)}) rotate(${f1(-8 * pulo)} 0 ${-230 + oy})`}>
        <g transform={`translate(0 ${oy})`}><GorroSolto balanco={gorroBal} /></g>
      </g>
    </g>
  );
};

// ================================================================== PLACA "AVISO" + CARIMBO GRANDE
/** placa amarela de aviso (centro 0,0), ≈ 520×220. */
export const PlacaAviso: React.FC<{ txt?: string }> = ({ txt = "AVISO" }) => (
  <g>
    <path d="M-262 -104 L258 -112 L266 108 L-258 116 Z" fill={L} opacity={0.25} transform="translate(10 14)" />
    <path d="M-262 -104 L258 -112 L266 108 L-258 116 Z" fill="#f6c84a" stroke={L} strokeWidth={8} strokeLinejoin="round" />
    <clipPath id="i1plc"><path d="M-262 -104 L258 -112 L266 108 L-258 116 Z" /></clipPath>
    <g clipPath="url(#i1plc)">
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-300 + i * 44} -130 l-30 40 l18 0 l30 -40 Z`} fill={L} opacity={0.85} />)}
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-300 + i * 44} 92 l-30 40 l18 0 l30 -40 Z`} fill={L} opacity={0.85} />)}
    </g>
    {/* triângulo ! */}
    <g transform="translate(-170 6)">
      <path d="M0 -58 L54 42 L-54 42 Z" fill="#fffaf0" stroke={L} strokeWidth={7} strokeLinejoin="round" />
      <path d="M0 -26 L0 10" stroke={L} strokeWidth={12} strokeLinecap="round" />
      <circle cx={0} cy={28} r={7} fill={L} />
    </g>
    <text x={60} y={42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={118} fill={L} letterSpacing={3}>{txt}</text>
  </g>
);
/** carimbo vermelho grande (a = tempo) que cai de 2,4× e amassa ao bater em `de`. Centro (0,0). */
export const CarimboGrande: React.FC<{ a: number; de: number; linhas: string[]; tam?: number; rot?: number }> = ({ a, de, linhas, tam = 96, rot = -9 }) => {
  if (a < de - 0.12) return null;
  const kk = c01((a - (de - 0.12)) / 0.45);
  const s0 = kk < 0.27 ? mixN(2.4, 0.9, (kk / 0.27) ** 2) : kk < 0.6 ? mixN(0.9, 1.05, (kk - 0.27) / 0.33) : mixN(1.05, 1, (kk - 0.6) / 0.4);
  const op = c01(kk * 5);
  const maxLen = Math.max(...linhas.map((l) => l.length));
  const w = maxLen * tam * 0.56 + 70, h = linhas.length * tam * 1.02 + 50;
  const VR = COR.verm;
  return (
    <g transform={`rotate(${rot}) scale(${f1(s0)})`} opacity={op}>
      <g filter="url(#tintaFixa)">
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="#fffaf0" opacity={0.9} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="none" stroke={VR} strokeWidth={13} />
        <rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} rx={8} fill="none" stroke={VR} strokeWidth={4.5} />
        {linhas.map((l, i) => (
          <text key={i} x={0} y={f1(-h / 2 + 25 + tam * 0.86 + i * tam * 1.02)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={VR} letterSpacing={3}>{l}</text>
        ))}
      </g>
    </g>
  );
};

// ================================================================== RELÓGIO 00:00 + BAGUNÇA DO QUARTO
/** relógio digital "00:00" (centro 0,0, ≈ 150×70); `pisca` = os dois pontos piscando */
export const Relogio00: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-80} y={-40} width={160} height={78} rx={14} fill="#3a2a2a" stroke={L} strokeWidth={5} />
    <rect x={-66} y={-28} width={132} height={54} rx={6} fill="#1c1414" />
    <text x={0} y={16} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill="#ff5a3c" letterSpacing={2}>{Math.sin(a * Math.PI * 2) > -0.2 ? "00:00" : "00 00"}</text>
    <circle cx={0} cy={0} r={70} fill="#ff5a3c" opacity={0.08} />
  </g>
);
/** bagunça no chão do quarto (roupas, papel, caixa de pizza). (x, y) = chão. */
export const Bagunca: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#t2)">
    {/* caixa de pizza aberta */}
    <g transform="translate(-300 40) rotate(-6)">
      <path d="M-90 -120 L90 -120 L100 -10 L-100 -10 Z" fill="#c9a77a" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
      <rect x={-104} y={-14} width={208} height={40} rx={4} fill="#dcc096" stroke={L} strokeWidth={4.5} />
      <path d="M-60 -10 Q-10 -26 50 -10" stroke="#d98f45" strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
    {/* camiseta jogada */}
    <path d="M100 30 L140 0 L180 14 L220 0 L262 30 L246 52 L226 40 L230 70 L130 72 L134 42 L116 54 Z" fill="#e8a33c" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
    <g transform="translate(-80 52) rotate(70)"><Meia cor="#5a8fd1" /></g>
    <g transform="translate(20 66)"><BolaPapel r={20} /></g>
    <g transform="translate(330 60)"><BolaPapel r={16} /></g>
    {/* livros */}
    <g transform="translate(-480 60)">
      <rect x={-70} y={-24} width={140} height={26} rx={4} fill="#7a9b5e" stroke={L} strokeWidth={4} />
      <rect x={-60} y={-50} width={124} height={26} rx={4} fill="#c8453a" stroke={L} strokeWidth={4} transform="rotate(-4)" />
    </g>
  </g>
);
