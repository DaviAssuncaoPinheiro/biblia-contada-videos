// Ep. 18 — PARTE 3, peças da PAUSA "EU QUERO" (mesmo CTA do ep. 17, reancorado nas falas deste episódio)
// e do pedido de comentário M1 (balões "DE DIA" / "DE MADRUGADA" com ícones desenhados, contador, seta).
// O celular, a tela de comentários, o balão que digita, os corações e a seta vêm do ep. 17 (extra2.tsx, só importados).
// A tela com os PRINTS REAIS do app (public/ep17/app/*.png) foi copiada do planos2 do ep. 17 (lá não é exportada).
import React from "react";
import { Easing, staticFile } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Raios } from "../../estilo/pecas";
import { amassa, balanco } from "../../estilo/dinamica";
import { ir, linear, mola } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { CelularGrande, SH, SW, TelaComentarios } from "../17-como-vencer-a-tentacao/extra2";
import { F, k01, S_ } from "./comum";
import { fimPalavra, palavra, T } from "./tempos";

type Pt = [number, number];
const L = "#3b2416";
const sai = Easing.out(Easing.cubic);
/** âncora numa palavra; se a narração mudar e a palavra sumir, cai no início do bloco (nunca quebra o vídeo) */
export const w3 = (bloco: string, txt: string, n = 1) => {
  try { return palavra(bloco, txt, n); } catch { return T[bloco]; }
};
export const fw3 = (bloco: string, txt: string, n = 1) => {
  try { return fimPalavra(bloco, txt, n); } catch { return T[bloco] + 1; }
};

/** palavras da pausa */
export const MP = {
  pausa: T.P1, rapida: w3("P1", "rápida"),
  eu: T.P2, fiz: w3("P2", "fiz"), biblia: w3("P2", "Bíblia"), inteira: w3("P2", "inteira"), explicada: w3("P2", "explicada"), fimExpl: fw3("P2", "explicada"),
  comenta: w3("P3", "comenta"), euQ: w3("P3", "eu"), quero: w3("P3", "quero"), fimQuero: fw3("P3", "quero"), que: w3("P3", "que"), mando: w3("P3", "mando"),
  agora: T.P4, volta: w3("P4", "volta"), fimVolta: fw3("P4", "volta"),
};

/** letras visíveis de um texto digitado entre t0 e t1 */
export const digita = (a: number, t0: number, t1: number, n: number) => (a < t0 ? 0 : ir(a, t0, t1, 0, n + 0.99, linear));

// =========================================================================================== telas do app (prints reais)
const PW = (SH - 40) * (1170 / 2532);
const PX0 = (SW - PW) / 2;
/** print REAL do app com barra de status; z = zoom lento; `marca` 0..1 = círculo vermelho à mão em volta de "Com ansiedade" (tela "sentir") */
const TelaPrint: React.FC<{ n: string; z?: number; marca?: number }> = ({ n, z = 0, marca = 0 }) => {
  // "Com ansiedade" no print "sentir": caixa (19..169, 277..313) num print de 390×844 → coordenadas da tela
  const u = PW / 390, mx = PX0 + 94 * u, my = 40 + 295 * u;
  const rx = 84 * u, ry = 26 * u, comp = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2) * 1.15;
  return (
    <g>
      <rect x={0} y={0} width={SW} height={SH} fill="#ffffff" />
      <g transform={`translate(${SW / 2} 40) scale(${1 + 0.05 * z}) translate(${-SW / 2} -40)`}>
        <image href={staticFile(`ep17/app/${n}.png`)} x={PX0} y={40} width={PW} height={SH - 40} preserveAspectRatio="xMidYMin meet" />
        {marca > 0 && (
          <g>
            <rect x={mx - rx} y={my - ry} width={rx * 2} height={ry * 2} rx={ry} fill="#f6d55c" opacity={0.35 * Math.min(1, marca * 2)} />
            <path d={`M${mx + rx * 0.9} ${my - ry * 0.9} C${mx + rx * 1.25} ${my + ry * 0.2} ${mx + rx * 0.6} ${my + ry * 1.35} ${mx} ${my + ry * 1.25} C${mx - rx * 0.9} ${my + ry * 1.2} ${mx - rx * 1.3} ${my + ry * 0.2} ${mx - rx * 1.0} ${my - ry * 0.7} C${mx - rx * 0.6} ${my - ry * 1.5} ${mx + rx * 0.6} ${my - ry * 1.55} ${mx + rx * 1.1} ${my - ry * 0.4}`}
              fill="none" stroke={COR.verm} strokeWidth={5} strokeLinecap="round" strokeDasharray={comp} strokeDashoffset={comp * (1 - Math.min(1, marca))} />
          </g>
        )}
      </g>
      <rect x={0} y={0} width={SW} height={40} fill="#ffffff" />
      <text x={34} y={28} fontFamily="Arial, sans-serif" fontWeight={700} fontSize={16} fill="#111">9:41</text>
      <g transform={`translate(${SW - 66} 16)`} fill="none" stroke="#111" strokeWidth={1.8}>
        <rect x={0} y={0} width={26} height={12} rx={3} /><rect x={3} y={3} width={17} height={6} fill="#111" stroke="none" /><path d="M28 4 l0 5" />
      </g>
    </g>
  );
};
const zoom = (a: number, t0: number, t1: number) => k01(a, t0, t1 + 0.6);

