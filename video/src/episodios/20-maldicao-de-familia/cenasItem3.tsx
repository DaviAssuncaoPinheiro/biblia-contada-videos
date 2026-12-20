// Ep. 20 — MÓDULO ITEM 3 (I3a–I3e): "Três: quem quebrou." Josias (2 Rs 22–23).
// Faixa: T.I3a − 0,12 → T.M1 − 0,12 (≈ 85,03 → 104,88 s). ids SVG com prefixo "i3". Tudo ancorado na fala (w/T).
// Cor: corrente roxo-escura rachando em luz dourada → sala do trono (areia e ouro) → templo dourado (OURO_ANTIGO) com poeira na luz
//      → o canto dos altares do avô (véu vermelho-escuro que some quando o altar cai) → Josias de pé na luz dourada; os reis antigos em silhueta à ESQUERDA.
//   p1  "Três: quem quebrou."            o elo 3 do HUD acende sozinho; na cena, um elo grande da corrente racha em luz dourada e em "quebrou" parte (golpe do I3a)
//   p2  "O filho de Amom, Josias,"       sala do trono: o menino olha o trono enorme; em "Josias" pula e senta (pés balançando no ar); etiqueta JOSIAS
//   p3  "virou rei com oito anos."       close: a coroa cai do alto em "rei", grande demais, escorrega pros olhos (gag); em "oito" ele empurra pra cima (8 ANOS);
//                                        2 RS 22; a coroa escorrega de novo
//   p4  "Acharam um livro esquecido no templo." canto do templo: Hilquias segura o rolo empoeirado e em "esquecido" sopra a poeira (nuvem de pó no raio de luz);
//                                        o rolo brilha; em "templo" a câmera abre e mostra o templo dourado
//   p5  "Leram pra ele."                 sala do trono: Safã desenrola o rolo comprido até o chão; Josias ADULTO no trono arregala os olhos em "ele"
//   p6  "Ele rasgou a roupa."            close: as mãos vão à gola e em "rasgou" a túnica rasga (golpe: tremor curto); lágrima
//   p7  "E derrubou os altares"          Josias empurra o altar do ídolo de pedra (o mesmo do item 2) e ele desaba (GOLPE PRINCIPAL: tremor + hit-stop, entulho, a cabeça rola);
//                                        o véu escuro sai, a luz dourada entra; em "altares" mais dois altarzinhos caem em dominó
//   p7b "que o avô tinha construído."    (mesma cena) a câmera sobe pro retrato do avô Manassés, que entorta em "avô"; Josias bate as mãos tirando o pó em "construído"
//   p8  "A Bíblia diz:"                  Josias de pé no raio dourado, coroa reta (brilho), o rolo abre na mão em "Bíblia"
//   p9  "nenhum rei antes dele foi igual." a câmera abre: uma fila de reis antigos menores, em silhueta, à esquerda; 2 RS 23:25 em "igual"
import { React, Easing, T, w, ir, pk, L, Etiqueta } from "./comum";
import type { Plano, Cam } from "./comum";
import { tremor, congela, arco, amassa, balanco } from "../../estilo/dinamica";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Letreiro9, CarimboRef } from "../../curtos/09-portas/elenco_portas";
import { Glow } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import { Hud20, Corrente20 } from "./elenco20";
import { Trono, Sentado, DESCE_SENTADO } from "../19-deus-fala-por-sonho/elenco_item3";
import { IdoloPedra, AltarPedra, MANASSES2 } from "./elenco_item2";
import {
  JOSIAS_MENINO, JOSIAS2, HILQUIAS2, SAFA2, REIS_ANTIGOS, CoroaGrande, Estrelinha, Peitoral, RoloVelho, RoloAberto, Rasgo,
  SalaTrono, FundoTemplo, NuvemPo, RetratoRei, Silhueta, Entulho, Lasca, hs3,
} from "./elenco_item3";

type Pre = Omit<Pessoa2Props, "id">;
type Pt = [number, number];
type CamF = (a: number, de: number, ate: number) => Cam;
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const f1 = (n: number) => n.toFixed(1);
const mixN = (x: number, y: number, t: number) => x + (y - x) * t;
const sai = Easing.out(Easing.cubic);
const volta = Easing.out(Easing.back(1.7));
const cai = Easing.in(Easing.quad);
const lin = (x: number) => x;
const fr = (t: number) => Math.round(t * 30);
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.06, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - sai((a - t) / dn));
/** respiração (escala vertical) */
const resp = (a: number, k = 0) => 1 + 0.008 * Math.sin(a * 2.4 + k);

// ------------------------------------------------------------------ marcas na fala
const M = {
  tres: w("I3a", "Três"), quem: w("I3a", "quem"), quebrou: w("I3a", "quebrou"),
  filho: w("I3b", "filho"), amom: w("I3b", "Amom"), josias: w("I3b", "Josias"), virou: w("I3b", "virou"), rei: w("I3b", "rei"), oito: w("I3b", "oito"), anos: w("I3b", "anos"),
  acharam: w("I3c", "Acharam"), livro: w("I3c", "livro"), esquecido: w("I3c", "esquecido"), templo: w("I3c", "templo"),
  leram: w("I3c", "Leram"), ele: w("I3c", "ele", 1), ele2: w("I3c", "Ele", 2), rasgou: w("I3c", "rasgou"), roupa: w("I3c", "roupa"),
  derrubou: w("I3d", "derrubou"), altares: w("I3d", "altares"), avo: w("I3d", "avô"), construido: w("I3d", "construído"),
  biblia: w("I3e", "Bíblia"), diz: w("I3e", "diz"), nenhum: w("I3e", "nenhum"), reiE: w("I3e", "rei"), antes: w("I3e", "antes"), dele: w("I3e", "dele"), igual: w("I3e", "igual"),
};
// inícios dos planos
const P1 = T.I3a - 0.12, P2 = T.I3b - 0.12, P3 = M.virou - 0.1, P4 = T.I3c - 0.12, P5 = M.leram - 0.12, P6 = M.ele2 - 0.1,
  P7 = T.I3d - 0.12, P7B = M.avo - 0.22, P8 = T.I3e - 0.12, P9 = M.nenhum - 0.14;
