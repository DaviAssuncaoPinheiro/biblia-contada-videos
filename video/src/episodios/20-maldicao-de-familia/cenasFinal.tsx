// Ep. 20 — MÓDULO FINAL: a marca (M1–M4), a objeção (O1), o final (F1) e o LOOP. De T.M1 − 0,12 até DURACAO.
// Tudo ancorado na fala com w(). 1–2 coisas animando por vez. Golpes: "você." (M4, tese: carimbo PARA EM VOCÊ, clarão + tremor)
// e a martelada da SENTENÇA (O1, tremor leve). Eixo: o que prende à esquerda, a luz / o que liberta à direita.
//   m1   "Agora repara onde a corrente parou."  papel claro: árvore dos reis (Manassés → Amom → … → Josias); o selo "ONDE PARA ?"
//        sai do HUD e desce grande pro meio; a corrente desce do Amom e PARA no selo (o último elo abre e cai).
//   m2   "Não foi sorte. Foi um livro aberto."  o selo sobe pro topo (laço aberto até M4); trevo de 4 folhas no lugar do elo → X;
//        o trevo cai e uma Bíblia aberta brilha no lugar; a luz chega no Josias.
//   m3a  "E você tem mais que Josias:"  Josias (com o rolo) à esquerda; a ovelha de camiseta pipoca à direita com a Bíblia;
//        em "mais" uma cruz dourada sobe atrás dela; Josias olha espantado.
//   m3b  "Gálatas três diz…"  aurora dourada: a cruz VAZIA no monte à direita; a ovelha à esquerda com o grilhão; CarimboRef GL 3:13.
//   m3c  "…que Cristo se fez maldição por nós, na cruz."  o grilhão abre; a corrente é puxada pra dentro da cruz, fica dourada e se desfaz.
//   m4   "A corrente da tua família pode parar em você."  sala de dia: as correntes descem dos retratos e chegam na Bíblia da ovelha;
//        em "você." quebram nela; o selo do topo abre e vira o CARIMBO "PARA EM VOCÊ" (golpe da tese); o filhote olha pra cima, livre.
//   o1a  "Família influencia? Influencia."  mesa de jantar (avô, tia, pai, filhote, você); setas de influência de um pro outro.
//   o1b  "Mas influência não é sentença."  o martelo de juiz bate e carimba SENTENÇA (golpe); em "não é sentença" o carimbo é riscado.
//   f1a  "Manda esse vídeo pra quem…"  a ovelha manda (aviãozinho de papel) pra tia no sofá; o celular da tia apita.
//   f1b  "…vive dizendo: na minha família é tudo assim."  close na tia com o balão; ela abre o vídeo e a câmera entra no celular.
//   loop últimos 0,5 s = QUADRO 0 (CenaQuadro0 + CAM_QUADRO0 + PlacaQuadro0), tempo t = a − FIM (último quadro emenda no quadro 0).
import React from "react";
import { Easing } from "remotion";
import { T, w, ir, L, FPS, INICIO, QUADROS_EP20, tremor, Brilhos, CORRENTE, CORRENTE_S } from "./comum";
import type { Plano, Cam } from "./comum";
import { OvelhaFam, Sala20, Sofa20, Retrato20, Corrente20, Grilhao20, Hud20, HUD_POS, curva, mix } from "./elenco20";
import type { OvelhaFamProps, Papel } from "./elenco20";
import { CenaQuadro0, PlacaQuadro0, Q0, prendeQuadro0, puloQuadro0 } from "./quadro0";
import { Letreiro9, CarimboRef } from "../../curtos/09-portas/elenco_portas";
import { AviaoPapel } from "../../curtos/05-celular-na-cama/elenco_terceiro";
import { LivroGrande } from "../07-juizo-final/elenco";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import { JOSIAS2 } from "./elenco_item3";
import { MANASSES2, AMOM2 } from "./elenco_item2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Pergaminho2 } from "../../estilo/v2/ovelha2";
import { Ceu2, Sol2, Morro2, Nuvem2, Tufos } from "../../estilo/v2/cenario2";
import { arco } from "../../estilo/dinamica";
import {
  FundoPapel20, SeloCadeado20, CarimboVoce20, Medalhao20, EloPartido20, Trevo20, Risco20, XVermelho20, Cruz20, Martelo20, Mesa20, Prato20,
  SetaCurva20, Celular20, BalaoFala20, BibliaMao20, OURO_ELO,
} from "./elenco_final";
import type { Pt2 } from "./elenco_final";

