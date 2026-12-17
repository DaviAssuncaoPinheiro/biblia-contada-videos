// CENA 4 · QUEM FAZ FESTA — peças auxiliares só desta cena (olhos no escuro, broto, boia, rachadura, poeira, chiclete, textos pop).
import React from "react";
import { C, FONTE, Massa, Pt, SW, SWD, c01, lerp, mola, piscar, saida, useUid } from "../../base";
import { h01, hE } from "../../fx";
import { Levedo } from "../elenco";

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();

/** nível da onda azul da Vila (réplica exata do OndaVila de cenarios.tsx) — y da superfície no mundo para x ≤ frente */
export const ondaFrente = (px: number, onda: number) => lerp(px - 150, px + 1920 + 1900, onda);
export const nivelOnda = (x: number, a: number, px: number, onda: number) => {
  const fr = ondaFrente(px, onda), L = 1500, tras = fr - L;
  const rampa = c01((x - (tras - 300)) / 500), crista = Math.exp(-(((fr - x) / 220) ** 2));
  return lerp(1260, 868, rampa) + Math.sin(x * 0.012 + a * 5) * 12 * rampa + Math.sin(x * 0.031 - a * 3) * 5 - crista * 110;
};
/** quem está boiando: posição arrastada pela onda (x0,y0 = no chão; lag = atraso atrás da crista; afunda = quanto fica dentro d'água) */
export const boiando = (a: number, px: number, onda: number, x0: number, y0: number, lag: number, afunda = 30): { x: number; y: number; rot: number; molhado: boolean } => {
  if (onda <= 0 || onda >= 1) return { x: x0, y: y0, rot: 0, molhado: false };
  const fr = ondaFrente(px, onda);
  if (fr < x0 - 40) return { x: x0, y: y0, rot: 0, molhado: false };
  const x = Math.max(x0, fr - lag);
  const ny = nivelOnda(x, a, px, onda) + afunda;
  const y = Math.min(y0, ny);
  const inc = (nivelOnda(x + 14, a, px, onda) - nivelOnda(x - 14, a, px, onda)) / 28;
  return { x, y, rot: y < y0 - 2 ? Math.max(-28, Math.min(28, (Math.atan(inc) * 180) / Math.PI)) : 0, molhado: y < y0 - 2 };
};

/** par de olhos acesos no escuro (o "loop" da cena 1): abre com `abre` 0…1, pupilas passeiam, pisca. `feliz` = olhinho ^^ */
export const OlhosEscuro: React.FC<{ a: number; x: number; y: number; abre: number; seed?: number; s?: number; feliz?: boolean; olhar?: Pt }> = ({ a, x, y, abre, seed = 1, s = 1, feliz, olhar }) => {
  if (abre <= 0.02) return null;
  const pk = piscar(a, seed * 7 + 3);
  const ry = 15 * c01(abre) * (1 - pk * 0.9);
  const ox = olhar ? olhar[0] * 5 : Math.sin(a * 2.3 + seed * 1.7) * 5, oy = olhar ? olhar[1] * 4 : Math.cos(a * 1.9 + seed) * 2;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={52} ry={26} fill="#ffe9a8" opacity={0.12 * abre} />
      {[-1, 1].map((l) => feliz ? (
        <path key={l} d={`M${l * 18 - 11} 4 Q${l * 18} -12 ${l * 18 + 11} 4`} fill="none" stroke="#fff6d8" strokeWidth={5} strokeLinecap="round" opacity={c01(abre)} />
      ) : (
        <g key={l}>
          <ellipse cx={l * 18} cy={0} rx={11} ry={n1(ry)} fill="#fff6d8" />
          {ry > 4 && <circle cx={n1(l * 18 + ox)} cy={n1(oy)} r={5.5} fill="#1a0610" />}
          {ry > 4 && <circle cx={n1(l * 18 + ox - 2)} cy={n1(oy - 2)} r={1.8} fill="#fff" />}
        </g>
      ))}
    </g>
  );
};