const FIM = T.M1 - 0.12;
/** golpes */
const QUEBRA = M.quebrou + 0.02, RASGA = M.rasgou + 0.04, EMPURRA = M.derrubou + 0.02, IMPACTO = M.derrubou + 0.42;
const XF = 0.24;

const at = (x: number, y: number, s: number, el: React.ReactNode, rot = 0, sy = 1) =>
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)} ${(s * sy).toFixed(3)})`}>{el}</g>;
/** Pessoa2 de pé (pés em x,y); `extra` nas coordenadas da Pessoa2 */
const Ps = (x: number, y: number, s: number, id: string, p: Pre, extra?: React.ReactNode, rot = 0, sy = 1) => at(x, y, s, <><Pessoa2 {...p} id={id} />{extra}</>, rot, sy);
/** Pessoa2 sentada (pés em x,y), opcionalmente no trono do rei (mesma escala); `extra` nas coordenadas da Pessoa2 */
const Sent = (x: number, y: number, s: number, id: string, p: Pre, o: { trono?: boolean; extra?: React.ReactNode; sy?: number } = {}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s)} ${(s * (o.sy ?? 1)).toFixed(3)})`}>
    {o.trono && <Trono parte="fundo" rei />}
    <Sentado id={id} p={p} />
    {o.trono && <Trono parte="frente" rei />}
    <g transform={`translate(0 ${f1(DESCE_SENTADO)})`}>{o.extra}</g>
  </g>
);
const hud = (a: number) => <Hud20 a={a} />;

