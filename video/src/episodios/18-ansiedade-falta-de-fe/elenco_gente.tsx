// Ep. 18 — GENTE (Pessoa2): poses sentada/ajoelhada, Davi, Jesus, discípulos, cansados, Paulo, soldado romano,
// corrente, pomba, sacos de preocupação, fardos, espinho, gotas de suor. Pés na origem; escala da Pessoa2 (≈ 372 em pé).
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { Fio, laPath, Pt } from "../../estilo/v2/base";
import { M } from "../../estilo/v2/ovelha2";
import { DAVI2, JESUS2, PEDRO2, PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { rng } from "../../estilo/pecas";
import { Zzz } from "../14-trombetas-nao-sao-o-fim/elenco";
import { cl, CREME, f1, L, lerp, mixCor, N, OURO, PessoaCamadas, st, SW } from "./elenco_util";
import { Pena, PenaRolo } from "./elenco_objetos";

type Pre = Omit<Pessoa2Props, "id">;
type PP = Pessoa2Props;

/* ================================================================== POSES DE CORPO (sentada / ajoelhada) */
/** quanto o tronco desce em cada pose (somar às coordenadas da Pessoa2 para achar o ponto final) */
export const DESCE = { pe: 0, sentado: 64, ajoelhado: 74 } as const;
/** peito (lado do coração) em coordenadas finais, por pose */
export const PEITO: Record<keyof typeof DESCE, Pt> = { pe: [16, -200], sentado: [16, -136], ajoelhado: [16, -126] };
/** testa (para gotas de suor) em coordenadas da Pessoa2: somar DESCE[pose] no y e vira·10 no x */
export const TESTA: Pt = [0, -334];

const banco = (cor = "#a37450") => (
  <g>
    <path d="M-96 -70 L96 -70 L92 -54 L-92 -54 Z" fill={cor} {...st()} />
    <path d="M-80 -54 L-84 0 M80 -54 L84 0" stroke={L} strokeWidth={16} strokeLinecap="round" />
    <path d="M-80 -54 L-84 0 M80 -54 L84 0" stroke={mixCor(cor, "#000000", 0.15)} strokeWidth={8} strokeLinecap="round" />
    <Fio d="M-80 -63 L-20 -63 M10 -62 L60 -62" sw={2.2} op={0.35} cor={L} />
  </g>
);
const rocha = (cor = "#a39684") => (
  <g>
    <path d="M-120 0 C-128 -40 -112 -76 -70 -88 C-30 -98 40 -98 80 -86 C118 -74 130 -40 122 0 Z" fill={cor} {...st()} />
    <path d="M-92 -70 C-60 -86 0 -90 40 -86" fill="none" stroke="#c9bfb1" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
    <Fio d="M-70 -30 q20 -14 44 -6 M60 -50 q16 6 22 24" sw={2.6} op={0.4} cor={L} />
  </g>
);

export type SentadaProps = PP & { assento?: "banco" | "rocha" | "nenhum"; corAssento?: string; colo?: N; tras?: N; frente?: N };
/**
 * Pessoa2 SENTADA de frente (banco/pedra atrás), joelhos pra frente, canelas e sandálias. Pés na origem; topo ≈ −310.
 * maoE/maoD em coordenadas da Pessoa2 (o tronco desce 64): mãos no colo ≈ [±30, −150]. `colo` = objeto no colo
 * (coordenadas finais; o colo fica em y ≈ −62).
 */
export const PessoaSentada: React.FC<SentadaProps> = ({ assento = "banco", corAssento, colo, tras, frente, ...p }) => {
  const tun = p.tunica ?? "#fffaf0", pele = p.pele ?? PELE.media;
  const capa = p.manto?.tipo === "capa" ? p.manto : null;
  return (
    <PessoaCamadas
      p={p} dy={DESCE.sentado} corte={-74} sombra
      tras={(
        <g>
          {assento === "banco" && banco(corAssento)}
          {assento === "rocha" && rocha(corAssento)}
          {capa && <path d="M-58 -150 C-80 -110 -96 -60 -100 -20 C-60 -10 60 -10 100 -20 C96 -60 80 -110 58 -150 Z" fill={capa.cor2 ?? capa.cor} {...st()} />}
          {tras}
        </g>
      )}
      meio={(
        <g>
          {[-1, 1].map((l) => (
            <g key={l} transform={`translate(${l * 30} -9)`}>
              <ellipse rx={19} ry={11} fill={pele} {...st()} />
              <path d={`M${-l * 6} -10 q${l * 4} 10 ${-l * 2} 20`} stroke={M.casco} strokeWidth={4} fill="none" strokeLinecap="round" />
            </g>
          ))}
          <path d="M-62 -66 C-64 -44 -66 -26 -68 -14 C-40 -8 -12 -10 0 -16 C12 -10 40 -8 68 -14 C66 -26 64 -44 62 -66 Z" fill={tun} {...st()} />
          <Fio d="M-30 -40 L-34 -16 M30 -40 L34 -16" sw={2.4} op={0.35} cor={L} />
          <path d="M-56 -84 C-72 -82 -82 -70 -80 -56 C-78 -44 -62 -40 -44 -42 C-24 -40 -8 -44 0 -50 C8 -44 24 -40 44 -42 C62 -40 78 -44 80 -56 C82 -70 72 -82 56 -84 C30 -76 -30 -76 -56 -84 Z" fill={tun} {...st()} />
          <path d="M-74 -52 C-60 -46 -46 -46 -40 -46 M74 -52 C60 -46 46 -46 40 -46" fill="none" stroke={L} strokeWidth={2.4} opacity={0.3} />
          <Fio d="M0 -70 L0 -52" sw={2.6} op={0.45} cor={L} />
          {colo}
        </g>
      )}
      frente={frente}
    />
  );
};

export type AjoelhadaProps = PP & { lado?: number; tras?: N; meio?: N; frente?: N };
/**
 * Pessoa2 DE JOELHOS. `lado` (−1, 0, 1): pra onde o corpo aponta (as solas das sandálias aparecem do lado oposto).
 * Pés/joelhos na origem; topo ≈ −300. maoE/maoD em coordenadas da Pessoa2 (o tronco desce 74).
 */
export const PessoaAjoelhada: React.FC<AjoelhadaProps> = ({ lado = 0, tras, meio, frente, ...p }) => {
  const tun = p.tunica ?? "#fffaf0", pele = p.pele ?? PELE.media;
  const capa = p.manto?.tipo === "capa" ? p.manto : null;
  const solas: [number, number, number][] = lado === 0 ? [[-62, -10, -22], [62, -10, 22]] : [[-lado * 72, -12, -lado * 30], [-lado * 50, -4, -lado * 18]];
  const k = lado * 8;
  return (
    <PessoaCamadas
      p={p} dy={DESCE.ajoelhado} corte={-66} sombra
      tras={(
        <g>
          {capa && <path d="M-58 -140 C-80 -100 -92 -50 -96 -4 C-60 6 60 6 96 -4 C92 -50 80 -100 58 -140 Z" fill={capa.cor2 ?? capa.cor} {...st()} />}
          {solas.map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <ellipse rx={17} ry={12} fill={mixCor(pele, "#a0705a", 0.25)} {...st()} />
              <path d="M-12 -2 L12 -2" stroke={M.casco} strokeWidth={4} strokeLinecap="round" />
            </g>
          ))}
          {tras}
        </g>
      )}
      meio={(
        <g>
          <path d={`M-56 -74 C${-62 + k} -52 ${-76 + k} -32 ${-76 + k} -12 C${-76 + k} -2 ${-60 + k} 2 ${-40 + k} 2 C${-20 + k} 2 ${-6 + k} -2 ${k} -8 C${6 + k} -2 ${20 + k} 2 ${40 + k} 2 C${60 + k} 2 ${76 + k} -2 ${76 + k} -12 C${76 + k} -32 ${62 + k} -52 56 -74 C30 -66 -30 -66 -56 -74 Z`} fill={tun} {...st()} />
          <Fio d={`M${k * 0.6} -52 L${k} -12 M${-40 + k} -40 q-6 14 -4 30 M${40 + k} -40 q6 14 4 30`} sw={2.4} op={0.35} cor={L} />
          {meio}
        </g>
      )}
      frente={frente}
    />
  );
};

