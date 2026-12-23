// Curto 11 — "Maria perdeu Jesus duas vezes" (por que três?). Montagem: mundo de papel, contas 1-2-3, faixas, legenda, áudio e loop.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { COR, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { DURACAO, FPS, L, QUADROS, Sfx, lerp, suave, W } from "./comum";
import { CTA_DE, hudCta, SFX_CTA } from "./cta11";
import { FiltrosPapel, Mundo } from "./motor";
import { CENAS, K } from "./mundo";
import { C, Contas, Faixa } from "./pecas";
export { QUADROS };
export const PLANOS = CENAS.map((c) => ({ de: c.ini }));

const NUM: [string, string, number, string][] = [["A1", "doze", 1, "12"], ["B1", "vinte", 1, "20"]];
type Pal = { t: string; de: number; ate: number; bl: string };
const PAL: Pal[] = []; for (let i = 0; i < W.words.length; i++) { const p = W.words[i], n = NUM.find((x) => x[0] === p.block && x[1] === p.text); PAL.push({ t: n ? n[3] : p.text, de: p.start, ate: p.end, bl: p.block }); }
const GRUPOS: Pal[][] = []; { let g: Pal[] = []; PAL.forEach((p, i) => { g.push(p); const px = PAL[i + 1], letras = g.reduce((z, x) => z + x.t.length + 1, 0); if (!px || px.bl !== p.bl || /[.,:?!]$/.test(p.t) || g.length >= 4 || letras + px.t.length > 17) { GRUPOS.push(g); g = []; } }); }
const Legenda: React.FC<{ a: number }> = ({ a }) => {
  if (a >= CTA_DE) return null;
  const i = GRUPOS.findIndex((g, k) => a >= g[0].de - 0.04 && a < (GRUPOS[k + 1]?.[0].de ?? W.total + 1) - 0.04), g = GRUPOS[i]; if (!g || a > g[g.length - 1].ate + 0.7) return null;
  const txt = g.map((p) => p.t).join(" "), tam = Math.min(104, 1660 / Math.max(9, txt.length));
  return <text x={540} y={1500} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} stroke={L} strokeWidth={20} paintOrder="stroke" strokeLinejoin="round" letterSpacing={1}>
    {g.map((p, k) => { const on = a >= p.de - 0.04 && a < (g[k + 1]?.de ?? p.ate + 9) - 0.04; return <tspan key={k} fill={on ? "#ffd84a" : "#ffffff"}>{(k ? " " : "") + p.t.replace(/[.,:]+$/, "").toUpperCase()}</tspan>; })}</text>;
};
const Hud: React.FC<{ a: number }> = ({ a }) => <g>
  <Faixa a={a} de={-1} ate={K.h2 + 0.02} txt="MARIA PERDEU JESUS" y={292} tam={112} rot={-1.5} /><Faixa a={a} de={-1} ate={K.h2 + 0.02} txt="2 VEZES" y={478} tam={128} rot={1.5} fundo="#e2321f" />
  <Faixa a={a} de={K.h2 + 0.05} ate={K.h3 - 0.02} txt="3 DIAS. NAS DUAS." y={340} tam={120} fundo="#e2321f" />
  <Faixa a={a} de={K.h3 + 0.05} ate={6.3} txt="EM QUAL VOCÊ TÁ?" y={340} tam={120} fundo={C.azul} rot={1.5} />
  <Faixa a={a} de={K.doze - 0.08} ate={K.pasc - 0.1} txt="12 ANOS" y={330} tam={150} fundo="#e2321f" /><Faixa a={a} de={K.pasc - 0.06} ate={10.95} txt="PÁSCOA EM JERUSALÉM" y={330} tam={100} fundo={C.azul} rot={1.2} />
  <Faixa a={a} de={K.cade - 0.08} ate={13.6} txt="CADÊ O MENINO?" y={330} tam={126} fundo="#e2321f" />
  <Contas a={a} de={13.72} ate={16.5} ts={[K.a2, K.a2 + 0.3, K.a2 + 0.52]} /><Faixa a={a} de={K.achou - 0.06} ate={16.45} txt="ACHOU!" sub="LUCAS 2:46" y={462} tam={124} fundo="#e2321f" />
  <Faixa a={a} de={K.b1 + 0.02} ate={K.cidade - 0.1} txt="20 ANOS DEPOIS" y={330} tam={126} /><Faixa a={a} de={K.cidade - 0.06} ate={K.festa - 0.08} txt="MESMA CIDADE" y={330} tam={126} fundo={C.azul} rot={1.4} /><Faixa a={a} de={K.festa - 0.05} ate={K.perde - 0.32} txt="MESMA FESTA" y={330} tam={132} fundo="#1a8f6a" />
  <Faixa a={a} de={K.perde - 0.1} ate={22.0} txt="DE NOVO" y={330} tam={156} fundo="#e2321f" rot={2} />
  <Contas a={a} de={K.b2 - 0.05} ate={26.75} ts={[K.b2 + 0.02, K.b2 + 0.2, K.terc + 0.05]} /><Faixa a={a} de={K.vazio - 0.05} ate={26.7} txt="VAZIO!" sub="LUCAS 24:3" y={462} tam={136} fundo="#e2321f" />
  <Faixa a={a} de={K.olha - 0.05} ate={28.85} txt="OLHA ISSO" y={340} tam={140} fundo={C.azul} />
  <Contas a={a} de={K.c1 + 0.25} ate={34.3} ts={[K.c13, K.c13 + 0.32, K.c1t]} /><Faixa a={a} de={K.c1 + 0.4} ate={K.c1t - 0.1} txt="ABRAÃO" y={448} tam={104} /><Faixa a={a} de={K.devolveu - 0.05} ate={34.3} txt="DEVOLVEU!" sub="GÊNESIS 22:4" y={462} tam={124} fundo="#e2321f" />
  <Contas a={a} de={K.j1 + 0.2} ate={38.35} ts={[K.j3, K.j3 + 0.35, K.saiu]} /><Faixa a={a} de={K.j1 + 0.3} ate={K.saiu - 0.12} txt="JONAS" y={448} tam={112} /><Faixa a={a} de={K.saiu - 0.02} ate={38.35} txt="VIVO!" sub="JONAS 1:17" y={462} tam={140} fundo="#e2321f" />
  <Faixa a={a} de={K.s1 + 0.3} ate={K.s3 - 0.12} txt="ESTER" y={330} tam={120} /><Contas a={a} de={K.s3 - 0.1} ate={44.15} ts={[K.s3, K.sd, K.est]} /><Faixa a={a} de={K.est} ate={44.1} txt="SALVA!" sub="ESTER 5:1-2" y={462} tam={132} fundo="#e2321f" />
  <Faixa a={a} de={K.d1} ate={K.biblia - 0.1} txt="POR QUE 3?" y={330} tam={156} fundo="#e2321f" /><Faixa a={a} de={K.expl - 0.35} ate={K.des - 0.35} txt="A BÍBLIA NÃO DIZ" y={330} tam={118} rot={1.4} /><Faixa a={a} de={K.dt - 0.1} ate={50.95} txt="NO 3º DIA, VIRA" y={300} tam={124} fundo="#e2321f" />
  <Contas a={a} de={K.e1 + 0.15} ate={66.6} ts={[K.e1 + 0.2, K.seg, a < K.meio - 0.1 && a > K.seg2 ? 999 : K.e1 + 0.2]} foco={a < K.seg - 0.05 ? undefined : a > K.prim - 0.1 && a < K.ter - 0.1 ? 0 : a > K.ter - 0.1 && a < K.seg2 - 0.1 ? 2 : 1} y={280} />
  <Faixa a={a} de={K.seg - 0.05} ate={K.prim - 0.1} txt="E O 2º DIA?" y={478} tam={126} fundo="#e2321f" /><Faixa a={a} de={K.doi - 0.08} ate={K.ter - 0.1} txt="DÓI" y={478} tam={150} fundo={C.azul} /><Faixa a={a} de={K.resp - 0.2} ate={K.seg2 - 0.15} txt="DEUS RESPONDE" y={478} tam={118} fundo="#e2321f" />
  <Faixa a={a} de={K.meio - 0.12} ate={66.6} txt="É O MEIO" y={478} tam={156} fundo="#e2321f" />
