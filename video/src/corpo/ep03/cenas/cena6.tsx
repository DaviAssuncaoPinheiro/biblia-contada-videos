// CENA 6 · ENVIO / CTA (48,85–55,4 s). Entra por íris (centro [960,560]).
// P1 (tela cheia, POV) — o celular "Enviar para…": polegar toca MÃE ❤️ e aperta ENVIAR em "Manda"; o vídeo vira AVIÃOZINHO,
//    dá um looping e a câmera vai atrás dele num chicote até a cozinha.
// P2 (cozinha da mãe) — "pra quem toma" o avião crava no cabelo do filho (que nem percebe); "antibiótico" ele puxa a cápsula do
//    pote VITAMINA C; "por conta própria" pose de propaganda de vitamina (muque + piscadinha); "como se fosse" leva à boca (aaa…).
// P3 (close no pote) — "fosse" o avião se solta do cabelo, mergulha e em "vitamina" arranca o rótulo com o nariz: ANTIBIÓTICO.
//    Glóbi repórter se abaixa (o avião passa raspando), facepalm; o filho congela com a cápsula na boca.
// P4 (abre) — título final "MANDA PRA QUEM TOMA / POR CONTA PRÓPRIA" e o Glóbi aponta pra câmera. Segura até o fim (thumb).
import React from "react";
import {
  C, Camera, Cam, Em, Pt, acao, amassa, arco, balanco, c01, camEntre, entrada, ir, lerp, mola, piscar, respira, saida, suave, tagarela, tremor,
} from "../../base";
import { Brilhinho, Estrela, TituloImpacto } from "../../fx";
import { CelularEnvio, Comprimido } from "../objetos";
import { Filho, ExprFilho } from "../humanos";
import { GlobiReporter } from "../elenco";
import { CozinhaMae, FundoTitulo } from "../cenarios";
import { CENAS, palavra } from "../roteiro";
import { AviaoPapel, Coracao, DedosAtras, Interroga, PolegarLivre, PoteVitaminaAberto, TampaVitamina, linhaCel, BOTAO_ENVIAR, descascaPorX, pontaAba } from "./c6_pecas";
import type { Expr } from "../../base";

/* ------------------------------------------------------------------ TEMPOS (ancorados na fala) */
const T = {
  manda: palavra("manda"), // 49.11 — aperta ENVIAR, avião sai
  esse: palavra("esse"),
  video: palavra("video"),
  pra: palavra("pra", 1),
  toma: palavra("toma", 2), // 50.27 — avião crava no cabelo
  antib: palavra("antibiotico", 4), // 50.47 — cápsula sai do pote
  por: palavra("por", 2), // 51.19
  conta: palavra("conta"), // 51.39 — muque
  propria: palavra("propria"), // 51.67 — piscadinha
  como: palavra("como"), // 52.31 — leva à boca / câmera entra no pote
  fosse: palavra("fosse"), // 52.63 — avião se solta
  vit: palavra("vitamina"), // 52.99 — arranca o rótulo
};
const T_TOQUE_MAE = T.manda - 0.33; // toque em MÃE (antes do "Manda", ainda na íris)
const T_CHICOTE = 49.72, D_CHICOTE = 0.28;
const T_ARRANCA = T.vit, D_ARRANCA = 0.1; // nariz do avião puxa a aba
const T_REVELA = T_ARRANCA + D_ARRANCA; // 53.09 — ANTIBIÓTICO à mostra
const T_CONGELA = T_REVELA + 0.1;
const T_FACE = T_REVELA + 0.3; // tapa na testa
const T_TITULO = 53.88;
const T_SALTO = 53.9, T_POUSO = 54.24, T_APONTA = 54.42;
const GLOBI_FINAL: Pt = [318, 1068], GLOBI_FINAL_S = 1.28;

/* ------------------------------------------------------------------ P1 · celular (coordenadas de tela) */
const PH = { x: 880, y: 468, s: 1.55, rot: -5 };
const celParaTela = (p: Pt): Pt => {
  const r = (PH.rot * Math.PI) / 180;
  const x = p[0] * PH.s, y = p[1] * PH.s;
  return [PH.x + x * Math.cos(r) - y * Math.sin(r), PH.y + x * Math.sin(r) + y * Math.cos(r)];
};
const cam1 = (a: number): Cam => {
  const push = 0.07 * suave(c01((a - 48.3) / 1.5));
  const soco = [T_TOQUE_MAE, T.manda].reduce((s, t) => s + (a > t ? 0.025 * Math.exp(-(a - t) * 9) : 0), 0);
  return { z: 1 + push + soco, x: 900 + Math.sin(a * 1.3) * 6, y: 500 + Math.cos(a * 1.1) * 5, rot: Math.sin(a * 0.9) * 0.6 };
};

