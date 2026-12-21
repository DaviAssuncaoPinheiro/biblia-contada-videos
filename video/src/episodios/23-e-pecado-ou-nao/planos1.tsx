// Planos do ep. 23 — PARTE 1 (0 → Q1): o GANCHO. Quadro 0 = capa: "CERVEJA É PECADO?" no topo, caneca espumando na mesa de crochê,
// a tia (à direita) com o carimbo erguido no meio do movimento.
// H1: três batidas (cerveja → palavrão → morar junto), ritmo crescente, cada uma num plano de ~1,5 s.
// H2: close na tia (óculos brilham), ela aponta o carimbo pra você e bate 3 marcas NA TELA; "Esquece." = a Bíblia sobe, abre (hit-stop + tremor)
//     e o vento arranca as marcas. H3: tela dividida (tia carimbando × Bíblia com selo LIBERA que vira PROÍBE). H4: 10 cartões em leque,
//     a ovelha (você) com bloquinho, o cartão 10 vira o celular de aposta.
// Todos os instantes vêm das palavras da narração (w/wf).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, Cam3, camEntre, Impacto, ir, mola, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { H, INICIO_PARTE, Ov, Plano, Ps, T, boca, pulso, push, w } from "./comum";
import { CarimboMao, MarcaPecado, SalaTia, Tia, TextoDestaque } from "./quiz";
import { BalaoFala, BalaoGrito, BibliaGrande, Bloquinho, Caixa, Caneca, CartaoNum, FundoMesa, FundoRaios, Lapis, MaoCarimbo, MesaToalha, Selo, Vento } from "./elenco1";
import { CelularBet, FichaBet } from "./elenco1_bet";

type Pt = [number, number];
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const lerpP = (p: Pt, q: Pt, k: number): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
const L = "#3b2416";
const HOMEM = { tunica: "#8fb0a6", faixa: "#8a5631", cabeloTipo: "curto" as const, cabelo: "#5a3923", pele: PELE.morena, barba: "curta" as const };
const MULHER = { mulher: true, tunica: "#e0a05a", faixa: "#8a5631", cabeloTipo: "longo" as const, cabelo: "#4a2f1e", pele: PELE.clara };

/** golpe de carimbo: vem de fora, paira em `alto`, antecipa, bate em `baixo` em t, fica e recolhe */
const batida = (a: number, t: number, fora: number, alto: number, baixo: number, entra = 0.45, fica = 0.28) => {
  const pre = alto - 0.18 * (baixo - alto);
  if (a < t - entra) return fora;
  if (a < t - 0.16) return lerp(fora, alto, Easing.out(Easing.cubic)(k01(a, t - entra, t - entra + 0.22)));
  if (a < t) return lerp(alto, pre, Easing.out(Easing.quad)(k01(a, t - 0.16, t)));
  if (a < t + 0.07) return lerp(pre, baixo, Easing.in(Easing.quad)(k01(a, t, t + 0.07)));
  if (a < t + fica) return baixo;
  return lerp(baixo, alto, Easing.inOut(Easing.cubic)(k01(a, t + fica, t + fica + 0.3)));
};
/** chicote de câmera: chega de lado e assenta */
const chicote = (de: number, c: Cam3, dx = 420, dur = 0.28) => (a: number): Cam3 => [c[0], c[1] + dx * (1 - Easing.out(Easing.cubic)(k01(a, de, de + dur))), c[2]];
const borrao = (de: number, px = 12, dur = 0.18) => (a: number) => (a < de + dur ? `blur(${(px * (1 - k01(a, de, de + dur))).toFixed(1)}px)` : undefined);

// ================================================================== âncoras
const M = {
  cerveja: w("H1", "cerveja"), pecado: w("H1", "pecado"), falar: w("H1", "Falar"), palavrao: w("H1", "palavrão"), morar: w("H1", "Morar"), casar: w("H1", "casar"),
  casa: w("H2", "casa"), tia: w("H2", "tia"), uma: w("H2", "uma"), so: w("H2", "só"), e2: w("H2", "é"), pecado2: w("H2", "pecado"), menino: w("H2", "menino"), esquece: w("H2", "Esquece"),
  tem: w("H3", "Tem"), coisa: w("H3", "coisa"), condena: w("H3", "condena"), biblia: w("H3", "Bíblia"), libera: w("H3", "libera"), contrario: w("H3", "contrário"), tambem: w("H3", "também"),
  sao: w("H4", "São"), dez: w("H4", "dez"), perguntas: w("H4", "perguntas"), vai: w("H4", "Vai"), contando: w("H4", "contando"), quantas: w("H4", "quantas"), voce: w("H4", "você"), acerta: w("H4", "acerta"),
  decima: w("H4", "décima"), celular: w("H4", "celular"), agora: w("H4", "agora"),
};
const D = (t: number) => Math.round(t * 30) / 30;
const CORTE = {
  p2: D(M.falar - 0.04), p3: D(M.morar - 0.04), p4: D(T.H2 - 0.03), p5: D(M.uma + 0.15), p6: D(M.menino + 0.55), p7: D(T.H3 - 0.03),
  p8: D(M.contrario - 0.5), p9: D(T.H4 - 0.03), p10: D(M.vai - 0.04), p11: D(M.acerta + 0.8), p12: D(M.celular - 0.07),
};
const FIM = INICIO_PARTE[2];

