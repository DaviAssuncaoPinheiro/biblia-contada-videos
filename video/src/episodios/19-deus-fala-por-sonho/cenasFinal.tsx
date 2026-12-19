// Ep. 19 — MÓDULO FINAL: a marca (M1–M5), a objeção (O1–O2), o final (F1–F2) e o LOOP. De T.M1 − 0,12 até DURACAO.
// Tudo ancorado na fala com w(). 1–2 coisas animando por vez; golpe principal (tremor + clarão) só em "confere." (M4).
//   m1   "Agora repara na marca."  papel claro: o selo "1 MARCA ?" sai do canto do HUD rolando e vira um selo grande no centro; a Bíblia abre.
//   m2   "Nenhum sonho de Deus na Bíblia mandou…"  o selo sobe pro topo; o sonho de José (nuvenzinha dourada com as pirâmides) encaixa na página.
//   m2b  "…alguém contra o que ele já tinha falado."  o bilhete da mulher de Pilatos (nuvenzinha) encaixa na outra página; a Bíblia brilha (concordam).
//   m3   "Deuteronômio 13: se o sonho até se cumprir, mas te levar pra longe de Deus, não é Deus."  Carimbo DT 13; nuvem roxa com ✓ laça a
//        ovelha com uma corda e puxa pra longe da luz (Bíblia à direita); X vermelho em "não é Deus"; a corda arrebenta.
//   m4   "A marca é uma palavra só: confere."  o selo volta grande, racha em "só" e estoura em "confere." → CARIMBO vermelho CONFERE (golpe).
//   m5   "Sonhou? Confere com o que tá escrito."  a ovelha de pijama com a lupa compara a nuvem do sonho com a página: ✓.
//   o1   "Então Deus não fala mais por sonho? Fala."  nuvem cinza com "?" → em "Fala." fica dourada.
//   o1b  "Atos 2: nos últimos dias, os velhos vão sonhar sonhos."  Carimbo AT 2:17; três ovelhas velhinhas de gorro e barba dormindo
//        no sofá; em "sonhar" cada uma ganha uma nuvem dourada.
//   o2   "Mas o Deus que fala de noite deixou tudo escrito de dia."  janela: nuvem dourada de noite → aurora; a página se escreve; sol na Bíblia.
//   o2b  "E ele não se contradiz."  a nuvem e a página com o MESMO texto; "=" dourado.
//   f1   "Se você acordou de madrugada com o coração apertado,"  quarto do quadro 0: a ovelha acorda, coração aperta, pega o celular.
//   f1b  "abre a Bíblia antes de abrir o WhatsApp."  celular na mão: o ícone verde genérico de mensagem é deixado de lado; o app abre (print real).
//   f2   "E manda esse vídeo pra aquela pessoa…"  aviãozinho de papel sai do celular e voa pela janela.
//   f2b  "…que todo dia acorda te contando um sonho."  ela dorme em paz (CenaQuadro0, mesmo quarto/câmera do quadro 0).
//   loop últimos 0,5 s = QUADRO 0 (nuvem do pesadelo pipoca e ela pula), câmera [1, 540, 900], placa SONHOU COM COBRA?
import React from "react";
import { Easing, staticFile } from "remotion";
import { T, w, ir, L, DOURADO, LILAS, FPS, INICIO, DURACAO, QUADROS_EP19, tremor, Brilhos, Etiqueta } from "./comum";
import type { Plano, Cam } from "./comum";
import { OvelhaPijama, Quarto19, Cama19, CriadoMudo19, NuvemSonho19, mix } from "./elenco19";
import type { OvelhaPijamaProps } from "./elenco19";
import { CenaQuadro0, PlacaQuadro0, Q0, boteQuadro0, puloQuadro0 } from "./quadro0";
import { Letreiro9, CarimboRef } from "../../curtos/09-portas/elenco_portas";
import { BibliaGrande4 } from "../18-nunca-te-conheci/elenco4";
import { AviaoPapel } from "../../curtos/05-celular-na-cama/elenco_terceiro";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Sol2 } from "../../estilo/v2/cenario2";
import { arco } from "../../estilo/dinamica";
import {
  FundoPapel19, SeloMarca19, CartaSonho19, Visto19, XVermelho19, Corda19, Lupa19, Coracao19, Escrita19, OvelhaVelha19, Sofa19, Mesa19,
  CelularF19, IconeMsg19, IconeBiblia19, TelaNoite19, Zs19,
} from "./elenco_final";
import type { Pt2 } from "./elenco_final";

// ------------------------------------------------------------------ utilidades
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const sai = Easing.out(Easing.cubic);
const io = Easing.inOut(Easing.cubic);
const lin = (x: number) => x;
const back = (x: number, s = 1.8) => Easing.out(Easing.back(s))(c01(x));
/** pulso 0→1→0 entre t e t+d */
const bump = (a: number, t: number, d: number) => (a >= t && a < t + d ? Math.sin(((a - t) / d) * Math.PI) : 0);
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 18): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};
/** respiração (escala vertical) */
const resp = (a: number, ph = 0) => 1 + 0.012 * Math.sin(a * 2.4 + ph);

// ------------------------------------------------------------------ marcas na fala
const M = {
  agora: w("M1", "Agora"), marca1: w("M1", "marca."),
  nenhum: w("M2", "Nenhum"), sonho2: w("M2", "sonho"), biblia2: w("M2", "Bíblia"), contra: w("M2", "contra"), falado: w("M2", "falado."),
  deut: w("M3", "Deuteronômio"), sonho3: w("M3", "sonho"), cumprir: w("M3", "cumprir,"), levar: w("M3", "levar"), longe: w("M3", "longe"),
  deus3: w("M3", "Deus", 1), nao3: w("M3", "não"), deusF: w("M3", "Deus", 2),
  marca4: w("M4", "marca"), so: w("M4", "só:"), confere: w("M4", "confere."),
  sonhou: w("M5", "Sonhou?"), confere5: w("M5", "Confere"), escrito5: w("M5", "escrito."),
  entao: w("O1", "Então"), sonhoO: w("O1", "sonho?"), fala: w("O1", "Fala.", 2), atos: w("O1", "Atos"), velhos: w("O1", "velhos"), sonhar: w("O1", "sonhar"), sonhos: w("O1", "sonhos."),
  noite: w("O2", "noite"), deixou: w("O2", "deixou"), escrito: w("O2", "escrito"), dia: w("O2", "dia."), e2: w("O2", "E"), nao2: w("O2", "não"), contradiz: w("O2", "contradiz."),
  acordou: w("F1", "acordou"), madrugada: w("F1", "madrugada"), coracao: w("F1", "coração"), apertado: w("F1", "apertado,"), abre: w("F1", "abre"),
  bibliaF: w("F1", "Bíblia"), antes: w("F1", "antes"), whats: w("F1", "WhatsApp."),
  manda: w("F2", "manda"), pessoa: w("F2", "pessoa"), todo: w("F2", "todo"),
};
/** inícios dos planos */
const S = {
  m1: T.M1 - 0.12, m2: T.M2 - 0.1, m2b: M.contra - 0.3, m3: T.M3 - 0.1, m4: T.M4 - 0.12, m5: T.M5 - 0.12,
  o1: T.O1 - 0.15, o1b: M.atos - 0.2, o2: T.O2 - 0.12, o2b: M.e2 - 0.12,
  f1: T.F1 - 0.12, f1b: M.abre - 0.15, f2: T.F2 - 0.12, f2b: M.todo - 0.2, loop: DURACAO - 0.5,
};
/** o "quadro seguinte" ao último do vídeo é o quadro 0 (a = 0) */
const FIM = QUADROS_EP19 / FPS - INICIO;

