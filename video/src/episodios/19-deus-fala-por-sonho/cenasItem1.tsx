// Ep. 19 — MÓDULO ITEM 1 ("Um: da tua cabeça."), de T.I1a − 0,12 até T.Q1 − 0,17. Roteiro de cor 2: quarto QUENTE e bagunçado, abajur aceso, comédia.
//   p1 "Um: da tua cabeça."        a nuvem CABEÇA do Hud19 acende sozinha em "Um:"; em "cabeça" a CÔMODA brota da cabeça da ovelha (mola) e leva o gorro junto
//   p2 "Eclesiastes cinco:"        close na cabeça-cômoda; gavetas chacoalham de tão cheias; Carimbo "EC 5:3" em "Eclesiastes"
//   p3 "da muita ocupação vêm…"    (mesmo plano, câmera recua) as 3 gavetas estouram em "ocupação", tarefas/agenda/99+ voam
//   p4 "Viu vídeo de cobra…"       ovelha na cama com o celular na cara; em "cobra" a cobra da tela dá o bote e os olhos arregalam
//   p5 "Brigou com alguém?"        briga com outra ovelha: as duas se inclinam, 💢 e nuvens de raiva, bufo
//   p6 "Comeu pizza meia-noite?"   pizza gigante na cama, o queijo estica em "pizza"; relógio 00:00 pisca em "meia-noite"
//   p7 "A cabeça passa tudo…"      ovelha dormindo, as gavetas abrem e cospem cobra/pizza/💢/celular num balão de sonho: o sonho maluco
//   p8 "Isso não é aviso."         placa AVISO; em "aviso" risco + carimbo NÃO É AVISO (GOLPE: tremor + hit-stop + clarão)
//   p9 "É gaveta bagunçada."       a gaveta do meio transborda (meia, pizza, cobra de brinquedo…), ovelha ri sem graça, coçando a cabeça
// ids SVG com prefixo "i1". Tudo ancorado na fala (w/T).
import React from "react";
import { Easing } from "remotion";
import { T, w, ir, pk, L } from "./comum";
import type { Plano, Pt } from "./comum";
import { tremor, congela, arco } from "../../estilo/dinamica";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
import { Carimbo } from "../../estilo/tintaPapel";
import { OvelhaPijama, Quarto19, Cama19, CriadoMudo19, NuvemSonho19, Cobra19, Hud19 } from "./elenco19";
import { NuvemRaiva, Bufo } from "../../curtos/09-portas/elenco_itens12";
import {
  OvelhaGaveta, GAV, FatiaPizza, FiosQueijo, CelularCobra, PlacaAviso, CarimboGrande, Relogio00, Bagunca, Tarefa, Badge99, Meia, BolaPapel, MarcaRaivaP,
} from "./elenco_item1";
import type { GavetaCfg } from "./elenco_item1";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const f1 = (n: number) => n.toFixed(1);
const fr = (v: number) => v - Math.floor(v);
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const lin = (x: number) => x;
const mola = (a: number, t: number, d = 0.4, k = 2.2) => (a < t ? 0 : Easing.out(Easing.back(k))(c01((a - t) / d)));
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** piscada (~0,1 s a cada ~2,4 s) */
const pisca = (a: number, k = 0) => fr(a * 0.42 + k * 0.37) < 0.045;
const at = (x: number, y: number, s: number, el: React.ReactNode, rot = 0) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})`}>{el}</g>;

// ------------------------------------------------------------------ marcas na fala
const M = {
  um: w("I1a", "Um:"), tua: w("I1a", "tua"), cabeca: w("I1a", "cabeça."),
  ecl: w("I1b", "Eclesiastes"), cinco: w("I1b", "cinco:"), muita: w("I1b", "muita"), ocup: w("I1b", "ocupação"), sonhos: w("I1b", "sonhos."),
  cobra: w("I1c", "cobra"), dormir: w("I1c", "dormir?"), brigou: w("I1c", "Brigou"), alguem: w("I1c", "alguém?"), comeu: w("I1c", "Comeu"), pizza: w("I1c", "pizza"), meia: w("I1c", "meia-noite?"),
  cab2: w("I1d", "cabeça"), passa: w("I1d", "passa"), tudo: w("I1d", "tudo"), novo: w("I1d", "novo"), noite: w("I1d", "noite."), isso: w("I1d", "Isso"), aviso: w("I1d", "aviso."), gaveta: w("I1d", "gaveta"), bagun: w("I1d", "bagunçada."),
};
const S1 = T.I1a - 0.12, S2 = M.ecl - 0.1, S3 = M.ocup - 0.3, S4 = T.I1c - 0.12, S5 = M.brigou - 0.12, S6 = M.comeu - 0.12, S7 = T.I1d - 0.12, S8 = M.isso - 0.1, S9 = M.gaveta - 0.22;
const FIM = T.Q1 - 0.17;
/** golpe principal do item: "aviso" (carimbo NÃO É AVISO) */
const HIT = M.aviso;

// ------------------------------------------------------------------ quarto quente (abajur aceso, laranja) + cama + criado-mudo + bagunça
const CAMA = { x: 470, y: 1180, w: 620 };
type OpQ = { cm?: number; cob?: number; naCama?: React.ReactNode; frente?: React.ReactNode; bagunca?: boolean; id: string; cama?: boolean };
const QuartoQuente: React.FC<{ a: number } & OpQ> = ({ a, cm = 905, cob = 0.75, naCama, frente, bagunca = true, id, cama = true }) => {
  const s = 0.95, cy = 1440;
  const abajur: [number, number] = [cm - 50 * s, cy - 418 * s];
  return (
    <g>
      <Quarto19 a={a} luz={1} chao={1420} janela={cm > 540 ? [250, 640] : [820, 640]} abajur={abajur} id={`${id}q`} />
      {/* parede esquenta: laranja por cima do azul */}
      <rect x={-400} y={-400} width={1880} height={2720} fill="#d9773a" opacity={0.34} />
      <defs>
        <radialGradient id={`${id}gl`}><stop offset="0" stopColor="#ffe2a0" stopOpacity={0.7} /><stop offset="0.5" stopColor="#ffc56a" stopOpacity={0.22} /><stop offset="1" stopColor="#ffc56a" stopOpacity={0} /></radialGradient>
      </defs>
      <circle cx={abajur[0]} cy={abajur[1]} r={640} fill={`url(#${id}gl)`} />
      {bagunca && <Bagunca x={470} y={1560} />}
      <g filter="url(#t2)">
        <CriadoMudo19 x={cm} y={cy} s={s} luz={1} />
        {cama && <Cama19 x={CAMA.x} y={CAMA.y} w={CAMA.w} cobertor={cob}>{naCama}</Cama19>}
      </g>
      {frente}
    </g>
  );
};