// ------------------------------------------------------------------ utilidades
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const sai = Easing.out(Easing.cubic);
const io = Easing.inOut(Easing.cubic);
const entra = Easing.in(Easing.cubic);
const lin = (x: number) => x;
const back = (x: number, s = 1.8) => Easing.out(Easing.back(s))(c01(x));
/** pulso 0→1→0 entre t e t+d */
const bump = (a: number, t: number, d: number) => (a >= t && a < t + d ? Math.sin(((a - t) / d) * Math.PI) : 0);
/** respiração (escala vertical) */
const resp = (a: number, ph = 0) => 1 + 0.012 * Math.sin(a * 2.4 + ph);
const camT = (c: Cam, a: number, hits: number[], amp = 18): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [c[0], c[1] - dx / c[0], c[2] - dy / c[0]];
};
/** ponto da cena → ponto da tela (mesma conta da montagem, com o limite da câmera) */
const naTela = ([z, X, Y]: Cam, [x, y]: Pt2): Pt2 => {
  const cx = Math.min(Math.max(X, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(Y, 960 / z), 1920 - 960 / z);
  return [540 + (x - cx) * z, 960 + (y - cy) * z];
};
const comprimento = (pts: Pt2[]) => {
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return acc;
};
/** pedaço de uma linha de pontos entre os comprimentos s0 e s1 */
const trecho = (pts: Pt2[], s0: number, s1: number): Pt2[] => {
  const acc = comprimento(pts);
  const em = (s: number): Pt2 => {
    let i = 1;
    while (i < pts.length - 1 && acc[i] < s) i++;
    const t = c01((s - acc[i - 1]) / (acc[i] - acc[i - 1] || 1));
    return [lerp(pts[i - 1][0], pts[i][0], t), lerp(pts[i - 1][1], pts[i][1], t)];
  };
  const out: Pt2[] = [em(s0)];
  for (let i = 0; i < pts.length; i++) if (acc[i] > s0 && acc[i] < s1) out.push(pts[i]);
  out.push(em(s1));
  return out;
};

// ------------------------------------------------------------------ marcas na fala
const M = {
  agora: w("M1", "Agora"), repara: w("M1", "repara"), onde: w("M1", "onde"), corrente1: w("M1", "corrente"), parou: w("M1", "parou."),
  nao2: w("M2", "Não"), sorte: w("M2", "sorte."), foi2: w("M2", "Foi", 2), livro: w("M2", "livro"), aberto: w("M2", "aberto."),
  voce3: w("M3", "você"), mais: w("M3", "mais"), josias: w("M3", "Josias:"), galatas: w("M3", "Gálatas"), cristo: w("M3", "Cristo"), fez: w("M3", "fez"),
  maldicao: w("M3", "maldição"), nos: w("M3", "nós,"), cruz: w("M3", "cruz."),
  corrente4: w("M4", "corrente"), familia4: w("M4", "família"), pode: w("M4", "pode"), em: w("M4", "em"), voce4: w("M4", "você."),
  familiaO: w("O1", "Família"), infl1: w("O1", "influencia", 1), infl2: w("O1", "influencia", 2), mas: w("O1", "Mas"), infl3: w("O1", "influencia", 3),
  naoO: w("O1", "não"), sentenca: w("O1", "sentença."),
  manda: w("F1", "Manda"), quem: w("F1", "quem"), dizendo: w("F1", "dizendo:"), na: w("F1", "na"), tudo: w("F1", "tudo"), assim: w("F1", "assim."),
};
/** o "quadro seguinte" ao último do vídeo é o quadro 0 (a = 0) */
const FIM = QUADROS_EP20 / FPS - INICIO;
/** inícios dos planos */
const S = {
  m1: T.M1 - 0.12, m2: T.M2 - 0.1, m3a: T.M3 - 0.1, m3b: M.galatas - 0.15, m3c: M.cristo - 0.12, m4: T.M4 - 0.12,
  o1a: T.O1 - 0.15, o1b: M.mas - 0.1, f1a: T.F1 - 0.12, f1b: M.dizendo - 0.15, loop: FIM - 0.5,
};

// ================================================================== m1–m2 · a árvore dos reis: onde a corrente parou
const MAN: Pt2 = [285, 505], AMO: Pt2 = [715, 690], B: Pt2 = [560, 880], JOS: Pt2 = [300, 1080];
const MANASSES: Omit<Pessoa2Props, "id"> = { ...MANASSES2, expr: "firme" };
const AMOM: Omit<Pessoa2Props, "id"> = { ...AMOM2, expr: "firme" };
const JOSIAS: Omit<Pessoa2Props, "id"> = JOSIAS2;
const CAMINHO_REIS = curva([MAN, [505, 670], AMO, [680, 830], B], 10);
const ACC_REIS = comprimento(CAMINHO_REIS);
/** fração da corrente que já está desenhada até o Amom (índice 20 = AMO na curva) */
const K_AMO = ACC_REIS[20] / ACC_REIS[ACC_REIS.length - 1];
const kReis = (a: number) => (a < M.onde ? K_AMO : lerp(K_AMO, 1, ir(a, M.onde, M.parou, 0, 1, entra)));
const CAM_M1 = (a: number): Cam => [ir(a, S.m1, S.m2, 1.0, 1.03), 540, 960];
const C_M2 = M.livro - 0.12;
const CAM_M2 = (a: number): Cam =>
  a < C_M2 ? [ir(a, S.m2, C_M2, 1.03, 1.07), 540, ir(a, S.m2, C_M2, 960, 950)] : [ir(a, C_M2, C_M2 + 0.8, 1.07, 1.12, io), ir(a, C_M2, C_M2 + 0.8, 540, 545, io), ir(a, C_M2, C_M2 + 0.8, 950, 960, io)];

const cenaReis = (a: number) => {
  const k = kReis(a);
  const bate = bump(a, M.parou - 0.02, 0.35);
  const caiu = ir(a, M.parou, M.parou + 0.35, 0, 1, sai);
  // m2: trevo (sorte) → X → cai; Bíblia aberta no lugar
  const trevo = back((a - (M.sorte - 0.12)) / 0.35, 2.2);
  const xk = ir(a, M.sorte + 0.22, M.sorte + 0.55, 0, 1, lin);
  const queda = ir(a, M.foi2 - 0.05, M.foi2 + 0.45, 0, 1, entra);
  const abre = ir(a, M.livro - 0.08, M.aberto + 0.05, 0, 1, sai);
  const luz = ir(a, M.aberto - 0.1, M.aberto + 0.45, 0, 1);
  const josBrilho = 0.25 * ir(a, M.parou - 0.1, M.parou + 0.4, 0, 1) + 0.75 * luz;
  const tremeCorr = 3 * bate * Math.sin(a * 60);
  return (
    <g>
      <FundoPapel20 a={a} cx={540} cy={900} quente={0.4 * luz} />
      {/* fio fininho da árvore (de onde a corrente desce) */}
      <path d={`M${MAN[0]} ${MAN[1]} Q520 640 ${AMO[0]} ${AMO[1]} M${B[0]} ${B[1]} Q420 1010 ${JOS[0]} ${JOS[1]}`} stroke={L} strokeWidth={3} strokeDasharray="4 12" fill="none" opacity={0.35} strokeLinecap="round" />
      <g transform={`translate(0 ${f1(tremeCorr)})`}>
        <Corrente20 pts={CAMINHO_REIS} k={k} elo={34} brilho={0.55} a={a} seed={4} />
      </g>
      {/* o último elo abre e cai */}
      {a >= M.parou - 0.02 && (
        <g transform={`translate(${f1(B[0] + 22 * caiu)} ${f1(B[1] + 8 + 58 * caiu - 30 * Math.sin(Math.PI * caiu))}) rotate(${f1(20 + 70 * caiu)})`} opacity={1 - queda * 0.0}>
          <EloPartido20 elo={58} />
        </g>
      )}
      {bate > 0.01 && (
        <g stroke={L} strokeWidth={5} strokeLinecap="round" opacity={bate}>
          {[0, 1, 2, 3, 4].map((i) => { const g = (-150 + i * 30) * (Math.PI / 180); return <path key={i} d={`M${f1(B[0] + Math.cos(g) * 40)} ${f1(B[1] - 30 + Math.sin(g) * 40)} L${f1(B[0] + Math.cos(g) * 70)} ${f1(B[1] - 30 + Math.sin(g) * 70)}`} />; })}
        </g>
      )}
      {/* medalhões */}
      <g transform={`translate(${MAN[0]} ${MAN[1]})`}><Medalhao20 id="fnMd1" r={122} p={MANASSES} moldura="#7a6a80" sombrio={0.75} nome="MANASSÉS" a={a} /></g>
      <g transform={`translate(${AMO[0]} ${AMO[1]})`}><Medalhao20 id="fnMd2" r={112} p={AMOM} moldura="#8a7a80" sombrio={0.5} nome="AMOM" a={a} /></g>
      <g transform={`translate(${JOS[0]} ${JOS[1]}) scale(${f1(1 + 0.06 * bump(a, M.aberto + 0.15, 0.5))})`}>
        <Medalhao20 id="fnMd3" r={118} p={{ ...JOSIAS, expr: luz > 0.5 ? "sorri" : "calmo" }} moldura="#d9a441" brilho={josBrilho} nome="JOSIAS" a={a} />
      </g>
      {/* m2: trevo no lugar do elo */}
      {trevo > 0.001 && queda < 1 && (
        <g transform={`translate(${f1(B[0] - 60 * queda)} ${f1(B[1] - 10 + 520 * queda * queda)}) rotate(${f1(-90 * queda)}) scale(${f1(0.95 * trevo)})`} opacity={1 - c01((queda - 0.6) / 0.4)}>
          <Trevo20 />
          <XVermelho20 k={xk} r={92} sw={20} />
        </g>
      )}
      {/* m2: a Bíblia aberta brilhando no lugar */}
      {abre > 0.001 && (
        <g transform={`translate(${B[0]} ${f1(B[1] - 6 + 4 * Math.sin(a * 2))}) scale(${f1(0.55 + 0.45 * back(abre, 1.4))})`}>
          <LivroGrande w={270} h={170} abre={abre} brilho={0.3 + 0.7 * luz} linhas={6} />
        </g>
      )}
      {luz > 0.01 && (
        <g opacity={luz}>
          <path d={`M${B[0] - 40} ${B[1] + 80} Q420 1000 ${JOS[0] + 70} ${JOS[1] - 70}`} stroke="#ffd56a" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} filter="url(#bri2)" />
          <Brilhos a={a} pts={[[B[0] - 190, B[1] - 90, 20], [B[0] + 180, B[1] - 70, 18], [JOS[0] + 130, JOS[1] - 90, 16], [B[0] + 40, B[1] - 160, 14]]} />
        </g>
      )}
    </g>
  );
};
/** o selo "ONDE PARA ?" sai do HUD e desce grande até onde a corrente vai parar; em m2 sobe pro topo (laço aberto até M4) */
const TOPO: Pt2 = [540, 452];
const S_TOPO = 0.78;
const seloReis = (a: number) => {
  const bTela = naTela(CAM_M1(Math.min(a, S.m2)), B);
  const k1 = ir(a, M.agora - 0.02, M.repara + 0.4, 0, 1, io);
  const k2 = ir(a, S.m2 + 0.05, S.m2 + 0.55, 0, 1, io);
  let x = lerp(HUD_POS.cadeado[0], bTela[0] - 25, k1) + 130 * Math.sin(Math.PI * k1), y = lerp(HUD_POS.cadeado[1], bTela[1] - 15, k1);
  let r = lerp(-6, -366, k1), s = lerp(0.62, 1.12, k1);
  const bate = bump(a, M.parou - 0.02, 0.35);
  s *= 1 + 0.08 * bate;
  x = lerp(x, TOPO[0], k2); y = lerp(y, TOPO[1], k2); r = lerp(r, -364, k2); s = lerp(s, S_TOPO, k2);
  y += 6 * Math.sin(a * 2.2) * c01((a - M.repara - 0.4) / 0.3);
  const q = 10 * bate * Math.sin(a * 50);
  const rot = k1 >= 1 ? r + 3 * Math.sin(a * 2.6) : r;
  return (
    <g transform={`translate(${f1(x + q)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})`}>
      <SeloCadeado20 a={a} />
    </g>
  );
};
const hudReis = (a: number) => (
  <g>
    <Hud20 a={a} />
    {seloReis(a)}
  </g>
);

