// Ep. 18 — OBJETOS no traço v2 (linha #3b2416, cor chapada). Cada um com a origem anotada.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { Fio, laPath, Pt } from "../../estilo/v2/base";
import { rng } from "../../estilo/pecas";
import { AviaoPapel as AviaoPapel05, RelogioDigital } from "../../curtos/05-celular-na-cama/elenco_terceiro";
import { cl, CREME, f1, L, lerp, mixCor, OURO, OURO_C, OURO_E, st, suave } from "./elenco_util";

/* ------------------------------------------------------------------ pena e rolo */
/** Pena de escrever. Origem = ponta (bico); a pena sobe pra cima-direita. ≈ 120 de comprimento em s=1. */
export const Pena: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = -30 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M0 0 C6 -36 10 -80 8 -132 C-14 -118 -20 -86 -16 -58 C-22 -66 -24 -50 -14 -38 C-12 -24 -6 -12 0 0 Z" fill="#f6f0e2" {...st(3.4)} />
    <path d="M8 -132 C26 -112 30 -80 20 -50 C26 -54 26 -40 18 -30 C12 -18 6 -8 0 0" fill="#e6dcc6" {...st(3.4)} />
    <path d="M0 0 C4 -40 7 -86 8 -132" fill="none" stroke={L} strokeWidth={2.4} />
    <Fio d="M-12 -70 L2 -78 M-14 -92 L4 -102 M14 -66 L4 -74 M18 -94 L6 -100" sw={2} op={0.45} cor={L} />
    <path d="M0 0 L-2 6" stroke={L} strokeWidth={4} strokeLinecap="round" />
  </g>
);

/**
 * Rolo/pergaminho aberto (deitado) com linhas sendo escritas. Centro na origem; ≈ w×h.
 * `escreve` 0..1 = quanto já foi escrito; `pena` desenha a pena na ponta da linha atual (mexendo com `a`);
 * `texto` = linhas de texto (aparecem conforme `escreve`) em vez de risquinhos.
 */
export const PenaRolo: React.FC<{ w?: number; h?: number; escreve?: number; a?: number; pena?: boolean; linhas?: number; texto?: string[]; tam?: number; cor?: string }> = ({
  w = 220, h = 120, escreve = 1, a = 0, pena = true, linhas = 4, texto, tam = 22, cor = "#f4e1b9",
}) => {
  const nL = texto ? texto.length : linhas;
  const tot = cl(escreve) * nL;
  const x0 = -w / 2 + 22, x1 = w / 2 - 22, y0 = -h / 2 + 22, dy = (h - 38) / Math.max(1, nL);
  const cur = Math.min(nL - 1, Math.floor(tot));
  const frac = tot - Math.floor(tot);
  const penaPt: Pt = [lerp(x0, x1 - (cur === nL - 1 ? 24 : 0), tot >= nL ? 1 : frac) + Math.sin(a * 16) * 2, y0 + cur * dy + 6 + Math.sin(a * 23) * 1.5];
  return (
    <g>
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 + 3} L${w / 2 - 2} ${h / 2} L${-w / 2 + 2} ${h / 2 - 3} Z`} fill={cor} {...st()} />
      {Array.from({ length: nL }, (_, i) => {
        const k = cl(tot - i);
        if (k <= 0) return null;
        const y = y0 + i * dy + 6;
        if (texto) return <text key={i} x={x0} y={y + tam * 0.35} fontFamily={FONTE.mao} fontSize={tam} fill="#3b2416" opacity={0.85} clipPath={undefined}>{texto[i].slice(0, Math.ceil(texto[i].length * k))}</text>;
        const xe = lerp(x0, x1 - (i === nL - 1 ? 24 : 0) - (i % 2) * 10, k);
        let d = `M${x0} ${y}`;
        for (let x = x0 + 8; x <= xe; x += 8) d += ` L${f1(x)} ${f1(y + ((x / 8) % 2 ? -2.2 : 2.2))}`;
        return <path key={i} d={d} fill="none" stroke="#3b2416" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />;
      })}
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${(l * w) / 2} 0)`}>
          <rect x={-11} y={-h / 2 - 8} width={22} height={h + 16} rx={10} fill={mixCor(cor, "#c9a46a", 0.4)} {...st()} />
          <ellipse cx={0} cy={-h / 2 - 8} rx={11} ry={5} fill={mixCor(cor, "#ffffff", 0.3)} {...st(3)} />
        </g>
      ))}
      {pena && <g transform={`translate(${f1(penaPt[0])} ${f1(penaPt[1])})`}><Pena s={0.7} rot={-24} /></g>}
    </g>
  );
};