// ================================================================== p1 — o elo que racha ("Três: quem quebrou.")
const CH = { p0: [-228, 842] as Pt, p1: [1172, 1222] as Pt, q: 0.5484, elo: 120 };
const PQ: Pt = [CH.p0[0] + (CH.p1[0] - CH.p0[0]) * CH.q, CH.p0[1] + (CH.p1[1] - CH.p0[1]) * CH.q];
const ANG = (Math.atan2(CH.p1[1] - CH.p0[1], CH.p1[0] - CH.p0[0]) * 180) / Math.PI;
const racha = (a: number) => 0.45 * ir(a, M.tres + 0.15, M.tres + 0.55, 0, 1, sai) + 0.3 * ir(a, M.quem - 0.04, M.quem + 0.2, 0, 1, sai) + 0.25 * ir(a, QUEBRA - 0.1, QUEBRA, 0, 1, sai);
const abreElo = (a: number) => ir(a, QUEBRA, QUEBRA + 0.75, 0, 1, sai);
const cenaCorrente = (a: number) => {
  const rk = racha(a), ab = abreElo(a);
  const luz = Math.max(rk * 0.5, ab);
  const rot = ANG + 3 * Math.sin(a * 3 + 8 * 0.7);
  const fl = bump(a, QUEBRA, 0.03, 0.5);
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#2c2040" />
      <Glow id="i3c1a" cx={1120} cy={900} rx={900} ry={1100} cor="#d9a441" op={0.22 + 0.4 * ab} miolo={0.15} />
      <Glow id="i3c1b" cx={-120} cy={1300} rx={700} ry={900} cor="#140c22" op={0.6} miolo={0.3} />
      {/* raios dourados saindo da fresta */}
      {luz > 0.02 && (
        <g transform={`translate(${f1(PQ[0])} ${f1(PQ[1])}) rotate(${f1(a * 10)})`} opacity={f1(0.32 * luz + 0.3 * fl)}>
          {Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d={`M-14 0 L14 0 L${f1(60 + 40 * ab)} ${f1(-700 * (0.4 + 0.6 * luz))} L${f1(-60 - 40 * ab)} ${f1(-700 * (0.4 + 0.6 * luz))} Z`} fill="#ffe7a0" />)}
        </g>
      )}
      <Glow id="i3c1c" cx={PQ[0]} cy={PQ[1]} rx={160 + 260 * luz + 120 * fl} cor="#ffe08a" op={0.25 + 0.6 * luz} miolo={0.25} />
      <g filter="url(#t2)">
        <Corrente20 pts={[CH.p0, CH.p1]} elo={CH.elo} quebra={CH.q} abre={ab} brilho={0.85 * (1 - ab)} a={a} seed={3} />
      </g>
      {/* a rachadura no elo (luz vazando) até ele partir */}
      {rk > 0.01 && ab < 0.12 && (
        <g transform={`translate(${f1(PQ[0])} ${f1(PQ[1])}) rotate(${f1(rot)})`}>
          <ellipse rx={90} ry={70} fill="#ffd970" opacity={0.45 * rk} filter="url(#bri2)" />
          {["M2 -62 L16 -50 L4 -40 L18 -24", "M-6 24 L10 36 L-4 46 L12 62"].map((d, i) => (
            <g key={i}>
              <path d={d} stroke={L} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="80" strokeDashoffset={f1(80 * (1 - rk))} />
              <path d={d} stroke="#fff1a8" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="80" strokeDashoffset={f1(80 * (1 - rk))} />
            </g>
          ))}
        </g>
      )}
      {/* faíscas na quebra */}
      {a >= QUEBRA && a < QUEBRA + 0.9 && Array.from({ length: 7 }, (_, i) => {
        const g = -150 + (i / 6) * 120 + (hs3(i, 2) - 0.5) * 20;
        const d = 260 * (0.6 + 0.4 * hs3(i, 3));
        const tgt: Pt = [PQ[0] + Math.cos((g * Math.PI) / 180) * d, PQ[1] + Math.sin((g * Math.PI) / 180) * d + 120];
        const [x, y] = arco(a, QUEBRA, QUEBRA + 0.9, PQ, tgt, 120, sai);
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a * 300 + i * 40)})`} opacity={f1(1 - c01((a - QUEBRA - 0.5) / 0.4))}><Estrelinha r={12 + 6 * hs3(i, 4)} /></g>;
      })}
    </g>
  );
};
const camCorrente: CamF = (a, de, ate) => {
  const [tx, ty] = tremor(a, [QUEBRA], 10, 0.35);
  return [ir(a, de, ate, 1.0, 1.16, lin) + 0.05 * bump(a, QUEBRA, 0.04, 0.4), 540 + tx, 1010 + ty];
};

// ================================================================== p2–p3 — o menino no trono enorme
const TR = { x: 540, chao: 1250, s: 1.4 };
const SC = 0.875;
/** pés do menino sentado (balançando no ar) */
const FY = TR.chao - 80;
const EM_PE: Pt = [250, TR.chao + 34];
const PULO = M.josias + 0.02, POUSA = PULO + 0.36;
const TC = M.rei + 0.02, TS1 = TC + 0.2, TL1 = M.oito - 0.1, TS2 = M.anos + 0.5;
/** posição y da base da coroa (coordenadas da Pessoa2) */
const coroaY = (a: number) => {
  if (a < TC) return mixN(-760, -330, cai(c01((a - (TC - 0.32)) / 0.32)));
  if (a < TS1) return -330 + 10 * Math.sin(Math.PI * c01((a - TC) / 0.12));
  if (a < TL1) return mixN(-330, -276, volta(c01((a - TS1) / 0.2)));
  if (a < TS2) return mixN(-276, -336, sai(c01((a - TL1) / 0.2)));
  return mixN(-336, -276, volta(c01((a - TS2) / 0.2)));
};
const cenaTronoMenino = (a: number) => {
  const sentou = a >= POUSA;
  const coroa = a >= TC - 0.34;
  const cy = coroaY(a);
  const tapado = cy > -300;
  const ergue = ir(a, TL1, TL1 + 0.18, 0, 1, sai) * (1 - ir(a, TS2 - 0.35, TS2 - 0.1, 0, 1, sai));
  const tortoC = a < TS1 ? 0 : a < TL1 ? 9 * sai(c01((a - TS1) / 0.2)) : a < TS2 ? 9 * (1 - sai(c01((a - TL1) / 0.2))) : -8 * sai(c01((a - TS2) / 0.2));
  const [ssx, ssy] = amassa(a, [POUSA], 0.18, 0.34);
  let menino: React.ReactNode;
  if (!sentou) {
    if (a < PULO) {
      // em pé ao pé do trono, olhando pra cima; agacha antes do pulo
      const ag = bump(a, PULO - 0.02, 0.16, 0.05);
      const sorri = a > PULO - 0.25;
      menino = Ps(EM_PE[0], EM_PE[1], SC, "i3jm", {
        ...JOSIAS_MENINO, expr: sorri ? "sorri" : "espanto", vira: 0.55, incl: -8 + 4 * ag, piscar: !sorri && pisca(a, 3),
        maoE: [-70, -128 + 20 * ag], maoD: [70, -128 + 20 * ag],
      }, undefined, 0, (1 - 0.14 * ag) * resp(a));
    } else {
      const [x, y, ang] = arco(a, PULO, POUSA, EM_PE, [TR.x, FY], 190, Easing.inOut(Easing.quad));
      menino = Ps(x, y, SC, "i3jm", { ...JOSIAS_MENINO, expr: "sorri", vira: 0.3, maoE: [-100, -270], maoD: [100, -270] }, undefined, (ang + 40) * 0.15, 1.06);
    }
  }
  const sexpr: Pre["expr"] = !coroa ? "sorri" : a < TS1 ? "sorri" : a < TL1 ? "espanto" : a < TS2 ? "sorri" : "firme";
  const maos = { maoE: [mixN(-64, -84, ergue), mixN(-176, -336, ergue)] as Pt, maoD: [mixN(64, 84, ergue), mixN(-176, -336, ergue)] as Pt };
  const incl = tapado ? -4 : 3 * Math.sin(a * 1.6);
  return (
    <g>
      <SalaTrono a={a} id="i3st" chao={TR.chao} cx={TR.x} />
      <g filter="url(#t2)">
        <g transform={`translate(${TR.x} ${TR.chao}) scale(${TR.s})`}><Trono parte="fundo" rei /></g>
        {sentou && (
          <g transform={`translate(${TR.x} ${FY}) scale(${f1(ssx)} ${f1(ssy * resp(a))}) translate(${-TR.x} ${-FY})`}>
            {Sent(TR.x, FY, SC, "i3jms", { ...JOSIAS_MENINO, expr: sexpr, incl, piscar: !tapado && pisca(a, 5), ...maos }, {
              extra: coroa ? (
                <g transform={`rotate(${incl} 0 -246) translate(0 ${f1(cy)}) rotate(${f1(tortoC)})`}>
                  <CoroaGrande brilho={bump(a, TC, 0.05, 0.5)} />
                </g>
              ) : null,
            })}
          </g>
        )}
        <g transform={`translate(${TR.x} ${TR.chao}) scale(${TR.s})`}><Trono parte="frente" rei /></g>
        {menino}
      </g>
      {/* risquinhos de susto quando a coroa tapa os olhos */}
      {tapado && a < TL1 && (
        <g transform={`translate(${TR.x} ${FY}) scale(${SC})`} stroke={L} strokeWidth={6} strokeLinecap="round" opacity={c01((a - TS1) / 0.1)}>
          <path d="M-100 -330 l-26 -14 M-104 -296 l-30 0 M100 -330 l26 -14 M104 -296 l30 0" />
        </g>
      )}
    </g>
  );
};
const camTronoLargo: CamF = (a, de, ate) => [ir(a, de, ate, 1.2, 1.27, lin), 480, 1010];
const camTronoPerto: CamF = (a, de, ate) => [ir(a, de, ate, 2.1, 2.2, lin), 540, ir(a, de, ate, 995, 1005, lin)];

// ================================================================== p4 — o rolo esquecido no templo
const TP4 = { chao: 1300, hil: { x: 590, s: 1.25 }, nicho: [220, 1090] as Pt };
const SOPRO = M.esquecido + 0.04;
const ROLO_L: Pt = [-122, -246];
const cenaRoloTemplo = (a: number) => {
  const H = TP4.hil;
  const sobe = ir(a, M.livro - 0.1, M.livro + 0.25, 0, 1, sai);
  const sopra = bump(a, SOPRO, 0.08, 0.5);
  const limpo = ir(a, SOPRO, SOPRO + 0.3, 0, 1, sai);
  const ry = ROLO_L[1] - 14 * sobe;
  const rolo: Pt = [H.x + ROLO_L[0] * H.s, TP4.chao + ry * H.s];
  const expr: Pre["expr"] = a < M.livro - 0.08 ? "calmo" : a < SOPRO - 0.1 ? "espanto" : a < SOPRO + 0.45 ? "clama" : "sorri";
  return (
    <g>
      <FundoTemplo a={a} id="i3t4" chao={TP4.chao} colunas={[880, -60]} nicho={TP4.nicho} raio={{ x0: 560, x1: 760, xb0: 200, xb1: 640 }} luz={1} />
      <g filter="url(#t2)">
        {Ps(H.x, TP4.chao, H.s, "i3hq", {
          ...HILQUIAS2, expr, vira: -0.5, incl: -5 - 3 * sopra, piscar: expr === "calmo" && pisca(a, 2), boca: expr === "clama" ? 0.6 : undefined,
          maoE: [ROLO_L[0] - 60, ry], maoD: [ROLO_L[0] + 58, ry + 8],
        }, <><Peitoral /><g transform={`translate(${ROLO_L[0]} ${f1(ry)}) scale(0.8)`}><RoloVelho poeira={1 - limpo} brilho={limpo * (0.7 + 0.15 * Math.sin(a * 5))} /></g></>, 0, resp(a))}
      </g>
      {/* o sopro: risquinhos da boca até o rolo */}
      {sopra > 0.05 && (
        <g transform={`translate(${f1(H.x - 40 * H.s)} ${f1(TP4.chao - 268 * H.s)})`} stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" opacity={f1(sopra)}>
          {[-18, 0, 18].map((dy, i) => <path key={i} d={`M${f1(-10 - 30 * sopra)} ${dy} l-36 ${dy * 0.3}`} />)}
        </g>
      )}
      <NuvemPo a={a} t={SOPRO} x={rolo[0] - 30} y={rolo[1]} dir={195} abre={60} dist={330} r={34} n={15} dur={1.3} cor="#d9c8a6" seed={4} />
      <NuvemPo a={a} t={SOPRO + 0.06} x={rolo[0] - 10} y={rolo[1] - 10} dir={230} abre={50} dist={220} r={22} n={8} dur={1.1} cor="#e8dcc0" seed={9} />
    </g>
  );
};
const camRoloTemplo: CamF = (a, de, ate) => {
  const abre = ir(a, M.templo - 0.1, M.templo + 0.7, 0, 1, Easing.inOut(Easing.cubic));
  return [mixN(ir(a, de, M.templo, 1.7, 1.82, lin), 1.3, abre), mixN(470, 500, abre), mixN(1000, 1060, abre)];
};

// ================================================================== p5–p6 — Safã lê pro rei; o rei rasga a roupa
const TP5 = { chao: 1250, jos: { x: 360, s: 1.12 }, saf: { x: 770, s: 1.08 } };
const SAF_MAO = -206;
const cenaLeitura = (a: number) => {
  const J = TP5.jos, S = TP5.saf;
  const desce = a < M.leram - 0.05 ? 0.12 : mixN(0.12, 1, Math.min(1.04, volta(c01((a - (M.leram - 0.05)) / 0.4))));
  const lendo = a >= M.leram - 0.05 && a < M.ele2;
  const susto = ir(a, M.ele - 0.12, M.ele + 0.12, 0, 1, sai);
  // o rasgo (p6)
  const pega = ir(a, RASGA - 0.34, RASGA - 0.12, 0, 1, sai);
  const puxa = a < RASGA ? 0 : Math.min(1.08, volta(c01((a - RASGA) / 0.14)));
  const rk = ir(a, RASGA, RASGA + 0.16, 0, 1, sai);
  const chora = a >= RASGA - 0.06;
  let maoE: Pt = [mixN(-62, -72, susto), mixN(-170, -192, susto)], maoD: Pt = [mixN(62, 72, susto), mixN(-170, -192, susto)];
  if (pega > 0) { maoE = [mixN(maoE[0], -24, pega), mixN(maoE[1], -232, pega)]; maoD = [mixN(maoD[0], 24, pega), mixN(maoD[1], -232, pega)]; }
  if (puxa > 0) { maoE = [mixN(-24, -100, puxa), mixN(-232, -200, puxa)]; maoD = [mixN(24, 100, puxa), mixN(-232, -200, puxa)]; }
  const exprJ: Pre["expr"] = chora ? "chora" : susto > 0.4 ? "espanto" : "calmo";
  const incl = chora ? -6 * sai(c01((a - RASGA) / 0.3)) : 2 * Math.sin(a * 1.4);
  const sacode = a >= RASGA && a < RASGA + 0.3 ? 4 * Math.sin((a - RASGA) * 70) * (1 - (a - RASGA) / 0.3) : 0;
  return (
    <g>
      <SalaTrono a={a} id="i3st5" chao={TP5.chao} cx={J.x} />
      <g filter="url(#t2)">
        {Sent(J.x + sacode, TP5.chao, J.s, "i3jr", {
          ...JOSIAS2, expr: exprJ, incl, lagrima: chora ? 0.5 * c01((a - RASGA - 0.15) / 0.5) : 0, piscar: exprJ === "calmo" && pisca(a, 4), maoE, maoD,
        }, { trono: true, sy: resp(a, 1), extra: <Rasgo k={rk} /> })}
        {Ps(S.x, TP5.chao, S.s, "i3sf", {
          ...SAFA2, expr: lendo ? "fala" : "calmo", boca: lendo ? Math.abs(Math.sin(a * 13)) : undefined, vira: -0.5, incl: -3 + 2 * Math.sin(a * 2),
          piscar: pisca(a, 1), maoE: [-58, SAF_MAO], maoD: [42, SAF_MAO],
        }, <g transform={`translate(-8 ${SAF_MAO})`}><RoloAberto desce={desce} w={100} comp={188} brilho={0.55 + 0.1 * Math.sin(a * 4)} /></g>, 0, resp(a, 2))}
      </g>
      {/* riscos do rasgo */}
      {a >= RASGA && a < RASGA + 0.3 && (
        <g transform={`translate(${f1(J.x)} ${f1(TP5.chao + (DESCE_SENTADO - 210) * J.s)})`} stroke={L} strokeWidth={6} strokeLinecap="round" opacity={f1(1 - (a - RASGA) / 0.3)}>
          {[-150, -120, -60, -30].map((g, i) => {
            const r = (g * Math.PI) / 180, d0 = 70 + 40 * sai(c01((a - RASGA) / 0.2));
            return <path key={i} d={`M${f1(Math.cos(r) * d0)} ${f1(Math.sin(r) * d0)} l${f1(Math.cos(r) * 40)} ${f1(Math.sin(r) * 40)}`} />;
          })}
        </g>
      )}
    </g>
  );
};
const camLeitura: CamF = (a, de, ate) => [ir(a, de, ate, 1.36, 1.42, lin), 565, 1040];
const camRasga: CamF = (a, de, ate) => {
  const [tx, ty] = tremor(a, [RASGA], 9, 0.3);
  return [ir(a, de, ate, 1.85, 1.95, lin), 380 + tx, 975 + ty];
};

// ================================================================== p7 — derruba os altares do avô
const TP7 = { chao: 1250, fundo: 1150, jos: { x: 700, s: 1.08 }, altar: { x: 500, s: 1.3 }, idolo: 1.35, retrato: [250, 690] as Pt };
const PIVO: Pt = [TP7.altar.x - 124 * TP7.altar.s, TP7.chao];
const ENTULHO: Pt = [190, TP7.chao + 6];
const DOMINO = [
  { x: 105, t: M.altares - 0.1, s: 0.62 },
  { x: 245, t: M.altares + 0.12, s: 0.7 },
];
const tomba = (a: number, t0: number, t1: number) => (a < t0 ? 0 : -90 * cai(c01((a - t0) / (t1 - t0))));
/** um altar com ídolo em cima (base no centro do altar) */
const AltarIdolo: React.FC<{ a: number; s: number; si: number; aura?: number }> = ({ a, s, si, aura = 0 }) => (
  <g>
    {aura > 0.01 && <ellipse cx={0} cy={-118 * s - 120 * si} rx={170 * si} ry={170 * si} fill="#9b6bd1" opacity={aura * (0.32 + 0.06 * Math.sin(a * 5))} filter="url(#bri2)" />}
    <g transform={`scale(${s})`}><AltarPedra a={a} fogo={0} /></g>
    <g transform={`translate(0 ${f1(-118 * s + 4)}) scale(${si})`}><IdoloPedra /></g>
  </g>
);
const poseJosiasEmpurra = (a: number) => {
  const prep = ir(a, P7, EMPURRA - 0.02, 0, 1, sai);
  const vai = ir(a, EMPURRA - 0.02, EMPURRA + 0.12, 0, 1, sai);
  const solta = ir(a, IMPACTO + 0.25, IMPACTO + 0.75, 0, 1, Easing.inOut(Easing.quad));
  const rot = (5 * prep - 17 * vai) * (1 - solta);
  const maoE: Pt = [mixN(mixN(-70, -116, vai), -66, solta), mixN(mixN(-188, -214, vai), -128, solta)];
  const maoD: Pt = [mixN(mixN(-30, -78, vai), 66, solta), mixN(mixN(-176, -196, vai), -128, solta)];
  return { rot, maoE, maoD };
};
const cenaAltar = (a: number) => {
  const al = congela(a, [IMPACTO], 4);
  const caiu = a >= IMPACTO;
  const ang = tomba(a, EMPURRA + 0.02, IMPACTO) + (a < EMPURRA + 0.02 ? -2 * bump(a, EMPURRA - 0.04, 0.1, 0.1) : 0);
  const luz = ir(a, IMPACTO, IMPACTO + 0.9, 0, 1, sai);
  const sombrio = 0.85 * (1 - luz) + 0.12;
  // retrato do avô: balança no impacto e entorta em "avô"
  const torto = balanco(a, [IMPACTO], 7, 1.6, 2.2) + (a < M.avo - 0.06 ? 0 : 13 * volta(c01((a - (M.avo - 0.06)) / 0.3))) + balanco(a, [M.avo + 0.2], 4, 2, 3);
  // Josias
  const pose = poseJosiasEmpurra(a);
  const olhaAvo = ir(a, M.avo - 0.2, M.avo + 0.1, 0, 1, sai) * (1 - ir(a, M.construido - 0.15, M.construido + 0.1, 0, 1, sai));
  const bate = (t: number) => bump(a, t, 0.08, 0.16);
  const palma = Math.max(bate(M.construido + 0.04), bate(M.construido + 0.32));
  const tPalma = a >= M.construido - 0.1;
  let maoE = pose.maoE, maoD = pose.maoD;
  if (tPalma) { const k = ir(a, M.construido - 0.1, M.construido, 0, 1, sai); maoE = [mixN(-66, -36 + 26 * palma, k), mixN(-128, -190, k)]; maoD = [mixN(66, 36 - 26 * palma, k), mixN(-128, -190, k)]; }
  const exprJ: Pre["expr"] = a < IMPACTO + 0.3 ? "firme" : tPalma ? "sorri" : olhaAvo > 0.3 ? "firme" : "calmo";
  // cabeça do ídolo rolando
  const H0: Pt = [PIVO[0] - 300, TP7.chao - 70], H1: Pt = [370, TP7.chao - 2];
  let cab: { x: number; y: number; r: number } | null = null;
  if (caiu) {
    if (al < IMPACTO + 0.55) { const [x, y] = arco(al, IMPACTO, IMPACTO + 0.55, H0, H1, 200, lin); cab = { x, y, r: -90 + 420 * ((al - IMPACTO) / 0.55) }; }
    else { const u = c01((al - IMPACTO - 0.55) / 0.5); cab = { x: H1[0] + 60 * sai(u), y: H1[1], r: 330 + 210 * sai(u) }; }
  }
  return (
    <g>
      <FundoTemplo a={a} id="i3t7" chao={TP7.fundo} colunas={[-40, 1000]} raio={{ x0: 700, x1: 900, xb0: 520, xb1: 980 }} luz={0.35 + 0.65 * luz} sombrio={sombrio} poeira={luz} />
      <g filter="url(#t2)">
        <g transform={`translate(${TP7.retrato[0]} ${TP7.retrato[1]})`}><RetratoRei p={MANASSES2} id="i3rv" torto={torto} expr="firme" /></g>
        {/* altarzinhos do fundo (dominó em "altares") */}
        {DOMINO.map((d, i) => {
          const base: Pt = [d.x, TP7.fundo + 30];
          const r = tomba(a, d.t, d.t + 0.3);
          const deitado = a >= d.t + 0.3;
          return (
            <g key={i}>
              {!deitado && <g transform={`translate(${f1(base[0] - 124 * d.s)} ${base[1]}) rotate(${f1(r)}) translate(${f1(124 * d.s)} 0)`}><AltarIdolo a={a} s={d.s} si={d.s * 1.02} aura={0.5 * sombrio} /></g>}
              {deitado && <g transform={`translate(${f1(base[0] - 80 * d.s)} ${base[1]}) scale(${f1(d.s * 0.7)})`}><Entulho k={1} seed={11 + i} /></g>}
            </g>
          );
        })}
        {/* o altar principal tombando */}
        {!caiu && (
          <g transform={`translate(${PIVO[0]} ${PIVO[1]}) rotate(${f1(ang)}) translate(${f1(TP7.altar.x - PIVO[0])} 0)`}>
            <AltarIdolo a={a} s={TP7.altar.s} si={TP7.idolo} aura={sombrio} />
          </g>
        )}
        {caiu && <g transform={`translate(${ENTULHO[0]} ${ENTULHO[1]}) scale(1.15 ${f1(0.85 + 0.15 * sai(c01((al - IMPACTO) / 0.25)))})`}><Entulho k={1} /></g>}
        {cab && (
          <g transform={`translate(${f1(cab.x)} ${f1(cab.y)}) rotate(${f1(cab.r)}) scale(${TP7.idolo}) translate(0 150)`}>
            <clipPath id="i3cab"><rect x={-90} y={-220} width={180} height={108} /></clipPath>
            <g clipPath="url(#i3cab)"><IdoloPedra /></g>
          </g>
        )}
        {Ps(TP7.jos.x, TP7.chao, TP7.jos.s, "i3j7", {
          ...JOSIAS2, expr: exprJ, vira: mixN(-0.65, -0.8, olhaAvo), incl: -4 * olhaAvo + 3 * palma, piscar: exprJ === "calmo" && pisca(a, 6), maoE, maoD,
        }, undefined, pose.rot, resp(a, 3))}
      </g>
      {/* lascas voando (hit-stop) */}
      {caiu && al < IMPACTO + 0.8 && Array.from({ length: 8 }, (_, i) => {
        const p0: Pt = [60 + i * 40, TP7.chao - 40];
        const p1: Pt = [p0[0] + (hs3(i, 21) - 0.3) * 420, TP7.chao + 30 + 40 * hs3(i, 22)];
        const [x, y] = arco(al, IMPACTO, IMPACTO + 0.7, p0, p1, 160 + 140 * hs3(i, 23), lin);
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((al - IMPACTO) * 600 * (hs3(i, 24) - 0.5))})`}><Lasca r={12 + 10 * hs3(i, 25)} /></g>;
      })}
      <NuvemPo a={al} t={IMPACTO - 0.1} x={ENTULHO[0] + 40} y={TP7.chao - 30} dir={270} abre={170} dist={340} r={66} n={18} dur={1.5} cor="#cdb99a" seed={6} />
      {DOMINO.map((d, i) => <NuvemPo key={i} a={a} t={d.t + 0.3} x={d.x - 60} y={TP7.fundo + 20} dir={270} abre={150} dist={130} r={26} n={9} dur={1.0} cor="#cdb99a" seed={13 + i} />)}
      {/* pó das mãos batendo */}
      {[M.construido + 0.04, M.construido + 0.32].map((t, i) => (
        <NuvemPo key={i} a={a} t={t} x={TP7.jos.x - 40 * TP7.jos.s} y={TP7.chao - 192 * TP7.jos.s} dir={250 + i * 40} abre={120} dist={90} r={14} n={7} dur={0.7} cor="#e2d3b4" seed={30 + i} />
      ))}
      <Etiqueta x={TP7.retrato[0] + 30} y={TP7.retrato[1] + 190} texto="AVÔ" de={fr(M.avo - 0.05)} tam={62} rot={-4} />
    </g>
  );
};
const camAltar: CamF = (a, de, ate) => {
  const [tx, ty] = tremor(a, [IMPACTO], 22, 0.5);
  const z = ir(a, de, ate, 1.1, 1.16, lin) + 0.06 * bump(a, IMPACTO, 0.05, 0.45);
  return [z, ir(a, EMPURRA, IMPACTO, 540, 480) + tx, 1010 + ty];
};
const camAvo: CamF = (a, de, ate) => {
  const k = ir(a, de, de + 0.55, 0, 1, Easing.inOut(Easing.cubic));
  return [mixN(1.16, 1.25, k) + ir(a, de + 0.55, ate, 0, 0.04, lin), mixN(480, 450, k), 1005];
};

