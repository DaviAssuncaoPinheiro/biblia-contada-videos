// Ep. 21 — PARTE FINAL (T.I4a − 0,12 → fim): a 4ª história (os anjos parados), a cruz de manhã, a tese, Mt 18:10, o envio e o LOOP.
// Tudo de dia (o dono vetou noite). Tudo ancorado na fala com w(). 1–2 coisas animando por vez.
// Golpes: "Mais de setenta mil." (o contador rola e crava 72.000, tremor) e "Pra Deus poder livrar você." (a luz da cruz vira a rua de hoje).
// Eixo: perigo / lanças vindo da ESQUERDA; Jesus, a cruz e a luz à DIREITA.
//   p1  "Quatro:"                       a cartinha 4 sai do rastreador, cresce e vira: "?" → a ovelha (você) + "VOCÊ".
//   p2  "…os anjos ficaram parados."     céu claro, filas de anjos em formação, IMÓVEIS (só o passarinho e uma pena se mexem). Letreiro OS ANJOS PARADOS.
//   p3  "Quando prenderam Jesus,"        vinheta em papel ocre: Jesus calmo, pulsos amarrados, lanças chegando pela esquerda.
//   p4  "ele disse: eu podia pedir ao meu Pai"  Jesus olha pra cima; as nuvens se abrem em luz; a câmera sobe.
//   p5  "mais de doze legiões de anjos." 12 blocos de anjos com estandarte I…XII; 12 LEGIÕES; MT 26:53; os soldados engolem seco.
//   p6  "Mais de setenta mil."           GOLPE: o céu enche e o contador crava 72.000.
//   p7  "No dia seguinte, pregado na cruz,"  Calvário de manhã, a cruz pequena e longe; o céu cheio de anjos com espada; o comandante saca um palmo da espada.
//   p8  "ele não chamou nenhum."         close do comandante esperando o sinal; ele guarda a espada e se ajoelha; as filas se ajoelham em onda.
//   p9  "Ninguém livrou Jesus."          silêncio; NINGUÉM LIVROU JESUS; a luz da cruz cresce e toma a tela.
//   p10 "Pra Deus poder livrar você."    GOLPE da tese: a luz vira a rua de hoje: a ovelha atravessa em paz (sem celular), o anjinho do lado; PRA DEUS LIVRAR VOCÊ.
//   p11 "E foi ele quem disse:"          Galileia de dia: Jesus com a criança no meio dos discípulos.
//   p12–p13 "os anjos dos pequenos veem sempre a face do meu Pai."  o anjinho da criança sobe; a câmera sobe ao céu: anjos diante da luz (sem rosto). MT 18:10.
//   p14 "Manda esse vídeo pra quem escapou por um triz"  a ovelha manda o vídeo (aviãozinho), o anjinho faz joinha.
//   p15 "e acha que foi sorte."          o amigo de capacete e band-aid na lambreta recebe, abre e olha pra cima desconfiado; o anjo dele, exausto, pisca pra câmera.
//   loop últimos 0,6 s = QUADRO 0 (CenaQuadro0 + estadoQ0(a − DURACAO)).
import React from "react";
import { Easing } from "remotion";
import { T, w, ir, L, FONTE, DURACAO, tremor, Brilhos, Etiqueta, JESUS2, ANJO2, PELE, CALVARIO, CEU_MANHA } from "./comum";
import type { Plano, Cam } from "./comum";
import { Hud21, HUD_POS, RASTRO } from "./elenco21";
import { CenaQuadro0, PlacaQuadro0, estadoQ0, camLoopQ0 } from "./quadro0";
import { Letreiro9, CarimboRef } from "../../curtos/09-portas/elenco_portas";
import { OvelhaFam } from "../20-maldicao-de-familia/elenco20";
import type { OvelhaFamProps } from "../20-maldicao-de-familia/elenco20";
import { Cruz20, Celular20 } from "../20-maldicao-de-familia/elenco_final";
import { Anjo, ANJO_REF } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import { Soldado } from "../../curtos/06-anjo-na-casa/elenco_eliseu";
import { AviaoPapel } from "../../curtos/05-celular-na-cama/elenco_terceiro";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Pessoa2, CRIANCA2, PEDRO2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
import { Ceu2, Sol2, Morro2, Nuvem2, Tufos, Flores2, Arvore2, Muralha2, Barco2, Passaros2 } from "../../estilo/v2/cenario2";
import { arco } from "../../estilo/dinamica";
import {
  DefsLegiao, UsoAnjo, BancoNuvem, BlocoLegiao, Contador, Corda, CordaLinha, Lanca21, Bainha21, LuzPai, CartaQuatro,
  RuaDia21, Carro21, Scooter21, Capacete21, Jaqueta21, BandAid21, VERM21,
} from "./elenco_final";
import type { P2 } from "./elenco_final";

// ------------------------------------------------------------------ utilidades
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const sai = Easing.out(Easing.cubic);
const io = Easing.inOut(Easing.cubic);
const entra = Easing.in(Easing.cubic);
const lin = (x: number) => x;
const back = (x: number, s = 1.8) => Easing.out(Easing.back(s))(c01(x));
const bump = (a: number, t: number, d: number) => (a >= t && a < t + d ? Math.sin(((a - t) / d) * Math.PI) : 0);
const resp = (a: number, ph = 0) => 1 + 0.012 * Math.sin(a * 2.4 + ph);
const camT = (c: Cam, a: number, hits: number[], amp = 18): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [c[0], c[1] - dx / c[0], c[2] - dy / c[0]];
};
const quadro = (t: number) => Math.round(t * 30);
const FONTE_T = FONTE.titulo;
type Pre = Omit<Pessoa2Props, "id">;

// ------------------------------------------------------------------ marcas na fala
const M = {
  quatro: w("I4a", "Quatro:"), dia: w("I4a", "dia"), anjosA: w("I4a", "anjos"), ficaram: w("I4a", "ficaram"), parados: w("I4a", "parados."),
  prenderam: w("I4b", "prenderam"), jesus: w("I4b", "Jesus,"), disse: w("I4b", "disse:"), podia: w("I4b", "podia"), pai: w("I4b", "Pai"),
  mais1: w("I4b", "mais", 1), doze: w("I4b", "doze"), legioes: w("I4b", "legiões"), anjosB: w("I4b", "anjos."), mais2: w("I4b", "Mais", 2),
  setenta: w("I4b", "setenta"), mil: w("I4b", "mil."),
  seguinte: w("I4c", "seguinte,"), pregado: w("I4c", "pregado"), cruz: w("I4c", "cruz,"), nao: w("I4c", "não"), chamou: w("I4c", "chamou"), nenhum: w("I4c", "nenhum."),
  ninguem: w("I4d", "Ninguém"), livrou: w("I4d", "livrou"), jesusD: w("I4d", "Jesus."), pra: w("I4d", "Pra"), deus: w("I4d", "Deus"), livrar: w("I4d", "livrar"), voce: w("I4d", "você."),
  disseM: w("M1", "disse:"), os: w("M1", "os"), anjosM: w("M1", "anjos"), pequenos: w("M1", "pequenos"), veem: w("M1", "veem"), face: w("M1", "face"), paiM: w("M1", "Pai."),
  manda: w("F1", "Manda"), video: w("F1", "vídeo"), escapou: w("F1", "escapou"), triz: w("F1", "triz"), acha: w("F1", "acha"), foi: w("F1", "foi"), sorte: w("F1", "sorte."),
};
/** inícios dos planos */
const S = {
  p1: T.I4a - 0.12, p2: M.anjosA - 0.35, p3: T.I4b - 0.1, p4: M.disse - 0.1, p5: M.mais1 - 0.1, p6: M.mais2 - 0.1,
  p7: T.I4c - 0.12, p8: M.nao - 0.35, p9: T.I4d - 0.1, p10: M.pra - 0.05,
  p11: T.M1 - 0.12, p12: M.os - 0.1, p13: M.veem - 0.12, p14: T.F1 - 0.12, p15: M.triz - 0.25, loop: DURACAO - 0.6,
};
const hud = (extra?: (a: number) => React.ReactNode) => (a: number) => (
  <g>
    <Hud21 a={a} />
    {extra?.(a)}
  </g>
);

