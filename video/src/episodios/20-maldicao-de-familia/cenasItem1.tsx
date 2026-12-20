// Ep. 20 — MÓDULO ITEM 1 ("Um: o versículo que assusta."), de T.I1a − 0,12 até T.Q1 − 0,17 (o CTA pronto começa aí).
// Roteiro de cor 2: sala quente e cômica → página da Bíblia (papel claro) → balança (papel + dourado).
//   p1 "Um: o versículo…"          elo 1 do Hud20 acende sozinho em "Um:"; em "versículo" a Bíblia da mesinha abre sozinha soltando fumaça roxa
//   p2 "…que assusta."             a fumaça vira fantasminha (BOO); a ovelha (você) mergulha atrás do sofá e só espia com os olhos
//   p3 "…todo mundo bebe?"         parede de retratos: em "bebe" cada parente ganha uma garrafinha (1-2-3) e ri amarelo
//   p4 "Todo mundo se separa?"     a câmera desce pra foto de casamento: em "separa" os dois viram a cara e a foto rasga ao meio
//   p5 "Aí alguém joga Êxodo 20…"  a tia ergue a Bíblia; CarimboRef ÊX 20:5 em "Êxodo"; em "cara" BATE a Bíblia na mesa (GOLPE 1)
//   p6 "até a 3ª e 4ª geração."    quatro gerações em silhueta (bisavô, avô, pai, você) acendem em roxo uma por vez, ligadas por corrente
//   p7 "Só que ninguém lê inteiro." página de Êx 20 em close: o casco da tia tampa a 2ª metade; câmera recua e mostra que é a tia
//   p8 "É dos que odeiam a Deus."   o casco sai e aparece DOS QUE ME ODEIAM; grifo vermelho em "odeiam"
//   p9 "E logo depois: misericórdia" a câmera desce pro v. 6; CarimboRef ÊX 20:6 em "depois"; MISERICÓRDIA acende
//   p10 "…até mil gerações…"       ATÉ MIL GERAÇÕES em luz dourada em "mil"; sublinhado dourado em "amam"
//   p11 "Quatro contra mil."       balança: 4 ovelhinhas escuras × pilha de ovelhinhas douradas; em "mil" despenca pro lado dos mil (GOLPE PRINCIPAL)
// ids SVG com prefixo "i1". Tudo ancorado na fala (w/T).
import { Easing } from "remotion";
import { T, w, ir, pk, L } from "./comum";
import type { Plano, Pt } from "./comum";
import { tremor, congela, arco, acao, balanco } from "../../estilo/dinamica";
import { OvelhaFam, Sala20, Sofa20, Retrato20, Corrente20, Hud20, curva } from "./elenco20";
import type { Papel } from "./elenco20";
import { CarimboRef } from "../../curtos/09-portas/elenco_portas";
import { BibliaGrande4 } from "../18-nunca-te-conheci/elenco4";
import { Balanca } from "../17-como-vencer-a-tentacao/extra3";
import {
  Mesinha20i, FumacaRoxa, RetratoCasal, MesaJantar, Xicara, Silhueta, OlhosAcesos, PaginaEx20, PAG, BracoTia, PilhaDourada, Placar4x1000,
} from "./elenco_item1";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const f1 = (n: number) => n.toFixed(1);
const fr = (v: number) => v - Math.floor(v);
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const lin = (x: number) => x;
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const mix3 = (c1: string, c2: string, k: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const x = p(c1), y = p(c2), kk = c01(k);
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * kk).toString(16).padStart(2, "0")).join("");
};
const mola = (a: number, t: number, d = 0.4, k = 2.2) => (a < t ? 0 : Easing.out(Easing.back(k))(c01((a - t) / d)));
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** piscada (~0,1 s a cada ~2,4 s) */
const pisca = (a: number, k = 0) => fr(a * 0.42 + k * 0.37) < 0.045;
/** respiração (escala vertical leve) */
const resp = (a: number, k = 0) => 1 + 0.012 * Math.sin(a * 2.6 + k);