// ================================================================== m1–m2b · o selo desce; os sonhos de Deus encaixam na Bíblia
const BIB_M = { x: 540, y: 1000, s: 2.0 };
/** Bíblia (BibliaGrande4) centralizada também quando fechada */
const Biblia: React.FC<{ fecha?: number; brilho?: number; dir?: React.ReactNode }> = ({ fecha = 0, brilho = 0, dir }) => (
  <g>
    {brilho > 0.01 && <ellipse rx={300} ry={220} fill="#ffe39a" opacity={0.75 * brilho} filter="url(#nev2)" />}
    <g transform={`translate(${f1(95 * c01(fecha))} 0)`} filter="url(#t2)">
      <BibliaGrande4 w={380} h={250} fecha={fecha} />
    </g>
    {fecha < 0.05 && dir && (
      <g>
        <path d="M14 -100 Q90 -112 172 -98 L172 98 Q90 86 14 102 Z" fill="#f7eed6" />
        <g transform="translate(95 0)">{dir}</g>
      </g>
    )}
  </g>
);
const CARTAS = [
  { tipo: "jose" as const, de: M.sonho2, ate: M.biblia2 + 0.12, p0: [-180, 620] as Pt2, p1: [BIB_M.x - 95 * BIB_M.s, BIB_M.y] as Pt2, rot: -10 },
  { tipo: "pilatos" as const, de: M.contra, ate: M.falado - 0.35, p0: [1260, 620] as Pt2, p1: [BIB_M.x + 95 * BIB_M.s, BIB_M.y] as Pt2, rot: 10 },
];
const cenaMarca = (a: number) => {
  const fecha = ir(a, M.marca1 + 0.25, M.marca1 + 0.7, 1, 0, sai);
  const conc = bump(a, M.falado - 0.05, 0.9);
  return (
    <g>
      <FundoPapel19 a={a} cy={1000} />
      <g transform={`translate(${BIB_M.x} ${BIB_M.y}) scale(${BIB_M.s})`}>
        <Biblia fecha={fecha} brilho={0.25 * (1 - fecha) + 0.8 * conc} />
      </g>
      {CARTAS.map((c, i) => {
        if (a < c.de) return null;
        const [x, y, ang] = arco(a, c.de, c.ate, c.p0, c.p1, 200, io);
        const k = c01((a - c.de) / (c.ate - c.de));
        const enc = bump(a, c.ate - 0.02, 0.3);
        const s = lerp(1.1, 0.66, io(k)) * (1 + 0.1 * enc);
        const rot = a < c.ate ? c.rot * (1 - k) + 4 * Math.sin(ang / 20) : 0;
        const vk = ir(a, c.ate + 0.05, c.ate + 0.4, 0, 1, lin);
        return (
          <g key={i}>
            <g transform={`translate(${f1(x)} ${f1(y + (a > c.ate ? 3 * Math.sin(a * 2 + i) : 0))}) rotate(${f1(rot)}) scale(${f1(s)} ${f1(s * (1 - 0.08 * enc))})`}>
              <CartaSonho19 tipo={c.tipo} id={`fnc${i}`} brilho={vk * 0.6 + conc * 0.6} />
            </g>
            <g transform={`translate(${f1(c.p1[0] + 70)} ${f1(c.p1[1] - 78)})`}><Visto19 k={vk} r={30} /></g>
          </g>
        );
      })}
      {conc > 0.01 && <g opacity={conc}><Brilhos a={a} pts={[[200, 820, 22], [880, 840, 20], [540, 770, 26], [300, 1330, 16], [800, 1320, 18]]} /></g>}
    </g>
  );
};
/** o selo do HUD (670, 296) rola até o centro em "Agora…marca." e depois sobe pro topo (laço aberto até M4) */
const seloHud = (a: number) => {
  const k1 = ir(a, M.agora, M.marca1 + 0.02, 0, 1, io);
  const k2 = ir(a, S.m2 + 0.1, S.m2 + 0.65, 0, 1, io);
  let x = lerp(670, 540, k1) + 110 * Math.sin(Math.PI * k1), y = lerp(296, 680, k1), r = lerp(-6, 354, k1), s = lerp(1, 3.5, k1);
  s *= 1 + 0.08 * bump(a, M.marca1 + 0.02, 0.3);
  x = lerp(x, 540, k2); y = lerp(y, 455, k2); r = lerp(r, 356, k2); s = lerp(s, 1.55, k2);
  y += 6 * Math.sin(a * 2.2) * c01((a - M.marca1) / 0.3);
  const q = (a > M.marca1 ? 18 * Math.sin((a - M.marca1) * 11) * Math.exp(-Math.max(0, a - M.marca1) * 2.4) : 0) + 5 * Math.sin(a * 3);
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${f1(s)})`}>
      <SeloMarca19 q={q} id="fnS1" />
    </g>
  );
};

// ================================================================== m3 · Dt 13: a nuvem roxa "se cumpre", mas puxa pra longe da luz
const BIB3 = { x: 790, y: 1065, s: 1.0 };
const C3a = M.sonho3 - 0.12, C3b = M.longe - 0.12;
const arrasto = (a: number) => ir(a, M.longe - 0.08, M.deus3 + 0.35, 0, 1, sai);
const solta = (a: number) => ir(a, M.deusF + 0.05, M.deusF + 0.45, 0, 1, sai);
const cenaM3 = (a: number) => {
  const dr = arrasto(a), vo = solta(a);
  const ox = 560 - 110 * dr + 50 * vo, oy = 1330, os = 1.55;
  const nk = ir(a, M.sonho3 - 0.05, M.sonho3 + 0.35, 0, 1, lin);
  const nx = 262 - 5 * dr, ny = 880 + 8 * Math.sin(a * 1.8);
  const xk = ir(a, M.nao3 - 0.04, M.nao3 + 0.32, 0, 1, lin);
  const corda = ir(a, M.levar - 0.05, M.levar + 0.28, 0, 1, sai);
  const cordaOp = 1 - c01((a - M.deusF - 0.05) / 0.2);
  const puxando = dr > 0 && dr < 1 && vo === 0;
  const luz = 0.85 - 0.4 * dr + 0.45 * vo;
  const temCorda = corda > 0 && cordaOp > 0;
  const fase = a < M.sonho3 - 0.1 ? 0 : a < M.levar - 0.05 ? 1 : a < M.deusF + 0.05 ? 2 : 3;
  const expr: OvelhaPijamaProps["expr"] = fase === 0 ? "feliz" : fase === 1 ? (a < M.cumprir ? "surpresa" : "feliz") : fase === 2 ? (a > M.nao3 ? "surpresa" : "medo") : "ri";
  const vira = fase === 1 ? -0.4 : 0.55;
  const incl = fase === 2 ? 9 * dr : 0;
  const passo = puxando ? 0.6 * Math.sin(a * 20) : fase === 2 && dr >= 1 ? 0.3 : 0;
  return (
    <g>
      <FundoPapel19 a={a} cx={BIB3.x} cy={950} />
      {/* luz de Deus à direita: brilho quente atrás da Bíblia no atril */}
      <ellipse cx={BIB3.x} cy={1000} rx={330} ry={430} fill="#ffe6a0" opacity={luz} filter="url(#nev2)" />
      <g transform={`translate(${BIB3.x} 1000) rotate(${f1(a * 6)})`} opacity={0.35 * luz}>
        {Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M0 -10 L420 -50 L420 50 L0 10 Z" fill="#fff4cf" />)}
      </g>
      <path d="M-200 1338 C200 1330 700 1342 1300 1334" stroke={L} strokeWidth={4} opacity={0.3} fill="none" />
      {/* atril */}
      <g filter="url(#t2)">
        <path d={`M${BIB3.x - 40} 1180 L${BIB3.x + 40} 1180 L${BIB3.x + 70} 1336 L${BIB3.x - 70} 1336 Z`} fill="#a87452" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M${BIB3.x - 150} 1166 L${BIB3.x + 150} 1166 L${BIB3.x + 136} 1190 L${BIB3.x - 136} 1190 Z`} fill="#93603f" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      </g>
      <g transform={`translate(${BIB3.x} ${BIB3.y}) scale(${BIB3.s})`}><Biblia brilho={0.5 * luz} /></g>
      {/* ovelha */}
      <g transform={`translate(${f1(ox)} ${oy}) scale(${os} ${f1(os * resp(a))})`} filter="url(#t2)">
        <OvelhaPijama id="fnov3" expr={expr} vira={vira} incl={incl} passo={passo} olhar={fase === 1 ? [-4, -6] : [4, 0]}
          maoE={fase === 2 ? [-60, -120] : [-70, -62]} maoD={fase === 2 ? [120, -130] : fase === 0 ? [96, -110] : [70, -70]}
          piscar={pisca(a, 3)} reacao={fase === 2 && a < M.nao3} gorro={puxando ? 14 * Math.sin(a * 14) : 0} />
        {temCorda && corda >= 1 && <ellipse cx={0} cy={-86} rx={92} ry={20} fill="none" stroke={L} strokeWidth={15} opacity={cordaOp} />}
        {temCorda && corda >= 1 && <ellipse cx={0} cy={-86} rx={92} ry={20} fill="none" stroke="#d2ad72" strokeWidth={8} opacity={cordaOp} />}
      </g>
      {temCorda && <Corda19 x0={nx + 150} y0={ny + 50} x1={ox} y1={oy - 86 * os} k={corda} sag={puxando || dr >= 1 ? 14 : 70} op={cordaOp} />}
      {/* a corda arrebenta: dois pedaços caindo */}
      {vo > 0 && vo < 1 && (
        <g opacity={1 - vo}>
          <Corda19 x0={nx + 150} y0={ny + 50} x1={nx + 190} y1={ny + 200 + 80 * vo} sag={10} />
          <Corda19 x0={ox} y0={oy - 86 * os} x1={ox - 80} y1={oy - 40 + 60 * vo} sag={10} />
        </g>
      )}
      {/* a nuvem roxa que "se cumpre" */}
      <g opacity={1 - 0.45 * xk}>
        <NuvemSonho19 x={nx} y={ny} rx={165} ry={120} k={nk} cor={mix("#5a4380", "#7b7488", xk)} tom={LILAS} id="fnn3">
          <rect x={-260} y={-200} width={520} height={400} fill={mix("#5a4380", "#7b7488", xk)} />
          <Estrelas a={a} />
          <g transform="translate(0 6)"><Visto19 k={ir(a, M.cumprir - 0.06, M.cumprir + 0.4, 0, 1, lin)} r={66} /></g>
        </NuvemSonho19>
      </g>
      <g transform={`translate(${f1(nx)} ${f1(ny)})`}><XVermelho19 k={xk} r={135} /></g>
    </g>
  );
};
const Estrelas: React.FC<{ a: number }> = ({ a }) => (
  <g opacity={0.5}>
    {[[-140, -70], [120, -80], [150, 50], [-120, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + 2 * Math.sin(a * 3 + i)} fill="#e9dcff" />)}
  </g>
);
const camM3 = (a: number, de: number, ate: number): Cam => {
  if (a < C3a) return [ir(a, de, C3a, 1.0, 1.04), 540, 980];
  if (a < C3b) return [ir(a, C3a, C3b, 1.04, 1.08), 540, ir(a, C3a, C3b, 980, 1000)];
  return [ir(a, C3b, ate, 1.08, 1.12), 540, ir(a, C3b, ate, 1000, 1020)];
};
const hudM3 = (a: number) => <CarimboRef a={a} de={M.deut} ate={M.longe} txt="DT 13" x={570} y={400} s={1.3} rot={-6} />;