// ================================================================== OVELHA COM A CABEÇA-CÔMODA (p1–p3, p9)
const OV = { x: 470, y: 1250, s: 1.45 };
/** ponto local da ovelha → cena */
const pOv = (lx: number, ly: number, o = OV): Pt => [o.x + lx * o.s, o.y + ly * o.s];
/** y local (da ovelha) do meio da gaveta i com o gaveteiro todo fora */
const yGav = (i: number) => -196 + (GAV.gav[i][0] + GAV.gav[i][1]) / 2;
const brota = (a: number) => (a < M.cabeca - 0.04 ? 0 : mola(a, M.cabeca - 0.04, 0.42, 2.6));

// ---------- p1: "Um: da tua cabeça."
const cenaP1 = (a: number) => {
  const sa = brota(a);
  const olhaCima = ir(a, M.tua - 0.1, M.tua + 0.15, 0, 1);
  const susto = a >= M.cabeca - 0.08;
  return (
    <QuartoQuente a={a} id="i1p1" naCama={
      <g transform={`translate(${OV.x} ${OV.y}) scale(${OV.s})`} filter="url(#t2)">
        <OvelhaGaveta a={a} id="i1o1" sai={sa} gavs={[{ abre: 0 }, { abre: 0 }, { abre: 0 }]} pulo={0.45 * bump(a, M.cabeca + 0.3, 0.2, 0.35)} gorroBal={10 * Math.sin((a - M.cabeca) * 9) * Math.exp(-2.5 * Math.max(0, a - M.cabeca)) * (susto ? 1 : 0)}
          expr={susto ? "surpresa" : "feliz"} piscar={!susto && pisca(a)} olhar={[0, -7 * olhaCima]} reacao={susto && a < M.cabeca + 0.8}
          maoE={[-60, -84]} maoD={[60, -84]} />
      </g>
    } />
  );
};
// ---------- p2/p3: close na cabeça-cômoda; gavetas cheias chacoalham; em "ocupação" estouram
const ABRE = [M.ocup - 0.04, M.ocup + 0.16, M.ocup + 0.36];
const gavsCheias = (a: number): GavetaCfg[] => [
  { abre: 0.14 + 0.86 * mola(a, ABRE[0], 0.3), treme: a < ABRE[0] ? 1 : 0.4, itens: [{ k: "agenda", x: -40, rot: -12, sobe: 56 }, { k: "tarefa", x: 6, rot: 6, sobe: 64 }, { k: "99", x: 46, rot: 10, sobe: 78 }] },
  { abre: 0.1 + 0.9 * mola(a, ABRE[1], 0.3), treme: a < ABRE[1] ? 1 : 0.4, itens: [{ k: "check", x: -34, rot: 10, sobe: 54 }, { k: "tarefa", x: 30, rot: -8, sobe: 60 }] },
  { abre: 0.08 + 0.92 * mola(a, ABRE[2], 0.3), treme: a < ABRE[2] ? 1 : 0.4, itens: [{ k: "agenda", x: -30, rot: 8, sobe: 50 }, { k: "bola", x: 34, rot: 0, sobe: 40 }] },
];
/** folhas que voam das gavetas ao estourar (cena) */
const FOLHAS: { g: number; dx: number; h: number; dt: number; rot: number; k: "tarefa" | "agenda" | "99" }[] = [
  { g: 0, dx: -260, h: 190, dt: 0.02, rot: -200, k: "tarefa" }, { g: 0, dx: 230, h: 230, dt: 0.06, rot: 260, k: "agenda" },
  { g: 1, dx: -300, h: 140, dt: 0.02, rot: 220, k: "99" }, { g: 1, dx: 280, h: 160, dt: 0.05, rot: -240, k: "tarefa" },
  { g: 2, dx: -250, h: 110, dt: 0.03, rot: 180, k: "agenda" }, { g: 2, dx: 300, h: 120, dt: 0.06, rot: -160, k: "tarefa" },
];
const Folhas: React.FC<{ a: number }> = ({ a }) => (
  <g filter="url(#t2)">
    {FOLHAS.map((f, i) => {
      const t0 = ABRE[f.g] + f.dt, t1 = t0 + 1.1;
      if (a < t0 || a > t1 + 0.05) return null;
      const p0 = pOv(0, yGav(f.g) - 30);
      const [x, y] = arco(a, t0, t1, p0, [p0[0] + f.dx, p0[1] + 300], f.h * 0.45 + 30, sai);
      const u = c01((a - t0) / (t1 - t0));
      return <g key={i} opacity={1 - c01((u - 0.8) / 0.2)}>{at(x, y, 1.45, f.k === "99" ? <Badge99 /> : <Tarefa topo={f.k === "agenda" ? "#e0453a" : undefined} />, f.rot * u)}</g>;
    })}
  </g>
);
const cenaP23 = (a: number) => {
  const cheio = a >= ABRE[0] - 0.08;
  return (
    <QuartoQuente a={a} id="i1p2" naCama={
      <g transform={`translate(${OV.x} ${OV.y}) scale(${OV.s})`} filter="url(#t2)">
        <OvelhaGaveta a={a} id="i1o2" sai={1} gavs={gavsCheias(a)}
          expr={cheio ? "medo" : "surpresa"} suor={cheio ? c01((a - ABRE[0]) / 0.4) : 0} piscar={pisca(a, 2)} olhar={[0, -7]} reacao={cheio && a < ABRE[0] + 0.9}
          incl={cheio ? -3 * Math.sin((a - ABRE[0]) * 3) : 0} maoE={cheio ? [-96, -150] : [-60, -84]} maoD={cheio ? [96, -150] : [60, -84]} />
      </g>
    } frente={<Folhas a={a} />} />
  );
};
/** câmera p2 → p3 contínua: entra devagar até 1,62 e, depois da explosão das gavetas, recua para 1,3 */
const Z2 = [1.5, 1.62, 1.32] as const;
const C2: [Pt, Pt] = [[600, 840], [560, 900]];
const camP2: Plano["cam"] = (a) => [ir(a, S2, S3, Z2[0], Z2[1], lin), C2[0][0], C2[0][1]];
const camP3: Plano["cam"] = (a, de, ate) => {
  const k = ir(a, de + 0.1, ate, 0, 1, io);
  return [Z2[1] + (Z2[2] - Z2[1]) * k, C2[0][0] + (C2[1][0] - C2[0][0]) * k, C2[0][1] + (C2[1][1] - C2[0][1]) * k];
};
const carimboEC = <g transform="translate(695 820) scale(1.4)"><Carimbo texto="EC 5:3" de={Math.round(M.ecl * 30)} x={0} y={0} /></g>;

