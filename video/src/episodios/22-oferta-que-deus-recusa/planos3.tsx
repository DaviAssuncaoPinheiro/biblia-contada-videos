// Planos do ep. 22 — PARTE 3 (T_VOLTA → I3a): item 2 "A DE CAIM" (Gn 4:3-5; Hb 11:4).
// A cena mais bonita do vídeo, logo depois do CTA: amanhecer da primeira família (a câmera desce do céu), Caim e Abel
// levam a oferta aos altares, o pergaminho mostra a ORDEM (ABEL → OFERTA), o feixe de luz cai primeiro em Abel e só
// depois na oferta; a fumaça de Abel sobe reta e dourada, a de Caim desce e se espalha. Pódio 1 PESSOA / 2 PRESENTE,
// Bíblia folheia até Hebreus (PELA FÉ), balança equilibrada (não era a mão) e raio-X: o coração de Abel pulsa quente,
// o de Caim está acorrentado. Fecha com o rastreador acendendo o item 2.
// Todos os instantes vêm das palavras da narração (w/wf).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { Carimbo, COR } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, tremor } from "../../estilo/dinamica";
import { Arvore2, Cipreste2, Flores2, Morro2, Nuvem2, Passaros2, Pedra2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Brilhos, Cam3, camEntre, ir, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Balanca } from "../17-como-vencer-a-tentacao/extra3";
import { ET, H, INICIO_PARTE, Plano, Ps, pulso, T, w, wf } from "./comum";
import {
  ABEL3, ADAO3, Altar3, BarraPele, Biblia3, BracoGrande, BracosCruzados, Cabana3, CAIM3, Canteiro3, Cesto3, Coracao3,
  Embrulho3, EVA3, Feixe3, FrutaMurcha3, FrutasBoas3, Fumaca3, JanelaRX, Lupa3, LuzCeu3, Pergaminho3, Podio3,
} from "./elenco3";