// ================================================================== m4 · o selo racha e vira o carimbo CONFERE (golpe principal)
const SELO4 = { x: 540, y: 720, s: 3.5 };
const cenaM4 = (a: number) => {
  const ent = back((a - S.m4 - 0.02) / 0.4);
  const racha = ir(a, M.so - 0.02, M.confere - 0.06, 0, 1, lin);
  const quebra = ir(a, M.confere - 0.03, M.confere + 0.55, 0, 1, lin);
  const vib = quebra === 0 ? 4 * racha * Math.sin(a * 70) : 0;
  const q = 20 * bump(a, M.marca4 - 0.05, 0.45) * Math.sin((a - M.marca4) * 14) + 4 * Math.sin(a * 3);
  const clarao = a >= M.confere ? ir(a, M.confere, M.confere + 0.16, 0.45, 0, lin) : 0;
  const brilho = ir(a, M.confere + 0.35, M.confere + 0.8, 0, 1);
  return (
    <g>
      <FundoPapel19 a={a} cy={820} />
      <g transform={`translate(540 1185) scale(1.6)`}><Biblia brilho={0.3 + 0.6 * brilho} /></g>
      {ent > 0.001 && (
        <g transform={`translate(${f1(SELO4.x + vib)} ${SELO4.y}) rotate(-4) scale(${f1(SELO4.s * ent)})`}>
          <SeloMarca19 q={q} racha={racha} quebra={quebra} id="fnS4" />
        </g>
      )}
      <CarimboRef a={a} de={M.confere} txt="CONFERE" x={540} y={730} s={2.45} rot={-7} />
      {clarao > 0.001 && <rect x={-200} y={-200} width={1480} height={2320} fill="#fffaf0" opacity={clarao} />}
    </g>
  );
};
const camM4 = (a: number, de: number, ate: number): Cam => camT(ir(a, de, ate, 1.0, 1.05), 540, 900, a, [M.confere + 0.02], 24);