// ================================================================== p4 — celular com vídeo de cobra
const OV4 = { x: 420, y: 1250, s: 1.45 };
const CEL4: Pt = [690, 920];
const cenaP4 = (a: number) => {
  const assusta = a >= M.cobra - 0.1;
  const bote = mola(a, M.cobra - 0.02, 0.3, 1.6) * (1 - 0.3 * c01((a - M.cobra - 0.9) / 0.5));
  const recua = assusta ? sai(c01((a - M.cobra + 0.1) / 0.15)) : 0;
  const maoD: Pt = [(CEL4[0] - 95 - OV4.x) / OV4.s, (CEL4[1] + 190 - OV4.y) / OV4.s];
  return (
    <QuartoQuente a={a} id="i1p4" cob={0.92} naCama={
      <g transform={`translate(${OV4.x} ${f1(OV4.y + 6 * recua)}) scale(${OV4.s})`} filter="url(#t2)">
        <OvelhaPijama id="i1o4" sentada expr={assusta ? "medo" : "surpresa"} vira={0.45} olhar={[8, -1]} incl={-6 * recua}
          suor={assusta ? c01((a - M.cobra) / 0.5) : 0} reacao={assusta} piscar={!assusta && pisca(a, 1)} maoD={maoD} maoE={[-60, -84]} />
      </g>
    } frente={
      <g>
        {/* luz azulada da tela no rosto */}
        <defs><radialGradient id="i1g4"><stop offset="0" stopColor="#d6ecff" stopOpacity={0.5} /><stop offset="1" stopColor="#d6ecff" stopOpacity={0} /></radialGradient></defs>
        <circle cx={CEL4[0] - 120} cy={CEL4[1] + 20} r={300} fill="url(#i1g4)" opacity={0.6 + 0.4 * bump(a, M.cobra, 0.05, 0.4)} />
        <g transform={`translate(${CEL4[0]} ${CEL4[1]}) rotate(-7) scale(1.15)`} filter="url(#t2)">
          <CelularCobra a={a} id="i1c4" bote={bote} prog={ir(a, S4, S5, 0.25, 0.6, lin)} />
        </g>
      </g>
    } />
  );
};