/** ponta do polegar (local do celular) + levanta/aperta */
const polegar = (a: number) => {
  const R: Pt = [70, 150], hM: Pt = [30, -62], tM: Pt = [20, -47], hE: Pt = [14, 126], tE: Pt = [BOTAO_ENVIAR[0] + 6, BOTAO_ENVIAR[1]];
  const mix = (p: Pt, q: Pt, k: number): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
  let p: Pt = R, lev = 0;
  const t1 = T_TOQUE_MAE, t2 = T.manda;
  if (a < t1 - 0.3) { p = [R[0] + Math.sin(a * 5) * 4, R[1]]; lev = 0.3; }
  else if (a < t1 - 0.06) { const k = suave(c01((a - (t1 - 0.3)) / 0.2)); p = mix(R, hM, k); lev = lerp(0.3, 1, k); }
  else if (a < t1) { const k = (a - (t1 - 0.06)) / 0.06; p = mix(hM, tM, k * k); lev = 1 - k; }
  else if (a < t1 + 0.1) { p = tM; lev = 0; }
  else if (a < t2 - 0.06) { const k = suave(c01((a - (t1 + 0.1)) / (t2 - 0.06 - t1 - 0.1))); p = mix(tM, hE, k); p = [p[0], p[1] - Math.sin(k * Math.PI) * 40]; lev = Math.sin(Math.min(1, k * 1.6) * Math.PI * 0.5); }
  else if (a < t2) { const k = (a - (t2 - 0.06)) / 0.06; p = mix(hE, tE, k * k); lev = 1 - k; }
  else if (a < t2 + 0.12) { p = tE; lev = 0; }
  else { const k = suave(c01((a - t2 - 0.12) / 0.35)); p = mix(tE, [80, 170], k); lev = 0.4 * k; }
  const aperta = [t1, t2].reduce((s, t) => s + (a >= t && a < t + 0.18 ? 1 - (a - t) / 0.18 : 0), 0);
  return { p, lev, aperta };
};

/* ------------------------------------------------------------------ P2 · cozinha (mundo da CozinhaMae) */
const POTE: Pt = [1270, 756], POTE_S = 1.0;
const FIL = { x: 1430, y: 905, s: 1.1 };
const GLB = { x: 1048, y: 764, s: 0.56 };
const CAB_LOCAL: Pt = [-30, -386]; // onde o avião crava (cabelo, lado esquerdo do topo)

const KA: Cam = { z: 1.9, x: 1262, y: 630 }, KA2: Cam = { z: 2.02, x: 1268, y: 624 };
const KB: Cam = { z: 2.5, x: 1248, y: 640 };
const KC: Cam = { z: 1.75, x: 1285, y: 548 }, KD: Cam = { z: 1.82, x: 1288, y: 546 };
const cam2 = (a: number): Cam => {
  let c: Cam;
  if (a < T.como) c = camEntre(a, T_CHICOTE, T.como, KA, KA2, (k) => k);
  else if (a < T_FACE + 0.2) c = camEntre(a, T.como, T.vit - 0.06, KA2, KB);
  else if (a < T_TITULO + 0.05) c = camEntre(a, T_FACE + 0.2, T_TITULO + 0.05, KB, KC, (k) => saida(k));
  else c = camEntre(a, T_TITULO + 0.05, CENAS.c6[1], KC, KD, (k) => k);
  const soco = a > T_REVELA ? 0.07 * Math.exp(-(a - T_REVELA) * 7) * Math.cos((a - T_REVELA) * 18) : 0;
  return { ...c, z: (c.z ?? 1) * (1 + soco) };
};
const tremor2 = (a: number): Pt => {
  const [x1, y1] = tremor(a, [T.toma], 7, 0.3), [x2, y2] = tremor(a, [T_REVELA], 16, 0.45), [x3, y3] = tremor(a, [T_FACE], 5, 0.25);
  return [x1 + x2 + x3, y1 + y2 + y3];
};
const paraTela = (c: Cam, p: Pt): Pt => {
  const z = c.z ?? 1, r = ((c.rot ?? 0) * Math.PI) / 180;
  const dx = (p[0] - (c.x ?? 960)) * z, dy = (p[1] - (c.y ?? 540)) * z;
  return [960 + dx * Math.cos(r) - dy * Math.sin(r), 540 + dx * Math.sin(r) + dy * Math.cos(r)];
};
const chicote = (a: number) => suave(c01((a - T_CHICOTE) / D_CHICOTE));