// ================================================================== P1 — QUADRO 0 (capa): tia com o carimbo erguido, caneca espumando, título no topo
const MUG = { x: 1120, y: 850, s: 1.5 };
const TIA1 = { x0: 1500, x1: 1345, y: 1010, s: 1.75 };
const TITULO_Y = 214;
const Titulo: React.FC<{ a: number }> = ({ a }) => {
  const bal = balanco(a, [M.pecado], 2.2, 3, 3);
  return (
    <g transform={`translate(600 ${TITULO_Y}) rotate(${-1.6 + 0.5 * Math.sin(a * 1.7) + bal})`} filter="url(#tinta)">
      <path d="M-452 -176 L444 -186 L458 168 L-446 182 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-424 -152 L418 -160 L430 146 L-418 156 Z" fill="none" stroke={COR.tinta} strokeWidth={3} opacity={0.5} />
      <TextoDestaque txt="*CERVEJA*" x={0} y={-12} tam={184} />
      <TextoDestaque txt="É PECADO?" x={0} y={136} tam={128} />
    </g>
  );
};
const cena1 = (a: number) => {
  const k = acao(a, M.pecado, 0, 1, { prep: 0.36, dur: 0.09, recuo: 0.34, sobra: 0.05, assenta: 0.3 });
  const kx = Math.max(0, k);
  const up: Pt = [118 + 5 * Math.sin(a * 6.5), -318 + 7 * Math.sin(a * 5 + 1)];
  const mao = lerpP(up, [136, -184], k);
  const x = lerp(TIA1.x0, TIA1.x1, kx) + (a < 0.85 ? 4 * Math.sin(a * 7) : 0);
  const [sx, sy] = amassa(a, [M.pecado], 0.13, 0.32);
  const hit = a >= M.pecado;
  const incl = 4 * Math.min(1, kx) - (a < 0.85 ? 3 : 0);
  const mx = MUG.x, my = MUG.y - 120 * MUG.s;
  return (
    <V>
      <SalaTia a={a} />
      <MesaToalha x0={850} x1={1400} y0={832} yf={1012} />
      <g transform={`translate(${MUG.x} ${MUG.y}) scale(${-MUG.s * sx} ${MUG.s * sy})`} filter="url(#t2)"><Caneca a={a} esp={1 + 0.5 * pulso(a, [M.pecado], 5)} /></g>
      {hit && a < M.pecado + 0.5 && [[-1, -1], [0.5, -1.3], [1.2, -0.7]].map(([dx, dy], i) => {
        const p = k01(a, M.pecado, M.pecado + 0.45);
        return <circle key={i} cx={mx + dx * (90 + 90 * p)} cy={MUG.y - 280 + dy * 60 * p - 60 * p * (1 - p) * 4} r={14 * (1 - p)} fill="#fffaf0" stroke={L} strokeWidth={3} />;
      })}
      <g filter="url(#t2)">
        <Tia id="tia1" a={a} x={x} y={TIA1.y} s={TIA1.s} esp expr={hit ? "sorri" : "firme"} maoD={mao} carimboRot={lerp(-22, 0, c01(k))} incl={incl} ss={[1 + (1 - sy) * 0.4, 1]} />
      </g>
      <MarcaPecado a={a} de={M.pecado} x={mx} y={my + 10} s={0.62} rot={-9} />
      {hit && <Impacto a={a} de={M.pecado} x={mx} y={my + 10} r={130} n={9} />}
      {a < 0.9 && <g stroke={L} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.55 * (1 - a / 0.9)}><path d="M1250 380 q-30 20 -40 60 M1280 350 q-40 26 -54 78" /></g>}
      <Titulo a={a} />
    </V>
  );
};

// ================================================================== P2 — chicote para a boca com balão "#@!%" → PAM
const T2 = D(M.palavrao + 0.1);
const cena2 = (a: number) => {
  const gritaA = M.falar + 0.14;
  const k = Easing.out(Easing.back(1.7))(k01(a, gritaA, gritaA + 0.22));
  const yS = batida(a, T2, -330, 150, 392, 0.46, 0.34);
  const hit = a >= T2;
  const abre = a > gritaA - 0.08;
  const [sx, sy] = amassa(a, [T2], 0.05, 0.3);
  const bx = 1290, by = 330;
  return (
    <V>
      <FundoRaios a={a} cx={900} cy={600} />
      <g filter="url(#t2)">
        <Ps id="gritaH" a={a} k={1} x={760} y={1960} s={4.6} ss={[sx, sy]} {...HOMEM} expr={abre ? "clama" : "firme"} maoE={[-66, -128]} maoD={[66, -128]} vira={0.08} incl={abre ? -4 : 0} />
      </g>
      {/* linhas de raiva/grito ao redor da boca */}
      {abre && a < M.palavrao + 0.9 && (
        <g stroke={L} strokeWidth={9} strokeLinecap="round" opacity={0.9}>
          {[-30, -10, 10, 30].map((g, i) => {
            const r0 = 160 + 14 * Math.sin(a * 22 + i), r1 = r0 + 70;
            const gx = (g * Math.PI) / 180;
            return <path key={i} d={`M${860 + Math.cos(gx) * r0} ${760 + Math.sin(gx) * r0} L${860 + Math.cos(gx) * r1} ${760 + Math.sin(gx) * r1}`} />;
          })}
        </g>
      )}
      <BalaoGrito k={k} a={a} txt="#@!%" x={bx} y={by} cauda={[900, 740]} />
      <g transform={`translate(${bx - 50} ${yS})`} filter="url(#t2)"><MaoCarimbo s={2.5} rot={-6} /></g>
      <MarcaPecado a={a} de={T2} x={bx} y={by + 90} s={1.05} rot={-8} />
      {hit && <Impacto a={a} de={T2} x={bx} y={by + 90} r={190} n={10} />}
    </V>
  );
};

// ================================================================== P3 — casal com caixa de mudança → PAM
const T3 = D(M.casar + 0.04);
const cena3 = (a: number) => {
  const entra = Easing.out(Easing.cubic)(k01(a, CORTE.p3, CORTE.p3 + 0.42));
  const passo = Math.abs(Math.sin(a * Math.PI * 3.3));
  const bob = 14 * passo * (a < T3 ? 1 : Math.exp(-6 * (a - T3)));
  const dx = (1 - entra) * -620;
  const yS = batida(a, T3, -340, 140, 548, 0.46, 0.36);
  const hit = a >= T3;
  const reage = a > T3 - 0.1;
  const cx = 975 + dx, cy = 690 - bob * 0.6;
  const [sx, sy] = amassa(a, [T3], 0.05, 0.3);
  return (
    <V>
      <rect x={-200} y={-200} width={2320} height={1100} fill="#cfe1e6" />
      {/* parede do corredor correndo para a esquerda (eles andam para a direita) */}
      {Array.from({ length: 10 }, (_, i) => {
        const x = ((i * 300 - a * 340) % 3000 + 3000) % 3000 - 300;
        return <g key={i} filter="url(#t2)"><rect x={x} y={60} width={160} height={560} fill="#bcd3da" stroke={L} strokeWidth={4} /><circle cx={x + 124} cy={360} r={9} fill="#dcaa48" stroke={L} strokeWidth={3} /></g>;
      })}
      <rect x={-200} y={880} width={2320} height={400} fill="#c99a6b" />
      <path d="M-200 880 L2120 880" stroke={L} strokeWidth={6} />
      <g filter="url(#t2)">
        <g transform={`translate(${cx} ${cy}) rotate(${Math.sin(a * 6.6) * 1.4})`}><Caixa w={210} h={176} /></g>
        <Ps id="casH" a={a} k={2} x={690 + dx} y={1020 - bob} s={2.1} ss={[sx, sy]} {...HOMEM} expr={reage ? "espanto" : "sorri"} maoE={[-70, -138]} maoD={[100, -150]} vira={0.2} incl={reage ? -3 : 3} />
        <Ps id="casM" a={a} k={3} x={1260 + dx} y={1020 - bob * 0.9} s={2.0} ss={[sx, sy]} {...MULHER} expr={reage ? "espanto" : "sorri"} maoE={[-96, -152]} maoD={[70, -138]} vira={-0.2} incl={reage ? 3 : -3} />
      </g>
      <g transform={`translate(${cx - 20} ${yS})`} filter="url(#t2)"><MaoCarimbo s={2.3} rot={5} /></g>
      <MarcaPecado a={a} de={T3} x={cx + 10} y={cy - 150} s={0.74} rot={-7} />
      {hit && <Impacto a={a} de={T3} x={cx + 10} y={cy - 150} r={150} n={10} />}
      {hit && a < T3 + 0.6 && <Poeira a={a} de={T3} x={cx} y={1000} s={1.3} />}
    </V>
  );
};