// ------------------------------------------------------------------ marcas na fala
const M = {
  um: w("I1a", "Um:"), vers: w("I1a", "versículo"), assusta: w("I1a", "assusta."),
  bebe: w("I1b", "bebe?"), todo2: w("I1b", "Todo", 2), separa: w("I1b", "separa?"), ai: w("I1b", "Aí"), alguem: w("I1b", "alguém"), joga: w("I1b", "joga"),
  exodo: w("I1b", "Êxodo"), cara: w("I1b", "cara:"), ate: w("I1b", "até"), terceira: w("I1b", "terceira"), quarta: w("I1b", "quarta"), geracao: w("I1b", "geração."),
  ninguem: w("I1c", "ninguém"), inteiro: w("I1c", "inteiro."), e1: w("I1c", "É", 1), dos: w("I1c", "dos", 1), odeiam: w("I1c", "odeiam"), deus: w("I1c", "Deus."),
  e2: w("I1c", "E", 2), depois: w("I1c", "depois:"), miseri: w("I1c", "misericórdia"), mil: w("I1c", "mil"), geracoes: w("I1c", "gerações"), amam: w("I1c", "amam"),
  quatro: w("I1d", "Quatro"), contra: w("I1d", "contra"), mil2: w("I1d", "mil."),
};
const S1 = T.I1a - 0.12, S2 = M.assusta - 0.14, S3 = T.I1b - 0.12, S4 = M.todo2 - 0.14, S5 = M.ai - 0.12, S6 = M.ate - 0.1;
const S7 = T.I1c - 0.12, S8 = M.e1 - 0.1, S9 = M.e2 - 0.1, S10 = M.mil - 0.2, S11 = T.I1d - 0.12;
const FIM = T.Q1 - 0.17;
/** golpes: a Bíblia na mesa ("cara") e a balança despencando ("mil." — principal do item) */
const BATE = M.cara, DESPENCA = M.mil2;

const hud = (a: number) => <Hud20 a={a} />;

// ================================================================== p1/p2 — SALA: a Bíblia abre, fumaça roxa, ovelha se esconde atrás do sofá
const SOFA1 = { x: 600, y: 1300, w: 540 };
const MESA1 = { x: 285, y: 1220 };
const BIB1: Pt = [285, 1108];
const OV1 = { x: 690, y: 1345, s: 1.35 };
const ESC1 = { x: 640, y: 1182 }; // escondida atrás do sofá (só os olhos por cima do encosto)
const TOPO_SOFA = 972;
const MERG0 = M.assusta - 0.04, MERG1 = MERG0 + 0.42;
const RETR1: { papel: Papel; x: number; y: number; w: number; h: number; torto: number; oval?: boolean }[] = [
  { papel: "bisavo", x: 250, y: 735, w: 150, h: 190, torto: -4, oval: true },
  { papel: "avo", x: 470, y: 715, w: 160, h: 200, torto: 3 },
  { papel: "pai", x: 690, y: 742, w: 150, h: 186, torto: -2 },
];
const cenaSala = (a: number) => {
  const abre = ir(a, M.vers - 0.06, M.vers + 0.3, 0, 1, sai);
  const kF = ir(a, M.vers, M.vers + 0.7, 0, 1, lin);
  const rosto = ir(a, M.vers + 0.4, M.vers + 0.65, 0, 1, sai);
  const boo = bump(a, M.assusta, 0.1, 0.6);
  const some = ir(a, M.assusta + 0.85, M.assusta + 1.25, 0, 1, lin);
  const espanto = a >= M.vers - 0.1;
  const medo = a >= M.assusta - 0.1;
  // mergulho atrás do sofá
  const p = c01((a - MERG0) / (MERG1 - MERG0));
  const [mx, my] = arco(a, MERG0, MERG1, [OV1.x, OV1.y], [ESC1.x, ESC1.y + 90], 300, io);
  const espia = ir(a, MERG1 + 0.15, MERG1 + 0.55, 90, 0, sai) + 4 * Math.sin(a * 2.4);
  const tr = a > MERG1 ? 3 * Math.sin(a * 38) * c01((a - MERG1) / 0.2) : 0;
  const atras = p > 0.5;
  const ov = (() => {
    if (a < MERG0) {
      const curioso = ir(a, S1, M.vers - 0.1, 0, 1, io);
      return (
        <g transform={`translate(${OV1.x} ${OV1.y}) scale(${OV1.s} ${f1(OV1.s * resp(a))})`} filter="url(#t2)">
          <OvelhaFam id="i1o1" papel="voce" expr={espanto ? "surpresa" : "feliz"} reacao={espanto} piscar={!espanto && pisca(a)}
            vira={-0.45} incl={espanto ? 5 : -7 * curioso} olhar={[-7, espanto ? -2 : 3]} orelha={espanto ? 0.3 : 0}
            maoE={espanto ? [-96, -150] : [-80, -70]} maoD={espanto ? [80, -140] : [68, -64]} />
        </g>
      );
    }
    const x = a < MERG1 ? mx : ESC1.x + tr, y = a < MERG1 ? my : ESC1.y + espia;
    return (
      <g transform={`translate(${f1(x)} ${f1(y)}) scale(${OV1.s}) rotate(${f1(a < MERG1 ? -25 * Math.sin(Math.PI * p) : 0)})`} filter="url(#t2)">
        <OvelhaFam id="i1o1" papel="voce" expr="medo" reacao={a < MERG1 + 0.6} orelha={0.7} vira={-0.3} olhar={[-6, 1]}
          maoE={a < MERG1 ? [-110, -170] : [-50, -196]} maoD={a < MERG1 ? [110, -170] : [46, -198]} incl={a < MERG1 ? 0 : -4} />
      </g>
    );
  })();
  return (
    <g>
      <Sala20 a={a} hora={0.55} sombrio={0.35 * ir(a, M.vers, M.vers + 0.5, 0, 1) * (1 - some * 0.6)} chao={1300} janela={[905, 600]} abajur={null} id="i1s1" />
      {RETR1.map((r, i) => (
        <g key={i} transform={`translate(${r.x} ${r.y})`} filter="url(#t2)">
          <Retrato20 a={a} id={`i1r1${i}`} papel={r.papel} w={r.w} h={r.h} torto={r.torto + balanco(a, [M.assusta + 0.05 * i], 4, 2.4)} oval={r.oval} expr={medo ? "surpresa" : "feliz"} />
        </g>
      ))}
      <g transform={`translate(${SOFA1.x} ${SOFA1.y})`} filter="url(#t2)"><Sofa20 parte="fundo" w={SOFA1.w} /></g>
      {/* ovelha: na frente do sofá até o meio do pulo; depois atrás (recortada acima do encosto) */}
      {atras ? (
        <g>
          <clipPath id="i1clSofa"><rect x={-400} y={-400} width={1880} height={400 + TOPO_SOFA} /></clipPath>
          <g clipPath="url(#i1clSofa)">{ov}</g>
        </g>
      ) : null}
      <g transform={`translate(${SOFA1.x} ${SOFA1.y})`} filter="url(#t2)"><Sofa20 parte="frente" w={SOFA1.w} /></g>
      {/* mesinha + Bíblia na estante */}
      <g transform={`translate(${MESA1.x} ${MESA1.y})`} filter="url(#t2)"><Mesinha20i /></g>
      <g transform={`translate(${f1(BIB1[0] + 62 * (1 - abre))} ${f1(BIB1[1] - 10 * bump(a, M.vers + 0.05, 0.05, 0.3))}) rotate(-4) scale(${f1(1 + 0.06 * bump(a, M.vers + 0.05, 0.05, 0.3))})`} filter="url(#t2)">
        <BibliaGrande4 w={250} h={160} fecha={1 - abre} />
      </g>
      {abre > 0.5 && <ellipse cx={BIB1[0]} cy={BIB1[1]} rx={150} ry={90} fill="#b48cff" opacity={0.3 * (1 - some)} filter="url(#bri2)" />}
      <g transform={`translate(${BIB1[0]} ${BIB1[1] - 40})`}>
        <FumacaRoxa a={a} k={kF} alvo={[150, -390]} rosto={rosto} boo={boo} some={some} />
      </g>
      {!atras && ov}
    </g>
  );
};
const camP1: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.22, 1.28, lin), 480, ir(a, de, ate, 1062, 1050, lin)];
const camP2: Plano["cam"] = (a, de, ate) => {
  const k = ir(a, de, de + 0.5, 0, 1, io);
  const z = lerp(1.28, 1.45, k) + ir(a, de + 0.5, ate, 0, 0.05, lin);
  return [z, lerp(480, 560, k), lerp(1050, 1010, k)];
};