// ================================================================== p5 — briga com outra ovelha
const cenaP5 = (a: number) => {
  const encara = ir(a, M.brigou - 0.1, M.brigou + 0.12, 0, 1, sai);
  const bufa = bump(a, M.alguem + 0.05, 0.06, 0.4);
  const yP = 1330;
  return (
    <QuartoQuente a={a} id="i1p5" cama={false} frente={
      <g>
        <g filter="url(#t2)">
          <g transform={`translate(${f1(300 + 40 * encara)} ${yP}) scale(1.5)`}>
            <OvelhaPijama id="i1o5a" expr="firme" vira={0.75} incl={10 * encara + 4 * bufa} olhar={[6, 0]} piscar={pisca(a, 3)} maoE={[-70, -62]} maoD={[96, -120 - 20 * bufa]} />
          </g>
          <g transform={`translate(${f1(690 - 40 * encara)} ${yP}) scale(1.5)`}>
            <Ovelha2 id="i1o5b" expr="firme" vira={-0.75} incl={-10 * encara - 4 * bufa} olhar={[-6, 0]} piscar={pisca(a, 5)} maoE={[-96, -126 - 20 * bufa]} maoD={[70, -62]} />
          </g>
        </g>
        {at(330, 700, 0.95, <NuvemRaiva a={a} k={pk(a, M.brigou - 0.02, 0.35)} id="i1nr1" />)}
        {at(690, 690, 0.95, <NuvemRaiva a={a + 0.7} k={pk(a, M.brigou + 0.1, 0.35)} id="i1nr2" />)}
        {pk(a, M.alguem - 0.05, 0.3) > 0.01 && (
          <g filter="url(#t2)">
            {at(425, 900, pk(a, M.alguem - 0.05, 0.3) * (1 + 0.08 * Math.sin(a * 9)), <MarcaRaivaP />, -12)}
            {at(600, 890, pk(a, M.alguem + 0.05, 0.3) * (1 + 0.08 * Math.sin(a * 9 + 1)), <MarcaRaivaP />, 12)}
          </g>
        )}
        {at(470, 1040, 1, <Bufo a={a} t={M.alguem + 0.04} dir={-100} s={1.4} />)}
        {at(580, 1040, 1, <Bufo a={a} t={M.alguem + 0.1} dir={-80} s={1.4} />)}
      </g>
    } />
  );
};