// ================================================================== P4 — close na tia: óculos brilham ("na casa da tua tia, a resposta é uma só")
const T4X = 900, T4Y = 1590, T4S = 3.3;
const Lente: React.FC<{ a: number; x: number; y: number; r: number; t0: number }> = ({ a, x, y, r, t0 }) => {
  const k = k01(a, t0, t0 + 0.5);
  if (k <= 0 || k >= 1) return null;
  return (
    <g>
      <clipPath id={`lente${Math.round(x)}`}><circle cx={x} cy={y} r={r - 2} /></clipPath>
      <g clipPath={`url(#lente${Math.round(x)})`} opacity={0.95}>
        <path d={`M${x - r + (k * 2.6 - 0.3) * r * 2} ${y - r} l${r * 0.5} 0 l${-r * 0.9} ${r * 2} l${-r * 0.5} 0 Z`} fill="#fffaf0" />
      </g>
    </g>
  );
};
const cena4 = (a: number) => {
  const fala = boca(a, "H2");
  const brilho = k01(a, M.tia - 0.1, M.tia + 0.5);
  const ergue = Easing.out(Easing.back(1.6))(k01(a, M.uma - 0.2, M.uma + 0.25));
  const [sx, sy] = amassa(a, [M.casa - 0.05], 0.03, 0.3);
  const respira = 0.012 * Math.sin(a * 3.1);
  return (
    <V>
      <SalaTia a={a} />
      <g filter="url(#t2)">
        <Tia id="tia4" a={a} x={T4X} y={T4Y} s={T4S} ss={[sx, sy + respira]} expr="fala" boca={fala} maoD={[140, -252 + 6 * Math.sin(a * 5)]} maoE={lerpP([-66, -128], [-118, -262], ergue)} incl={2.5 * Math.sin(a * 1.9)} carimboRot={-10 + 4 * Math.sin(a * 4)} />
      </g>
      <Lente a={a} x={T4X - 20 * T4S} y={T4Y - 298 * T4S} r={17 * T4S} t0={M.tia - 0.05} />
      <Lente a={a} x={T4X + 20 * T4S} y={T4Y - 298 * T4S} r={17 * T4S} t0={M.tia + 0.04} />
      {brilho > 0 && brilho < 1 && <Brilhos a={a * 1.5} pts={[[T4X + 52 * T4S * 0.6 + 30, T4Y - 298 * T4S - 66, 46 * Math.sin(Math.PI * brilho)], [T4X - 70 * 0.9 * T4S * 0.4 - 46, T4Y - 298 * T4S - 80, 30 * Math.sin(Math.PI * brilho)]]} />}
      {a > M.uma && a < M.so + 0.4 && <g stroke={L} strokeWidth={6} strokeLinecap="round" fill="none"><path d={`M${T4X - 118 * T4S - 56} ${T4Y - 262 * T4S - 20} q-26 -10 -36 -42 M${T4X - 118 * T4S - 6} ${T4Y - 262 * T4S - 70} q-8 -30 -2 -58`} opacity={0.7} /></g>}
    </V>
  );
};

// ================================================================== P5 — a tia aponta o carimbo pra você e bate 3 marcas NA TELA; "menino!" com balão
const T5 = { x: 1050, y: 1900, s: 4.0 };
const REST: Pt = [T5.x + 150 * T5.s + 6 * T5.s, T5.y - 330 * T5.s + 30 * T5.s]; // base do carimbo em repouso
const HITS5 = [M.e2, M.pecado2 + 0.02, M.menino + 0.04];
const MARCAS5: { p: Pt; rot: number; s: number }[] = [
  { p: [440, 290], rot: -10, s: 0.95 },
  { p: [980, 215], rot: 5, s: 0.9 },
  { p: [1500, 330], rot: -6, s: 1.0 },
];
const estampa = (a: number) => {
  let i = 0;
  HITS5.forEach((h, j) => { if (a >= h - 0.2) i = j; });
  const h = HITS5[i];
  const up = Easing.in(Easing.quad)(k01(a, h - 0.2, h));
  const down = Easing.inOut(Easing.cubic)(k01(a, h + 0.06, h + 0.38));
  return { i, w: up * (1 - down) };
};
const Marcas5: React.FC<{ a: number; fora?: (i: number) => { dx: number; dy: number; rot: number; sx: number } | null }> = ({ a, fora }) => (
  <g>
    {MARCAS5.map((m, i) => {
      if (a < HITS5[i]) return null;
      const f = fora?.(i);
      return (
        <g key={i} transform={`translate(${m.p[0] + (f?.dx ?? 0)} ${m.p[1] + (f?.dy ?? 0)}) rotate(${f?.rot ?? 0}) scale(${f?.sx ?? 1} 1)`}>
          <MarcaPecado a={a} de={HITS5[i]} x={0} y={0} s={m.s * 1.35} rot={m.rot} />
        </g>
      );
    })}
  </g>
);
const cena5 = (a: number) => {
  const fala = boca(a, "H2");
  const { i, w: wk } = estampa(a);
  const alvo = MARCAS5[i].p;
  const pos = lerpP(REST, alvo, wk);
  const sc = T5.s * 0.62 * (1 + 1.1 * wk);
  const rot = lerp(-14, 0, wk);
  const bk = Easing.out(Easing.back(2))(k01(a, M.menino - 0.06, M.menino + 0.2));
  const [sx, sy] = amassa(a, HITS5, 0.03, 0.25);
  return (
    <V>
      <SalaTia a={a} luz={0.12} />
      <g filter="url(#t2)">
        <Tia id="tia5" a={a} x={T5.x} y={T5.y} s={T5.s} ss={[sx, sy]} carimbo={false} expr={a > M.so + 0.3 ? "firme" : "fala"} boca={fala} vira={0} maoD={[150, -330]} maoE={[-66, -128]} incl={-2 + 2 * Math.sin(a * 2.3)} />
      </g>
      <g transform={`translate(${pos[0]} ${pos[1]}) rotate(${rot}) scale(${sc})`} filter="url(#t2)"><CarimboMao s={1} /></g>
      <BalaoFala k={bk} txt="MENINO!" x={450} y={720} w={640} h={190} tam={118} cauda={[820, 830]} />
      <Marcas5 a={a} />
      {HITS5.map((h, j) => a >= h && <Impacto key={j} a={a} de={h} x={MARCAS5[j].p[0]} y={MARCAS5[j].p[1]} r={190} n={10} />)}
    </V>
  );
};