type Tela = { t: number; el: (a: number) => React.ReactNode };
// início do app → biblioteca → capítulos de livros diferentes (Gn, Mt) → capítulo explicado (personagens conversando)
// → "Como você está hoje?" com "Com ansiedade" circulado → comentários
const TELAS: Tela[] = [
  { t: MP.fiz - 0.05, el: (a) => <TelaPrint n="home" z={zoom(a, MP.fiz, MP.biblia)} /> },
  { t: MP.biblia - 0.05, el: (a) => <TelaPrint n="biblioteca" z={zoom(a, MP.biblia, MP.inteira)} /> },
  { t: MP.inteira - 0.05, el: (a) => <TelaPrint n="criacao" z={zoom(a, MP.inteira, MP.inteira + 0.25)} /> },
  { t: MP.inteira + 0.2, el: (a) => <TelaPrint n="mateus_sermao" z={zoom(a, MP.inteira + 0.25, MP.explicada)} /> },
  { t: MP.explicada - 0.05, el: (a) => <TelaPrint n="conversa_jose" z={zoom(a, MP.explicada, MP.explicada + 0.4)} /> },
  { t: MP.explicada + 0.3, el: (a) => <TelaPrint n="sentir" z={zoom(a, MP.explicada + 0.3, T.P3)} marca={k01(a, MP.explicada + 0.4, MP.explicada + 0.65)} /> },
  {
    t: T.P3 - 0.08,
    el: (a) => <TelaComentarios a={a} txt={a >= MP.que ? "" : "EU QUERO".slice(0, Math.floor(digita(a, MP.euQ, MP.fimQuero - 0.05, 8)))} enviado={a >= MP.que ? a - MP.que : -1} link={k01(a, MP.mando + 0.1, MP.mando + 0.45)} />,
  },
];

/** tela bloqueada antes do "fiz": relógio + notificação do canal */
const TelaBloqueio: React.FC<{ a: number }> = ({ a }) => {
  const k = mola(a, T.P2 - 0.05, { damping: 13, stiffness: 220 });
  return (
    <g>
      <rect x={0} y={0} width={SW} height={SH} fill="#1f1b29" />
      <rect x={0} y={0} width={SW} height={SH * 0.5} fill="#2c2440" opacity={0.8} />
      <text x={SW / 2} y={170} textAnchor="middle" fontFamily="Lon" fontSize={110} fill={COR.papelClaro}>9:41</text>
      <text x={SW / 2} y={214} textAnchor="middle" fontFamily="Pat" fontSize={26} fill="#cfc4d8">sexta-feira</text>
      {k > 0 && (
        <g transform={`translate(${SW / 2} 300) scale(${0.7 + 0.3 * k})`} opacity={Math.min(1, k * 2)}>
          <rect x={-162} y={-34} width={324} height={68} rx={16} fill="#f6edd8" opacity={0.95} />
          <circle cx={-128} cy={0} r={20} fill="#7a3528" />
          <text x={-96} y={-6} fontFamily="Lon" fontSize={18} fill={COR.tinta}>BÍBLIA CONTADA</text>
          <text x={-96} y={20} fontFamily="Pat" fontSize={21} fill={COR.tinta}>a Bíblia inteira, explicada</text>
        </g>
      )}
    </g>
  );
};