// ================================================================== p1 · a cartinha 4 cresce: "?" → VOCÊ
const CARTA_T0 = M.quatro - 0.08, CARTA_T1 = CARTA_T0 + 0.34;
const cenaCeuCarta = (a: number) => (
  <g>
    <DefsLegiao />
    <Ceu2 tipo="dia" id="fnCe1" />
    <g transform={`translate(540 860) rotate(${f1(a * 6)})`} opacity={0.35}>
      {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * (360 / 14)})`} d="M0 -10 L1400 -120 L1400 120 L0 10 Z" fill="#fff6d8" />)}
    </g>
    <circle cx={540} cy={860} r={420} fill="#fff3c4" opacity={0.5} filter="url(#nev2)" />
    {/* filas de anjos bem longe (prenúncio) */}
    <g opacity={0.32} filter="url(#t2)">
      {Array.from({ length: 11 }, (_, i) => <UsoAnjo key={i} x={20 + i * 104} y={1330} s={0.2} tipo="P" mini />)}
    </g>
    <BancoNuvem x0={-120} x1={1200} y={1330} r={46} seed={3} cor="#fffdf6" fundo={900} />
    <Nuvem2 x={170} y={560} s={1.1} op={0.9} />
    <Nuvem2 x={930} y={1120} s={0.9} op={0.85} espelha />
  </g>
);
const hudCarta = (a: number) => {
  const k = c01((a - CARTA_T0) / (CARTA_T1 - CARTA_T0));
  const [x, y] = arco(a, CARTA_T0, CARTA_T1, HUD_POS.cartas[3], [540, 860], 140, io);
  const pousa = bump(a, CARTA_T1 - 0.02, 0.3);
  const zoom = ir(a, M.dia, S.p2 + 0.3, 0, 1, entra);
  const s = lerp(0.37, 1.22, io(k)) * (1 + 0.06 * pousa) * (1 + 0.5 * zoom);
  const rot = lerp(4, -3, io(k)) + (k >= 1 ? 1.5 * Math.sin(a * 2.2) : 0);
  const flip = ir(a, RASTRO.revela - 0.06, RASTRO.revela + 0.26, 0, 1, io);
  const brilho = ir(a, RASTRO.revela + 0.2, RASTRO.revela + 0.6, 0, 1);
  const fy = k >= 1 ? 6 * Math.sin(a * 2.2) : 0;
  const ov: OvelhaFamProps = { expr: flip < 0.9 ? "surpresa" : a < RASTRO.revela + 0.7 ? "surpresa" : "doce", olhar: [0, -5], vira: 0, piscar: pisca(a, 3), maoE: [-60, -96], maoD: [60, -96] };
  if (a < CARTA_T0 - 0.02) return <Hud21 a={a} />;
  return (
    <g>
      <Hud21 a={a} />
      <g transform={`translate(${f1(x)} ${f1(y + fy)}) rotate(${f1(rot)}) scale(${f1(s)})`}>
        <CartaQuatro flip={flip} a={a} brilho={brilho}
          retrato={<g transform="translate(0 196) scale(0.95)" filter="url(#t2)"><OvelhaFam id="fnCv" papel="voce" {...ov} /></g>} />
      </g>
      {brilho > 0.3 && <Brilhos a={a} pts={[[330, 640, 20], [760, 700, 16], [700, 1080, 14], [360, 1040, 12]]} />}
    </g>
  );
};

// ================================================================== p2 · os anjos parados (céu claro, formação imóvel)
type Fila = { y: number; s: number; xs: number[]; mini?: boolean; op?: number; r: number; fundo: number };
const FILAS_P2: Fila[] = [
  { y: 660, s: 0.2, xs: Array.from({ length: 11 }, (_, i) => 20 + i * 104), mini: true, op: 0.55, r: 34, fundo: 60 },
  { y: 820, s: 0.3, xs: Array.from({ length: 8 }, (_, i) => 70 + i * 136), op: 0.85, r: 46, fundo: 80 },
  { y: 1010, s: 0.45, xs: Array.from({ length: 6 }, (_, i) => 90 + i * 180), r: 60, fundo: 120 },
  { y: 1370, s: 0.8, xs: [150, 430, 710, 990], r: 90, fundo: 700 },
];
const cenaParados = (a: number) => {
  const t = a - S.p2;
  const pena: P2 = [lerp(560, 610, c01(t / 2.6)) + 26 * Math.sin(t * 3), lerp(560, 960, c01(t / 2.6))];
  return (
    <g>
      <DefsLegiao />
      <Ceu2 tipo="dia" id="fnCe2" />
      <Sol2 x={850} y={420} r={66} halo={1} />
      <circle cx={540} cy={600} r={520} fill="#fff6d8" opacity={0.35} filter="url(#nev2)" />
      <Nuvem2 x={150 + 10 * t} y={470} s={0.9} op={0.85} />
      {FILAS_P2.map((f, i) => (
        <g key={i} opacity={f.op ?? 1}>
          <g filter="url(#t2)">{f.xs.map((x, j) => <UsoAnjo key={j} x={x} y={f.y} s={f.s} tipo="P" mini={f.mini} />)}</g>
          <BancoNuvem x0={-140} x1={1220} y={f.y + 10} r={f.r} seed={i + 2} fundo={f.fundo} />
        </g>
      ))}
      {/* só o que NÃO é anjo se mexe: passarinho e uma pena */}
      <Passaros2 pts={[[lerp(-80, 1180, c01(t / 2.8)), 560 - 30 * Math.sin(t * 2), 1.1], [lerp(-150, 1100, c01(t / 2.8)), 600 - 20 * Math.sin(t * 2 + 1), 0.8]]} />
      <g transform={`translate(${f1(pena[0])} ${f1(pena[1])}) rotate(${f1(30 * Math.sin(t * 3))})`}>
        <path d="M0 -26 C14 -14 14 14 0 26 C-14 14 -14 -14 0 -26 Z" fill="#ffffff" stroke={L} strokeWidth={3} />
        <path d="M0 -24 L0 30" stroke={L} strokeWidth={2.4} />
      </g>
    </g>
  );
};
const hudParados = hud((a) => <Letreiro9 a={a} de={M.ficaram - 0.04} linhas={["OS ANJOS", "PARADOS"]} destaque="PARADOS" y={590} tam={96} id="fnL2" />);

// ================================================================== p3–p6 · prisão em papel ocre → o céu se abre → 12 legiões → 72.000
const JES = { x: 740, y: 1300, s: 1.15 };
const SOLD: { x: number; y: number; s: number }[] = [{ x: 175, y: 1296, s: 1.04 }, { x: 395, y: 1310, s: 1.1 }];
const PULSO: P2 = [JES.x, JES.y - 150 * JES.s];
const MAO_SOLD: P2 = [SOLD[1].x + 58 * SOLD[1].s, SOLD[1].y - 112 * SOLD[1].s];
const BLOCOS: P2[] = [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => [200 + c * 200 + (r % 2 ? 24 : -10), 500 + r * 140] as P2));
const ABRE = M.disse + 0.15;
const kAbre = (a: number) => ir(a, ABRE, M.pai, 0, 1, io);
const POUSA72 = M.mil + 0.05;
const cenaPrisao = (a: number) => {
  const aperta = ir(a, M.prenderam - 0.08, M.prenderam + 0.35, 0, 1, sai);
  const lancas = ir(a, M.prenderam - 0.12, M.prenderam + 0.35, 0, 1, sai);
  const abre = kAbre(a);
  const legiao = a >= M.doze - 0.2;
  const olhaCima = ir(a, M.disse - 0.05, M.disse + 0.35, 0, 1, io);
  const enche = ir(a, M.mais2 + 0.02, POUSA72 - 0.1, 0, 1, sai);
  const jes: Pre = { ...JESUS2, expr: a > M.mais1 && a < M.mil + 0.8 ? "fala" : "calmo", boca: a > M.disse && a < M.mil + 0.8 ? 0.5 + 0.5 * Math.sin(a * 19) : undefined };
  return (
    <g>
      <DefsLegiao />
      <defs>
        <linearGradient id="fnOcre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3dcaa" /><stop offset="0.6" stopColor="#efd09a" /><stop offset="1" stopColor="#e7bf80" /></linearGradient>
        <radialGradient id="fnVin" cx="0.5" cy="0.55" r="0.75"><stop offset="0.55" stopColor="#b07a3e" stopOpacity={0} /><stop offset="1" stopColor="#a86f35" stopOpacity={0.45} /></radialGradient>
        <linearGradient id="fnFeixe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6d6" stopOpacity={0.95} /><stop offset="1" stopColor="#fff6d6" stopOpacity={0} /></linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={1500} fill="url(#fnOcre)" />
      {/* o céu se abre: ouro por trás das nuvens */}
      {abre > 0.001 && (
        <g opacity={abre}>
          <ellipse cx={720} cy={560} rx={560} ry={460} fill="#fff1c2" filter="url(#nev2)" />
          <g transform={`translate(720 330) rotate(${f1(a * 5)})`} opacity={0.5}>
            {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M0 -10 L1300 -110 L1300 110 L0 10 Z" fill="#fffaf0" />)}
          </g>
          <circle cx={720} cy={330} r={150} fill="#fffaf0" filter="url(#nev2)" />
        </g>
      )}
      {/* nuvens ocre que se abrem */}
      <g transform={`translate(${f1(-330 * abre)} ${f1(-40 * abre)})`}><Nuvem2 x={300} y={470} s={2.1} cor="#f2d7a8" op={1} /></g>
      <g transform={`translate(${f1(330 * abre)} ${f1(-30 * abre)})`}><Nuvem2 x={800} y={420} s={2.3} cor="#f2d7a8" op={1} espelha /></g>
      {/* legiões */}
      {legiao && (
        <g filter="url(#t2)">
          {BLOCOS.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${f1(y + 4 * Math.sin(a * 1.6 + i))})`}>
              <BlocoLegiao i={i} k={back((a - (M.doze - 0.12 + i * 0.065)) / 0.32, 1.6)} a={a} />
            </g>
          ))}
        </g>
      )}
      {/* p6: o céu inteiro enche de anjos (setenta mil) */}
      {enche > 0.001 && (
        <g filter="url(#t2)">
          {Array.from({ length: 13 }, (_, r) => Array.from({ length: 19 }, (_, c) => {
            const x = 20 + c * 56 + (r % 2) * 28, y = 300 + r * 46;
            const d = Math.hypot(x - 540, (y - 640) * 1.6) / 900;
            const k = c01((enche - d * 0.7) / 0.3);
            if (k <= 0.01) return null;
            const perto = BLOCOS.some(([bx, by]) => Math.abs(bx - x) < 110 && Math.abs(by - y) < 70);
            if (perto) return null;
            return <UsoAnjo key={`${r}-${c}`} x={x} y={y + 30 * (1 - k)} s={0.1 * (0.5 + 0.5 * k)} tipo="E" mini />;
          }))}
        </g>
      )}
      {/* chão do jardim (ocre) */}
      <Morro2 id="fnPm1" longe cor="#e6c98f" d="M-200 1130 C150 1090 420 1110 700 1080 C900 1060 1100 1090 1300 1080 L1300 1500 L-200 1500 Z" />
      <Arvore2 x={95} y={1150} s={0.95} seed={5} cor="#b9b06c" tronco="#9a7048" longe />
      <Arvore2 x={960} y={1140} s={1.05} seed={8} cor="#b9b06c" tronco="#9a7048" longe />
      <Morro2 id="fnPm2" cor="#d9b278" d="M-200 1230 C200 1200 600 1215 1300 1195 L1300 2400 L-200 2400 Z" />
      <Tufos pts={[[90, 1250], [520, 1240, 0.8], [950, 1230]]} />
      {/* feixe de luz em Jesus */}
      {abre > 0.001 && <path d={`M640 330 L800 330 L${JES.x + 150} ${JES.y} L${JES.x - 150} ${JES.y} Z`} fill="url(#fnFeixe)" opacity={0.55 * abre} />}
      {/* lanças pela esquerda */}
      {[{ tip: [JES.x - 175, PULSO[1] + 30] as P2, ang: 164 }, { tip: [JES.x - 160, PULSO[1] - 140] as P2, ang: 188 }].map((l, i) => {
        const g = (l.ang * Math.PI) / 180, rec = 260 * (1 - lancas);
        return (
          <g key={i} transform={`translate(${f1(l.tip[0] + Math.cos(g) * rec)} ${f1(l.tip[1] + Math.sin(g) * rec)}) rotate(${l.ang})`} filter="url(#t2)">
            <Lanca21 comp={760} />
          </g>
        );
      })}
      {/* soldados */}
      {SOLD.map((s, i) => (
        <g key={i} transform={`translate(${s.x} ${s.y}) scale(${s.s} ${f1(s.s * resp(a, i))})`} filter="url(#t2)">
          <Soldado expr={a > M.legioes + 0.1 ? "engole" : abre > 0.5 ? "susto" : "serio"} olhar={1} pisca={pisca(a, 6 + i)} />
        </g>
      ))}
      {/* a corda até a mão do soldado */}
      <CordaLinha de={[PULSO[0] - 18, PULSO[1] + 6]} ate={MAO_SOLD} barriga={lerp(90, 30, aperta)} />
      {/* Jesus, calmo, pulsos amarrados */}
      <g transform={`translate(${JES.x} ${JES.y}) scale(${JES.s} ${f1(JES.s * resp(a, 2))})`} filter="url(#t2)">
        <Pessoa2 id="fnJ3" {...jes} maoE={[-16, -150]} maoD={[16, -150]} vira={lerp(-0.15, 0.25, olhaCima)} incl={lerp(0, -7, olhaCima)} piscar={pisca(a, 2)} />
        <g transform="translate(0 -150)"><Corda k={aperta} /></g>
      </g>
      {abre > 0.3 && <Brilhos a={a} pts={[[560, 420, 18], [900, 520, 16], [460, 700, 12], [980, 300, 14]]} />}
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#fnVin)" />
    </g>
  );
};
const camPrisaoA = (a: number, de: number, ate: number): Cam => [ir(a, de, ate, 1.3, 1.36), ir(a, de, ate, 560, 590), 1080];
const camPrisaoB = (a: number, de: number, ate: number): Cam => {
  const k = ir(a, de + 0.1, ate, 0, 1, io);
  return [lerp(1.36, 1.12, k), lerp(590, 560, k), lerp(1080, 880, k)];
};
const camPrisaoC = (a: number, de: number, ate: number): Cam => {
  const k = ir(a, de, de + 0.7, 0, 1, io);
  return [lerp(1.12, 1.25, k), lerp(560, 540, k), lerp(880, 768, k)];
};
const camPrisaoD = (a: number, de: number, ate: number): Cam => {
  const k = ir(a, de, ate, 0, 1, sai);
  return camT([lerp(1.25, 1.17, k), 540, lerp(768, 740, k)], a, [POUSA72], 22);
};
const hudLegioes = hud((a) => (
  <g>
    <Letreiro9 a={a} de={M.doze - 0.05} ate={M.mais2 + 0.05} linhas={["12 LEGIÕES"]} destaque="12" y={500} tam={84} id="fnL5" />
    <CarimboRef a={a} de={M.anjosB} txt="MT 26:53" x={300} y={1110} s={1.25} rot={-6} />
  </g>
));
const hud72 = hud((a) => {
  const ent = back((a - (S.p6 + 0.02)) / 0.3, 1.6);
  const v = 72000 * Easing.out(Easing.quad)(ir(a, M.mais2 + 0.05, POUSA72, 0, 1, lin));
  const pousou = a >= POUSA72;
  const pulso = bump(a, POUSA72, 0.32);
  const lab = back((a - POUSA72) / 0.3, 2);
  return (
    <g>
      <CarimboRef a={a} de={M.anjosB} txt="MT 26:53" x={300} y={1110} s={1.25} rot={-6} />
      {ent > 0.001 && (
        <g transform={`translate(540 ${f1(770 + 4 * Math.sin(a * 2))}) rotate(-3) scale(${f1(ent * (1 + 0.12 * pulso))})`}>
          <path d="M-330 -150 L326 -160 L336 150 L-336 158 Z" fill={L} opacity={0.22} transform="translate(12 16)" />
          <path d="M-330 -150 L326 -160 L336 150 L-336 158 Z" fill="#fffaf0" stroke={L} strokeWidth={9} strokeLinejoin="round" />
          <g transform="translate(0 40)"><Contador v={pousou ? 72000 : v} tam={176} cor={VERM21} /></g>
          {lab > 0.001 && (
            <g transform={`translate(0 118) scale(${f1(lab)})`}>
              <path d="M-118 -30 L118 -34 L122 30 L-122 34 Z" fill={L} />
              <text x={0} y={19} textAnchor="middle" fontFamily={FONTE_T} fontSize={56} fill="#fffaf0" letterSpacing={4}>ANJOS</text>
            </g>
          )}
        </g>
      )}
      {pousou && a < POUSA72 + 0.35 && (
        <g stroke={L} strokeWidth={7} strokeLinecap="round" opacity={1 - (a - POUSA72) / 0.35}>
          {[-1, 1].map((l) => <path key={l} d={`M${540 + l * 360} 700 l${l * 60} -40 M${540 + l * 370} 780 l${l * 70} 0 M${540 + l * 360} 860 l${l * 60} 40`} />)}
        </g>
      )}
    </g>
  );
});