// ================================================================== m3a · você tem mais que Josias
const JOS3 = { x: 285, y: 1262, s: 1.28 };
const OV3 = { x: 728, y: 1268, s: 1.42 };
const cenaMais = (a: number) => {
  const pop = back((a - (M.voce3 - 0.12)) / 0.42, 1.9);
  const cruz = ir(a, M.mais - 0.08, M.mais + 0.6, 0, 1, sai);
  const espanto = a > M.josias - 0.12;
  const oyPop = (1 - pop) * 160;
  return (
    <g>
      <FundoPapel20 a={a} cx={OV3.x} cy={980} quente={0.3 + 0.5 * cruz} />
      <path d="M-200 1272 C200 1264 700 1276 1300 1268" stroke={L} strokeWidth={4} opacity={0.3} fill="none" />
      {/* a cruz dourada que sobe atrás da ovelha (o "mais") */}
      {cruz > 0.001 && (
        <g transform={`translate(${OV3.x} ${f1(1150 + 240 * (1 - cruz))})`} opacity={c01(cruz * 2)}>
          <g transform="scale(0.88)"><Cruz20 h={520} brilho={cruz} a={a} /></g>
        </g>
      )}
      {cruz > 0.5 && <Brilhos a={a} pts={[[OV3.x - 200, 760, 18], [OV3.x + 110, 700, 16], [OV3.x - 120, 600, 12]]} />}
      {/* Josias com o rolo do livro achado */}
      <g transform={`translate(${JOS3.x} ${JOS3.y}) scale(${JOS3.s} ${f1(JOS3.s * resp(a))})`} filter="url(#t2)">
        <Pessoa2 id="fnJ3" {...JOSIAS} expr={espanto ? "espanto" : "sorri"} vira={espanto ? 0.45 : 0.2} maoE={[-70, -170]} maoD={espanto ? [96, -226] : [66, -128]}
          objE={<g transform="translate(6 -20) rotate(-8)"><Pergaminho2 w={86} h={72} /></g>} piscar={pisca(a, 2)} />
      </g>
      {/* você (ovelha de camiseta) com a Bíblia */}
      {pop > 0.001 && (
        <g transform={`translate(${OV3.x} ${f1(OV3.y + oyPop)}) scale(${f1(OV3.s * (0.7 + 0.3 * pop))} ${f1(OV3.s * (0.7 + 0.3 * pop) * resp(a, 1))})`} filter="url(#t2)">
          <ellipse cx={0} cy={-120} rx={130} ry={110} fill="#ffe39a" opacity={0.25 + 0.5 * cruz} filter="url(#nev2)" />
          <OvelhaFam id="fnov3" papel="voce" expr={cruz > 0.4 ? "ri" : "feliz"} vira={-0.3} olhar={[-4, 0]} maoE={[-52, -104]} maoD={[52, -104]} piscar={pisca(a, 5)} />
          <g transform="translate(0 -96)"><BibliaMao20 s={0.72} a={a} /></g>
        </g>
      )}
    </g>
  );
};
const hudMais = (a: number) => <Letreiro9 a={a} de={M.mais - 0.04} linhas={["VOCÊ TEM MAIS"]} destaque="MAIS" y={455} tam={84} id="fnL3" />;