// ================================================================== p6 — pizza gigante à meia-noite
const OV6 = { x: 410, y: 1250, s: 1.45 };
const BOCA6: Pt = [OV6.x + 14, OV6.y - 148 * OV6.s];
const ANG6 = 74; // graus: a casca fica à direita, um pouco pra cima
const cenaP6 = (a: number) => {
  const morde = bump(a, M.comeu + 0.05, 0.12, 0.25);
  const puxa = ir(a, M.pizza - 0.04, M.meia + 0.4, 0, 1, sai);
  const dir: Pt = [Math.sin((ANG6 * Math.PI) / 180), -Math.cos((ANG6 * Math.PI) / 180)];
  const d = -14 * morde + 65 * puxa;
  const ponta: Pt = [BOCA6[0] + 18 + dir[0] * d, BOCA6[1] + 6 + dir[1] * d];
  const mordida = a >= M.comeu + 0.12 ? 1 : 0;
  const sob: Pt = [-dir[1], dir[0]]; // perpendicular, pra baixo da fatia
  const pega = (t: number, o: number): Pt => [ponta[0] + dir[0] * t + sob[0] * o, ponta[1] + dir[1] * t + sob[1] * o];
  const loc = (p: Pt, dx = 0, dy = 0): Pt => [(p[0] - OV6.x) / OV6.s + dx, (p[1] - OV6.y) / OV6.s + dy];
  const kRel = pk(a, M.meia - 0.05, 0.3);
  return (
    <QuartoQuente a={a} id="i1p6" cm={150} cob={0.8} naCama={
      <g transform={`translate(${OV6.x} ${OV6.y}) scale(${OV6.s})`} filter="url(#t2)">
        <OvelhaPijama id="i1o6" sentada expr={puxa > 0.05 ? "feliz" : "fala"} boca={puxa > 0.05 ? undefined : 0.6 + 0.4 * Math.sin(a * 20)} piscar={puxa > 0.05 || pisca(a, 4)} vira={0.25} incl={-5 * morde + 4 * puxa}
          maoE={loc(pega(70, 70))} maoD={loc(pega(170, 80))} />
      </g>
    } frente={
      <g>
        <FiosQueijo de={[BOCA6[0] + 8, BOCA6[1] + 8]} ate={ponta} k={puxa} />
        <g transform={`translate(${f1(ponta[0])} ${f1(ponta[1])}) rotate(${ANG6}) scale(1)`} filter="url(#t2)"><FatiaPizza w={220} h={270} mordida={mordida} /></g>
        {/* relógio 00:00 no criado-mudo (pisca e pula em "meia-noite") */}
        <g transform={`translate(205 ${f1(1150 - 30 * bump(a, M.meia + 0.05, 0.08, 0.3))}) scale(${f1(1 + 0.25 * kRel - 0.25 * c01((a - M.meia - 0.4) / 0.3))})`} filter="url(#t2)"><Relogio00 a={a} /></g>
      </g>
    } />
  );
};

// ================================================================== p7/p8 — dormindo: as gavetas cospem tudo e vira o sonho maluco
const OV7 = { x: 470, y: 1320, s: 1.45 };
const ROT7 = -12;
const NUV: { x: number; y: number; rx: number; ry: number } = { x: 420, y: 680, rx: 310, ry: 190 };
/** ponto local da ovelha deitada (com a rotação) → cena */
const pOv7 = (lx: number, ly: number): Pt => {
  const r = (ROT7 * Math.PI) / 180;
  return [OV7.x + OV7.s * (lx * Math.cos(r) - ly * Math.sin(r)), OV7.y + OV7.s * (lx * Math.sin(r) + ly * Math.cos(r))];
};
const ABRE7 = M.cab2 + 0.05;
const COSPE = M.passa - 0.04;
type Voo = { k: "cobra" | "pizza" | "raiva" | "cel"; g: number; dt: number; ate: Pt; h: number };
const VOOS: Voo[] = [
  { k: "cobra", g: 0, dt: 0, ate: [-110, 40], h: 120 },
  { k: "pizza", g: 1, dt: 0.12, ate: [10, -10], h: 160 },
  { k: "raiva", g: 2, dt: 0.22, ate: [160, -60], h: 200 },
  { k: "cel", g: 0, dt: 0.32, ate: [40, -120], h: 150 },
];
const POUSA = COSPE + 0.32 + 0.55; // o último item chega
const iconeVoo = (k: Voo["k"], a: number) =>
  k === "cobra" ? <g transform="translate(0 50) scale(0.3)"><Cobra19 a={a} s={1} /></g>
    : k === "pizza" ? <g transform="rotate(200) scale(0.36)"><FatiaPizza /></g>
      : k === "raiva" ? <MarcaRaivaP />
        : <g transform="scale(0.36)"><rect x={-100} y={-180} width={200} height={360} rx={28} fill="#2e2230" stroke={L} strokeWidth={12} /><rect x={-80} y={-150} width={160} height={300} rx={14} fill="#bfe3ff" /><g transform="translate(70 -160) scale(2)"><Badge99 /></g></g>;
