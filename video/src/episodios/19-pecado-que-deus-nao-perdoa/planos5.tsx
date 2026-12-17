// Ep. 19 — PARTE 5 (66,18 → 91,0): item 3 "O QUE NÃO É" + fecho. O CLÍMAX: o objeto plantado no gancho
// (PapelLacrado "EU JÁ COMETI?" + PedraMedo nas costas) PAGA aqui — o carimbo DOURADO bate "NÃO" e a pedra cai.
//  1 "Três: o que não é."           céu claro, ovelha GRANDE com papel e pedra; 3 bolhas (prévia dos 3 "não é") + NÃO É
//  2 "pensamento que escapou"        um rabisco foge da cabeça → X vermelho carimba
//  3 "palavra na raiva"              ela pisa forte, balão "#@!" → X; ela tapa a boca
//  4 "pecado que você repete e chora" ajoelhada chorando, risquinhos |||| → X
//  5 "Quem comete… não perde o sono" fariseu roncando × ovelha acordada (tela dividida)
//  6 "Os fariseus não perderam."     close no fariseu: o ronco solta um ZZZ ENORME
//  7 "Se você tem medo de ter cometido" ela de pé no quarto, papel tremendo, coração batendo, suor
//  8 "esse medo é a prova:"          coração de pedra (parado) × coração VIVO (batendo) → VIVO!
//  9 "o Espírito Santo ainda fala com você" pomba de luz entra pela janela; ondas suaves no ouvido; o quarto clareia
// 10 "Você não cometeu."             PAGAMENTO: carimbo dourado → NÃO; confete; a pedra MEDO cai; ela sorri
// 11 "Manda pra quem…"               ela dobra o papel em avião e lança
// 12 "…vive com esse medo calado."   o avião chega na janela de alguém sozinho à noite; a janela acende quente
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { amassa, arco, congela, Rastro, tremor } from "../../estilo/dinamica";
import { M as MO, Ovelha2 } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto, ir, mola, pisca, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { ET, F, H, k01, pk, Plano } from "./comum";
import { CarimboMao, OURO_NAO } from "./elenco";
import { AviaoPapel, DEITADA, OvelhaAjoelhada, OvelhaDeitada, Pomba, PulsoCoracao } from "../18-ansiedade-falta-de-fe/elenco";
import { CamaFrente, Q18, QN18, RelogioCriado } from "../18-ansiedade-falta-de-fe/cenarios";
import { CartazCTA, Faisca5, Halo, JanelaOuro, Luz, LUZ5, mixMat, pulsoVariavel, Zzz5 } from "../18-ansiedade-falta-de-fe/extra5_pecas";
import {
  BalaoGrito, BolhaPensa, CartaoMarcas, Confete, FariseuDeitado, Gota, JanelaSozinho, JS, LinhaECG, OndasOuvido, OvelhaCarta,
  MarcaNao, PAPEL_OV, PedraCostas, PlaquinhaCarimbo, Rabisco, XCarimbo,
} from "./extra5_pecas";
import { CoracaoPedra } from "./extra4_pecas";
import { DURACAO, T, palavra as w } from "./tempos";

type Pt = [number, number];
type N = React.ReactNode;

// ------------------------------------------------------------------ tempos (palavras da narração)
const M = {
  tres: w("I3a", "Três"), oA: w("I3a", "o"), queA: w("I3a", "que"), naoA: w("I3a", "não"), eA: w("I3a", "é"),
  nao1: w("I3b", "Não", 1), pensamento: w("I3b", "pensamento"), escapou: w("I3b", "escapou"),
  nao2: w("I3b", "Não", 2), palavra: w("I3b", "palavra"), raiva: w("I3b", "raiva"),
  nao3: w("I3b", "Não", 3), aquele: w("I3b", "aquele"), pecado3: w("I3b", "pecado"), voce3: w("I3b", "você"), repete: w("I3b", "repete"), chora: w("I3b", "chora"),
  quem: w("I3c", "Quem"), comete: w("I3c", "comete"), naoC: w("I3c", "não", 1), perde: w("I3c", "perde"), sono: w("I3c", "sono"), ele: w("I3c", "ele"),
  os: w("I3c", "Os"), fariseus: w("I3c", "fariseus"), perderam: w("I3c", "perderam"),
  se: w("F1", "Se"), medo1: w("F1", "medo", 1), cometido: w("F1", "cometido"), esse: w("F1", "esse"), medo2: w("F1", "medo", 2), prova: w("F1", "prova"),
  oF: w("F1", "o"), espirito: w("F1", "Espírito"), santo: w("F1", "Santo"), ainda: w("F1", "ainda"), fala: w("F1", "fala"), voceF: w("F1", "você", 2),
  voce2: w("F2", "Você"), naoF: w("F2", "não"), cometeu: w("F2", "cometeu"),
  manda: w("F4", "Manda"), quem4: w("F4", "quem"), vive: w("F4", "vive"), medo4: w("F4", "medo"), calado: w("F4", "calado"),
};

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const f1 = (n: number) => n.toFixed(1);
const sino = Easing.inOut(Easing.sin);
const ease = Easing.out(Easing.cubic);
/** decaimento exponencial depois de t (0 antes) */
const pulsoT = (a: number, t: number, v = 6) => (a < t ? 0 : Math.exp(-(a - t) * v));
const resp = (a: number, k = 2.4, amp = 0.012) => 1 + amp * Math.sin(a * k);