// ================================================================== m3b–m3c · a cruz vazia: a corrente é puxada e se desfaz
const CRUZ: Pt2 = [700, 948];
const OV4 = { x: 245, y: 1318, s: 1.3 };
const TORN4: Pt2 = [OV4.x + 32 * OV4.s, OV4.y - 14 * OV4.s];
/** caminho: tornozelo → chão → pé da cruz → sobe por dentro da cruz (escondido) */
const CAMINHO_CRUZ = curva([TORN4, [360, 1300], [470, 1250], [580, 1110], [CRUZ[0] - 8, CRUZ[1] - 10], [CRUZ[0], CRUZ[1] - 200], [CRUZ[0], CRUZ[1] - 520]], 10);
const ACC_CRUZ = comprimento(CAMINHO_CRUZ);
const L_CHAO = ACC_CRUZ[40];
const puxa = (a: number) => ir(a, M.fez - 0.05, M.nos + 0.1, 0, 1, io);
const cenaCruz = (a: number) => {
  const p = puxa(a);
  const solta = ir(a, M.cristo - 0.06, M.cristo + 0.28, 0, 1, sai);
  const ouro = ir(a, M.maldicao, M.nos + 0.05, 0, 1, lin);
  const some = ir(a, M.nos - 0.05, M.nos + 0.45, 0, 1, lin);
  const glow = ir(a, M.cruz - 0.15, M.cruz + 0.4, 0, 1) ;
  const s0 = p * L_CHAO;
  const pts = trecho(CAMINHO_CRUZ, s0, s0 + L_CHAO);
  const absorve = bump(a, M.fez + 0.1, M.nos - M.fez + 0.3);
  const fase = a < M.cristo - 0.1 ? 0 : a < M.nos - 0.05 ? 1 : 2;
  const ov: OvelhaFamProps = {
    expr: fase === 0 ? "medo" : fase === 1 ? "surpresa" : "ri",
    olhar: fase === 0 ? [3, 6] : [6, -3], vira: fase === 0 ? 0.15 : 0.45, orelha: fase === 0 ? 0.35 : 0, incl: fase === 0 ? 6 : -3,
    maoE: fase === 2 ? [-104, -150] : [-64, -84], maoD: fase === 2 ? [110, -150] : [72, -76],
    piscar: pisca(a, 8), reacao: fase === 1 && a < M.cristo + 0.6, passo: fase === 2 ? 0.25 : 0,
  };
  return (
    <g>
      <Ceu2 tipo="aurora" id="fnCe" />
      <g transform={`translate(${CRUZ[0]} 620)`}>
        <ellipse rx={420} ry={360} fill="#ffd79a" opacity={0.45 + 0.35 * glow} filter="url(#nev2)" />
      </g>
      <Sol2 x={CRUZ[0] + 10} y={640} r={74} halo={0.7 + 0.3 * glow} />
      <g transform={`translate(${CRUZ[0] + 10} 640) rotate(${f1(a * 5)})`} opacity={0.22 + 0.3 * glow}>
        {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -12 L900 -70 L900 70 L0 12 Z" fill="#fff3cf" />)}
      </g>
      <Nuvem2 x={170} y={500} s={1.1} cor="#fbe3cf" op={0.9} />
      <Nuvem2 x={930} y={430} s={0.9} cor="#fbe3cf" op={0.85} espelha />
      <Morro2 id="fnMo1" longe cor="#e3bfa0" d="M-200 990 C100 910 380 950 620 900 C820 860 1060 910 1300 890 L1300 1500 L-200 1500 Z" />
      <Morro2 id="fnMo2" cor="#c9a46e" d="M-200 1190 C120 1160 380 1090 560 990 C650 945 760 935 860 975 C1020 1040 1160 1080 1300 1100 L1300 2000 L-200 2000 Z" />
      {/* a corrente (atrás da cruz: some por dentro dela) */}
      {some < 1 && (
        <g opacity={1 - some}>
          <Corrente20 pts={pts} k={1} elo={30} brilho={(1 - ouro) * 0.7} a={a} seed={9} cor={mix(CORRENTE, OURO_ELO.cor, ouro)} corS={mix(CORRENTE_S, OURO_ELO.corS, ouro)} />
        </g>
      )}
      <g transform={`translate(${CRUZ[0]} ${CRUZ[1]})`}><Cruz20 h={500} brilho={0.35 + 0.65 * glow + 0.4 * absorve} a={a} /></g>
      {absorve > 0.01 && <ellipse cx={CRUZ[0]} cy={CRUZ[1] - 20} rx={120} ry={60} fill="#ffe7a8" opacity={0.8 * absorve} filter="url(#nev2)" />}
      <Morro2 id="fnMo3" cor="#b8925c" d="M-200 1336 C200 1300 600 1318 1300 1296 L1300 2400 L-200 2400 Z" />
      <Tufos pts={[[90, 1330], [470, 1318, 0.8], [880, 1304], [620, 1090, 0.7]]} />
      {/* a ovelha (você) */}
      <g transform={`translate(${OV4.x} ${OV4.y}) scale(${OV4.s} ${f1(OV4.s * resp(a, 2))})`} filter="url(#t2)">
        <OvelhaFam id="fnov4" papel="voce" {...ov} />
      </g>
      {solta < 1 && (
        <g transform={`translate(${f1(TORN4[0])} ${f1(TORN4[1] + 30 * solta * solta)})`} opacity={1 - solta}>
          <Grilhao20 fecha={1 - solta} s={0.95} brilho={0.6 * (1 - solta)} a={a} />
        </g>
      )}
      {some > 0.05 && some < 1 && <g opacity={Math.sin(Math.PI * some)}><Brilhos a={a} pts={[[CRUZ[0] - 60, CRUZ[1] - 120, 22], [CRUZ[0] + 70, CRUZ[1] - 220, 18], [CRUZ[0] - 20, CRUZ[1] - 330, 16], [520, 1160, 14], [610, 1060, 16]]} cor="#fff1b8" /></g>}
      {glow > 0.3 && <Brilhos a={a} pts={[[CRUZ[0] - 200, 430, 16], [CRUZ[0] + 170, 470, 18], [CRUZ[0] - 120, 300, 12]]} />}
    </g>
  );
};
const camCruzA = (a: number, de: number, ate: number): Cam => [ir(a, de, ate, 1.0, 1.03), 540, 960];
const camCruzB = (a: number, de: number, ate: number): Cam => {
  const k = ir(a, de, M.nos + 0.2, 0, 1, io), k2 = ir(a, M.cruz - 0.2, ate, 0, 1, io);
  return [lerp(1.1, 1.16, k) + 0.06 * k2, lerp(470, 530, k) + 60 * k2, lerp(1060, 1030, k) - 110 * k2];
};
const hudCruz = (a: number) => <CarimboRef a={a} de={M.galatas} txt="GL 3:13" x={275} y={470} s={1.3} rot={-6} />;

// ================================================================== m4 · a corrente da tua família pode parar em você
const OV5 = { x: 520, y: 1322, s: 1.5 };
const BIB5: Pt2 = [OV5.x - 6, OV5.y - 112 * OV5.s];
const FIL5 = { x: 770, y: 1326, s: 1.0 };
const RET5: { papel: Papel; x: number; y: number; w: number; h: number; torto: number; oval?: boolean }[] = [
  { papel: "bisavo", x: 125, y: 650, w: 170, h: 214, torto: -4, oval: true },
  { papel: "avo", x: 298, y: 610, w: 180, h: 224, torto: 3 },
  { papel: "pai", x: 466, y: 668, w: 170, h: 214, torto: -2 },
];
const caminhoRet = (i: number): Pt2[] => {
  const r = RET5[i];
  const sx = r.x, sy = r.y + r.h / 2 - 4;
  const fim: Pt2 = [BIB5[0] - 70 + i * 8, BIB5[1] - 6 + i * 10];
  const meio: Pt2 = [lerp(sx, fim[0], 0.45) - 50 + i * 30, lerp(sy, fim[1], 0.55) + 60 - i * 20];
  return curva([[sx, sy], [sx + 10, sy + 120], meio, fim], 10);
};
const cenaVoce = (a: number) => {
  const quebra = ir(a, M.voce4 - 0.02, M.voce4 + 0.55, 0, 1, sai);
  const sumir = ir(a, M.voce4 + 0.45, M.voce4 + 0.95, 0, 1, lin);
  const tensao = a >= M.pode - 0.05 && a < M.voce4 ? c01((a - M.pode) / 0.6) : 0;
  const bib = ir(a, M.pode - 0.1, M.voce4, 0, 1) * (1 - 0.3 * c01((a - M.voce4 - 0.6) / 0.5));
  const livre = a > M.voce4 + 0.2;
  const clarao = a >= M.voce4 ? ir(a, M.voce4, M.voce4 + 0.18, 0.55, 0, lin) : 0;
  const ergue = ir(a, M.pode - 0.12, M.pode + 0.3, 0, 1, sai);
  const ov: OvelhaFamProps = {
    expr: a < M.corrente4 + 0.2 ? "feliz" : a < M.pode - 0.1 ? "surpresa" : livre ? "ri" : "firme",
    vira: -0.3, olhar: livre ? [-2, -2] : [-5, -2], incl: livre ? -4 : 0,
    maoE: [lerp(-52, -48, ergue), lerp(-104, -124, ergue)], maoD: [lerp(52, 44, ergue), lerp(-104, -124, ergue)], piscar: pisca(a, 3),
  };
  const fil: OvelhaFamProps = {
    expr: livre ? "ri" : a > M.familia4 - 0.1 ? "medo" : "feliz",
    vira: livre ? -0.5 : -0.35, olhar: livre ? [-4, -7] : [-6, 2], orelha: livre ? 0 : c01((a - M.familia4) / 0.4) * 0.5,
    maoE: livre ? [-96, -150] : [-40, -100], maoD: livre ? [96, -150] : [40, -100], reacao: !livre && a > M.familia4, piscar: pisca(a, 7), incl: livre ? -8 : 0,
  };
  const pulo = livre ? 26 * bump(a, M.voce4 + 0.2, 0.45) : 0;
  const bibY = BIB5[1] - 30 * ergue;
  return (
    <g>
      <Sala20 a={a} hora={1} chao={1300} janela={[880, 640]} id="fnS5" />
      {RET5.map((r, i) => (
        <g key={i} transform={`translate(${r.x} ${r.y})`}>
          <Retrato20 a={a} id={`fnr5${i}`} papel={r.papel} w={r.w} h={r.h} torto={r.torto} oval={r.oval} expr="feliz" />
        </g>
      ))}
      {/* as correntes dos retratos até a Bíblia */}
      {sumir < 1 && (
        <g opacity={1 - sumir}>
          {[0, 1, 2].map((i) => {
            const k = ir(a, M.corrente4 - 0.15 + i * 0.2, M.familia4 + 0.25 + i * 0.12, 0, 1, sai);
            const tr = 4 * tensao * Math.sin(a * 47 + i * 2);
            return (
              <g key={i} transform={`translate(${f1(tr)} 0)`}>
                <Corrente20 pts={caminhoRet(i)} k={k} elo={30} brilho={0.45} a={a} seed={11 + i} quebra={0.9} abre={quebra} />
              </g>
            );
          })}
        </g>
      )}
      {/* a ovelha (você) com a Bíblia (o brilho fica atrás dela, pra não cobrir o rosto) */}
      <ellipse cx={BIB5[0]} cy={bibY - 40} rx={240} ry={200} fill="#ffe39a" opacity={0.15 + 0.7 * bib} filter="url(#nev2)" />
      <g transform={`translate(${OV5.x} ${OV5.y}) scale(${OV5.s} ${f1(OV5.s * resp(a, 1))})`} filter="url(#t2)">
        <OvelhaFam id="fnov5" papel="voce" {...ov} />
      </g>
      <g transform={`translate(${BIB5[0]} ${f1(bibY)})`}><BibliaMao20 a={a} s={1.0} /></g>
      {quebra > 0.02 && quebra < 1 && (
        <g stroke="#fff2b8" strokeWidth={7} strokeLinecap="round" opacity={1 - quebra}>
          {Array.from({ length: 8 }, (_, i) => { const g = (i * 45 + 10) * (Math.PI / 180), r0 = 70 + 80 * quebra; return <path key={i} d={`M${f1(BIB5[0] + Math.cos(g) * r0)} ${f1(bibY + Math.sin(g) * r0)} l${f1(Math.cos(g) * 50)} ${f1(Math.sin(g) * 50)}`} />; })}
        </g>
      )}
      {/* o filhote do lado (livre) */}
      <g transform={`translate(${FIL5.x} ${f1(FIL5.y - pulo)}) scale(${FIL5.s} ${f1(FIL5.s * resp(a, 3))})`} filter="url(#t2)">
        <OvelhaFam id="fnfi5" papel="filhote" {...fil} />
      </g>
      {livre && <Brilhos a={a} pts={[[FIL5.x - 20, FIL5.y - 360, 16], [BIB5[0] + 120, bibY - 120, 18], [BIB5[0] - 150, bibY - 60, 14]]} />}
      {clarao > 0.001 && <rect x={-400} y={-400} width={1880} height={2720} fill="#fffaf0" opacity={clarao} />}
    </g>
  );
};
const C_M4 = M.pode - 0.12;
const camVoce = (a: number, de: number, ate: number): Cam => {
  const c: Cam = a < C_M4 ? [ir(a, de, C_M4, 1.0, 1.03), 540, ir(a, de, C_M4, 960, 975)] : [ir(a, C_M4, C_M4 + 0.7, 1.03, 1.12, io), ir(a, C_M4, C_M4 + 0.7, 540, 580, io), ir(a, C_M4, C_M4 + 0.7, 975, 1062, io)];
  return camT(c, a, [M.voce4 + 0.01], 24);
};
const hudVoce = (a: number) => {
  const ent = back((a - (S.m4 + 0.08)) / 0.4, 1.6);
  const abre = ir(a, M.em - 0.06, M.voce4 - 0.04, 0, 1, sai);
  const vib = a >= M.em - 0.06 && a < M.voce4 - 0.1 ? 5 * Math.sin(a * 64) : 0;
  const k = (a - (M.voce4 - 0.14)) / 0.5;
  return (
    <g>
      {k < 0.28 && ent > 0.001 && (
        <g transform={`translate(${f1(TOPO[0] + vib)} ${f1(TOPO[1] + 5 * Math.sin(a * 2.2))}) rotate(${f1(-4 + 3 * Math.sin(a * 2.6))}) scale(${f1(S_TOPO * ent * (1 + 0.15 * c01(k / 0.28)))})`} opacity={1 - c01(k / 0.28)}>
          <SeloCadeado20 a={a} abre={abre} />
        </g>
      )}
      {k > 0 && <g transform={`translate(540 488) rotate(-7) scale(0.96)`}><CarimboVoce20 k={k} /></g>}
    </g>
  );
};

// ================================================================== o1 · a mesa de jantar: influência ≠ sentença
type Lugar = { papel: Papel; x: number; s: number; ph: number };
const MESA_Y = 1150, SENT_Y = 1210;
const LUGARES: Lugar[] = [
  { papel: "avo", x: 150, s: 0.84, ph: 0 },
  { papel: "tia", x: 318, s: 0.84, ph: 1.1 },
  { papel: "pai", x: 486, s: 0.86, ph: 2.3 },
  { papel: "filhote", x: 640, s: 0.62, ph: 0.6 },
  { papel: "voce", x: 788, s: 0.84, ph: 1.7 },
];
/** topo da cabeça de quem está sentado (pra setas e olhares) */
const cabeca = (i: number): Pt2 => [LUGARES[i].x, SENT_Y - (300 - 18) * LUGARES[i].s];
const SETAS: { de: number; ate: number; t: number; alt: number }[] = [
  { de: 0, ate: 2, t: 0, alt: 130 },
  { de: 2, ate: 3, t: 0.22, alt: 90 },
  { de: 1, ate: 4, t: 0.44, alt: 190 },
];
const martelada = M.infl3 + 0.12;
const cenaMesa = (a: number) => {
  const flinch = a >= martelada && a < M.sentenca + 0.1;
  const alivio = a >= M.sentenca + 0.05;
  const pulso = bump(a, M.infl2 - 0.05, 0.5);
  const setaOp = 1 - ir(a, M.mas, M.mas + 0.4, 0, 0.55, lin);
  return (
    <g>
      <Sala20 a={a} hora={1} chao={1330} janela={[880, 560]} id="fnS6" />
      {/* luminária pendurada sobre a mesa */}
      <path d="M520 -100 L520 520" stroke={L} strokeWidth={4} />
      <path d="M440 590 C440 540 470 520 520 520 C570 520 600 540 600 590 Z" fill="#e7a04a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={520} cy={820} rx={420} ry={260} fill="#ffe6a6" opacity={0.25} filter="url(#nev2)" />
      {LUGARES.map((l, i) => {
        const alvo = SETAS.find((s) => s.ate === i);
        const olhaFonte = alvo && a > M.infl1 + alvo.t + 0.2 && a < M.mas;
        const fonteX = alvo ? LUGARES[alvo.de].x : l.x;
        const copia = (l.papel === "filhote" || l.papel === "pai") && a > M.infl1 + (l.papel === "pai" ? 0.25 : 0.55) && a < M.mas + 0.2;
        const ov: OvelhaFamProps = {
          sentada: true,
          expr: flinch ? "medo" : alivio ? "ri" : a < M.familiaO ? "feliz" : l.papel === "tia" ? "fala" : "feliz",
          boca: l.papel === "tia" && !flinch && !alivio ? 0.5 + 0.5 * Math.sin(a * 20) : undefined,
          vira: olhaFonte ? (fonteX < l.x ? -0.5 : 0.5) : flinch ? 0 : (l.x < 470 ? 0.25 : -0.25),
          olhar: flinch ? [0, -7] : olhaFonte ? [fonteX < l.x ? -6 : 6, -2] : [0, 2],
          reacao: flinch && a < martelada + 0.7, orelha: flinch ? 0.4 : 0,
          maoE: alivio ? [-90, -140] : [-50, -92], maoD: copia ? [62, -150] : alivio ? [90, -140] : [50, -92],
          piscar: pisca(a, i * 3), incl: alivio ? 5 * Math.sin(a * 6 + l.ph) : 0,
        };
        return (
          <g key={i} transform={`translate(${l.x} ${f1(SENT_Y - (flinch ? 8 * bump(a, martelada, 0.3) : 0))}) scale(${l.s} ${f1(l.s * resp(a, l.ph))})`} filter="url(#t2)">
            <OvelhaFam id={`fnm${i}`} papel={l.papel} {...ov} objD={copia ? <g transform="rotate(-20)"><path d="M0 0 L0 -60 M-10 -60 L-10 -82 M0 -60 L0 -84 M10 -60 L10 -82" stroke={L} strokeWidth={5} strokeLinecap="round" /><path d="M0 0 L0 -60" stroke="#c9ccd4" strokeWidth={2.5} /></g> : undefined} />
          </g>
        );
      })}
      <Mesa20 x0={60} x1={960} y={MESA_Y} />
      {[150, 318, 486, 640, 788].map((x, i) => <g key={i} transform={`translate(${x} ${MESA_Y - 4})`}><Prato20 s={i === 3 ? 0.75 : 0.9} cor={["#e7a04a", "#d9634e", "#7fb069", "#e7a04a", "#d9634e"][i]} /></g>)}
      {/* setas de influência (um pro outro) */}
      {SETAS.map((s, i) => {
        const k = ir(a, M.infl1 + s.t - 0.05, M.infl1 + s.t + 0.4, 0, 1, sai);
        const [x0, y0] = cabeca(s.de), [x1, y1] = cabeca(s.ate);
        return (
          <g key={i} transform={`translate(0 ${f1(-6 * pulso)})`}>
            <SetaCurva20 p0={[x0 + 20, y0 - 30]} p1={[x1 - 10, y1 - 34]} alt={s.alt} k={k} sw={12 + 4 * pulso} op={setaOp} />
          </g>
        );
      })}
    </g>
  );
};
const camMesaA = (a: number, de: number, ate: number): Cam => [ir(a, de, ate, 1.2, 1.25), 520, ir(a, de, ate, 1040, 1030)];
const camMesaB = (a: number, de: number, ate: number): Cam => camT([ir(a, de, ate, 1.3, 1.34), 500, ir(a, de, ate, 1010, 1000)], a, [martelada + 0.01], 16);
const hudMesaA = (a: number) => <Letreiro9 a={a} de={M.infl2 - 0.04} linhas={["INFLUÊNCIA"]} destaque="INFLUÊNCIA" y={468} tam={92} id="fnL6" />;
/** martelo de juiz (HUD): entra levantado, bate e carimba SENTENÇA; em "não é sentença" o carimbo é riscado */
const SENT: Pt2 = [455, 600];
const hudMesaB = (a: number) => {
  const ent = ir(a, S.o1b + 0.05, martelada - 0.24, 0, 1, sai);
  const desce = ir(a, martelada - 0.14, martelada, 0, 1, entra);
  const quica = a >= martelada ? 14 * Math.exp(-(a - martelada) * 9) * Math.sin((a - martelada) * 28) : 0;
  const vai = ir(a, M.naoO - 0.25, M.naoO + 0.2, 0, 1, entra);
  const rot = lerp(58, 0, desce) + Math.max(0, quica) + 70 * vai;
  const tx = SENT[0] + 40 + 420 * (1 - ent) + 380 * vai, ty = SENT[1] - 169 - 220 * (1 - ent) - 300 * vai;
  const risco = ir(a, M.naoO - 0.02, M.sentenca + 0.08, 0, 1, io);
  const apaga = ir(a, M.sentenca + 0.3, M.sentenca + 0.8, 0, 1);
  return (
    <g>
      <g opacity={1 - 0.45 * apaga}>
        <CarimboRef a={a} de={martelada} txt="SENTENÇA" x={SENT[0]} y={SENT[1]} s={1.6} rot={-6} />
        <Risco20 x0={SENT[0] - 270} y0={SENT[1] + 70} x1={SENT[0] + 270} y1={SENT[1] - 80} k={risco} sw={26} />
      </g>
      {ent > 0.001 && vai < 1 && (
        <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot)} 283 0) scale(1.35)`} opacity={1 - c01((vai - 0.7) / 0.3)}>
          <Martelo20 />
        </g>
      )}
      {a >= martelada && a < martelada + 0.3 && (
        <g stroke={L} strokeWidth={6} strokeLinecap="round" opacity={1 - (a - martelada) / 0.3}>
          {[-1, 1].map((l) => <path key={l} d={`M${SENT[0] + 40 + l * 90} ${SENT[1] - 70} l${l * 50} -30 M${SENT[0] + 40 + l * 100} ${SENT[1] - 40} l${l * 60} 0`} />)}
        </g>
      )}
    </g>
  );
};

// ================================================================== f1 · manda o vídeo pra tia (aviãozinho) — e ela abre
const SOFA6 = { x: 330, y: 1320, w: 540 };
const TIA6 = { x: 330, y: 1232, s: 1.12 };
const OV6 = { x: 742, y: 1322, s: 1.36 };
/** celular da tia: mão direita, do lado do rosto (sem cobrir os olhos) — coords locais da ovelha */
const MAO_TIA: Pt2 = [98, -74];
const CEL_TIA: Pt2 = [TIA6.x + (MAO_TIA[0] + 4) * TIA6.s, TIA6.y + (MAO_TIA[1] - 36) * TIA6.s];
const CEL_VOCE: Pt2 = [OV6.x + (-58 + 2) * OV6.s, OV6.y + (-112 - 44) * OV6.s];
const AV_DE = M.manda + 0.1, AV_ATE = M.quem - 0.04;
const APITA = AV_ATE + 0.02;
const ABRE_VIDEO = M.assim + 0.28;
/** tela do celular da tia: azul → notificação → o próprio quadro 0 (o vídeo) */
const TelaTia: React.FC<{ a: number }> = ({ a }) => {
  const notif = back((a - APITA) / 0.3, 2);
  const video = ir(a, ABRE_VIDEO, ABRE_VIDEO + 0.25, 0, 1, sai);
  return (
    <g>
      <rect x={-40} y={-60} width={80} height={120} fill="#bfe3f2" />
      {[-34, -16, 2, 20].map((y) => <rect key={y} x={-22} y={y} width={44} height={10} rx={5} fill="#ffffff" opacity={0.8} />)}
      {notif > 0.001 && video < 1 && (
        <g transform={`translate(0 -30) scale(${f1(notif)})`}>
          <rect x={-26} y={-16} width={52} height={32} rx={8} fill="#ffffff" stroke={L} strokeWidth={2} />
          <rect x={-22} y={-12} width={20} height={24} rx={4} fill="#3a2550" />
          <path d="M-15 -5 L-8 0 L-15 5 Z" fill="#ffffff" />
          <rect x={2} y={-8} width={18} height={5} rx={2.5} fill={L} opacity={0.6} />
          <rect x={2} y={1} width={12} height={5} rx={2.5} fill={L} opacity={0.35} />
          <circle cx={24} cy={-14} r={7} fill="#e0573f" stroke={L} strokeWidth={1.6} />
        </g>
      )}
      {video > 0.001 && (
        <g opacity={video}>
          <rect x={-40} y={-60} width={80} height={120} fill="#2a2340" />
          <g transform={`translate(${f1(-540 * 0.054)} ${f1(-960 * 0.054)}) scale(0.054)`}>
            <CenaQuadro0 a={a - ABRE_VIDEO} prende={0.95} pulo={0} id="fnTq" />
          </g>
        </g>
      )}
    </g>
  );
};
const cenaSofa = (a: number) => {
  const tap = bump(a, M.manda - 0.12, 0.3);
  const envia = a >= AV_DE;
  const k = c01((a - AV_DE) / (AV_ATE - AV_DE));
  const [px, py, pang] = arco(a, AV_DE, AV_ATE, [CEL_VOCE[0] - 20, CEL_VOCE[1] - 20], [CEL_TIA[0] + 20, CEL_TIA[1] - 20], 230, io);
  const apita = a >= APITA && a < APITA + 0.9;
  const vib = apita ? 6 * Math.sin(a * 70) * (1 - (a - APITA) / 0.9) : 0;
  const fala = a >= M.na - 0.05 && a < M.assim + 0.5;
  const tapTia = bump(a, ABRE_VIDEO - 0.15, 0.3);
  const vendo = a >= ABRE_VIDEO;
  const tia: OvelhaFamProps = {
    sentada: true,
    expr: vendo ? "surpresa" : fala ? "fala" : a >= APITA ? (a < S.f1b ? "surpresa" : "firme") : "feliz",
    boca: fala ? 0.5 + 0.5 * Math.sin(a * 21) : undefined,
    vira: fala ? 0.35 : 0.1, olhar: fala ? [5, -3] : [2, 6], incl: fala && a > M.tudo - 0.1 ? 7 * Math.sin((a - M.tudo) * 9) : 0,
    maoD: MAO_TIA, maoE: tapTia > 0 ? [lerp(-50, 20, tapTia), lerp(-90, -150, tapTia)] : fala ? [-104, -150] : [-50, -90],
    piscar: pisca(a, 4), reacao: apita && a < APITA + 0.5,
    objD: (
      <g transform={`translate(4 -36) rotate(${f1(6 + vib)})`}>
        <Celular20 id="fnCT" w={64} h={116} brilho={apita ? 0.8 : vendo ? 0.6 : 0} tela={<TelaTia a={a} />} />
      </g>
    ),
  };
  const ov: OvelhaFamProps = {
    expr: a < M.manda - 0.1 ? "feliz" : "ri", vira: -0.35, olhar: envia && k < 1 ? [-6, -4] : [-5, 2], piscar: pisca(a, 9),
    maoE: [-58, -112], maoD: tap > 0 ? [lerp(56, -20, tap), lerp(-80, -130, tap)] : [62, -76],
    objE: (
      <g transform="translate(2 -44) rotate(8)">
        <Celular20 id="fnCV" w={64} h={116} brilho={0.4 * tap} tela={<g><rect x={-40} y={-60} width={80} height={120} fill="#2a2340" /><path d="M-12 -14 L14 0 L-12 14 Z" fill="#ffffff" /></g>} />
      </g>
    ),
  };
  return (
    <g>
      <Sala20 a={a} hora={1} chao={1320} janela={[860, 600]} id="fnS7" />
      <g transform={`translate(560 560)`}>
        <Retrato20 a={a} id="fnr7" papel="avo" w={150} h={186} torto={2} expr="feliz" />
      </g>
      <g transform={`translate(${SOFA6.x} ${SOFA6.y})`}><Sofa20 parte="fundo" w={SOFA6.w} cor="#8a6aa0" corS="#76598c" /></g>
      <g transform={`translate(${TIA6.x} ${TIA6.y}) scale(${TIA6.s} ${f1(TIA6.s * resp(a, 2))})`} filter="url(#t2)">
        <OvelhaFam id="fntia" papel="tia" {...tia} />
      </g>
      <g transform={`translate(${SOFA6.x} ${SOFA6.y})`}><Sofa20 parte="frente" w={SOFA6.w} cor="#8a6aa0" corS="#76598c" /></g>
      {/* ondinhas do celular apitando */}
      {apita && (
        <g transform={`translate(${f1(CEL_TIA[0])} ${f1(CEL_TIA[1])})`} stroke="#e0573f" strokeWidth={6} fill="none" strokeLinecap="round">
          {[0, 1].map((i) => {
            const t = ((a - APITA) * 2.2 + i * 0.5) % 1;
            return <g key={i} opacity={1 - t}>{[-1, 1].map((l) => <path key={l} d={`M${l * (52 + 40 * t)} -36 Q${l * (70 + 48 * t)} 0 ${l * (52 + 40 * t)} 36`} />)}</g>;
          })}
        </g>
      )}
      {/* a ovelha (você) manda */}
      <g transform={`translate(${OV6.x} ${OV6.y}) scale(${OV6.s} ${f1(OV6.s * resp(a, 1))})`} filter="url(#t2)">
        <OvelhaFam id="fnov7" papel="voce" {...ov} />
      </g>
      {envia && k < 1 && (
        <g transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(pang + 18)}) scale(${f1(lerp(0.7, 0.42, k))})`} opacity={1 - c01((k - 0.88) / 0.12)}>
          <AviaoPapel rastro a={a} />
        </g>
      )}
    </g>
  );
};
const camSofaA = (a: number, de: number, ate: number): Cam => [ir(a, de, ate, 1.0, 1.04), ir(a, de, ate, 540, 520), 1000];
const camSofaB = (a: number, de: number, ate: number): Cam => {
  const base: Cam = [ir(a, de, ABRE_VIDEO, 1.42, 1.5), ir(a, de, ABRE_VIDEO, 380, 372), ir(a, de, ABRE_VIDEO, 1060, 1070)];
  const k = ir(a, ABRE_VIDEO - 0.05, ate, 0, 1, entra);
  return [lerp(base[0], 4.6, k), lerp(base[1], CEL_TIA[0], k), lerp(base[2], CEL_TIA[1], k)];
};
const hudSofaB = (a: number) => {
  const k = back((a - (M.na - 0.1)) / 0.34, 1.8) * (1 - ir(a, ABRE_VIDEO - 0.1, ABRE_VIDEO + 0.15, 0, 1, lin));
  return (
    <g transform={`translate(520 ${f1(560 + 4 * Math.sin(a * 2.4))}) rotate(-2)`}>
      <BalaoFala20 w={690} h={236} cauda={[-120, 300]} linhas={["NA MINHA FAMÍLIA", "É TUDO ASSIM"]} tam={70} k={k} destaque="É TUDO ASSIM" />
    </g>
  );
};