/** conteúdo do sonho maluco (dentro da nuvem, centro 0,0): a cobra comendo pizza e brigando com uma ovelha, celular 99+ */
const SonhoMaluco: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  const b = 0.25 + 0.12 * Math.sin(a * 6);
  const hx = (70 + 190 * b) * 0.62 - 150, hy = (-300 + 90 * b) * 0.62 + 170;
  return (
    <g>
      <rect x={-500} y={-400} width={1000} height={800} fill="#f6cfa8" />
      {/* redemoinho de sonho */}
      <g transform={`rotate(${f1(a * 40)})`} opacity={0.35}>
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`rotate(${i * 60})`} d="M0 0 C60 -40 140 -30 220 -120" stroke="#f0a77c" strokeWidth={34} fill="none" strokeLinecap="round" />)}
      </g>
      <g opacity={k} transform={`scale(${f1(0.6 + 0.4 * k)})`} filter="url(#t2)">
        {/* ovelha brava gritando com a cobra */}
        <g transform={`translate(170 ${f1(200 + 6 * Math.sin(a * 8))}) scale(0.62)`}>
          <Ovelha2 id="i1o7b" expr="fala" boca={0.5 + 0.5 * Math.sin(a * 22)} vira={-0.7} incl={-8} olhar={[-6, 0]} maoE={[-110, -150 + 20 * Math.sin(a * 10)]} maoD={[70, -62]} />
        </g>
        {at(250, -50, 0.75 * (1 + 0.1 * Math.sin(a * 9)), <MarcaRaivaP />, 10)}
        {/* cobra comendo pizza */}
        <g transform="translate(-150 170) scale(0.62)"><Cobra19 a={a} bote={b} s={1} lingua={false} /></g>
        <g transform={`translate(${f1(hx + 46)} ${f1(hy + 8)}) rotate(${f1(250 + 8 * Math.sin(a * 6))}) scale(0.3)`}><FatiaPizza mordida={1} /></g>
        {/* celular 99+ voando em volta */}
        <g transform={`translate(${f1(-30 + 40 * Math.sin(a * 2.2))} ${f1(-120 + 14 * Math.sin(a * 4))}) rotate(${f1(14 * Math.sin(a * 3))}) scale(0.34)`}>
          <rect x={-100} y={-180} width={200} height={360} rx={28} fill="#2e2230" stroke={L} strokeWidth={12} /><rect x={-80} y={-150} width={160} height={300} rx={14} fill="#bfe3ff" />
          <g transform="translate(80 -170) scale(2.2)"><Badge99 /></g>
        </g>
        {/* rabiscos de bagunça */}
        <path d={`M-260 -40 q20 -30 40 0 t40 0 M200 120 q16 -24 32 0 t32 0`} stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
    </g>
  );
};
const cenaDorme = (a0: number) => {
  // hit-stop do golpe (o sonho congela 5 quadros no "aviso")
  const a = congela(a0, [HIT], 5);
  const gavs: GavetaCfg[] = [0, 1, 2].map((i) => ({
    abre: mola(a, ABRE7 + i * 0.08, 0.3), treme: a < COSPE + 0.5 ? 0.8 : 0.2,
    itens: [{ k: "tarefa", x: -36, rot: -10, sobe: 40 }, { k: i === 1 ? "meia" : "bola", x: 34, rot: 12, sobe: 34 }],
  }));
  const kN = pk(a, COSPE + 0.1, 0.45);
  const kS = c01((a - POUSA + 0.15) / 0.3);
  const caudaN = pOv7(-10, -440);
  return (
    <QuartoQuente a={a} id="i1p7" cob={0.88} naCama={
      <g transform={`translate(${OV7.x} ${OV7.y}) scale(${OV7.s}) rotate(${ROT7})`} filter="url(#t2)">
        <OvelhaGaveta a={a} id="i1o7" sai={1} gavs={gavs} expr="doce" piscar maoE={[-50, -70]} maoD={[50, -70]} />
      </g>
    } frente={
      <g>
        {/* Zzz */}
        <g fill="#fffaf0" stroke={L} strokeWidth={3} fontFamily="Londrina Solid, sans-serif" opacity={1 - kN}>
          {[0, 1, 2].map((i) => { const t = fr(a * 0.6 + i / 3); return <text key={i} x={f1(690 + 50 * t)} y={f1(1000 - 140 * t)} opacity={Math.sin(t * Math.PI)} fontSize={44 + 16 * i} paintOrder="stroke">z</text>; })}
        </g>
        <NuvemSonho19 x={NUV.x} y={NUV.y} rx={NUV.rx} ry={NUV.ry} k={kN} cauda={caudaN} cor="#f6cfa8" tom="#ffb37a" id="i1nv7">
          <SonhoMaluco a={a} k={kS} />
        </NuvemSonho19>
        {/* itens voando das gavetas até o balão */}
        {VOOS.map((v, i) => {
          const t0 = COSPE + v.dt, t1 = t0 + 0.55;
          if (a < t0 || a > t1) return null;
          const p0 = pOv7(0, yGav(v.g) - 10);
          const [x, y, ang] = arco(a, t0, t1, p0, [NUV.x + v.ate[0], NUV.y + v.ate[1]], v.h, io);
          const u = c01((a - t0) / 0.55);
          return <g key={i} filter="url(#t2)">{at(x, y, 1.5 * (1 - 0.5 * c01((u - 0.7) / 0.3)), iconeVoo(v.k, a), ang * 0.3)}</g>;
        })}
      </g>
    } />
  );
};
const camP7: Plano["cam"] = (a) => {
  const k = ir(a, COSPE - 0.05, M.noite, 0, 1, io);
  return [1.05 + 0.25 * k, 470 - 40 * k, 980 - 220 * k];
};
const camP8: Plano["cam"] = (a, de, ate) => {
  const [dx, dy] = tremor(a, [HIT], 22, 0.45);
  const z = ir(a, de, ate, 1.3, 1.36, lin);
  return [z, 430 - dx / z, 760 - dy / z];
};
/** placa AVISO + risco + carimbo NÃO É AVISO (hud) */
const hudAviso = (a: number) => {
  const kP = pk(a, M.isso - 0.02, 0.32);
  const risco = ir(a, HIT - 0.06, HIT + 0.06, 0, 1, sai);
  const [tx, ty] = tremor(a, [HIT], 10, 0.4);
  const clarao = 0.4 * bump(a, HIT, 0.02, 0.25);
  return (
    <g>
      {kP > 0.001 && (
        <g transform={`translate(${f1(430 + tx)} ${f1(990 + ty)}) rotate(${f1(-3 + 4 * bump(a, HIT, 0.02, 0.5))}) scale(${f1(0.88 * kP)})`} filter="url(#t2)">
          <PlacaAviso />
          {risco > 0.01 && <path d={`M-190 60 L${f1(-190 + 440 * risco)} ${f1(60 - 80 * risco)}`} stroke={"#c8392b"} strokeWidth={22} strokeLinecap="round" />}
        </g>
      )}
      <g transform={`translate(${f1(450 + tx)} ${f1(1195 + ty)})`}><CarimboGrande a={a} de={HIT + 0.04} linhas={["NÃO É AVISO"]} tam={82} rot={-7} /></g>
      {clarao > 0.01 && <rect x={0} y={0} width={1080} height={1920} fill="#fff4d6" opacity={clarao} />}
    </g>
  );
};