// ================================================================== p7–p9 · Calvário de manhã: o céu cheio de anjos esperando o sinal
const CRUZ: P2 = [650, 990];
const COM = { x: 230, y: 1300, s: 1.3 };
const COMANDANTE: Pre = { ...ANJO2, manto: { tipo: "capa", cor: "#e9b949", cor2: "#c99538" } };
type FilaC = { y: number; s: number; xs: number[]; mini?: boolean; op: number; r: number };
const FILAS_C: FilaC[] = [
  { y: 540, s: 0.2, xs: Array.from({ length: 10 }, (_, i) => 40 + i * 112), mini: true, op: 0.6, r: 34 },
  { y: 705, s: 0.27, xs: Array.from({ length: 8 }, (_, i) => 80 + i * 136), op: 0.85, r: 44 },
  { y: 880, s: 0.36, xs: [70, 230, 400, 900, 1060], op: 1, r: 56 },
];
const AJOELHA = M.nenhum + 0.15;
/** quanto cada anjo da fila já se ajoelhou (onda que sai do comandante) */
const kJoelho = (a: number, x: number, fila: number) => ir(a, AJOELHA + 0.12 * fila + Math.abs(x - COM.x) / 1400, AJOELHA + 0.12 * fila + Math.abs(x - COM.x) / 1400 + 0.42, 0, 1, io);
/** espada do comandante: fração sacada (0 = guardada) */
const SACA = (a: number) => (a < M.nenhum ? ir(a, M.pregado - 0.05, M.pregado + 0.45, 0, 0.28, sai) : ir(a, M.nenhum + 0.02, M.nenhum + 0.28, 0.28, 0, entra));
const GUARDA = M.nenhum + 0.28;
const BOCA_BAINHA: P2 = [56, -146];
const DIR_BAINHA: P2 = [Math.sin((16 * Math.PI) / 180), Math.cos((16 * Math.PI) / 180)];
const luzCruz = (a: number) => ir(a, M.jesusD + 0.35, S.p10 + 0.05, 0, 1, entra);
const cenaCalvario = (a: number) => {
  const out = SACA(a);
  const mao: P2 = [BOCA_BAINHA[0] - DIR_BAINHA[0] * (16 + 220 * out), BOCA_BAINHA[1] - DIR_BAINHA[1] * (16 + 220 * out)];
  const desce = ir(a, M.nenhum + 0.3, M.nenhum + 0.85, 0, 1, io);
  const espera = a < M.nenhum;
  const prontos = (x: number) => -10 * bump(a, M.cruz + Math.abs(x - COM.x) / 2400, 0.5);
  const flut = (i: number, j: number) => (a < AJOELHA ? 3 * Math.sin(a * 1.8 + i * 1.3 + j * 0.7) : 0);
  const lz = luzCruz(a);
  const com: Pre = {
    ...COMANDANTE,
    expr: espera ? (a > M.nao - 0.1 ? "firme" : "calmo") : desce < 0.5 ? "triste" : "olhos-fechados",
  };
  return (
    <g>
      <DefsLegiao />
      <defs>
        <linearGradient id="fnCm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9dcec" /><stop offset="0.45" stopColor={CEU_MANHA} /><stop offset="0.85" stopColor="#f9e6c6" /><stop offset="1" stopColor="#fbe0b8" /></linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={1560} fill="url(#fnCm)" />
      <Sol2 x={880} y={900} r={62} halo={1.2} />
      <circle cx={880} cy={900} r={330} fill="#fff1c8" opacity={0.5} filter="url(#nev2)" />
      <Nuvem2 x={180} y={330} s={1} op={0.9} />
      <Nuvem2 x={780} y={300} s={0.8} op={0.85} espelha />
      {/* filas de anjos com espada */}
      {FILAS_C.map((f, i) => (
        <g key={i} opacity={f.op}>
          <g filter="url(#t2)">
            {f.xs.map((x, j) => <UsoAnjo key={j} x={x} y={f.y} s={f.s} tipo="E" mini={f.mini} ajoelha={kJoelho(a, x, 2 - i)} dy={prontos(x) + flut(i, j)} />)}
          </g>
          <BancoNuvem x0={-160} x1={1240} y={f.y + 6} r={f.r} seed={i + 7} fundo={f.r * 0.8} />
        </g>
      ))}
      {/* Jerusalém ao longe e o morro */}
      <Muralha2 x={150} y={1060} s={0.75} />
      <Morro2 id="fnCm1" longe cor="#e8d3b0" d="M-200 1070 C150 1040 400 1060 640 1040 C860 1022 1060 1050 1300 1040 L1300 1600 L-200 1600 Z" />
      <Morro2 id="fnCm2" cor={CALVARIO} d="M-200 1250 C100 1230 360 1130 540 1030 C600 995 690 985 760 1015 C900 1080 1100 1150 1300 1170 L1300 2400 L-200 2400 Z" />
      {/* a cruz: pequena, longe, silhueta simples */}
      <g transform={`translate(${CRUZ[0]} ${CRUZ[1]})`}>
        <Cruz20 h={170} brilho={0.3 + 0.7 * lz} a={a} />
        {/* silhueta simples de Jesus (longe, sem detalhe) */}
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx={0} cy={-151} r={17} fill="none" stroke="#f2c14e" strokeWidth={4} opacity={0.9} />
          <path d="M-48 -126 L48 -126" stroke={L} strokeWidth={12} />
          <path d="M-48 -126 L48 -126" stroke="#f3dcc0" strokeWidth={6} />
          <path d="M-9 -136 L9 -136 L7 -70 L-7 -70 Z" fill="#fffaf0" stroke={L} strokeWidth={3.4} />
          <circle cx={0} cy={-150} r={10} fill="#f3dcc0" stroke={L} strokeWidth={3.4} />
          <path d="M-10 -156 q10 -9 20 0" fill="#7a4a2b" stroke={L} strokeWidth={2} />
        </g>
      </g>
      <Morro2 id="fnCm3" cor="#b99a6a" d="M-200 1350 C200 1318 600 1336 1300 1306 L1300 2400 L-200 2400 Z" />
      <Tufos pts={[[90, 1350], [470, 1336, 0.8], [880, 1316]]} />
      {/* o comandante: mão no punho, esperando o sinal; guarda a espada e se ajoelha */}
      <g transform={`translate(${COM.x} ${f1(COM.y + 160 * desce + (espera ? 4 * Math.sin(a * 1.8) : 0))}) scale(${COM.s} ${f1(COM.s * resp(a, 1))})`} filter="url(#t2)">
        <Pessoa2 id="fnCom" {...com} vira={0.35} incl={lerp(0, 9, desce)} piscar={espera && pisca(a, 4)} maoE={desce > 0.3 ? [-14, -190] : [-66, -128]}
          maoD={desce > 0.3 ? [14, -190] : mao}
          objD={desce > 0.3 ? undefined : <g transform="rotate(164)"><EspadaCom /></g>} />
        <g transform={`translate(${BOCA_BAINHA[0]} ${BOCA_BAINHA[1]}) rotate(-16)`}><Bainha21 comp={200} /></g>
      </g>
      <BancoNuvem x0={-260} x1={470} y={1268} r={74} seed={11} fundo={240} />
      {/* luz da cruz que vira a transição */}
      {lz > 0.001 && (
        <g>
          <circle cx={CRUZ[0]} cy={CRUZ[1] - 90} r={80 + 1300 * lz * lz} fill="#fff6d8" opacity={Math.min(1, 0.5 + lz)} filter="url(#nev2)" />
          <rect x={-300} y={-300} width={1680} height={2520} fill="#fffaf0" opacity={c01((lz - 0.55) / 0.45)} />
        </g>
      )}
      {a > GUARDA && a < GUARDA + 0.3 && (
        <g stroke={L} strokeWidth={5} strokeLinecap="round" opacity={1 - (a - GUARDA) / 0.3}>
          {[0, 1, 2].map((i) => { const g = (-140 + i * 40) * (Math.PI / 180); const cx = COM.x + 56 * COM.s, cy = COM.y + 160 * desce - 146 * COM.s; return <path key={i} d={`M${f1(cx + Math.cos(g) * 40)} ${f1(cy + Math.sin(g) * 40)} L${f1(cx + Math.cos(g) * 62)} ${f1(cy + Math.sin(g) * 62)}`} />; })}
        </g>
      )}
    </g>
  );
};
/** espada do comandante (cabo na origem, lâmina em −y antes de girar) */
const EspadaCom: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-8 -16 L-8 -206 L0 -226 L8 -206 L8 -16 Z" fill="#eef3f6" stroke={L} strokeWidth={4} />
    <path d="M0 -22 L0 -200" stroke="#b9c6cf" strokeWidth={2.4} />
    <rect x={-28} y={-24} width={56} height={12} rx={5} fill="#edbd4f" stroke={L} strokeWidth={3.6} />
    <rect x={-6} y={-12} width={12} height={36} rx={4} fill="#8a5631" stroke={L} strokeWidth={3.6} />
    <circle cx={0} cy={28} r={8.5} fill="#edbd4f" stroke={L} strokeWidth={3.6} />
  </g>
);
const camCalvA = (a: number, de: number, ate: number): Cam => [ir(a, de, ate, 1.0, 1.05), 540, ir(a, de, ate, 990, 960)];
const camCalvB = (a: number, de: number, ate: number): Cam => [ir(a, de, ate, 1.55, 1.62), ir(a, de, ate, 330, 345), ir(a, de, ate, 900, 918)];
const camCalvC = (a: number, de: number, ate: number): Cam => {
  const base: Cam = [ir(a, de, ate, 1.18, 1.26), ir(a, de, ate, 600, 620), ir(a, de, ate, 930, 915)];
  const k = luzCruz(a);
  return [base[0] + 1.6 * k * k, lerp(base[1], CRUZ[0], k), lerp(base[2], CRUZ[1] - 90, k)];
};
const hudCalvA = hud();
const hudNinguem = hud((a) => (
  <g opacity={1 - luzCruz(a)}>
    <Etiqueta x={540} y={700} texto="NINGUÉM LIVROU JESUS" de={quadro(M.ninguem - 0.02)} tam={64} rot={-2} />
  </g>
));