// ================================================================== LOOP · últimos 0,5 s = QUADRO 0
// tempo do loop t = a − FIM: vai de −0,5 a −1/30 no último quadro; o quadro 0 do vídeo é t = 0 (mesmas curvas prendeQuadro0/puloQuadro0).
const cenaLoop = (a: number) => {
  const t = a - FIM;
  const prende = t < -0.1 ? ir(t, -0.5, -0.1, 0.6, prendeQuadro0(-0.1), io) : prendeQuadro0(t);
  const assombra = ir(t, -0.5, -0.22, 0.45, 1, lin);
  const susto = ir(t, -0.3, -0.16, 0, 1, lin);
  return <CenaQuadro0 a={t} prende={prende} assombra={assombra} susto={susto} pulo={puloQuadro0(t)} id="fnq0L" />;
};
const hudLoop = (a: number) => <PlacaQuadro0 a={a - FIM} de={-0.46} />;
const camLoop = (): Cam => [Q0.cam.z0, Q0.cam.x, Q0.cam.y];

// ================================================================== planos
export const PLANOS_FINAL: Plano[] = [
  // m1 · "Agora repara onde a corrente parou." — o selo desce do HUD; a corrente desce e para nele
  { de: S.m1, xfade: 0.25, cam: (a) => CAM_M1(a), cena: cenaReis, hud: hudReis },
  // m2 · "Não foi sorte. Foi um livro aberto." — trevo riscado; a Bíblia aberta no lugar do elo
  { de: S.m2, flash: false, cam: (a) => CAM_M2(a), cena: cenaReis, hud: seloReis },
  // m3a · "E você tem mais que Josias:" — a cruz dourada sobe atrás da ovelha
  { de: S.m3a, xfade: 0.25, cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.05), 540, ir(a, de, ate, 1000, 1010)], cena: cenaMais, hud: hudMais },
  // m3b · "Gálatas três diz…" — a cruz vazia na aurora; GL 3:13
  { de: S.m3b, xfade: 0.25, cam: camCruzA, cena: cenaCruz, hud: hudCruz },
  // m3c · "…que Cristo se fez maldição por nós, na cruz." — a corrente é puxada pra cruz e se desfaz
  { de: S.m3c, flash: false, cam: camCruzB, cena: cenaCruz, hud: hudCruz },
  // m4 · "A corrente da tua família pode parar em você." — GOLPE: PARA EM VOCÊ
  { de: S.m4, xfade: 0.22, cam: camVoce, cena: cenaVoce, hud: hudVoce },
  // o1a · "Família influencia? Influencia." — setas na mesa
  { de: S.o1a, xfade: 0.25, cam: camMesaA, cena: cenaMesa, hud: hudMesaA },
  // o1b · "Mas influência não é sentença." — martelo + carimbo SENTENÇA riscado
  { de: S.o1b, flash: false, cam: camMesaB, cena: cenaMesa, hud: hudMesaB },
  // f1a · "Manda esse vídeo pra quem…" — aviãozinho até o celular da tia
  { de: S.f1a, xfade: 0.25, cam: camSofaA, cena: cenaSofa },
  // f1b · "…vive dizendo: na minha família é tudo assim." — balão; ela abre o vídeo; a câmera entra no celular
  { de: S.f1b, flash: false, cam: camSofaB, cena: cenaSofa, hud: hudSofaB },
  // loop · últimos 0,5 s = QUADRO 0
  { de: S.loop, xfade: 0.15, cam: camLoop, cena: cenaLoop, hud: hudLoop },
];