// ================================================================== P6 — "Esquece.": a Bíblia sobe e abre; o vento arranca as 3 marcas
const T_ESQ = M.esquece;
const BIB = { x: 830, y: 630, s: 1.25 };
const cena6 = (a: number) => {
  const aL = congela(a, [T_ESQ], 4);
  const sobe = Easing.out(Easing.back(1.5))(k01(a, CORTE.p6 + 0.02, T_ESQ - 0.02));
  const abre = Easing.out(Easing.cubic)(k01(aL, T_ESQ, T_ESQ + 0.4));
  const luz = Easing.out(Easing.cubic)(k01(aL, T_ESQ, T_ESQ + 0.3)) * (0.85 + 0.15 * Math.sin(a * 9));
  const flash = a >= T_ESQ && a < T_ESQ + 0.12 ? 1 - (a - T_ESQ) / 0.12 : 0;
  const vento = Easing.out(Easing.quad)(k01(aL, T_ESQ + 0.1, T_ESQ + 0.5));
  const y = lerp(1500, BIB.y, sobe) + 8 * Math.sin(a * 3.4);
  const tiaX = lerp(T5.x, 1620, Easing.out(Easing.cubic)(k01(aL, T_ESQ + 0.02, T_ESQ + 0.4)));
  const sopra = vento > 0.1;
  const fora = (i: number) => {
    const t0 = T_ESQ + 0.16 + i * 0.09;
    if (a < t0) return null;
    const p = a - t0;
    return { dx: -(p * p * 2600 + p * 300), dy: -p * 330 + 90 * Math.sin(p * 11) * Math.min(1, p * 3) + p * p * 380, rot: -p * 520, sx: Math.cos(p * 17) };
  };
  return (
    <V>
      <SalaTia a={a} luz={0.12 + 0.28 * luz} />
      <g filter="url(#t2)">
        <Tia id="tia6" a={a} x={tiaX} y={T5.y} s={T5.s} carimbo={false} expr={a < T_ESQ ? "firme" : "espanto"} boca={0} vira={sopra ? -0.5 : 0} maoD={[150, -330]} maoE={sopra ? [-90, -300] : [-66, -128]} incl={sopra ? 7 : -2} />
      </g>
      <g transform={`translate(${tiaX + 150 * T5.s + 6 * T5.s} ${T5.y - 300 * T5.s}) rotate(-14) scale(${T5.s * 0.62})`} filter="url(#t2)"><CarimboMao s={1} /></g>
      {luz > 0 && <ellipse cx={BIB.x} cy={BIB.y - 20} rx={780 * luz} ry={540 * luz} fill="#fff1b8" opacity={0.92} filter="url(#bri2)" />}
      <g transform={`translate(${BIB.x} ${y}) scale(${BIB.s * (1 + 0.04 * pulso(a, [T_ESQ], 6))})`}><BibliaGrande abre={abre} a={a} vento={vento} /></g>
      {luz > 0.5 && <Brilhos a={a} pts={[[BIB.x - 380, 280, 36], [BIB.x + 380, 300, 30], [BIB.x, 190, 26], [BIB.x + 560, 520, 22]]} />}
      <Vento a={a} de={T_ESQ + 0.08} ate={T_ESQ + 1.0} ys={[250, 330, 420, 520, 600, 700, 790]} />
      <Marcas5 a={a} fora={fora} />
      {flash > 0 && <rect x={-200} y={-200} width={2320} height={1480} fill="#fffbe8" opacity={flash * 0.7} />}
      <QuadroImpacto a={a} t={T_ESQ} x={BIB.x} y={BIB.y} r={330} />
    </V>
  );
};