// ================================================================== p3/p4 — PAREDE DE RETRATOS: garrafinhas e a foto de casamento rasgando
const PAR = [
  { papel: "bisavo" as Papel, x: 225, y: 660, w: 180, h: 228, torto: -4, oval: true },
  { papel: "avo" as Papel, x: 470, y: 632, w: 190, h: 240, torto: 3, oval: false },
  { papel: "pai" as Papel, x: 712, y: 668, w: 178, h: 224, torto: -2, oval: false },
];
const GARRAFA = [M.bebe - 0.06, M.bebe + 0.12, M.bebe + 0.3];
const CASAL = { x: 475, y: 1210, w: 390, h: 270 };
const cenaParede = (a: number) => {
  const rasga = ir(a, M.separa - 0.02, M.separa + 0.38, 0, 1, lin);
  const briga = a >= M.separa - 0.12 ? 1 : 0;
  return (
    <g>
      <Sala20 a={a} hora={0.62} chao={1800} janela={null} abajur={null} id="i1s3" />
      {PAR.map((r, i) => {
        const g = ir(a, GARRAFA[i], GARRAFA[i] + 0.3, 0, 1, sai);
        const ri = a >= GARRAFA[i] - 0.1;
        const bal = balanco(a, [GARRAFA[i]], 7, 2.2, 3);
        return (
          <g key={i} transform={`translate(${r.x} ${f1(r.y - 10 * bump(a, GARRAFA[i] + 0.05, 0.06, 0.3))})`} filter="url(#t2)">
            <Retrato20 a={a} id={`i1r3${i}`} papel={r.papel} w={r.w} h={r.h} torto={r.torto + bal} oval={r.oval} expr={ri ? "ri" : "feliz"} garrafa={g} />
          </g>
        );
      })}
      {/* bolhinhas "hic" saindo das garrafas */}
      {PAR.map((r, i) => {
        if (a < GARRAFA[i] + 0.3) return null;
        return [0, 1, 2].map((j) => {
          const t = fr((a - GARRAFA[i]) * 0.8 + j / 3);
          return <circle key={`${i}${j}`} cx={f1(r.x + 52 + 14 * Math.sin(t * 6 + j))} cy={f1(r.y - 20 - 120 * t)} r={f1(5 + 7 * t)} fill="#fffaf0" stroke={L} strokeWidth={2.4} opacity={0.9 * Math.sin(Math.PI * t)} />;
        });
      })}
      <g transform={`translate(${CASAL.x} ${CASAL.y}) rotate(${f1(1 + balanco(a, [M.separa], 5, 2, 3))})`} filter="url(#t2)">
        {/* prego + fio */}
        <path d={`M${-CASAL.w * 0.3} ${-CASAL.h / 2 + 6} L0 ${-CASAL.h / 2 - 40} L${CASAL.w * 0.3} ${-CASAL.h / 2 + 6}`} stroke={L} strokeWidth={3} fill="none" opacity={1 - rasga} />
        <circle cx={0} cy={-CASAL.h / 2 - 40} r={6} fill="#a58a5e" stroke={L} strokeWidth={2.4} />
        <RetratoCasal a={a} id="i1cas" w={CASAL.w} h={CASAL.h} rasga={rasga} briga={briga} />
      </g>
      <g transform="translate(475 1790)" filter="url(#t2)"><Sofa20 parte="fundo" w={660} /></g>
    </g>
  );
};
const camP3: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.45, 1.52, lin), ir(a, de, ate, 420, 500, io), 700];
const camP4: Plano["cam"] = (a, de, ate) => {
  const k = ir(a, de, de + 0.5, 0, 1, io);
  return [lerp(1.52, 1.68, k) + ir(a, de + 0.5, ate, 0, 0.05, lin), lerp(500, 480, k), lerp(700, 1215, k)];
};