// ================================================================== som
export const SFX_FINAL: { t: number; sfx: string; forca?: number }[] = [
  { t: M.agora + 0.02, sfx: "whoosh", forca: 0.4 },
  { t: M.parou, sfx: "baque", forca: 0.55 },
  { t: M.sorte - 0.1, sfx: "pop", forca: 0.4 },
  { t: M.livro, sfx: "brilho", forca: 0.5 },
  { t: M.voce3 - 0.08, sfx: "pop", forca: 0.4 },
  { t: M.mais, sfx: "coral", forca: 0.35 },
  { t: M.galatas, sfx: "carimbo", forca: 0.6 },
  { t: M.fez, sfx: "whoosh", forca: 0.45 },
  { t: M.nos, sfx: "brilho", forca: 0.5 },
  { t: M.cruz, sfx: "coral", forca: 0.45 },
  { t: M.pode, sfx: "tum", forca: 0.4 },
  { t: M.voce4, sfx: "carimbo", forca: 1 },
  { t: M.infl1, sfx: "pop", forca: 0.35 },
  { t: martelada, sfx: "baque", forca: 0.8 },
  { t: M.naoO, sfx: "papel", forca: 0.5 },
  { t: AV_DE, sfx: "whoosh", forca: 0.5 },
  { t: APITA, sfx: "sino", forca: 0.4 },
  { t: M.na - 0.1, sfx: "pop", forca: 0.3 },
  { t: ABRE_VIDEO, sfx: "whoosh", forca: 0.35 },
];
