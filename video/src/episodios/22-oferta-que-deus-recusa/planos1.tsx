// Planos do ep. 22 — PARTE 1 (0 → I1a): gancho H1–H4 ("Deus aceita qualquer oferta? Não.").
// Quadro 0 = capa: "DEUS NÃO / ACEITA" à esquerda; a OvelhaTerno grande; o envelope de OFERTA voltando da salva (quadro0.tsx).
// "Não." = o envelope bate na mão dela + carimbo NÃO (vira o selo do envelope). "Tá escrito": chicote e Jesus entra pela direita,
// segura o envelope com delicadeza (os dois se olham), devolve com carinho e balança a cabeça (NÃO ACEITO).
// H2: ela, confiante ("MAS EU DEI!"), enfia o envelope na caixa de ofertas que funciona como máquina; "Esquece.": a fenda cospe na cara dela
// e o título despenca; um envelope gigante limpa a tela. H3: 4 envelopes em leque como cartas (NÃO em cascata); o nº 1 voa pro bolso do paletó.
// H4: palco de igreja moderna acende luz por luz, banda, mãos em onda; Jesus, grande à direita, cobre os olhos e as luzes apagam uma a uma.
// Todos os instantes vêm das palavras da narração (w/wf).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, congela, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Cam3, camEntre, Impacto, ir, Notas, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { CarimboBate, OT } from "../18-nunca-te-conheci/elenco1";
import { ET, H, INICIO_PARTE, Plano, Ps, pulso, T, w } from "./comum";
import { CAM_Q0, CenaGancho, NAO_Q0, TIT_Q0, TituloG } from "./quadro0";
import { Altar22, BalaoPensa22, Bolso22, BOLSO, Igreja22, LinhasMov, PalcoShow, Urna22, URNA_FENDA, VarreEnvelope } from "./elenco1";
import { EnvelopeOferta } from "./elenco1_envelope";

type Pt = [number, number];
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const lerpP = (p: Pt, q: Pt, k: number): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
const somaT = (...l: [number, number][]): [number, number] => l.reduce((s, x) => [s[0] + x[0], s[1] + x[1]], [0, 0]);
const T_ = COR.tinta;
/** camada SVG da cena */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
/** câmera: empurra até o golpe t, soco curto, depois continua devagar até `fim` */
const camGolpe = (t: number, fim: number, c0: Cam3, c1: Cam3, c2: Cam3, c3: Cam3, de: number) => (a: number): Cam3 =>
  a < t - 0.04 ? camEntre(a, de, t, c0, c1) : a < t + 0.16 ? camEntre(a, t - 0.04, t + 0.16, camEntre(t - 0.04, de, t, c0, c1), c2, Easing.out(Easing.cubic)) : camEntre(a, t + 0.16, fim, c2, c3);