// ================================================================== p10 · a luz vira a rua de hoje: a ovelha atravessa em paz com o anjinho
const cenaRua = (a: number) => {
  const t = a - S.p10;
  const k = c01(t / (S.p11 - S.p10 + 0.3));
  const sc = lerp(1.36, 1.6, k);
  const ox = lerp(610, 600, k), oy = lerp(1230, 1350, k);
  const passo = Math.sin(t * 7.2);
  const bob = -6 * Math.abs(Math.sin(t * 7.2));
  const clarao = ir(a, S.p10, S.p10 + 0.7, 1, 0, sai);
  const ov: OvelhaFamProps = { expr: t < 0.6 ? "doce" : "feliz", passo: 0.55 * passo, vira: -0.1, olhar: [-2, 0], piscar: pisca(a, 5), maoE: [-70, -66 + 6 * passo], maoD: [70, -66 - 6 * passo] };
  return (
    <g>
      <RuaDia21 a={a} id="fnRu" yA0={1090} yA1={1470} faixaX={[420, 780]} />
      <g transform="translate(60 1250)" filter="url(#t2)"><Carro21 a={a} aceno={c01((t - 0.4) / 0.3)} /></g>
      {/* o anjinho do lado (entre ela e a rua) */}
      <g transform={`translate(${f1(ox - 175 * sc)} ${f1(oy - 14 + 4 * Math.sin(a * 2.4))}) scale(${f1(sc * 0.98)})`} filter="url(#t2)">
        <Anjo id="fnAr" a={a} expr={t < 0.5 ? "doce" : "sorri"} asasAbertas={0.55 + 0.1 * Math.sin(a * 5)} bate={0.3 * Math.sin(a * 7)} vira={0.25} olhar={[4, 0]} brilho={0.45 + 0.4 * clarao}
          maoD={[110, -118]} piscar={pisca(a, 8)} />
      </g>
      {/* você: atravessa em paz (sem celular dessa vez) */}
      <g transform={`translate(${f1(ox)} ${f1(oy + bob)}) scale(${f1(sc)} ${f1(sc * resp(a, 1))})`} filter="url(#t2)">
        <OvelhaFam id="fnOr" papel="voce" {...ov} />
      </g>
      {clarao > 0.001 && <rect x={-300} y={-300} width={1680} height={2520} fill="#fff8e2" opacity={clarao} />}
      {t > 0.5 && <Brilhos a={a} pts={[[ox - 300, oy - 420, 16], [ox + 120, oy - 470, 14], [ox - 160, oy - 560, 12]]} />}
    </g>
  );
};
const camRua = (a: number, de: number, ate: number): Cam => camT([ir(a, de, ate, 1.3, 1.24), ir(a, de, ate, 560, 550), ir(a, de, ate, 1150, 1140)], a, [M.pra + 0.02], 12);
/** a 4ª história fechou: o rastreador sai do topo e o letreiro da tese ocupa o lugar dele */
const hudRua = (a: number) => {
  const p = 1 + 0.07 * bump(a, M.voce - 0.04, 0.4);
  return (
    <g>
      <Hud21 a={a} visivel={1 - ir(a, S.p10, S.p10 + 0.3, 0, 1)} />
      <g transform={`translate(540 400) scale(${f1(p)}) translate(-540 -400)`}>
        <Letreiro9 a={a} de={M.deus - 0.06} linhas={["PRA DEUS", "LIVRAR VOCÊ"]} destaque="VOCÊ" y={400} tam={104} id="fnL10" />
      </g>
    </g>
  );
};