// ================================================================== m5 · "Sonhou? Confere com o que tá escrito." — a lupa
const OV5 = { x: 270, y: 1345, s: 1.7 };
const NUV5 = { x: 655, y: 850, rx: 165, ry: 108 };
const BIB5 = { x: 620, y: 1175, s: 0.95 };
const lente5 = (a: number): { c: Pt2; h: Pt2 } => {
  const k1 = ir(a, M.confere5 - 0.15, M.confere5 + 0.25, 0, 1, io);
  const k2 = ir(a, M.escrito5 - 0.5, M.escrito5 - 0.04, 0, 1, io);
  const c0: Pt2 = [470, 1110], c1: Pt2 = [600, 905], c2: Pt2 = [BIB5.x + 95 * BIB5.s, BIB5.y - 8];
  const ang0 = -70, ang1 = -48, ang2 = -12;
  const cx = lerp(lerp(c0[0], c1[0], k1), c2[0], k2), cy = lerp(lerp(c0[1], c1[1], k1), c2[1], k2) - 60 * Math.sin(Math.PI * k2);
  const ang = (lerp(lerp(ang0, ang1, k1), ang2, k2) * Math.PI) / 180, L0 = 150;
  return { c: [cx, cy], h: [cx - Math.cos(ang) * L0, cy - Math.sin(ang) * L0] };
};
/** mesma conta do braço da Ovelha2 (alcance 132 do ombro) para o cabo da lupa ficar na mão */
const alcanca = (de: Pt2, ate: Pt2): Pt2 => {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], d = Math.hypot(dx, dy);
  return d <= 132 ? ate : [de[0] + (dx / d) * 132, de[1] + (dy / d) * 132];
};
const cenaM5 = (a: number) => {
  const nk = ir(a, M.sonhou - 0.05, M.sonhou + 0.35, 0, 1, lin);
  const { c, h } = lente5(a);
  const maoLoc = alcanca([50, -112], [(h[0] - OV5.x) / OV5.s, (h[1] - OV5.y) / OV5.s]);
  const maoCena: Pt2 = [OV5.x + maoLoc[0] * OV5.s, OV5.y + maoLoc[1] * OV5.s];
  const ok = ir(a, M.escrito5 - 0.02, M.escrito5 + 0.4, 0, 1, lin);
  const expr: OvelhaPijamaProps["expr"] = a < M.confere5 - 0.1 ? "surpresa" : a < M.escrito5 + 0.05 ? "firme" : "ri";
  const olharX = 5, olharY = a < M.escrito5 - 0.3 ? -5 : 3;
  return (
    <g>
      <FundoPapel19 a={a} cx={600} cy={980} />
      <path d="M-200 1350 C200 1342 700 1354 1300 1346" stroke={L} strokeWidth={4} opacity={0.3} fill="none" />
      {/* atril baixinho com a Bíblia */}
      <g filter="url(#t2)">
        <path d={`M${BIB5.x - 40} 1280 L${BIB5.x + 40} 1280 L${BIB5.x + 64} 1348 L${BIB5.x - 64} 1348 Z`} fill="#a87452" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M${BIB5.x - 160} 1262 L${BIB5.x + 160} 1262 L${BIB5.x + 146} 1286 L${BIB5.x - 146} 1286 Z`} fill="#93603f" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      </g>
      <g transform={`translate(${BIB5.x} ${BIB5.y}) scale(${BIB5.s})`}>
        <Biblia brilho={0.25 + 0.6 * ok} dir={<Escrita19 larg={140} esp={40} brilho={ok} sw={8} />} />
      </g>
      {/* a ovelha (você) */}
      <g transform={`translate(${OV5.x} ${OV5.y}) scale(${OV5.s} ${f1(OV5.s * resp(a))})`} filter="url(#t2)">
        <OvelhaPijama id="fnov5" expr={expr} vira={0.5} olhar={[olharX, olharY]} maoD={maoLoc} maoE={ok > 0 ? [-110, -160] : [-74, -70]}
          piscar={pisca(a, 5)} />
      </g>
      {/* a nuvem do sonho (dela) */}
      <NuvemSonho19 x={NUV5.x} y={NUV5.y} rx={NUV5.rx} ry={NUV5.ry} k={nk} cauda={[OV5.x + 40, OV5.y - 300 * OV5.s]} cor="#efe9ff" tom={ok > 0 ? DOURADO : LILAS} id="fnn5">
        <rect x={-220} y={-160} width={440} height={320} fill="#efe9ff" />
        <g transform="scale(1.35)"><Escrita19 larg={140} esp={40} brilho={ok} sw={8} /></g>
      </NuvemSonho19>
      <Lupa19 h={maoCena} c={c} r={60} />
      <g transform={`translate(${NUV5.x + 175} ${f1((NUV5.y + NUV5.ry + BIB5.y - 125) / 2 + 6)})`}><Visto19 k={ok} r={44} /></g>
      {ok > 0.3 && <Brilhos a={a} pts={[[480, 760, 18], [840, 900, 16], [470, 1240, 14]]} />}
    </g>
  );
};

// ================================================================== o1 · "Então Deus não fala mais por sonho? Fala."
const cenaO1 = (a: number) => {
  const nk = ir(a, M.entao - 0.05, M.entao + 0.35, 0, 1, lin);
  const ou = ir(a, M.fala - 0.06, M.fala + 0.3, 0, 1, sai);
  const cor = mix("#c3c7dc", "#fff1c4", ou);
  const qWob = 10 * bump(a, M.sonhoO - 0.05, 0.5) * Math.sin((a - M.sonhoO) * 16);
  const expr: OvelhaPijamaProps["expr"] = a < M.fala - 0.1 ? "triste" : a < M.fala + 0.35 ? "surpresa" : "ri";
  const aberta = a >= M.fala - 0.05;
  return (
    <g>
      <Quarto19 a={a} chao={1380} janela={[840, 560]} id="fnqo1" />
      {ou > 0.01 && <ellipse cx={540} cy={640} rx={420} ry={330} fill="#ffe39a" opacity={0.55 * ou} filter="url(#nev2)" />}
      <g transform={`translate(540 1410) scale(1.6 ${f1(1.6 * resp(a))})`} filter="url(#t2)">
        <OvelhaPijama id="fnov6" expr={expr} olhar={[0, -7]} incl={aberta ? 0 : -6} maoD={aberta ? [110, -170] : [40, -150]} maoE={aberta ? [-110, -170] : [-70, -62]}
          piscar={pisca(a, 7)} reacao={a > M.fala - 0.05 && a < M.fala + 0.5} />
      </g>
      <NuvemSonho19 x={540} y={650} rx={250} ry={165} k={nk} cauda={[540, 940]} cor={cor} tom={ou > 0.2 ? DOURADO : undefined} id="fnno1">
        <rect x={-320} y={-220} width={640} height={440} fill={cor} />
        {ou < 0.99 && (
          <g opacity={1 - ou} transform={`rotate(${f1(qWob)}) scale(${f1(1 - 0.5 * ou)})`}>
            <text x={0} y={70} textAnchor="middle" fontFamily="Londrina Solid, sans-serif" fontSize={210} fill="#7d83ad" stroke={L} strokeWidth={6} paintOrder="stroke">?</text>
          </g>
        )}
        {ou > 0.01 && (
          <g transform={`scale(${f1(back(ou, 2))})`}>
            <g transform={`rotate(${f1(a * 25)})`}>{Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M0 -58 L0 -92" stroke={DOURADO} strokeWidth={12} strokeLinecap="round" />)}</g>
            <circle r={46} fill="#ffe38a" stroke={L} strokeWidth={6} />
          </g>
        )}
      </NuvemSonho19>
      {ou > 0.3 && <Brilhos a={a} pts={[[260, 520, 22], [820, 560, 20], [330, 800, 14], [760, 790, 16]]} />}
    </g>
  );
};

// ================================================================== o1b · Atos 2:17 — os velhos vão sonhar sonhos
const VELHOS = [
  { x: 310, cor: "#c25a4a", listra: "#fbe3d0", oc: false, ph: 0 },
  { x: 540, cor: "#4f8a5a", listra: "#e2f2d8", oc: true, ph: 1.3 },
  { x: 770, cor: "#d39a3a", listra: "#fff1cf", oc: false, ph: 2.1 },
];
const VY = 1255, VS = 0.95;
const cenaO1b = (a: number) => (
  <g>
    <Quarto19 a={a} luz={0.55} abajur={[1000, 1000]} chao={1380} janela={[900, 620]} id="fnqo2" />
    <Sofa19 x0={170} x1={910} y={1330} />
    {VELHOS.map((v, i) => {
      const nk = ir(a, M.sonhar + i * 0.15 - 0.08, M.sonhar + i * 0.15 + 0.3, 0, 1, lin);
      const gl = ir(a, M.sonhos, M.sonhos + 0.4, 0, 1);
      return (
        <g key={i}>
          <g transform={`translate(${v.x} ${VY}) scale(${VS} ${f1(VS * (1 + 0.02 * Math.sin(a * 1.6 + v.ph)))}) rotate(${i === 1 ? 2 : i === 0 ? -6 : 6})`} filter="url(#t2)">
            <OvelhaVelha19 id={`fnvl${i}`} sentada expr="doce" gorroCor={v.cor} listra={v.listra} oculos={v.oc} maoE={[-40, -80]} maoD={[40, -80]} incl={i === 0 ? -8 : i === 2 ? 8 : 0} />
          </g>
          {nk < 0.5 && <Zs19 a={a + v.ph} x={v.x + 50} y={VY - 300} s={0.8} op={1 - nk * 2} />}
          {gl > 0.01 && <ellipse cx={v.x} cy={760} rx={150} ry={110} fill="#ffe39a" opacity={0.6 * gl} filter="url(#nev2)" />}
          <NuvemSonho19 x={v.x} y={765} rx={102} ry={72} k={nk} cauda={[v.x + 20, VY - 285]} cor="#fff1c4" tom={DOURADO} id={`fnnv${i}`}>
            <rect x={-140} y={-100} width={280} height={200} fill="#fff1c4" />
            <g transform={`scale(${f1(0.8 + 0.25 * gl)})`}>
              <g transform={`rotate(${f1(a * 30 + i * 20)})`}>{Array.from({ length: 8 }, (_, j) => <path key={j} transform={`rotate(${j * 45})`} d="M0 -30 L0 -48" stroke={DOURADO} strokeWidth={8} strokeLinecap="round" />)}</g>
              <circle r={24} fill="#ffe38a" stroke={L} strokeWidth={4} />
            </g>
          </NuvemSonho19>
        </g>
      );
    })}
  </g>
);
const C_O1b = M.velhos - 0.15;
const camO1b = (a: number, de: number, ate: number): Cam =>
  a < C_O1b ? [ir(a, de, C_O1b, 1.0, 1.03), 540, 1000] : [ir(a, C_O1b, ate, 1.03, 1.1, io), 540, ir(a, C_O1b, ate, 1000, 930, io)];
const hudO1b = (a: number) => <CarimboRef a={a} de={M.atos} txt="AT 2:17" x={540} y={430} s={1.3} rot={-5} />;

// ================================================================== o2 · fala de noite, deixou escrito de dia
const JAN2: Pt2 = [540, 600];
const aurora2 = (a: number) => ir(a, M.deixou - 0.1, M.dia - 0.05, 0, 1, lin);
const NuvemNoite: React.FC<{ a: number; x: number; y: number; k: number; s?: number; id: string; brilho?: number; escrita?: boolean }> = ({ a, x, y, k, s = 1, id, brilho = 0, escrita }) => (
  <g transform={`translate(${x} ${f1(y + 6 * Math.sin(a * 1.7))}) scale(${s})`}>
    <ellipse rx={150} ry={110} fill="#ffe39a" opacity={0.55 * c01(k)} filter="url(#nev2)" />
    <NuvemSonho19 x={0} y={0} rx={120} ry={74} k={k} cor="#fff1c4" tom={DOURADO} id={id}>
      <rect x={-160} y={-110} width={320} height={220} fill="#fff1c4" />
      {escrita && <g transform="scale(0.62)"><Escrita19 larg={140} esp={40} brilho={brilho} sw={8} /></g>}
    </NuvemSonho19>
  </g>
);
const cenaO2 = (a: number) => {
  const au = aurora2(a);
  const nk = ir(a, M.noite - 0.06, M.noite + 0.3, 0, 1, lin);
  const esc = ir(a, M.escrito - 0.1, M.escrito + 0.55, 0, 1, lin);
  const sol = ir(a, M.dia - 0.15, M.dia + 0.35, 0, 1, sai);
  const [jx, jy] = JAN2;
  return (
    <g>
      <Quarto19 a={a} aurora={au} chao={1520} janela={JAN2} id="fnqo3" />
      {/* sol nascendo dentro da janela */}
      <clipPath id="fnO2jc"><rect x={jx - 150} y={jy - 170} width={300} height={340} rx={14} /></clipPath>
      {au > 0.01 && <g clipPath="url(#fnO2jc)"><Sol2 x={jx - 50} y={lerp(jy + 260, jy + 70, au)} r={42} halo={au} /></g>}
      {au > 0.01 && <path d={`M${jx} ${jy - 170} V${jy + 170} M${jx - 150} ${jy} H${jx + 150}`} stroke="#e9dcc0" strokeWidth={9} opacity={c01(au * 3)} />}
      <NuvemNoite a={a} x={jx - 10} y={jy - 70} k={nk} s={0.8} id="fnno2" escrita brilho={0} />
      {/* raio de sol da janela até a Bíblia */}
      {sol > 0.01 && <path d={`M${jx - 120} ${jy + 170} L${jx + 120} ${jy + 170} L${jx + 300} 1180 L${jx - 300} 1180 Z`} fill="#ffe6a6" opacity={0.42 * sol} filter="url(#nev2)" />}
      <Mesa19 x0={150} x1={930} y={1180} />
      <g transform={`translate(${jx} 1000) scale(1.4)`}>
        <Biblia brilho={0.15 + 0.75 * sol} dir={<Escrita19 larg={140} esp={40} k={esc} sw={8} />} />
      </g>
      {sol > 0.3 && <Brilhos a={a} pts={[[300, 900, 16], [790, 930, 18], [540, 820, 14]]} />}
    </g>
  );
};
const C_O2 = M.deixou - 0.08;
const camO2 = (a: number, de: number, ate: number): Cam =>
  a < C_O2 ? [ir(a, de, C_O2, 1.34, 1.4), 540, 640] : [ir(a, C_O2, C_O2 + 1.4, 1.4, 1.04, io), 540, ir(a, C_O2, C_O2 + 1.4, 640, 900, io)];

// ================================================================== o2b · "E ele não se contradiz." — nuvem = página
const cenaO2b = (a: number) => {
  const br = ir(a, M.nao2 - 0.1, M.contradiz + 0.1, 0, 1, lin);
  const ig = ir(a, M.contradiz - 0.04, M.contradiz + 0.4, 0, 1, lin);
  const s = back(ig, 2.4);
  return (
    <g>
      <FundoPapel19 a={a} cy={880} quente={0.8} />
      <NuvemNoite a={a} x={540} y={600} k={1} s={1.95} id="fnno3" escrita brilho={br} />
      <g transform="translate(540 1135) scale(1.5)"><Biblia brilho={0.35 + 0.4 * ig} dir={<Escrita19 larg={140} esp={40} brilho={br} sw={8} />} /></g>
      {/* "=" dourado */}
      {ig > 0.001 && (
        <g transform={`translate(540 ${f1(880)}) scale(${f1(1.35 * s)})`}>
          {[-24, 24].map((y) => <rect key={y} x={-90} y={y - 14} width={180} height={28} rx={14} fill={DOURADO} stroke={L} strokeWidth={6} />)}
        </g>
      )}
      {ig > 0.2 && <Brilhos a={a} pts={[[330, 870, 22], [760, 880, 22], [540, 760, 14]]} />}
    </g>
  );
};

// ================================================================== f1 · acordou de madrugada, coração apertado, pega o celular
const O = Q0.ovelha;
type QuartoProps = { a: number; id: string; sus: number; ov: OvelhaPijamaProps; lean?: number; dx?: number; tela?: number; pega?: number; noOv?: React.ReactNode; zz?: number };
/** o quarto do quadro 0 (mesmas posições), com a ovelha controlada aqui (deitada sus=0 … sentada sus=1) */
const QuartoF: React.FC<QuartoProps> = ({ a, id, sus, ov, lean = 0, dx = 0, tela = 0, pega = 0, noOv, zz = 0 }) => (
  <g>
    <Quarto19 a={a} chao={1420} janela={[860, 560]} id={`${id}qt`} />
    <CriadoMudo19 x={140} y={1420} s={0.95} tela={tela} pega={pega} />
    <Cama19 x={Q0.cama.x} y={Q0.cama.y} w={Q0.cama.w} cobertor={1 - 0.45 * sus}>
      <g transform={`translate(${f1(O.x + dx)} ${f1(O.y + (1 - sus) * 120)}) scale(${O.s} ${f1(O.s * resp(a))}) rotate(${f1(lerp(-14, -3, sus) + lean)})`}>
        <OvelhaPijama id={`${id}ov`} sentada {...ov} />
        {noOv}
      </g>
    </Cama19>
    {zz > 0.01 && <Zs19 a={a} x={700} y={850} op={zz} />}
  </g>
);
const CEL_CM: Pt2 = [140 + 60 * 0.95, 1420 - 338 * 0.95];
const cenaF1 = (a: number) => {
  const sus = ir(a, M.acordou - 0.12, M.acordou + 0.38, 0, 1, sai);
  const al = ir(a, M.apertado + 0.5, M.abre - 0.3, 0, 1, io);
  const tela = ir(a, M.apertado + 0.28, M.apertado + 0.36, 0, 1, lin);
  const pega = ir(a, M.abre - 0.42, M.abre - 0.2, 0, 1, lin);
  const ck = pk01(a, M.coracao - 0.12) * (1 - c01((al - 0.3) / 0.3));
  const aperta = bump(a, M.coracao - 0.05, 0.35) + bump(a, M.apertado - 0.05, 0.45);
  const dorme = sus < 0.5;
  const expr: OvelhaPijamaProps["expr"] = dorme ? "doce" : a < M.madrugada ? "surpresa" : "triste";
  const noPeito = !dorme && a > M.coracao - 0.15 && al < 0.2;
  const ov: OvelhaPijamaProps = {
    expr, piscar: dorme || pisca(a, 9), gorro: 0, olhar: dorme ? [0, 0] : al > 0.1 ? [-6, 2] : [0, -3],
    vira: -0.6 * al, incl: dorme ? 0 : -3,
    maoE: dorme ? [-50, -70] : al > 0 ? [lerp(-70, -150, al), lerp(-84, -120, al)] : [-70, -84],
    maoD: dorme ? [50, -70] : noPeito ? [6, -104] : [60, -84],
    orelha: !dorme && a > M.coracao ? 0.5 : 0,
  };
  const vibra = tela > 0 && pega < 0.5 ? 1 : 0;
  return (
    <g>
      <QuartoF a={a} id="fnf1" sus={sus} ov={ov} dx={-40 * al} lean={-9 * al} tela={tela} pega={pega} zz={1 - c01(sus * 3)}
        noOv={ck > 0.01 ? <g transform={`translate(-20 -96) scale(${f1(ck * 0.9)})`}><Coracao19 aperta={c01(aperta)} /></g> : undefined} />
      {vibra > 0 && (
        <g transform={`translate(${CEL_CM[0]} ${CEL_CM[1] - 70})`} opacity={0.9}>
          {[-1, 1].map((l) => <path key={l} d={`M${l * 52} -40 q${l * 12} 20 0 40 M${l * 66} -52 q${l * 18} 32 0 64`} stroke="#d6ecff" strokeWidth={5} fill="none" strokeLinecap="round"
            opacity={0.5 + 0.5 * Math.sin(a * 40 + l)} />)}
        </g>
      )}
    </g>
  );
};
const pk01 = (a: number, t: number) => back((a - t) / 0.3, 2);
const C_F1 = M.coracao - 0.15;
const camF1 = (a: number, de: number, ate: number): Cam =>
  a < C_F1 ? [ir(a, de, C_F1, 1.0, 1.03), 540, 900] : [ir(a, C_F1, ate, 1.03, 1.3, io), ir(a, C_F1, ate, 540, 430, io), ir(a, C_F1, ate, 900, 1030, io)];

// ================================================================== f1b · o celular: o ícone verde fica de lado, a Bíblia abre
const CEL = { x: 540, y: 880, w: 440, h: 880 };
const ICO = { msg: [-95, -10] as Pt2, bib: [95, -10] as Pt2, s: 1.05 };
const DESC: Pt2 = [-372, -150];
const cenaF1b = (a: number) => {
  const sw = CEL.w * 0.9, sh = CEL.h - CEL.w * 0.1;
  const desc = ir(a, M.abre - 0.03, M.abre + 0.42, 0, 1, io);
  const cinza = ir(a, M.abre + 0.42, M.abre + 0.75, 0, 1, lin);
  const app = ir(a, M.bibliaF + 0.04, M.bibliaF + 0.4, 0, 1, io);
  const tap = c01((a - M.bibliaF + 0.06) / 0.35);
  const [mx, my, mang] = arco(a, M.abre - 0.03, M.abre + 0.42, ICO.msg, DESC, 130, io);
  const buzz = a < M.abre - 0.03 ? 7 * Math.sin(a * 34) : 0;
  const ix0 = ICO.bib[0] - 65 * ICO.s, iy0 = ICO.bib[1] - 65 * ICO.s, iw = 130 * ICO.s;
  const rx = lerp(ix0, -sw / 2, app), ry = lerp(iy0, -sh / 2, app), rw = lerp(iw, sw, app), rh = lerp(iw, sh, app);
  const glow = mix("#7f9cff", "#ffd98a", app);
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#1d2244" />
      <ellipse cx={540} cy={1700} rx={760} ry={300} fill="#3c4c8a" />
      <ellipse cx={CEL.x} cy={CEL.y} rx={520} ry={640} fill={glow} opacity={0.3 + 0.15 * app} filter="url(#nev2)" />
      {/* braços de lã (atrás do celular) */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${CEL.x + l * 232} ${CEL.y + 250})`}>
          {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={l * (10 + i * 11)} cy={30 + i * 55} r={46} fill={L} />)}
          {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={l * (10 + i * 11)} cy={30 + i * 55} r={40} fill="#fff7ea" />)}
        </g>
      ))}
      <g transform={`translate(${CEL.x} ${CEL.y}) rotate(-2)`}>
        <CelularF19 w={CEL.w} h={CEL.h} id="fncel">
          <TelaNoite19 w={sw} h={sh} />
          <g transform={`translate(${ICO.bib[0]} ${ICO.bib[1]}) scale(${f1(ICO.s * (1 - 0.08 * bump(a, M.bibliaF - 0.06, 0.2)))})`}><IconeBiblia19 /></g>
          {desc <= 0 && <g transform={`translate(${ICO.msg[0]} ${ICO.msg[1]}) rotate(${f1(buzz)}) scale(${ICO.s})`}><IconeMsg19 badge="27" /></g>}
          {tap > 0 && tap < 1 && <circle cx={ICO.bib[0]} cy={ICO.bib[1]} r={70 + 70 * tap} fill="none" stroke="#fff" strokeWidth={8} opacity={1 - tap} />}
          {app > 0.001 && (
            <g>
              <clipPath id="fnapp"><rect x={rx} y={ry} width={rw} height={rh} rx={lerp(30, 0, app)} /></clipPath>
              <rect x={rx} y={ry} width={rw} height={rh} fill="#fff" />
              <image clipPath="url(#fnapp)" href={staticFile("curtos/09-portas/app/home.png")} x={rx} y={ry} width={rw} height={rh} preserveAspectRatio="xMidYMin slice" />
            </g>
          )}
        </CelularF19>
        {/* o ícone verde sai da tela e fica de lado */}
        {desc > 0 && (
          <g transform={`translate(${f1(mx)} ${f1(my)}) rotate(${f1(-18 * desc + (desc < 1 ? 0.1 * (mang + 90) * Math.sin(Math.PI * desc) : 0))}) scale(${f1(ICO.s * lerp(1, 0.85, desc))})`}>
            <IconeMsg19 badge="27" cinza={cinza * 0.75} />
          </g>
        )}
        {desc > 0 && desc < 1 && <path d={`M${f1(mx + 80)} ${f1(my - 20)} l70 6 M${f1(mx + 84)} ${f1(my + 20)} l60 8`} stroke="#d6ecff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />}
        {/* cascos segurando */}
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 214} 300)`}>
            <circle r={40} fill={L} /><circle r={34} fill="#fff7ea" />
            <g transform={`translate(${l * -16} -34)`}><circle r={24} fill="#8a5631" stroke={L} strokeWidth={4} /><path d="M-10 -8 q8 -8 18 -4" stroke="#b98557" strokeWidth={3} fill="none" strokeLinecap="round" /></g>
          </g>
        ))}
      </g>
      {app > 0.4 && <Brilhos a={a} pts={[[250, 560, 18], [830, 620, 16], [820, 1180, 14]]} />}
    </g>
  );
};
const hudF1b = (a: number) => (
  <g>
    <Letreiro9 a={a} de={M.antes - 0.04} linhas={["BÍBLIA PRIMEIRO"]} destaque="BÍBLIA" y={318} tam={82} id="fnL1" />
    <Etiqueta x={175} y={880} texto="DEPOIS" de={Math.round((M.whats - 0.03) * FPS)} tam={52} rot={-6} />
  </g>
);

// ================================================================== f2 · manda o vídeo (aviãozinho) e volta a dormir
const AV0: Pt2 = [712, 1040], AV1: Pt2 = [905, 520];
const AV_DE = M.manda + 0.12, AV_ATE = M.pessoa - 0.05;
const cenaF2 = (a: number) => {
  const tap = bump(a, M.manda - 0.08, 0.3);
  const envia = a >= AV_DE;
  const [px, py, pang] = arco(a, AV_DE, AV_ATE, AV0, AV1, 260, io);
  const k = c01((a - AV_DE) / (AV_ATE - AV_DE));
  const sumiu = k >= 1;
  const brilha = bump(a, AV_ATE - 0.05, 0.6);
  const ov: OvelhaPijamaProps = {
    expr: a < M.manda - 0.1 ? "feliz" : "ri", piscar: pisca(a, 11), gorro: 0, vira: envia && !sumiu ? 0.5 : 0.25,
    olhar: envia && !sumiu ? [6, -6] : [5, 5],
    maoD: [64, -110], maoE: tap > 0 ? [lerp(-60, 30, tap), lerp(-90, -128, tap)] : [-60, -90],
    objD: (
      <g transform="translate(-4 -40) rotate(-10)">
        <rect x={-30} y={-54} width={60} height={108} rx={10} fill="#2e2230" stroke={L} strokeWidth={4} />
        <clipPath id="fncm2"><rect x={-25} y={-49} width={50} height={98} rx={7} /></clipPath>
        <image clipPath="url(#fncm2)" href={staticFile("curtos/09-portas/app/home.png")} x={-25} y={-49} width={50} height={108} preserveAspectRatio="xMidYMin slice" />
        <rect x={-25} y={-49} width={50} height={98} rx={7} fill="#fff" opacity={0.6 * tap} />
      </g>
    ),
  };
  return (
    <g>
      <QuartoF a={a} id="fnf2" sus={1} ov={ov} />
      {envia && !sumiu && (
        <g transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(pang + 30)}) scale(${f1(lerp(0.9, 0.45, k))})`} opacity={1 - c01((k - 0.85) / 0.15)}>
          <AviaoPapel rastro a={a} />
        </g>
      )}
      {brilha > 0.01 && <g opacity={brilha}><Brilhos a={a} pts={[[AV1[0] - 30, AV1[1] + 10, 26], [AV1[0] + 40, AV1[1] - 50, 16], [AV1[0] - 80, AV1[1] - 70, 14]]} /></g>}
    </g>
  );
};
const camF2 = (a: number, de: number, ate: number): Cam => [ir(a, de, ate, 1.16, 1.08), ir(a, de, ate, 640, 650), ir(a, de, ate, 1000, 880)];
/** ela dorme em paz: o próprio quadro 0 com susto 0 e sem nuvem (mesmo quarto, mesma câmera) */
const cenaF2b = (a: number) => <CenaQuadro0 a={a} susto={0} nuvem={0} bote={0.45} pulo={0} id="fnq0" />;
const camF2b = (a: number, de: number, ate: number): Cam => [ir(a, de, ate, 1.07, Q0.cam.z0), ir(a, de, ate, 590, Q0.cam.x), ir(a, de, ate, 950, Q0.cam.y)];