/** a tela do app no instante a (troca deslizando, como passar o dedo) */
export const TelaApp: React.FC<{ a: number }> = ({ a }) => {
  let i = -1;
  TELAS.forEach((x, j) => { if (a >= x.t) i = j; });
  if (i < 0) return <TelaBloqueio a={a} />;
  const p = ir(a, TELAS[i].t, TELAS[i].t + 0.2, 0, 1, sai);
  const cur = TELAS[i].el(a);
  if (p >= 1) return <>{cur}</>;
  if (i === 0) return <g>{cur}<rect x={0} y={0} width={SW} height={SH} fill="#ffffff" opacity={1 - p} /></g>;
  return (
    <g>
      <g transform={`translate(${-SW * p} 0)`}>{TELAS[i - 1].el(a)}</g>
      <g transform={`translate(${SW * (1 - p)} 0)`}>{cur}</g>
    </g>
  );
};

export const CEL: Pt = [700, 520];
/** cenário da pausa: biblioteca desfocada, luz quente, celular grande; `ov` = a ovelha; `extra` por cima */
export const cenaApp = (a: number, ov: React.ReactNode, extra?: React.ReactNode) => {
  const ke = mola(a, T.P2 - 0.15, { damping: 12, stiffness: 120 });
  const ligado = a >= MP.fiz - 0.05;
  const rot = -3 + 1.4 * Math.sin(a * 1.2) + (ligado ? balanco(a, [MP.fiz], 3, 2.4) : 0);
  const [sx, sy] = amassa(a, [MP.fiz - 0.02], 0.08, 0.3);
  return (
    <>
      <F n="ep14/biblioteca" style={{ filter: "brightness(0.9) saturate(0.8) blur(3px)" }} />
      <S_>
        <rect x={-60} y={-60} width={2040} height={1200} fill="#5a3a2a" opacity={0.12} />
        <Brilho cx={CEL[0]} cy={CEL[1]} rx={430} ry={560} cor="#fff1c4" op={ligado ? 0.75 : 0.35} />
        {ligado && <g opacity={k01(a, MP.fiz, MP.fiz + 0.5)} transform={`rotate(${a * 5} ${CEL[0]} ${CEL[1]})`}><Raios cx={CEL[0]} cy={CEL[1]} de={0} ate={360} n={48} r0={380} r1={1000} op={0.3} achata={1} seed={5} /></g>}
      </S_>
      <S_ tinta={false}>
        <g transform={`translate(${CEL[0]} ${CEL[1] + (1 - ke) * 900}) rotate(${rot}) scale(${sx} ${sy})`}>
          <CelularGrande id="cel18" luz={1}><TelaApp a={a} /></CelularGrande>
        </g>
      </S_>
      <S_ tinta={false}>
        <g filter="url(#t2)">{ov}</g>
        {extra}
      </S_>
    </>
  );
};