/* ================================================================== GOTAS DE SUOR (Getsêmani) */
/**
 * Gotas de suor vermelho-escuras ESTILIZADAS (pequenas), escorrendo em loop. Origem = linha da testa;
 * espalham em ±w/2 e descem `alt` px. `k` 0..1 = quantas aparecem / tamanho.
 */
export const GotasSuor: React.FC<{ a: number; k?: number; w?: number; alt?: number; n?: number; cor?: string; s?: number }> = ({ a, k = 1, w = 44, alt = 56, n = 3, cor = "#8f2a22", s = 1 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const ph = (a * 0.42 + i / n + 0.13 * i) % 1;
      const vis = cl((k * n - i) * 1.2);
      if (vis <= 0) return null;
      const x = -w / 2 + (w * (i + 0.5)) / n + Math.sin(i * 3.1 + ph * 4) * 2;
      const y = Math.pow(ph, 1.6) * alt;
      const op = cl(ph / 0.15) * (1 - cl((ph - 0.78) / 0.22)) * vis;
      const sc = s * (0.75 + 0.35 * Math.min(1, ph * 2));
      return (
        <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(sc)})`} opacity={op}>
          <path d="M0 -9 C4 -3 7 1 7 4 C7 8 4 10 0 10 C-4 10 -7 8 -7 4 C-7 1 -4 -3 0 -9 Z" fill={cor} stroke={L} strokeWidth={2} strokeLinejoin="round" />
          <circle cx={-2.2} cy={3} r={1.6} fill="#fff" opacity={0.8} />
        </g>
      );
    })}
  </g>
);

/* ================================================================== POMBA */
// asa com a raiz na origem apontando pra CIMA: bordo de ataque à direita (frente), penas recortadas à esquerda (trás)
const asaD = "M-4 4 C12 -14 20 -46 10 -92 C2 -86 -4 -82 -10 -80 C-10 -70 -16 -66 -22 -64 C-20 -54 -26 -48 -32 -46 C-30 -36 -36 -30 -42 -28 C-36 -16 -22 -4 -4 4 Z";
/**
 * Pomba branca (de lado, olhando pra direita; espelhe com scale(-1,1)). `fase` 0..1 = ciclo da batida de asa (voando);
 * `pousada` = asas fechadas ao longo do corpo, pezinhos. Origem: pousada = pés; voando = centro do corpo. ≈ 130 de comprimento (s=1).
 */
export const Pomba: React.FC<{ fase?: number; pousada?: boolean; s?: number; olho?: "aberto" | "fechado"; brilho?: number }> = ({ fase = 0, pousada = false, s = 1, olho = "aberto", brilho = 0 }) => {
  const c = Math.cos(fase * Math.PI * 2);
  // batida: a asa "dobra" por cima do corpo (scaleY 1 → −1); nunca some de todo
  const sy = Math.sign(c || 1) * Math.max(0.22, Math.abs(c));
  const asa = (longe: boolean) => pousada
    ? <g transform={`translate(${longe ? 0 : 4} ${longe ? -16 : -8}) rotate(-104) scale(0.78 0.62)`}><path d={asaD} fill={longe ? "#e6e2da" : "#fffdf8"} {...st(4)} /><Fio d="M-6 -40 C-14 -46 -20 -54 -24 -62 M-8 -20 C-18 -22 -26 -26 -32 -34" sw={2.6} op={0.4} cor={L} /></g>
    : (
      <g transform={`translate(${longe ? 10 : 4} ${longe ? -12 : -6}) rotate(${longe ? -26 : -14}) scale(${longe ? 0.9 : 1} ${f1(longe ? sy * 0.9 : sy)})`}>
        <path d={asaD} fill={longe ? "#e6e2da" : "#fffdf8"} {...st(3.4)} />
        <Fio d="M-4 -40 C-12 -46 -18 -54 -22 -62 M-6 -20 C-16 -22 -24 -26 -30 -34" sw={2.2} op={0.4} cor={L} />
      </g>
    );
  return (
    <g transform={`scale(${s}) ${pousada ? "translate(0 -24)" : ""}`}>
      {brilho > 0 && <ellipse rx={90} ry={60} fill="#fff6d0" opacity={0.7 * brilho} filter="url(#bri2)" />}
      {!pousada && asa(true)}
      {pousada && (
        <g stroke="#e38b6a" strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M-4 18 L-6 26 M-6 26 l-6 0 M-6 26 l4 2" /><path d="M10 18 L10 26 M10 26 l-6 0 M10 26 l5 2" />
        </g>
      )}
      <path d="M-44 0 L-76 -14 C-80 -4 -80 8 -76 16 Z" fill="#f4f1ea" {...st(3.4)} />
      <Fio d="M-56 -4 L-74 -6 M-56 4 L-74 8" sw={2} op={0.4} cor={L} />
      <path d="M-48 4 C-42 -16 -12 -28 16 -26 C30 -25 38 -18 40 -8 C42 6 30 18 8 20 C-16 22 -36 16 -48 4 Z" fill="#fffdf8" {...st(3.6)} />
      <circle cx={36} cy={-30} r={16} fill="#fffdf8" {...st(3.6)} />
      <path d="M50 -33 L62 -28 L50 -24 Z" fill="#f0a04b" {...st(2.6)} />
      {olho === "aberto" ? <g><circle cx={42} cy={-33} r={3.6} fill={L} /><circle cx={41} cy={-34.5} r={1.2} fill="#fff" /></g> : <Fio d="M38 -33 q4 3 8 0" sw={2.6} op={1} cor={L} />}
      <ellipse cx={30} cy={-24} rx={5} ry={3} fill="#f6b7a8" opacity={0.7} />
      {asa(false)}
    </g>
  );
};

/* ================================================================== SACO DE PREOCUPAÇÃO */
/** Saco de estopa amarrado com remendo de papel e um rótulo (ex. "MEDO"). Centro na origem; ≈ 130×140 em s=1. */
export const SacoPreocupacao: React.FC<{ texto: string; s?: number; rot?: number; cor?: string; amassa?: [number, number]; luz?: number }> = ({ texto, s = 1, rot = 0, cor = "#b48a5c", amassa = [1, 1], luz = 0 }) => {
  const tam = Math.min(34, 104 / (texto.length * 0.56));
  return (
    <g transform={`rotate(${rot}) scale(${s * amassa[0]} ${s * amassa[1]})`}>
      {luz > 0 && <ellipse cx={0} cy={0} rx={100} ry={100} fill="#fff3c4" opacity={0.8 * luz} filter="url(#bri2)" />}
      <path d="M-14 -58 C-22 -70 -30 -80 -22 -84 C-12 -88 -4 -76 0 -66 C4 -78 14 -88 24 -82 C30 -76 22 -66 14 -58 Z" fill={cor} {...st()} />
      <path d="M-16 -56 C-58 -50 -70 -10 -66 26 C-62 58 -36 70 0 70 C36 70 62 58 66 26 C70 -10 58 -50 16 -56 Z" fill={cor} {...st()} />
      <path d="M-62 28 C-50 60 50 60 62 28 C60 52 40 66 0 66 C-40 66 -60 52 -62 28 Z" fill="#3b2a1a" opacity={0.14} />
      <Fio d="M-40 -34 q-10 20 -8 44 M44 -30 q10 18 8 40 M-10 46 q14 6 30 0" sw={2.4} op={0.35} cor={L} />
      <path d="M-18 -58 C-8 -52 8 -52 18 -58" stroke={L} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M-18 -58 C-8 -52 8 -52 18 -58" stroke="#e3cf9f" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M-56 -6 L56 -10 L58 30 L-54 34 Z`} fill="#f6edd8" {...st(3.4)} />
      <path d="M-50 -2 l4 4 M50 -6 l-4 4 M-48 28 l4 -4 M52 24 l-4 -4" stroke={L} strokeWidth={2.4} opacity={0.6} />
      <text x={1} y={12 + tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={f1(tam)} fill="#b4452f" letterSpacing={1}>{texto}</text>
    </g>
  );
};

