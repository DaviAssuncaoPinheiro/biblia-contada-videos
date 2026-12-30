// Ep. 43 — "Deus NÃO aguenta tudo calado (4 coisas que cansam Deus)" · 1920x1080, 30 fps, 4:00 exatos.
// cenas1 gancho + item 1 + CTA · cenas2 fim do item 1 + item 2 · cenas3 item 3 · cenas4 item 4 + final (emenda com o quadro 0)
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { B, C, FPS, J, Legenda, Plano, Sfx, TINTA, Txt, k01, salta, suave } from "./comum";
import { FORA_1, PLANOS_1, SFX_1, tCta } from "./cenas1";
import { FORA_2, PLANOS_2, SFX_2 } from "./cenas2";
import { FORA_3, PLANOS_3, SFX_3 } from "./cenas3";
import { FORA_4, PLANOS_4, SFX_4 } from "./cenas4";
export const PLANOS43: Plano[] = [...PLANOS_1, ...PLANOS_2, ...PLANOS_3, ...PLANOS_4].sort((x, y) => x.de - y.de);
export const SFX43: Sfx[] = [...SFX_1, ...SFX_2, ...SFX_3, ...SFX_4].sort((x, y) => x.t - y.t);
const FORA = [...FORA_1, ...FORA_2, ...FORA_3, ...FORA_4];
const IT: [number, string, string][] = [[C(B.I1), "RECLAMAR", "#ff8a3c"], [C(B.I2), "A DESCULPA BONITA", "#ef6a9a"], [C(B.I3), "FÉ SÓ DE DOMINGO", "#4a86e0"], [C(B.I4), "ELE CANSOU DE VERDADE", "#8a62c8"]], FIMIT = C(B.F1), VOLTA = C(B.I1f), CARTAO = [C(B.I1b), C(B.I2b), C(B.I3b), C(B.I4b)];
/** plaquinha do item: entra depois do cartão, some no CTA */
const Chip: React.FC<{ a: number }> = ({ a }) => { let i = -1; IT.forEach(([t], k) => { if (a >= t) i = k; }); if (i < 0 || a >= FIMIT || a < CARTAO[i] || (a >= tCta && a < VOLTA)) return null; const [, t, c] = IT[i], L = 104 + t.length * 24, k = salta(a, i === 0 && a >= VOLTA ? VOLTA : CARTAO[i], 0.28, 1.3); return <g transform={`translate(44 40) scale(${k})`}><rect x={6} y={8} width={L} height={74} rx={37} fill={TINTA} opacity={0.3} /><rect width={L} height={74} rx={37} fill="#fffdf6" {...J} strokeWidth={6} /><circle cx={38} cy={37} r={31} fill={c} {...J} strokeWidth={6} /><Txt x={38} y={55} t={`${i + 1}`} tam={52} cor="#fffdf6" /><Txt x={82} y={53} t={t} tam={46} anc="start" /></g>; };
const VIR = 0.46;
/** faixa colorida que atravessa a tela na troca de item */
const Virada: React.FC<{ a: number; de: number; c: string }> = ({ a, de, c }) => { const k = k01(a, de - VIR / 2, de + VIR / 2); if (k <= 0 || k >= 1) return null; const x = -1500 + 4200 * suave(k, 0, 1); return <g><path d={`M${x - 1500} -20H${x + 640}L${x + 340} 1100H${x - 1800}Z`} fill={TINTA} /><path d={`M${x - 1380} -20H${x + 560}L${x + 260} 1100H${x - 1680}Z`} fill={c} /><path d={`M${x - 1100} -20H${x - 900}L${x - 1200} 1100H${x - 1400}ZM${x + 200} -20H${x + 340}L${x + 40} 1100H${x - 100}Z`} fill="#fff" opacity={0.3} /></g>; };
export const Quadro43: React.FC<{ a: number }> = ({ a }) => { let i = 0; while (i < PLANOS43.length - 1 && a >= PLANOS43[i + 1].de - 0.001) i++; const p = PLANOS43[i], ate = PLANOS43[i + 1]?.de ?? 240; return <AbsoluteFill style={{ background: "#5ab8e8" }}><svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ display: "block" }}><defs><radialGradient id="vin43" cx="0.5" cy="0.46" r="0.75"><stop offset="0.62" stopColor="#2b1520" stopOpacity={0} /><stop offset="1" stopColor="#2b1520" stopOpacity={0.3} /></radialGradient></defs><g key={i}>{p.cena(a, ate)}</g><rect width={1920} height={1080} fill="url(#vin43)" />{p.hud?.(a)}<Chip a={a} />{PLANOS43.filter((q) => q.vira && Math.abs(a - q.de) < VIR).map((q) => <Virada key={q.de} a={a} de={q.de} c={q.vira!} />)}<Legenda a={a} fora={FORA} /></svg></AbsoluteFill>; };
export const Ep43: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => <AbsoluteFill><Quadro43 a={useCurrentFrame() / FPS} />{!semAudio && <Audio src={staticFile("episodios/43-deus-nao-aguenta-calado/mix.wav")} />}</AbsoluteFill>;