/* ------------------------------------------------------------------ FILHO: atuação */
const filho = (a: number) => {
  // mão ESQUERDA (lado do pote): paira → mergulha → arranca a cápsula → admira → leva à boca → congela
  let mE: Pt = [-142, -352];
  if (a < 50.0) mE = [-142 + Math.sin(a * 7) * 4, -352 + Math.sin(a * 9) * 3];
  else if (a < T.antib - 0.12) { const k = suave(c01((a - 50.0) / 0.22)); mE = [lerp(-142, -145, k) + Math.sin(a * 22) * 4 * k, lerp(-352, -282, k)]; }
  if (a >= T.antib - 0.12) {
    const y = acao(a, T.antib, -282, -372, { prep: 0.12, recuo: 0.12, dur: 0.1, sobra: 0.1, assenta: 0.35 });
    const x = acao(a, T.antib, -145, -126, { prep: 0.12, recuo: 0.0, dur: 0.1, sobra: 0.08 });
    mE = [x, y];
    if (a > T.antib + 0.3) mE = [x + Math.sin(a * 3) * 4, y + Math.sin(a * 2.4) * 3];
    if (a > T.por - 0.2) { const k = suave(c01((a - (T.por - 0.2)) / 0.3)); mE = [lerp(mE[0], -100, k), lerp(mE[1], -310, k)]; }
    if (a > T.como) { const k = suave(c01((a - T.como) / 0.5)); mE = [lerp(-100, -44, k), lerp(-310, -250, k)]; }
    if (a > T_CONGELA) mE = [-44 + Math.sin(a * 71) * 1.5, -250];
  }
  // mão DIREITA: apoiada na mesa → muque em "conta" → volta
  let mD: Pt = [96, -184];
  const flex = a < T.conta ? -0.12 * suave(c01((a - (T.conta - 0.2)) / 0.2)) : a < T.como - 0.1 ? 1 + 0.08 * Math.exp(-(a - T.conta) * 6) * Math.sin((a - T.conta) * 20) + (a > T.propria ? 0.05 * Math.exp(-(a - T.propria) * 6) * Math.sin((a - T.propria) * 22) : 0) : 1 - suave(c01((a - (T.como - 0.1)) / 0.35));
  mD = [lerp(96, 100, flex), lerp(-184, -322, flex)];
  // expressão
  let expr: ExprFilho = "maroto", olhar: Pt = [-0.7, 0.4], boca = 0, incl = 0, pisca = piscar(a, 11), suor = 0;
  if (a >= T.antib) { expr = "feliz"; olhar = [-0.6, -0.8]; }
  if (a >= T.conta - 0.1) { expr = "determinado"; olhar = [0.5, -0.4]; }
  if (a >= T.propria && a < T.como) { expr = "piscadinha"; olhar = [0, 0]; }
  if (a >= T.como) { expr = "aaa"; boca = ir(a, T.como, T.fosse, 0.2, 1); olhar = [-0.5, 0.5]; incl = -5 * suave(c01((a - T.como) / 0.4)); pisca = 0; }
  if (a >= T_CONGELA - 0.06) { olhar = [-1, 0.6]; }
  if (a >= T_CONGELA) { expr = "congelado"; boca = 0; suor = 1; pisca = 0; }
  const capsula = a >= T.antib - 0.02;
  const rotCap = a > T.como ? lerp(-60, -8, suave(c01((a - T.como) / 0.5))) : -60;
  return { mE, mD, expr, olhar, boca, incl, pisca, suor, capsula, rotCap, fechaD: flex > 0.5 ? 1 : 0.5 };
};
/** ponto local do filho → mundo (aplica escala e o `incl` em torno de (0,−100)) */
const filhoMundo = (p: Pt, incl: number, sx = 1, sy = 1): Pt => {
  const r = (incl * Math.PI) / 180, dx = p[0], dy = p[1] + 100;
  const q: Pt = [dx * Math.cos(r) - dy * Math.sin(r), -100 + dx * Math.sin(r) + dy * Math.cos(r)];
  return [FIL.x + q[0] * FIL.s * sx, FIL.y + q[1] * FIL.s * sy];
};