/* ------------------------------------------------------------------ carta numerada */
/** Cadeado dourado (origem = centro do corpo). */
export const Cadeado: React.FC<{ s?: number; brilho?: number }> = ({ s = 1, brilho = 0 }) => (
  <g transform={`scale(${s})`}>
    {brilho > 0 && <circle r={48} fill={OURO_C} opacity={brilho * 0.8} filter="url(#bri2)" />}
    <path d="M-16 -10 L-16 -26 C-16 -48 16 -48 16 -26 L16 -10" fill="none" stroke={L} strokeWidth={13} strokeLinecap="round" />
    <path d="M-16 -10 L-16 -26 C-16 -48 16 -48 16 -26 L16 -10" fill="none" stroke="#d9c49a" strokeWidth={6} strokeLinecap="round" />
    <rect x={-28} y={-14} width={56} height={44} rx={9} fill={OURO} {...st()} />
    <path d="M-20 -6 L20 -6" stroke="#fff3c4" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    <circle cx={0} cy={6} r={6} fill={L} />
    <path d="M-3 8 L-4 20 L4 20 L3 8 Z" fill={L} />
  </g>
);
/**
 * Carta/envelope de papel com número grande no selo de cera. Centro na origem; ≈ w × 0,68w.
 * `abre` 0..1 = aba abre e a carta sobe; `cadeado` 0..1 = cadeado dourado entra; `brilho` 0..1 = luz; `treme` 0..1 (com `a`).
 */