type Pt = [number, number];
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const eio = Easing.inOut(Easing.cubic);
const eo = Easing.out(Easing.cubic);
/** camada SVG da cena */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
/** câmera por trechos: lista de [t, cam]; entre eles, interpola com easing suave */
const camK = (...ks: [number, Cam3, ((x: number) => number)?][]) => (a: number): Cam3 => {
  if (a <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (a <= ks[i][0]) return camEntre(a, ks[i - 1][0], ks[i][0], ks[i - 1][1], ks[i][1], ks[i][2] ?? eio);
  return ks[ks.length - 1][1];
};
const resp = (a: number, f = 3) => 1 + 0.013 * Math.sin(a * f);

// ================================================================== âncoras
const INICIO = INICIO_PARTE[3];
const FIM = T.I3a - 0.12;
const M = {
  aconteceu: w("I2a", "aconteceu"), primeira: w("I2a", "primeira"), familia: w("I2a", "família"), terra: w("I2a", "Terra."),
  caim: w("I2b", "Caim"), abel: w("I2b", "Abel"), levaram: w("I2b", "levaram"), oferta: w("I2b", "oferta"), pra: w("I2b", "pra"), deus: w("I2b", "Deus."),
  repara: w("I2b", "Repara"), ordem: w("I2b", "ordem"), texto: w("I2b", "texto:"),
  deus2: w("I2b", "Deus", 2), olhou: w("I2b", "olhou"), abel2: w("I2b", "Abel", 2), pra3: w("I2b", "pra", 3), oferta2: w("I2b", "oferta", 2), dele: w("I2b", "dele."),
  genesis: w("I2b", "Gênesis"), quatro: w("I2b", "quatro"), quatro2: w("I2b", "quatro", 2),
  e2: w("I2c2", "E"), repara2: w("I2c2", "repara"), detalhe: w("I2c2", "detalhe."), deAbel: w("I2c2", "De"), trouxe: w("I2c2", "trouxe"),
  primeiras: w("I2c2", "primeiras"), melhores: w("I2c2", "melhores."), deCaim: w("I2c2", "De", 2), fruto: w("I2c2", "fruto"), terra2: w("I2c2", "terra."),
  um1: w("I2c2", "Um"), primeiro2: w("I2c2", "primeiro."), outro2: w("I2c2", "outro", 2), um2: w("I2c2", "um", 2), pouco: w("I2c2", "pouco."),
  primeiro: w("I2c", "Primeiro"), pessoa: w("I2c", "pessoa."), depois: w("I2c", "Depois"), presente: w("I2c", "presente."),
  hebreus: w("I2d", "Hebreus"), explica: w("I2d", "explica:"), fe: w("I2d", "fé"), abel3: w("I2d", "Abel"), ofereceu: w("I2d", "ofereceu"), melhor: w("I2d", "melhor."),
  nao: w("I2d", "Não"), mao: w("I2d", "mão."), era2: w("I2d", "Era", 2), coracao: w("I2d", "coração."), fimCoracao: wf("I2d", "coração."),
};
/** cortes */
const C = {
  irmaos: M.caim - 0.08, altares: M.levaram - 0.08, perg: M.repara - 0.08, luz: M.deus2 - 0.07, oferta: M.pra3 - 0.1, caimClose: M.genesis - 0.07,
  podio: M.primeiro - 0.1, podio2: M.depois - 0.1,
  detalhe: M.e2 - 0.09, abelZoom: M.deAbel - 0.06, fita: M.primeiras - 0.12, caimFruta: M.deCaim - 0.06, doisLados: M.um1 - 0.06, biblia: M.hebreus - 0.08, abelOferece: M.abel3 - 0.1, balanca: M.nao - 0.08, raioX: M.era2 - 0.08,
};
/** batidas */
const POE_C = M.oferta, POE_A = M.oferta + 0.12; // ofertas no altar
const FOGO = M.oferta + 0.32; // o fogo acende
const LUZ_ABEL = M.abel2; // golpe: o feixe cai em Abel
const LUZ_OF = M.oferta2; // o feixe desce na oferta
const CRUZA = M.dele + 0.03; // Caim cruza os braços
const PULO = M.pessoa; // Abel pousa no degrau 1
const JOGA0 = M.depois + 0.06, JOGA1 = M.presente; // o embrulho voa pro degrau 2
const ACENDE = M.fimCoracao - 0.38;

// ================================================================== cenário: campo ao amanhecer
/** céu do amanhecer, em coordenadas de mundo (vai de y −1500 a 1300; o P1 desce do alto) */
const CeuAmanhecer: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="ceu3" gradientUnits="userSpaceOnUse" x1="0" y1="-1400" x2="0" y2="700">
        <stop offset="0" stopColor="#7d9fc6" />
        <stop offset="0.38" stopColor="#a6c3da" />
        <stop offset="0.66" stopColor="#c9dbe1" />
        <stop offset="0.83" stopColor="#f6d6c0" />
        <stop offset="1" stopColor="#fde2ae" />
      </linearGradient>
    </defs>
    <rect x={-1400} y={-1600} width={4800} height={2900} fill="url(#ceu3)" />
    <ellipse cx={560} cy={240} rx={600} ry={140} fill="#fff" opacity={0.25} filter="url(#nev2)" />
    <ellipse cx={1540} cy={-420} rx={560} ry={140} fill="#fff" opacity={0.22} filter="url(#nev2)" />
  </g>
);
/** raios longos e suaves saindo do sol */
const RaiosSol: React.FC<{ a: number; x: number; y: number; op?: number }> = ({ a, x, y, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a * 2.5})`} opacity={op} style={{ mixBlendMode: "screen" }}>
    {Array.from({ length: 16 }, (_, i) => {
      const g = (i / 16) * Math.PI * 2 + 0.1, l = 1500 + 200 * (i % 3), d = 0.045;
      return <path key={i} d={`M0 0 L${(Math.cos(g - d) * l).toFixed(0)} ${(Math.sin(g - d) * l).toFixed(0)} L${(Math.cos(g + d) * l).toFixed(0)} ${(Math.sin(g + d) * l).toFixed(0)} Z`} fill="#fff4d6" opacity={0.2} />;
    })}
  </g>
);
const SOL_X = 1180;
/** campo: céu, sol nascendo atrás dos morros, nuvens, morros, cabana (opcional), canteiro de Caim, chão */
const campo = (a: number, o: { solY?: number; familia?: React.ReactNode; nuvensAltas?: boolean; frente?: React.ReactNode; largo?: boolean } = {}) => {
  const solY = o.solY ?? 590;
  const E0 = o.largo ? -1400 : -40, E1 = o.largo ? 3300 : 1960; // largura do chão (o chicote do P7 precisa de mais)
  const dr = (a - INICIO) * 14;
  return (
    <g>
      <CeuAmanhecer />
      <ellipse cx={SOL_X} cy={solY} rx={700} ry={420} fill="#ffe6b0" opacity={0.6} filter="url(#nev2)" />
      <RaiosSol a={a} x={SOL_X} y={solY} />
      <g filter="url(#t2)">
        <Sol2 x={SOL_X} y={solY} r={92} cor="#fde3a0" />
        {o.nuvensAltas && (
          <g>
            <Nuvem2 x={420 + dr} y={-760} s={1.5} cor="#fff6ea" />
            <Nuvem2 x={1500 - dr * 0.8} y={-520} s={1.2} cor="#fff6ea" espelha />
            <Nuvem2 x={760 + dr * 1.2} y={-300} s={1.0} cor="#fff1e4" />
            <Passaros2 pts={[[1120 + dr * 3, -380, 1.3], [1180 + dr * 3, -350, 1], [1060 + dr * 3, -340, 0.9]]} />
          </g>
        )}
        <Nuvem2 x={300 + dr} y={140} s={1.05} cor="#fff3e6" />
        <Nuvem2 x={1640 - dr * 0.7} y={250} s={0.85} cor="#fff3e6" espelha />
        {o.largo && <><Nuvem2 x={-200 + dr} y={60} s={0.8} cor="#fff3e6" /><Nuvem2 x={2300 - dr} y={160} s={1} cor="#fff3e6" /></>}
        <Passaros2 pts={[[620 + dr * 2.4, 330, 1], [670 + dr * 2.4, 350, 0.8]]} />
        {/* longe */}
        <Morro2 longe cor="#cdd6bb" d={`M${E0} 650 C${o.largo ? "-900 600 -400 610 -20 650 C" : ""}300 600 640 610 900 650 C1200 600 1600 590 1940 640 ${o.largo ? "C2300 600 2800 610 3300 650 " : ""}L${E1} 640 L${E1} 900 L${E0} 900 Z`} />
        <Arvore2 x={250} y={718} s={0.55} seed={5} longe /><Arvore2 x={1790} y={712} s={0.62} seed={7} longe />
        <Cipreste2 x={1690} y={716} s={0.7} longe />{o.largo && <><Arvore2 x={2500} y={716} s={0.6} seed={3} longe /><Arvore2 x={-700} y={716} s={0.6} seed={9} longe /></>}
        {/* meio */}
        <Morro2 cor="#b8cf8e" d={`M${E0} 760 C${o.largo ? "-900 720 -400 720 -20 760 C" : ""}340 704 700 716 980 748 C1280 708 1620 704 1940 738 ${o.largo ? "C2400 700 2900 720 3300 750 " : ""}L${E1} 738 L${E1} 960 L${E0} 960 Z`} />
        <g transform="translate(140 812) scale(0.78)"><Canteiro3 w={480} /></g>
        {o.familia}
        {/* chão */}
        <Morro2 cor="#a6c478" d={`M${E0} 880 C${o.largo ? "-600 850 -200 852 -20 880 C" : ""}420 842 1000 856 1940 868 ${o.largo ? "C2500 850 2900 860 3300 875 " : ""}L${E1} 868 L${E1} 1200 L${E0} 1200 Z`} />
        <Tufos pts={[[90, 930, 1.1], [420, 1046, 1.2], [1500, 990, 1], [1780, 1050, 1.3], [1860, 930, 1], ...(o.largo ? [[-600, 1000, 1.2], [2400, 1000, 1.2]] as [number, number, number][] : [])]} cor="#5f7a45" />
        <Flores2 pts={[[160, 1050, 1.3], [230, 1068, 1.1], [1640, 1040, 1.3], [1700, 1066, 1.1], [1880, 1010, 1.2], [60, 990, 1], ...(o.largo ? [[-400, 1050, 1.2], [2300, 1040, 1.2]] as [number, number, number][] : [])]} />
        <Pedra2 x={540} y={1060} s={1.1} /><Pedra2 x={1420} y={1062} s={0.9} />
      </g>
      {o.frente}
    </g>
  );
};
/** Adão e Eva perto da cabana (longe, pequenos); acenam a partir de `aceno` */
const familia = (a: number, aceno: number) => {
  const ac = a > aceno ? Math.sin((a - aceno) * 11) : 0;
  const sobe = ir(a, aceno - 0.2, aceno + 0.1, 0, 1, eo);
  return (
    <g>
      <g transform="translate(1440 800)"><Cabana3 s={0.6} /></g>
      <Ps id="adao3" a={a} k={4} x={1268} y={806} s={0.46} ss={[1, resp(a, 2.6)]} {...ADAO3} expr="sorri" vira={0.2}
        maoE={[-66, -128]} maoD={[lerp(66, 100 + 14 * ac, sobe), lerp(-128, -262, sobe)]} frente={<BarraPele />} />
      <Ps id="eva3" a={a} k={7} x={1618} y={808} s={0.44} ss={[1, resp(a, 2.9)]} {...EVA3} expr="sorri" vira={-0.25}
        maoE={[lerp(-66, -10, sobe), lerp(-128, -196, sobe)]} maoD={[lerp(66, 10, sobe), lerp(-128, -196, sobe)]} frente={<BarraPele />} />
    </g>
  );
};

// ================================================================== P1: abertura (a câmera desce do céu)
const cenaAbertura = (a: number) => {
  const dy = ir(a, INICIO, M.familia + 0.1, 1050, 0, eio);
  const solY = ir(a, INICIO, M.terra + 0.9, 720, 600, Easing.out(Easing.quad));
  const passo = (f: number) => Math.abs(Math.sin(a * Math.PI * 1.9 + f));
  const sC = 1.16 + 0.06 * c01((a - INICIO) / 2.8), sA = sC;
  const olhaC = ir(a, M.terra - 0.1, M.terra + 0.15, 0, 0.7, eo);
  return (
    <V>
      <g transform={`translate(0 ${dy})`}>
        {campo(a, { solY, nuvensAltas: true, familia: familia(a, M.familia - 0.05) })}
        <g filter="url(#t2)">
          <Ps id="caim1" a={a} k={1} x={800} y={1058 - 8 * passo(0)} s={sC} rot={2 * Math.sin(a * Math.PI * 1.9)} ss={[1, resp(a)]} {...CAIM3}
            expr={olhaC > 0.3 ? "firme" : "calmo"} vira={olhaC} maoE={[-66, -152]} maoD={[66, -152]}
            frente={<g transform="translate(0 -112)"><Cesto3 s={0.84} /></g>} />
          <Ps id="abel1" a={a} k={3} x={1130} y={1058 - 8 * passo(1.3)} s={sA} rot={-2 * Math.sin(a * Math.PI * 1.9 + 1.3)} ss={[1, resp(a, 3.3)]} {...ABEL3}
            expr="sorri" vira={-0.15} maoE={[-58, -150]} maoD={[58, -150]}
            frente={<g transform="translate(0 -110)"><Embrulho3 s={0.86} a={a} /></g>} />
        </g>
      </g>
    </V>
  );
};

// ================================================================== P2: "Caim e Abel" (perto, andando)
const cenaIrmaos = (a: number) => {
  const passo = (f: number) => Math.abs(Math.sin(a * Math.PI * 1.9 + f));
  const olhaC = ir(a, M.abel - 0.05, M.abel + 0.2, 0, 0.75, eo);
  const virA = ir(a, M.abel + 0.05, M.abel + 0.3, -0.1, -0.55, eo);
  return (
    <V>
      {campo(a, { familia: familia(a, M.familia - 0.05) })}
      <g filter="url(#t2)">
        <Ps id="caim2" a={a} k={1} x={720} y={1170 - 10 * passo(0)} s={2.0} rot={1.6 * Math.sin(a * Math.PI * 1.9)} ss={[1, resp(a)]} {...CAIM3}
          expr="firme" vira={-0.15 + olhaC} maoE={[-66, -152]} maoD={[66, -152]} frente={<g transform="translate(0 -112)"><Cesto3 s={0.84} /></g>} />
        <Ps id="abel2" a={a} k={3} x={1230} y={1170 - 10 * passo(1.3)} s={2.0} rot={-1.6 * Math.sin(a * Math.PI * 1.9 + 1.3)} ss={[1, resp(a, 3.3)]} {...ABEL3}
          expr="sorri" vira={virA} maoE={[-58, -150]} maoD={[58, -150]} frente={<g transform="translate(0 -110)"><Embrulho3 s={0.86} brilho={0.15} a={a} /></g>} />
      </g>
    </V>
  );
};

// ================================================================== P3, P5, P6: os dois altares
// Caim (esq.) e Abel (dir.) de frente; os dois altares no meio, entre eles: a luz cai primeiro na PESSOA, depois na OFERTA.
const XC = 430, XA = 1490, YP = 930, SP = 1.45;
const AXC = 770, AXA = 1150, ALT_Y = 936, ALT_H = 200;
const TOPO = ALT_Y - ALT_H; // y do topo dos altares
/** onde está a oferta (base, coord. de tela): no colo, sobe em "levaram", voa em arco curto até o altar */
const posOferta = (a: number, x0: number, xAlt: number, tPoe: number): Pt => {
  const sobe = acao(a, M.levaram + 0.05, 0, 1, { prep: 0.18, dur: 0.18, recuo: 0.2, sobra: 0.1, assenta: 0.3 });
  const y0 = YP + (-112 - 50 * sobe) * SP;
  if (a < tPoe - 0.24) return [x0, y0];
  const [x, y] = arco(a, tPoe - 0.24, tPoe, [x0, y0], [xAlt, TOPO + 4], 70, Easing.inOut(Easing.quad));
  return [x, y];
};
type OpAlt = { feixe?: boolean; escurece?: boolean; cruza?: boolean };
const cenaAltares = (a: number, o: OpAlt = {}) => {
  // ---- ofertas
  const [ocx, ocy] = posOferta(a, XC, AXC, POE_C), [oax, oay] = posOferta(a, XA, AXA, POE_A);
  const segC = a < POE_C - 0.24, segA = a < POE_A - 0.24;
  const poeC = a > POE_C - 0.3 && a < POE_C + 0.25, poeA = a > POE_A - 0.3 && a < POE_A + 0.25;
  const [qxC, qyC] = amassa(a, [POE_C], 0.22, 0.32), [qxA, qyA] = amassa(a, [POE_A], 0.22, 0.32);
  const fogo = ir(a, FOGO, FOGO + 0.25, 0, 1, Easing.out(Easing.back(2.5)));
  // ---- luz de Deus
  const kLuz = ir(a, M.deus2 - 0.05, M.deus2 + 0.4, 0, 1);
  const kF = ir(a, M.olhou, LUZ_ABEL, 0, 1, Easing.in(Easing.quad));
  const kF2 = ir(a, LUZ_OF - 0.26, LUZ_OF, 0, 1, Easing.in(Easing.quad));
  const brA = ir(a, LUZ_OF - 0.05, LUZ_OF + 0.25, 0, 1);
  const reta = ir(a, LUZ_OF, LUZ_OF + 0.5, 0, 1);
  const cai = ir(a, LUZ_OF + 0.12, LUZ_OF + 0.7, 0, 1);
  const escuro = o.escurece ? ir(a, LUZ_OF + 0.1, LUZ_OF + 0.8, 0, 1) : 0;
  const pulsoLuz = pulso(a, [LUZ_ABEL, LUZ_OF], 4);
  // ---- Caim (altar à direita dele)
  const maoC: [Pt, Pt] = segC ? [[-66, -150 - 50 * (ocy < YP - 170 * SP ? 1 : 0)], [66, -150]] : poeC ? [[30, -172], [112, -178]] : [[-66, -128], [66, -128]];
  if (segC) { const yl = (ocy - YP) / SP; maoC[0] = [-66, yl - 38]; maoC[1] = [66, yl - 38]; }
  let virC = 0.2, exprC: "calmo" | "firme" | "espanto" | "triste" = "calmo", inclC = 0;
  if (a > M.pra - 0.08) { virC = ir(a, M.pra - 0.08, M.pra + 0.12, 0.2, 0.85, eo); exprC = "firme"; inclC = ir(a, M.pra - 0.08, M.pra + 0.12, 0, 4); }
  if (a > M.repara) { virC = ir(a, M.repara, M.repara + 0.3, 0.85, 0.3); exprC = "calmo"; inclC = 0; }
  if (a > M.olhou - 0.1) { virC = ir(a, M.olhou - 0.1, M.olhou + 0.2, 0.3, 0.45); inclC = ir(a, M.olhou - 0.1, M.olhou + 0.2, 0, -5); }
  if (a > LUZ_ABEL + 0.04) { virC = ir(a, LUZ_ABEL + 0.04, LUZ_ABEL + 0.22, 0.45, 0.9, eo); exprC = "espanto"; inclC = 0; }
  if (a > LUZ_OF + 0.3) { exprC = "firme"; }
  const cruza = !!o.cruza && a > CRUZA - 0.12;
  if (cruza) { virC = ir(a, CRUZA - 0.12, CRUZA + 0.1, 0.9, -0.4, eo); inclC = ir(a, CRUZA - 0.12, CRUZA + 0.1, 0, 6); exprC = "firme"; }
  const [sxC, syC] = amassa(a, cruza ? [CRUZA] : [], 0.08, 0.3);
  // ---- Abel (altar à esquerda dele)
  let maoA: [Pt, Pt] = poeA ? [[-112, -178], [-30, -172]] : a > M.pra + 0.6 && a < M.olhou - 0.1 ? [[-12, -196], [12, -196]] : [[-66, -128], [66, -128]];
  if (segA) { const yl = (oay - YP) / SP; maoA = [[-58, yl - 38], [58, yl - 38]]; }
  let virA = -0.2, exprA: "calmo" | "sorri" | "olhos-fechados" | "triste" = "calmo", inclA = 0;
  if (a > M.pra + 0.22) { virA = ir(a, M.pra + 0.22, M.pra + 0.4, -0.2, -0.75, eo); exprA = "sorri"; }
  if (a > M.pra + 0.62) { virA = ir(a, M.pra + 0.62, M.pra + 0.82, -0.75, -0.1); exprA = "olhos-fechados"; }
  if (a > M.olhou - 0.1) { exprA = "calmo"; virA = -0.1; inclA = ir(a, M.olhou - 0.1, M.olhou + 0.2, 0, -6); }
  if (a > LUZ_ABEL - 0.06) { exprA = "sorri"; inclA = -6; }
  if (o.cruza && a > CRUZA + 0.3) { virA = ir(a, CRUZA + 0.3, CRUZA + 0.55, -0.1, -0.8, eo); exprA = "triste"; inclA = ir(a, CRUZA + 0.3, CRUZA + 0.55, -6, 4); }
  const [sxA, syA] = amassa(a, [LUZ_ABEL], 0.07, 0.35);
  const brAbel = a > LUZ_ABEL - 0.02 ? c01((a - LUZ_ABEL) * 4) * (1 + 0.4 * pulsoLuz) : 0;
  // ---- desenho
  return (
    <V>
      {campo(a, {
        familia: familia(a, -99),
        frente: <LuzCeu3 a={a} x={1300} y={92} r={150} k={kLuz} pulso={pulsoLuz} />,
      })}
      {/* feixe 1: na PESSOA (Abel) · feixe 2, um instante depois: na OFERTA dele */}
      <Feixe3 a={a} de={[1360, 70]} ate={[XA, 700]} l0={110} l1={270} k={kF} brilho={1 + 0.3 * pulsoLuz} />
      <Feixe3 a={a} de={[1250, 70]} ate={[AXA, TOPO + 20]} l0={90} l1={250} k={kF2} brilho={0.9 + 0.3 * pulsoLuz} />
      {brAbel > 0 && <ellipse cx={XA} cy={660} rx={220} ry={330} fill="#fff1c4" opacity={0.45 * brAbel} filter="url(#bri2)" />}
      {/* fumaças (começam com o fogo; ficam atrás das pessoas) */}
      <g transform={`translate(${AXC} ${TOPO - 40})`}><Fumaca3 a={a} de={FOGO + 0.1} cai={cai} lado={-1} chao={ALT_Y - TOPO + 40} /></g>
      <g transform={`translate(${AXA} ${TOPO - 40})`}><Fumaca3 a={a} de={FOGO + 0.18} reta={reta} lado={1} chao={ALT_Y - TOPO + 40} /></g>
      <g filter="url(#t2)">
        <g transform={`translate(${AXC} ${ALT_Y})`}><Altar3 w={230} h={ALT_H} fogo={fogo} a={a} seed={2} /></g>
        <g transform={`translate(${AXA} ${ALT_Y})`}><Altar3 w={230} h={ALT_H} fogo={fogo} a={a + 0.3} seed={5} /></g>
        <Ps id="caim3" a={a} k={1} x={XC} y={YP} s={SP} ss={[sxC, syC * resp(a)]} {...CAIM3} expr={exprC} vira={virC} incl={inclC}
          maoE={cruza ? [-20, -190] : maoC[0]} maoD={cruza ? [20, -190] : maoC[1]} frente={cruza ? <BracosCruzados tunica={CAIM3.tunica} pele={CAIM3.pele} /> : null} />
        <Ps id="abel3" a={a} k={3} x={XA} y={YP} s={SP} ss={[sxA, syA * resp(a, 3.3)]} {...ABEL3} expr={exprA} vira={virA} incl={inclA}
          maoE={maoA[0]} maoD={maoA[1]} />
        {/* ofertas (no colo e depois no altar) */}
        <g transform={`translate(${ocx} ${ocy}) scale(${SP * 0.84 * (segC ? 1 : qxC)} ${SP * 0.84 * (segC ? 1 : qyC)})`}><Cesto3 /></g>
        <g transform={`translate(${oax} ${oay}) scale(${SP * 0.86 * (segA ? 1 : qxA)} ${SP * 0.86 * (segA ? 1 : qyA)})`}><Embrulho3 brilho={Math.max(0.15, brA)} a={a} /></g>
      </g>
      <Poeira a={a} de={POE_C} x={AXC} y={TOPO + 4} s={0.7} />
      <Poeira a={a} de={POE_A} x={AXA} y={TOPO + 4} s={0.7} />
      {a > LUZ_OF && <Brilhos a={a} pts={[[AXA - 120, TOPO - 120, 18], [AXA + 110, TOPO - 160, 14], [AXA + 40, TOPO - 240, 12], [AXA - 70, TOPO - 300, 10]]} />}
      {a > LUZ_ABEL && <Brilhos a={a} pts={[[XA - 150, 440, 16], [XA + 150, 400, 18], [XA + 100, 330, 11]]} />}
      {o.feixe && (
        <g style={{ mixBlendMode: "multiply" }}>
          <defs><radialGradient id="vin3" cx="0.62" cy="0.3" r="0.8"><stop offset="0.35" stopColor="#ffffff" /><stop offset="1" stopColor="#c9a98c" /></radialGradient></defs>
          <rect x={-200} y={-200} width={2320} height={1480} fill="url(#vin3)" opacity={kLuz} />
        </g>
      )}
      {/* lado de Caim fica na sombra */}
      {escuro > 0.01 && (
        <g style={{ mixBlendMode: "multiply" }}>
          <defs><linearGradient id="sombC3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7f86b4" /><stop offset="0.42" stopColor="#a7acca" /><stop offset="0.56" stopColor="#ffffff" /></linearGradient></defs>
          <rect x={-200} y={-200} width={2320} height={1480} fill="url(#sombC3)" opacity={0.5 * escuro} />
        </g>
      )}
    </V>
  );
};

// ================================================================== P4: pergaminho "Repara na ordem do texto"
const PX = 1120, PY = 600;
const cenaPergaminho = (a: number) => {
  const t0 = C.perg;
  const y = a < t0 + 0.32 ? lerp(-420, PY, Easing.out(Easing.back(1.4))(c01((a - t0) / 0.32))) : PY + 4 * Math.sin((a - t0) * 2.2);
  const abre = ir(a, t0 + 0.26, M.ordem - 0.06, 0.06, 1, eo);
  const ac1 = ir(a, M.ordem - 0.02, M.ordem + 0.3, 0, 1);
  const ac2 = ir(a, M.texto - 0.02, M.texto + 0.3, 0, 1);
  const seta = ir(a, M.texto - 0.4, M.texto, 0, 1, eo);
  const fx = ir(a, C.luz - 0.3, C.luz, 0, 1, Easing.in(Easing.quad));
  const rot = 1.5 * Math.sin((a - t0) * 1.8) - 2 * (1 - c01((a - t0) / 0.5));
  // fumaça que vira o pergaminho: nuvens grandes se abrindo
  const kf = c01((a - t0) / 0.36);
  return (
    <V>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#f6e3c2" />
      <ellipse cx={PX} cy={PY - 80} rx={900} ry={600} fill="#fff4d8" opacity={0.85} filter="url(#nev2)" />
      <RaiosSol a={a} x={PX} y={PY - 60} op={0.8} />
      <g transform={`translate(${PX} ${y}) rotate(${rot})`} filter="url(#t2)">
        <Pergaminho3 abre={abre} acende1={ac1} acende2={ac2} seta={seta} luz={fx} a={a} />
      </g>
      {/* o feixe começa a descer sobre ABEL (vira o próximo plano) */}
      <Feixe3 a={a} de={[PX - 150, -80]} ate={[PX - 150, PY - 20]} l0={90} l1={220} k={fx} />
      {/* a fumaça (que subiu no plano anterior) se abre e revela o pergaminho */}
      {kf < 1 && (
        <g>
          <rect x={-200} y={-200} width={2320} height={1480} fill="#f6f0e4" opacity={1 - c01(kf * 2.2)} />
          {[[-1, 0.8, 600], [1, 0.6, 520], [-1, -0.2, 300], [1, -0.4, 820]].map(([l, yy, x0], i) => (
            <g key={i} filter="url(#t2)">
              <Nuvem2 x={960 + l * (x0 * 0.4 + 1300 * Easing.in(Easing.quad)(kf))} y={540 + yy * 300 - 300 * kf} s={5.2 - 1.5 * kf} cor="#f6f0e4" />
            </g>
          ))}
        </g>
      )}
    </V>
  );
};

// ================================================================== P7: close em Caim (chicote), GN 4:4
const cenaCaimClose = (a: number) => {
  const t0 = C.caimClose;
  const dx = ir(a, t0, t0 + 0.26, -1150, 0, Easing.out(Easing.cubic));
  const ol1 = ir(a, M.quatro - 0.1, M.quatro + 0.1, 0, 1, eo), ol2 = ir(a, M.quatro2 - 0.1, M.quatro2 + 0.12, 0, 1, eo);
  const virC = -0.35 + 0.95 * ol1 - 1.15 * ol2;
  const inclC = 6 * ol1 * (1 - ol2) - 7 * ol2;
  const [sx, sy] = amassa(a, [M.quatro2], 0.06, 0.3);
  const virA = -0.7;
  return (
    <V>
      <g transform={`translate(${dx} 0)`}>
        {campo(a, { familia: familia(a, -99), largo: true })}
        <g transform="translate(700 1000)"><Fumaca3 a={a} de={t0 - 2} cai={1} lado={-1} chao={60} alt={300} s={1.3} /></g>
        <g transform="translate(1250 1000)"><Fumaca3 a={a} de={t0 - 2} cai={1} lado={1} chao={60} alt={300} s={1.3} /></g>
        <ellipse cx={1720} cy={520} rx={330} ry={560} fill="#fff1c4" opacity={0.55} filter="url(#bri2)" />
        <g filter="url(#t2)">
          <Ps id="abel7" a={a} k={3} x={1720} y={1230} s={2.15} ss={[1, resp(a, 3.3)]} {...ABEL3} expr="triste" vira={virA} incl={3} maoE={[-66, -128]} maoD={[66, -128]} />
          <Ps id="caim7" a={a} k={1} x={960} y={1290} s={2.75} ss={[sx, sy * resp(a, 2.6)]} {...CAIM3} expr="firme" vira={virC} incl={inclC}
            maoE={[-20, -190]} maoD={[20, -190]} frente={<BracosCruzados tunica={CAIM3.tunica} pele={CAIM3.pele} />} />
        </g>
        <g style={{ mixBlendMode: "multiply" }}><rect x={-1400} y={-200} width={4800} height={1480} fill="#a3a8c8" opacity={0.28} /></g>
      </g>
    </V>
  );
};

// ================================================================== P8, P9: pódio 1 PESSOA / 2 PRESENTE
const PODX = 1000, PODY = 950, DX2 = 380;
const TOP1 = PODY - 340, TOP2 = PODY - 250;
const posAbel = (a: number): [number, number, number] => {
  const t0 = PULO - 0.36;
  if (a < t0) return [660, PODY, 0];
  if (a < PULO) { const [x, y, g] = arco(a, t0, PULO, [660, PODY], [PODX, TOP1], 130, Easing.inOut(Easing.quad)); return [x, y, g]; }
  return [PODX, TOP1, 0];
};
const posPresente = (a: number): Pt => {
  if (a < JOGA0) return [0, 0];
  const [x, y] = arco(a, JOGA0, JOGA1, [PODX + 80, TOP1 - 150], [PODX + DX2, TOP2], 200, Easing.inOut(Easing.quad));
  return [x, y];
};
const cenaPodio = (a: number) => {
  const [ax, ay] = posAbel(a);
  const agacha = a < PULO - 0.36 && a > PULO - 0.62 ? Math.sin(((a - (PULO - 0.62)) / 0.26) * Math.PI) : 0;
  const [sx0, sy0] = amassa(a, [PULO], 0.28, 0.36);
  const voando = a > PULO - 0.36 && a < PULO;
  const sx = sx0 * (1 - 0.1 * agacha) * (voando ? 0.92 : 1), sy = sy0 * (1 - 0.14 * agacha) * (voando ? 1.1 : 1);
  const ac1 = ir(a, PULO, PULO + 0.25, 0, 1), ac2 = ir(a, JOGA1, JOGA1 + 0.25, 0, 1);
  const segura = a < JOGA0;
  const aponta = a > JOGA1 - 0.1;
  const [px, py] = posPresente(a);
  const [qx, qy] = amassa(a, [JOGA1], 0.3, 0.34);
  const balA = balanco(a, [PULO], 5, 2, 4);
  const feixe1 = ir(a, PULO - 0.05, PULO + 0.2, 0, 1, eo), feixe2 = ir(a, JOGA1 - 0.05, JOGA1 + 0.2, 0, 1, eo);
  return (
    <V>
      {campo(a, { familia: null })}
      <g style={{ mixBlendMode: "multiply" }}><rect x={-200} y={-200} width={2320} height={1480} fill="#f1e2c4" opacity={0.35} /></g>
      <LuzCeu3 a={a} x={PODX + 180} y={-40} r={190} k={1} pulso={pulso(a, [PULO, JOGA1], 4)} />
      <Feixe3 a={a} de={[PODX + 80, -40]} ate={[PODX, TOP1 + 10]} l0={120} l1={320} k={feixe1} />
      <Feixe3 a={a} de={[PODX + 240, -40]} ate={[PODX + DX2, TOP2 + 10]} l0={90} l1={260} k={feixe2} brilho={0.7} />
      <g filter="url(#t2)">
        <g transform={`translate(${PODX} ${PODY})`}><Podio3 acende1={ac1} acende2={ac2} dx={DX2} /></g>
        <Ps id="abel8" a={a} k={3} x={ax} y={ay} s={1.15} rot={voando ? -6 : balA * 0.4} ss={[sx, sy * resp(a, 3.3)]} {...ABEL3}
          expr={voando ? "sorri" : a > PULO ? "sorri" : "calmo"} vira={aponta ? 0.35 : 0} incl={aponta ? -4 : 0}
          maoE={segura ? [-58, -150] : [-66, -128]} maoD={segura ? [58, -150] : aponta ? [104, -200] : [80, -180]} dedoD={aponta}
          frente={segura ? <g transform="translate(0 -110)"><Embrulho3 s={0.86} brilho={0.3} a={a} /></g> : null} />
        {!segura && <g transform={`translate(${px} ${py}) rotate(${a < JOGA1 ? (a - JOGA0) * 300 : 0}) scale(${1.0 * qx} ${1.0 * qy})`}><Embrulho3 brilho={ac2} a={a} /></g>}
      </g>
      <Poeira a={a} de={PULO} x={PODX} y={TOP1 + 6} s={1} />
      <Poeira a={a} de={JOGA1} x={PODX + DX2} y={TOP2 + 6} s={0.8} />
      {a > PULO && <Brilhos a={a} pts={[[PODX - 130, TOP1 - 300, 16], [PODX + 130, TOP1 - 380, 13], [PODX - 90, TOP1 - 470, 10]]} />}
    </V>
  );
};

// ================================================================== I2c2: "o outro detalhe" (de volta aos dois altares)
// lupa → fita "1º" no embrulho de Abel → Caim joga frutas murchas do chão no cesto sem olhar (a árvore dele, carregada, ao fundo)
// → letreiros "UM POUCO" (cinza) / "O PRIMEIRO" (dourado); os dois se olham e Caim desvia.
const P1F = M.fruto - 0.34, T1F = M.fruto, P2F = M.terra2 - 0.3, T2F = M.terra2 + 0.04;
const BATE = T2F + 0.3, CHAO2 = BATE + 0.3, DAOMBRO = CHAO2 - 0.06;
const ARV: Pt = [190, 905];
const FRUTAS_ARV: [number, number][] = [[120, 600], [190, 560], [260, 610], [90, 660], [230, 670], [160, 640], [290, 560], [60, 590], [210, 500]].map(([x, y]) => [x, y + 25] as [number, number]);
const maoCaimD = (a: number): Pt => {
  const pega = (p: number, t: number): number => (a < p - 0.18 ? 0 : a < p ? ir(a, p - 0.18, p, 0, 1, eo) : a < t - 0.06 ? 1 : 0);
  const joga = (t: number) => (a >= t - 0.06 && a < t + 0.42 ? 1 - ir(a, t + 0.12, t + 0.42, 0, 1) : 0);
  const kp = Math.max(pega(P1F, T1F), pega(P2F, T2F)), kj = Math.max(joga(T1F), joga(T2F));
  if (kj > 0) return [lerp(66, 112, kj), lerp(-128, -200, kj)];
  return [lerp(66, 92, kp), lerp(-128, -46, kp)];
};
/** fruta murcha jogada: [x, y, giro] ou null (no chão) */
const frutaVoo = (a: number, i: 0 | 1): [number, number, number] => {
  const chao: Pt = i === 0 ? [XC + 150, YP + 4] : [XC + 205, YP + 12];
  const [P, Tt] = i === 0 ? [P1F, T1F] : [P2F, T2F];
  const mao = (): Pt => { const m = maoCaimD(a); return [XC + m[0] * SP + 10, YP + m[1] * SP]; };
  if (a < P) return [chao[0], chao[1], 0];
  if (a < Tt) return [...mao(), 0] as [number, number, number];
  if (i === 0) {
    const fim: Pt = [AXC - 22, TOPO - 112];
    if (a < Tt + 0.4) { const [x, y] = arco(a, Tt, Tt + 0.4, [XC + 112 * SP + 10, YP - 200 * SP], fim, 150, Easing.inOut(Easing.quad)); return [x, y, (a - Tt) * 900]; }
    return [fim[0], fim[1], 360];
  }
  const borda: Pt = [AXC + 46, TOPO - 104];
  if (a < BATE) { const [x, y] = arco(a, Tt, BATE, [XC + 112 * SP + 10, YP - 200 * SP], borda, 150, Easing.inOut(Easing.quad)); return [x, y, (a - Tt) * 900]; }
  if (a < CHAO2) { const [x, y] = arco(a, BATE, CHAO2, borda, [AXC + 190, ALT_Y - 14], 90, Easing.in(Easing.quad)); return [x, y, 320 + (a - BATE) * 700]; }
  const rola = ir(a, CHAO2, CHAO2 + 0.6, 0, 1, eo);
  return [AXC + 190 + 60 * rola, ALT_Y - 14, 614 + 220 * rola];
};
const cenaDetalhe = (a: number) => {
  // lupa: entra em "repara", passa pelo cesto, para no embrulho em "detalhe", sai depois de "De Abel"
  let lupa: [number, number] | null = null;
  if (a > M.repara2 - 0.05 && a < M.deAbel + 0.75) {
    if (a < M.repara2 + 0.45) { const [x, y] = arco(a, M.repara2 - 0.05, M.repara2 + 0.45, [2150, 1150], [AXC, TOPO - 70], 160, eo); lupa = [x, y]; }
    else if (a < M.detalhe) lupa = [AXC + 6 * Math.sin(a * 5), TOPO - 70 + 5 * Math.cos(a * 4)];
    else if (a < M.detalhe + 0.35) lupa = [ir(a, M.detalhe, M.detalhe + 0.35, AXC, AXA, Easing.inOut(Easing.cubic)), TOPO - 70 - 40 * Math.sin(Math.PI * c01((a - M.detalhe) / 0.35))];
    else if (a < M.deAbel + 0.35) lupa = [AXA + 5 * Math.sin(a * 5), TOPO - 70 + 4 * Math.cos(a * 4)];
    else lupa = [lerp(AXA, 2200, Easing.in(Easing.quad)(c01((a - M.deAbel - 0.35) / 0.4))), lerp(TOPO - 70, -300, Easing.in(Easing.quad)(c01((a - M.deAbel - 0.35) / 0.4)))];
  }
  const fita = ir(a, M.primeiras - 0.02, M.primeiras + 0.25, 0, 1, Easing.out(Easing.back(2.6)));
  const [fx, fy] = amassa(a, [M.primeiras + 0.05], 0.18, 0.32);
  const brA = 0.3 + 0.7 * ir(a, M.melhores - 0.05, M.melhores + 0.3, 0, 1);
  const pulsoA = pulso(a, [M.primeiras + 0.05, M.melhores], 5);
  // ---- Caim
  const boceja = a > M.deCaim + 0.02 && a < M.deCaim + 0.62;
  const ombro = a > DAOMBRO && a < M.outro2 - 0.12 ? ir(a, DAOMBRO, DAOMBRO + 0.15, 0, 1, Easing.out(Easing.back(2))) : 0;
  let maoCE: Pt = boceja ? [-14, -262] : [-66, -128];
  let maoCD: Pt = maoCaimD(a);
  if (ombro > 0) { maoCE = [lerp(-66, -104, ombro), lerp(-128, -176, ombro)]; maoCD = [lerp(66, 104, ombro), lerp(-128, -176, ombro)]; }
  let virC = 0.25, exprC: "calmo" | "firme" | "olhos-fechados" | "triste" = "calmo", inclC = 0;
  if (a > M.deCaim - 0.1) { virC = boceja ? -0.2 : -0.6; exprC = boceja ? "olhos-fechados" : "calmo"; inclC = boceja ? -5 : 0; }
  if (ombro > 0) { inclC = 7 * ombro; virC = -0.3; }
  if (a > C.doisLados) { virC = -0.2; inclC = ombro > 0 ? 5 : 0; exprC = "firme"; }
  if (a > M.outro2 - 0.1) { virC = ir(a, M.outro2 - 0.1, M.outro2 + 0.12, -0.2, 0.85, eo); }
  if (a > M.pouco - 0.08) { virC = ir(a, M.pouco - 0.08, M.pouco + 0.12, 0.85, -0.8, eo); inclC = ir(a, M.pouco - 0.08, M.pouco + 0.12, 0, 8); exprC = "firme"; }
  const [csx, csy] = amassa(a, [M.pouco + 0.02], 0.07, 0.3);
  // ---- Abel
  const mostra = a > M.trouxe - 0.08 && a < M.deCaim ? ir(a, M.trouxe - 0.08, M.trouxe + 0.15, 0, 1, Easing.out(Easing.back(1.8))) : 0;
  let virA = -0.25, exprA: "calmo" | "sorri" | "triste" = "calmo", inclA = 0;
  if (a > M.trouxe - 0.08) { virA = -0.6; exprA = "sorri"; }
  if (a > M.melhores - 0.05 && a < M.deCaim) inclA = -5;
  if (a > C.doisLados) { virA = ir(a, M.um1, M.um1 + 0.25, -0.2, -0.8, eo); exprA = "calmo"; inclA = 0; }
  if (a > M.pouco) exprA = "triste";
  const fr0 = frutaVoo(a, 0), fr1 = frutaVoo(a, 1);
  return (
    <V>
      {campo(a, { familia: familia(a, -99) })}
      <Feixe3 a={a} de={[1260, -40]} ate={[AXA, TOPO + 20]} l0={110} l1={250} k={1} brilho={0.55 + 0.4 * pulsoA} />
      <g transform={`translate(${AXC} ${TOPO - 40})`}><Fumaca3 a={a} de={C.detalhe - 4} cai={1} lado={-1} chao={ALT_Y - TOPO + 40} /></g>
      <g transform={`translate(${AXA} ${TOPO - 40})`}><Fumaca3 a={a} de={C.detalhe - 4} reta={1} lado={1} chao={ALT_Y - TOPO + 40} /></g>
      <g filter="url(#t2)">
        {/* a árvore de Caim, carregada de fruta boa */}
        <Arvore2 x={ARV[0]} y={ARV[1]} s={1.45} seed={4} cor="#8fb46c" />
        <FrutasBoas3 pts={FRUTAS_ARV} a={a} />
        <g transform={`translate(${AXC} ${ALT_Y})`}><Altar3 w={230} h={ALT_H} fogo={1} a={a} seed={2} /></g>
        <g transform={`translate(${AXA} ${ALT_Y})`}><Altar3 w={230} h={ALT_H} fogo={1} a={a + 0.3} seed={5} /></g>
        <Ps id="caimD" a={a} k={1} x={XC} y={YP} s={SP} ss={[csx, csy * resp(a)]} {...CAIM3} expr={exprC} vira={virC} incl={inclC} maoE={maoCE} maoD={maoCD} />
        <Ps id="abelD" a={a} k={3} x={XA} y={YP} s={SP} ss={[1, resp(a, 3.3)]} {...ABEL3} expr={exprA} vira={virA} incl={inclA}
          maoE={mostra > 0 ? [lerp(-66, -112, mostra), lerp(-128, -176, mostra)] : [-66, -128]} maoD={[66, -128]} />
        <g transform={`translate(${AXC} ${TOPO + 4}) scale(${SP * 0.84})`}><Cesto3 /></g>
        <g transform={`translate(${AXA} ${TOPO + 4}) scale(${SP * 0.86 * fx} ${SP * 0.86 * fy})`}><Embrulho3 brilho={brA} a={a} fita={fita} /></g>
        {/* frutas murchas: no chão, na mão, voando, no cesto / quicando pra fora */}
        <g transform={`translate(${fr0[0]} ${fr0[1]})`}><FrutaMurcha3 s={1.2} rot={fr0[2]} /></g>
        <g transform={`translate(${fr1[0]} ${fr1[1]})`}><FrutaMurcha3 s={1.2} rot={fr1[2] + 40} /></g>
        <g transform={`translate(${XC + 120} ${YP + 18})`}><FrutaMurcha3 s={1.1} rot={-30} /></g>
      </g>
      {a > BATE && a < BATE + 0.35 && <Brilhos a={a} pts={[[AXC + 46, TOPO - 130, 10]]} cor="#e9dcbf" />}
      <Poeira a={a} de={CHAO2} x={AXC + 190} y={ALT_Y - 4} s={0.5} />
      {a > M.melhores - 0.05 && a < M.deCaim && <Brilhos a={a} pts={[[AXA - 110, TOPO - 120, 18], [AXA + 100, TOPO - 170, 14], [AXA + 30, TOPO - 230, 12]]} />}
      {lupa && <g transform={`translate(${lupa[0]} ${lupa[1]})`} filter="url(#t2)"><Lupa3 r={92} /></g>}
    </V>
  );
};

// ================================================================== P10: Bíblia folheia até Hebreus
const BX = 1080, BY = 600;
const cenaBiblia = (a: number) => {
  const t0 = C.biblia;
  const [x, y] = a < t0 + 0.24 ? arco(a, t0, t0 + 0.24, [BX, 1500], [BX, BY], 120, Easing.out(Easing.quad)) : [BX, BY];
  const [sx, sy] = amassa(a, [t0 + 0.24], 0.12, 0.32);
  const vira = ir(a, t0 + 0.12, M.explica - 0.02, 0, 3, Easing.inOut(Easing.quad));
  const fe = ir(a, M.fe - 0.04, M.fe + 0.3, 0, 1);
  return (
    <V>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#f3dfbc" />
      <ellipse cx={BX} cy={BY - 60} rx={980} ry={620} fill="#fff3d6" opacity={0.85} filter="url(#nev2)" />
      <RaiosSol a={a} x={BX} y={BY} op={0.6 + 0.4 * fe} />
      <g transform={`translate(${x} ${y}) rotate(${-2 + 1.2 * Math.sin((a - t0) * 1.6)}) scale(${sx} ${sy})`} filter="url(#t2)">
        <ellipse cx={10} cy={360} rx={600} ry={30} fill="#3b2416" opacity={0.15} />
        <Biblia3 vira={vira} fe={fe} a={a} />
      </g>
      {fe > 0.3 && <Brilhos a={a} pts={[[BX + 520, BY - 260, 16], [BX + 80, BY - 300, 12], [BX + 470, BY - 40, 11]]} />}
    </V>
  );
};

// ================================================================== P11: Abel oferece pela fé (sacrifício melhor)
const AO_ALT = 880, AO_X = 1300, AO_Y = 960, AO_S = 1.7;
const cenaAbelOferece = (a: number) => {
  const sobe = acao(a, M.ofereceu, 0, 1, { prep: 0.24, dur: 0.2, recuo: 0.2, sobra: 0.1, assenta: 0.4 });
  const yOf = lerp(-112, -172, sobe), xOf = lerp(0, -150, sobe);
  const br = 0.5 + 0.5 * ir(a, M.melhor - 0.05, M.melhor + 0.25, 0, 1);
  const olhaC = ir(a, M.melhor - 0.1, M.melhor + 0.1, 0, 1, eo) * (1 - ir(a, M.melhor + 0.55, M.melhor + 0.75, 0, 1));
  const [sx, sy] = amassa(a, [M.ofereceu + 0.2], 0.06, 0.3);
  return (
    <V>
      {campo(a, { familia: familia(a, -99) })}
      <LuzCeu3 a={a} x={1180} y={20} r={160} k={1} pulso={pulso(a, [M.melhor], 4)} />
      <Feixe3 a={a} de={[1160, -20]} ate={[1110, AO_Y - 20]} l0={150} l1={560} k={1} brilho={0.85 + 0.3 * pulso(a, [M.melhor], 4)} />
      {/* Caim ao fundo, de braços cruzados; a fumaça dele escorre pelo chão */}
      <g transform="translate(470 712)"><Fumaca3 a={a} de={C.abelOferece - 3} cai={1} lado={-1} chao={150} alt={240} s={0.7} /></g>
      <g transform={`translate(${AO_ALT} ${AO_Y - 230})`}><Fumaca3 a={a} de={C.abelOferece - 3} reta={1} alt={620} s={1.3} /></g>
      <g filter="url(#t2)">
        <g opacity={0.95}>
          <Ps id="caim11" a={a} k={1} x={300} y={850} s={0.95} ss={[1, resp(a)]} {...CAIM3} expr="firme" vira={-0.5 + 1.3 * olhaC} incl={4}
            maoE={[-20, -190]} maoD={[20, -190]} frente={<BracosCruzados tunica={CAIM3.tunica} pele={CAIM3.pele} />} />
          <g transform="translate(470 862)"><Altar3 w={150} h={120} fogo={0.55} a={a} seed={2} /></g>
        </g>
        <g transform={`translate(${AO_ALT} ${AO_Y})`}><Altar3 w={270} h={230} fogo={1.15} a={a} seed={5} /></g>
        <Ps id="abel11" a={a} k={3} x={AO_X} y={AO_Y} s={AO_S} ss={[sx, sy * resp(a, 3.3)]} {...ABEL3} expr={a > M.ofereceu ? "olhos-fechados" : "sorri"}
          vira={-0.25 - 0.3 * sobe} incl={-7 * sobe} maoE={[xOf - 54, yOf - 38]} maoD={[xOf + 54, yOf - 38]} />
        <g transform={`translate(${AO_X + xOf * AO_S} ${AO_Y + yOf * AO_S}) rotate(${-8 * sobe}) scale(${AO_S * 0.86})`}><Embrulho3 brilho={br} a={a} /></g>
      </g>
      {a > M.melhor - 0.02 && <Brilhos a={a} pts={[[AO_X - 190, 300, 22], [AO_X + 170, 260, 18], [AO_X + 90, 160, 13], [AO_X - 120, 180, 12], [AO_X + 210, 420, 14]]} />}
    </V>
  );
};

// ================================================================== P12: balança (não era o que tava na mão)
const BAL_X = 960, BAL_Y = 1010;
const cenaBalanca = (a: number) => {
  const t0 = C.balanca;
  const solC = t0 + 0.2, solA = t0 + 0.36; // soltam a oferta no prato
  // ângulo: +: direita desce
  let ang = 0;
  if (a > solC) ang = -11 * Math.min(1, (a - solC) / 0.12);
  if (a > solA) { const s = a - solA; ang = -11 + 19 * Math.min(1, s / 0.1); if (s > 0.1) ang = 8 * Math.exp(-3.2 * (s - 0.1)) * Math.cos((s - 0.1) * 9); }
  if (a > M.mao) ang *= Math.exp(-6 * (a - M.mao));
  const r = (ang * Math.PI) / 180;
  const piv: Pt = [BAL_X, BAL_Y - 520];
  const pE: Pt = [piv[0] - 330 * Math.cos(r), piv[1] - 330 * Math.sin(r) + 182];
  const pD: Pt = [piv[0] + 330 * Math.cos(r), piv[1] + 330 * Math.sin(r) + 182];
  // braços: entram, soltam e saem
  const braco = (tSol: number, lado: number, alvo: Pt) => {
    const k = a < tSol ? ir(a, t0 - 0.05, tSol, 0, 1, eo) : 1 - ir(a, tSol + 0.12, tSol + 0.45, 0, 1, Easing.in(Easing.quad));
    const fora: Pt = [BAL_X + lado * 1150, 1300];
    return [lerp(fora[0], alvo[0], k), lerp(fora[1], alvo[1], k)] as Pt;
  };
  const mC = braco(solC, -1, [pE[0] - 70, pE[1] - 70]);
  const mA = braco(solA, 1, [pD[0] + 64, pD[1] - 64]);
  const igual = ir(a, M.mao, M.mao + 0.25, 0, 1, Easing.out(Easing.back(2.2)));
  const cesto = <Cesto3 s={0.95} />, emb = <Embrulho3 s={1.0} brilho={0.2} a={a} />;
  return (
    <V>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#f1e0bf" />
      <ellipse cx={960} cy={480} rx={900} ry={520} fill="#fff4da" opacity={0.85} filter="url(#nev2)" />
      <g filter="url(#t2)">
        <g transform={`translate(${BAL_X} ${BAL_Y})`}>
          <Balanca ang={ang} esq={a >= solC ? cesto : null} dir={a >= solA ? emb : null} />
        </g>
        {/* oferta ainda na mão */}
        {a < solC && <g transform={`translate(${mC[0] + 70} ${mC[1] + 70 + 4})`}>{cesto}</g>}
        {a < solA && <g transform={`translate(${mA[0] - 64} ${mA[1] + 64 + 4})`}>{emb}</g>}
        <BracoGrande de={[BAL_X - 1250, 1400]} ate={mC} manga={CAIM3.tunica} pele={CAIM3.pele} />
        <BracoGrande de={[BAL_X + 1250, 1400]} ate={mA} manga={ABEL3.tunica} pele={ABEL3.pele} />
        {igual > 0.01 && (
          <g transform={`translate(${BAL_X} ${BAL_Y - 190}) scale(${igual})`}>
            <circle r={70} fill={COR.papelClaro} stroke="#3b2416" strokeWidth={6} />
            <path d="M-34 -14 L34 -14 M-34 16 L34 16" stroke={COR.verm} strokeWidth={14} strokeLinecap="round" />
          </g>
        )}
      </g>
    </V>
  );
};

// ================================================================== P13: raio-X (era o que tava no coração)
const RX_C: Pt = [640, 1040 - 165 * 1.95], RX_A: Pt = [1280, 1040 - 165 * 1.95];
const BATIDAS = [M.coracao, M.coracao + 0.48, M.coracao + 0.96];
const cenaRaioX = (a: number) => {
  const t0 = C.raioX;
  const bx = ir(a, t0 + 0.06, t0 + 0.75, 180, 1760, Easing.inOut(Easing.quad));
  const abreC = ir(a, t0 + 0.06 + 0.69 * ((RX_C[0] - 180) / 1580), t0 + 0.4 + 0.69 * ((RX_C[0] - 180) / 1580), 0, 1, Easing.out(Easing.back(1.8)));
  const abreA = ir(a, t0 + 0.06 + 0.69 * ((RX_A[0] - 180) / 1580), t0 + 0.4 + 0.69 * ((RX_A[0] - 180) / 1580), 0, 1, Easing.out(Easing.back(1.8)));
  const bat = pulso(a, BATIDAS, 9);
  const quente = ir(a, M.coracao - 0.1, M.coracao + 0.1, 0.55, 1);
  const aperta = 1 + 0.04 * Math.sin(a * 9) * c01(a - t0 - 0.3);
  return (
    <V>
      {campo(a, { familia: familia(a, -99) })}
      <g style={{ mixBlendMode: "multiply" }}><rect x={-200} y={-200} width={2320} height={1480} fill="#9aa6c4" opacity={0.32} /></g>
      <ellipse cx={RX_A[0]} cy={560} rx={330} ry={560} fill="#fff1c4" opacity={0.4 + 0.25 * bat} filter="url(#bri2)" />
      <g filter="url(#t2)">
        <Ps id="caim13" a={a} k={1} x={RX_C[0]} y={1040} s={1.95} ss={[1, resp(a)]} {...CAIM3} expr="firme" vira={-0.3} incl={4} maoE={[-70, -122]} maoD={[70, -122]} />
        <Ps id="abel13" a={a} k={3} x={RX_A[0]} y={1040} s={1.95} ss={[1, resp(a, 3.3) + 0.01 * bat]} {...ABEL3} expr={a > M.coracao ? "sorri" : "olhos-fechados"} incl={-3} maoE={[-70, -122]} maoD={[70, -122]} />
      </g>
      <g transform={`translate(${RX_C[0]} ${RX_C[1]})`}>
        <JanelaRX r={118} abre={abreC} id="rxC3"><g transform={`scale(${0.66 * aperta})`}><Coracao3 preso={1} a={a} /></g></JanelaRX>
      </g>
      <g transform={`translate(${RX_A[0]} ${RX_A[1]})`}>
        <JanelaRX r={118} abre={abreA} id="rxA3"><g transform={`scale(${0.62 * (1 + 0.16 * bat)})`}><Coracao3 quente={quente} a={a} /></g></JanelaRX>
      </g>
      {/* barra do scanner */}
      {a < t0 + 0.8 && (
        <g opacity={c01((t0 + 0.8 - a) / 0.1)}>
          <rect x={bx - 70} y={-200} width={140} height={1480} fill="#bfe9ff" opacity={0.45} filter="url(#bri2)" />
          <rect x={bx - 8} y={-200} width={16} height={1480} fill="#e8f8ff" opacity={0.95} />
        </g>
      )}
      {a > M.coracao && <Brilhos a={a} pts={[[RX_A[0] - 170, RX_A[1] - 120, 16], [RX_A[0] + 170, RX_A[1] - 80, 14], [RX_A[0] + 120, RX_A[1] + 140, 11]]} />}
    </V>
  );
};

// ================================================================== planos
const eTag = (txt: string, t: number, x: number, y: number) => ET(txt, t, x, y, 64, -3, COR.verm);

export const PLANOS_3: Plano[] = [
  // 1 · "aconteceu na primeira família da Terra": a câmera desce do céu do amanhecer; Adão e Eva acenam na cabana; os dois filhos vêm andando
  {
    de: INICIO,
    cam: camK([M.familia - 0.1, [1.0, 960, 540]], [C.irmaos, [1.24, 965, 760], eio]),
    cena: (a) => cenaAbertura(a),
  },
  // 2 · "Caim e Abel": perto dos dois, andando; etiquetas; Caim espia o embrulho do irmão
  {
    de: C.irmaos,
    cam: camK([C.irmaos, [1.16, 760, 560]], [M.abel - 0.05, [1.18, 820, 560]], [C.altares, [1.2, 1110, 560], eio]),
    cena: (a) => cenaIrmaos(a),
    hud: (a) => <H>{eTag("CAIM", M.caim, 560, 400)}{a > M.abel - 0.1 && eTag("ABEL", M.abel, 1480, 340)}</H>,
  },
  // 3 · "levaram oferta pra Deus": os dois põem a oferta no altar; o fogo acende; Caim olha de rabo de olho; a fumaça sobe
  {
    de: C.altares,
    cam: camK([C.altares, [1.04, 960, 560]], [M.repara - 0.55, [1.1, 960, 580]], [C.perg, [1.5, 960, 250], Easing.in(Easing.cubic)]),
    cena: (a) => cenaAltares(a),
  },
  // 4 · "Repara na ordem do texto": a fumaça vira o pergaminho; ABEL (1) e OFERTA (2) acendem na ordem; o feixe começa a cair em ABEL
  {
    de: C.perg,
    cam: camK([C.perg, [1.0, 960, 540]], [M.texto, [1.08, 1060, 560]], [C.luz, [1.16, 1000, 540], Easing.in(Easing.quad)]),
    cena: (a) => cenaPergaminho(a),
    filtro: (a) => (a > C.luz - 0.12 ? `brightness(${1 + 0.6 * ir(a, C.luz - 0.12, C.luz, 0, 1)})` : undefined),
  },
  // 5 · "Deus olhou pra Abel": luz no céu (sem rosto); o feixe desce e cai PRIMEIRO em Abel (golpe); Caim se espanta
  {
    de: C.luz,
    cam: camK([C.luz, [1.32, 1300, 330]], [LUZ_ABEL - 0.05, [1.1, 1180, 520], eio], [LUZ_ABEL + 0.12, [1.16, 1220, 520], eo], [C.oferta, [1.18, 1200, 530]]),
    cena: (a) => cenaAltares(a, { feixe: true }),
    filtro: (a) => {
      const f = Math.max(ir(a, C.luz, C.luz + 0.22, 0.6, 0), a > LUZ_ABEL ? 0.45 * Math.exp(-7 * (a - LUZ_ABEL)) : 0);
      return f > 0.01 ? `brightness(${1 + f})` : undefined;
    },
  },
  // 6 · "e pra oferta dele": o feixe desce até a oferta; fumaça de Abel sobe reta e dourada, a de Caim desce e se espalha; Caim cruza os braços
  {
    de: C.oferta,
    cam: camK([C.oferta, [1.12, 1000, 580]], [LUZ_OF + 0.3, [1.16, 960, 600], eio], [C.caimClose, [1.22, 860, 600]]),
    cena: (a) => cenaAltares(a, { feixe: true, escurece: true, cruza: true }),
    tremor: (a) => tremor(a, [CRUZA], 6, 0.25),
  },
  // 7 · "Gênesis quatro, quatro": chicote até Caim, emburrado no meio da fumaça; Abel olha pra ele; ele vira a cara. Carimbo GN 4:4
  {
    de: C.caimClose,
    cam: camK([C.caimClose + 0.26, [1.0, 960, 540]], [C.podio, [1.1, 960, 470]]),
    cena: (a) => cenaCaimClose(a),
    filtro: (a) => (a < C.caimClose + 0.24 ? `blur(${(6 * (1 - (a - C.caimClose) / 0.24)).toFixed(1)}px)` : undefined),
    hud: () => <H><Carimbo texto="GN 4:4" de={Math.round(M.genesis * 30)} x={1500} y={190} /></H>,
  },
  // 8 · "Primeiro a pessoa": pódio; Abel pula no degrau 1 (PESSOA) e a luz cai nele
  {
    de: C.podio,
    virada: true,
    cam: camK([C.podio + 0.4, [1.06, 860, 600]], [PULO, [1.1, 960, 540], eio], [C.podio2, [1.12, 990, 530]]),
    cena: (a) => cenaPodio(a),
  },
  // 9 · "Depois o presente": ele joga o embrulho no degrau 2 (PRESENTE) e aponta
  {
    de: C.podio2,
    cam: camK([C.podio2, [1.12, 1000, 530]], [JOGA1, [1.08, 1120, 540], eio], [C.detalhe, [1.12, 1140, 530]]),
    cena: (a) => cenaPodio(a),
  },
  // 9a · "E repara no outro detalhe": de volta aos dois altares; a lupa passa pelo cesto e para no embrulho de Abel
  {
    de: C.detalhe,
    virada: true,
    cam: camK([C.detalhe + 0.45, [1.0, 960, 540]], [C.abelZoom, [1.08, 990, 560]]),
    cena: (a) => cenaDetalhe(a),
  },
  // 9b · "De Abel, a Bíblia diz: ele trouxe…": perto de Abel; ele mostra o embrulho
  {
    de: C.abelZoom,
    cam: camK([C.abelZoom, [1.32, 1280, 600]], [C.fita, [1.4, 1260, 610]]),
    cena: (a) => cenaDetalhe(a),
  },
  // 9c · "as primeiras crias, as melhores": a fita "1º" pula no embrulho; ele brilha
  {
    de: C.fita,
    cam: camK([C.fita, [1.85, 1220, 640]], [C.caimFruta, [2.0, 1190, 650]]),
    cena: (a) => cenaDetalhe(a),
  },
  // 9d · "De Caim, só diz: do fruto da terra": chicote até Caim; ele boceja e joga no cesto, sem olhar, frutas murchas do chão
  //      (a 2ª quica na borda e cai); dá de ombros. Ao fundo, a árvore dele carregada de fruta boa
  {
    de: C.caimFruta,
    cam: camK([C.caimFruta, [1.3, 1240, 575]], [C.caimFruta + 0.26, [1.3, 740, 575], eo], [C.doisLados, [1.36, 760, 565]]),
    cena: (a) => cenaDetalhe(a),
    filtro: (a) => (a < C.caimFruta + 0.22 ? `blur(${(6 * (1 - (a - C.caimFruta) / 0.22)).toFixed(1)}px)` : undefined),
  },
  // 9e · "Um deu o primeiro. O outro deu um pouco.": os dois lados; letreiros O PRIMEIRO (dourado) e UM POUCO (cinza); Caim desvia o olhar
  {
    de: C.doisLados,
    cam: camK([C.doisLados, [1.02, 960, 540]], [C.biblia, [1.1, 960, 560]]),
    cena: (a) => cenaDetalhe(a),
    hud: (a) => (
      <H>
        {a > M.primeiro2 - 0.1 && ET("O PRIMEIRO", M.primeiro2, 1180, 410, 66, -3, COR.tinta, "#f3cf6a")}
        {a > M.um2 - 0.1 && ET("UM POUCO", M.um2, 760, 430, 60, 3, "#4a4448", "#c9c6cc")}
      </H>
    ),
  },
  // 10 · "Hebreus explica: foi pela fé": a Bíblia cai aberta e folheia até Hebreus 11; carimbo HB 11:4; PELA FÉ acende
  {
    de: C.biblia,
    cam: camK([C.biblia + 0.3, [1.0, 960, 540]], [M.fe - 0.2, [1.08, 1060, 560]], [C.abelOferece, [1.22, 1300, 470], eio]),
    cena: (a) => cenaBiblia(a),
    hud: () => <H><Carimbo texto="HB 11:4" de={Math.round(M.explica * 30)} x={1330} y={770} /></H>,
  },
  // 11 · "que Abel ofereceu um sacrifício melhor": Abel ergue a oferta na luz; Caim, ao fundo, espia e vira a cara
  {
    de: C.abelOferece,
    cam: camK([C.abelOferece, [1.04, 1000, 560]], [C.balanca, [1.18, 1150, 470]]),
    cena: (a) => cenaAbelOferece(a),
  },
  // 12 · "Não era o que tava na mão": as mãos dos dois põem as ofertas na balança; ela balança e fica equilibrada (=)
  {
    de: C.balanca,
    cam: camK([C.balanca, [1.12, 960, 600]], [C.raioX, [1.0, 960, 560]]),
    cena: (a) => cenaBalanca(a),
  },
  // 13 · "Era o que tava no coração": raio-X no peito; o de Caim acorrentado, o de Abel pulsa quente; a câmera mergulha no coração de Abel
  {
    de: C.raioX,
    cam: camK([M.coracao + 0.1, [1.0, 960, 540]], [FIM, [2.1, RX_A[0], RX_A[1]], Easing.inOut(Easing.quad)]),
    cena: (a) => cenaRaioX(a),
    tremor: (a) => tremor(a, [M.coracao], 4, 0.2),
  },
];

export const APOIO_3: Ap[] = [
  { t: INICIO, txt: "A PRIMEIRA *FAMÍLIA* DA TERRA" },
  { t: M.caim - 0.1, txt: "CAIM E ABEL LEVAM *OFERTA*" },
  { t: M.repara - 0.1, txt: "REPARA NA *ORDEM* DO TEXTO" },
  { t: M.deus2 - 0.1, txt: "DEUS OLHOU PRA *ABEL*…" },
  { t: M.pra3 - 0.1, txt: "…E DEPOIS PRA *OFERTA*" },
  { t: M.genesis - 0.1, txt: "*GÊNESIS 4:4*" },
  { t: M.primeiro - 0.1, txt: "PRIMEIRO A *PESSOA*" },
  { t: M.depois - 0.1, txt: "DEPOIS O *PRESENTE*" },
  { t: M.e2 - 0.1, txt: "REPARA NO OUTRO *DETALHE*" },
  { t: M.deAbel - 0.1, txt: "ABEL: AS *PRIMEIRAS*, AS MELHORES" },
  { t: M.deCaim - 0.1, txt: "CAIM: SÓ *DO FRUTO DA TERRA*" },
  { t: M.um1 - 0.1, txt: "UM DEU O *PRIMEIRO*" },
  { t: M.outro2 - 0.1, txt: "O OUTRO DEU *UM POUCO*" },
  { t: M.hebreus - 0.1, txt: "HEBREUS 11:4: *PELA FÉ*" },
  { t: M.abel3 - 0.1, txt: "UM SACRIFÍCIO *MELHOR*" },
  { t: M.nao - 0.1, txt: "NÃO ERA O QUE TAVA NA *MÃO*" },
  { t: M.era2 - 0.1, txt: "ERA O QUE TAVA NO *CORAÇÃO*" },
];

/** o item 2 acende no fim do "no coração" (com o coração de Abel pulsando) */
export const ACENDE_3: number[] = [ACENDE];

export const SFX_3: { t: number; sfx: string; forca?: number }[] = [
  { t: INICIO + 0.05, sfx: "vento", forca: 0.35 },
  { t: M.familia - 0.05, sfx: "plim", forca: 0.3 },
  { t: M.caim, sfx: "pop", forca: 0.35 },
  { t: M.abel, sfx: "pop", forca: 0.35 },
  { t: M.levaram + 0.05, sfx: "whoosh", forca: 0.25 },
  { t: POE_C, sfx: "tum", forca: 0.4 },
  { t: POE_A, sfx: "tum", forca: 0.35 },
  { t: FOGO, sfx: "whoosh", forca: 0.3 },
  { t: C.perg, sfx: "papel", forca: 0.5 },
  { t: M.ordem, sfx: "plim", forca: 0.4 },
  { t: M.texto, sfx: "plim", forca: 0.45 },
  { t: M.deus2, sfx: "brilho", forca: 0.5 },
  { t: LUZ_ABEL, sfx: "coral", forca: 1 },
  { t: LUZ_OF, sfx: "brilho", forca: 0.6 },
  { t: LUZ_OF + 0.15, sfx: "vento", forca: 0.4 },
  { t: CRUZA, sfx: "tum", forca: 0.45 },
  { t: C.caimClose, sfx: "whoosh", forca: 0.55 },
  { t: M.genesis, sfx: "carimbo", forca: 0.6 },
  { t: C.podio, sfx: "papel", forca: 0.4 },
  { t: PULO - 0.36, sfx: "whoosh", forca: 0.35 },
  { t: PULO, sfx: "baque", forca: 0.55 },
  { t: PULO + 0.05, sfx: "brilho", forca: 0.4 },
  { t: JOGA0, sfx: "whoosh", forca: 0.3 },
  { t: JOGA1, sfx: "pop", forca: 0.5 },
  { t: C.detalhe, sfx: "papel", forca: 0.35 },
  { t: M.repara2 - 0.05, sfx: "whoosh", forca: 0.35 },
  { t: M.detalhe, sfx: "plim", forca: 0.35 },
  { t: M.deAbel + 0.35, sfx: "whoosh", forca: 0.25 },
  { t: M.primeiras, sfx: "pop", forca: 0.55 },
  { t: M.melhores, sfx: "brilho", forca: 0.5 },
  { t: C.caimFruta, sfx: "whoosh", forca: 0.5 },
  { t: T1F, sfx: "whoosh", forca: 0.2 },
  { t: T1F + 0.4, sfx: "tum", forca: 0.3 },
  { t: T2F, sfx: "whoosh", forca: 0.2 },
  { t: BATE, sfx: "pop", forca: 0.35 },
  { t: CHAO2, sfx: "baque", forca: 0.3 },
  { t: M.primeiro2, sfx: "plim", forca: 0.5 },
  { t: M.um2, sfx: "tum", forca: 0.4 },
  { t: M.pouco + 0.02, sfx: "whoosh", forca: 0.2 },
  { t: C.biblia + 0.24, sfx: "baque", forca: 0.4 },
  { t: C.biblia + 0.3, sfx: "papel", forca: 0.5 },
  { t: M.explica, sfx: "carimbo", forca: 0.6 },
  { t: M.fe, sfx: "brilho", forca: 0.45 },
  { t: M.ofereceu, sfx: "whoosh", forca: 0.25 },
  { t: M.melhor, sfx: "coral", forca: 0.45 },
  { t: C.balanca + 0.2, sfx: "tum", forca: 0.4 },
  { t: C.balanca + 0.36, sfx: "tum", forca: 0.4 },
  { t: M.mao, sfx: "pop", forca: 0.45 },
  { t: C.raioX + 0.06, sfx: "whoosh", forca: 0.4 },
  { t: M.coracao, sfx: "tum", forca: 0.8 },
  { t: M.coracao + 0.48, sfx: "tum", forca: 0.5 },
  { t: ACENDE, sfx: "sino", forca: 0.5 },
];