/** camada SVG 1920x1080 */
const V: React.FC<{ children: N }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
/** grupo posicionado com o tremor de tinta v2 */
const G: React.FC<{ x: number; y: number; s?: number; rot?: number; sx?: number; sy?: number; op?: number; t2?: boolean; children: N }> = ({ x, y, s = 1, rot = 0, sx = 1, sy = 1, op, t2 = true, children }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${(s * sx).toFixed(4)} ${(s * sy).toFixed(4)})`} filter={t2 ? "url(#t2)" : undefined} opacity={op}>{children}</g>
);
/** sobrancelhas bravas + bochechas vermelhas (coordenadas da Ovelha2) */
const Brava: React.FC<{ k: number; vira?: number }> = ({ k, vira = 0 }) => {
  if (k <= 0) return null;
  const dx = vira * 16;
  return (
    <g transform={`translate(${f1(dx)} 0)`} opacity={c01(k * 2)}>
      <ellipse cx={-43} cy={-174} rx={15} ry={9} fill="#e2574a" opacity={0.55 * k} />
      <ellipse cx={43} cy={-174} rx={15} ry={9} fill="#e2574a" opacity={0.55 * k} />
      <path d="M-40 -214 L-12 -203 M40 -214 L12 -203" stroke={MO.linha} strokeWidth={5.5} strokeLinecap="round" />
    </g>
  );
};
/** fumacinha de raiva saindo das orelhas (coordenadas da Ovelha2) */
const Vapor: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k <= 0) return null;
  return (
    <g>
      {[-1, 1].map((l) => [0, 1, 2].map((i) => {
        const ph = (a * 1.6 + i / 3 + (l > 0 ? 0.15 : 0)) % 1;
        const x = l * (104 + ph * 60), y = -214 - ph * 100, r = 10 + ph * 16;
        return (
          <g key={`${l}${i}`} transform={`translate(${f1(x)} ${f1(y)})`} opacity={f1(k * Math.min(1, (1 - ph) * 2.5))}>
            <circle cx={-r * 0.6} cy={0} r={f1(r)} fill="#ffffff" stroke={MO.linha} strokeWidth={3.4} />
            <circle cx={r * 0.6} cy={-r * 0.3} r={f1(r * 0.9)} fill="#ffffff" stroke={MO.linha} strokeWidth={3.4} />
            <circle cx={0} cy={-r * 0.7} r={f1(r * 0.8)} fill="#ffffff" stroke={MO.linha} strokeWidth={3.4} />
            <circle cx={-r * 0.6} cy={0} r={f1(r * 0.7)} fill="#ffffff" /><circle cx={r * 0.6} cy={-r * 0.3} r={f1(r * 0.6)} fill="#ffffff" />
          </g>
        );
      }))}
    </g>
  );
};
/** gotas de suor (coordenadas da Ovelha2) */
const Suor: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k <= 0) return null;
  return (
    <g>
      {[0, 1].map((i) => {
        const ph = (a * 0.9 + i * 0.5) % 1;
        const x = i ? 76 : -78, y = -236 + ph * 70;
        return <path key={i} transform={`translate(${x} ${f1(y)}) scale(${f1(0.42 * k)})`} d="M0 -34 C10 -18 22 -4 22 10 C22 24 12 32 0 32 C-12 32 -22 24 -22 10 C-22 -4 -10 -18 0 -34 Z" fill="#bfe0f0" stroke={MO.linha} strokeWidth={6} opacity={f1(Math.min(1, (1 - ph) * 3))} />;
      })}
    </g>
  );
};
/** clarão (antes/depois de cortes "de luz") */
const Clarao: React.FC<{ k: number; cor?: string }> = ({ k, cor = "#fff6dc" }) => (k > 0.002 ? <rect x={-200} y={-200} width={2320} height={1480} fill={cor} opacity={c01(k)} /> : null);

// ------------------------------------------------------------------ cena da ovelha no céu (planos 1, 10, 11)
const OX = 1040, OY = 940, OS = 1.9;
/** centro do papel na tela (ovelha no céu) */
const PAP: Pt = [OX + PAPEL_OV.x * OS, OY + PAPEL_OV.y * OS];

// ------------------------------------------------------------------ quarto (planos 7, 9)
const QX = 1330, QY = 965, QS = 1.6;

// ================================================================== PLANOS
export const PLANOS5: Plano[] = [
  // 1 · I3a "Três: o que não é." — céu claro, a ovelha GRANDE com o papel lacrado tremendo e a pedra MEDO nas costas.
  //     Em "o / que / não" pipocam 3 bolhas com a prévia (rabisco, #@!, lágrima); em "é" a etiqueta NÃO É.
  {
    de: T.I3a - 0.1, virada: true,
    cam: (a, de) => camEntre(a, de, M.nao1, [1.0, 960, 540], [1.07, 900, 545], sino),
    cena: (a) => {
      const ve = k01(a, M.tres + 0.35, M.tres + 0.7);
      const bolhas: [number, number, number, N][] = [
        [300, 650, M.oA - 0.02, <Rabisco a={a} s={0.78} cara={false} />],
        [520, 470, M.queA - 0.02, <g transform="scale(0.36)"><BalaoGrito a={a} k={1} treme={0.6} /></g>],
        [745, 640, M.naoA - 0.02, <Gota s={1.5} />],
      ];
      const cabeca: Pt = [OX - 20, OY - OS * 200];
      return (
        <>
          <F n="ep14/ceuClaro" />
          <V>
            <G x={OX} y={OY} s={OS} sy={resp(a, 2.6, 0.014)}>
              <OvelhaCarta id="p51" a={a} treme={0.6} pedra={<PedraCostas />} expr="medo" orelha={0.35}
                olhar={ve > 0.5 ? [-4, -2] : [0, 4]} vira={-0.35 * ve} piscar={pisca(a, 3)} />
            </G>
            {bolhas.map(([x, y, t, ic], i) => {
              const k = pk(a, t, 0.32);
              if (k <= 0) return null;
              const dx = cabeca[0] - x, dy = cabeca[1] - y, d = Math.hypot(dx, dy);
              const fl = Math.sin(a * 2.2 + i * 1.3) * 6;
              return (
                <G key={i} x={x} y={y + fl}>
                  <BolhaPensa k={k} r={84} cauda={[(dx / d) * 120, (dy / d) * 120]}>{ic}</BolhaPensa>
                </G>
              );
            })}
          </V>
        </>
      );
    },
    hud: () => <H>{ET("NÃO É…", M.eA, 520, 830, 92, -4, COR.verm)}</H>,
  },

  // 2 · "Não é um pensamento que escapou." — close: um rabisco escuro PULA da cabeça dela e foge em arco; ela leva os
  //     cascos à boca; em "escapou" o X vermelho desce e carimba o pensamento (hit-stop).
  {
    de: M.nao1 - 0.1,
    cam: (a, de) => camEntre(a, de, M.nao2, [1.0, 1000, 560], [1.06, 900, 540], sino),
    tremor: (a) => tremor(a, [M.escapou + 0.42], 14, 0.35),
    cena: (a) => {
      const XT = M.escapou + 0.42;
      const b = congela(a, [XT], 4);
      const X0 = 1190, Y0 = 1190, S0 = 2.55;
      const topo: Pt = [X0 - 10, Y0 - S0 * 300];
      const alvo: Pt = [560, 500];
      const sai = M.pensamento + 0.05, foge = M.escapou - 0.02, chega = M.escapou + 0.36;
      const kp = pk(b, sai, 0.3);
      const sobe = c01((b - sai) / 0.35);
      const pre: Pt = [topo[0] + 10 * Math.sin(b * 9), topo[1] - 130 * Easing.out(Easing.back(2))(sobe)];
      const voo = (t: number): Pt => arco(t, foge, chega, pre, alvo, 130, Easing.inOut(Easing.quad)).slice(0, 2) as Pt;
      const pos: Pt = b < foge ? pre : b < chega ? voo(b) : [alvo[0] + 6 * Math.sin(b * 7), alvo[1] + 4 * Math.cos(b * 5)];
      const susto = b > foge - 0.05;
      const cobre = k01(b, foge + 0.05, foge + 0.3);
      return (
        <>
          <F n="ep14/campo" />
          <V>
            <G x={X0} y={Y0} s={S0} sy={resp(a, 2.8, 0.012)}>
              <Ovelha2 id="p52" expr={susto ? "surpresa" : "medo"} reacao={b > sai && b < sai + 0.5} orelha={0.1}
                olhar={susto ? [-4.5, -1] : [0, -4.5]} vira={susto ? -0.45 : 0} piscar={!susto && pisca(a, 1)}
                maoE={[lerp(-70, -34, cobre), lerp(-62, -150, cobre)]} maoD={cobre > 0 ? [lerp(34, 40, cobre), lerp(-138, -146, cobre)] : [34, -138]} />
            </G>
            {b > foge && b < chega && <Rastro a={b} pos={voo} larg={44} cor="#5a4a52" min={30} />}
            {kp > 0 && (
              <g transform={`translate(${f1(pos[0])} ${f1(pos[1])}) rotate(${f1(b > foge ? (b - foge) * 260 : 0)}) scale(${f1(kp * 2.0)})`} filter="url(#t2)">
                <Rabisco a={b} />
              </g>
            )}
            <XCarimbo a={a} t={XT} x={alvo[0]} y={alvo[1]} tam={290} />
            <Impacto a={a} de={XT} x={alvo[0]} y={alvo[1]} r={190} n={12} />
          </V>
        </>
      );
    },
  },

  // 3 · "Não é uma palavra na raiva." — ela fica BRAVA (vapor, bochecha vermelha), pisa forte em "palavra" e solta o
  //     balão "#@!"; em "raiva" o balão treme; o X carimba; ela tapa a boca, envergonhada.
  {
    de: M.nao2 - 0.1,
    cam: (a, de) => camEntre(a, de, M.nao3, [1.02, 980, 540], [1.1, 1040, 520], sino),
    tremor: (a) => tremor(a, [M.palavra, M.raiva + 0.34], 12, 0.32),
    cena: (a) => {
      const XT = M.raiva + 0.34;
      const b = congela(a, [XT], 4);
      const X0 = 1260, Y0 = 1000, S0 = 2.05;
      const pisa = M.palavra;
      const [sx, sy] = amassa(b, [pisa, M.raiva], 0.12, 0.3);
      const brava = k01(b, M.nao2, M.nao2 + 0.3) * (1 - k01(b, XT + 0.12, XT + 0.3));
      const grita = b >= pisa - 0.04 && b < XT + 0.1;
      const tapa = k01(b, XT + 0.12, XT + 0.32);
      const kb = b < XT + 0.15 ? pk(b, pisa - 0.02, 0.32) : 1 - k01(b, XT + 0.15, XT + 0.35);
      const BX = 700, BY = 470;
      return (
        <>
          <F n="ep18/diaRua" />
          <V>
            <G x={X0} y={Y0} s={S0} sx={sx} sy={sy * resp(a, 4, 0.016 * brava)}>
              <g>
                <Ovelha2 id="p53" expr={tapa > 0.3 ? "medo" : grita ? "fala" : "firme"} boca={grita ? 0.6 + 0.4 * Math.abs(Math.sin(b * 18)) : undefined}
                  vira={-0.3} olhar={tapa > 0.3 ? [-2, 2] : [-3, 0]} piscar={tapa > 0.3 && pisca(a, 6)} reacao={tapa > 0.3}
                  passo={b < pisa + 0.1 ? -0.5 * c01((b - (pisa - 0.25)) / 0.25) * (1 - c01((b - pisa) / 0.1)) : 0}
                  maoE={tapa > 0 ? [lerp(-86, -24, tapa), lerp(-120, -158, tapa)] : [-92, -128 + 6 * Math.sin(b * 12)]}
                  maoD={tapa > 0 ? [lerp(86, 28, tapa), lerp(-120, -154, tapa)] : [92, -128 + 6 * Math.cos(b * 12)]} />
                <Brava k={brava} vira={-0.3} />
                <Vapor a={b} k={brava * (b > M.raiva ? 1 : 0.6)} />
              </g>
            </G>
            <Poeira a={a} de={pisa} x={X0 - 40} y={Y0} s={1.3} />
            <G x={BX} y={BY} rot={-4} t2={false}>
              <g filter="url(#t2)"><BalaoGrito a={b} k={kb} cauda={[270, 110]} treme={b > M.raiva ? 1.6 : 0.8} /></g>
            </G>
            <XCarimbo a={a} t={XT} x={BX} y={BY} tam={300} rot={5} />
            <Impacto a={a} de={XT} x={BX} y={BY} r={200} n={12} />
          </V>
        </>
      );
    },
  },

  // 4 · "Não é aquele pecado que você repete e chora." — madrugada: ela de joelhos ao lado da cama, orando e chorando;
  //     um cartão "DE NOVO…" ganha risquinhos (||||, riscado, mais um…) em cada palavra; em "chora" soluça; X no cartão.
  {
    de: M.nao3 - 0.1,
    cam: (a, de) => camEntre(a, de, M.quem, [1.0, 960, 545], [1.1, 900, 560], sino),
    tremor: (a) => tremor(a, [M.chora + 0.36], 12, 0.32),
    cena: (a) => {
      const XT = M.chora + 0.36;
      const b = congela(a, [XT], 4);
      const ts = [M.aquele - 0.02, M.pecado3, M.pecado3 + 0.22, M.voce3 - 0.02, M.repete + 0.02, M.repete + 0.28, M.repete + 0.48, M.chora - 0.02];
      const soluco = b > M.repete - 0.1 ? Math.max(0, Math.sin((b - M.repete) * 13)) * (b > M.chora ? 1 : 0.5) : 0;
      const choro = k01(b, M.repete, M.chora + 0.1);
      const olhaX = b > XT + 0.08;
      const CX = 600, CY = 560;
      return (
        <>
          <F n="ep18/quartoMadrugada" />
          <V>
            <G x={1290} y={1010} s={2.05} sy={1 - 0.025 * soluco} t2={false}>
              <Luz id="p54L" m={LUZ5.noite}>
                <OvelhaAjoelhada id="p54" expr={olhaX ? "surpresa" : choro > 0.4 ? "chora" : "reza"} lagrima={olhaX ? 0.4 : choro}
                  incl={olhaX ? -4 : 6 + 3 * soluco} vira={olhaX ? -0.5 : -0.15} olhar={olhaX ? [-4.5, -1] : [0, 2]} orelha={olhaX ? 0.2 : 0.6} reacao={olhaX && b < XT + 0.7}
                  maoE={olhaX ? [-60, -96] : [-10, -112 + 3 * soluco]} maoD={olhaX ? [60, -96] : [10, -112 + 3 * soluco]} />
              </Luz>
            </G>
            {/* lágrimas pingando */}
            {choro > 0.3 && !olhaX && [0, 1].map((i) => {
              const ph = (b * 1.4 + i * 0.5) % 1;
              return <path key={i} transform={`translate(${1290 + (i ? 30 : -30) * 2.05} ${f1(1010 - 2.05 * 150 + ph * 170)}) scale(0.6)`} d="M0 -14 q10 16 0 24 q-10 -8 0 -24 z" fill="#bfdcea" stroke={MO.linha} strokeWidth={4} opacity={f1(1 - ph)} />;
            })}
            <G x={CX} y={CY + 5 * Math.sin(a * 1.8)} rot={-4} s={pk(a, M.nao3 + 0.05, 0.35)}>
              <CartaoMarcas a={b} ts={ts} />
            </G>
            <XCarimbo a={a} t={XT} x={CX} y={CY} tam={320} rot={-4} />
            <Impacto a={a} de={XT} x={CX} y={CY} r={210} n={12} />
          </V>
        </>
      );
    },
  },

  // 5 · I3c "Quem comete esse pecado não perde o sono por ele." — o fariseu dorme de boca aberta, roncando, satisfeito;
  //     em "não perde" a tela DIVIDE: do outro lado, a ovelha acordada na cama, olhos arregalados, coração batendo.
  {
    de: M.quem - 0.1,
    cam: (a, de, ate) => camEntre(a, de, ate, [1.03, 960, 540], [1.0, 960, 540], sino),
    cena: (a) => {
      const k = ir(a, M.naoC - 0.12, M.naoC + 0.28, 0, 1, Easing.inOut(Easing.cubic));
      const tL = `translate(${f1(lerp(-480, -960, k))}px, ${f1(lerp(-382, -402, k))}px) scale(1.5)`;
      const tR = `translate(${f1(lerp(1140, 240, k))}px, -392px) scale(1.5)`;
      const topo = lerp(1960, 1000, k), base = lerp(1900, 920, k);
      const ronco = c01(Math.sin(((a * 0.5) % 1) * Math.PI * 2) * 1.2);
      const ping = pulsoT(a, M.sono, 3);
      return (
        <>
          <div style={{ position: "absolute", inset: 0, clipPath: `polygon(0 0, ${f1(topo)}px 0, ${f1(base)}px 100%, 0 100%)` }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: tL }}>
              <QuartoFariseu a={a} id="p55a" ronco={ronco} />
            </div>
          </div>
          {k > 0.001 && (
            <div style={{ position: "absolute", inset: 0, clipPath: `polygon(${f1(topo)}px 0, 1920px 0, 1920px 100%, ${f1(base)}px 100%)` }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: tR }}>
                <QuartoAcordada a={a} id="p55b" ping={ping} />
              </div>
            </div>
          )}
          {k > 0.3 && (
            <V>
              <g transform={`translate(1745 ${f1(330)}) scale(${f1((1.25 + 0.3 * ping) * Math.min(1, (k - 0.3) / 0.4))})`} filter="url(#t2)"><RelogioCriado hora="03:12" brilho={0.85 + 0.15 * Math.sin(a * 6)} /></g>
            </V>
          )}
          {k > 0.001 && (
            <V>
              <path d={`M${f1(topo)} -20 L${f1(lerp(topo, base, 0.25) + 10)} 270 L${f1(lerp(topo, base, 0.5) - 8)} 540 L${f1(lerp(topo, base, 0.75) + 9)} 810 L${f1(lerp(topo, base, 0.82))} 905`}
                stroke="#f6edd8" strokeWidth={16} fill="none" strokeLinejoin="round" />
              <path d={`M${f1(topo)} -20 L${f1(lerp(topo, base, 0.25) + 10)} 270 L${f1(lerp(topo, base, 0.5) - 8)} 540 L${f1(lerp(topo, base, 0.75) + 9)} 810 L${f1(lerp(topo, base, 0.82))} 905`}
                stroke={MO.linha} strokeWidth={5} fill="none" strokeLinejoin="round" />
            </V>
          )}
        </>
      );
    },
    hud: (a) => (
      <H>
        {a > M.naoC + 0.2 && ET("FARISEU", M.naoC + 0.2, 470, 880, 58, -3)}
        {a > M.naoC + 0.35 && ET("VOCÊ", M.naoC + 0.35, 1450, 880, 58, 3, COR.verm)}
      </H>
    ),
  },

  // 6 · "Os fariseus não perderam." — close no fariseu: ele puxa o ar (boca abre, peito sobe)… e em "perderam" o ronco
  //     solta um ZZZ ENORME que estoura pra cima (tremor). Dorme feliz.
  {
    de: M.os - 0.1,
    cam: (a, de) => camEntre(a, de, M.se, [1.5, 960, 600], [1.62, 1010, 585], sino),
    tremor: (a) => tremor(a, [M.perderam + 0.02], 16, 0.4),
    cena: (a) => {
      const HIT = M.perderam + 0.02;
      const ins = a < HIT ? k01(a, M.os, HIT - 0.05) : 0.25 + 0.2 * Math.max(0, Math.sin((a - HIT) * 4));
      return (
        <>
          <QuartoFariseu a={a} id="p56" ronco={ins} sobe={a < HIT ? ins : 0} zzz={false} />
          <V>
            {a < HIT && <g transform={`translate(${960 + 60} ${690 - 150})`}><Zzz5 a={a} s={0.9} /></g>}
            <ZzzGrande a={a} t={HIT} x={1000} y={570} />
            <Impacto a={a} de={HIT} x={960} y={600} r={120} n={10} />
          </V>
        </>
      );
    },
  },

  // 7 · F1 "Se você tem medo de ter cometido," — no quarto, de pé, segurando o papel lacrado que TREME;
  //     o coração dispara (TUM); suor; em "cometido" ela aperta o papel e olha pra câmera com lágrima.
  {
    de: M.se - 0.1, virada: true,
    cam: (a, de) => camEntre(a, de, M.esse, [1.05, 1180, 600], [1.3, 1320, 650], sino),
    cena: (a) => {
      const aperta = k01(a, M.cometido, M.cometido + 0.35);
      const medo = k01(a, M.medo1 - 0.1, M.medo1 + 0.2);
      const bpm = 120 + 30 * medo;
      return (
        <>
          <F n="ep18/quartoMadrugada" />
          <V>
            <G x={QX} y={QY} s={QS} sy={resp(a, 3.2, 0.016)} t2={false}>
              <Luz id="p57L" m={LUZ5.noite}>
                <OvelhaCarta id="p57" a={a} treme={0.5 + 0.8 * medo} pedra={<PedraCostas />} expr="medo" orelha={0.45}
                  lagrima={aperta * 0.6} olhar={aperta > 0.5 ? [0, 0] : [0, 4.5]} vira={0} piscar={pisca(a, 2)}
                  papelDy={22 - 26 * aperta} papelS={0.6 - 0.04 * aperta}
                  coracao={<g transform="translate(-40 -116) scale(0.36)"><PulsoCoracao a={a} bpm={bpm} texto={false} /></g>} />
                <Suor a={a} k={medo} />
              </Luz>
            </G>
            <g transform={`translate(${QX - 210} ${QY - 330})`}><PulsoTexto a={a} bpm={bpm} /></g>
          </V>
        </>
      );
    },
  },

  // 8 · "esse medo é a prova:" — coração de PEDRA (fariseu: linha reta) × coração VIVO (você: bate forte). Em "prova", VIVO!
  {
    de: M.esse - 0.1,
    cam: (a, de) => camEntre(a, de, M.oF, [1.0, 960, 540], [1.1, 1080, 540], sino),
    tremor: (a) => tremor(a, [M.prova + 0.04], 10, 0.3),
    cena: (a) => {
      const kv = pk(a, M.medo2 - 0.04, 0.35), kp = pk(a, M.medo2 + 0.38, 0.35);
      const prova = pulsoT(a, M.prova + 0.04, 3);
      const vivo = k01(a, M.prova, M.prova + 0.3);
      return (
        <>
          <F n="ep14/ceuClaro" style={{ filter: "saturate(0.6) brightness(1.05)" }} />
          <V>
            <rect x={-100} y={-100} width={2120} height={1280} fill="#f6edd8" opacity={0.55} />
            <Halo x={1300} y={470} rx={360 + 60 * prova} ry={320 + 60 * prova} op={0.4 + 0.5 * vivo} id="p58h" cor="#f5a08f" />
            {/* coração de pedra (fariseu) */}
            {kp > 0 && (
              <g>
                <G x={600} y={470} s={2.3 * kp}><CoracaoPedra cinza={1} pedra={1} racha={1} id="p58cp" /></G>
                <g transform="translate(340 690)" opacity={c01(kp)}><LinhaECG a={a} w={520} bpm={0} cor="#8d877c" /></g>
                <text x={600} y={820} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill="#7d776e" opacity={c01(kp)}>FARISEU</text>
              </g>
            )}
            {/* coração vivo (você) */}
            {kv > 0 && (
              <g>
                <G x={1300} y={470} s={kv * (1 + 0.12 * prova)}><PulsoCoracao a={a} bpm={128} s={2.5} texto={false} /></G>
                <g transform="translate(1040 690)" opacity={c01(kv)}><LinhaECG a={a} w={520} bpm={128} /></g>
                <text x={1300} y={820} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={56} fill="#c8372d" opacity={c01(kv)}>VOCÊ</text>
              </g>
            )}
            <Brilhos a={a} pts={a > M.prova ? [[1080, 300, 22], [1530, 330, 18], [1560, 600, 16]] : []} cor="#ffe3d8" />
          </V>
        </>
      );
    },
    hud: () => <H>{ET("VIVO!", M.prova + 0.04, 1300, 215, 110, -5, COR.verm)}</H>,
  },

  // 9 · "o Espírito Santo ainda fala com você." — a pomba de LUZ entra pela janela, vem até o ouvido dela; ondas suaves;
  //     ela vira, para de tremer, o coração acalma; o quarto clareia (madrugada → paz) e tudo vira luz.
  {
    de: M.oF - 0.1,
    cam: (a, de) => camEntre(a, de, T.F2 - 0.1, [1.04, 1060, 560], [1.26, 1380, 620], sino),
    cena: (a) => {
      const ENT = M.espirito - 0.1, CHEGA = M.ainda + 0.05;
      const jan: Pt = [Q18.jan.x + Q18.jan.w / 2, Q18.jan.y + Q18.jan.h / 2];
      const pouso: Pt = [QX + QS * 165, QY - QS * 250];
      const voo = (t: number) => arco(t, ENT, CHEGA, jan, pouso, 170, Easing.inOut(Easing.sin));
      const [px, py] = a < ENT ? jan : a < CHEGA ? voo(a) : [pouso[0] + 6 * Math.sin(a * 2.5), pouso[1] + 8 * Math.sin(a * 3.1)];
      const kpom = k01(a, ENT - 0.15, ENT + 0.15);
      const paz = ir(a, M.santo, T.F2 - 0.3, 0, 1, Easing.inOut(Easing.quad));
      const ouve = k01(a, M.fala - 0.15, M.fala + 0.3);
      const doce = k01(a, M.fala + 0.3, M.voceF + 0.2);
      const [aE, bpm] = pulsoVariavel(a, 140, 72, M.fala, M.voceF + 0.5);
      const ouvido: Pt = [QX + QS * 98, QY - QS * 200];
      const flash = k01(a, T.F2 - 0.42, T.F2 - 0.1);
      return (
        <>
          <F n="ep18/quartoMadrugada" />
          {paz > 0.002 && <F n="ep18/quartoMadrugadaPaz" style={{ opacity: paz }} />}
          <V>
            <JanelaOuro k={k01(a, ENT - 0.2, ENT + 0.3) * 0.6 + 0.4 * paz} a={a} x={Q18.jan.x} y={Q18.jan.y} w={Q18.jan.w} h={Q18.jan.h} flash={pulsoT(a, ENT, 4)} id="p59j" />
            <rect x={-100} y={-100} width={2120} height={1280} fill="#ffd877" opacity={0.12 * paz} style={{ mixBlendMode: "screen" }} />
            <Halo x={QX} y={QY - 250} rx={420} ry={420} op={0.55 * doce} id="p59h" />
            <G x={QX} y={QY} s={QS} sy={resp(a, 3, 0.014)} t2={false}>
              <Luz id="p59L" m={mixMat(LUZ5.noite, LUZ5.paz, paz)}>
                <OvelhaCarta id="p59" a={a} treme={0.9 * (1 - ouve)} pedra={<PedraCostas />} expr={doce > 0.4 ? "doce" : ouve > 0.2 ? "surpresa" : "medo"} orelha={lerp(0.45, 0, ouve)}
                  olhar={ouve > 0.1 ? [4.5, -2] : [3 * kpom, 3 - 6 * kpom]} vira={0.45 * ouve} piscar={pisca(a, 4) && ouve < 0.5} papelDy={-4}
                  coracao={<g transform="translate(-40 -116) scale(0.36)"><PulsoCoracao a={aE} bpm={bpm} texto={false} /></g>} />
                <Suor a={a} k={1 - ouve} />
              </Luz>
            </G>
            {kpom > 0 && a > ENT && a < CHEGA && <Rastro a={a} pos={(t) => voo(t).slice(0, 2) as Pt} larg={30} cor="#ffe6a0" min={30} />}
            {kpom > 0 && (
              <g transform={`translate(${f1(px)} ${f1(py)}) scale(${f1(-1.65 * kpom)} ${f1(1.65 * kpom)})`} filter="url(#t2)">
                <Halo x={0} y={0} rx={150} ry={130} op={0.9} id="p59ph" />
                <Pomba fase={a * 2.6} brilho={1} />
              </g>
            )}
            <OndasOuvido a={a} de={[px - 40, py + 10]} ate={ouvido} k={ouve * (1 - k01(a, M.voceF + 0.5, T.F2))} />
            <Faisca5 a={a} x={px} y={py + 80} w={200} h={220} n={7} op={kpom} seed={3} />
            <Clarao k={flash * 0.9} />
          </V>
        </>
      );
    },
  },

  // 10 · F2 "Você não cometeu." — O PAGAMENTO. Céu claro de novo (o mesmo enquadramento do item 3). Close no papel:
  //      o CARIMBO DOURADO desce, sobe (antecipação) e bate em "não" → NÃO dourado. Hit-stop, clarão, confete.
  //      A câmera abre: a pedra MEDO escorrega das costas e cai (tchum, poeira); ela dá um pulinho e SORRI, grande.
  {
    de: M.voce2 - 0.1,
    cam: (a, de) => {
      const HIT = M.naoF;
      if (a < HIT + 0.3) return camEntre(a, de, HIT, [1.34, PAP[0] + 70, PAP[1] - 200], [1.44, PAP[0] + 40, PAP[1] - 170], sino);
      return camEntre(a, HIT + 0.3, HIT + 0.85, [1.44, PAP[0] + 40, PAP[1] - 170], [1.12, 1080, 600], Easing.inOut(Easing.cubic));
    },
    tremor: (a) => tremor(a, [M.naoF, M.cometeu + 0.46], 20, 0.42),
    cena: (a) => {
      const HIT = M.naoF, FALL = M.cometeu + 0.12, LAND = M.cometeu + 0.46;
      const b = congela(a, [HIT], 4);
      // carimbo: entra de cima, paira, ANTECIPA subindo, bate, fica, sai
      const ent = mola(b, T.F2 - 0.12, { damping: 13, stiffness: 170 });
      const P_ENT: Pt = [1900, -380], P_PAIRA: Pt = [PAP[0] + 250, PAP[1] - 330], P_ALTO: Pt = [PAP[0] + 300, PAP[1] - 430], P_SAI: Pt = [1950, -520];
      let cx: number, cy: number, cRot: number;
      if (b < HIT - 0.2) { cx = lerp(P_ENT[0], P_PAIRA[0], ent); cy = lerp(P_ENT[1], P_PAIRA[1], ent) + 8 * Math.sin(b * 6); cRot = 24 + 3 * Math.sin(b * 4); }
      else if (b < HIT - 0.06) { const u = Easing.out(Easing.quad)(c01((b - (HIT - 0.2)) / 0.14)); cx = lerp(P_PAIRA[0], P_ALTO[0], u); cy = lerp(P_PAIRA[1], P_ALTO[1], u); cRot = lerp(24, 32, u); }
      else if (b < HIT) { const u = Easing.in(Easing.quad)(c01((b - (HIT - 0.06)) / 0.06)); cx = lerp(P_ALTO[0], PAP[0], u); cy = lerp(P_ALTO[1], PAP[1], u); cRot = lerp(32, -6, u); }
      else if (b < M.cometeu + 0.05) { cx = PAP[0]; cy = PAP[1]; cRot = -6; }
      else { const u = Easing.in(Easing.cubic)(c01((b - (M.cometeu + 0.05)) / 0.45)); cx = lerp(PAP[0], P_SAI[0], u); cy = lerp(PAP[1], P_SAI[1], u); cRot = lerp(-6, 30, u); }
      const sq = b >= HIT && b < HIT + 0.18 ? 1 - 0.12 * Math.exp(-(b - HIT) * 14) : b > HIT - 0.2 && b < HIT - 0.06 ? 1.05 : 1;
      const marcou = b >= HIT;
      // pedra
      const fall = c01((b - FALL) / (LAND - FALL));
      const pdx = 240 * Easing.out(Easing.quad)(fall), pdy = 250 * Easing.in(Easing.quad)(fall) - (b > FALL - 0.12 && b < FALL ? 18 * Math.sin(((b - (FALL - 0.12)) / 0.12) * Math.PI) : 0);
      const prot = 34 * fall;
      const pss = amassa(b, [LAND], 0.2, 0.3);
      const caiu = b >= LAND;
      // ovelha
      const [sx, sy] = amassa(b, [HIT, FALL + 0.05], 0.1, 0.3);
      const pulo = b > FALL ? 46 * Math.max(0, Math.sin(c01((b - FALL) / 0.42) * Math.PI)) : 0;
      const alivio = b > FALL;
      const expr = b < HIT - 0.2 ? "medo" : b < HIT ? "reza" : b < FALL ? "surpresa" : "ri";
      const ouro = k01(b, HIT, HIT + 0.6);
      return (
        <>
          <F n="ep14/ceuClaro" />
          <V>
            <rect x={-100} y={-100} width={2120} height={1280} fill="#ffe7a0" opacity={0.12 * ouro} style={{ mixBlendMode: "screen" }} />
            <Halo x={PAP[0]} y={PAP[1] - 120} rx={700 * (0.5 + 0.5 * ouro)} ry={560 * (0.5 + 0.5 * ouro)} op={0.6 * ouro} id="p510h" />
            <g transform={`rotate(${f1(a * 5)} ${PAP[0]} ${PAP[1] - 100})`} opacity={0.3 * ouro}>
              {Array.from({ length: 18 }, (_, i) => {
                const g = (i / 18) * Math.PI * 2;
                return <path key={i} d={`M${PAP[0]} ${PAP[1] - 100} L${f1(PAP[0] + Math.cos(g - 0.06) * 1400)} ${f1(PAP[1] - 100 + Math.sin(g - 0.06) * 1400)} L${f1(PAP[0] + Math.cos(g + 0.06) * 1400)} ${f1(PAP[1] - 100 + Math.sin(g + 0.06) * 1400)} Z`} fill="#fff3c4" />;
              })}
            </g>
            {/* pedra caída no chão (depois da queda fica fora da ovelha) */}
            <G x={OX} y={OY - pulo} s={OS} sx={sx} sy={sy}>
              <OvelhaCarta id="p510" a={b} treme={marcou ? 0 : 0.9} marca={<MarcaNao k={marcou ? 1 : 0} brilho={0.3 + 0.7 * pulsoT(b, HIT, 1.4)} />} brilhoPapel={pulsoT(b, HIT, 1.6)}
                pedra={!caiu ? <PedraCostas dx={pdx} dy={pdy + pulo / OS} rot={prot} /> : undefined} alcas={!alivio}
                expr={expr} reacao={b > HIT && b < HIT + 0.5} orelha={alivio ? -0.15 : 0.4} olhar={b < HIT ? [0, 4.5] : alivio ? [0, 0] : [0, 3]}
                piscar={false} />
            </G>
            {caiu && <G x={OX + OS * pdx} y={OY} s={OS} rot={0}><g transform={`rotate(${f1(prot)}) scale(${f1(pss[0])} ${f1(pss[1])})`}><PedraLaChao racha={k01(b, LAND, LAND + 0.15)} /></g></G>}
            <Poeira a={a} de={LAND} x={OX + OS * 240} y={OY + 6} s={2.2} />
            <Impacto a={a} de={LAND} x={OX + OS * 240} y={OY - 120} r={150} n={10} />
            {/* o carimbo dourado */}
            {b < HIT && <Halo x={cx} y={cy - 200} rx={210} ry={210} op={0.5} id="p510ch" />}
            {b < M.cometeu + 0.5 && (
              <g transform={`translate(${f1(cx)} ${f1(cy)}) rotate(${f1(cRot)}) scale(${f1(1.04 / sq)} ${f1(1.04 * sq)})`} filter="url(#t2)">
                <CarimboMao texto="" cor={OURO_NAO} dourado brilho={0} />
                <PlaquinhaCarimbo />
              </g>
            )}
            <Confete a={a} t={HIT + 4 / 30} x={PAP[0]} y={PAP[1] - 40} n={44} forca={1.1} />
            <Brilhos a={a} pts={b > HIT ? [[PAP[0] - 230, PAP[1] - 160, 28], [PAP[0] + 240, PAP[1] - 120, 24], [PAP[0] + 190, PAP[1] + 110, 18], [PAP[0] - 200, PAP[1] + 90, 16]] : []} cor="#fff3c4" />
            {/* clarão dourado do impacto (2 quadros) */}
            {a >= HIT && a < HIT + 0.07 && <circle cx={PAP[0]} cy={PAP[1]} r={a < HIT + 0.034 ? 1400 : 520} fill="#fff6d0" opacity={a < HIT + 0.034 ? 0.6 : 0.3} />}
            <Clarao k={0.85 * (1 - k01(a, T.F2 - 0.1, T.F2 + 0.18))} />
          </V>
        </>
      );
    },
  },

  // 11 · F4 "Manda pra quem…" — ela olha o papel com o NÃO dourado, dobra em AVIÃO (pof!), arma e LANÇA em arco.
  {
    de: M.manda - 0.1,
    cam: (a, de) => camEntre(a, de, M.vive + 0.45, [1.12, 1080, 600], [1.04, 1080, 575], sino),
    tremor: (a) => tremor(a, [M.vive], 6, 0.25),
    cena: (a) => {
      const DOBRA = M.manda + 0.04, VIRA = M.manda + 0.26, ARMA = M.quem4 - 0.1, SOLTA = M.vive + 0.02, SAI = M.vive + 0.5;
      const dob = k01(a, DOBRA, VIRA);
      const aviao = a >= VIRA;
      const kav = aviao ? pk(a, VIRA, 0.3) : 0;
      const arma = a < ARMA ? 0 : a < SOLTA ? Easing.out(Easing.quad)(c01((a - ARMA) / (SOLTA - ARMA - 0.04))) : 0;
      const lanca = a >= SOLTA ? 1 - Math.exp(-(a - SOLTA) * 10) : 0;
      const maoD: Pt = a < ARMA ? [70, -100] : a < SOLTA ? [lerp(70, 118, arma), lerp(-100, -190, arma)] : [lerp(118, 126, lanca), lerp(-190, -200, lanca)];
      const naMao: Pt = [OX + OS * (maoD[0] + 30), OY + OS * (maoD[1] - 18)];
      const alvo: Pt = [2080, 160];
      const voo = (t: number) => arco(t, SOLTA, SAI, naMao, alvo, 140, Easing.in(Easing.sin));
      const [vx, vy, ang] = a < SOLTA ? [naMao[0], naMao[1], -30 - 25 * arma] : voo(a);
      const pof = pulsoT(a, VIRA, 7);
      return (
        <>
          <F n="ep14/ceuClaro" />
          <V>
            <rect x={-100} y={-100} width={2120} height={1280} fill="#ffe7a0" opacity={0.22} style={{ mixBlendMode: "screen" }} />
            <Halo x={PAP[0]} y={PAP[1] - 120} rx={700} ry={560} op={0.7} id="p511h" />
            <G x={OX + OS * 240} y={OY} s={OS}><g transform="rotate(34)"><PedraLaChao racha={1} /></g></G>
            <G x={OX} y={OY} s={OS} sy={resp(a, 3, 0.014)}>
              <OvelhaCarta id="p511" a={a} papel={!aviao} papelS={PAPEL_OV.s * (1 - 0.92 * dob)} papelRot={-20 * dob} marca={<MarcaNao k={1} brilho={0.3} />} alcas={false}
                expr={a > SOLTA ? "feliz" : "ri"} olhar={a > SOLTA ? [4.5, -4] : aviao ? [3, -2] : [0, 3]} vira={a > SOLTA ? 0.3 : 0} piscar={pisca(a, 3)}
                maoE={aviao ? [-70, -70] : undefined} maoD={aviao ? maoD : undefined} />
            </G>
            <Impacto a={a} de={VIRA} x={PAP[0]} y={PAP[1] - 20} r={110} n={10} />
            <Brilhos a={a} pts={pof > 0.1 ? [[PAP[0] - 120, PAP[1] - 60, 18 * pof], [PAP[0] + 130, PAP[1] - 90, 16 * pof], [PAP[0] + 40, PAP[1] + 70, 12 * pof]] : []} cor="#fff3c4" />
            {a > SOLTA && a < SAI && <Rastro a={a} pos={(t) => voo(t).slice(0, 2) as Pt} larg={30} cor="#f2c14e" min={30} />}
            {aviao && a < SAI + 0.05 && (
              <g transform={`translate(${f1(vx)} ${f1(vy)}) rotate(${f1(a < SOLTA ? ang + 40 : ang + 34)}) scale(${f1(0.9 * kav)})`} filter="url(#t2)">
                <AviaoPapel a={a} />
                <text x={10} y={6} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill={OURO_NAO} transform="rotate(-22)">NÃO</text>
              </g>
            )}
          </V>
        </>
      );
    },
    hud: (a) => <H><g transform="translate(960 190)"><CartazCTA a={a} l1="MANDA PRA QUEM" l2="VIVE COM ESSE MEDO" t1={M.manda} t2={M.vive} /></g></H>,
  },

  // 12 · "…vive com esse medo calado." — noite: uma janela, alguém SOZINHO sentado, cabeça baixa. O avião chega em arco,
  //      entra pela janela, e a janela ACENDE quente; a pessoa levanta a cabeça. Nada para até o último quadro.
  {
    de: M.vive + 0.48,
    cam: (a, de) => camEntre(a, de, DURACAO, [1.0, 960, 560], [1.28, 1240, 590], sino),
    cena: (a) => {
      const T0 = M.vive + 0.48, CHEGA = M.calado + 0.42;
      const alvo: Pt = JS.alvo;
      const voo = (t: number) => arco(t, T0, CHEGA, [-120, 420], alvo, 220, Easing.inOut(Easing.sin));
      const [vx, vy, ang] = a < CHEGA ? voo(a) : [alvo[0] + 5 * Math.sin(a * 3), alvo[1] + 6 * Math.sin(a * 2.4), 8 + 6 * Math.sin(a * 2)];
      const luz = ir(a, CHEGA - 0.05, CHEGA + 0.5, 0, 1, ease);
      const olha = k01(a, CHEGA - 0.1, CHEGA + 0.35);
      const sc = lerp(0.85, 0.55, c01((a - T0) / (CHEGA - T0)));
      const dentro = a > CHEGA - 0.12;
      const aviao = (
        <g transform={`translate(${f1(vx)} ${f1(vy)}) rotate(${f1(dentro ? ang : ang + 34)}) scale(${f1(sc)})`} filter="url(#t2)">
          <AviaoPapel a={a} />
        </g>
      );
      return (
        <>
          <V>
            <JanelaSozinho a={a} luz={luz} olha={olha} id="p512" aviao={dentro ? aviao : undefined} />
            {!dentro && a < CHEGA && <Rastro a={a} pos={(t) => voo(t).slice(0, 2) as Pt} larg={26} cor="#f2c14e" min={30} />}
            {!dentro && aviao}
            <Faisca5 a={a} x={JS.jan.x + JS.jan.w / 2} y={JS.jan.y + JS.jan.h} w={520} h={420} n={9} op={luz} seed={5} />
            {a > CHEGA && <Brilhos a={a} pts={[[JS.jan.x - 60, JS.jan.y + 20, 24], [JS.jan.x + JS.jan.w + 70, JS.jan.y + 80, 20], [JS.jan.x + JS.jan.w + 40, JS.jan.y + JS.jan.h - 40, 16]]} cor="#fff3c4" />}
            {a >= CHEGA && a < CHEGA + 0.5 && <circle cx={alvo[0]} cy={alvo[1]} r={120 + 500 * (a - CHEGA)} fill="none" stroke="#ffe39a" strokeWidth={14 * (1 - (a - CHEGA) / 0.5)} opacity={1 - (a - CHEGA) / 0.5} />}
          </V>
        </>
      );
    },
    hud: (a) => <H><g transform="translate(960 190)"><CartazCTA a={a} l1="MANDA PRA QUEM" l2="VIVE COM ESSE MEDO" t1={M.manda} t2={M.vive} /></g></H>,
  },
];

// ================================================================== cenas auxiliares
/** pedra caída no chão (base na origem), com uma racha */
const PedraLaChao: React.FC<{ racha?: number }> = ({ racha = 0 }) => (
  <g>
    <PedraCostas dx={0} dy={-PEDRA_BASE} />
    {racha > 0 && (
      <path d="M-30 -168 L-14 -128 L-34 -92 L-12 -52 L-24 -14" stroke={MO.linha} strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round"
        strokeDasharray="220" strokeDashoffset={f1(220 * (1 - racha))} />
    )}
  </g>
);
const PEDRA_BASE = -250;

/** quarto escuro do fariseu: noiteQuarto + fariseu deitado roncando + cobertor */
const QuartoFariseu: React.FC<{ a: number; id: string; ronco: number; sobe?: number; zzz?: boolean }> = ({ a, id, ronco, sobe = 0, zzz = true }) => (
  <>
    <F n="ep18/noiteQuarto" />
    <V>
      <Luz id={`${id}L`} m={LUZ5.noite}>
        <g transform={`translate(${QN18.cx} ${QN18.linhaCobertor - 6 * sobe})`}><FariseuDeitado id={`${id}f`} a={a} ronco={ronco} incl={-4 - 6 * sobe} /></g>
      </Luz>
      <g transform={`translate(0 ${f1(-8 * sobe)})`}><CamaFrente cena="noiteQuarto" id={`${id}c`} /></g>
      {zzz && <g transform={`translate(${QN18.cx + 70} ${QN18.linhaCobertor - 160})`}><Zzz5 a={a} s={1.1} /></g>}
    </V>
  </>
);

/** quarto da ovelha acordada: cabeça no travesseiro, olhos arregalados, coração disparado, relógio 03:12 */
const QuartoAcordada: React.FC<{ a: number; id: string; ping: number }> = ({ a, id, ping }) => {
  const r = Math.sin(a * 2.6) * 5;
  return (
    <>
      <F n="ep18/quartoMadrugada" />
      <V>
        <g transform={`translate(${Q18.relogio[0]} ${Q18.relogio[1]}) scale(${f1(1 + 0.25 * ping)})`} filter="url(#t2)"><RelogioCriado hora="03:12" brilho={0.85 + 0.15 * Math.sin(a * 6)} /></g>
        <Luz id={`${id}L`} m={LUZ5.noite}>
          <g transform={`translate(${Q18.cx} ${Q18.linhaCobertor})`}>
            <OvelhaDeitada id={`${id}o`} camada="fundo" travesseiro={false} a={a} rosto="teto" expr="surpresa" olhar={[2.5 * Math.sin(a * 1.3), -5]} piscar={pisca(a, 6)} orelha={-0.45} />
          </g>
        </Luz>
        <CamaFrente k={0} id={`${id}c`} />
        <Luz id={`${id}L2`} m={LUZ5.noite}>
          <g transform={`translate(${Q18.cx} ${Q18.linhaCobertor})`}>
            <OvelhaDeitada id={`${id}f`} camada="frente" a={a} cobertor={false} bpm={null} />
            <g transform={`translate(0 ${f1(DEITADA.peito[1] - r * 0.6)})`}><PulsoCoracao a={a} bpm={136} s={0.9} /></g>
          </g>
        </Luz>
      </V>
    </>
  );
};

/** "TUM tum" grande ao lado (o coração que a gente OUVE) */
const PulsoTexto: React.FC<{ a: number; bpm: number }> = ({ a, bpm }) => {
  const per = 60 / bpm, n = Math.floor(a / per), t = a - n * per;
  const k = c01(t / 0.08), sai = c01((t - per * 0.6) / (per * 0.4));
  const lado = n % 2 ? 1 : -1;
  return (
    <text x={lado * 40} y={-t * 60} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={f1(70 * (0.7 + 0.3 * k) * (1 + 0.2 * Math.exp(-t * 14)))} fill="#c8372d"
      stroke="#f6edd8" strokeWidth={8} paintOrder="stroke" strokeLinejoin="round" opacity={f1(k * (1 - sai))} transform={`rotate(${lado * -8})`}>TUM</text>
  );
};

/** ZZZ ENORME do ronco: três Zs estouram e sobem em arco (t = estouro) */
const ZzzGrande: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  if (a < t) return null;
  return (
    <g fontFamily={FONTE.titulo} fill="#fff3d6" stroke="#6b4426" strokeWidth={9} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>
      {[0, 1, 2].map((i) => {
        const ti = t + i * 0.12;
        if (a < ti) return null;
        const k = mola(a, ti, { damping: 8, stiffness: 190 });
        const d = a - ti;
        const px = x + (40 + i * 170) * Math.min(1, k) + d * 30, py = y + (-10 + [0, -20, 0][i]) * Math.min(1, k) - d * 30;
        const fs = [200, 280, 360][i] * (0.3 + 0.7 * k);
        return <text key={i} x={f1(px)} y={f1(py)} fontSize={f1(fs)} transform={`rotate(${f1(-14 + i * 8 + 4 * Math.sin(a * 3 + i))} ${f1(px)} ${f1(py)})`}>Z</text>;
      })}
    </g>
  );
};

// ================================================================== faixa de apoio + rastreador
export const APOIO_5: Ap[] = [
  { t: T.I3a - 0.05, txt: "TRÊS: *O QUE NÃO É*", ate: M.eA - 0.1 },
  { t: M.nao1 - 0.05, txt: "NÃO É *PENSAMENTO QUE ESCAPOU*" },
  { t: M.nao2 - 0.05, txt: "NÃO É *PALAVRA NA RAIVA*" },
  { t: M.nao3 - 0.05, txt: "NÃO É O PECADO QUE *VOCÊ CHORA*" },
  { t: M.quem - 0.05, txt: "QUEM COMETE *NÃO PERDE O SONO*" },
  { t: M.os - 0.05, txt: "OS FARISEUS *DORMIRAM*" },
  { t: M.se - 0.05, txt: "MEDO DE *TER COMETIDO*?" },
  { t: M.esse - 0.05, txt: "ESSE MEDO *É A PROVA*" },
  { t: M.oF - 0.05, txt: "O ESPÍRITO *AINDA FALA* COM VOCÊ" },
  { t: M.voce2 - 0.05, txt: "*VOCÊ NÃO COMETEU.*" },
  { t: M.manda - 0.05, txt: "MANDA PRA QUEM *VIVE COM ESSE MEDO*", ate: DURACAO + 1 },
];
/** o item 3 é dado como feito em "cometeu" */
export const ACENDE5: number[] = [w("F2", "cometeu")];