/* ------------------------------------------------------------------ AVIÃOZINHO: trajetória */
type Voo = { p: Pt; ang: number; s: number; tela: boolean };
const catmull = (P: Pt[], u: number): Pt => {
  const n = P.length - 1, i = Math.min(n - 1, Math.floor(u * n)), t = u * n - i;
  const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n, i + 2)];
  const f = (k: 0 | 1) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t);
  return [f(0), f(1)];
};
const W_POTE = (p: Pt): Pt => [POTE[0] + p[0] * POTE_S, POTE[1] + p[1] * POTE_S];
/** posição do nariz do avião (tela até cravar; mundo depois) */
const posAviao = (a: number): Pt => {
  const L0 = celParaTela([0, 90]);
  if (a < 49.42) {
    const k = suave(c01((a - (T.manda + 0.04)) / (49.42 - T.manda - 0.04)));
    const c: Pt = [1010, 300], e: Pt = [1350, 330];
    return [(1 - k) * (1 - k) * L0[0] + 2 * k * (1 - k) * c[0] + k * k * e[0], (1 - k) * (1 - k) * L0[1] + 2 * k * (1 - k) * c[1] + k * k * e[1]];
  }
  if (a < T_CHICOTE) {
    const th = Math.PI / 2 - 2 * Math.PI * ((a - 49.42) / (T_CHICOTE - 49.42));
    return [1350 + 110 * Math.cos(th), 220 + 110 * Math.sin(th)];
  }
  if (a < T_CHICOTE + D_CHICOTE) { const k = suave(c01((a - T_CHICOTE) / D_CHICOTE)); return [lerp(1350, 760, k), lerp(330, 250, k)]; }
  if (a < T.toma) {
    const t0 = T_CHICOTE + D_CHICOTE, k = c01((a - t0) / (T.toma - t0));
    const alvo = paraTela(cam2(a), filhoMundo(CAB_LOCAL, 0));
    const ke = k * k * (3 - 2 * k) * 0.3 + k * 0.7;
    return [lerp(760, alvo[0], ke), lerp(250, alvo[1], ke) + Math.sin(k * Math.PI) * 90];
  }
  // depois de se soltar (mundo)
  const H0 = filhoMundo(CAB_LOCAL, -5);
  const tip0 = W_POTE(pontaAba(0)), tip1 = W_POTE(pontaAba(0.85));
  if (a >= T_ARRANCA && a < T_REVELA) {
    const u = (a - T_ARRANCA) / D_ARRANCA;
    return W_POTE(pontaAba(descascaPorX(62 - 180 * u)));
  }
  const ks: [number, Pt][] = [[T.fosse, H0], [T.fosse + 0.12, [1540, 380]], [T.fosse + 0.25, [1480, 556]], [T_ARRANCA, tip0], [T_REVELA, tip1], [T_REVELA + 0.12, [1000, 548]], [T_REVELA + 0.36, [700, 400]]];
  if (a <= ks[0][0]) return H0;
  let i = 0;
  while (i < ks.length - 2 && a > ks[i + 1][0]) i++;
  const u = (i + c01((a - ks[i][0]) / (ks[i + 1][0] - ks[i][0]))) / (ks.length - 1);
  return catmull(ks.map((k) => k[1]), u);
};
const voo = (a: number): Voo => {
  const p = posAviao(a);
  const tela = a < T.toma;
  const dt = 1 / 120;
  const q0 = posAviao(Math.max(a - dt, tela ? 0 : T.fosse)), q1 = posAviao(tela && a + dt >= T.toma ? a : a + dt);
  let ang = (Math.atan2(q1[1] - q0[1], q1[0] - q0[0]) * 180) / Math.PI;
  if (Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) < 0.5) ang = -20;
  if (a > T_CHICOTE - 0.04 && a < T_CHICOTE + D_CHICOTE) ang = -4 + Math.sin(a * 30) * 4;
  if (a >= T_CHICOTE + D_CHICOTE && a < T_CHICOTE + D_CHICOTE + 0.08) ang = lerp(-4, ang, (a - T_CHICOTE - D_CHICOTE) / 0.08);
  const s = tela ? lerp(0.6, 1.75, saida(c01((a - T.manda) / 0.3))) : 0.85;
  return { p, ang, s, tela };
};