// ================================================================== P7/P8 — tela dividida: a tia carimbando × a Bíblia com o selo LIBERA (vira PROÍBE)
const HITS7 = [M.coisa + 0.04, D(M.condena - 0.1), D(M.condena + 0.34)];
const ICON_X = [300, 480, 660];
const TIA_X = [490, 670, 850];
const hops = (a: number): { x: number; lift: number } => {
  let x = TIA_X[0] + 14 * Math.exp(-6 * Math.max(0, a - CORTE.p7));
  let lift = 0;
  for (let i = 0; i < 2; i++) {
    const t0 = HITS7[i] + 0.3, t1 = HITS7[i + 1] - 0.14;
    if (a >= t0 && a <= t1) { const [px, py] = arco(a, t0, t1, [TIA_X[i], 0], [TIA_X[i + 1], 0], 46, Easing.inOut(Easing.quad)); x = px; lift = -py; }
    else if (a > t1) x = TIA_X[i + 1];
  }
  return { x, lift };
};
const Icones: React.FC<{ a: number }> = ({ a }) => (
  <g filter="url(#t2)">
    <g transform={`translate(${ICON_X[0]} 842) scale(-0.8 0.8)`}><Caneca a={a} /></g>
    {/* dado */}
    <g transform={`translate(${ICON_X[1]} 842) rotate(${-8 + 2 * Math.sin(a * 2)})`}>
      <path d="M-56 0 L56 0 L56 -112 L-56 -112 Z" fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-56 -112 L-34 -138 L78 -138 L56 -112 Z" fill="#f1e6c8" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M56 0 L78 -26 L78 -138 L56 -112 Z" fill="#dccfae" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {[[-26, -84], [0, -56], [26, -28], [-26, -28], [26, -84]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={L} />)}
    </g>
    {/* nota musical */}
    <g transform={`translate(${ICON_X[2]} ${842 - 4 * Math.abs(Math.sin(a * 3))})`}>
      <path d="M-24 -20 L-24 -150 L46 -166 L46 -30" fill="none" stroke={L} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-24 -20 L-24 -150 L46 -166 L46 -30" fill="none" stroke="#9d82b5" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={-42} cy={-18} rx={30} ry={22} fill="#9d82b5" stroke={L} strokeWidth={5} transform="rotate(-18 -42 -18)" />
      <ellipse cx={28} cy={-28} rx={30} ry={22} fill="#9d82b5" stroke={L} strokeWidth={5} transform="rotate(-18 28 -28)" />
    </g>
  </g>
);
const DIV = (y: number) => 1040 - 100 * (y / 1080); // x da linha divisória em cada altura
const cenaDividida = (a: number, plano: 7 | 8) => {
  const entra = Easing.out(Easing.back(1.1))(k01(a, CORTE.p7, CORTE.p7 + 0.3));
  const h = hops(a);
  const k = acao(a, HITS7[0], 0, 1, { prep: 0.2, dur: 0.08, recuo: 0.3, sobra: 0.04, assenta: 0.2 }); // só para a 1ª antecipação
  // braço: cada golpe = abaixa em t, sobe depois
  let mY = -300;
  for (let i = 0; i < 3; i++) {
    const yy = batida(a, HITS7[i], -300, -300, -178, 0.2, 0.16);
    if (a >= HITS7[i] - 0.2 && a < HITS7[i] + 0.7) mY = yy;
  }
  void k;
  const surpresa = a > M.contrario - 0.12;
  const estampaOff = a > M.contrario + 0.1 ? Math.min(1, (a - M.contrario - 0.1) / 0.5) : 0;
  const abre = Easing.out(Easing.back(1.2))(k01(a, M.biblia - 0.1, M.biblia + 0.4));
  const selo = mola(a, M.libera, { damping: 11, stiffness: 240 });
  const virada = k01(a, M.contrario - 0.02, M.contrario + 0.36);
  const exSelo = a < M.contrario - 0.02 ? 1 : Math.abs(Math.cos(Math.PI * virada)) * (virada >= 1 ? 1 : 1);
  const vermelho = virada >= 0.5;
  const sel2 = mola(a, M.contrario + 0.36, { damping: 9, stiffness: 260 });
  const selS = a < M.libera ? 0 : vermelho ? 0.92 * (virada >= 1 ? lerp(1.35, 1, Math.min(1, sel2)) : 1) : 0.92 * lerp(2.3, 1, Math.min(1, selo));
  const pL = `M-200 -100 L${DIV(0) + 20} -100 L${DIV(1080) + 20} 1180 L-200 1180 Z`;
  const pR = `M${DIV(0) + 52} -100 L2120 -100 L2120 1180 L${DIV(1080) + 52} 1180 Z`;
  const dxL = (1 - entra) * -900, dxR = (1 - entra) * 900;
  const tiaMao: Pt = [118, mY];
  return (
    <V>
      <defs>
        <clipPath id="pL"><path d={pL} /></clipPath>
        <clipPath id="pR"><path d={pR} /></clipPath>
      </defs>
      <g clipPath="url(#pL)"><g transform={`translate(${dxL} 0)`}>
        <SalaTia a={a} />
        <MesaToalha x0={150} x1={930} y0={832} yf={1012} />
        <Icones a={a} />
        {HITS7.map((t, i) => <MarcaPecado key={i} a={a} de={t} x={ICON_X[i]} y={720} s={0.46} rot={-9 + i * 5} risca={estampaOff * (i === 0 ? 0 : 0)} />)}
        {HITS7.map((t, i) => a >= t && <Impacto key={i} a={a} de={t} x={ICON_X[i]} y={730} r={80} n={8} />)}
        <g filter="url(#t2)" transform={`translate(0 ${-h.lift})`}>
          <Tia id="tia7" a={a} x={h.x} y={1010} s={1.55} esp expr={surpresa ? "espanto" : a > HITS7[0] + 0.35 ? "firme" : "firme"} maoD={surpresa ? lerpP(tiaMao, [60, -120], estampaOff) : tiaMao} carimboRot={surpresa ? lerp(0, 40, estampaOff) : -10} incl={surpresa ? -6 : 4} vira={surpresa ? 0.4 : 0} />
        </g>
      </g></g>
      <g clipPath="url(#pR)"><g transform={`translate(${dxR} 0)`}>
        <FundoRaios a={a} cx={1450} cy={560} cor="#fbeecb" cor2="#f7dfa4" />
        <ellipse cx={1440} cy={600} rx={420 + 120 * abre} ry={330 + 100 * abre} fill="#fff1b8" opacity={0.5 + 0.4 * abre} filter="url(#bri2)" />
        <g transform={`translate(1440 ${620 + 8 * Math.sin(a * 2.6)}) scale(0.9)`}><BibliaGrande abre={abre} a={a} vento={0.25 * abre} /></g>
        {selS > 0 && (
          <g transform={`translate(1450 360)`}>
            <Selo txt={vermelho ? "PROÍBE" : "LIBERA"} cor={vermelho ? "#b4452f" : "#3f7d4c"} escuro={vermelho ? "#8f3427" : "#2e5f39"} s={selS} rot={-8 + (vermelho && a > M.contrario + 0.36 ? 2.5 * Math.sin((a - M.contrario) * 30) * Math.exp(-5 * (a - M.contrario - 0.36)) : 0)} ex={exSelo} />
          </g>
        )}
        {a >= M.libera && a < M.libera + 0.5 && <Impacto a={a} de={M.libera} x={1450} y={330} r={190} n={10} />}
        {a >= M.contrario + 0.36 && a < M.contrario + 0.9 && <Impacto a={a} de={M.contrario + 0.36} x={1450} y={330} r={190} n={10} />}
        {abre > 0.8 && <Brilhos a={a} pts={[[1130, 300, 24], [1790, 420, 22], [1420, 160, 18]]} />}
      </g></g>
      {/* linha divisória (rasgo de papel) */}
      <path d={`M${DIV(0) + 36} -20 L${DIV(1080) + 36} 1100`} stroke={L} strokeWidth={14} strokeLinecap="round" opacity={entra > 0.1 ? 1 : 0} />
      <path d={`M${DIV(0) + 36} -20 L${DIV(1080) + 36} 1100`} stroke={COR.papelClaro} strokeWidth={4} strokeDasharray="22 16" opacity={entra > 0.1 ? 1 : 0} />
      {plano === 8 && <Brilhos a={a} pts={[]} />}
    </V>
  );
};