// ================================================================== p9 — "É gaveta bagunçada.": a gaveta do meio transborda, ovelha ri sem graça
const OV9 = { x: 470, y: 1250, s: 1.3 };
const ABRE9 = M.gaveta + 0.02;
const CAI9: { k: "meia" | "bola" | "pizza" | "tarefa"; dx: number; dt: number; rot: number }[] = [
  { k: "meia", dx: -230, dt: 0, rot: -260 }, { k: "pizza", dx: 220, dt: 0.1, rot: 200 }, { k: "bola", dx: -120, dt: 0.2, rot: 120 }, { k: "tarefa", dx: 260, dt: 0.28, rot: -180 },
];
const cenaP9 = (a: number) => {
  const ab = mola(a, ABRE9, 0.32, 2.4);
  const ri = a >= M.bagun - 0.1;
  const gavs: GavetaCfg[] = [
    { abre: 0.06, treme: 0.5 },
    { abre: ab, treme: 0.6, itens: [{ k: "meia", x: -50, rot: -30, sobe: 64 }, { k: "cobra", x: 4, rot: 0, sobe: 42 }, { k: "pizza", x: 50, rot: 20, sobe: 74 }, { k: "99", x: -10, rot: -8, sobe: 96 }, { k: "bola", x: 60, rot: 0, sobe: 36 }] },
    { abre: 0.08, treme: 0.5 },
  ];
  const pg = pOv(0, yGav(1) - 40, OV9);
  return (
    <QuartoQuente a={a} id="i1p9" naCama={
      <g transform={`translate(${OV9.x} ${OV9.y}) scale(${OV9.s})`} filter="url(#t2)">
        <OvelhaGaveta a={a} id="i1o9" sai={1} gavs={gavs} expr={ri ? "ri" : "surpresa"} suor={ri ? c01((a - M.bagun) / 0.4) : 0} piscar={!ri && pisca(a, 6)}
          olhar={ri ? [-5, 0] : [0, -7]} vira={ri ? -0.25 : 0} incl={ri ? 6 + 2 * Math.sin(a * 6) : 0} maoE={ri ? [-46, -216] : [-60, -84]} maoD={[60, -84]} />
      </g>
    } frente={
      <g filter="url(#t2)">
        {CAI9.map((c, i) => {
          const t0 = M.bagun - 0.05 + c.dt, t1 = t0 + 0.6;
          if (a < t0) return null;
          const [x, y] = arco(Math.min(a, t1), t0, t1, pg, [pg[0] + c.dx, CAMA.y + 30], 90, (u) => u * u * 0.4 + u * 0.6);
          const u = c01((a - t0) / 0.6);
          const el = c.k === "meia" ? <Meia /> : c.k === "bola" ? <BolaPapel r={20} /> : c.k === "tarefa" ? <Tarefa /> : <g transform="rotate(180) scale(0.3) translate(0 125)"><FatiaPizza /></g>;
          return <g key={i}>{at(x, y, 1.3, el, c.rot * u)}</g>;
        })}
      </g>
    } />
  );
};