/* ================================================================== FARDOS (cansados) */
/** Fardo nas costas. tipo "saco" | "lenha" | "trouxa". Centro na origem; ≈ 180×170. */
export const Fardo: React.FC<{ tipo?: "saco" | "lenha" | "trouxa"; s?: number; amassa?: [number, number] }> = ({ tipo = "saco", s = 1, amassa = [1, 1] }) => (
  <g transform={`scale(${s * amassa[0]} ${s * amassa[1]})`}>
    {tipo === "saco" && (
      <g>
        <path d="M-26 -62 C-70 -56 -92 -10 -90 32 C-88 70 -50 84 0 84 C50 84 88 70 90 32 C92 -10 70 -56 26 -62 Z" fill="#c4a27a" {...st()} />
        <path d="M-84 44 C-60 76 60 76 84 44 C80 70 50 82 0 82 C-50 82 -80 70 -84 44 Z" fill="#3b2a1a" opacity={0.14} />
        <path d="M-24 -62 C-34 -78 -40 -92 -28 -96 C-16 -100 -8 -86 0 -76 C8 -88 18 -100 30 -94 C40 -88 32 -76 24 -62 Z" fill="#d6b98f" {...st()} />
        <path d="M-26 -60 C-10 -52 10 -52 26 -60" stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M-26 -60 C-10 -52 10 -52 26 -60" stroke="#e3cf9f" strokeWidth={4.5} fill="none" strokeLinecap="round" />
        <path d="M24 4 l34 -6 l4 30 l-34 6 Z" fill="#a98660" {...st(3)} />
        <path d="M30 6 l4 4 M54 2 l-4 4" stroke={L} strokeWidth={2.2} opacity={0.6} />
        <Fio d="M-52 -26 q-12 34 -6 70 M6 -40 q8 44 2 100 M-26 -50 q-4 8 -2 16" sw={2.4} op={0.35} cor={L} />
      </g>
    )}
    {tipo === "lenha" && (
      <g>
        {[[-60, 40], [0, 46], [60, 40], [-34, -8], [30, -6], [0, -52]].map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 80} y={y - 22} width={160} height={44} rx={20} fill={["#9a6a40", "#a87a4c", "#8f5f38"][i % 3]} {...st()} />
            <ellipse cx={x + 78} cy={y} rx={14} ry={20} fill="#e0c08e" {...st(3)} />
            <ellipse cx={x + 78} cy={y} rx={6} ry={9} fill="none" stroke={L} strokeWidth={2} opacity={0.5} />
          </g>
        ))}
        <path d="M-40 -80 L-44 74 M40 -80 L44 74" stroke={L} strokeWidth={10} strokeLinecap="round" />
        <path d="M-40 -80 L-44 74 M40 -80 L44 74" stroke="#d9bd8a" strokeWidth={5} strokeLinecap="round" />
      </g>
    )}
    {tipo === "trouxa" && (
      <g>
        <path d="M-84 0 C-90 -50 -50 -84 0 -84 C50 -84 90 -50 84 0 C80 56 40 80 0 80 C-40 80 -80 56 -84 0 Z" fill="#d98f78" {...st()} />
        {[[-40, -40], [10, -56], [50, -20], [-56, 20], [0, 0], [40, 40], [-20, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#fbe7d6" />)}
        <path d="M-84 0 C-90 -50 -50 -84 0 -84 C50 -84 90 -50 84 0 C80 56 40 80 0 80 C-40 80 -80 56 -84 0 Z" fill="none" {...st()} />
        <path d="M-10 -84 C-30 -110 -60 -104 -50 -88 M10 -84 C30 -112 64 -100 50 -86" fill="#d98f78" {...st()} />
        <ellipse cx={0} cy={-84} rx={16} ry={12} fill="#c4735e" {...st()} />
      </g>
    )}
  </g>
);

/* ================================================================== ESPINHO */
/**
 * Espinho simbólico: galhinho seco com espinhos pontudos; a ponta afiada (origem) é onde espeta, o galho sai pra
 * cima-direita (gire com `rot`). Riscos vermelhos de dor (`dor` 0..1) pulsam com `a`. ≈ 100 de comprimento (s=1).
 */
export const Espinho: React.FC<{ s?: number; rot?: number; dor?: number; a?: number }> = ({ s = 1, rot = 0, dor = 1, a = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    {dor > 0 && [0, 1, 2].map((i) => {
      const k = 1 + 0.18 * Math.sin(a * 10 + i * 2);
      return <path key={i} transform={`rotate(${120 + i * 50})`} d={`M${f1(14 * k)} 0 L${f1(30 * k)} 0`} stroke="#c8372d" strokeWidth={4.5} strokeLinecap="round" opacity={0.85 * dor} />;
    })}
    <path d="M12 -38 L-8 -46 L16 -48 Z M38 -64 L60 -60 L42 -74 Z M54 -84 L42 -100 L62 -92 Z M24 -52 L30 -34 L32 -56 Z" fill="#6e4a2c" stroke={L} strokeWidth={3} strokeLinejoin="round" />
    <path d="M0 0 C6 -22 20 -56 62 -96 L72 -88 C36 -54 16 -24 0 0 Z" fill="#7a5232" {...st(3.4)} />
    <path d="M14 -30 C24 -52 40 -72 60 -88" fill="none" stroke="#a87c52" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
    <path d="M70 -94 C74 -108 88 -112 96 -106 C92 -94 80 -90 70 -94 Z" fill="#7f9a5f" {...st(3)} />
  </g>
);

/* ================================================================== CORRENTE */
/**
 * Corrente de elos entre dois pontos (catenária simplificada). `folga` = quanto pende no meio; `balanco` (−1..1) balança;
 * `elo` = tamanho do elo. `ate` pode ser animado. Algemas nas duas pontas (`algemas`).
 */
export const Corrente: React.FC<{ de: Pt; ate: Pt; folga?: number; balanco?: number; elo?: number; algemas?: boolean; cor?: string }> = ({ de, ate, folga = 70, balanco = 0, elo = 20, algemas = true, cor = "#a3a7ab" }) => {
  const c: Pt = [(de[0] + ate[0]) / 2 + balanco * 30, Math.max(de[1], ate[1]) + folga];
  const P = (t: number): Pt => { const u = 1 - t; return [u * u * de[0] + 2 * u * t * c[0] + t * t * ate[0], u * u * de[1] + 2 * u * t * c[1] + t * t * ate[1]]; };
  const amostras: { p: Pt; s: number }[] = [];
  let acc = 0, prev = P(0);
  for (let i = 0; i <= 200; i++) { const p = P(i / 200); acc += Math.hypot(p[0] - prev[0], p[1] - prev[1]); amostras.push({ p, s: acc }); prev = p; }
  const total = acc, n = Math.max(2, Math.round(total / elo));
  const elos: React.ReactNode[] = [];
  let j = 0;
  for (let i = 0; i <= n; i++) {
    const alvo = (total * i) / n;
    while (j < amostras.length - 1 && amostras[j].s < alvo) j++;
    const p = amostras[j].p, q = amostras[Math.min(amostras.length - 1, j + 1)].p, r = amostras[Math.max(0, j - 1)].p;
    const ang = (Math.atan2(q[1] - r[1], q[0] - r[0]) * 180) / Math.PI;
    elos.push(
      <g key={i} transform={`translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(ang)})`}>
        {i % 2 === 0
          ? <g><ellipse rx={elo * 0.66} ry={elo * 0.4} fill={cor} stroke={L} strokeWidth={3.4} /><ellipse rx={elo * 0.36} ry={elo * 0.14} fill={mixCor(cor, "#2a2a30", 0.6)} /></g>
          : <rect x={-elo * 0.66} y={-3.6} width={elo * 1.32} height={7.2} rx={3.6} fill={mixCor(cor, "#ffffff", 0.2)} stroke={L} strokeWidth={3} />}
      </g>,
    );
  }
  return (
    <g>
      {elos}
      {algemas && [de, ate].map((p, i) => <Algema key={i} at={p} />)}
    </g>
  );
};
/** argola de algema (no pulso). Centro em `at`. */
export const Algema: React.FC<{ at?: Pt; r?: number }> = ({ at = [0, 0], r = 17 }) => (
  <g transform={`translate(${at[0]} ${at[1]})`}>
    <ellipse rx={r} ry={r * 0.62} fill="none" stroke={L} strokeWidth={13} />
    <ellipse rx={r} ry={r * 0.62} fill="none" stroke="#8d9297" strokeWidth={6.5} />
    <path d={`M${-r * 0.6} ${-r * 0.4} q${r * 0.5} -6 ${r} -2`} stroke="#d5d8db" strokeWidth={2.4} fill="none" strokeLinecap="round" />
  </g>
);

/* ================================================================== DAVI */
export const DAVI18: Pre = { ...DAVI2, cabeca: "coroa", manto: { tipo: "capa", cor: "#4f7397", cor2: "#3c5c7c" } };
export type PoseDavi = "escreve" | "peito" | "clama" | "alivio" | "pe";
/** onde ficam os sacos nas costas do Davi de joelhos (coordenadas finais) */
export const SACOS_DAVI: { at: Pt; rot: number }[] = [{ at: [-150, -64], rot: -10 }, { at: [154, -60], rot: 9 }, { at: [-142, -184], rot: -7 }];
/**
 * DAVI rei (DAVI2 + coroa, capa azul; sem barba, como o DAVI2). pose: "escreve" (sentado na pedra, rolo no colo, pena)
 * · "peito" (sentado, mão direita no peito — coração disparando) · "clama" (de joelhos, braços abertos pro céu)
 * · "alivio" (de joelhos, sorrindo, mãos abertas embaixo) · "pe". `sacos` = rótulos dos sacos nas costas (até 3).
 * `escreve` 0..1 = linhas no rolo; `a` = tempo (pena mexe).
 */
export const Davi: React.FC<Partial<PP> & { id: string; pose?: PoseDavi; a?: number; escreve?: number; coroa?: boolean; sacos?: string[]; assento?: "banco" | "rocha" }> = ({
  pose = "escreve", a = 0, escreve = 1, coroa = true, sacos, assento = "rocha", ...r
}) => {
  const base: PP = { ...DAVI18, ...r, cabeca: coroa ? "coroa" : "nenhum" };
  const sacosEl = sacos?.slice(0, 3).map((t, i) => <g key={i} transform={`translate(${SACOS_DAVI[i].at[0]} ${SACOS_DAVI[i].at[1]})`}><SacoPreocupacao texto={t} s={0.86} rot={SACOS_DAVI[i].rot} /></g>);
  if (pose === "clama" || pose === "alivio") {
    const cl_ = pose === "clama";
    return (
      <PessoaAjoelhada
        {...base} expr={r.expr ?? (cl_ ? "clama" : "sorri")}
        maoE={r.maoE ?? (cl_ ? [-118, -300] : [-104, -190])} maoD={r.maoD ?? (cl_ ? [118, -300] : [104, -190])}
        tras={sacosEl}
      />
    );
  }
  if (pose === "pe") return <g>{sacosEl}<Pessoa2 {...base} expr={r.expr ?? "calmo"} /></g>;
  const peito = pose === "peito";
  const wig = Math.sin(a * 14) * 3 * (escreve < 1 ? 1 : 0);
  return (
    <PessoaSentada
      {...base} assento={assento} expr={r.expr ?? (peito ? "triste" : "calmo")}
      maoE={r.maoE ?? [-46, -150]} maoD={r.maoD ?? (peito ? [14, -208] : [22 + wig, -154])}
      objD={!peito ? <Pena s={0.8} rot={-30} /> : undefined}
      colo={<g transform="translate(-4 -74) rotate(-6)"><PenaRolo w={118} h={52} linhas={3} escreve={escreve} pena={false} /></g>}
    />
  );
};

/* ================================================================== JESUS */
export type PoseJesus = "calmo" | "acolhe" | "fala" | "ombro" | "triste" | "aponta";
export const MAOS_JESUS: Record<PoseJesus, [Pt, Pt]> = {
  calmo: [[-66, -128], [66, -128]], acolhe: [[-110, -200], [110, -200]], fala: [[-66, -128], [96, -206]],
  ombro: [[-66, -128], [132, -196]], triste: [[-20, -170], [20, -170]], aponta: [[-66, -128], [104, -238]],
};
/** JESUS2 em pé com poses prontas. `boca` = sincronia (use boca(a, "J1")). "ombro" = mão direita estendida pro ombro de quem está à direita. */
export const Jesus18: React.FC<Partial<PP> & { id: string; pose?: PoseJesus }> = ({ pose = "calmo", ...r }) => {
  const [mE, mD] = MAOS_JESUS[pose];
  const expr = r.expr ?? (pose === "fala" ? "fala" : pose === "triste" ? "triste" : pose === "acolhe" ? "sorri" : "calmo");
  return <Pessoa2 {...JESUS2} {...r} expr={expr} maoE={r.maoE ?? mE} maoD={r.maoD ?? mD} dedoD={r.dedoD ?? pose === "aponta"} />;
};

/** Pedra do Getsêmani (base na origem, ≈ 230×150) */
export const PedraOracao: React.FC<{ w?: number; h?: number }> = ({ w = 230, h = 150 }) => (
  <g>
    <path d={`M${-w / 2} 0 C${-w / 2 - 8} ${-h * 0.5} ${-w * 0.36} ${-h} ${-w * 0.04} ${-h} C${w * 0.3} ${-h - 4} ${w / 2 + 6} ${-h * 0.6} ${w / 2} 0 Z`} fill="#8f8478" {...st(4.5)} />
    <path d={`M${-w * 0.36} ${-h * 0.72} C${-w * 0.2} ${-h * 0.92} ${w * 0.04} ${-h * 0.96} ${w * 0.22} ${-h * 0.9}`} fill="none" stroke="#b9ae9f" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    <Fio d={`M${-w * 0.2} ${-h * 0.36} q20 -14 44 -6 M${w * 0.22} ${-h * 0.5} q12 10 14 30`} sw={2.6} op={0.4} cor={L} />
    <path d={`M${-w / 2 + 10} 0 q14 -18 30 -2 q10 -14 24 0`} fill="#7f9a5f" {...st(3)} />
  </g>
);

/**
 * JESUS ajoelhado orando apoiado na pedra (3/4, virado pra direita). `gotas` 0..1 liga as gotas na testa (com `a`).
 * Pedra na frente (x ≈ +130). Pés na origem.
 */
export const JesusOra: React.FC<Partial<PP> & { id: string; a?: number; gotas?: number; pedra?: boolean; olharCima?: boolean }> = ({ a = 0, gotas = 0, pedra = true, olharCima, ...r }) => {
  const vira = r.vira ?? 0.55;
  const incl = r.incl ?? (olharCima ? -8 : 6);
  const sob = Math.sin(a * 1.6) * 1.5;
  return (
    <g>
      <PessoaAjoelhada
        {...JESUS2} {...r} lado={1} vira={vira} incl={incl + sob} expr={r.expr ?? "olhos-fechados"}
        maoE={r.maoE ?? [44, -224]} maoD={r.maoD ?? [70, -230]}
        frente={(
          <g>
            {pedra && <g transform="translate(150 0)"><PedraOracao w={210} h={128} /></g>}
            {gotas > 0 && (
              <g transform={`rotate(${f1(incl + sob)} 0 ${-246 + DESCE.ajoelhado})`}>
                <g transform={`translate(${f1(vira * 3 + 4)} ${-334 + DESCE.ajoelhado})`}><GotasSuor a={a} k={gotas} w={64} alt={16} s={0.6} /></g>
              </g>
            )}
          </g>
        )}
      />
    </g>
  );
};

/* ================================================================== DISCÍPULOS DORMINDO */
export const JOAO18: Pre = { tunica: "#e9dcc0", faixa: "#8a5631", manto: { tipo: "capa", cor: "#7fa3c4", cor2: "#5f86ad" }, cabeloTipo: "longo", cabelo: "#5a3923", barba: "nenhuma", pele: PELE.clara };
export const TIAGO18: Pre = { tunica: "#c98a5a", faixa: "#775638", cabeloTipo: "cacheado", cabelo: "#3f2718", barba: "curta", barbaCor: "#3f2718", pele: PELE.morena };
export const DISCIPULOS18: Pre[] = [PEDRO2, JOAO18, TIAGO18];
/** discípulo dormindo sentado (cabeça caída pro `lado`, cochilando com `a`), com "zzz" subindo. */
export const DiscipuloDorme: React.FC<{ id: string; pre?: Pre; a?: number; lado?: 1 | -1; fase?: number; zzz?: boolean; assento?: "banco" | "rocha" | "nenhum" }> = ({ id, pre = PEDRO2, a = 0, lado = 1, fase = 0, zzz = true, assento = "rocha" }) => {
  const cochilo = Math.sin(a * 1.3 + fase) * 4 + (Math.sin(a * 0.37 + fase * 2) > 0.92 ? -10 : 0);
  return (
    <g>
      <PessoaSentada id={id} {...pre} assento={assento} expr="olhos-fechados" incl={lado * (20 + cochilo)} maoE={[-34, -150]} maoD={[34, -150]} />
      {zzz && <g transform={`translate(${lado * 64} -262) scale(0.8)`}><Zzz a={a + fase} cor="#7f9cc4" /></g>}
    </g>
  );
};

/* ================================================================== CANSADOS */
export const VELHO18: Pre = { tunica: "#b5a58a", faixa: "#775638", manto: { tipo: "capa", cor: "#8d6a4a", cor2: "#775638" }, cabeloTipo: "curto", cabelo: "#ece6da", barba: "longa", barbaCor: "#ece6da", pele: PELE.media };
export const MAE18: Pre = { mulher: true, tunica: "#9d82b5", faixa: "#f0c768", cabeca: "veu", cabecaCor: "#f3e6c8", cabecaCor2: "#7d5f96", cabelo: "#3f2718", pele: PELE.morena };
export const TRABALHADOR18: Pre = { tunica: "#c27b54", faixa: "#5a3923", cabeca: "turbante", cabecaCor: "#e9dcc0", barba: "curta", barbaCor: "#2e1d14", pele: PELE.escura, larg: 1.06 };
const CANSADOS = {
  velho: { pre: VELHO18, fardo: "lenha" as const, at: [-58, -250] as Pt },
  mae: { pre: MAE18, fardo: "trouxa" as const, at: [-50, -240] as Pt },
  trabalhador: { pre: TRABALHADOR18, fardo: "saco" as const, at: [-52, -246] as Pt },
};
/**
 * Pessoa cansada carregando FARDO nas costas, andando curvada pra `lado`. `peso` 0..1 = verga (amassa);
 * `andar` + `a` = balanço do passo; `fardo` false = aliviada.
 */
export const Cansado: React.FC<{ id: string; quem: keyof typeof CANSADOS; a?: number; peso?: number; andar?: boolean; lado?: 1 | -1; fardo?: boolean; expr?: PP["expr"]; piscar?: boolean }> = ({
  id, quem, a = 0, peso = 1, andar = true, lado = 1, fardo = true, expr, piscar,
}) => {
  const c = CANSADOS[quem];
  const ciclo = andar ? Math.sin(a * Math.PI * 1.6) : 0;
  const bob = -Math.abs(ciclo) * 6, sway = ciclo * 1.5;
  const lean = lado * (3 + 9 * peso) + sway;
  const vel = quem === "velho";
  return (
    <g transform={`translate(0 ${f1(bob)}) rotate(${f1(lean)}) scale(${f1(1 + 0.04 * peso)} ${f1(1 - 0.07 * peso)})`}>
      <PessoaCamadas
        p={{ id, ...c.pre, expr: expr ?? (peso > 0.5 ? "triste" : "sorri"), vira: lado * 0.4, incl: lado * 8 * peso, piscar,
          maoE: fardo ? [-52, -196] : vel ? [-70, -140] : [-92, -168], maoD: vel ? [74, -150] : fardo ? [52, -196] : [92, -168], cajado: vel }}
        sombra
        tras={fardo && <g transform={`translate(${c.at[0] * lado} ${c.at[1]}) rotate(${-lado * 10})`}><Fardo tipo={c.fardo} s={0.95} /></g>}
        meio={fardo && <g fill="none">{[-1, 1].map((l) => <path key={l} d={`M${l * 30} -240 C${l * 44} -236 ${l * 54} -210 ${l * 52} -176`} stroke={L} strokeWidth={14} strokeLinecap="round" />)}{[-1, 1].map((l) => <path key={`c${l}`} d={`M${l * 30} -240 C${l * 44} -236 ${l * 54} -210 ${l * 52} -176`} stroke="#a37450" strokeWidth={7} strokeLinecap="round" />)}</g>}
      />
    </g>
  );
};

/* ================================================================== PAULO */
export const PAULO18: Pre = { tunica: "#efe5cc", faixa: "#8a5631", manto: { tipo: "capa", cor: "#a0623e", cor2: "#86502f" }, cabeloTipo: "nenhum", barba: "cheia", barbaCor: "#cfc8bc", pele: PELE.media };
export type PosePaulo = "escreve" | "ora" | "sereno" | "clama" | "ajoelha" | "pe";
const MAOS_PAULO: Record<PosePaulo, [Pt, Pt]> = {
  escreve: [[-48, -150], [22, -154]], ora: [[-12, -200], [12, -200]], sereno: [[-14, -208], [14, -204]],
  clama: [[-116, -300], [116, -300]], ajoelha: [[-12, -206], [12, -206]], pe: [[-66, -128], [66, -128]],
};
const descePaulo = (p: PosePaulo) => (p === "clama" || p === "ajoelha" ? DESCE.ajoelhado : p === "pe" ? 0 : DESCE.sentado);
/** pulso ESQUERDO do Paulo (onde vai a algema/corrente), em coordenadas finais */
export const pulsoPaulo = (pose: PosePaulo = "escreve"): Pt => { const m = MAOS_PAULO[pose][0]; return [m[0] + 4, m[1] + descePaulo(pose) + 12]; };
/** onde fica o espinho (ombro direito do Paulo = esquerda da tela), coordenadas finais */
export const espinhoPaulo = (pose: PosePaulo = "escreve"): Pt => [-40, -228 + descePaulo(pose)];
/** cabelinho grisalho dos lados da careca (coordenadas da Pessoa2) */
const Tufos: React.FC<{ vira?: number }> = ({ vira = 0 }) => (
  <g>
    {[-1, 1].map((l) => <path key={l} d={laPath(l * 50 + vira * 3, -306, 11, 17, 6, 50 + l, 0.3)} fill="#d8d2c6" {...st(3.4)} />)}
  </g>
);
/**
 * PAULO (careca, barba grisalha, túnica clara, manto terroso). pose: "escreve" (sentado, rolo no colo, pena — `escreve`
 * 0..1 e `a`) · "ora" (sentado, mãos juntas, olhos fechados) · "sereno" (sentado, mãos no peito, sorriso calmo) ·
 * "clama" (de joelhos, braços pro alto) · "ajoelha" (de joelhos, mãos juntas) · "pe".
 * `espinho` = espinho simbólico no ombro; `algema` = argola no pulso esquerdo (ver pulsoPaulo()).
 */
export const Paulo: React.FC<Partial<PP> & { id: string; pose?: PosePaulo; a?: number; escreve?: number; espinho?: boolean; algema?: boolean; assento?: "banco" | "rocha" | "nenhum"; rolo?: boolean }> = ({
  pose = "escreve", a = 0, escreve = 1, espinho, algema, assento = "banco", rolo = true, ...r
}) => {
  const [mE, mD] = MAOS_PAULO[pose];
  const dy = descePaulo(pose);
  const expr = r.expr ?? (pose === "escreve" ? "calmo" : pose === "clama" ? "clama" : pose === "sereno" ? "sorri" : "olhos-fechados");
  const wig = pose === "escreve" && escreve < 1 ? Math.sin(a * 14) * 3 : 0;
  const p: PP = { ...PAULO18, ...r, expr, maoE: r.maoE ?? mE, maoD: r.maoD ?? [mD[0] + wig, mD[1]] };
  const vira = r.vira ?? 0;
  const extra = (
    <g>
      <g transform={`translate(0 ${dy}) rotate(${r.incl ?? 0} 0 -246)`}><Tufos vira={vira} /></g>
      {espinho && <g transform={`translate(${espinhoPaulo(pose)[0]} ${espinhoPaulo(pose)[1]})`}><Espinho a={a} rot={-90} s={0.72} /></g>}
      {algema && <Algema at={pulsoPaulo(pose)} />}
    </g>
  );
  if (pose === "pe") return <PessoaCamadas p={p} meio={<g />} frente={extra} />;
  if (pose === "clama" || pose === "ajoelha") return <PessoaAjoelhada {...p} frente={extra} />;
  return (
    <PessoaSentada
      {...p} assento={assento} objD={pose === "escreve" ? <Pena s={0.8} rot={-30} /> : undefined}
      colo={pose === "escreve" && rolo ? <g transform="translate(-6 -74) rotate(-6)"><PenaRolo w={122} h={54} linhas={3} escreve={escreve} pena={false} /></g> : undefined}
      frente={extra}
    />
  );
};

/* ================================================================== SOLDADO ROMANO */
export const SOLDADO18: Pre = { tunica: "#c0503a", faixa: null, cabeloTipo: "curto", cabelo: "#2e1d14", barba: "curta", barbaCor: "#2e1d14", pele: PELE.morena, larg: 1.04 };
export type PoseSoldado = "guarda" | "boceja" | "espia";
const MAOS_SOLDADO: Record<PoseSoldado, [Pt, Pt]> = {
  guarda: [[-68, -132], [84, -172]], boceja: [[-10, -262], [84, -172]], espia: [[-60, -140], [80, -176]],
};
/** pulso ESQUERDO da tela do soldado (onde prende a corrente), coordenadas finais (antes do `lado`) */
export const pulsoSoldado = (pose: PoseSoldado = "guarda"): Pt => { const m = MAOS_SOLDADO[pose][0]; return [m[0] - 4, m[1] + 12]; };
const ACO = "#bdb8ae", ACO2 = "#9c968c", BRONZE = "#d9a75a";
const Capacete: React.FC = () => (
  <g>
    {/* crista vermelha */}
    <path d="M-50 -366 C-48 -420 48 -420 50 -366 C34 -374 -34 -374 -50 -366 Z" fill="#c8372d" {...st()} />
    <Fio d="M-36 -372 L-38 -400 M-18 -376 L-18 -410 M0 -377 L0 -414 M18 -376 L18 -410 M36 -372 L38 -400" sw={2.4} op={0.45} cor={L} />
    <rect x={-8} y={-386} width={16} height={18} rx={4} fill={BRONZE} {...st(3)} />
    {/* domo + aba */}
    <path d="M-58 -312 C-62 -356 -32 -380 0 -380 C32 -380 62 -356 58 -312 Z" fill={ACO} {...st()} />
    <path d="M-30 -370 C-12 -376 10 -376 26 -370" fill="none" stroke="#e6e2da" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
    <path d="M-64 -318 C-30 -330 30 -330 64 -318 L62 -304 C30 -316 -30 -316 -62 -304 Z" fill={BRONZE} {...st()} />
    {/* protetores de bochecha */}
    {[-1, 1].map((l) => <path key={l} transform={`scale(${l} 1)`} d="M44 -308 L60 -306 C62 -288 58 -270 50 -262 C42 -268 40 -288 42 -306 Z" fill={BRONZE} {...st(3.4)} />)}
  </g>
);
const Couraca: React.FC = () => (
  <g>
    <path d="M-46 -240 C-52 -214 -52 -184 -50 -156 C-40 -146 40 -146 50 -156 C52 -184 52 -214 46 -240 C24 -232 -24 -232 -46 -240 Z" fill={ACO} {...st()} />
    {[-222, -204, -186, -168].map((y) => <path key={y} d={`M-50 ${y} C-20 ${y + 8} 20 ${y + 8} 50 ${y}`} fill="none" {...st(3)} opacity={0.7} />)}
    <path d="M0 -232 L0 -150" stroke={L} strokeWidth={2.6} opacity={0.4} />
    <path d="M-30 -232 C-10 -226 10 -226 30 -232 L24 -246 C8 -240 -8 -240 -24 -246 Z" fill={BRONZE} {...st(3)} />
    {/* cinto e tiras (pteruges) */}
    <path d="M-54 -160 C-20 -150 20 -150 54 -160 L54 -146 C20 -136 -20 -136 -54 -146 Z" fill="#7a4a2a" {...st()} />
    {[-40, -22, -4, 14, 32].map((x) => (
      <g key={x}>
        <path d={`M${x} -142 L${x + 12} -142 L${x + 13} -94 L${x - 1} -94 Z`} fill="#8a5631" {...st(3)} />
        <circle cx={x + 6} cy={-104} r={3} fill={BRONZE} stroke={L} strokeWidth={1.6} />
      </g>
    ))}
  </g>
);
const Ombreiras: React.FC<{ larg?: number }> = ({ larg = 1.04 }) => (
  <g>
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${l * 46 * larg} -226) scale(${l} 1)`}>
        <path d="M-14 -14 C6 -20 26 -10 30 8 C20 6 6 4 -10 6 Z" fill={ACO} {...st(3.4)} />
        <path d="M-12 0 C6 -4 22 4 28 16 C18 14 4 14 -10 16 Z" fill={ACO2} {...st(3.4)} />
      </g>
    ))}
  </g>
);
/** Lança (pé no chão, ponta em cima). Origem = pé da lança. */
export const Lanca: React.FC<{ h?: number; brilho?: number }> = ({ h = 520, brilho = 0 }) => (
  <g>
    <path d={`M0 0 L0 ${-h + 40}`} stroke={L} strokeWidth={14} strokeLinecap="round" />
    <path d={`M0 0 L0 ${-h + 40}`} stroke="#9a6a40" strokeWidth={7} strokeLinecap="round" />
    <path d={`M0 ${-h - 30} C9 ${-h - 6} 12 ${-h + 20} 0 ${-h + 40} C-12 ${-h + 20} -9 ${-h - 6} 0 ${-h - 30} Z`} fill={ACO} {...st(3.4)} />
    {brilho > 0 && <circle cx={0} cy={-h} r={30} fill="#fff6d0" opacity={brilho} filter="url(#bri2)" />}
    <rect x={-7} y={-h + 36} width={14} height={14} rx={3} fill={BRONZE} {...st(2.6)} />
  </g>
);
/** Escudo romano retangular curvo (scutum) vermelho com borda e emblema dourados. Centro na origem; ≈ 120×200. */
export const Escudo: React.FC<{ w?: number; h?: number }> = ({ w = 120, h = 200 }) => (
  <g>
    <path d={`M${-w / 2} ${-h / 2 + 10} C${-w / 2} ${-h / 2} ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 10} L${w / 2} ${h / 2 - 10} C${w / 2} ${h / 2} ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 10} Z`} fill="#b8432e" {...st(4.5)} />
    <path d={`M${-w / 2 + 10} ${-h / 2 + 16} L${w / 2 - 10} ${-h / 2 + 16} L${w / 2 - 10} ${h / 2 - 16} L${-w / 2 + 10} ${h / 2 - 16} Z`} fill="none" stroke={OURO} strokeWidth={5} />
    <path d={`M${w / 2 - 14} ${-h / 2 + 20} L${w / 2 - 14} ${h / 2 - 20}`} stroke="#8f3427" strokeWidth={10} opacity={0.5} />
    <circle r={19} fill={OURO} {...st(3.4)} />
    <circle r={8} fill="#c99538" stroke={L} strokeWidth={2.4} />
    {[[0, -1], [0, 1]].map(([x, y], i) => <path key={i} d={`M${x} ${y * 22} L${x - 16} ${y * 56} M${x} ${y * 22} L${x + 16} ${y * 56} M${x} ${y * 22} L${x} ${y * 66}`} stroke={OURO} strokeWidth={5} strokeLinecap="round" />)}
  </g>
);
/**
 * SOLDADO ROMANO (capacete com crista vermelha, couraça, tiras, escudo, lança). A lança fica sempre na mão da DIREITA
 * da tela (maoD); a mão da esquerda (maoE) fica livre para a corrente (ver pulsoSoldado()).
 * pose: "guarda" (firme, de sentinela) · "boceja" (mão esquerda na boca, olhos fechados) · "espia" (inclinado, curioso).
 * `escudo`: "chao" (encostado atrás, à direita) · "braco" (no braço esquerdo da tela) · false. `lado` −1 espelha.
 * Pés na origem; ponta da lança ≈ −580.
 */
export const Soldado: React.FC<{ id: string; pose?: PoseSoldado; a?: number; lado?: 1 | -1; piscar?: boolean; escudo?: "chao" | "braco" | false; lanca?: boolean; algema?: boolean; expr?: PP["expr"] }> = ({
  id, pose = "guarda", a = 0, lado = 1, piscar, escudo = "chao", lanca = true, algema, expr,
}) => {
  const [mE, mD] = MAOS_SOLDADO[pose];
  const resp = Math.sin(a * 2.2) * 1.5;
  const espia = pose === "espia", boceja = pose === "boceja";
  const ex = expr ?? (boceja ? "olhos-fechados" : espia ? "espanto" : "firme");
  const p: PP = { id, ...SOLDADO18, expr: ex, piscar, maoE: mE, maoD: [mD[0], mD[1] + resp], vira: espia ? -0.6 : boceja ? 0 : 0.12, incl: espia ? -10 : boceja ? -8 : 0 };
  return (
    <g transform={`scale(${lado} 1) rotate(${espia ? -7 : 0})`}>
      <PessoaCamadas
        p={p} sombra
        tras={escudo === "chao" && <g transform="translate(122 -100) rotate(7)"><Escudo /></g>}
        meio={(
          <g>
            <Couraca />
            {lanca && <g transform={`translate(${mD[0] + 6} 0)`}><Lanca /></g>}
            <Capacete />
            {boceja && <path d="M-8 -270 C-6 -258 6 -258 8 -270 C4 -264 -4 -264 -8 -270 Z" fill={M.boca} />}
          </g>
        )}
        frente={(
          <g>
            <Ombreiras />
            {escudo === "braco" && <g transform={`translate(${mE[0] - 8} ${mE[1] + 30})`}><Escudo /></g>}
            {algema && <Algema at={pulsoSoldado(pose)} />}
            {boceja && <g transform="translate(-150 -330)"><text fontFamily={FONTE.mao} fontSize={34} fill={L} opacity={0.8} transform={`scale(${lado} 1)`}>{"ahh…"}</text></g>}
          </g>
        )}
      />
    </g>
  );
};
void lerp; void rng; void CREME; void SW;
