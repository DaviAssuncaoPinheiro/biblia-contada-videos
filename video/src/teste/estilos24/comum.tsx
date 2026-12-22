// Teste de estilos do ep. 24 (22/12/2026): a MESMA cena do gancho ("Você tem que ajudar todo mundo?") em estilos diferentes.
// Os personagens são os do canal (Ovelha2/Pessoa2); muda só o acabamento e o jeito de contar.
import React from "react";
import { FONTES_CSS } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ovelha2, Ovelha2Props } from "../../estilo/v2/ovelha2";
import { MARTA2, PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";

export const L = "#3b2416";
export const IRMAO = { tunica: "#5f94a8", faixa: "#8a5631", cabeloTipo: "curto" as const, cabelo: "#3f2718", pele: PELE.morena, barba: "curta" as const };
export const MAE = MARTA2;

export const Base: React.FC<{ fundo: string; children: React.ReactNode }> = ({ fundo, children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, background: fundo }}>
    <defs>
      <style>{FONTES_CSS}</style>
    </defs>
    <Defs2 />
    {children}
  </svg>
);
export const O: React.FC<Ovelha2Props & { x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0, ...p }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><Ovelha2 {...p} /></g>
);
export const P: React.FC<Pessoa2Props & { x: number; y: number; s: number; esp?: boolean; rot?: number }> = ({ x, y, s, esp, rot = 0, ...p }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${esp ? -s : s} ${s})`}><Pessoa2 {...p} /></g>
);

// ------------------------------------------------------------------ tempo das amostras (s), igual nos quatro estilos
/** Q pergunta · I irmão pede · M mãe manda ajudar · E "Esquece." · N "4 pessoas" · C "a 4ª mora na tua casa" · P1 primeira pessoa · V versículo */
export const TT = { Q: 0, I: 2.1, M: 3.6, E: 5.2, N: 6.2, C: 7.4, P1: 8.6, V: 10.4, FIM: 13 } as const;
export const c01 = (x: number) => Math.max(0, Math.min(1, x));
export const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
export const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
export const PRIMO = { tunica: "#8aa65a", faixa: "#8a5631", cabeloTipo: "cacheado" as const, cabelo: "#a35c30", pele: PELE.clara, barba: "nenhuma" as const };
/** boca falando entre t0 e t1 */
export const falando = (a: number, t0: number, t1: number) => (a >= t0 && a < t1 ? 0.25 + 0.65 * Math.abs(Math.sin((a - t0) * 14)) : 0);
/** câmera: quadros-chave [t, zoom, cx, cy, duração da chegada] */
export type Kc = [number, number, number, number];
export const camera = (a: number, ks: Kc[]) => {
  let i = 0; while (i < ks.length - 1 && a >= ks[i + 1][0]) i++;
  const p = ks[i], n = ks[Math.min(i + 1, ks.length - 1)], k = n[0] > p[0] ? k01(a, p[0], n[0]) : 0, e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const z = lerp(p[1], n[1], e), x = lerp(p[2], n[2], e), y = lerp(p[3], n[3], e);
  return `translate(960 540) scale(${z}) translate(${-x} ${-y})`;
};
/** carteira aberta com uma nota saindo (k 0..1) */
export const Carteira: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <g transform="translate(0 -74) scale(0.86) rotate(-5)" stroke={L} strokeWidth={4} strokeLinejoin="round">
    <g transform={`translate(0 ${lerp(26, 0, k)}) rotate(5)`}><rect x={-36} y={-46} width={72} height={44} rx={3} fill="#a9cf95" /><circle cx={0} cy={-27} r={10} fill="#dcefcf" strokeWidth={3} /></g>
    <path d="M-50 -22 H50 V24 Q50 32 42 32 H-42 Q-50 32 -50 24 Z" fill="#a4623a" />
    <path d="M22 -4 H54 V18 H22 Q14 7 22 -4 Z" fill="#c98552" /><circle cx={32} cy={7} r={4.5} fill="#f0c768" strokeWidth={2.6} />
  </g>
);
/** prato com pão e fumacinha */
export const Prato: React.FC<{ a: number; seco?: boolean }> = ({ a, seco }) => (
  <g stroke={L} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={4} rx={62} ry={15} fill="#fffdf6" /><ellipse cx={0} cy={1} rx={42} ry={9} fill="#e9dcc0" strokeWidth={2.6} />
    <path d="M-34 0 Q-38 -34 0 -36 Q38 -34 34 0 Q0 8 -34 0 Z" fill="#d99a55" /><path d="M-14 -28 l8 12 M4 -31 l8 12" fill="none" strokeWidth={3} />
    {!seco && [-16, 6, 26].map((x, i) => <path key={i} d={`M${x} -46 q${8 * Math.sin(a * 4 + i)} -10 0 -20 q${-8 * Math.sin(a * 4 + i)} -10 0 -20`} fill="none" strokeWidth={3} opacity={0.5} />)}
  </g>
);
/** rede entre duas árvores com o folgado dormindo. Origem = chão no meio. */
export const Rede: React.FC<{ a: number; id: string; acorda?: number }> = ({ a, id, acorda = 0 }) => {
  const b = Math.sin(a * 1.9) * 2.6 * (1 - acorda * 0.7);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((l) => (
        <g key={l} stroke={L} strokeWidth={5}>
          <path d={`M${l * 430 - 30} 6 Q${l * 440 - 14} -260 ${l * 452 - 20} -560 L${l * 452 + 20} -560 Q${l * 440 + 20} -260 ${l * 430 + 34} 6 Z`} fill="#a37450" />
          {[[-90, -600, 96], [60, -640, 116], [130, -560, 84], [-10, -540, 96]].map(([x, y, r], i) => <circle key={i} cx={l * 452 + x * l} cy={y + Math.sin(a * 1.3 + i) * 3} r={r} fill={i % 2 ? "#9dbb7c" : "#86a968"} />)}
        </g>
      ))}
      <g transform={`rotate(${b} 0 -420)`}>
        <path d="M-436 -390 L-330 -262 M436 -390 L330 -262" stroke={L} strokeWidth={8} fill="none" />
        <path d="M-338 -276 Q-210 -210 0 -196 Q210 -210 338 -276 Q200 -120 0 -112 Q-200 -120 -338 -276 Z" fill="#c9a04a" stroke={L} strokeWidth={5} />
        <g transform="translate(236 -168) rotate(-76) scale(1.22)"><Pessoa2 id={id} {...PRIMO} expr={acorda > 0.5 ? "espanto" : "olhos-fechados"} maoE={[-30, -150]} maoD={[34, -168]} /></g>
        <path d="M-338 -276 Q-230 -176 -40 -170 Q200 -166 338 -276 Q230 -66 0 -58 Q-230 -66 -338 -276 Z" fill="#e8c25e" stroke={L} strokeWidth={5} />
        <path d="M-250 -196 Q-120 -96 -20 -62 M-120 -174 Q-30 -120 60 -62 M40 -170 Q90 -130 150 -82 M180 -188 Q206 -160 228 -126" stroke="#c0713c" strokeWidth={12} fill="none" opacity={0.75} />
      </g>
    </g>
  );
};
export const Zzz: React.FC<{ a: number; x: number; y: number; cor?: string; s?: number }> = ({ a, x, y, cor = L, s = 1 }) => (
  <g fontFamily="Lon" fill={cor}>{[0, 1, 2].map((i) => { const t = (a * 0.6 + i / 3) % 1; return <text key={i} x={x + t * 110 * s + Math.sin(t * 7) * 14} y={y - t * 190 * s} fontSize={(50 + t * 60) * s} opacity={t < 0.12 ? t / 0.12 : 1 - k01(t, 0.7, 1)} transform={`rotate(${-12 + t * 16} ${x} ${y})`}>Z</text>; })}</g>
);