export const CartaNumerada: React.FC<{ n: number | string; w?: number; abre?: number; cadeado?: number; brilho?: number; treme?: number; a?: number; virada?: boolean; id?: string }> = ({
  n, w = 220, abre = 0, cadeado = 0, brilho = 0, treme = 0, a = 0, virada = false, id = "cn",
}) => {
  const h = w * 0.68, ab = suave(abre);
  const rot = Math.sin(a * 38) * 4 * treme;
  const cid = `${id}${n}c`;
  return (
    <g transform={`rotate(${f1(rot)})`}>
      {brilho > 0 && <ellipse rx={w * 0.85} ry={h * 0.95} fill={OURO_C} opacity={0.75 * brilho} filter="url(#bri2)" />}
      {/* parte de trás e aba aberta */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#e8d6b0" {...st()} />
      {ab > 0.02 && <path d={`M${-w / 2} ${-h / 2} L0 ${f1(-h / 2 - h * 0.62 * ab)} L${w / 2} ${-h / 2} Z`} fill="#e8d6b0" {...st()} />}
      {/* carta subindo */}
      {ab > 0.02 && (
        <g>
          <clipPath id={cid}><rect x={-w} y={-h * 3} width={w * 2} height={h * 3 + h * 0.15} /></clipPath>
          <g clipPath={`url(#${cid})`} transform={`translate(0 ${f1(-h * 0.7 * ab)})`}>
            <rect x={-w / 2 + 16} y={-h / 2 + 10} width={w - 32} height={h - 20} rx={4} fill={CREME} {...st()} />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-w / 2 + 34} ${-h / 2 + 34 + i * 18} L${w / 2 - 34 - (i === 3 ? 40 : 0)} ${-h / 2 + 34 + i * 18}`} stroke={L} strokeWidth={2.4} opacity={0.4} strokeLinecap="round" />)}
          </g>
        </g>
      )}
      {/* frente do envelope (bolso em V) */}
      <path d={`M${-w / 2} ${-h / 2 + 8} L0 ${h * 0.08} L${w / 2} ${-h / 2 + 8} L${w / 2} ${h / 2 - 8} C${w / 2} ${h / 2} ${w / 2 - 8} ${h / 2} ${w / 2 - 8} ${h / 2} L${-w / 2 + 8} ${h / 2} C${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 8} ${-w / 2} ${h / 2 - 8} Z`} fill="#f6ead0" {...st()} />
      <path d={`M${-w / 2 + 4} ${h / 2 - 6} L${-w * 0.1} ${h * 0.02} M${w / 2 - 4} ${h / 2 - 6} L${w * 0.1} ${h * 0.02}`} stroke={L} strokeWidth={3} opacity={0.4} />
      {/* aba fechada */}
      {ab <= 0.02 && <path d={`M${-w / 2} ${-h / 2 + 2} C${-w / 2} ${-h / 2 - 2} ${-w / 2 + 6} ${-h / 2} ${-w / 2 + 8} ${-h / 2} L${w / 2 - 8} ${-h / 2} C${w / 2 - 4} ${-h / 2} ${w / 2} ${-h / 2 - 2} ${w / 2} ${-h / 2 + 2} L0 ${h * 0.16} Z`} fill="#fbf2dc" {...st()} />}
      {/* selo com número (ou número escrito no verso) */}
      {!virada ? (
        <g transform={`translate(0 ${ab > 0.02 ? h * 0.18 : h * 0.12})`}>
          <path d={laPath(0, 0, w * 0.17, w * 0.17, 9, 21, 0.4)} fill="#b8432e" {...st()} />
          <circle r={w * 0.12} fill="none" stroke="#8f3427" strokeWidth={3} />
          <text y={w * 0.075} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={w * 0.2} fill="#fbe7d0">{n}</text>
        </g>
      ) : (
        <text y={h * 0.32} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={w * 0.34} fill={L}>{n}</text>
      )}
      {cadeado > 0 && <g transform={`translate(${w * 0.34} ${h * 0.24}) scale(${f1(suave(cadeado) * (1 + 0.2 * Math.sin(cl(cadeado) * Math.PI)))})`}><Cadeado s={w / 260} brilho={brilho} /></g>}
      {brilho > 0.3 && [0, 1, 2, 3].map((i) => {
        const ang = i * 1.7 + a * 0.6, r = w * (0.62 + 0.06 * Math.sin(a * 3 + i));
        return <path key={i} transform={`translate(${f1(Math.cos(ang) * r)} ${f1(Math.sin(ang) * r * 0.7)}) scale(${f1(0.6 + 0.4 * Math.sin(a * 5 + i * 2))})`} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill="#fff8dc" stroke={OURO_E} strokeWidth={1.6} opacity={brilho} />;
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ nuvenzinha de ansiedade */
/** Nuvenzinha cinza de ansiedade com carinha preocupada e um rabisco em cima. Centro na origem; ≈ 150×100 (s=1). cara: "preocupada" | "tonta" (barrada) | "brava". */
export const NuvemAnsiedade: React.FC<{ s?: number; a?: number; cara?: "preocupada" | "tonta" | "brava"; rabisco?: boolean; cor?: string; seed?: number; amassa?: [number, number] }> = ({
  s = 1, a = 0, cara = "preocupada", rabisco = true, cor = "#a9a5b2", seed = 3, amassa = [1, 1],
}) => {
  const bob = Math.sin(a * 3 + seed) * 3;
  return (
    <g transform={`translate(0 ${f1(bob)}) scale(${s * amassa[0]} ${s * amassa[1]})`}>
      {rabisco && <path transform={`translate(18 -58) rotate(${f1(a * 90 + seed * 40)})`} d="M0 0 C8 -10 20 -4 14 6 C8 16 -10 12 -10 0 C-10 -16 14 -22 24 -8 C34 6 20 24 4 22" fill="none" stroke="#5d5866" strokeWidth={3.6} strokeLinecap="round" />}
      <path d={laPath(0, 0, 74, 42, 10, seed, 0.25)} fill={cor} {...st()} />
      <path d="M-66 14 C-40 34 40 34 66 12 C60 30 40 40 0 40 C-40 40 -60 30 -66 14 Z" fill="#6b6478" opacity={0.25} />
      <ellipse cx={-30} cy={-20} rx={16} ry={7} fill="#fff" opacity={0.35} transform="rotate(-15 -30 -20)" />
      {cara === "tonta" ? (
        <g {...st(3)} fill="none">
          {[-18, 18].map((x) => <path key={x} d={`M${x - 7} -7 L${x + 7} 7 M${x + 7} -7 L${x - 7} 7`} />)}
          <path d="M-10 18 q5 -6 10 0 q5 6 10 0" />
        </g>
      ) : (
        <g>
          {[-18, 18].map((x, i) => <g key={x}><ellipse cx={x} cy={0} rx={5.4} ry={7} fill={L} /><circle cx={x - 1.6} cy={-2.4} r={1.8} fill="#fff" />
            <path d={cara === "brava" ? `M${x - (i ? 10 : -10)} -16 L${x + (i ? 8 : -8)} -9` : `M${x + (i ? 10 : -10)} -15 Q${x} -19 ${x - (i ? 8 : -8)} -12`} stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" /></g>)}
          <path d={cara === "brava" ? "M-9 18 Q0 12 9 18" : "M-12 18 q4 -5 8 0 q4 5 8 0 q4 -5 8 0"} fill="none" {...st(3)} />
          <path d="M42 -12 q6 8 0 12 q-6 -4 0 -12 z" fill="#bfe3f2" {...st(2)} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ pilha de problemas */
/** Pilha de problemas na mesa: papéis/contas, rolos, lacre, tinteiro. Base na origem; ≈ w × 0,8w. */
export const PilhaProblemas: React.FC<{ w?: number; a?: number; corrente?: boolean }> = ({ w = 280, a = 0, corrente = false }) => {
  const r = rng(11);
  const folhas = Array.from({ length: 6 }, (_, i) => ({ y: -12 - i * 16, rot: (r() - 0.5) * 10, dx: (r() - 0.5) * 24 }));
  return (
    <g transform={`scale(${w / 280})`}>
      <ellipse cx={4} cy={4} rx={150} ry={12} fill={L} opacity={0.14} />
      {folhas.map((f, i) => (
        <g key={i} transform={`translate(${f1(f.dx)} ${f.y}) rotate(${f1(f.rot)})`}>
          <rect x={-90} y={-12} width={180} height={20} rx={3} fill={i % 2 ? "#f6edd8" : "#efe2c2"} {...st(3.4)} />
          <path d="M-74 -3 L60 -3" stroke={L} strokeWidth={2} opacity={0.3} />
        </g>
      ))}
      {/* conta com selo vermelho em cima */}
      <g transform="translate(-16 -126) rotate(-6)">
        <rect x={-62} y={-44} width={124} height={88} rx={4} fill={CREME} {...st()} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-46 ${-26 + i * 16} L${30 - (i % 2) * 20} ${-26 + i * 16}`} stroke={L} strokeWidth={2.4} opacity={0.35} />)}
        <circle cx={38} cy={24} r={13} fill="#b8432e" {...st(3)} />
        <text x={-8} y={36} fontFamily={FONTE.titulo} fontSize={22} fill="#b4452f" textAnchor="middle">!</text>
      </g>
      {/* rolos */}
      {[[96, -26, -14, "#e8d3a6"], [-108, -40, 18, "#dcc597"], [70, -82, -30, "#f0dfb8"]].map(([x, y, rot, c], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <rect x={-56} y={-15} width={112} height={30} rx={14} fill={c as string} {...st()} />
          <ellipse cx={56} cy={0} rx={8} ry={15} fill={mixCor(c as string, "#ffffff", 0.3)} {...st(3)} />
          <path d="M-20 -15 L-20 15" stroke="#b8432e" strokeWidth={6} />
        </g>
      ))}
      {/* tinteiro */}
      <g transform="translate(-118 -6)">
        <path d="M-18 0 L-22 -26 C-22 -34 22 -34 22 -26 L18 0 Z" fill="#3c4a5a" {...st()} />
        <rect x={-10} y={-40} width={20} height={10} rx={3} fill="#2a2f38" {...st(2.6)} />
      </g>
      {corrente && <path d="M-60 -4 q30 -20 60 0 q30 20 60 0" fill="none" stroke="#8d9297" strokeWidth={8} strokeDasharray="12 6" strokeLinecap="round" />}
      {void a}
    </g>
  );
};