// ================================================================== P9 — "São dez perguntas": 10 cartões abrem em leque
const PIV9: Pt = [960, 1290], R9 = 740;
const ANG9 = Array.from({ length: 10 }, (_, i) => -58 + i * (116 / 9));
const ABRE9 = Array.from({ length: 10 }, (_, i) => M.dez - 0.06 + i * 0.07);
const cartaoLeque = (a: number, i: number, piv: Pt, R: number, sc: number) => {
  const ang = lerp(0, ANG9[i], Easing.out(Easing.back(1.5))(k01(a, ABRE9[i], ABRE9[i] + 0.3)));
  const ond = a > ABRE9[9] + 0.4 ? 1.1 * Math.sin(a * 3 + i * 0.7) : 0;
  const g = ((ang + ond) * Math.PI) / 180;
  return { x: piv[0] + R * sc * Math.sin(g), y: piv[1] - R * sc * Math.cos(g), rot: ang + ond };
};
const cena9 = (a: number) => {
  const entra = Easing.out(Easing.back(1.8))(k01(a, CORTE.p9, CORTE.p9 + 0.3));
  const pergunta = pulso(a, [M.perguntas], 5);
  return (
    <V>
      <FundoMesa />
      {Array.from({ length: 10 }, (_, i) => {
        const p = cartaoLeque(a, i, PIV9, R9, 1);
        const lev = a >= ABRE9[i] + 0.05 && a < ABRE9[i] + 0.3 ? 12 : 0;
        return (
          <g key={i} transform={`translate(${p.x} ${p.y - lev}) rotate(${p.rot}) scale(${1.12 * (0.6 + 0.4 * entra)})`} filter="url(#t2)">
            <CartaoNum n={i + 1} brilho={0.5 * pulso(a, [ABRE9[i] + 0.1], 8)} />
          </g>
        );
      })}
      {a > M.dez - 0.1 && a < M.perguntas + 0.8 && <Brilhos a={a} pts={[[240, 260, 22], [1680, 280, 20], [960, 130, 24]]} />}
      {Array.from({ length: 7 }, (_, i) => {
        const ph = ((a - M.dez + 0.1) * 0.8 + i * 0.19) % 1;
        const vis = a > M.dez - 0.05 && ph >= 0;
        return vis && <text key={i} x={300 + i * 220 + 30 * Math.sin(a * 2 + i)} y={420 - ph * 330} fontFamily="Lon" fontSize={90 + (i % 3) * 30} fill={i % 2 ? COR.verm : COR.tinta} textAnchor="middle" opacity={Math.sin(Math.PI * ph)} transform={`rotate(${(i % 2 ? 1 : -1) * 12} ${300 + i * 220} ${420 - ph * 330})`}>?</text>;
      })}
      <g transform={`translate(960 ${460 - 20 * pergunta})`} />
    </V>
  );
};

// ================================================================== P10 — a ovelha (você) com bloquinho e lápis, contando
const OVX = 560, OVY = 1050, OVS = 2.55;
const CHECK = [M.contando, M.contando + 0.3, M.quantas, M.voce, M.acerta];
const PIV10: Pt = [1340, 1200];
const Check: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`scale(${k})`} filter="url(#t2)">
    <circle r={30} fill="#3f7d4c" stroke={L} strokeWidth={5} />
    <path d="M-14 0 L-4 11 L16 -10" fill="none" stroke="#fffaf0" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const cena10 = (a: number) => {
  const t0 = CORTE.p10;
  const [x, , ] = [lerp(-340, OVX, Easing.out(Easing.cubic)(k01(a, t0, t0 + 0.3)))];
  const pulo = a < t0 + 0.34 ? 90 * Math.sin(Math.PI * k01(a, t0 + 0.04, t0 + 0.34)) : 0;
  const [sx, sy] = amassa(a, [t0 + 0.34], 0.14, 0.34);
  const n = CHECK.filter((t) => a >= t).length;
  const escreve = a > t0 + 0.4 && a < M.acerta + 0.5;
  const jog = escreve ? Math.sin(a * 22) * 4 : 0;
  const pronta = a > M.acerta + 0.05;
  const lapisCima = pronta ? ir(a, M.acerta + 0.05, M.acerta + 0.3, 0, 1, Easing.out(Easing.back(2))) : 0;
  const maoD = lerpP([-10 + jog * 0.6, -128 + jog], [74, -214], lapisCima);
  const nod = escreve ? 3 * Math.sin(a * 6) : 0;
  const expr = pronta ? "firme" : a < t0 + 0.34 ? "surpresa" : "feliz";
  return (
    <V>
      <FundoMesa />
      {Array.from({ length: 10 }, (_, i) => {
        const p = cartaoLeque(1e3, i, PIV10, R9, 0.6);
        const bob = 1.2 * Math.sin(a * 3 + i * 0.7);
        const g = ((ANG9[i] + bob) * Math.PI) / 180;
        const cx = PIV10[0] + R9 * 0.6 * Math.sin(g), cy = PIV10[1] - R9 * 0.6 * Math.cos(g);
        void p;
        const ck = CHECK[i] !== undefined && i < 5 ? mola(a, CHECK[i], { damping: 9, stiffness: 300 }) * (a >= CHECK[i] ? 1 : 0) : 0;
        return (
          <g key={i}>
            <g transform={`translate(${cx} ${cy}) rotate(${ANG9[i] + bob}) scale(0.7)`} filter="url(#t2)"><CartaoNum n={i + 1} /></g>
            {ck > 0 && <g transform={`translate(${cx + 52} ${cy - 90})`}><Check k={ck} /></g>}
          </g>
        );
      })}
      <g filter="url(#t2)">
        <Ov id="ovP10" a={a} k={4} x={x} y={OVY - pulo} s={OVS} ss={[sx, sy * (1 + 0.012 * Math.sin(a * 3.1))]} expr={expr as "feliz"} olho={[26, 4]} vira={0.35} incl={nod}
          maoE={[-54, -92]} maoD={maoD} passo={a < t0 + 0.34 ? Math.sin(a * 24) : 0}
          objE={<Bloquinho n={n} rot={-8} />} objD={<Lapis rot={lerp(46, 12, lapisCima)} />} />
      </g>
      {a > t0 + 0.34 && a < t0 + 0.9 && <Poeira a={a} de={t0 + 0.34} x={OVX} y={OVY - 6} s={1.1} />}
    </V>
  );
};