/* ================================================================== CENA */
export const Cena6: React.FC<{ a: number }> = ({ a: aGlobal }) => {
  const a = Math.min(Math.max(aGlobal, CENAS.c6[0] - 0.6), CENAS.c6[1]);
  const e = chicote(a);
  const verP1 = a < T_CHICOTE + D_CHICOTE;
  const verP2 = a >= T_CHICOTE;
  const V = a >= T.manda + 0.04 && a < T_REVELA + 0.4 ? voo(a) : null;

  /* ---------------- P1 ---------------- */
  let p1: React.ReactNode = null;
  if (verP1) {
    const c1 = cam1(a);
    const pol = polegar(a);
    const toque = a < T_TOQUE_MAE ? -1 : a < T_TOQUE_MAE + 0.3 ? Math.min(0.99, (a - T_TOQUE_MAE) / 0.3) : 0;
    const enviado = a < T.manda ? 0 : a < T.manda + 0.07 ? 0.1 : 1;
    const [sqx, sqy] = amassa(a, [T_TOQUE_MAE, T.manda], 0.035, 0.25);
    const olharG: Pt = V && V.tela ? [c01((V.p[0] - 300) / 900) * 2 - 1, c01((V.p[1] - 120) / 700) * 2 - 1.2] : [0.9, -0.5];
    const falando = a >= T.manda;
    const pulo = a > T.manda ? Math.max(0, Math.sin(Math.min(1, (a - T.manda) / 0.35) * Math.PI)) * 22 : 0;
    p1 = (
      <g>
        <FundoTitulo a={a} tipo="listras" preset="bom" vel={1.3} pulso={a > T.manda ? Math.exp(-(a - T.manda) * 6) : 0} />
        <Camera cam={c1} tremor={tremor(a, [T_TOQUE_MAE, T.manda], 6, 0.22)}>
          {/* sombra do celular */}
          <ellipse cx={PH.x + 40} cy={PH.y + 360} rx={250} ry={34} fill={C.linha} opacity={0.18} />
          <g transform={`translate(${PH.x} ${PH.y}) rotate(${PH.rot}) scale(${PH.s * sqx} ${PH.s * sqy})`}>
            <DedosAtras />
            <CelularEnvio toque={toque} enviado={enviado} a={a} />
            {/* corações saindo do MÃE */}
            {a > T_TOQUE_MAE && a < T_TOQUE_MAE + 1.1 && [0, 1, 2].map((i) => {
              const s = a - T_TOQUE_MAE - i * 0.08;
              if (s < 0) return null;
              const k = c01(s / 0.9);
              return (
                <g key={i} transform={`translate(${-40 + (i - 1) * 34 + Math.sin(s * 9 + i) * 8} ${linhaCel(0) - 20 - 150 * saida(k)}) scale(${mola(s, 0, 16, 7) * (1 - entrada(k))})`}>
                  <Coracao r={14 + i * 3} />
                </g>
              );
            })}
            {/* "ENVIADO ✓✓" pisca no botão */}
            {a > T.manda + 0.07 && a < T.manda + 0.8 && (
              <g transform={`translate(${BOTAO_ENVIAR[0]} ${BOTAO_ENVIAR[1] - 46}) scale(${mola(a, T.manda + 0.07, 18, 8)})`} opacity={1 - c01((a - T.manda - 0.6) / 0.2)}>
                <rect x={-70} y={-16} width={140} height={32} rx={16} fill={C.linha} />
                <text x={0} y={8} textAnchor="middle" fontFamily="Lon" fontSize={20} fill="#fff">ENVIADO ✓✓</text>
              </g>
            )}
            <PolegarLivre ponta={pol.p} levanta={pol.lev} aperta={pol.aperta} />
          </g>
          {/* GLÓBI repórter no canto: torce, aperta o "Manda" e segue o avião com os olhos */}
          <Em x={300} y={850 - pulo} s={1.12}>
            <GlobiReporter a={a} expr={falando ? "fala" : "feliz"} boca={tagarela(a, T.manda, T_CHICOTE + 0.2)} pisca={piscar(a, 5)} olhar={olharG}
              microfone="E" maoE={[-58, -92]} angMic={24} maoD={a < T.manda ? [140, -150 + Math.sin(a * 9) * 8] : [150, -230]} dedoD={a < T.manda} fechaD={a < T.manda ? 0.5 : 0.9}
              vira={0.25} incl={a > T.manda ? -4 : 2} lenco={Math.sin(a * 5) * 10 + balanco(a, [T.manda], 14)} s={[1, respira(a, 2)]} />
          </Em>
          <Estrela a={a} t={T.manda} x={celParaTela(BOTAO_ENVIAR)[0]} y={celParaTela(BOTAO_ENVIAR)[1]} r={90} quadros={3} seed={4} />
        </Camera>
      </g>
    );
  }

  /* ---------------- P2 / P3 / P4 ---------------- */
  let p2: React.ReactNode = null;
  if (verP2) {
    const c2 = cam2(a);
    const F = filho(a);
    const [hx, hy] = amassa(a, [T.toma], 0.07, 0.3);
    const fs: [number, number] = [hx, hy * respira(a, 4, 0.012)];
    // descasca: o nariz do avião leva a aba; depois do arranque o rótulo vai embora grudado no avião
    const desc = a < T_ARRANCA ? 0 : a < T_REVELA ? descascaPorX(62 - 180 * ((a - T_ARRANCA) / D_ARRANCA)) : 1;
    // avião cravado no cabelo (no espaço do filho)
    const cravado = a >= T.toma && a < T.fosse;
    const sai = a >= T.fosse - 0.16 && a < T.fosse ? Math.sin((a - (T.fosse - 0.16)) * 60) * 9 : 0;
    const aviaoCabelo = cravado ? (
      <g transform={`rotate(${F.incl} 0 -100)`}>
        <g transform={`translate(${CAB_LOCAL[0]} ${CAB_LOCAL[1]}) rotate(${22 + balanco(a, [T.toma], 12, 3.2, 3) + sai})`}>
          <AviaoPapel s={0.85 / FIL.s} bate={Math.sin(a * 40) * balanco(a, [T.toma], 1, 3, 4)} />
        </g>
      </g>
    ) : null;
    // GLÓBI no tampo da mesa
    let gExpr: Expr = "fala", gMaoD: Pt = [128, -196], gDedo = true, gFecha = 0.5, gAg = 0, gIncl = 0, gOlhar: Pt = [0.7, -0.5], gVira = 0.3;
    if (a > T.antib + 0.5) { gMaoD = [112, -126 + Math.sin(a * 6) * 10]; gDedo = false; gOlhar = [0.6, -0.6]; }
    if (a > T.como) { gExpr = "maroto"; gOlhar = [1, 0.1]; gIncl = 6; gMaoD = [80, -110]; gVira = 0.5; }
    if (a > T.vit - 0.1 && a < T_REVELA + 0.18) { gExpr = "medo"; gAg = Math.sin(c01((a - (T.vit - 0.1)) / (T_REVELA + 0.18 - T.vit + 0.1)) * Math.PI); gMaoD = [60, -250]; gOlhar = [0.3, -1]; gIncl = -4; }
    if (a >= T_REVELA + 0.18) { gExpr = "surpresa"; gOlhar = [1, 0]; gMaoD = [100, -140]; gVira = 0.4; }
    let gS: [number, number] = [1, respira(a, 7)];
    if (a >= T_FACE - 0.12) {
      gExpr = "triste"; gVira = 0; gOlhar = [0, 0.4];
      const k = c01((a - (T_FACE - 0.12)) / 0.12);
      gMaoD = a < T_FACE ? [lerp(100, 60, k), lerp(-140, -260, k)] : [26, -196];
      gFecha = 0; gDedo = false; gIncl = a < T_FACE ? -3 : 7 + Math.sin(a * 3) * 1.5;
      const [sx, sy] = amassa(a, [T_FACE], 0.12, 0.3); gS = [sx, sy * gS[1]];
    }
    // salto pra frente da câmera: agacha → pula em arco crescendo → pousa grande no canto → aponta
    const salto = a >= T_SALTO;
    if (a >= T_SALTO - 0.14 && !salto) { gAg = 0.8 * suave(c01((a - (T_SALTO - 0.14)) / 0.12)); gExpr = "determinado"; gMaoD = [90, -120]; gFecha = 0.8; gIncl = 0; gOlhar = [-0.3, 0.6]; }
    if (salto) {
      gExpr = "feliz"; gOlhar = [-0.2, 0.3]; gVira = 0.2; gAg = 0; gIncl = -6; gMaoD = [130, -236]; gDedo = false; gFecha = 0.3;
      gS = a < T_POUSO ? [0.9, 1.12] : (() => { const [sx, sy] = amassa(a, [T_POUSO], 0.16, 0.35); return [sx, sy * respira(a, 7)] as [number, number]; })();
      if (a >= T_POUSO) { gIncl = 0; gMaoD = [60, -120]; gExpr = "determinado"; gOlhar = [0.2, 0.1]; }
      if (a >= T_APONTA - 0.2) {
        const k = c01((a - (T_APONTA - 0.2)) / 0.2);
        gExpr = a > T_APONTA + 0.3 ? "piscadinha" : "determinado"; gOlhar = [0.3, -0.1]; gVira = 0.15;
        const x = acao(a, T_APONTA, 60, 168, { prep: 0.2, recuo: 0.25, sobra: 0.1 }), y = acao(a, T_APONTA, -120, -186, { prep: 0.2, recuo: 0.1 });
        gMaoD = [x, y]; gDedo = a > T_APONTA - 0.02; gFecha = 0.6; gIncl = lerp(0, -5, saida(k)) + (a > T_APONTA ? Math.sin(a * 2.4) * 1.5 : 0);
      }
    }
    const gBoca = gExpr === "fala" ? tagarela(a, T.manda, T.como) : 0;
    const globiBoneco = (
      <GlobiReporter a={a} expr={gExpr} boca={gBoca} pisca={gExpr === "piscadinha" ? 0 : piscar(a, 23)} olhar={gOlhar} vira={gVira} incl={gIncl} agacha={gAg}
        microfone="E" maoE={(a >= T_FACE - 0.12 && !salto) || a >= T_POUSO ? [-104, -96] : [-58, -92]} angMic={(a >= T_FACE - 0.12 && !salto) || a >= T_POUSO ? -6 : 24} maoD={gMaoD} dedoD={gDedo} fechaD={gFecha}
        lenco={Math.sin(a * 4) * 8 + balanco(a, [T_REVELA, T_FACE, T_POUSO], 14)} s={gS} sombra={!salto || a >= T_POUSO} />
    );
    const globi = salto ? null : <Em x={GLB.x} y={GLB.y} s={GLB.s}>{globiBoneco}</Em>;
    let globiTela: React.ReactNode = null;
    if (salto) {
      const p0 = paraTela(cam2(T_SALTO), [GLB.x, GLB.y]), s0 = GLB.s * (cam2(T_SALTO).z ?? 1);
      const [x, y] = arco(a, T_SALTO, T_POUSO, p0, GLOBI_FINAL, 170, suave);
      const k = c01((a - T_SALTO) / (T_POUSO - T_SALTO));
      globiTela = <Em x={x} y={y} s={lerp(s0, GLOBI_FINAL_S, Math.pow(k, 1.4))}>{globiBoneco}</Em>;
    }
    const filhoEl = (
      <Em x={FIL.x} y={FIL.y} s={FIL.s}>
        <Filho a={a} expr={F.expr} olhar={F.olhar} boca={F.boca} pisca={F.pisca} incl={F.incl} gripe={0.55} suor={F.suor}
          maoE={F.mE} maoD={F.mD} fechaE={0.8} fechaD={F.fechaD} s={fs}
          objE={F.capsula ? <g transform={`translate(${a > T.como ? 18 : 4} ${a > T.como ? -8 : -16}) rotate(${F.rotCap})`}><Comprimido s={1.1} /></g> : undefined} objFrente />
        <g transform={`scale(${fs[0]} ${fs[1]})`}>{aviaoCabelo}</g>
      </Em>
    );
    const brilhoCap = filhoMundo([-126, -384], 0);
    const punho = filhoMundo([100, -340], 0);
    const cabeca = filhoMundo([-10, -440], F.incl);
    const rev = a - T_REVELA;
    p2 = (
      <g transform={`translate(${1920 * (1 - e)} 0)`}>
       <g clipPath={e < 1 ? "url(#c6tela)" : undefined}>
        <Camera cam={c2} tremor={tremor2(a)}>
          <CozinhaMae a={a} pote={false} armario={0.15} hora={10.4}
            naCena={filhoEl}
            naMesa={
              <g>
                <Em x={1500} y={772} s={0.8} rot={-8}><ellipse cx={0} cy={-2} rx={64} ry={10} fill="#7a2a22" opacity={0.25} /></Em>
                <Em x={1500} y={770} s={0.8}><TampaVitamina rot={-6} /></Em>
                <Em x={POTE[0]} y={POTE[1]}>
                  <ellipse cx={0} cy={2} rx={80} ry={12} fill="#7a2a22" opacity={0.28} />
                  <PoteVitaminaAberto descasca={desc} a={a} s={POTE_S} />
                </Em>
                {/* anel de revelação em volta do rótulo */}
                {rev > 0 && rev < 0.4 && (
                  <g transform={`translate(${POTE[0]} ${POTE[1] - 90 * POTE_S})`} opacity={1 - rev / 0.4}>
                    <ellipse rx={80 + 220 * saida(rev / 0.4)} ry={70 + 160 * saida(rev / 0.4)} fill="none" stroke="#fff" strokeWidth={14 * (1 - rev / 0.4) + 2} />
                    <ellipse rx={60 + 150 * saida(rev / 0.4)} ry={50 + 110 * saida(rev / 0.4)} fill="none" stroke={C.amarelo} strokeWidth={6} />
                  </g>
                )}
                {globi}
              </g>
            }
            naFrente={
              <g>
                {V && !V.tela && a >= T.fosse && (
                  <g transform={`translate(${V.p[0]} ${V.p[1]})`}>
                    <AviaoPapel s={V.s} rot={V.ang} bate={Math.sin(a * 50)} rotulo={a >= T_REVELA ? 1 : 0} tremula={Math.sin(a * 37)} />
                  </g>
                )}
                <Estrela a={a} t={T.toma} x={filhoMundo(CAB_LOCAL, 0)[0]} y={filhoMundo(CAB_LOCAL, 0)[1]} r={55} quadros={2} seed={7} />
                <Brilhinho a={a} t={T.antib + 0.08} x={brilhoCap[0]} y={brilhoCap[1]} tam={0.55} raio={60} seed={13} />
                <Brilhinho a={a} t={T.conta + 0.08} x={punho[0]} y={punho[1]} tam={0.6} raio={70} seed={17} />
                {a > T_CONGELA && (
                  <g transform={`translate(${cabeca[0] + 112} ${cabeca[1] + 46 + Math.sin(a * 5) * 4}) rotate(12)`}>
                    <Interroga k={mola(a, T_CONGELA, 14, 6)} tam={86} />
                  </g>
                )}
                {/* tapa na testa: risquinhos de "plaft" */}
                {a > T_FACE && a < T_FACE + 0.3 && (
                  <g transform={`translate(${GLB.x + 14} ${GLB.y - 200 * GLB.s})`} opacity={1 - (a - T_FACE) / 0.3}>
                    {[-40, -10, 20].map((g, i) => <path key={i} d={`M${Math.cos(((g - 60) * Math.PI) / 180) * 50} ${Math.sin(((g - 60) * Math.PI) / 180) * 50} L${Math.cos(((g - 60) * Math.PI) / 180) * (70 + 40 * (a - T_FACE) / 0.3)} ${Math.sin(((g - 60) * Math.PI) / 180) * (70 + 40 * (a - T_FACE) / 0.3)}`} stroke={C.linha} strokeWidth={5} strokeLinecap="round" />)}
                  </g>
                )}
              </g>
            }
          />
        </Camera>
        {/* foco final: escurece as bordas pra o título e o pote saltarem */}
        {a > T_FACE && <rect width={1920} height={1080} fill="url(#c6foco)" opacity={c01((a - T_FACE) / 0.5)} />}
        {globiTela}
        <Estrela a={a} t={T_POUSO} x={GLOBI_FINAL[0]} y={GLOBI_FINAL[1] - 20} r={70} quadros={2} seed={3} />
       </g>
      </g>
    );
  }

  /* ---------------- chicote P1 → P2 ---------------- */
  const borra = e > 0.08 && e < 0.92;
  return (
    <g>
      <defs>
        <clipPath id="c6tela"><rect x={0} y={0} width={1920} height={1080} /></clipPath>
        <radialGradient id="c6foco" cx="0.55" cy="0.6" r="0.75">
          <stop offset="0.45" stopColor="#2a1420" stopOpacity={0} />
          <stop offset="1" stopColor="#2a1420" stopOpacity={0.45} />
        </radialGradient>
      </defs>
      {verP1 && <g transform={`translate(${-1920 * e} 0)`} filter={borra ? "url(#borraoX)" : undefined}>{p1}</g>}
      {verP2 && (borra ? <g filter="url(#borraoX)">{p2}</g> : p2)}
      {e > 0 && e < 1 && (
        <g opacity={Math.sin(Math.PI * e) * 0.8}>
          {Array.from({ length: 18 }, (_, i) => {
            const y = (i * 1080) / 18 + ((i * 53) % 40), L = 260 + ((i * 131) % 500), x = ((i * 389 - e * 2600) % 2400 + 2400) % 2400 - 240;
            return <rect key={i} x={x} y={y} width={L} height={5 + (i % 3) * 4} rx={5} fill="#fffaf3" opacity={0.6} />;
          })}
        </g>
      )}
      {/* avião em espaço de tela até cravar no cabelo */}
      {V && V.tela && (
        <g transform={`translate(${V.p[0]} ${V.p[1]})`}>
          {/* rastro tracejado */}
          <g opacity={0.5}>
            {Array.from({ length: 7 }, (_, i) => {
              const q = posAviao(Math.max(T.manda + 0.04, a - (i + 1) * 0.035));
              return <circle key={i} cx={q[0] - V.p[0]} cy={q[1] - V.p[1]} r={7 - i * 0.7} fill="#fffaf3" stroke={C.linha} strokeWidth={2} />;
            })}
          </g>
          <AviaoPapel s={V.s} rot={V.ang} bate={Math.sin(a * 46)} />
        </g>
      )}
      {/* título final (terço superior, segura até o fim) */}
      <TituloImpacto a={a} t={T_TITULO} texto={"MANDA PRA QUEM TOMA\nPOR CONTA PRÓPRIA"} destaque={["TOMA", "PRÓPRIA"]} cor={C.amarelo} x={960} y={175} tam={106} rot={-2} />
    </g>
  );
};