// ================================================================== PLANOS
const hud = (a: number) => <Hud19 a={a} />;
export const PLANOS_ITEM1: Plano[] = [
  // p1 — "Um: da tua cabeça." (a nuvem CABEÇA do HUD acende sozinha em "Um:")
  { de: S1, xfade: 0.22, cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.1, lin), 470, ir(a, de, ate, 1000, 940, lin)], cena: cenaP1, hud },
  // p2 — "Eclesiastes cinco:" close na cabeça-cômoda + Carimbo EC 5:3
  { de: S2, flash: false, cam: camP2, cena: cenaP23, hud: (a) => <>{carimboEC}<Hud19 a={a} /></> },
  // p3 — "da muita ocupação vêm os sonhos." (mesmo plano, câmera recua) gavetas estouram
  { de: S3, flash: false, cam: camP3, cena: cenaP23, hud: (a) => <>{carimboEC}<Hud19 a={a} /></> },
  // p4 — "Viu vídeo de cobra antes de dormir?"
  { de: S4, xfade: 0.22, cam: (a, de, ate) => [ir(a, de, ate, 1.06, 1.16, lin), 560, 960], cena: cenaP4, hud },
  // p5 — "Brigou com alguém?"
  { de: S5, xfade: 0.2, cam: (a, de, ate) => [ir(a, de, ate, 1.02, 1.1, lin), 510, 1000], cena: cenaP5, hud },
  // p6 — "Comeu pizza meia-noite?"
  { de: S6, xfade: 0.2, cam: (a, de, ate) => [ir(a, de, ate, 1.04, 1.12, lin), 540, 980], cena: cenaP6, hud },
  // p7 — "A cabeça passa tudo de novo de noite." gavetas cospem tudo → sonho maluco (câmera sobe até o balão)
  { de: S7, xfade: 0.22, cam: camP7, cena: cenaDorme, hud },
  // p8 — "Isso não é aviso." GOLPE em "aviso"
  { de: S8, flash: false, cam: camP8, cena: cenaDorme, hud: (a) => <><Hud19 a={a} />{hudAviso(a)}</> },
  // p9 — "É gaveta bagunçada."
  { de: S9, xfade: 0.22, cam: (a, de, ate) => [ir(a, de, ate, 1.04, 1.12, lin), 470, 1000], cena: cenaP9, hud },
];
/** fim do módulo (o CTA pronto começa aqui) */
export const FIM_ITEM1 = FIM;

export const SFX_ITEM1: { t: number; sfx: string; forca?: number }[] = [
  { t: M.um, sfx: "pop", forca: 0.45 },
  { t: M.cabeca, sfx: "whoosh", forca: 0.7 },
  { t: M.ecl, sfx: "carimbo", forca: 0.7 },
  { t: M.ocup, sfx: "papel", forca: 0.7 },
  { t: M.cobra, sfx: "tum", forca: 0.55 },
  { t: M.brigou, sfx: "baque", forca: 0.5 },
  { t: M.pizza, sfx: "pop", forca: 0.5 },
  { t: COSPE, sfx: "whoosh", forca: 0.7 },
  { t: HIT, sfx: "carimbo", forca: 1 },
  { t: ABRE9, sfx: "papel", forca: 0.6 },
];