// ================================================================== p8–p9 — Josias na luz; os reis antes dele em silhueta
const TP8 = { chao: 1150, pe: 1285, jos: { x: 690, s: 1.18 } };
const REIS = [
  { x: 95, t: M.nenhum - 0.02, s: 0.6 },
  { x: 212, t: M.nenhum + 0.26, s: 0.66 },
  { x: 330, t: M.reiE - 0.02, s: 0.62 },
  { x: 450, t: M.antes - 0.02, s: 0.68 },
];
const cenaGloria = (a: number) => {
  const J = TP8.jos;
  const abre = a < M.biblia - 0.06 ? 0.12 : mixN(0.12, 1, Math.min(1.04, volta(c01((a - (M.biblia - 0.06)) / 0.4))));
  const pulso = bump(a, M.igual, 0.1, 0.9);
  const tin = bump(a, P8 + 0.2, 0.12, 0.7);
  const curva = ir(a, M.igual - 0.05, M.igual + 0.35, 0, 1, sai);
  return (
    <g>
      <FundoTemplo a={a} id="i3t8" chao={TP8.chao} colunas={[1010]} raio={{ x0: 600, x1: 820, xb0: 470, xb1: 960 }} luz={1.25} candelabro={null} />
      {/* sombra do lado esquerdo (os reis antigos) */}
      <defs>
        <linearGradient id="i3sb8" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2a160e" stopOpacity={0.55} /><stop offset="0.55" stopColor="#2a160e" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#i3sb8)" />
      <Glow id="i3g8" cx={J.x} cy={TP8.pe - 230 * J.s} rx={330 + 60 * pulso} ry={420 + 60 * pulso} cor="#ffe7a0" op={0.55 + 0.3 * pulso} miolo={0.3} />
      {/* fila de reis em silhueta (menores) */}
      {REIS.map((r, i) => {
        const k = pk(a, r.t, 0.35);
        if (k <= 0.001) return null;
        return (
          <Silhueta key={i} id={`i3sl${i}`} cor={i % 2 ? "#573d54" : "#432d42"} op={0.94}>
            {Ps(r.x, TP8.pe - 25, r.s * k, `i3rs${i}`, { ...REIS_ANTIGOS[i], vira: 0.5, incl: 4 * curva }, undefined, 5 * curva, resp(a, i))}
          </Silhueta>
        );
      })}
      <g filter="url(#t2)">
        {Ps(J.x, TP8.pe, J.s, "i3j8", {
          ...JOSIAS2, expr: a >= M.igual - 0.1 ? "sorri" : "calmo", vira: -0.15, incl: 2 * Math.sin(a * 1.3), piscar: pisca(a, 7),
          maoE: [-76, -214], maoD: [66, -132],
          objE: <g transform="translate(6 -8) rotate(-4)"><RoloAberto desce={abre} w={78} comp={104} brilho={0.4 + 0.5 * c01((a - M.biblia) / 0.3) + 0.3 * pulso} /></g>,
        }, a >= P8 + 0.1 && tin > 0.01 ? <g transform={`translate(30 -392) rotate(${f1(a * 120)}) scale(${f1(tin)})`}><Estrelinha r={26} /></g> : null, 0, resp(a, 4))}
      </g>
    </g>
  );
};
const camGloria: CamF = (a, de, ate) => [ir(a, de, ate, 1.55, 1.62, lin), 680, 930];
const camReis: CamF = (a, de, ate) => {
  const k = ir(a, de, de + 0.85, 0, 1, Easing.inOut(Easing.cubic));
  return [mixN(1.62, 1.16, k) + ir(a, de + 0.85, ate, 0, 0.04, lin), mixN(680, 440, k), mixN(930, 1000, k)];
};