// ================================================================== p5 — A TIA: ergue a Bíblia e BATE na mesa (golpe 1)
const TIA = { x: 335, y: 1268, s: 1.55 };
const VOC5 = { x: 785, y: 1288, s: 1.25 };
const MESA5 = { x: 540, y: 1165 };
const ERGUE = M.joga - 0.08;
const cenaTia = (a0: number) => {
  const a = congela(a0, [BATE], 4);
  // altura da Bíblia: 0 no peito, 1 em cima da cabeça, depois desce pra mesa no golpe
  const sobe = acao(a, ERGUE + 0.2, 0, 1, { prep: 0.2, dur: 0.16, recuo: 0.12, sobra: 0.08, assenta: 0.4 });
  const desce = a < BATE - 0.12 ? 0 : a < BATE ? Easing.in(Easing.quad)(c01((a - (BATE - 0.12)) / 0.12)) : 1;
  const apos = a >= BATE;
  const aponta = ir(a, BATE + 0.3, BATE + 0.5, 0, 1, sai);
  const lev = c01(sobe);
  // mãos da tia (coordenadas dela): antes de erguer, apoiadas na Bíblia em cima da mesa
  const yM = lerp(lerp(-62, -242, lev), -60, desce);
  const xM = lerp(lerp(64, 38, lev), 70, desce);
  const maoE: Pt = [-xM + 40 * (1 - lev) * (1 - desce), yM + 4 * Math.sin(a * 22) * lev * (1 - desce)];
  const maoD: Pt = aponta > 0 ? [lerp(xM, 124, aponta), lerp(yM, -150, aponta)] : [xM + 60 * (1 - lev) * (1 - desce), yM];
  // a Bíblia na cena: deitada na mesa → em pé por cima da cabeça → bate deitada na mesa
  const bcMesa: Pt = [TIA.x + 110, MESA5.y - 32];
  const bcAlto: Pt = [TIA.x, TIA.y - 318 * TIA.s];
  const bcEmPe: Pt = [lerp(bcMesa[0], bcAlto[0], lev), lerp(bcMesa[1], bcAlto[1], lev)];
  const bx = lerp(bcEmPe[0], bcMesa[0], desce), by = lerp(bcEmPe[1], bcMesa[1], desce);
  const deita = lerp(lerp(0.42, 1, lev), 0.42, desce);
  const sq = apos ? 1 - 0.18 * bump(a, BATE, 0.01, 0.25) : 1;
  const pula = bump(a, BATE + 0.02, 0.04, 0.45); // tudo na mesa pula
  const vocSusto = a >= BATE - 0.08;
  const vocAtencao = a >= M.alguem - 0.1;
  return (
    <g>
      <Sala20 a={a} hora={0.55} chao={1330} janela={[905, 640]} abajur={null} id="i1s5" />
      {/* quadros da parede ao fundo (a família olhando) */}
      {[{ p: "avo" as Papel, x: 210, y: 610 }, { p: "pai" as Papel, x: 560, y: 590 }].map((r, i) => (
        <g key={i} transform={`translate(${r.x} ${r.y})`} filter="url(#t2)">
          <Retrato20 a={a} id={`i1r5${i}`} papel={r.p} w={150} h={186} torto={(i ? 3 : -3) + balanco(a, [BATE], 6, 2.4)} expr={apos ? "surpresa" : "feliz"} />
        </g>
      ))}
      <g transform={`translate(${MESA5.x} ${MESA5.y})`} filter="url(#t2)"><MesaJantar parte="tampo" w={860} /></g>
      {/* você, do outro lado da mesa (direita) */}
      <g transform={`translate(${VOC5.x} ${f1(VOC5.y - 50 * pula)}) scale(${VOC5.s} ${f1(VOC5.s * resp(a, 1))})`} filter="url(#t2)">
        <OvelhaFam id="i1o5" papel="voce" expr={vocSusto ? "medo" : vocAtencao ? "surpresa" : "feliz"} reacao={vocSusto && a < BATE + 0.7} orelha={vocSusto ? 0.6 : 0}
          piscar={!vocAtencao && pisca(a, 2)} vira={-0.55} olhar={[-6, vocSusto ? -1 : 0]} incl={vocSusto ? 6 : 0}
          maoE={vocSusto ? [-100, -168] : [-70, -62]} maoD={vocSusto ? [96, -160] : [70, -62]} />
      </g>
      {/* a tia */}
      <g transform={`translate(${TIA.x} ${TIA.y}) scale(${TIA.s} ${f1(TIA.s * resp(a, 2))})`} filter="url(#t2)">
        <OvelhaFam id="i1o5t" papel="tia" expr="firme" vira={0.5} olhar={[6, -1]}
          incl={lerp(lerp(0, 7, lev), -10, desce)} maoE={maoE} maoD={maoD} piscar={!apos && pisca(a, 3)} />
      </g>
      {/* a Bíblia (por cima das mãos) */}
      <g transform={`translate(${f1(bx)} ${f1(by)}) rotate(${f1(lerp(lerp(2, -4, lev) + 3 * Math.sin(a * 20) * lev * (1 - desce), 2, desce))}) scale(${f1(1.05 * (2 - sq))} ${f1(1.05 * deita * sq)})`} filter="url(#t2)">
        <BibliaGrande4 w={250} h={170} fecha={0} />
      </g>
      {/* xícara que pula no golpe */}
      <g transform={`translate(${f1(640 + 10 * pula)} ${f1(MESA5.y - 22 - 90 * pula)}) rotate(${f1(-22 * pula)})`} filter="url(#t2)"><Xicara /></g>
      {/* risquinhos de impacto */}
      {apos && a < BATE + 0.35 && (
        <g stroke={L} strokeWidth={6} strokeLinecap="round" opacity={1 - c01((a - BATE) / 0.35)}>
          {[-150, -110, -60, 60, 110, 150].map((g, i) => {
            const r0 = 150 + 70 * c01((a - BATE) / 0.2);
            const rad = ((g - 90) * Math.PI) / 180;
            return <path key={i} d={`M${f1(bcMesa[0] + Math.cos(rad) * r0)} ${f1(bcMesa[1] + 10 + Math.sin(rad) * r0 * 0.6)} l${f1(Math.cos(rad) * 40)} ${f1(Math.sin(rad) * 24)}`} />;
          })}
        </g>
      )}
      <g transform={`translate(${MESA5.x} ${MESA5.y})`} filter="url(#t2)"><MesaJantar parte="frente" w={860} /></g>
    </g>
  );
};
const camP5: Plano["cam"] = (a, de, ate) => {
  const [dx, dy] = tremor(a, [BATE], 24, 0.45);
  const z = ir(a, de, BATE, 1.08, 1.2, io) + ir(a, BATE, ate, 0, 0.06, lin) + 0.04 * bump(a, BATE, 0.02, 0.3);
  return [z, 540 - dx / z, ir(a, de, BATE, 1010, 980, io) - dy / z];
};

