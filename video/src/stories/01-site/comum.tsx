// Stories 01 — venda do site "Bíblia Contada" (5 stories de 1080x1920, um arquivo por story).
// Peças comuns: tempos lidos da narração, fundo vertical, quadro de texto, celular com a gravação do site, seta.
import React from "react";
import { Freeze, OffthreadVideo, Sequence, staticFile } from "remotion";
import words from "../../../episodios/stories-01-site/audio/words.json";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { F } from "../../episodios/14-trombetas-nao-sao-o-fim/comum";
import { ir, q } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { pk } from "../../episodios/07-juizo-final/fx";

export const FPS = 30;
/** respiro antes da voz e sobra depois (segundos) */
export const LEAD = 0.3;
export const CAUDA = 0.7;
type Bloco = { id: string; start: number; end: number };
type Palavra = { text: string; start: number; end: number; block: string };
const W = words as { blocks: Bloco[]; words: Palavra[] };
const bl = (id: string) => W.blocks.find((x) => x.id === id)!;
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
/** duração do story em quadros */
export const quadros = (id: string) => Math.round((LEAD + bl(id).end - bl(id).start + CAUDA) * FPS);
/** segundo (dentro do story) em que começa a n-ésima ocorrência de uma palavra */
export const w = (id: string, txt: string, n = 1) => {
  const l = W.words.filter((x) => x.block === id && norm(x.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${id} ${txt} ${n}`);
  return l[n - 1].start - bl(id).start + LEAD;
};
/** abertura da boca (0..1) acompanhando a voz do story */
export const boca = (id: string, a: number) => {
  const t = a - LEAD + bl(id).start;
  const p = W.words.find((x) => x.block === id && t >= x.start && t <= x.end);
  return p ? 0.25 + 0.6 * Math.abs(Math.sin((t - p.start) * 15)) : 0;
};

const K = 1920 / 1080;
/** fundo do ep. 14 recortado na vertical; `cx` = coluna do fundo (0..1920) que fica no centro */
export const Fundo: React.FC<{ n?: string; cx?: number }> = ({ n = "ceuClaro", cx = 1180 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${540 - cx * K}px, 0) scale(${K})`, transformOrigin: "0 0" }}><F n={n} /></div>
);
/** textura de papel por cima, girada 90° para não esticar no formato vertical */
export const Papel: React.FC = () => <F n="papelTopo" style={{ mixBlendMode: "multiply", transform: "translateX(1080px) rotate(90deg)", transformOrigin: "0 0" }} />;
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);