// ================================================================== PLANOS
export const PLANOS_ITEM3: Plano[] = [
  // p1 "Três: quem quebrou." — o elo racha e parte (golpe do I3a)
  {
    de: P1, xfade: XF, flash: false, cam: camCorrente, cena: cenaCorrente,
    hud: (a) => <><Hud20 a={a} /><Letreiro9 a={a} de={M.quem - 0.06} linhas={["QUEM QUEBROU?"]} destaque="QUEBROU?" x={520} y={620} tam={96} /></>,
  },
  // p2 "O filho de Amom, Josias," — o menino pula no trono enorme
  {
    de: P2, xfade: XF, flash: false, cam: camTronoLargo, cena: cenaTronoMenino,
    hud: (a) => <><Hud20 a={a} /><Etiqueta x={680} y={640} texto="JOSIAS" de={fr(M.josias - 0.02)} tam={78} rot={-3} /></>,
  },
  // p3 "virou rei com oito anos." — a coroa grande demais (gag); 8 ANOS; 2 RS 22
  {
    de: P3, flash: false, cam: camTronoPerto, cena: cenaTronoMenino,
    hud: (a) => (
      <>
        <Hud20 a={a} />
        <Etiqueta x={300} y={505} texto="8 ANOS" de={fr(M.oito - 0.04)} tam={84} rot={-4} />
        <CarimboRef a={a} de={M.anos + 0.25} txt="2 RS 22" x={300} y={1220} rot={-7} id="i3cr1" />
      </>
    ),
  },
  // p4 "Acharam um livro esquecido no templo." — Hilquias sopra a poeira do rolo; a câmera abre no templo
  { de: P4, xfade: XF, flash: false, cam: camRoloTemplo, cena: cenaRoloTemplo, hud },
  // p5 "Leram pra ele." — Safã desenrola o rolo; Josias adulto arregala os olhos
  { de: P5, xfade: 0.22, flash: false, cam: camLeitura, cena: cenaLeitura, hud },
  // p6 "Ele rasgou a roupa." — close; a túnica rasga (golpe)
  { de: P6, flash: false, cam: camRasga, cena: cenaLeitura, hud },
  // p7 "E derrubou os altares" — o altar desaba (GOLPE PRINCIPAL); dominó dos altarzinhos
  { de: P7, xfade: 0.2, flash: false, cam: camAltar, cena: cenaAltar, hud },
  // p7b "que o avô tinha construído." — o retrato do avô entorta; Josias bate o pó das mãos
  { de: P7B, flash: false, cam: camAvo, cena: cenaAltar, hud },
  // p8 "A Bíblia diz:" — Josias na luz, coroa reta; o rolo abre
  { de: P8, xfade: 0.27, flash: false, cam: camGloria, cena: cenaGloria, hud },
  // p9 "nenhum rei antes dele foi igual." — a fila de reis em silhueta; 2 RS 23:25
  {
    de: P9, flash: false, cam: camReis, cena: cenaGloria,
    hud: (a) => <><Hud20 a={a} /><CarimboRef a={a} de={M.igual} txt="2 RS 23:25" x={330} y={640} rot={-6} id="i3cr2" /></>,
  },
];
void FIM;