// ================================================================== p6 — QUATRO GERAÇÕES EM SILHUETA acendendo em roxo
const GER: { papel: Papel; x: number; s: number; t: number }[] = [
  { papel: "bisavo", x: 185, s: 1.12, t: M.ate },
  { papel: "avo", x: 398, s: 1.1, t: M.terceira },
  { papel: "pai", x: 611, s: 1.08, t: M.quarta },
  { papel: "voce", x: 820, s: 1.04, t: M.geracao },
];
const PE6 = 1250;
const BRILHO_ROXO = "#9b6bd1";
const cenaGeracoes = (a: number) => {
  const acesas = GER.filter((g) => a >= g.t - 0.06).length;
  const kc = ir(a, GER[0].t, GER[3].t + 0.2, 0.1, 1, lin);
  const pts: Pt[] = curva(GER.map((g, i) => [g.x, PE6 - 150 + (i % 2) * 18] as Pt), 8);
  return (
    <g>
      <Sala20 a={a} hora={0} sombrio={0.85} chao={PE6} janela={null} abajur={null} id="i1s6" />
      <rect x={-400} y={-400} width={1880} height={2720} fill="#120c1c" opacity={0.35} />
      {GER.map((g, i) => {
        const k = c01((a - (g.t - 0.06)) / 0.22);
        if (k <= 0) return null;
        return <ellipse key={`b${i}`} cx={g.x} cy={PE6 - 150} rx={120 * (0.6 + 0.4 * sai(k))} ry={190} fill={BRILHO_ROXO} opacity={0.3 * k} filter="url(#bri2)" />;
      })}
      <Corrente20 pts={pts} k={kc} elo={28} brilho={acesas / 4} a={a} seed={3} />
      {GER.map((g, i) => {
        const k = c01((a - (g.t - 0.06)) / 0.22);
        const pulo = bump(a, g.t, 0.06, 0.35);
        const cor = mix3("#1d1726", "#6a4596", k);
        const voce = g.papel === "voce";
        const corpo = (
          <OvelhaFam id={`i1g${i}`} papel={g.papel} expr={voce && k > 0.5 ? "medo" : "firme"} reacao={voce && k > 0.5} orelha={voce && k > 0.5 ? 0.6 : 0}
            piscar={!voce && pisca(a, i)} vira={voce ? -0.3 : 0} olhar={voce ? [-5, 0] : [0, 0]} />
        );
        return (
          <g key={i} transform={`translate(${g.x} ${f1(PE6 - 30 * pulo)}) scale(${g.s} ${f1(g.s * resp(a, i))})`}>
            {voce && k > 0.5 ? <g filter="url(#t2)">{corpo}</g> : <Silhueta id={`i1sil${i}`} cor={cor}>{corpo}</Silhueta>}
            {!voce && <OlhosAcesos k={k} a={a} />}
          </g>
        );
      })}
      {/* números das gerações */}
      {GER.map((g, i) => {
        const k = pk(a, g.t, 0.3);
        if (k <= 0.001) return null;
        return (
          <g key={`n${i}`} transform={`translate(${g.x} ${PE6 - 430}) scale(${f1(k)})`}>
            <circle r={44} fill="#2b2433" stroke={L} strokeWidth={5} />
            <circle r={44} fill="none" stroke={BRILHO_ROXO} strokeWidth={4} opacity={0.9} />
            <text x={0} y={20} textAnchor="middle" fontFamily="Londrina Solid, sans-serif" fontSize={60} fill="#f2dcff">{i + 1}ª</text>
          </g>
        );
      })}
    </g>
  );
};
const camP6: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.06, 1.14, lin), ir(a, de, ate, 480, 600, io), 1020];