/* ------------------------------------------------------------------ torneira */
/**
 * Torneira de pia com água jorrando (animada com `a`). Origem = base da torneira na bancada; o bico fica em (74, −86)
 * e a água cai até y = −86 + queda. `aberta` 0..1.
 */
export const Torneira: React.FC<{ a?: number; aberta?: number; queda?: number; respingo?: boolean; id?: string }> = ({ a = 0, aberta = 1, queda = 170, respingo = true, id = "tor" }) => {
  const k = cl(aberta), larg = 6 + 12 * k, y0 = -86, y1 = y0 + queda;
  const cid = `${id}ag`;
  return (
    <g>
      {k > 0 && (
        <g>
          <clipPath id={cid}><rect x={50} y={y0} width={50} height={queda} /></clipPath>
          <g clipPath={`url(#${cid})`}>
            <path d={`M${74 - larg / 2} ${y0} C${74 - larg / 2} ${y0 + 40} ${74 - larg / 2 - 2} ${y1 - 30} ${74 - larg / 2 - 3} ${y1} L${74 + larg / 2 + 3} ${y1} C${74 + larg / 2 + 2} ${y1 - 30} ${74 + larg / 2} ${y0 + 40} ${74 + larg / 2} ${y0} Z`} fill="#a9d9f0" stroke={L} strokeWidth={3} opacity={0.95} />
            <path d={`M74 ${y0} L74 ${y1}`} stroke="#fff" strokeWidth={3} strokeDasharray="14 22" strokeDashoffset={f1(-a * 420)} opacity={0.9} strokeLinecap="round" />
            <path d={`M${74 - larg * 0.25} ${y0} L${74 - larg * 0.25} ${y1}`} stroke="#6fb3d6" strokeWidth={2} strokeDasharray="8 30" strokeDashoffset={f1(-a * 380 + 11)} opacity={0.8} strokeLinecap="round" />
          </g>
          {respingo && (
            <g>
              <path d={`M${54} ${y1} q20 ${-12 - 4 * Math.sin(a * 30)} 40 0`} fill="none" stroke="#7fc3e4" strokeWidth={3.4} strokeLinecap="round" />
              {[0, 1, 2, 3, 4].map((i) => {
                const ph = (a * 2.6 + i * 0.21) % 1, l = i % 2 ? 1 : -1;
                const x = 74 + l * (10 + ph * 34 + i * 3), y = y1 - Math.sin(ph * Math.PI) * (18 + i * 4);
                return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(3.4 * (1 - ph * 0.5) * k)} fill="#a9d9f0" stroke={L} strokeWidth={1.6} opacity={1 - ph} />;
              })}
            </g>
          )}
        </g>
      )}
      {/* corpo cromado */}
      <path d="M-24 0 L-20 -16 L20 -16 L24 0 Z" fill="#c9d1d6" {...st()} />
      <path d="M-14 -16 L-14 -86 C-14 -112 8 -118 40 -116 C66 -114 80 -104 80 -86 L68 -86 C68 -98 58 -102 40 -102 C18 -102 14 -96 14 -86 L14 -16 Z" fill="#d6dde1" {...st()} />
      <path d="M-6 -24 L-6 -84 C-6 -100 6 -108 30 -110" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
      <rect x={64} y={-90} width={20} height={8} rx={3} fill="#aab4ba" {...st(3)} />
      {/* registro (gira quando abre) */}
      <g transform={`translate(0 -126) rotate(${f1(k * 70)})`}>
        <rect x={-30} y={-6} width={60} height={12} rx={6} fill="#d6dde1" {...st(3.4)} />
        <circle r={9} fill="#b8432e" {...st(3)} />
      </g>
      <rect x={-6} y={-122} width={12} height={10} fill="#c9d1d6" {...st(2.6)} />
    </g>
  );
};