</g>;
/** o mesmo quadro inteiro (mundo + letreiros + legenda) */
const Tela: React.FC<{ a: number; legenda?: boolean }> = ({ a, legenda = true }) => <g><Mundo cs={CENAS} a={a} /><Hud a={a} />{a >= CTA_DE && hudCta(a)}{legenda && <Legenda a={a} />}</g>;
const LOOP = DURACAO - 0.52;
export const Quadro11: React.FC<{ a: number; legenda?: boolean }> = ({ a, legenda }) => {
  const u = suave(a, LOOP, DURACAO - 1 / FPS), s = lerp(0.2, 1, u);
  return <AbsoluteFill style={{ background: COR.papel }}><svg viewBox="0 0 1080 1920" width={1080} height={1920}><TintaDefs /><Defs2 /><FiltrosPapel />
    <Tela a={a} legenda={legenda} />
    {a >= LOOP && <svg x={lerp(692, 0, u)} y={lerp(808, 0, u)} width={1080 * s} height={1920 * s} viewBox="0 0 1080 1920"><Tela a={0} /><rect x={0} y={0} width={1080} height={1920} fill="none" stroke="#fff" strokeWidth={60 * (1 - u)} /></svg>}
  </svg><Papel /></AbsoluteFill>;
};
export const PorQueTres11: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => { const a = useCurrentFrame() / FPS; return <AbsoluteFill><Quadro11 a={a} />{!semAudio && <Audio src={staticFile("episodios/curto-11-por-que-tres/mix.wav")} />}</AbsoluteFill>; };