// ================================================================== SOM
export const SFX_ITEM3: { t: number; sfx: string; forca?: number }[] = [
  { t: M.tres, sfx: "brilho", forca: 0.5 },
  { t: QUEBRA, sfx: "baque", forca: 0.8 },
  { t: P2 + 0.05, sfx: "whoosh", forca: 0.3 },
  { t: PULO, sfx: "whoosh", forca: 0.4 },
  { t: POUSA, sfx: "pop", forca: 0.45 },
  { t: TC, sfx: "sino", forca: 0.45 },
  { t: M.oito - 0.04, sfx: "pop", forca: 0.4 },
  { t: M.anos + 0.25, sfx: "carimbo", forca: 0.55 },
  { t: P4 + 0.1, sfx: "vento", forca: 0.25 },
  { t: SOPRO, sfx: "vento", forca: 0.6 },
  { t: M.templo, sfx: "coral", forca: 0.35 },
  { t: M.leram - 0.03, sfx: "papel", forca: 0.5 },
  { t: RASGA, sfx: "papel", forca: 1 },
  { t: EMPURRA, sfx: "whoosh", forca: 0.5 },
  { t: IMPACTO, sfx: "baque", forca: 1 },
  { t: DOMINO[0].t + 0.3, sfx: "tum", forca: 0.5 },
  { t: M.avo + 0.05, sfx: "tum", forca: 0.3 },
  { t: M.construido + 0.04, sfx: "pop", forca: 0.3 },
  { t: M.biblia - 0.06, sfx: "coral", forca: 0.45 },
  { t: REIS[0].t, sfx: "pop", forca: 0.35 },
  { t: REIS[3].t, sfx: "pop", forca: 0.3 },
  { t: M.igual, sfx: "carimbo", forca: 0.7 },
];