/* ------------------------------------------------------------------ relógio, placa, avião */
/** Relógio digital do criado-mudo, padrão "03:12". Base no centro de baixo; 200×108 em w=200. */
export const Relogio: React.FC<{ txt?: string; pisca?: boolean | number; cor?: string; w?: number }> = ({ txt = "03:12", ...r }) => <RelogioDigital txt={txt} {...r} />;

/** Folha de papel com texto livre (linhas separadas por "\n"), fita nos cantos. Centro na origem. */
export const PlacaPapel: React.FC<{ texto: string; tam?: number; rot?: number; cor?: string; fundo?: string; fita?: boolean; w?: number; risco?: number }> = ({
  texto, tam = 56, rot = -2, cor = L, fundo = "#f6edd8", fita = true, w, risco = 0,
}) => {
  const ls = texto.split("\n");
  const W = w ?? Math.max(...ls.map((t) => t.length)) * tam * 0.56 + tam * 1.2;
  const H = ls.length * tam * 1.08 + tam * 0.8;
  return (
    <g transform={`rotate(${rot})`}>
      <path d={`M${-W / 2} ${-H / 2 + 4} L${W / 2} ${-H / 2} L${W / 2 + 4} ${H / 2} L${-W / 2 + 2} ${H / 2 + 3} Z`} fill={fundo} {...st(4.5)} />
      {ls.map((t, i) => <text key={i} x={0} y={-H / 2 + tam * 0.4 + tam * 0.92 + i * tam * 1.08} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor}>{t}</text>)}
      {fita && [[-1, -1], [1, -1]].map(([x, y], i) => <rect key={i} x={x * W / 2 - 24} y={y * H / 2 - 10} width={48} height={20} fill="#efe3b8" opacity={0.85} stroke={L} strokeWidth={2} transform={`rotate(${x * 28} ${x * W / 2} ${y * H / 2})`} />)}
      {risco > 0 && [0, 1].map((i) => {
        const len = Math.hypot(W + 20, H - 12), kk = cl(risco * 2 - i);
        const d = i ? `M${W / 2 + 10} ${-H / 2 + 6} L${-W / 2 - 10} ${H / 2 - 6}` : `M${-W / 2 - 10} ${-H / 2 + 6} L${W / 2 + 10} ${H / 2 - 6}`;
        return kk > 0 ? <path key={i} d={d} stroke="#c8372d" strokeWidth={16} strokeLinecap="round" strokeDasharray={`${f1(len * kk)} ${f1(len)}`} /> : null;
      })}
    </g>
  );
};

/** Avião de papel (ícone de enviar) do curto 05. Centro na origem; ≈ 170×120. */
export const AviaoPapel = AviaoPapel05;

void OURO;