// ================================================================== LOOP · últimos 0,5 s = QUADRO 0
// tempo do loop t = a − FIM: vai de −0,51 a −1/30 no último quadro; o quadro 0 do vídeo é t = 0 (mesmas curvas boteQuadro0/puloQuadro0).
const cenaLoop = (a: number) => {
  const t = a - FIM;
  const nuvem = ir(t, -0.44, -0.2, 0, 1, lin);
  const susto = ir(t, -0.2, -0.1, 0, 1, lin);
  return <CenaQuadro0 a={t} susto={susto} nuvem={nuvem} bote={boteQuadro0(t)} pulo={puloQuadro0(t)} id="fnq0L" />;
};
const hudLoop = (a: number) => <PlacaQuadro0 a={a - FIM} de={S.loop - FIM + 0.06} />;

// ================================================================== planos
const leveC = (z0: number, z1: number, x: number, y: number) => (a: number, de: number, ate: number): Cam => [ir(a, de, ate, z0, z1), x, y];
export const PLANOS_FINAL: Plano[] = [
  // m1 · "Agora repara na marca." — o selo do HUD rola até o centro; a Bíblia abre
  { de: S.m1, xfade: 0.25, cam: leveC(1.0, 1.03, 540, 960), cena: cenaMarca, hud: seloHud },
  // m2 · "Nenhum sonho de Deus na Bíblia mandou…" — o sonho de José encaixa na página
  { de: S.m2, flash: false, cam: (a, de, ate) => [ir(a, de, ate, 1.03, 1.06), 540, ir(a, de, ate, 960, 985)], cena: cenaMarca, hud: seloHud },
  // m2b · "…alguém contra o que ele já tinha falado." — o bilhete da mulher de Pilatos encaixa; concordam
  { de: S.m2b, flash: false, cam: (a, de, ate) => [ir(a, de, ate, 1.06, 1.1), ir(a, de, ate, 540, 600), ir(a, de, ate, 985, 1010)], cena: cenaMarca, hud: seloHud },
  // m3 · Dt 13 — a nuvem roxa "se cumpre", laça e puxa a ovelha pra longe da luz; X; a corda arrebenta
  { de: S.m3, xfade: 0.22, cam: camM3, cena: cenaM3, hud: hudM3 },
  // m4 · "confere." — o selo racha e vira o carimbo CONFERE (golpe principal)
  { de: S.m4, xfade: 0.2, cam: camM4, cena: cenaM4 },
  // m5 · "Sonhou? Confere com o que tá escrito." — a lupa
  { de: S.m5, xfade: 0.22, cam: leveC(1.0, 1.05, 540, 1000), cena: cenaM5 },
  // o1 · "Então Deus não fala mais por sonho? Fala."
  { de: S.o1, xfade: 0.25, cam: leveC(1.0, 1.05, 540, 900), cena: cenaO1 },
  // o1b · At 2:17 — os velhos sonham
  { de: S.o1b, xfade: 0.25, cam: camO1b, cena: cenaO1b, hud: hudO1b },
  // o2 · de noite → de dia; a página se escreve; sol na Bíblia
  { de: S.o2, xfade: 0.25, cam: camO2, cena: cenaO2 },
  // o2b · "E ele não se contradiz." — nuvem = página
  { de: S.o2b, xfade: 0.22, cam: leveC(1.0, 1.05, 540, 900), cena: cenaO2b },
  // f1 · madrugada: acorda, coração apertado, pega o celular
  { de: S.f1, xfade: 0.25, cam: camF1, cena: cenaF1 },
  // f1b · o celular: ícone verde de lado, o app da Bíblia abre
  { de: S.f1b, xfade: 0.2, cam: leveC(1.0, 1.05, 540, 900), cena: cenaF1b, hud: hudF1b },
  // f2 · manda: aviãozinho pela janela
  { de: S.f2, xfade: 0.22, cam: camF2, cena: cenaF2 },
  // f2b · dorme em paz (quadro 0 sem pesadelo)
  { de: S.f2b, xfade: 0.27, cam: camF2b, cena: cenaF2b },
  // loop · últimos 0,5 s = QUADRO 0
  { de: S.loop, xfade: 0.15, cam: () => [Q0.cam.z0, Q0.cam.x, Q0.cam.y], cena: cenaLoop, hud: hudLoop },
];