// =========================================================================================== M1: ícones e balões
/** sol desenhado (centro na origem, raio ≈ r) */
export const IconeSol: React.FC<{ r?: number; a?: number }> = ({ r = 34, a = 0 }) => (
  <g>
    <g transform={`rotate(${a * 40})`}>
      {Array.from({ length: 10 }, (_, i) => {
        const g = (i / 10) * Math.PI * 2;
        return <path key={i} d={`M${Math.cos(g) * r * 1.25} ${Math.sin(g) * r * 1.25} L${Math.cos(g) * r * 1.7} ${Math.sin(g) * r * 1.7}`} stroke={L} strokeWidth={r * 0.32} strokeLinecap="round" />;
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const g = (i / 10) * Math.PI * 2;
        return <path key={i} d={`M${Math.cos(g) * r * 1.25} ${Math.sin(g) * r * 1.25} L${Math.cos(g) * r * 1.7} ${Math.sin(g) * r * 1.7}`} stroke="#f2b43c" strokeWidth={r * 0.16} strokeLinecap="round" />;
      })}
    </g>
    <circle r={r} fill="#fcd25a" stroke={L} strokeWidth={4} />
    <circle cx={-r * 0.3} cy={-r * 0.32} r={r * 0.22} fill="#fff4c0" />
  </g>
);
/** lua crescente desenhada com estrelinha (centro na origem) */
export const IconeLua: React.FC<{ r?: number; a?: number }> = ({ r = 34, a = 0 }) => (
  <g transform={`rotate(${Math.sin(a * 2) * 6})`}>
    <path d={`M${r * 0.3} ${-r} A${r} ${r} 0 1 0 ${r * 0.95} ${r * 0.55} A${r * 0.78} ${r * 0.78} 0 1 1 ${r * 0.3} ${-r} Z`} fill="#f3e3a6" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={-r * 0.35} cy={r * 0.1} r={r * 0.12} fill="#d9c47e" />
    <path d={`M${r * 1.1} ${-r * 0.9} l${r * 0.1} ${r * 0.22} l${r * 0.22} ${r * 0.06} l-${r * 0.2} ${r * 0.1} l${r * 0.02} ${r * 0.24} l-${r * 0.16} -${r * 0.17} l-${r * 0.2} ${r * 0.08} l${r * 0.08} -${r * 0.21} l-${r * 0.15} -${r * 0.17} l${r * 0.22} ${r * 0.02} Z`} fill="#fdf3cf" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
  </g>
);
/** ícone de comentário (balãozinho com três pontinhos) — centro na origem */
export const IconeComent: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = COR.verm }) => (
  <g transform={`scale(${s})`}>
    <path d="M-42 -32 Q-42 -44 -30 -44 L30 -44 Q42 -44 42 -32 L42 14 Q42 26 30 26 L-6 26 L-26 44 L-22 26 L-30 26 Q-42 26 -42 14 Z" fill={cor} stroke={L} strokeWidth={5} strokeLinejoin="round" />
    {[-18, 0, 18].map((x) => <circle key={x} cx={x} cy={-9} r={6} fill={COR.papelClaro} />)}
  </g>
);
/** número "1.234" com ponto de milhar */
const milhar = (n: number) => Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
/**
 * Balão de comentário grande "DE DIA" / "DE MADRUGADA" (origem = ponta do rabicho, embaixo). k 0..1 = entrada (mola);
 * icone = sol | lua; n = contador de comentários; pulso 0..1 = coraçãozinho batendo.
 */
export const BalaoVoto: React.FC<{ txt: string; icone: "sol" | "lua"; k: number; n: number; a: number; cor?: string; lado?: 1 | -1 }> = ({ txt, icone, k, n, a, cor = COR.papelClaro, lado = 1 }) => {
  if (k <= 0.01) return null;
  const tam = 64, ww = txt.length * tam * 0.56 + 210, hh = 150;
  const x0 = -ww / 2 + lado * 40;
  return (
    <g transform={`scale(${0.4 + 0.6 * k})`} opacity={Math.min(1, k * 2.5)} strokeLinejoin="round">
      <path d={`M${x0} ${-hh - 70} L${x0 + ww} ${-hh - 76} L${x0 + ww + 6} -64 L${lado * 34} -62 L0 0 L${-lado * 18} -60 L${x0 - 4} -58 Z`} fill={cor} stroke={L} strokeWidth={8} />
      <g transform={`translate(${x0 + 74} ${-hh / 2 - 64})`}>{icone === "sol" ? <IconeSol r={34} a={a} /> : <IconeLua r={36} a={a} />}</g>
      <text x={x0 + 140} y={-hh / 2 - 46} fontFamily={FONTE.titulo} fontSize={tam} fill={COR.tinta} letterSpacing={2}>{txt}</text>
      {/* contador de comentários */}
      <g transform={`translate(${x0 + ww - 26} ${-hh - 72})`}>
        <rect x={-150} y={-30} width={170} height={58} rx={29} fill={COR.verm} stroke={L} strokeWidth={5} />
        <g transform="translate(-118 -2)"><IconeComent s={0.42} cor={COR.papelClaro} /></g>
        <text x={-12} y={14} textAnchor="end" fontFamily={FONTE.titulo} fontSize={38} fill={COR.papelClaro}>{milhar(n)}</text>
      </g>
    </g>
  );
};

/** seta grossa desenhada apontando pra BAIXO (origem = ponta), que pulsa */
export const SetaBaixo: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => {
  if (k <= 0) return null;
  const p = Math.abs(Math.sin(a * 6)) * 14;
  return (
    <g transform={`translate(0 ${p}) scale(${k})`}>
      <path d="M-26 -150 L26 -150 L24 -62 L62 -62 L0 0 L-62 -62 L-24 -62 Z" fill={COR.verm} stroke={L} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-12 -136 L-12 -76" stroke="#f2a08a" strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};