/** chicote: a câmera chega rápido de lado e assenta */
const chicote = (de: number, c: (a: number) => Cam3, dx = 380, dur = 0.3) => (a: number): Cam3 => {
  const [z, x, y] = c(a);
  return [z, x + dx * (1 - Easing.out(Easing.cubic)(k01(a, de, de + dur))), y];
};
const borrao = (de: number, px = 10, dur = 0.16) => (a: number) => (a < de + dur ? `blur(${(px * (1 - k01(a, de, de + dur))).toFixed(1)}px)` : undefined);
/** posição global de um ponto local de um personagem posicionado (sem rotação) */
const gl = (x: number, y: number, s: number, ss: Pt, p: Pt): Pt => [x + s * ss[0] * p[0], y + s * ss[1] * p[1]];
/** mesmo transform do OT (para desenhar por cima do corpo: bolso etc.) */
const NoCorpo: React.FC<{ x: number; y: number; s: number; ss?: Pt; rot?: number; children: React.ReactNode }> = ({ x, y, s, ss = [1, 1], rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s}) scale(${ss[0]} ${ss[1]})`}>{children}</g>
);

// ================================================================== âncoras
const M = {
  nao: NAO_Q0, ta: w("H1", "Tá"), escrito: w("H1", "escrito,"), malaquias: w("H1", "Malaquias"), um: w("H1", "um,"), dez: w("H1", "dez:"),
  eu: w("H1", "eu"), nao2: w("H1", "não", 2), aceito: w("H1", "aceito"), oferta2: w("H1", "oferta", 2), voces: w("H1", "vocês."),
  voce: w("H2", "Você"), imagina: w("H2", "imagina"), toda: w("H2", "toda"), agrada: w("H2", "agrada"), deus2: w("H2", "Deus."),
  e: w("H2", "É"), so: w("H2", "só"), por: w("H2", "pôr"), envelope: w("H2", "envelope."), esquece: w("H2", "Esquece."),
  sao: w("H3", "São"), quatro: w("H3", "quatro"), ofertas: w("H3", "ofertas"), deus3: w("H3", "Deus"), recusa: w("H3", "recusa."),
  e3: w("H3", "E"), primeira: w("H3", "primeira"), pode: w("H3", "pode"), teu: w("H3", "teu"), bolso: w("H3", "bolso"), agora: w("H3", "agora."),
  quarta: w("H4", "quarta"), e4: w("H4", "é", 2), mais: w("H4", "mais"), bonita: w("H4", "bonita"), igreja: w("H4", "igreja."),
  muita: w("H4", "Muita"), musica: w("H4", "música,"), muita2: w("H4", "muita", 2), mao: w("H4", "mão"), levantada: w("H4", "levantada."),
  e4b: w("H4", "E", 3), deus4: w("H4", "Deus"), fecha: w("H4", "fecha"), olhos: w("H4", "olhos."),
};
const FIM = INICIO_PARTE[2];
const E = M.esquece;
/** o corte do H2 para o H3 acontece debaixo do envelope gigante (quadro inteiro) */
const TC = Math.round((T.H3 - 0.04) * 30) / 30;

// ================================================================== título no HUD (encolhe no "Tá escrito", despenca no "Esquece.")
const TIT_P = { x: 262, y: 172, s: 0.48 };
const ENC0 = M.ta - 0.1, ENC1 = M.ta + 0.22;
const QUEDA = E + 0.06;
const tituloHud = (a: number) => {
  if (a > QUEDA + 0.9) return null;
  const [tx, ty] = somaT(tremor(a, [M.nao], 12, 0.42), tremor(a, [E], 10, 0.4));
  const k = Easing.out(Easing.back(1.3))(k01(a, ENC0, ENC1));
  let x = lerp(TIT_Q0.x, TIT_P.x, k), y = lerp(TIT_Q0.y, TIT_P.y, k), s = lerp(TIT_Q0.s, TIT_P.s, k);
  let rot = -3 + (k > 0 && k < 1 ? 4 * Math.sin(Math.PI * k) : 0) + (a > ENC1 && a < QUEDA ? 0.6 * Math.sin(a * 1.7) : 0);
  // queda: gira no "prego" do canto de cima à esquerda e despenca
  if (a > QUEDA) {
    const q = a - QUEDA;
    const giro = q < 0.25 ? 34 * Easing.out(Easing.back(2))(q / 0.25) : 34 + 70 * (q - 0.25);
    const px = x - 440 * s, py = y - 262 * s;
    const queda = q < 0.22 ? 0 : 2200 * (q - 0.22) * (q - 0.22);
    return (
      <H>
        <g transform={`translate(${px + tx} ${py + ty + queda}) rotate(${rot + giro}) translate(${440 * s} ${262 * s}) scale(${s})`}><TituloG /></g>
        {q < 0.28 && <circle cx={px + tx} cy={py + ty} r={9} fill="#8a8a8a" stroke={T_} strokeWidth={3} />}
      </H>
    );
  }
  return <H><g transform={`translate(${x + tx} ${y + ty}) rotate(${rot}) scale(${s * (1 + 0.04 * pulso(a, [M.nao], 6))})`}><TituloG /></g></H>;
};

// ================================================================== P2/P3 — Jesus entra, segura o envelope, devolve e balança a cabeça
const OX = 830, OY = 1045, OS = 2.15;
const JY = 1045, JS = 1.75;
const JX0 = 2250, JX1 = 1290;
const JCH0 = M.ta - 0.05, JCH1 = M.escrito + 0.12; // caminhada de Jesus
const jx = (a: number) => (a < JCH0 ? JX0 : lerp(JX0, JX1, Easing.out(Easing.cubic)(k01(a, JCH0, JCH1))) + (a > JCH1 ? 10 * Math.exp(-6 * (a - JCH1)) * Math.sin((a - JCH1) * 10) : 0));
const PEGA0 = M.malaquias - 0.1, PEGA1 = M.malaquias + 0.28; // ela oferece / ele segura
const DEV0 = M.eu, DEV1 = M.eu + 0.48; // ele devolve
const BALANCA0 = M.nao2 + 0.05, BALANCA1 = M.voces + 0.45;
const EP: Pt = [1072, 632]; // envelope seguro pelos dois
const ovMaoDuo = (a: number): Pt => {
  if (a < PEGA0) return [100, -116];
  if (a < DEV0) return lerpP([100, -116], [128, -176], Easing.out(Easing.back(1.5))(k01(a, PEGA0, PEGA0 + 0.35)));
  return lerpP([128, -176], [96, -112], Easing.inOut(Easing.cubic)(k01(a, DEV0, DEV1)));
};
const envDuo = (a: number): Pt => {
  const ovM = ovMaoDuo(a), oh = gl(OX, OY, OS, [1, 1], ovM);
  const doOv: Pt = [oh[0] + 4 * OS, oh[1] - 30 * OS];
  if (a < PEGA0 + 0.35) return doOv;
  if (a < DEV0) return lerpP(doOv, EP, Easing.out(Easing.quad)(k01(a, PEGA0 + 0.2, PEGA1 + 0.1)));
  return lerpP(EP, doOv, Easing.inOut(Easing.cubic)(k01(a, DEV0, DEV1)));
};
const cenaDuo = (a: number) => {
  const x = jx(a);
  const anda = a > JCH0 && a < JCH1 + 0.05;
  const bobJ = anda ? 14 * Math.abs(Math.sin((a - JCH0) * Math.PI * 4.2)) : 0;
  const env = envDuo(a);
  // mão esquerda de Jesus (lado da ovelha): estende até o envelope, segura, acompanha a devolução e volta; a direita vai ao peito
  const segura = a > PEGA0 + 0.15 && a < DEV1 + 0.05;
  const alvoE: Pt = [(env[0] + 92 - x) / JS, (env[1] + 10 - JY) / JS];
  const kE = a < PEGA0 + 0.15 ? 0 : a < DEV1 ? Easing.out(Easing.cubic)(k01(a, PEGA0 + 0.1, PEGA1)) : 1 - Easing.inOut(Easing.quad)(k01(a, DEV1, DEV1 + 0.45));
  const mE = lerpP(anda ? [-66, -128 + 14 * Math.sin((a - JCH0) * 13)] : [-66, -128], alvoE, kE);
  const peito = ir(a, DEV1 + 0.1, DEV1 + 0.55, 0, 1, Easing.out(Easing.back(1.4)));
  const mD = lerpP(anda ? [66, -128 - 14 * Math.sin((a - JCH0) * 13)] : [66, -128], [-4, -196], peito);
  // cabeça: olha pra ela; no "um, dez" olha o envelope; balança "não" devagar
  const bal = a > BALANCA0 && a < BALANCA1 ? Math.sin(Math.PI * 2 * 0.95 * (a - BALANCA0)) * Math.sin(Math.PI * k01(a, BALANCA0, BALANCA1)) : 0;
  const viraJ = -0.42 + 0.3 * bal + (a > M.um - 0.08 && a < M.eu - 0.15 ? 0.12 : 0);
  const inclJ = (a > M.um - 0.08 && a < M.eu - 0.15 ? -6 : 0) + (a > PEGA0 && a < PEGA1 ? -4 : 0) - 3 * peito;
  const exprJ = a < M.eu ? (a > M.um && a < M.dez + 0.3 ? "sorri" : "calmo") : a < M.voces + 0.3 ? "triste" : "calmo";
  // ovelha: olha o envelope (triste); vê Jesus (olhos → cabeça); oferece, esperançosa; recebe de volta, orelhas caem
  const viu = M.escrito + 0.05;
  const olho: Pt = a < viu ? [8, 10] : a < M.voces - 0.05 ? [24, -16] : [8, 12];
  const vira = a < viu ? 0.1 : a < viu + 0.12 ? lerp(0.1, 0.6, k01(a, viu, viu + 0.12)) : a < M.voces - 0.05 ? 0.62 : 0.2;
  const expr = a < viu ? "triste" : a < viu + 0.4 ? "surpresa" : a < DEV0 + 0.1 ? "feliz" : "triste";
  const orelha = a < viu ? 0.7 : a < DEV0 + 0.2 ? ir(a, viu, viu + 0.3, 0.7, 0.05) : ir(a, DEV0 + 0.2, M.aceito + 0.2, 0.05, 0.85, Easing.out(Easing.back(1.8)));
  const [sx, sy] = amassa(a, [viu, DEV1], 0.06, 0.3);
  const maoE: Pt = a > DEV1 - 0.1 ? lerpP([-74, -84], [-28, -112], k01(a, DEV1 - 0.1, DEV1 + 0.2)) : [-74, -84];
  return (
    <V>
      <Igreja22 a={a} />
      <g transform="translate(1860 790)" filter="url(#t2)"><Altar22 /></g>
      <g filter="url(#t2)">
        <OT id="duoOv" a={a} k={3} x={OX} y={OY} s={OS} ss={[sx, sy * (1 + 0.012 * Math.sin(a * 3.2))]} expr={expr as "feliz"} olho={olho} vira={vira} orelha={orelha}
          maoD={ovMaoDuo(a)} maoE={maoE} reacao={a > viu && a < viu + 0.45} incl={a > PEGA0 && a < DEV0 ? -4 : 0} />
      </g>
      <g filter="url(#t2)">
        <Ps id="duoJ" a={a} k={5} x={x} y={JY - bobJ} s={JS} {...JESUS2} expr={exprJ as "calmo"} vira={viraJ} incl={inclJ} maoE={mE} maoD={mD} rot={anda ? 2 * Math.sin((a - JCH0) * 13) : 0} />
      </g>
      <g transform={`translate(${env[0]} ${env[1]})`} filter="url(#t2)">
        <EnvelopeOferta a={a} s={0.86} rot={-12 + (segura ? 10 * k01(a, PEGA0, PEGA1) : 0) - (a > DEV0 ? 10 * k01(a, DEV0, DEV1) : 0)} selo="NÃO" brilho={segura ? 0.25 * Math.sin(Math.PI * k01(a, PEGA0, DEV1)) : 0} />
      </g>
      {a > JCH1 - 0.05 && a < JCH1 + 0.5 && <Poeira a={a} de={JCH1 - 0.05} x={JX1} y={JY + 6} s={1} />}
    </V>
  );
};

// ================================================================== P4 — "Você imagina que toda oferta agrada a Deus." (MAS EU DEI!)
const CX = 1050, CY = 1050, CS = 2.65;
const BAL0 = M.imagina + 0.18;
const cenaConfiante = (a: number) => {
  const gravata = a > M.voce + 0.05 && a < M.toda - 0.15;
  const ergue = ir(a, M.toda - 0.15, M.toda + 0.2, 0, 1, Easing.out(Easing.back(1.8)));
  const aponta = ir(a, M.agrada - 0.12, M.agrada + 0.18, 0, 1, Easing.out(Easing.back(1.8)));
  const mD = lerpP([100, -116], [124, -182], ergue);
  const mE: Pt = gravata ? [10 + 5 * Math.sin(a * 26), -124] : lerpP([-74, -84], [-92, -214], aponta);
  const nod = a > M.agrada && a < M.deus2 + 0.8 ? 6 * Math.sin((a - M.agrada) * 9) * Math.exp(-1.2 * (a - M.agrada)) : 0;
  const expr = a < BAL0 ? "feliz" : a < M.agrada - 0.1 ? "ri" : "feliz";
  const olho: Pt = a < BAL0 ? [0, -2] : a < M.agrada - 0.1 ? [-10, -6] : [-6, -20];
  const env = gl(CX, CY, CS, [1, 1], mD);
  const [sx, sy] = amassa(a, [M.voce + 0.02, M.toda], 0.07, 0.35);
  const bk = a < BAL0 ? 0 : Easing.out(Easing.back(2.2))(k01(a, BAL0, BAL0 + 0.3));
  // Jesus à direita: observa com paciência (piscada lenta, cabeça inclina)
  const jIncl = ir(a, M.agrada, M.agrada + 0.5, 0, -7);
  return (
    <V>
      <Igreja22 a={a} vit={[420, 1500]} />
      <g filter="url(#t2)">
        <Ps id="cfJ" a={a} k={4} x={1800} y={1090} s={2.05} {...JESUS2} expr={a > M.deus2 - 0.2 ? "triste" : "calmo"} vira={-0.5} incl={jIncl} maoE={[-22, -170]} maoD={[20, -172]}
          {...(a > M.agrada + 0.25 && a < M.agrada + 0.55 ? { piscar: true } : {})} />
      </g>
      <g filter="url(#t2)">
        <OT id="cfOv" a={a} k={6} x={CX} y={CY} s={CS} ss={[sx, sy * (1 + 0.013 * Math.sin(a * 3.1))]} expr={expr as "feliz"} olho={olho} vira={-0.1} incl={-6 * c01((a - M.voce) / 0.3) + nod}
          maoD={mD} maoE={mE} orelha={0} />
      </g>
      <g transform={`translate(${env[0] + 4 * CS} ${env[1] - 30 * CS})`} filter="url(#t2)">
        <EnvelopeOferta a={a} s={0.78} rot={-10 + 8 * ergue + 3 * Math.sin(a * 2.4)} selo="NÃO" brilho={0.55 * ergue * (0.8 + 0.2 * Math.sin(a * 5))} />
      </g>
      <g transform="translate(840 318)"><BalaoPensa22 k={bk} a={a} w={520} h={200} tam={76} cauda={[200, 150]} linhas={[["MAS EU ", T_], ["DEI!", COR.verm]]} /></g>
      {a > M.agrada && a < M.deus2 + 0.9 && <Brilhos a={a} pts={[[env[0] + 150, env[1] - 210, 18], [env[0] - 40, env[1] - 220, 13], [CX - 260, CY - 640, 12]]} />}
    </V>
  );
};

// ================================================================== P5 — a caixa de ofertas que funciona como máquina; "Esquece." = cospe na cara
const UX = 1500, UY = 1050;
const RX = 1010, RY = 1050, RS = 2.2;
const FENDA: Pt = [UX + URNA_FENDA[0], UY + URNA_FENDA[1]]; // (1324, 650)
const ES5 = 0.8;
const ENT0 = M.por, ENT1 = M.por + 0.14, PUXA0 = M.por + 0.2, PUXA1 = M.por + 0.42;
const SP = E - 0.08; // a fenda cospe
const CAI0 = E + 0.38, CAI1 = E + 0.78;
const urnaEstado = (a: number) => ({
  lamp: a > PUXA1 && a < E + 0.3 ? 1 : 0,
  mastiga: a < PUXA1 ? 0 : a < SP ? ir(a, PUXA1, PUXA1 + 0.25, 0, 0.6) + ir(a, SP - 0.4, SP - 0.05, 0, 0.5) : ir(a, SP, SP + 0.4, 0.8, 0),
  incha: a < SP ? ir(a, SP - 0.32, SP - 0.02, 0, 1, Easing.in(Easing.quad)) : ir(a, SP, SP + 0.12, 1, 0, Easing.out(Easing.quad)) - 0.4 * Math.exp(-8 * (a - SP)) * Math.sin((a - SP) * 30),
  boca: a > SP - 0.06 && a < SP + 0.25 ? 1 : 0,
});
const poseUrna = (a: number) => {
  const aL = congela(a, [E], 5);
  const x = RX + ir(a, M.e - 0.05, M.so + 0.1, -60, 0, Easing.out(Easing.quad)) - (aL > E ? 46 * Easing.out(Easing.cubic)(k01(aL, E, E + 0.25)) : 0);
  const tropeca = a > PUXA0 && a < PUXA1 + 0.4 ? 6 * Math.sin(Math.PI * k01(a, PUXA0, PUXA1 + 0.4)) : 0;
  const inclina = ir(a, PUXA1 + 0.3, SP - 0.05, 0, 9, Easing.inOut(Easing.quad));
  const rot = aL < E ? tropeca + inclina : lerp(9, -15, Easing.out(Easing.cubic)(k01(aL, E, E + 0.14))) + ir(aL, E + 0.3, E + 0.9, 0, 9);
  return { aL, x, rot };
};
const rostoUrna = (a: number): Pt => { const p = poseUrna(a); const r = (p.rot * Math.PI) / 180; return [p.x + 192 * RS * Math.sin(r), RY - 192 * RS * Math.cos(r)]; };
const envUrna = (a: number): { p: Pt; rot: number; am: number; s: number; vis: boolean } => {
  const p = poseUrna(a), aL = p.aL;
  const mao = gl(p.x, RY, RS, [1, 1], [60, -176]);
  const encosto = FENDA[0] - 96 * ES5 - 22;
  if (a < ENT0) return { p: [Math.min(encosto, mao[0] + 84), FENDA[1] + 2], rot: 0, am: 0, s: ES5, vis: true };
  if (a < PUXA0) return { p: [lerp(encosto, encosto + 60, Easing.out(Easing.quad)(k01(a, ENT0, ENT1))), FENDA[1] + 2], rot: 0, am: 0, s: ES5, vis: true };
  if (a < SP) return { p: [lerp(encosto + 60, FENDA[0] + 140, Easing.in(Easing.cubic)(k01(a, PUXA0, PUXA1))), FENDA[1] + 2], rot: 0, am: -0.2 * k01(a, PUXA0, PUXA1), s: ES5, vis: a < PUXA1 + 0.02 };
  const rosto = rostoUrna(E);
  if (aL < E) { const [x, y] = arco(aL, SP, E, [FENDA[0] - 40, FENDA[1]], [rosto[0] + 10, rosto[1] + 10], 20); return { p: [x, y], rot: -8, am: -0.45, s: ES5, vis: true }; }
  const rr = rostoUrna(a);
  if (a < CAI0) return { p: [rr[0] + 8, rr[1] + 10], rot: -10 + 3 * Math.sin((aL - E) * 20) * Math.exp(-6 * (aL - E)), am: 0.6 * Math.exp(-5 * (aL - E)) + 0.15, s: ES5 * 1.08, vis: true };
  const [x, y] = arco(a, CAI0, CAI1, [rr[0] + 8, rr[1] + 10], [p.x + 160, RY - 20], -40, Easing.in(Easing.quad));
  return { p: [x, y], rot: lerp(-10, 80, k01(a, CAI0, CAI1)), am: a > CAI1 ? 0.3 * Math.exp(-6 * (a - CAI1)) : 0, s: ES5, vis: true };
};
const cenaUrna = (a: number) => {
  const p = poseUrna(a), aL = p.aL, u = urnaEstado(a);
  const env = envUrna(a);
  const segura = a < PUXA0 + 0.04;
  const naCara = aL >= E && a < CAI0;
  const mD: Pt = segura ? [60 + (a > ENT0 ? 26 * Easing.out(Easing.quad)(k01(a, ENT0, ENT1)) : 0), -176] : a < SP ? lerpP([86, -176], [70, -110], k01(a, PUXA0, PUXA0 + 0.4)) : naCara ? [40, -200] : [80, -100];
  const mE: Pt = naCara ? [-40, -200] : a > SP - 0.4 && a < E ? [-80, -120] : [-74, -84];
  const expr = a < PUXA0 ? "feliz" : a < PUXA1 + 0.25 ? "surpresa" : a < SP ? "feliz" : aL < E + 0.1 ? "medo" : a < CAI1 ? "surpresa" : "triste";
  const olho: Pt = a < PUXA1 + 0.3 ? [26, 2] : a < E ? [24, 6] : [0, -4];
  const [sx, sy] = amassa(aL, [E, M.so + 0.1], 0.18, 0.4);
  const passo = a > M.e - 0.05 && a < M.so + 0.15 ? Math.sin((a - M.e) * 22) : 0;
  return (
    <V>
      <Igreja22 a={a} vit={[380, 1560]} />
      {/* o envelope fica atrás da caixa: entra pela fenda */}
      {env.vis && a < SP && (
        <g transform={`translate(${env.p[0]} ${env.p[1]})`} filter="url(#t2)"><EnvelopeOferta a={a} s={env.s} rot={env.rot} amassa={env.am} selo="NÃO" /></g>
      )}
      <g transform={`translate(${UX} ${UY})`} filter="url(#t2)"><Urna22 a={a} {...u} /></g>
      {a > PUXA0 && a < PUXA1 + 0.15 && <LinhasMov p={[FENDA[0] - 140, FENDA[1]]} v={[3000, 0]} n={3} esp={40} comp={0.8} />}
      <g filter="url(#t2)">
        <OT id="urOv" a={a} k={2} x={p.x} y={RY} s={RS} ss={[sx, sy * (1 + 0.012 * Math.sin(a * 3.3))]} rot={p.rot} expr={expr as "feliz"} olho={olho} vira={naCara ? 0 : undefined} passo={passo}
          maoD={mD} maoE={mE} reacao={(a > PUXA0 && a < PUXA1 + 0.3) || (aL > E && a < CAI1 + 0.3)} orelha={aL > E ? ir(aL, E, E + 0.3, 0, 0.9) : 0}
          fecha={a > CAI1 + 0.25 && a < CAI1 + 0.4 ? true : undefined} />
      </g>
      {a >= SP && env.vis && a < CAI1 + 0.6 && (
        <>
          {aL < E && <Rastro a={a} pos={(t) => envUrna(t).p} larg={70} cor="#eadcbf" min={40} />}
          <g transform={`translate(${env.p[0]} ${env.p[1]})`} filter="url(#t2)"><EnvelopeOferta a={a} s={env.s} rot={env.rot} amassa={env.am} selo="NÃO" /></g>
        </>
      )}
      {a > CAI1 && a < CAI1 + 0.5 && <Poeira a={a} de={CAI1} x={p.x + 160} y={RY - 6} s={0.9} />}
      <QuadroImpacto a={a} t={E} x={rostoUrna(E)[0]} y={rostoUrna(E)[1]} r={260} />
      {aL > E && aL < E + 0.4 && <Impacto a={a} de={E} x={rostoUrna(E)[0]} y={rostoUrna(E)[1]} r={170} n={10} />}
    </V>
  );
};

// ================================================================== P6/P7 — 4 envelopes em leque, como cartas; o nº 1 voa pro bolso
const LX = 480, LY = 1050, LS = 2.1;
const PIV = gl(LX, LY, LS, [1, 1], [128, -150]);
const RAIO = 400, ANG = [-8, 18, 44, 70], ES6 = 0.88;
const ABRE = [0, 1, 2, 3].map((i) => M.quatro + 0.02 + i * 0.1);
const SELO6 = [0, 1, 2, 3].map((i) => M.recusa + i * 0.1);
const VOO0 = M.pode - 0.02, VOO1 = M.pode + 0.42;
const BOLSO_G = gl(LX, LY, LS, [1, 1], [BOLSO[0], BOLSO[1] - 8]);
const leque = (a: number, i: number) => {
  const ang = a < ABRE[i] - 0.15 ? 31 : acao(a, ABRE[i], 31, ANG[i], { prep: 0.12, recuo: 0.1, dur: 0.1, sobra: 0.12, assenta: 0.35 });
  const r = (ang * Math.PI) / 180;
  const hop = i === 0 && a > M.primeira - 0.04 && a < M.primeira + 0.3 ? 50 * Math.sin(Math.PI * k01(a, M.primeira - 0.04, M.primeira + 0.3)) : 0;
  const wob = balanco(a, [SELO6[i]], 7, 2.6, 3.5);
  const p: Pt = [PIV[0] + RAIO * Math.sin(r), PIV[1] - RAIO * Math.cos(r) - hop];
  return { p, rot: ang * 0.7 - 10 + wob };
};
const env1Voo = (a: number) => {
  const l = leque(VOO0, 0);
  const [x, y, ] = arco(a, VOO0, VOO1, l.p, BOLSO_G, 120, Easing.inOut(Easing.quad));
  return { p: [x, y] as Pt, s: lerp(ES6, 0.17 * LS, Easing.in(Easing.quad)(k01(a, VOO0, VOO1))), rot: lerp(l.rot, -12 + 360, Easing.inOut(Easing.quad)(k01(a, VOO0, VOO1))) };
};
const cenaLeque = (a: number) => {
  const entra = Easing.out(Easing.back(1.7))(k01(a, TC, TC + 0.25));
  const luz = pulso(a, [M.deus3], 2.5);
  const apaga = ir(a, M.primeira - 0.2, M.primeira + 0.2, 0, 0.75);
  const some = ir(a, VOO0 + 0.1, VOO1 + 0.2, 1, 0);
  const noBolso = a >= VOO1;
  const expr = a < M.recusa - 0.06 ? "feliz" : a < M.primeira - 0.1 ? "surpresa" : a < VOO1 ? "surpresa" : "medo";
  const olho: Pt = a < M.recusa - 0.06 ? [16, -14] : a < VOO0 ? [18, -20] : a < VOO1 + 0.2 ? [8, 12] : [6, 16];
  const [sx, sy] = amassa(a, [M.recusa, VOO1], 0.08, 0.3);
  const brilho1 = ir(a, M.primeira - 0.1, M.primeira + 0.2, 0, 1) * (0.85 + 0.15 * Math.sin(a * 6));
  return (
    <V>
      <Igreja22 a={a} vit={[1250]} />
      {/* luz de Deus (sem rosto) no "Deus recusa" */}
      <ellipse cx={1500} cy={-60} rx={620} ry={420} fill="#fff1c0" opacity={0.25 + 0.5 * c01(luz)} filter="url(#nev2)" />
      <g filter="url(#t2)">
        <OT id="lqOv" a={a} k={1} x={LX} y={LY} s={LS} ss={[sx, sy * (1 + 0.012 * Math.sin(a * 3))]} expr={expr as "feliz"} olho={olho} vira={0.3} maoD={[128, -150 + 4 * Math.sin(a * 2.2)]} maoE={[-74, -84]}
          orelha={a > M.recusa ? ir(a, M.recusa, M.recusa + 0.4, 0, 0.6) : 0} reacao={(a > M.recusa && a < M.recusa + 0.5) || (a > VOO1 && a < VOO1 + 0.6)} />
      </g>
      <NoCorpo x={LX} y={LY} s={LS} ss={[sx, sy * (1 + 0.012 * Math.sin(a * 3))]}>
        <Bolso22 dentro={noBolso ? <g transform={`translate(${BOLSO[0]} ${BOLSO[1] - 8})`} filter="url(#t2)"><EnvelopeOferta a={a} s={0.17} rot={-12} n={1} brilho={0.9} sombra={false} /></g> : null} />
      </NoCorpo>
      {/* leque: do 1 (atrás) ao 4 (na frente), para os números aparecerem */}
      <g filter="url(#t2)" transform={`translate(${PIV[0]} ${PIV[1]}) scale(${0.6 + 0.4 * entra}) translate(${-PIV[0]} ${-PIV[1]})`}>
        {[0, 1, 2, 3].map((i) => {
          if (i === 0 && a > VOO0) return null;
          const l = leque(a, i);
          const sk = Easing.out(Easing.back(2.4))(k01(a, SELO6[i], SELO6[i] + 0.18));
          return (
            <g key={i} transform={`translate(${l.p[0]} ${l.p[1]})`} opacity={i === 0 ? 1 : some}>
              <EnvelopeOferta a={a} s={ES6 * (i === 0 ? 1 + 0.12 * brilho1 : 1)} rot={l.rot} n={i + 1} selo={a > SELO6[i] ? "NÃO" : undefined} seloK={sk} apaga={i === 0 ? 0 : apaga} brilho={i === 0 ? brilho1 : 0} />
            </g>
          );
        })}
      </g>
      {a > VOO0 && a < VOO1 && (() => { const v = env1Voo(a); return (
        <>
          <Rastro a={a} pos={(t) => env1Voo(Math.min(t, VOO1)).p} larg={36} cor="#f2e3b5" min={30} />
          <g transform={`translate(${v.p[0]} ${v.p[1]})`} filter="url(#t2)"><EnvelopeOferta a={a} s={v.s} rot={v.rot} n={1} brilho={0.9} /></g>
        </>
      ); })()}
      {a > VOO1 && a < VOO1 + 0.5 && <Impacto a={a} de={VOO1} x={BOLSO_G[0]} y={BOLSO_G[1]} r={60} n={8} />}
    </V>
  );
};

// ================================================================== P8 — close no bolso: o envelope 1 brilha; ela olha, assustada
const BX = 900, BY = 1150, BS = 3.0;
const cenaBolso = (a: number) => {
  const olha = M.agora - 0.08;
  const pul = pulso(a, [M.bolso, M.agora], 4);
  const hop = 6 * Math.sin(Math.PI * k01(a, M.bolso, M.bolso + 0.3)) + 2 * Math.sin(a * 5);
  const assusta = a > olha;
  const [sx, sy] = amassa(a, [olha + 0.05], 0.1, 0.35);
  const ss: Pt = [sx, sy * (1 + 0.012 * Math.sin(a * 3.2))];
  const flare = ir(a, FLASH - 0.3, FLASH, 0, 1, Easing.in(Easing.quad));
  return (
    <V>
      <Igreja22 a={a} vit={[700]} />
      <g filter="url(#t2)">
        <OT id="bsOv" a={a} k={4} x={BX} y={BY} s={BS} ss={ss} expr={assusta ? "medo" : "feliz"} olho={assusta ? [6, 22] : [0, -2]} vira={assusta ? 0.15 : 0} incl={assusta ? 7 : -3}
          orelha={assusta ? ir(a, olha, olha + 0.3, 0, 0.9, Easing.out(Easing.back(2))) : 0} reacao={assusta && a < olha + 0.7}
          maoE={assusta ? lerpP([-74, -84], [-40, -150], Easing.out(Easing.back(2))(k01(a, olha + 0.05, olha + 0.3))) : [-74, -84]} maoD={[86, -60]} />
      </g>
      <NoCorpo x={BX} y={BY} s={BS} ss={ss}>
        <Bolso22 dentro={<g transform={`translate(${BOLSO[0]} ${BOLSO[1] - 8 - hop})`} filter="url(#t2)"><EnvelopeOferta a={a} s={0.17 * (1 + 0.08 * pul)} rot={-12 + 3 * Math.sin(a * 4)} n={1} brilho={Math.min(1, 0.6 + 0.4 * pul + flare)} sombra={false} /></g>} />
      </NoCorpo>
      {flare > 0 && <ellipse cx={BX + BOLSO[0] * BS} cy={BY + (BOLSO[1] - 10) * BS} rx={200 + 1400 * flare} ry={160 + 1100 * flare} fill="#fffbe8" opacity={0.95 * flare} filter="url(#bri2)" />}
    </V>
  );
};
const FLASH = T.H4 - 0.08;

// ================================================================== P9–P11 — palco da igreja moderna
const SPOT_ON = [M.quarta, M.e4, M.mais, M.bonita];
const SPOT_OFF = [M.olhos - 0.02, M.olhos + 0.24, M.olhos + 0.5, M.olhos + 0.76];
const liga = (a: number, t: number) => (a < t ? 0 : a < t + 0.1 ? (Math.floor((a - t) * 60) % 2 ? 0.4 : 1) : 1);
const luzes = (a: number) => ({
  spots: SPOT_ON.map((t, i) => liga(a, t) * (a < SPOT_OFF[i] ? 1 : a < SPOT_OFF[i] + 0.08 ? (Math.floor((a - SPOT_OFF[i]) * 60) % 2 ? 0.5 : 0.1) : 0)),
  led: liga(a, M.bonita + 0.05) * (a < M.olhos + 0.95 ? 1 : 0),
  casa: ir(a, M.igreja - 0.05, M.igreja + 0.25, 0, 1) * ir(a, M.fecha, M.olhos + 0.6, 1, 0),
  musica: ir(a, M.bonita, M.igreja + 0.2, 0, 1) * ir(a, M.fecha, M.olhos + 0.9, 1, 0.15),
  maos: ir(a, M.mao - 0.15, M.levantada + 0.25, 0, 1, Easing.inOut(Easing.quad)) * ir(a, M.olhos + 0.3, M.olhos + 1.2, 1, 0.6),
});
const cenaPalco = (a: number) => {
  const l = luzes(a);
  const flash = ir(a, FLASH, FLASH + 0.22, 1, 0);
  return (
    <V>
      <PalcoShow a={a} l={l} />
      {a > M.musica - 0.1 && a < M.mao && <Notas a={a} x={640} y={500} />}
      {a > M.musica - 0.1 && a < M.mao && <Notas a={a + 0.4} x={1010} y={470} />}
      {a > M.igreja && a < M.igreja + 0.8 && <Brilhos a={a} pts={[[300, 320, 22], [1650, 300, 20], [960, 120, 16], [520, 180, 14], [1400, 160, 14]]} cor="#f3e3ff" />}
      {flash > 0 && <rect x={-400} y={-300} width={2720} height={1700} fill="#fffbe8" opacity={flash} />}
    </V>
  );
};

// ================================================================== P12 — Jesus, grande à direita, cobre os olhos; as luzes apagam uma a uma
const JF_X = 1490, JF_Y = 1530, JF_S = 3.1;
const cenaJesusFecha = (a: number) => {
  const l = luzes(a);
  const tampa = Easing.out(Easing.cubic)(k01(a, M.fecha - 0.12, M.fecha + 0.22));
  const mE = lerpP([-66, -128], [-6, -300], tampa);
  const inclJ = -4 * k01(a, M.deus4 - 0.1, M.deus4 + 0.4) - 6 * tampa;
  const escuro = ir(a, M.olhos, M.olhos + 1.0, 0, 1);
  const luzJ = Math.max(...l.spots) * 0.6 + l.casa * 0.4;
  return (
    <V>
      <rect x={-400} y={-300} width={2720} height={1700} fill="#17131d" />
      <g transform="translate(-170 150) scale(0.74)"><PalcoShow a={a} l={l} frenteS={1} /></g>
      {/* parede escura do fundo do salão em volta */}
      <path d="M-400 -300 L2320 -300 L2320 1400 L-400 1400 Z M-170 150 L1251 150 L1251 950 L-170 950 Z" fill="#1b1622" fillRule="evenodd" opacity={0.92} />
      <rect x={-400} y={-300} width={2720} height={1700} fill="#0b0810" opacity={0.45 * escuro} />
      {/* luz suave do palco no rosto de Jesus */}
      <ellipse cx={JF_X - 120} cy={JF_Y - 900} rx={520} ry={560} fill="#d9c6f2" opacity={0.18 + 0.3 * luzJ} filter="url(#nev2)" />
      <g filter="url(#t2)">
        <Ps id="jfJ" a={a} k={6} x={JF_X} y={JF_Y} s={JF_S} {...JESUS2} expr={tampa > 0.5 ? "olhos-fechados" : "triste"} vira={-0.35 + 0.15 * tampa} incl={inclJ} maoE={mE} maoD={[66, -128]} />
      </g>
      <rect x={-400} y={-300} width={2720} height={1700} fill="#0b0810" opacity={0.18 * escuro} />
    </V>
  );
};

// ================================================================== PLANOS
const hudWipe = (a: number) => <H><VarreEnvelope a={a} tc={TC} n={1} /></H>;
export const PLANOS_1: Plano[] = [
  // 1 · QUADRO 0: título gigante; a ovelha de terno GRANDE; o envelope voltando da salva. Pega, joga de novo, a salva cospe; "Não." = bate na mão + carimbo
  {
    de: INICIO_PARTE[1],
    cam: camGolpe(M.nao, M.ta - 0.1, CAM_Q0, [1.03, 990, 546], [1.08, 1060, 556], [1.1, 1080, 556], 0),
    cena: (a) => <CenaGancho a={a} />,
    tremor: (a) => tremor(a, [M.nao], 18, 0.45),
    hud: (a) => tituloHud(a),
  },
  // 2 · "Tá escrito, Malaquias um, dez": chicote; Jesus entra pela direita e segura o envelope com delicadeza (os dois se olham). Carimbo ML 1:10
  {
    de: M.ta - 0.1,
    cam: chicote(M.ta - 0.1, (a) => camEntre(a, M.ta, M.eu, [1.16, 1000, 548], [1.2, 1040, 540]), -360),
    filtro: borrao(M.ta - 0.1, 9),
    cena: (a) => cenaDuo(a),
    hud: (a) => (
      <>
        {tituloHud(a)}
        <H><CarimboBate texto="ML 1:10" a={a} t={M.malaquias} x={1620} y={178} rot={-6} s={0.5} /></H>
      </>
    ),
  },
  // 3 · "eu não aceito a oferta de vocês": mais perto; ele devolve o envelope com carinho, mão no peito, balança a cabeça devagar. NÃO ACEITO
  {
    de: M.eu - 0.08,
    cam: (a) => camEntre(a, M.eu - 0.08, M.voce, [1.32, 1070, 590], [1.4, 1075, 575]),
    cena: (a) => cenaDuo(a),
    hud: (a) => <>{tituloHud(a)}<H>{ET("NÃO ACEITO", M.aceito - 0.05, 1600, 165, 66, -3, COR.verm)}</H></>,
  },
  // 4 · H2 "Você imagina que toda oferta agrada a Deus": ela, confiante, ajeita a gravata e ergue o envelope; balão MAS EU DEI!; Jesus observa
  {
    de: T.H2 - 0.08,
    cam: chicote(T.H2 - 0.08, (a) => camEntre(a, T.H2, M.e, [1.0, 960, 540], [1.07, 1040, 525]), 300, 0.26),
    filtro: borrao(T.H2 - 0.08, 7, 0.12),
    cena: (a) => cenaConfiante(a),
    hud: (a) => tituloHud(a),
  },
  // 5 · "É só pôr no envelope": a caixa de ofertas-máquina puxa o envelope (zip), a lâmpada pisca, ela mastiga
  {
    de: M.e - 0.06,
    cam: (a) => camEntre(a, M.e - 0.06, M.esquece - 0.6, [1.08, 1150, 580], [1.15, 1200, 592]),
    cena: (a) => cenaUrna(a),
    tremor: (a) => tremor(a, [PUXA1], 4, 0.2),
    hud: (a) => tituloHud(a),
  },
  // 6 · "Esquece.": perto; ela se inclina curiosa, a caixa incha e COSPE o envelope na cara dela (carimbo ESQUECE, hit-stop); o título despenca
  {
    de: M.esquece - 0.6,
    cam: camGolpe(E, TC, [1.36, 1200, 622], [1.42, 1190, 618], [1.3, 1150, 600], [1.26, 1140, 600], M.esquece - 0.6),
    cena: (a) => cenaUrna(a),
    tremor: (a) => tremor(a, [E], 20, 0.45),
    hud: (a) => (
      <>
        {tituloHud(a)}
        <H><CarimboBate texto="ESQUECE" a={a} t={E} x={960} y={178} rot={-8} s={0.58} /></H>
        {hudWipe(a)}
      </>
    ),
  },
  // 7 · H3 "São quatro ofertas que Deus recusa": o envelope gigante limpa a tela; 4 envelopes se abrem em leque, como cartas; NÃO em cascata
  {
    de: TC,
    cam: (a) => camEntre(a, TC, M.e3, [1.04, 820, 540], [1.1, 840, 525]),
    cena: (a) => cenaLeque(a),
    tremor: (a) => tremor(a, [M.recusa], 5, 0.25),
    hud: (a) => hudWipe(a),
  },
  // 8 · "E a primeira pode estar…": mergulho no envelope 1 (brilha e pula); ele voa em arco pro bolso do paletó
  {
    de: M.e3 - 0.06,
    cam: (a) => (a < VOO0 ? camEntre(a, M.e3 - 0.06, M.primeira + 0.3, [1.1, 840, 525], [1.55, 730, 430], Easing.inOut(Easing.cubic)) : camEntre(a, VOO0, VOO1 + 0.1, [1.55, 730, 430], [1.6, 640, 720], Easing.inOut(Easing.quad))),
    cena: (a) => cenaLeque(a),
  },
  // 9 · "…no teu bolso agora": close no bolso, o envelope 1 brilha; a câmera sobe e ela olha o próprio bolso, assustada
  {
    de: M.teu - 0.16,
    cam: (a) => camEntre(a, M.agora - 0.2, M.agora + 0.35, [1.5, 1030, 790], [1.15, 960, 600], Easing.inOut(Easing.cubic)),
    cena: (a) => cenaBolso(a),
    tremor: (a) => tremor(a, [M.agora - 0.03], 5, 0.2),
  },
  // 10 · H4 "E a quarta é a mais bonita da igreja": flash; palco no escuro acende refletor por refletor; telão com o envelope 4
  { de: FLASH, cam: (a) => camEntre(a, FLASH, M.igreja, [1.0, 960, 540], [1.06, 960, 520]), cena: (a) => cenaPalco(a) },
  // 11 · "Muita música": perto da banda, refletores varrendo, notas
  { de: M.igreja - 0.11, cam: (a) => camEntre(a, M.igreja - 0.11, M.muita2, [1.45, 860, 560], [1.45, 1080, 560], Easing.inOut(Easing.quad)), cena: (a) => cenaPalco(a) },
  // 12 · "muita mão levantada": a plateia de costas; as mãos sobem em onda
  { de: M.muita2 - 0.06, cam: (a) => camEntre(a, M.muita2 - 0.06, M.e4b, [1.3, 900, 760], [1.36, 1020, 740]), cena: (a) => cenaPalco(a) },
  // 13 · "E Deus fecha os olhos": Jesus, grande à direita, cobre os olhos; as luzes do palco apagam uma a uma (laço aberto)
  { de: M.e4b - 0.07, cam: (a) => camEntre(a, M.e4b - 0.07, FIM, [1.0, 960, 540], [1.08, 1080, 520]), cena: (a) => cenaJesusFecha(a) },
];

export const APOIO_1: Ap[] = [
  { t: M.nao - 0.1, txt: "QUALQUER OFERTA? *NÃO.*" },
  { t: M.ta - 0.1, txt: "TÁ ESCRITO: *MALAQUIAS 1:10*" },
  { t: M.eu - 0.1, txt: "“EU NÃO *ACEITO* A OFERTA”" },
  { t: T.H2 - 0.05, txt: "TODA OFERTA *AGRADA*?" },
  { t: M.e - 0.1, txt: "É SÓ PÔR NO *ENVELOPE*?" },
  { t: E - 0.1, txt: "*ESQUECE.*" },
  { t: T.H3 - 0.05, txt: "4 OFERTAS QUE DEUS *RECUSA*" },
  { t: M.e3 - 0.08, txt: "A 1ª PODE ESTAR NO *TEU BOLSO*" },
  { t: T.H4 - 0.05, txt: "A 4ª: A MAIS *BONITA*" },
  { t: M.muita - 0.1, txt: "MUITA MÚSICA, MUITA *MÃO*" },
  { t: M.e4b - 0.1, txt: "E DEUS *FECHA OS OLHOS*" },
];
export const ACENDE_1: number[] = [];

export const SFX_1: { t: number; sfx: string; forca?: number }[] = [
  { t: 0.02, sfx: "whoosh", forca: 0.4 },
  { t: 0.5, sfx: "papel", forca: 0.4 },
  { t: 1.2, sfx: "whoosh", forca: 0.4 },
  { t: 1.5, sfx: "tum", forca: 0.35 },
  { t: 1.66, sfx: "pop", forca: 0.5 },
  { t: M.nao, sfx: "carimbo", forca: 1 },
  { t: M.ta - 0.1, sfx: "whoosh", forca: 0.35 },
  { t: M.malaquias, sfx: "carimbo", forca: 0.45 },
  { t: PEGA1, sfx: "papel", forca: 0.3 },
  { t: DEV0 + 0.1, sfx: "papel", forca: 0.3 },
  { t: M.aceito, sfx: "pop", forca: 0.3 },
  { t: T.H2 - 0.08, sfx: "whoosh", forca: 0.3 },
  { t: BAL0, sfx: "pop", forca: 0.35 },
  { t: M.toda, sfx: "brilho", forca: 0.3 },
  { t: M.por, sfx: "papel", forca: 0.4 },
  { t: PUXA0, sfx: "whoosh", forca: 0.4 },
  { t: PUXA1 + 0.05, sfx: "plim", forca: 0.3 },
  { t: SP, sfx: "whoosh", forca: 0.55 },
  { t: E, sfx: "carimbo", forca: 1 },
  { t: QUEDA + 0.25, sfx: "whoosh", forca: 0.25 },
  { t: CAI1, sfx: "papel", forca: 0.3 },
  { t: TC - 0.12, sfx: "whoosh", forca: 0.6 },
  { t: M.quatro, sfx: "papel", forca: 0.45 },
  { t: M.recusa, sfx: "carimbo", forca: 0.4 },
  { t: M.primeira, sfx: "brilho", forca: 0.4 },
  { t: VOO0, sfx: "whoosh", forca: 0.45 },
  { t: VOO1, sfx: "papel", forca: 0.35 },
  { t: M.bolso, sfx: "brilho", forca: 0.4 },
  { t: M.agora, sfx: "pop", forca: 0.3 },
  { t: FLASH - 0.2, sfx: "brilho", forca: 0.45 },
  ...SPOT_ON.map((t) => ({ t, sfx: "tum", forca: 0.38 })),
  { t: M.igreja, sfx: "aplauso", forca: 0.35 },
  { t: M.musica - 0.1, sfx: "coral", forca: 0.3 },
  { t: M.mao, sfx: "multidao", forca: 0.35 },
  { t: M.fecha, sfx: "vento", forca: 0.3 },
  ...SPOT_OFF.map((t) => ({ t, sfx: "tum", forca: 0.3 })),
];