/** broto de fungo saindo do chão (cabeça de Levedo meio enterrada + montinho de terra). Origem = chão. */
export const BrotoLevedo: React.FC<{ a: number; s?: number; expr?: "maroto" | "ri" | "feliz" | "piscadinha"; sobe?: number }> = ({ a, s = 0.42, expr = "maroto", sobe = 0 }) => {
  const id = useUid("bro");
  const afunda = lerp(58, 0, c01(sobe));
  return (
    <g transform={`scale(${s})`}>
      <clipPath id={id}><rect x={-260} y={-520} width={520} height={520} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(0 ${n1(afunda)}) rotate(${n1(Math.sin(a * 6) * 5)} 0 0)`}>
          <Levedo a={a} seed={3} pes={false} bracos={false} sombra={false} expr={expr} />
        </g>
      </g>
      {/* montinho de terra rosada */}
      <path d="M-110 4 Q-80 -26 -40 -18 Q0 -34 40 -18 Q82 -28 110 4 Z" fill="#b9567a" stroke={C.linha} strokeWidth={SW * 1.4} strokeLinejoin="round" />
      {[-60, -10, 46].map((x, i) => <circle key={i} cx={x} cy={-10 - (i % 2) * 6} r={7} fill="#8f3a5c" />)}
    </g>
  );
};

/** boia de bichinho (anel vermelho/branco) — metade de trás e metade da frente para o boneco ficar "dentro". Origem = centro do anel. */
export const Boia: React.FC<{ lado: "tras" | "frente"; r?: number; infla?: number }> = ({ lado, r = 128, infla = 1 }) => {
  const k = c01(infla);
  if (k <= 0.01) return null;
  const rx = r * (0.5 + 0.5 * k), ry = rx * 0.34, g = 26 * k;
  const gomos = 8;
  const arco = (t0: number, t1: number, cor: string, sw: number) => {
    const pts = Array.from({ length: 9 }, (_, i) => { const t = t0 + ((t1 - t0) * i) / 8; return `${i ? "L" : "M"}${n1(Math.cos(t) * rx)} ${n1(Math.sin(t) * ry)}`; }).join(" ");
    return <path d={pts} fill="none" stroke={cor} strokeWidth={sw} strokeLinecap="butt" />;
  };
  const faixa = lado === "tras" ? [Math.PI, Math.PI * 2] : [0, Math.PI];
  return (
    <g>
      {arco(faixa[0], faixa[1], C.linha, g + 10)}
      {Array.from({ length: gomos / 2 }, (_, i) => {
        const t0 = faixa[0] + ((faixa[1] - faixa[0]) * i) / (gomos / 2), t1 = faixa[0] + ((faixa[1] - faixa[0]) * (i + 1)) / (gomos / 2);
        return <g key={i}>{arco(t0, t1, i % 2 ? "#fffaf3" : "#ff4d5e", g)}</g>;
      })}
      {lado === "frente" && arco(Math.PI * 0.25, Math.PI * 0.6, "#ffffff", g * 0.22)}
    </g>
  );
};

/** rachadura no chão (pisada): riscos em zigue-zague que crescem a partir do ponto. Origem = ponto do impacto. */
export const RachaChao: React.FC<{ k: number; seed?: number; tam?: number }> = ({ k, seed = 4, tam = 1 }) => {
  if (k <= 0) return null;
  const kk = saida(c01(k));
  return (
    <g transform={`scale(${tam} ${tam * 0.32})`}>
      <ellipse rx={150 * kk} ry={70 * kk} fill="#5a1430" opacity={0.25} />
      {Array.from({ length: 8 }, (_, i) => {
        const g = (i / 8) * Math.PI * 2 + h01(i, seed) * 0.5;
        const L = hE(i, seed + 1, 150, 300) * kk;
        const pts: string[] = ["M0 0"];
        for (let j = 1; j <= 4; j++) { const r = (L * j) / 4, dg = (h01(i * 5 + j, seed + 2) - 0.5) * 0.5; pts.push(`L${n1(Math.cos(g + dg) * r)} ${n1(Math.sin(g + dg) * r)}`); }
        return <path key={i} d={pts.join(" ")} fill="none" stroke={C.linha} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />;
      })}
    </g>
  );
};

/** poeira do impacto: bolotas que saem rente ao chão para os lados, crescem e somem. Origem = ponto no chão. */
export const PoeiraChao: React.FC<{ a: number; t: number; n?: number; tam?: number; seed?: number; cor?: string; dur?: number }> = ({ a, t, n = 12, tam = 1, seed = 2, cor = "#f2d7df", dur = 0.9 }) => {
  const s = a - t;
  if (s < 0 || s > dur) return null;
  const p = s / dur;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const lado = i % 2 ? 1 : -1, v = hE(i, seed, 0.5, 1);
        const x = lado * (40 + saida(p) * 340 * v) * tam, y = -saida(p) * hE(i, seed + 1, 10, 90) * tam;
        const r = (16 + p * 46 * v) * tam;
        return <circle key={i} cx={n1(x)} cy={n1(y)} r={n1(r)} fill={cor} stroke={C.linha} strokeWidth={3.5} opacity={n1(1 - p)} />;
      })}
    </g>
  );
};

/** anel de choque no chão (elipse que se abre). Origem = ponto. */
export const AnelChao: React.FC<{ a: number; t: number; r?: number; cor?: string; dur?: number }> = ({ a, t, r = 420, cor = "#fff6ea", dur = 0.45 }) => {
  const s = a - t;
  if (s < 0 || s > dur) return null;
  const p = saida(s / dur);
  return <ellipse rx={n1(30 + r * p)} ry={n1((30 + r * p) * 0.22)} fill="none" stroke={cor} strokeWidth={n1(16 * (1 - p) + 2)} opacity={n1(1 - p * 0.8)} />;
};

/** texto onomatopeia que pula (BOING!, NHAC!, POP!). Origem = centro. */
export const TextoPop: React.FC<{ a: number; t: number; texto: string; cor?: string; tam?: number; rot?: number; dur?: number }> = ({ a, t, texto, cor = C.amarelo, tam = 80, rot = -10, dur = 0.8 }) => {
  const s = a - t;
  if (s < 0 || s > dur) return null;
  const m = mola(a, t, 15, 6);
  const fora = s > dur - 0.15 ? 1 - (s - (dur - 0.15)) / 0.15 : 1;
  const tr = Math.floor(a * 30) % 2 ? 2 : -2;
  return (
    <g transform={`rotate(${rot + tr}) scale(${(m * fora).toFixed(3)})`}>
      <text x={5} y={tam * 0.36 + 6} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={C.linha} stroke={C.linha} strokeWidth={tam * 0.2} strokeLinejoin="round" letterSpacing={3}>{texto}</text>
      <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke={C.linha} strokeWidth={tam * 0.16} strokeLinejoin="round" paintOrder="stroke" letterSpacing={3}>{texto}</text>
    </g>
  );
};

/** chiclete estourado colado na cara (rosa, com fiozinhos pingando). Origem = centro do rosto. */
export const ChicleteCara: React.FC<{ a: number; t: number; tam?: number }> = ({ a, t, tam = 1 }) => {
  const s = a - t;
  if (s < 0) return null;
  const m = mola(a, t, 18, 8);
  const pts: string[] = [];
  const N = 16;
  for (let i = 0; i <= N; i++) {
    const g = (i / N) * Math.PI * 2, r = (1 + 0.16 * Math.sin(i * 2.7) + 0.1 * Math.cos(i * 4.1)) * m;
    pts.push(`${i ? "L" : "M"}${n1(Math.cos(g) * 132 * r)} ${n1(Math.sin(g) * 74 * r)}`);
  }
  return (
    <g transform={`scale(${tam})`}>
      <Massa d={pts.join(" ") + " Z"} cor="#ff7ea4" sombra="#d9547e" luz={8} brilho={[-60, -36, 26, 12, -15]} corBrilho="#ffd0de" opBrilho={0.9} sw={SW}>
        <circle cx={40} cy={10} r={9} fill="#d9547e" opacity={0.5} />
      </Massa>
      {[-70, -10, 56].map((x, i) => {
        const L = Math.min(1, s / 0.5) * (40 + i * 18);
        return <path key={i} d={`M${x} 60 Q${x + 4} ${n1(60 + L * 0.6)} ${x} ${n1(60 + L)}`} stroke="#ff7ea4" strokeWidth={SWD * 3} fill="none" strokeLinecap="round" />;
      })}
      {/* olhos espiando pelos furinhos */}
      {[-1, 1].map((l) => <g key={l}><circle cx={l * 44} cy={-8} r={15} fill="#1a0610" /><circle cx={l * 44 - 4} cy={-12} r={4} fill="#fff" /></g>)}
    </g>
  );
};

/** gotinhas pingando (molhado). Origem = topo do boneco. */
export const Pingos: React.FC<{ a: number; larg?: number; n?: number; alt?: number; seed?: number }> = ({ a, larg = 160, n = 4, alt = 220, seed = 3 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const u = (a * hE(i, seed, 0.9, 1.4) + h01(i, seed + 1)) % 1;
      const x = hE(i, seed + 2, -larg / 2, larg / 2), y = u * u * alt;
      return <path key={i} d={`M${n1(x)} ${n1(y - 9)} Q${n1(x + 6)} ${n1(y + 2)} ${n1(x)} ${n1(y + 5)} Q${n1(x - 6)} ${n1(y + 2)} ${n1(x)} ${n1(y - 9)} Z`} fill={C.muco} stroke={C.linha} strokeWidth={2} opacity={n1(1 - u)} />;
    })}
  </g>
);

/** sombra gigante chegando (escurece o chão a partir da direita). */
export const SombraGigante: React.FC<{ k: number; x0: number; x1: number; y: number }> = ({ k, x0, x1, y }) => {
  if (k <= 0.01) return null;
  const x = lerp(x0, x1, saida(c01(k)));
  return (
    <g opacity={0.32 * Math.min(1, k * 2)}>
      <ellipse cx={n1(x)} cy={y} rx={n1(260 + 160 * k)} ry={n1(46 + 20 * k)} fill="#1a0610" />
    </g>
  );
};