// ================================================================== P11/P12 — o cartão 10 sai do leque, cresce e VIRA o celular de aposta
const CARD_FIM: Pt = [960, 540];
const SLOT10 = (): Pt => { const g = (ANG9[9] * Math.PI) / 180; return [PIV10[0] + R9 * 0.6 * Math.sin(g), PIV10[1] - R9 * 0.6 * Math.cos(g)]; };
const FundoLeque: React.FC<{ a: number; sem10?: boolean; esc?: number }> = ({ a, sem10, esc = 1 }) => (
  <g opacity={esc}>
    {Array.from({ length: sem10 ? 9 : 10 }, (_, i) => {
      const bob = 1.2 * Math.sin(a * 3 + i * 0.7);
      const g = ((ANG9[i] + bob) * Math.PI) / 180;
      return <g key={i} transform={`translate(${PIV10[0] + R9 * 0.6 * Math.sin(g)} ${PIV10[1] - R9 * 0.6 * Math.cos(g)}) rotate(${ANG9[i] + bob}) scale(0.7)`} filter="url(#t2)"><CartaoNum n={i + 1} /></g>;
    })}
  </g>
);
const cena11 = (a: number) => {
  const t0 = M.decima - 0.3, t1 = M.decima + 0.55;
  const p = Easing.inOut(Easing.cubic)(k01(a, t0, t1));
  const s0 = SLOT10();
  const [ax, ay] = arco(a, t0, t1, s0, CARD_FIM, 220, Easing.inOut(Easing.cubic));
  const sc = lerp(0.7, 2.9, p);
  const rot = lerp(ANG9[9], -2, p);
  const brilho = 0.5 + 0.5 * Math.sin(a * 8);
  const ovOlha: Pt = [lerp(20, 30, p), lerp(0, -10, p)];
  return (
    <V>
      <FundoMesa />
      <FundoLeque a={a} sem10 esc={1 - 0.0 * p} />
      <g filter="url(#t2)">
        <Ov id="ovP11" a={a} k={4} x={OVX - 150} y={OVY + 14} s={OVS * 0.9} expr="surpresa" olho={ovOlha} vira={0.5} incl={-2}
          maoE={[-54, -92]} maoD={[-10, -128]} objE={<Bloquinho n={5} rot={-8} />} objD={<Lapis rot={46} />} />
      </g>
      <ellipse cx={ax} cy={ay} rx={260 * sc * 0.55} ry={340 * sc * 0.5} fill="#fff1b8" opacity={0.4 + 0.3 * brilho} filter="url(#bri2)" />
      <g transform={`translate(${ax} ${ay}) rotate(${rot}) scale(${sc})`} filter="url(#t2)"><CartaoNum n={10} brilho={0.2 * brilho} /></g>
      {p > 0.15 && p < 1 && <g stroke={L} strokeWidth={6} strokeLinecap="round" opacity={0.6 * (1 - p)}>{[-1, 1].map((l) => <path key={l} d={`M${ax + l * 300 * sc * 0.5} ${ay + 200} l${l * 60} 40 M${ax + l * 320 * sc * 0.5} ${ay} l${l * 70} 0`} />)}</g>}
      {p > 0.9 && <Brilhos a={a} pts={[[CARD_FIM[0] - 480, 200, 26], [CARD_FIM[0] + 470, 260, 24], [CARD_FIM[0] + 360, 880, 20]]} />}
    </V>
  );
};
const VIB = [[M.celular + 0.1, M.celular + 0.72], [M.celular + 0.98, M.celular + 1.5]];
const cena12 = (a: number) => {
  const t0 = M.celular - 0.1;
  const flip = k01(a, t0, t0 + 0.38);
  const sx = Math.cos(Math.PI * flip);
  const celular = flip >= 0.5;
  const pop = celular ? mola(a, t0 + 0.19, { damping: 10, stiffness: 260 }) : 0;
  const buzz = VIB.some(([i, f]) => a >= i && a < f);
  const vibra = flip < 1 ? 0 : buzz ? 1 : 0.12;
  const brilho = 0.5 + 0.5 * Math.sin(a * 8);
  const onda = pulso(a, [VIB[0][0], VIB[1][0]], 4);
  return (
    <V>
      <FundoMesa />
      <FundoLeque a={a} sem10 />
      <ellipse cx={960} cy={540} rx={560} ry={520} fill={celular ? "#ffe9a6" : "#fff1b8"} opacity={0.5} filter="url(#bri2)" />
      {celular && onda > 0.05 && <g stroke={L} strokeWidth={6} strokeLinecap="round" opacity={Math.min(1, onda)}>
        {Array.from({ length: 12 }, (_, i) => { const g = (i / 12) * Math.PI * 2 + 0.2; const r0 = 500 + 30 * (1 - onda), r1 = r0 + 70; return <path key={i} d={`M${960 + Math.cos(g) * r0 * 1.0} ${540 + Math.sin(g) * r0 * 0.9} L${960 + Math.cos(g) * r1} ${540 + Math.sin(g) * r1 * 0.95}`} />; })}
      </g>}
      <g transform={`translate(960 540) scale(${Math.abs(sx)} 1)`}>
        {!celular ? (
          <g transform="rotate(-2) scale(2.9)" filter="url(#t2)"><CartaoNum n={10} brilho={0.2 * brilho + 0.5 * (1 - Math.abs(sx))} /></g>
        ) : (
          <g transform={`scale(${lerp(0.7, 1, Math.min(1.12, pop))})`}><CelularBet a={a} vibra={vibra} s={1.5} /></g>
        )}
      </g>
      {celular && flip >= 1 && a < t0 + 0.9 && <Impacto a={a} de={t0 + 0.38} x={960} y={540} r={430} n={12} />}
    </V>
  );
};
void FichaBet;
void push;