// ================================================================== p7–p10 — PÁGINA DE ÊXODO 20 em close
const TIRA = M.dos - 0.06; // o casco sai
const cenaPagina = (a: number) => {
  const tira = ir(a, TIRA, TIRA + 0.4, 0, 1, Easing.in(Easing.cubic));
  const maldicao = ir(a, M.ninguem - 0.1, M.ninguem + 0.3, 0, 1, sai) * (1 - 0.6 * ir(a, M.odeiam, M.odeiam + 0.3, 0, 1));
  const grifo = ir(a, M.odeiam - 0.04, M.odeiam + 0.3, 0, 1, lin);
  const miseri = ir(a, M.miseri - 0.04, M.miseri + 0.4, 0, 1, sai);
  const ouro = ir(a, M.mil - 0.06, M.mil + 0.5, 0, 1, sai);
  const amam = ir(a, M.amam - 0.06, M.amam + 0.35, 0, 1, lin);
  // braço da tia: cobre "DOS QUE ME ODEIAM" e sai pra baixo/direita
  const ombro: Pt = [1240 + 260 * tira, PAG.odeiam + 30 + 420 * tira];
  const casco: Pt = [285 + 660 * tira, PAG.odeiam - 26 + 440 * tira];
  const empurra = 6 * Math.sin(a * 3) * (1 - tira);
  return (
    <g>
      <PaginaEx20 a={a} maldicao={maldicao} grifo={grifo} miseri={miseri} ouro={ouro} amam={amam} />
      {tira < 1 && (
        <g filter="url(#t2)" transform={`translate(${f1(empurra)} 0)`}>
          <BracoTia ombro={ombro} casco={casco} r={70} />
        </g>
      )}
    </g>
  );
};
const camP7: Plano["cam"] = (a, de, ate) => {
  const k = ir(a, M.inteiro - 0.05, M.inteiro + 0.5, 0, 1, io);
  return [lerp(ir(a, de, M.inteiro, 1.9, 1.96, lin), 1.74, k), lerp(545, 580, k), lerp(505, 575, k)];
};
const camP8: Plano["cam"] = (a, de, ate) => {
  const k = ir(a, de, de + 0.45, 0, 1, io);
  return [lerp(1.74, 1.84, k) + ir(a, de + 0.45, ate, 0, 0.05, lin), lerp(580, 545, k), lerp(575, 530, k)];
};
const camP9: Plano["cam"] = (a, de, ate) => {
  const k = ir(a, de, M.depois + 0.3, 0, 1, io);
  return [lerp(1.89, 1.55, k) + ir(a, M.depois + 0.3, ate, 0, 0.05, lin), 545, lerp(530, 1290, k)];
};
const camP10: Plano["cam"] = (a, de, ate) => {
  const k = ir(a, de, de + 0.5, 0, 1, io);
  return [lerp(1.6, 1.7, k) + ir(a, de + 0.5, ate, 0, 0.05, lin), 545, lerp(1290, 1330, k)];
};