// ================================================================== som
export const SFX_FINAL: { t: number; sfx: string; forca?: number }[] = [
  { t: M.agora + 0.05, sfx: "whoosh", forca: 0.4 },
  { t: M.marca1 + 0.3, sfx: "papel", forca: 0.4 },
  { t: CARTAS[0].ate, sfx: "brilho", forca: 0.4 },
  { t: CARTAS[1].ate, sfx: "brilho", forca: 0.4 },
  { t: M.deut, sfx: "carimbo", forca: 0.6 },
  { t: M.sonho3, sfx: "pop", forca: 0.4 },
  { t: M.levar, sfx: "whoosh", forca: 0.45 },
  { t: M.nao3, sfx: "baque", forca: 0.55 },
  { t: M.confere, sfx: "carimbo", forca: 1 },
  { t: M.escrito5, sfx: "brilho", forca: 0.45 },
  { t: M.fala, sfx: "brilho", forca: 0.4 },
  { t: M.atos, sfx: "carimbo", forca: 0.55 },
  { t: M.sonhar, sfx: "coral", forca: 0.35 },
  { t: M.dia, sfx: "sino", forca: 0.35 },
  { t: M.contradiz, sfx: "brilho", forca: 0.45 },
  { t: M.coracao, sfx: "tum", forca: 0.35 },
  { t: M.abre, sfx: "whoosh", forca: 0.35 },
  { t: M.bibliaF + 0.05, sfx: "brilho", forca: 0.45 },
  { t: AV_DE, sfx: "whoosh", forca: 0.45 },
];