// ================================================================== planos
const camP1 = (a: number, de: number, ate: number): Cam3 => {
  return camEntre(a, de, ate, [1, 960, 540], [1.08, 1040, 480]);
};
export const PLANOS_1: Plano[] = [
  { de: INICIO_PARTE[1], cam: camP1, tremor: (a) => tremor(a, [M.pecado], 6, 0.3), cena: cena1 },
  { de: CORTE.p2, cam: (a, de, ate) => { const c = camEntre(a, de, ate, [1.0, 960, 540], [1.08, 1000, 520]); return chicote(de, c)(a); }, filtro: borrao(CORTE.p2), tremor: (a) => tremor(a, [T2], 7, 0.3), cena: cena2 },
  { de: CORTE.p3, cam: (a, de, ate) => { const c = camEntre(a, de, ate, [1.0, 960, 540], [1.1, 980, 600]); return chicote(de, c, -420)(a); }, filtro: borrao(CORTE.p3), tremor: (a) => tremor(a, [T3], 8, 0.3), cena: cena3 },
  { de: CORTE.p4, cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 900, 560], [1.16, 940, 600]), cena: cena4 },
  { de: CORTE.p5, cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 1000, 580], [1.1, 1020, 560]), tremor: (a) => tremor(a, HITS5, 6, 0.25), cena: cena5 },
  { de: CORTE.p6, cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 960, 560], [1.07, 940, 560]), tremor: (a) => tremor(a, [T_ESQ], 16, 0.45), cena: cena6 },
  { de: CORTE.p7, cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 960, 540], [1.06, 1000, 540]), cena: (a) => cenaDividida(a, 7) },
  { de: CORTE.p8, cam: (a, de, ate) => camEntre(a, de, ate, [1.22, 1150, 520], [1.32, 1150, 480]), tremor: (a) => tremor(a, [M.contrario + 0.36], 7, 0.3), cena: (a) => cenaDividida(a, 8) },
  { de: CORTE.p9, cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 960, 540], [1.06, 960, 580]), cena: cena9 },
  { de: CORTE.p10, cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 900, 540], [1.06, 980, 540]), cena: cena10 },
  { de: CORTE.p11, cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 960, 540], [1.05, 960, 540]), cena: cena11 },
  { de: CORTE.p12, cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 960, 540], [1.08, 960, 540]), cena: cena12 },
];

// ================================================================== apoio (faixa de baixo) e som
export const APOIO_1: Ap[] = [
  { t: 0.8, txt: "CERVEJA. PALAVRÃO. MORAR JUNTO." },
  { t: M.casa - 0.1, txt: "NA CASA DA TIA: *PECADO*" },
  { t: M.condena - 0.1, txt: "A BÍBLIA *LIBERA* ALGUMAS" },
  { t: M.dez - 0.1, txt: "*10* PERGUNTAS. CONTA AÍ" },
];
export const SFX_1: { t: number; sfx: string; forca?: number }[] = [
  { t: M.pecado, sfx: "carimbo", forca: 0.55 },
  { t: CORTE.p2, sfx: "whoosh", forca: 0.45 },
  { t: M.falar + 0.14, sfx: "pop", forca: 0.4 },
  { t: T2, sfx: "carimbo", forca: 0.6 },
  { t: CORTE.p3, sfx: "whoosh", forca: 0.4 },
  { t: T3, sfx: "carimbo", forca: 0.65 },
  { t: M.tia, sfx: "brilho_roupa", forca: 0.3 },
  { t: HITS5[0], sfx: "carimbo", forca: 0.5 },
  { t: HITS5[1], sfx: "carimbo", forca: 0.55 },
  { t: HITS5[2], sfx: "carimbo", forca: 0.6 },
  { t: M.menino + 0.02, sfx: "pop", forca: 0.35 },
  { t: CORTE.p6 + 0.04, sfx: "whoosh", forca: 0.5 },
  { t: T_ESQ, sfx: "livro_abre", forca: 0.85 },
  { t: T_ESQ + 0.02, sfx: "slam", forca: 0.6 },
  { t: T_ESQ + 0.16, sfx: "papel_arranca", forca: 0.5 },
  { t: T_ESQ + 0.3, sfx: "vento_seco", forca: 0.45 },
  { t: CORTE.p7, sfx: "whoosh", forca: 0.4 },
  { t: HITS7[0], sfx: "carimbo", forca: 0.5 },
  { t: HITS7[1], sfx: "carimbo", forca: 0.5 },
  { t: HITS7[2], sfx: "carimbo", forca: 0.5 },
  { t: M.biblia, sfx: "luz", forca: 0.4 },
  { t: M.libera, sfx: "selo_cera", forca: 0.7 },
  { t: M.libera + 0.02, sfx: "ding", forca: 0.5 },
  { t: M.contrario, sfx: "boing", forca: 0.5 },
  { t: M.contrario + 0.36, sfx: "carimbo", forca: 0.65 },
  ...ABRE9.slice(0, 10).filter((_, i) => i % 2 === 0).map((t) => ({ t, sfx: "pop", forca: 0.3 })),
  { t: M.dez - 0.06, sfx: "pagina", forca: 0.4 },
  { t: CORTE.p10 + 0.3, sfx: "pop", forca: 0.4 },
  ...CHECK.map((t) => ({ t, sfx: "caneta", forca: 0.3 })),
  { t: M.decima - 0.3, sfx: "whoosh", forca: 0.45 },
  { t: M.celular - 0.1, sfx: "pagina", forca: 0.45 },
  { t: VIB[0][0], sfx: "notificacao", forca: 0.55 },
  { t: VIB[0][0] + 0.1, sfx: "moedas", forca: 0.35 },
  { t: VIB[1][0], sfx: "notificacao", forca: 0.5 },
  { t: VIB[1][0] + 0.1, sfx: "moedas", forca: 0.3 },
];
void FIM;
void H;
void ir;