// ================================================================== p11–p13 · Galileia: Jesus e a criança; a câmera sobe até a luz do Pai
const PEDRO: Pre = { ...PEDRO2 };
const DISC: Pre = { tunica: "#c9a46e", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#2f2016", barba: "curta", pele: PELE.media };
const G = { chao: 1500, pedro: 270, disc: 425, cri: 585, jes: 770 };
const CRI_S = 0.72, JES_S = 1.05;
const OMBRO_CRI: P2 = [G.cri + 36 * CRI_S, G.chao - 222 * CRI_S];
const MAO_JES: P2 = [(OMBRO_CRI[0] - G.jes) / JES_S, (OMBRO_CRI[1] - G.chao) / JES_S];
const SOBE = M.anjosM - 0.05;
const POUSO_ANJINHO: P2 = [585, 800];
const cenaGalileia = (a: number) => {
  const sobe = ir(a, SOBE, M.veem + 0.2, 0, 1, io);
  const [ax, ay] = arco(a, SOBE, M.veem + 0.2, [G.cri + 70, G.chao - 250], POUSO_ANJINHO, 120, io);
  const ceuOlha = ir(a, M.os - 0.1, M.os + 0.4, 0, 1, io);
  const falaJ = a > M.disseM - 0.6 && a < M.paiM + 0.6;
  const jes: Pre = { ...JESUS2, expr: falaJ ? "fala" : "sorri", boca: falaJ ? 0.5 + 0.5 * Math.sin(a * 18) : undefined };
  const veem = a > M.veem - 0.1;
  return (
    <g>
      <DefsLegiao />
      <Ceu2 tipo="dia" id="fnCe11" />
      <defs><radialGradient id="fnGlo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe7a0" stopOpacity={0.9} /><stop offset="0.6" stopColor="#ffe7a0" stopOpacity={0.35} /><stop offset="1" stopColor="#ffe7a0" stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={600} cy={330} rx={900} ry={700} fill="url(#fnGlo)" />
      {/* a luz do Pai (sem rosto) */}
      <g transform="translate(600 300)"><LuzPai a={a} r={300} /></g>
      {/* anjos ao longe, em arco, de frente pra luz */}
      <g opacity={0.6} filter="url(#t2)">
        {Array.from({ length: 12 }, (_, i) => {
          const g = Math.PI * (0.1 + 0.8 * (i / 11));
          return <UsoAnjo key={i} x={600 - Math.cos(g) * 470} y={640 - Math.sin(g) * 140} s={0.14} tipo="P" mini />;
        })}
      </g>
      <BancoNuvem x0={-180} x1={1260} y={650} r={40} seed={21} cor="#fffbee" fundo={30} />
      {/* anjos diante da luz */}
      <g transform="translate(190 840) scale(0.7)" filter="url(#t2)"><Pessoa2 id="fnGa1" {...ANJO2} expr={veem ? "olhos-fechados" : "calmo"} vira={0.45} maoE={[-12, -196]} maoD={[12, -196]} /></g>
      <g transform="translate(960 840) scale(0.7)" filter="url(#t2)"><Pessoa2 id="fnGa2" {...ANJO2} expr={veem ? "olhos-fechados" : "calmo"} vira={-0.45} maoE={[-12, -196]} maoD={[12, -196]} /></g>
      <g transform={`translate(380 ${f1(815 + 3 * Math.sin(a * 2))}) scale(0.62)`} filter="url(#t2)"><Anjo id="fnGa3" a={a} expr={veem ? "doce" : "atento"} vira={0.35} olhar={[3, -3]} asasAbertas={0.4} maoE={[-20, -118]} maoD={[20, -118]} brilho={0.4} /></g>
      <g transform={`translate(790 ${f1(815 + 3 * Math.sin(a * 2 + 1))}) scale(0.62)`} filter="url(#t2)"><Anjo id="fnGa4" a={a} expr={veem ? "doce" : "atento"} vira={-0.35} olhar={[-3, -3]} asasAbertas={0.4} maoE={[-20, -118]} maoD={[20, -118]} brilho={0.4} /></g>
      <BancoNuvem x0={-200} x1={1280} y={830} r={70} seed={23} cor="#fffbee" fundo={70} />
      {/* a terra: Galileia de dia */}
      <rect x={-300} y={1130} width={1680} height={60} fill="#9fd0dc" />
      <Barco2 x={880} y={1150} s={0.35} />
      <Morro2 id="fnGm1" longe cor="#cfe0a8" d="M-200 1150 C200 1110 500 1140 800 1120 C1000 1108 1150 1130 1300 1125 L1300 1210 L-200 1210 Z" />
      <Morro2 id="fnGm2" cor="#a9c47c" d="M-200 1250 C300 1220 700 1240 1300 1215 L1300 2400 L-200 2400 Z" />
      <Flores2 pts={[[120, 1560], [330, 1590, 0.8], [700, 1585], [960, 1560, 0.9], [500, 1620, 0.7]]} />
      <Tufos pts={[[60, 1520], [460, 1530, 0.8], [880, 1520], [640, 1600, 0.7]]} />
      {/* discípulos, a criança no meio, Jesus à direita */}
      <g transform={`translate(${G.pedro} ${G.chao}) scale(1 ${f1(resp(a, 1))})`} filter="url(#t2)"><Pessoa2 id="fnGp" {...PEDRO} expr={a > M.pequenos ? "sorri" : "espanto"} vira={0.35} piscar={pisca(a, 3)} /></g>
      <g transform={`translate(${G.disc} ${G.chao - 8}) scale(0.95 ${f1(0.95 * resp(a, 2))})`} filter="url(#t2)"><Pessoa2 id="fnGd" {...DISC} expr="sorri" vira={0.3} piscar={pisca(a, 7)} maoD={[60, -150]} /></g>
      {/* o anjinho da criança (sobe em "os anjos dos pequenos") */}
      <g transform={`translate(${f1(ax)} ${f1(ay + (sobe < 0.01 ? 3 * Math.sin(a * 2.4) : 0))}) scale(${f1(lerp(0.45, 0.6, sobe))})`} filter="url(#t2)">
        <Anjo id="fnGa5" a={a} expr={sobe > 0.95 ? "doce" : "feliz"} asasAbertas={sobe > 0.02 && sobe < 0.98 ? 1 : 0.5} bate={sobe > 0.02 && sobe < 0.98 ? Math.sin(a * 16) : 0.2 * Math.sin(a * 4)}
          vira={sobe > 0.95 ? 0 : -0.2} olhar={[0, -4]} brilho={0.6} maoE={sobe > 0.95 ? [-20, -118] : undefined} maoD={sobe > 0.95 ? [20, -118] : undefined} />
      </g>
      <g transform={`translate(${G.cri} ${G.chao}) scale(${CRI_S} ${f1(CRI_S * resp(a, 3))})`} filter="url(#t2)">
        <Pessoa2 id="fnGc" {...CRIANCA2} expr="sorri" vira={lerp(0.4, 0.1, ceuOlha)} incl={lerp(-6, -12, ceuOlha)} maoD={ceuOlha > 0.5 ? [100, -250] : [66, -128]} />
      </g>
      <g transform={`translate(${G.jes} ${G.chao}) scale(${JES_S} ${f1(JES_S * resp(a, 4))})`} filter="url(#t2)">
        <Pessoa2 id="fnGj" {...jes} vira={-0.3} maoE={MAO_JES} maoD={[70, -150]} piscar={pisca(a, 9)} />
      </g>
    </g>
  );
};
const camGalA = (a: number, de: number, ate: number): Cam => [ir(a, de, ate, 1.45, 1.5), ir(a, de, ate, 560, 575), 1258];
const camGalB = (a: number, de: number, ate: number): Cam => {
  const k = ir(a, de, ate, 0, 1, io);
  return [lerp(1.5, 1.0, k), lerp(575, 540, k), lerp(1258, 960, k)];
};
const camGalC = (a: number, de: number, ate: number): Cam => {
  const k = ir(a, de, ate, 0, 1, sai);
  return [lerp(1.0, 1.22, k), lerp(540, 585, k), lerp(960, 760, k)];
};
const hudGal = (a: number) => <CarimboRef a={a} de={M.face - 0.08} txt="MT 18:10" x={300} y={1150} s={1.3} rot={-6} />;

// ================================================================== p14 · a ovelha manda o vídeo
const OV14 = { x: 520, y: 1560, s: 2.0 };
const TAP = M.manda - 0.06;
const VOA = M.manda + 0.22, VOA_FIM = M.escapou + 0.05;
/** tela do celular: miniatura do vídeo (o próprio quadro 0) + botão de enviar → "enviado" */
const TelaEnvio: React.FC<{ a: number; id: string; aberto?: number }> = ({ a, id, aberto = 1 }) => {
  const env = a >= VOA;
  return (
    <g>
      <rect x={-40} y={-70} width={80} height={140} fill="#fdf6e6" />
      <g transform="translate(-33 -60)">
        <clipPath id={`${id}mi`}><rect x={0} y={0} width={66} height={88} rx={6} /></clipPath>
        <g clipPath={`url(#${id}mi)`}>
          <rect width={66} height={88} fill="#bfe3f2" />
          <g transform={`scale(${f1(66 / 1080)}) translate(0 ${f1(-(1920 - 88 / (66 / 1080)) / 2)})`}><CenaQuadro0 a={0} {...estadoQ0(0)} id={`${id}q`} /></g>
          <path d="M26 34 L44 44 L26 54 Z" fill="#ffffff" opacity={0.85 * aberto} stroke={L} strokeWidth={1.6} />
        </g>
        <rect width={66} height={88} rx={6} fill="none" stroke={L} strokeWidth={2} />
      </g>
      {!env ? (
        <g transform="translate(0 48)">
          <rect x={-30} y={-13} width={60} height={26} rx={13} fill="#3f9a8c" stroke={L} strokeWidth={2} />
          <path d="M-10 -6 L12 0 L-10 6 L-6 0 Z" fill="#fffaf0" />
        </g>
      ) : (
        <g transform={`translate(0 48) scale(${f1(back((a - VOA) / 0.25, 2))})`}>
          <rect x={-32} y={-13} width={64} height={26} rx={13} fill="#fffaf0" stroke="#3f9a8c" strokeWidth={2.4} />
          <path d="M-12 0 L-4 7 L12 -8" stroke="#3f9a8c" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};
const cenaEnvio = (a: number) => {
  const tap = bump(a, TAP - 0.12, 0.32);
  const voa = a >= VOA && a < VOA_FIM;
  const cel: P2 = [OV14.x + (44 - 34) * OV14.s, OV14.y + (-54 - 4) * OV14.s];
  const [px, py, pang] = arco(a, VOA, VOA_FIM, [cel[0] + 20, cel[1] - 60], [1250, 560], 260, io);
  const joinha = a > M.escapou - 0.1;
  const ov: OvelhaFamProps = {
    expr: a < TAP ? "feliz" : "ri", olhar: voa ? [6, -6] : [1, 6], vira: voa ? 0.25 : 0, piscar: pisca(a, 2),
    maoE: tap > 0 ? [lerp(-46, -4, tap), lerp(-60, -70, tap)] : [-46, -60], maoD: [44, -54],
    objD: (
      <g transform="translate(-34 -4) rotate(-6) scale(0.9)">
        <Celular20 id="fnC14" w={86} h={150} brilho={0.3 + 0.5 * tap} tela={<TelaEnvio a={a} id="fnT14" />} />
      </g>
    ),
  };
  return (
    <g>
      <RuaDia21 a={a} id="fnRu14" yA0={980} yA1={1300} semFaixa />
      <g transform="translate(-60 1170)"><Carro21 a={a} /></g>
      {/* o anjinho espiando por trás do ombro */}
      <g transform={`translate(760 ${f1(1500 + 4 * Math.sin(a * 2.2))}) scale(1.3)`} filter="url(#t2)">
        <Anjo id="fnA14" a={a} expr={joinha ? "pisca" : "sorri"} vira={-0.3} olhar={[-5, 3]} asasAbertas={0.35} brilho={0.35}
          maoD={joinha ? ANJO_REF.maos.joinha[1] : undefined} piscar={!joinha && pisca(a, 4)} />
      </g>
      <g transform={`translate(${OV14.x} ${OV14.y}) scale(${OV14.s} ${f1(OV14.s * resp(a, 1))})`} filter="url(#t2)">
        <OvelhaFam id="fnO14" papel="voce" {...ov} />
      </g>
      {voa && (
        <g transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(pang + 18)}) scale(${f1(lerp(0.9, 0.6, c01((a - VOA) / (VOA_FIM - VOA))))})`}>
          <AviaoPapel rastro a={a} />
        </g>
      )}
    </g>
  );
};
const camEnvio = (a: number, de: number, ate: number): Cam => [ir(a, de, ate, 1.35, 1.4), ir(a, de, ate, 560, 575), ir(a, de, ate, 1300, 1310)];

// ================================================================== p15 · o amigo do "por um triz" recebe, abre e olha pra cima desconfiado
const SCO = { x: 520, y: 1450, s: 1.3 };
const AMIGO = { x: SCO.x - 10, y: SCO.y - 150 * SCO.s + 30, s: 1.45 };
const ANJO_AM = { x: SCO.x + 150 * SCO.s, y: SCO.y - 150 * SCO.s + 34, s: 1.08 };
const APITA = M.triz + 0.02;
const ABRE_V = M.acha - 0.05;
const CIMA = M.foi - 0.12;
const PEGO = M.sorte + 0.35;
/** celular na mão esquerda dele (ao lado do rosto, sem cobrir) — coords locais da ovelha */
const MAO_CEL = (ergue: number): P2 => [lerp(-66, -112, ergue), lerp(-92, -126, ergue)];
const cenaAmigo = (a: number) => {
  const apita = a >= APITA && a < APITA + 0.8;
  const vib = apita ? 5 * Math.sin(a * 70) * (1 - (a - APITA) / 0.8) : 0;
  const ergue = ir(a, ABRE_V - 0.2, ABRE_V + 0.12, 0, 1, sai);
  const cima = ir(a, CIMA, CIMA + 0.35, 0, 1, io);
  const pego = a >= PEGO;
  const am = {
    expr: (a < APITA ? "feliz" : a < ABRE_V ? "surpresa" : cima > 0.3 ? "firme" : "surpresa") as OvelhaFamProps["expr"],
    olhar: (cima > 0.3 ? [5, -8] : a > APITA ? [-6, 3] : [0, 2]) as P2,
    vira: cima > 0.3 ? 0.3 : -0.25, incl: lerp(0, 8, cima),
  };
  const mE = MAO_CEL(ergue);
  const cel: P2 = [AMIGO.x + (mE[0] - 6) * AMIGO.s, AMIGO.y + (mE[1] - 40) * AMIGO.s];
  return (
    <g>
      <RuaDia21 a={a} id="fnRu15" yA0={900} yA1={1200} semFaixa />
      {/* o anjo dele, exausto, sentado na garupa */}
      <g transform={`translate(${ANJO_AM.x} ${ANJO_AM.y}) scale(${ANJO_AM.s})`} filter="url(#t2)">
        <Anjo id="fnA15" a={a} pose="sentado" banquinho={false} expr={a < PEGO - 0.4 ? "sono" : !pego ? "arregalado" : "pisca"} reacao={a > PEGO - 0.4 && a < PEGO}
          vira={-0.25} olhar={pego ? [-3, 2] : [-4, 4]} asasAbertas={0.15} incl={pego ? -6 : 4}
          maoD={pego ? ANJO_REF.maos.joinha[1] : [56, -60]} maoE={[-56, -60]} brilho={0.25} />
        {/* gotinhas de suor + band-aid na testa */}
        <g transform="translate(18 -236)"><BandAid21 rot={-18} s={0.8} /></g>
        {!pego && [0, 1].map((i) => {
          const tt = ((a * 1.4 + i * 0.5) % 1);
          return <path key={i} transform={`translate(${-58 + i * 110} ${f1(-226 + 34 * tt)})`} d="M0 -10 C6 -2 9 3 9 7 C9 12 5 15 0 15 C-5 15 -9 12 -9 7 C-9 3 -6 -2 0 -10 Z" fill="#bfe3f5" stroke={L} strokeWidth={2.6} opacity={1 - tt} />;
        })}
      </g>
      <g transform={`translate(${SCO.x} ${SCO.y}) scale(${SCO.s})`} filter="url(#t2)"><Scooter21 /></g>
      {/* o amigo: jaqueta, capacete, band-aid */}
      <g transform={`translate(${AMIGO.x} ${AMIGO.y}) scale(${AMIGO.s} ${f1(AMIGO.s * resp(a, 2))})`} filter="url(#t2)">
        <Ovelha2 id="fnAm" sentada expr={am.expr} olhar={am.olhar} vira={am.vira} incl={am.incl} piscar={cima < 0.3 && pisca(a, 6)} reacao={apita && a < APITA + 0.45}
          maoD={[60, -84]} maoE={mE}
          objPeito={<Jaqueta21 id="fnAmJ" sentada />}
          objFrente={<g transform={`translate(0 18) rotate(${f1(am.incl)} 0 -134)`}><Capacete21 /><g transform="translate(30 -168)"><BandAid21 rot={24} s={0.9} /></g></g>}
          objE={
            <g transform={`translate(-6 -40) rotate(${f1(8 + vib)})`}>
              <Celular20 id="fnC15" w={70} h={124} brilho={apita ? 0.8 : ergue * 0.5}
                tela={a >= ABRE_V ? <TelaEnvio a={0} id="fnT15" aberto={0} /> : (
                  <g>
                    <rect x={-40} y={-70} width={80} height={140} fill="#cfe9f7" />
                    {a >= APITA && (
                      <g transform={`translate(0 -26) scale(${f1(back((a - APITA) / 0.3, 2))})`}>
                        <rect x={-28} y={-16} width={56} height={32} rx={8} fill="#ffffff" stroke={L} strokeWidth={2} />
                        <rect x={-24} y={-12} width={20} height={24} rx={4} fill="#3f9a8c" />
                        <path d="M-17 -5 L-10 0 L-17 5 Z" fill="#ffffff" />
                        <rect x={0} y={-8} width={20} height={5} rx={2.5} fill={L} opacity={0.6} />
                        <rect x={0} y={1} width={14} height={5} rx={2.5} fill={L} opacity={0.35} />
                        <circle cx={26} cy={-14} r={7} fill="#e0573f" stroke={L} strokeWidth={1.6} />
                      </g>
                    )}
                  </g>
                )} />
            </g>
          } />
      </g>
      {apita && (
        <g transform={`translate(${f1(cel[0])} ${f1(cel[1])})`} stroke="#e0573f" strokeWidth={6} fill="none" strokeLinecap="round">
          {[0, 1].map((i) => {
            const tt = ((a - APITA) * 2.2 + i * 0.5) % 1;
            return <g key={i} opacity={1 - tt}>{[-1, 1].map((l) => <path key={l} d={`M${l * (64 + 40 * tt)} -44 Q${l * (82 + 48 * tt)} 0 ${l * (64 + 40 * tt)} 44`} />)}</g>;
          })}
        </g>
      )}
      {cima > 0.5 && !pego && (
        <g transform={`translate(${f1(AMIGO.x + 60)} ${f1(AMIGO.y - 450)}) rotate(8)`} opacity={c01((cima - 0.5) * 3)}>
          <text x={0} y={0} textAnchor="middle" fontFamily={FONTE_T} fontSize={96} fill="#fffaf0" stroke={L} strokeWidth={10} paintOrder="stroke">?</text>
        </g>
      )}
    </g>
  );
};
const camAmigo = (a: number, de: number, ate: number): Cam => [ir(a, de, ate, 1.35, 1.42), ir(a, de, ate, 590, 605), ir(a, de, ate, 1170, 1160)];

// ================================================================== LOOP · últimos 0,6 s = QUADRO 0
const cenaLoop = (a: number) => <CenaQuadro0 a={a - DURACAO} {...estadoQ0(a - DURACAO)} id="fnq0L" />;
const hudLoop = (a: number) => <PlacaQuadro0 a={a - DURACAO} />;


// ================================================================== planos
export const PLANOS_FINAL: Plano[] = [
  // p1 · "Quatro:" — a cartinha 4 sai do rastreador e vira: "?" → VOCÊ
  { de: S.p1, xfade: 0.25, cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.05), 540, 900], cena: cenaCeuCarta, hud: hudCarta },
  // p2 · "…os anjos ficaram parados." — céu claro, formação imóvel
  { de: S.p2, xfade: 0.25, cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.07), 540, ir(a, de, ate, 1010, 960)], cena: cenaParados, hud: hudParados },
  // p3 · "Quando prenderam Jesus," — vinheta ocre: corda nos pulsos, lanças pela esquerda
  { de: S.p3, xfade: 0.25, cam: camPrisaoA, cena: cenaPrisao, hud: hud() },
  // p4 · "ele disse: eu podia pedir ao meu Pai" — olha pra cima; o céu se abre
  { de: S.p4, flash: false, cam: camPrisaoB, cena: cenaPrisao, hud: hud() },
  // p5 · "mais de doze legiões de anjos." — 12 blocos; 12 LEGIÕES; MT 26:53
  { de: S.p5, flash: false, cam: camPrisaoC, cena: cenaPrisao, hud: hudLegioes },
  // p6 · "Mais de setenta mil." — GOLPE: 72.000
  { de: S.p6, flash: false, cam: camPrisaoD, cena: cenaPrisao, hud: hud72 },
  // p7 · "No dia seguinte, pregado na cruz," — Calvário de manhã, céu cheio de anjos com espada
  { de: S.p7, xfade: 0.27, cam: camCalvA, cena: cenaCalvario, hud: hudCalvA },
  // p8 · "ele não chamou nenhum." — o comandante guarda a espada e se ajoelha; as filas se ajoelham
  { de: S.p8, xfade: 0.2, cam: camCalvB, cena: cenaCalvario, hud: hud() },
  // p9 · "Ninguém livrou Jesus." — silêncio; a luz da cruz cresce
  { de: S.p9, xfade: 0.22, cam: camCalvC, cena: cenaCalvario, hud: hudNinguem },
  // p10 · "Pra Deus poder livrar você." — GOLPE da tese: a rua de hoje
  { de: S.p10, xfade: 0.12, flash: false, cam: camRua, cena: cenaRua, hud: hudRua },
  // p11 · "E foi ele quem disse:" — Galileia: Jesus com a criança
  { de: S.p11, xfade: 0.25, cam: camGalA, cena: cenaGalileia },
  // p12 · "os anjos dos pequenos" — o anjinho sobe; a câmera sobe
  { de: S.p12, flash: false, cam: camGalB, cena: cenaGalileia },
  // p13 · "veem sempre a face do meu Pai." — anjos diante da luz; MT 18:10
  { de: S.p13, flash: false, cam: camGalC, cena: cenaGalileia, hud: hudGal },
  // p14 · "Manda esse vídeo pra quem escapou por um triz"
  { de: S.p14, xfade: 0.25, cam: camEnvio, cena: cenaEnvio },
  // p15 · "e acha que foi sorte." — o amigo recebe, abre, olha pra cima desconfiado
  { de: S.p15, xfade: 0.22, cam: camAmigo, cena: cenaAmigo },
  // loop · últimos 0,6 s = QUADRO 0
  { de: S.loop, xfade: 0.12, cam: camLoopQ0, cena: cenaLoop, hud: hudLoop },
];

// ================================================================== som
export const SFX_FINAL: { t: number; sfx: string; forca?: number }[] = [
  { t: CARTA_T0, sfx: "whoosh", forca: 0.4 },
  { t: RASTRO.revela + 0.12, sfx: "carimbo", forca: 0.55 },
  { t: S.p2 + 0.1, sfx: "vento", forca: 0.3 },
  { t: M.prenderam, sfx: "whoosh", forca: 0.35 },
  { t: ABRE, sfx: "brilho", forca: 0.5 },
  { t: M.doze - 0.05, sfx: "coral", forca: 0.55 },
  { t: M.anjosB, sfx: "carimbo", forca: 0.5 },
  { t: POUSA72, sfx: "impacto_luz", forca: 1 },
  { t: S.p7 + 0.1, sfx: "vento", forca: 0.35 },
  { t: M.pregado, sfx: "whoosh", forca: 0.3 },
  { t: GUARDA, sfx: "tum", forca: 0.45 },
  { t: M.ninguem, sfx: "papel", forca: 0.3 },
  { t: M.pra - 0.02, sfx: "impacto_luz", forca: 1 },
  { t: M.deus - 0.06, sfx: "pop", forca: 0.4 },
  { t: S.p11 + 0.1, sfx: "vento", forca: 0.25 },
  { t: SOBE, sfx: "whoosh", forca: 0.35 },
  { t: M.veem, sfx: "coral", forca: 0.5 },
  { t: M.face - 0.08, sfx: "carimbo", forca: 0.45 },
  { t: TAP, sfx: "pop", forca: 0.3 },
  { t: VOA, sfx: "whoosh", forca: 0.45 },
  { t: APITA, sfx: "plim", forca: 0.5 },
  { t: PEGO, sfx: "brilho", forca: 0.3 },
];