// ================================================================== p11 — BALANÇA: quatro contra mil (GOLPE PRINCIPAL)
const BAL = { x: 470, y: 1450, s: 1.1, L: 230 };
const cenaBalanca = (a0: number) => {
  const a = congela(a0, [DESPENCA], 5);
  const kPilha = ir(a, M.contra - 0.05, M.contra + 0.3, 0, 1, lin);
  // ângulo (graus): positivo = lado direito desce. 4 escuras sozinhas puxam a esquerda; a pilha equilibra; "mil" despenca
  const angPilha = lerp(-14, -4, kPilha);
  const ang = a < DESPENCA - 0.18 ? angPilha + 1.5 * Math.sin(a * 5) : acao(a, DESPENCA - 0.02, angPilha, 24, { prep: 0.16, dur: 0.1, recuo: 0.12, sobra: 0.14, assenta: 0.5 });
  const voa = c01((a - DESPENCA) / 0.5);
  const salto = a >= DESPENCA ? Math.sin(Math.PI * c01((a - DESPENCA) / 0.45)) : 0;
  const pop4 = (i: number) => mola(a, M.quatro - 0.08 + i * 0.07, 0.3, 2.4);
  const kLuz = ir(a, M.contra, DESPENCA + 0.3, 0, 1, sai);
  const esq = (
    <g>
      {[-75, -25, 25, 75].map((x, i) => {
        const k = pop4(i);
        if (k <= 0.001) return null;
        return (
          <g key={i} transform={`translate(${x} ${f1(-60 * salto * (0.7 + 0.3 * (i % 2)))}) rotate(${f1(salto * (i % 2 ? 14 : -14))}) scale(${f1(0.27 * k)})`}>
            <Silhueta id={`i1bal${i}`} cor="#2b2433"><OvelhaFam id={`i1b${i}`} papel={(["bisavo", "avo", "pai", "voce"] as Papel[])[i]} expr="firme" /></Silhueta>
            <OlhosAcesos k={1} a={a + i} />
          </g>
        );
      })}
    </g>
  );
  const dir = <PilhaDourada a={a} k={kPilha} pula={voa > 0 && voa < 1 ? 1 - voa : 0} />;
  const piv: Pt = [BAL.x, BAL.y - 520 * BAL.s];
  const r = (ang * Math.PI) / 180;
  const pD: Pt = [piv[0] + BAL.L * BAL.s * Math.cos(r), piv[1] + BAL.L * BAL.s * Math.sin(r) + 190 * BAL.s];
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#f6edd8" />
      {/* raios suaves do lado dos mil */}
      <ellipse cx={pD[0]} cy={pD[1] - 120} rx={340 * (0.5 + 0.5 * kLuz)} ry={300 * (0.5 + 0.5 * kLuz)} fill="#ffd970" opacity={0.55 * kLuz} filter="url(#bri2)" />
      <g opacity={0.35 * kLuz} transform={`translate(${f1(pD[0])} ${f1(pD[1] - 120)}) rotate(${f1(a * 10)})`}>
        {Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M0 -110 L-26 -420 L26 -420 Z" fill="#ffe7a3" />)}
      </g>
      {/* chão */}
      <path d={`M-400 ${BAL.y} L1480 ${BAL.y} L1480 2400 L-400 2400 Z`} fill="#eadfc6" />
      <path d={`M-400 ${BAL.y} L1480 ${BAL.y}`} stroke={L} strokeWidth={4} opacity={0.5} />
      <g transform={`translate(${BAL.x} ${BAL.y}) scale(${BAL.s})`} filter="url(#t2)">
        <Balanca ang={ang} L={BAL.L} esq={esq} dir={dir} />
      </g>
      {/* risquinhos do baque no prato dos mil */}
      {a >= DESPENCA && a < DESPENCA + 0.4 && (
        <g stroke={L} strokeWidth={6} strokeLinecap="round" opacity={1 - c01((a - DESPENCA) / 0.4)}>
          {[-160, -125, -55, 55, 125, 160].map((g, i) => {
            const r0 = 175 + 60 * c01((a - DESPENCA) / 0.2);
            const rad = ((g - 90) * Math.PI) / 180;
            return <path key={i} d={`M${f1(pD[0] + Math.cos(rad) * r0)} ${f1(pD[1] + Math.sin(rad) * r0 * 0.5)} l${f1(Math.cos(rad) * 40)} ${f1(Math.sin(rad) * 22)}`} />;
          })}
        </g>
      )}
    </g>
  );
};
const camP11: Plano["cam"] = (a, de, ate) => {
  const [dx, dy] = tremor(a, [DESPENCA], 26, 0.5);
  const z = ir(a, de, DESPENCA, 1.03, 1.1, lin) + 0.05 * bump(a, DESPENCA, 0.02, 0.35);
  return [z, 520 - dx / z, 1000 - dy / z];
};
const hudBalanca = (a: number) => (
  <g>
    <Hud20 a={a} />
    <Placar4x1000 a={a} t4={M.quatro - 0.04} tx={M.contra - 0.04} t1000={DESPENCA - 0.04} x={500} y={540} />
  </g>
);