export type Ln = { t: string; tam: number; cor?: string; mao?: boolean; k?: number };
const largLn = (l: Ln) => l.t.length * l.tam * (l.mao ? 0.4 : 0.5);
/** quadro de papel com linhas de texto centradas em (x,y); `k` = escala de entrada (pop) */
export const Quadro: React.FC<{ x: number; y: number; linhas: Ln[]; rot?: number; fundo?: string; k?: number; larg?: number; pad?: number }> = ({ x, y, linhas, rot = -2, fundo = COR.papelClaro, k = 1, larg, pad = 34 }) => {
  if (k <= 0.001) return null;
  const wd = (larg ?? Math.max(...linhas.map(largLn))) + pad * 2.2;
  const hs = linhas.map((l) => l.tam * 1.06);
  const h = hs.reduce((s, v) => s + v, 0) + pad * 1.5;
  let cy = -h / 2 + pad * 0.75;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} filter="url(#tintaFixa)">
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={COR.tinta} opacity={0.22} transform="translate(8 12)" />
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={fundo} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
      {linhas.map((l, i) => {
        const yb = cy + hs[i] * 0.8; cy += hs[i];
        const kk = l.k ?? 1;
        if (kk <= 0.001) return null;
        return (
          <g key={i} transform={`translate(0 ${yb - l.tam * 0.34}) scale(${kk}) translate(0 ${l.tam * 0.34})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={l.mao ? FONTE.mao : FONTE.titulo} fontSize={l.tam} fill={l.cor ?? COR.tinta} letterSpacing={l.mao ? 0 : 1.5}>{l.t}</text>
          </g>
        );
      })}
    </g>
  );
};
/** quadro que pipoca no tempo t (e some em `ate`, se dado) */
export const QPop: React.FC<React.ComponentProps<typeof Quadro> & { a: number; t: number; ate?: number }> = ({ a, t, ate, ...p }) => {
  const sai = ate === undefined ? 1 : ir(a, ate - 0.12, ate, 1, 0);
  return <Quadro {...p} k={pk(a, t, 0.32) * sai} />;
};

/** seta desenhada à mão de (x0,y0) até (x1,y1), com curva; `k` = quanto já foi traçada */
export const Seta: React.FC<{ x0: number; y0: number; x1: number; y1: number; curva?: number; k?: number; cor?: string; sw?: number }> = ({ x0, y0, x1, y1, curva = 0.25, k = 1, cor = COR.verm, sw = 14 }) => {
  if (k <= 0.001) return null;
  const mx = (x0 + x1) / 2 - (y1 - y0) * curva, my = (y0 + y1) / 2 + (x1 - x0) * curva;
  const L = Math.hypot(x1 - x0, y1 - y0) * 1.25;
  const ang = (Math.atan2(y1 - my, x1 - mx) * 180) / Math.PI;
  const d = `M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`;
  return (
    <g filter="url(#tintaFixa)" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={COR.tinta} strokeWidth={sw + 10} strokeDasharray={L} strokeDashoffset={L * (1 - k)} />
      <path d={d} stroke={cor} strokeWidth={sw} strokeDasharray={L} strokeDashoffset={L * (1 - k)} />
      {k > 0.85 && (
        <g transform={`translate(${x1} ${y1}) rotate(${ang})`}>
          <path d="M-46 -40 L8 0 L-46 40" stroke={COR.tinta} strokeWidth={sw + 10} />
          <path d="M-46 -40 L8 0 L-46 40" stroke={cor} strokeWidth={sw} />
        </g>
      )}
    </g>
  );
};

export type Clipe = { arq: string; de: number; ate?: number; ini?: number; vel?: number; pasta?: string };
const PROP = 1688 / 780;
/**
 * Celular desenhado com a gravação do site dentro. (x,y) = canto de cima da TELA; `larg` = largura da tela.
 * `clipes`: cada um entra em `de` (segundos do story), começa em `ini` (segundos da gravação) e toca na velocidade `vel`.
 * Antes do primeiro `de`, o primeiro clipe fica parado no quadro inicial.
 */
export const Celular: React.FC<{ a: number; x: number; y: number; larg: number; clipes: Clipe[]; k?: number; rot?: number }> = ({ a, x, y, larg, clipes, k = 1, rot = 0 }) => {
  const barra = 42, alt = larg * PROP + barra, b = 18;
  const st: React.CSSProperties = { position: "absolute", left: 0, top: barra, width: larg, height: larg * PROP, objectFit: "cover" };
  const stV: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: larg, height: larg * PROP, objectFit: "cover" };
  return (
    <div style={{ position: "absolute", left: x - b, top: y - b, width: larg + 2 * b, height: alt + 2 * b, transform: `translate(0px, ${(1 - k) * 1400}px) rotate(${rot}deg)`, transformOrigin: "50% 50%" }}>
      <div style={{ position: "absolute", left: 12, top: 16, right: -12, bottom: -16, borderRadius: 62, background: "rgba(43,29,23,0.28)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 60, background: COR.tinta }} />
      <div style={{ position: "absolute", left: b, top: b, width: larg, height: alt, borderRadius: 44, overflow: "hidden", background: "#fff" }}>
        {clipes.map((c, i) => {
          const src = staticFile(`${c.pasta ?? "stories/01-site"}/${c.arq}.mp4`);
          const fim = c.ate ?? clipes[i + 1]?.de ?? 1e9;
          if (i === 0 && a < c.de) return <Freeze key={i} frame={0}><OffthreadVideo src={src} muted trimBefore={q(c.ini ?? 0)} style={st} /></Freeze>;
          if (a < c.de || a >= fim + 0.25) return null;
          const entra = i === 0 ? 0 : ir(a, c.de, c.de + 0.22, 1, 0);
          return (
            <div key={i} style={{ ...st, transform: `translateX(${entra * larg}px)` }}>
              <Sequence from={q(c.de)} layout="none"><OffthreadVideo src={src} muted trimBefore={q(c.ini ?? 0)} playbackRate={c.vel ?? 1} style={stV} /></Sequence>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: "50%", top: b + 9, width: 100, height: 24, marginLeft: -50, borderRadius: 12, background: COR.tinta }} />
      <div style={{ position: "absolute", left: b + 30, top: b + 8, fontFamily: "Montserrat, Arial, sans-serif", fontWeight: 800, fontSize: 20, color: COR.tinta }}>9:41</div>
      <div style={{ position: "absolute", right: b + 30, top: b + 13, width: 34, height: 16, borderRadius: 5, border: `2.5px solid ${COR.tinta}`, boxSizing: "border-box" }}><div style={{ position: "absolute", left: 2, top: 2, bottom: 2, width: 19, borderRadius: 2, background: COR.tinta }} /></div>
    </div>
  );
};

/** Bíblia aberta (centro na origem) para a ovelha segurar */
export const BibliaAberta: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} stroke="#3b2416" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-70 -30 L0 -20 L70 -30 L72 34 L0 44 L-72 34 Z" fill="#8a5631" />
    <path d="M-62 -38 Q-30 -46 0 -28 L0 36 Q-30 20 -64 26 Z" fill="#fffaf0" />
    <path d="M62 -38 Q30 -46 0 -28 L0 36 Q30 20 64 26 Z" fill="#fbf0d8" />
    <g strokeWidth={2.4} opacity={0.45}>
      <path d="M-52 -24 Q-30 -28 -10 -16 M-52 -10 Q-30 -14 -10 -2 M-53 4 Q-30 0 -10 12 M52 -24 Q30 -28 10 -16 M52 -10 Q30 -14 10 -2 M53 4 Q30 0 10 12" fill="none" />
    </g>
    <path d="M0 36 L-6 58 L0 52 L6 58 Z" fill={COR.verm} />
  </g>
);