const passa = CENAS.slice(0, -1).map((c, i) => ({ t: (c.fim + CENAS[i + 1].ini) / 2 - 0.25, sfx: "whoosh", forca: 0.36 }));
export const SFX: Sfx[] = [...passa,
  { t: K.perdeu, sfx: "papel_arranca", forca: 0.5 }, { t: K.duas, sfx: "papel_arranca", forca: 0.55 }, { t: K.foram, sfx: "tum", forca: 0.4 }, { t: K.tres, sfx: "tum", forca: 0.45 }, { t: K.diasH, sfx: "tum", forca: 0.5 }, { t: K.voce, sfx: "pop", forca: 0.35 },
  { t: K.doze, sfx: "pop", forca: 0.35 }, { t: K.pasc, sfx: "multidao", forca: 0.2 }, { t: K.cade, sfx: "tum", forca: 0.5 }, { t: K.a2, sfx: "ding", forca: 0.3 }, { t: K.a2 + 0.3, sfx: "ding", forca: 0.33 }, { t: K.a2 + 0.52, sfx: "ding", forca: 0.38 }, { t: K.achou, sfx: "coral_brilho", forca: 0.32 },
  { t: K.b1, sfx: "pagina", forca: 0.3 }, { t: K.cidade, sfx: "carimbo", forca: 0.4 }, { t: K.festa, sfx: "carimbo", forca: 0.4 }, { t: K.perde, sfx: "papel_arranca", forca: 0.55 }, { t: K.terc, sfx: "ding", forca: 0.38 }, { t: K.tum - 0.1, sfx: "pedra_lenta", forca: 0.42 }, { t: K.vazio, sfx: "coral_brilho", forca: 0.4 },
  { t: K.olha, sfx: "pop", forca: 0.35 }, { t: K.c13, sfx: "ding", forca: 0.3 }, { t: K.c13 + 0.32, sfx: "ding", forca: 0.33 }, { t: K.c1t, sfx: "ding", forca: 0.38 }, { t: K.devolveu, sfx: "coral_brilho", forca: 0.3 },
  { t: 34.7, sfx: "agua_derramar", forca: 0.32 }, { t: K.j3, sfx: "ding", forca: 0.3 }, { t: K.j3 + 0.35, sfx: "ding", forca: 0.33 }, { t: K.saiu, sfx: "splash", forca: 0.45 }, { t: K.vivo, sfx: "ding", forca: 0.36 },
  { t: K.morrer, sfx: "tum", forca: 0.42 }, { t: K.s3, sfx: "ding", forca: 0.3 }, { t: K.sd, sfx: "ding", forca: 0.33 }, { t: K.est, sfx: "luz", forca: 0.38 }, { t: K.cetro, sfx: "coral_brilho", forca: 0.3 },
  { t: K.dtres, sfx: "tum", forca: 0.5 }, { t: K.expl, sfx: "pop", forca: 0.3 }, ...[0, 1, 2, 3, 4].map((n) => ({ t: K.des - 0.05 + n * 0.17, sfx: "pop", forca: 0.3 })), { t: K.dt, sfx: "ding", forca: 0.4 }, { t: K.vira, sfx: "coral_brilho", forca: 0.38 },
  { t: K.seg, sfx: "tum", forca: 0.5 }, { t: K.prim, sfx: "porta", forca: 0.35 }, { t: K.ter, sfx: "porta", forca: 0.35 }, { t: K.resp, sfx: "luz", forca: 0.32 }, { t: K.seg2, sfx: "porta", forca: 0.35 }, ...[60.8, 61.3, 61.8].map((t) => ({ t, sfx: "tic_tac", forca: 0.32 })), { t: K.voce2 - 0.1, sfx: "pop", forca: 0.4 }, { t: K.fim, sfx: "luz", forca: 0.34 }, { t: K.meio - 0.2, sfx: "porta", forca: 0.42 }, { t: K.meio, sfx: "coral_brilho", forca: 0.4 }, ...SFX_CTA, { t: LOOP, sfx: "whoosh", forca: 0.34 }];