// ================================================================== PLANOS
export const PLANOS_ITEM1: Plano[] = [
  // p1 — "Um: o versículo…" (elo 1 acende sozinho em "Um:"); a Bíblia abre soltando fumaça roxa
  { de: S1, xfade: 0.22, cam: camP1, cena: cenaSala, hud },
  // p2 — "…que assusta." fantasminha BOO; a ovelha mergulha atrás do sofá (câmera entra no sofá)
  { de: S2, flash: false, cam: camP2, cena: cenaSala, hud },
  // p3 — "Na tua família todo mundo bebe?" garrafinhas nos retratos
  { de: S3, xfade: 0.22, cam: camP3, cena: cenaParede, hud },
  // p4 — "Todo mundo se separa?" (câmera desce) a foto de casamento rasga
  { de: S4, flash: false, cam: camP4, cena: cenaParede, hud },
  // p5 — "Aí alguém joga Êxodo vinte na tua cara:" a tia BATE a Bíblia na mesa (golpe) + ÊX 20:5
  { de: S5, xfade: 0.22, cam: camP5, cena: cenaTia, hud: (a) => <><Hud20 a={a} /><CarimboRef a={a} de={M.exodo} txt="ÊX 20:5" x={600} y={560} rot={-7} s={1.15} id="i1c5" /></> },
  // p6 — "até a terceira e quarta geração." 4 silhuetas acendem em roxo, 1-2-3-4
  { de: S6, xfade: 0.2, cam: camP6, cena: cenaGeracoes, hud },
  // p7 — "Só que ninguém lê inteiro." página em close; casco da tia tampa a 2ª metade
  { de: S7, xfade: 0.22, cam: camP7, cena: cenaPagina, hud },
  // p8 — "É dos que odeiam a Deus." o casco sai; grifo vermelho em DOS QUE ME ODEIAM
  { de: S8, flash: false, cam: camP8, cena: cenaPagina, hud },
  // p9 — "E logo depois: misericórdia…" desce pro v. 6 + ÊX 20:6
  { de: S9, flash: false, cam: camP9, cena: cenaPagina, hud: (a) => <><Hud20 a={a} /><CarimboRef a={a} de={M.depois} txt="ÊX 20:6" x={600} y={490} rot={-7} s={1.15} id="i1c9" /></> },
  // p10 — "…até mil gerações dos que amam ele." ATÉ MIL GERAÇÕES em luz dourada
  { de: S10, flash: false, cam: camP10, cena: cenaPagina, hud: (a) => <><Hud20 a={a} /><CarimboRef a={a} de={M.depois} txt="ÊX 20:6" x={600} y={490} rot={-7} s={1.15} id="i1c10" /></> },
  // p11 — "Quatro contra mil." a balança despenca pro lado dos mil (GOLPE PRINCIPAL)
  { de: S11, xfade: 0.22, cam: camP11, cena: cenaBalanca, hud: hudBalanca },
];
/** fim do módulo (o CTA pronto começa aqui) */
export const FIM_ITEM1 = FIM;

export const SFX_ITEM1: { t: number; sfx: string; forca?: number }[] = [
  { t: M.um, sfx: "pop", forca: 0.45 },
  { t: M.vers + 0.02, sfx: "whoosh", forca: 0.6 },
  { t: MERG0 + 0.05, sfx: "pop", forca: 0.6 },
  { t: GARRAFA[1], sfx: "pop", forca: 0.5 },
  { t: M.separa, sfx: "papel", forca: 0.75 },
  { t: ERGUE + 0.1, sfx: "whoosh", forca: 0.45 },
  { t: M.exodo, sfx: "carimbo", forca: 0.7 },
  { t: BATE, sfx: "baque", forca: 1 },
  { t: M.terceira, sfx: "tum", forca: 0.45 },
  { t: M.geracao, sfx: "tum", forca: 0.6 },
  { t: TIRA, sfx: "papel", forca: 0.5 },
  { t: M.depois, sfx: "carimbo", forca: 0.65 },
  { t: M.mil, sfx: "brilho", forca: 0.8 },
  { t: M.contra, sfx: "pop", forca: 0.5 },
  { t: DESPENCA, sfx: "baque", forca: 1 },
];
