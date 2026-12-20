// Ep. 21 — MÓDULO ITEM 2 (Balaão, Nm 22:21-33), de T.I2a − 0,12 até T.I3a − 0,12. ids SVG com prefixo "i2". Tudo ancorado na fala (w/T).
// Roteiro de cor: estrada entre vinhas e muros de pedra, sol forte (VINHA, MURO) → espada de fogo laranja → rua de HOJE de dia (semáforo).
//   p1  "Dois: o anjo no meio do caminho."      estrada vista de frente entre os dois muros (Nm 22:24); câmera avança; em "meio" um anjo
//                                                pequeno de luz aparece lá no meio da estrada. Cartinha 2 acende. Letreiro O ANJO NO MEIO / DO CAMINHO.
//   p2  "Balaão ia pelo caminho errado."        de lado, andando: Balaão carrancudo na jumenta contando moedas; a placa CAMINHO / ERRADO
//                                                brota do chão em "caminho" e assenta em "errado" (ele nem olha).
//   p3  "A jumenta viu…"                        close: a jumenta para; em "viu" olhão arregalado, orelhas em pé, "!" (Balaão segue nas moedas).
//   p4  "…um anjo com espada"                   POV da jumenta (entre as orelhas, que tremem): o anjo no meio da estrada; em "espada" ergue a espada de fogo.
//   p5  "e saiu da estrada três vezes."         contador 1-2-3: (1) pula pro campo; (2) espreme o pé do Balaão no muro ("AI!");
//                                                (3) deita no meio da estrada. Balaão fumega.
//   p6  "Ele bateu nela."                       (mesmo plano, câmera entra) Balaão ergue o cajado e desce: só arco de movimento + "AI!" dela.
//   p7  "Até que a jumenta falou."              GOLPE cômico: ela vira a cabeça devagar (cara de "sério?"), pausa, e FALA: balão O QUE EU TE FIZ?;
//                                                o queixo do Balaão cai até a jumenta; o cajado cai da mão.
//   p8  "E o anjo disse:"                       close no Balaão: luz dourada entra pela direita, os olhos se abrem (Nm 22:31), ele vê e despenca.
//   p9  "se ela não tivesse desviado, você tinha morrido."  o anjo grande, firme, espada abaixada; Balaão de cara no chão tremendo;
//                                                a jumenta convencida pisca em "desviado". CarimboRef NM 22:33.
//   p10 "Às vezes o anjo não tira o obstáculo." HOJE: a ovelha "você" parada no sinal vermelho, batendo o pé, olha o relógio, bufa.
//   p11 "Ele é o obstáculo."                    a câmera abre: quem segura a placa PARE na esquina é o anjinho, sorrindo (pisca).
//                                                GOLPE em "obstáculo": CarimboRef ELE É O OBSTÁCULO. Um carro passa zunindo na frente (ninguém se machuca);
//                                                o sinal abre.
import React from "react";
import { Easing } from "remotion";
import type { Plano, Cam, Pt } from "./comum";
import { T, w, W, ir, pk, tremor, amassa, L, FONTE, VERM, ANJO2, LUZ_ANJO } from "./comum";
import { Hud21 } from "./elenco21";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import { arco } from "../../estilo/dinamica";
import { Letreiro9, CarimboRef } from "../../curtos/09-portas/elenco_portas";
import { EspadaFogo } from "../09-nao-tenha-medo/elenco";
import { Anjo } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import { OvelhaFam } from "../20-maldicao-de-familia/elenco20";
import { BalaoFala20 } from "../20-maldicao-de-familia/elenco_final";
import { PlacaPare } from "../20-maldicao-de-familia/elenco_item2";
import {
  Jumenta, Balaao, BalaaoProstrado, PlacaErrado, FundoLado, FundoFrente, OrelhasPOV, FundoRua, Semaforo, CarroLado, Relogio, Vapor, Moeda, Bolsa, CajadoB,
  Estrelinhas, ArcoGolpe, Exclama, Susto, Poeira, ContadorBadge, MuroPedra, Videira, bocaJumenta, cabecaJumenta, BALAAO2, QueixoBalaao,
} from "./elenco_item2";
import type { JumentaProps } from "./elenco_item2";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const f1 = (n: number) => n.toFixed(1);
const fr = (v: number) => v - Math.floor(v);
const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** piscada: fecha ~0,1 s a cada ~2,4 s (fase k) */
const pisca = (a: number, k: number) => fr(a * 0.42 + k * 0.37) < 0.045;
/** câmera com tremor */
const camT = (c: Cam, a: number, hits: number[], amp = 14): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [c[0], c[1] - dx / c[0], c[2] - dy / c[0]];
};
const camPara = (a: number, t0: number, t1: number, c0: Cam, c1: Cam, ease = io): Cam => {
  const k = ir(a, t0, t1, 0, 1, ease);
  return [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k), lerp(c0[2], c1[2], k)];
};
/** mundo → tela, com a mesma trava de borda da montagem */
const tela = (c: Cam, p: Pt): Pt => {
  const [z, x, y] = c;
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return [(p[0] - cx) * z + 540, (p[1] - cy) * z + 960];
};
/** clarão do golpe (hud) */
const Clarao: React.FC<{ a: number; t: number; cor?: string; op?: number }> = ({ a, t, cor = "#fff6dc", op = 0.5 }) => {
  const k = op * bump(a, t, 0.02, 0.3);
  return k > 0.01 ? <rect x={0} y={0} width={1080} height={1920} fill={cor} opacity={k} /> : null;
};
/** etiqueta (cartão de papel inclinado), coordenadas de tela */
const Tag: React.FC<{ txt: string; x: number; y: number; k: number; cor?: string; tam?: number; rot?: number; fundo?: string }> = ({ txt, x, y, k, cor = L, tam = 62, rot = -4, fundo = "#fffaf0" }) => {
  if (k <= 0.001) return null;
  const wd = txt.length * tam * 0.52 + tam * 0.9, h = tam * 1.3;
  const d = `M${f1(-wd / 2 - 4)} ${f1(-h / 2 + 3)} L${f1(wd / 2 + 2)} ${f1(-h / 2 - 2)} L${f1(wd / 2 + 5)} ${f1(h / 2 + 1)} L${f1(-wd / 2 - 2)} ${f1(h / 2 + 4)} Z`;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1(k)})`}>
      <path d={d} fill="#000" opacity={0.25} transform="translate(8 10)" />
      <path d={d} fill={fundo} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <text x={0} y={f1(tam * 0.36)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} letterSpacing={1.5}>{txt}</text>
    </g>
  );
};
/** texto de grito ("AI!") com contorno */
const Grito: React.FC<{ txt: string; x: number; y: number; k: number; tam?: number; rot?: number; cor?: string }> = ({ txt, x, y, k, tam = 70, rot = -8, cor = VERM }) =>
  k > 0.01 ? (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1(k)})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke="#fffaf0" strokeWidth={12} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>{txt}</text>
    </g>
  ) : null;
/** abertura da boca enquanto a narração fala as palavras do bloco (a partir da palavra `desde`) */
const falaBoca = (a: number, bloco: string, desde: number, ate = 1e9) => {
  const p = W.words.find((x) => x.block === bloco && x.start >= desde - 0.01 && x.start <= ate && a >= x.start - 0.03 && a <= x.end + 0.02);
  return p ? 0.45 + 0.55 * Math.abs(Math.sin((a - p.start) * 17)) : 0;
};
/** espada de fogo presa na mão (origem = mão). ang: −90 = em pé; 90 = apontando pro chão. k = acende (0..1) */
const EspadaNaMao: React.FC<{ a: number; ang: number; k?: number; comp?: number }> = ({ a, ang, k = 1, comp = 300 }) => (
  k > 0.01 ? (
    <g transform={`rotate(${f1(ang)}) scale(${f1(k)})`}>
      <g transform={`translate(${comp / 2 - 35} 0)`}><EspadaFogo a={a} comp={comp} /></g>
    </g>
  ) : null
);

// ------------------------------------------------------------------ marcas na fala
const M = {
  dois: w("I2a", "Dois:"), anjoA: w("I2a", "anjo"), meio: w("I2a", "meio"), caminhoA: w("I2a", "caminho."),
  balaao: w("I2b", "Balaão"), caminhoB: w("I2b", "caminho"), errado: w("I2b", "errado."), aB: w("I2b", "A"), jumentaB: w("I2b", "jumenta"), viu: w("I2b", "viu"),
  anjoB: w("I2b", "anjo"), espada: w("I2b", "espada"), eB: w("I2b", "e"), saiu: w("I2b", "saiu"), estrada: w("I2b", "estrada"), tres: w("I2b", "três"), vezes: w("I2b", "vezes."),
  ele: w("I2c", "Ele"), bateu: w("I2c", "bateu"), nela: w("I2c", "nela."), ate: w("I2c", "Até"), jumentaC: w("I2c", "jumenta"), falou: w("I2c", "falou."),
  eD: w("I2d", "E"), anjoD: w("I2d", "anjo"), disse: w("I2d", "disse:"), se: w("I2d", "se"), ela: w("I2d", "ela"), naoD: w("I2d", "não"), desviado: w("I2d", "desviado,"),
  voce: w("I2d", "você"), morrido: w("I2d", "morrido."),
  as: w("I2e", "Às"), anjoE: w("I2e", "anjo"), tira: w("I2e", "tira"), obst1: w("I2e", "obstáculo.", 1), eleE: w("I2e", "Ele"), obst2: w("I2e", "obstáculo.", 2),
};
// inícios dos planos
const P1 = T.I2a - 0.12, P2 = T.I2b - 0.12, P3 = M.aB - 0.12, P4 = M.anjoB - 0.04, P5A = M.eB - 0.02, P5B = M.estrada - 0.08, P5C = M.tres - 0.08;
const P7 = M.ate - 0.12, P8 = M.eD + 0.06, P9 = M.se - 0.08, P10 = T.I2e - 0.12, P11 = M.eleE - 0.12;
export const FIM_ITEM2 = T.I3a - 0.12;
/** golpes principais do item 2 */
const HIT_FALA = M.falou - 0.1, HIT_OBST = M.obst2;

const hudBase = (a: number) => <Hud21 a={a} />;

// ================================================================== p1 — a estrada entre os muros, vista de frente
const cena1 = (a: number) => {
  const kA = ir(a, M.meio - 0.2, M.meio + 0.45, 0, 1, sai);
  const pulso = 1 + 0.06 * Math.sin(a * 5);
  const pass = ir(a, P1, P2, 0, 1, lin);
  return (
    <g>
      <FundoFrente a={a} id="i2f1" />
      {/* passarinhos atravessando o céu */}
      <g transform={`translate(${f1(lerp(-80, 1160, pass))} ${f1(700 - 40 * pass)})`} filter="url(#t2)">
        {[0, 1].map((i) => <path key={i} transform={`translate(${i * 46} ${i * 18})`} d={`M-16 0 q8 ${f1(-10 + 6 * Math.sin(a * 14 + i))} 16 0 q8 ${f1(-10 + 6 * Math.sin(a * 14 + i))} 16 0`} stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      </g>
      {/* o anjo, pequeno, lá no meio do caminho */}
      {kA > 0.01 && (
        <g transform={`translate(540 1060) scale(${f1(0.42 * (0.85 + 0.15 * kA))})`} opacity={kA}>
          <ellipse cx={0} cy={-190} rx={f1(300 * pulso)} ry={f1(360 * pulso)} fill={LUZ_ANJO} opacity={0.55} filter="url(#bri2)" />
          <g filter="url(#t2)"><Pessoa2 id="i2an1" {...ANJO2} expr="calmo" maoE={[-66, -128]} maoD={[66, -128]} /></g>
        </g>
      )}
      {kA > 0.01 && <g transform="translate(540 990)"><Susto k={bump(a, M.meio + 0.1, 0.1, 0.5)} r={110} /></g>}
    </g>
  );
};
const cam1: Plano["cam"] = (a) => [ir(a, P1, P2, 1.0, 1.16, lin), 540, 1010];
const hud1 = (a: number) => (
  <g>
    <Hud21 a={a} />
    <Letreiro9 a={a} de={M.anjoA - 0.1} linhas={["O ANJO NO MEIO", "DO CAMINHO"]} destaque="ANJO" y={575} tam={86} id="i2L1" />
  </g>
);

// ================================================================== cavaleiro (Balaão em cima da jumenta) — coordenadas da jumenta
type Cav = { expr?: "calmo" | "firme" | "espanto" | "clama" | "fala"; maoE?: Pt; maoD?: Pt; objE?: React.ReactNode; objD?: React.ReactNode; incl?: number; vira?: number;
  queixo?: number; vapor?: number; bravo?: number; dy?: number; piscar?: boolean; brava?: number; queixoFora?: boolean };
const Cavaleiro: React.FC<{ a: number; id: string; c: Cav }> = ({ a, id, c }) => (
  <g transform={`translate(-6 ${f1(-112 + (c.dy ?? 0))}) scale(0.78)`}>
    <Balaao id={id} a={a} expr={c.expr ?? "firme"} maoE={c.maoE ?? [-40, -150]} maoD={c.maoD ?? [46, -160]} objE={c.objE} objD={c.objD} incl={c.incl ?? 0} vira={c.vira ?? 0}
      queixo={c.queixo} vapor={c.vapor} bravo={c.bravo} piscar={c.piscar} brava={c.brava} queixoFora={c.queixoFora} />
  </g>
);
/** moeda pulando da mão (contando) */
const MoedaConta: React.FC<{ a: number; fase?: number }> = ({ a, fase = 0 }) => {
  const t = fr(a * 1.6 + fase);
  const y = -36 - 70 * Math.sin(Math.PI * t);
  return <g transform={`translate(4 ${f1(y)})`}><Moeda r={13} gira={t * 3} /></g>;
};
const J = (props: JumentaProps & { x: number; y: number; s: number; sq?: [number, number] }) => {
  const { x, y, s, sq = [1, 1], ...p } = props;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s * sq[0])} ${f1(s * sq[1])})`} filter="url(#t2)">
      <Jumenta {...p} />
    </g>
  );
};

// ================================================================== p2 — Balaão no caminho errado (de lado, andando)
const CH2 = 1250, J2 = { x: 400, s: 1.5 };
const sx2 = (a: number) => (a - P2) * 80;
/** a placa fica no pé do muro (paralaxe 0,9) e assenta em x≈190 no "errado" */
const placaX = (a: number) => 135 + (sx2(M.errado) - sx2(a)) * 0.9;
const cena2 = (a: number) => {
  const kP = pk(a, M.caminhoB - 0.06, 0.45);
  const carimba = amassa(a, [M.errado - 0.04], 0.12, 0.3);
  return (
    <g>
      <FundoLado a={a} id="i2l2" sx={sx2(a)} chao={CH2} />
      {kP > 0.01 && (
        <g transform={`translate(${f1(placaX(a))} ${CH2 - 14}) scale(${f1(0.72 * carimba[0])} ${f1(0.72 * kP * carimba[1])})`} filter="url(#t2)">
          <PlacaErrado a={a} k={kP} />
        </g>
      )}
      <J a={a} id="i2j2" x={J2.x} y={CH2} s={J2.s} anda={1} olho={pisca(a, 2) ? "fechado" : "normal"} orelha={0.45 + 0.1 * Math.sin(a * 2)}>
        <Cavaleiro a={a} id="i2b2" c={{ expr: "firme", incl: 7, vira: 0.12, maoE: [-34, -150], objE: <Bolsa />, maoD: [40, -170], objD: <MoedaConta a={a} />, piscar: pisca(a, 5) }} />
      </J>
    </g>
  );
};
const cam2: Plano["cam"] = (a) => [ir(a, P2, P3, 1.04, 1.1, lin), 470, 990];

// ================================================================== p3 — a jumenta VIU (close)
const CH3 = 1530, J3 = { x: 200, s: 2.3 };
const PARA3 = M.viu - 0.12;
const sx3 = (a: number) => 60 * (Math.min(a, PARA3) - P3) + sx2(P3);
const cena3 = (a: number) => {
  const viu = a >= M.viu - 0.1;
  const sq = amassa(a, [M.viu - 0.1], 0.1, 0.3);
  const pulo = 26 * bump(a, M.viu - 0.02, 0.08, 0.25);
  const cab = cabecaJumenta(0, 0);
  const luz = ir(a, M.viu - 0.15, M.viu + 0.3, 0, 1, sai);
  return (
    <g>
      <FundoLado a={a} id="i2l3" sx={sx3(a)} chao={CH3 - 60} />
      {/* luz do anjo chegando pela direita */}
      {luz > 0.01 && <ellipse cx={1180} cy={900} rx={420} ry={700} fill={LUZ_ANJO} opacity={0.6 * luz} filter="url(#bri2)" />}
      <J a={a} id="i2j3" x={J3.x} y={CH3 - pulo} s={J3.s} sq={sq} anda={viu ? 0 : 0.8} olho={viu ? "arregalado" : pisca(a, 2) ? "fechado" : "normal"} olhar={[3, 0]}
        orelha={ir(a, M.viu - 0.14, M.viu + 0.02, 0.45, 1, sai)} treme={viu ? 0.8 : 0}>
        <Cavaleiro a={a} id="i2b3" c={{ expr: "firme", incl: 8, vira: 0.15, maoE: [-34, -150], objE: <Bolsa />, maoD: [40, -170], objD: <MoedaConta a={a} fase={0.3} />, piscar: pisca(a, 1) }} />
      </J>
      <g transform={`translate(${f1(J3.x + (cab[0] + 30) * J3.s)} ${f1(CH3 + (cab[1] - 130) * J3.s)}) rotate(10)`}>
        <Exclama k={pk(a, M.viu - 0.08, 0.3)} />
      </g>
    </g>
  );
};
const cam3: Plano["cam"] = (a) => [ir(a, P3, P4, 1.0, 1.05, lin), 520, 960];

// ================================================================== p4 — POV: o anjo com espada no meio da estrada
const AN4 = { x: 540, y: 1250, s: 1.5 };
const cena4 = (a: number) => {
  const kE = pk(a, M.espada - 0.1, 0.4);
  const sobe = ir(a, M.espada - 0.3, M.espada - 0.05, 0, 1, sai);
  const maoD: Pt = [lerp(70, 104, sobe), lerp(-140, -196, sobe)];
  const brilho = 0.55 + 0.15 * Math.sin(a * 4) + 0.3 * bump(a, M.espada - 0.05, 0.05, 0.5);
  return (
    <g>
      <FundoFrente a={a} id="i2f4" luz={0.35} />
      <ellipse cx={AN4.x} cy={AN4.y - 300 * AN4.s} rx={360} ry={470} fill={LUZ_ANJO} opacity={brilho} filter="url(#bri2)" />
      <g transform={`translate(${AN4.x} ${AN4.y}) scale(${AN4.s})`} filter="url(#t2)">
        <Pessoa2 id="i2an4" {...ANJO2} expr="calmo" maoE={[-70, -130]} maoD={maoD} piscar={pisca(a, 3)}
          objD={<EspadaNaMao a={a} ang={-90} k={kE} comp={290} />} />
      </g>
      <g transform="translate(540 1600) scale(0.86)"><OrelhasPOV a={a} treme={0.7} alerta={1} /></g>
    </g>
  );
};
const cam4: Plano["cam"] = (a) => [ir(a, P4, P5A, 1.0, 1.09, lin), 540, 1080];

// ================================================================== p5 — 1-2-3 (saiu da estrada três vezes)
const CONTA = [M.saiu - 0.02, M.estrada - 0.02, M.tres - 0.02];
const hudConta = (a: number, ate = 1e9) => (
  <g opacity={1 - c01((a - ate) / 0.25)}>
    {[0, 1, 2].map((i) => {
      const k = pk(a, CONTA[i], 0.35);
      const atual = CONTA.reduce((s, t, j) => (a >= t ? j : s), -1);
      return <g key={i} transform={`translate(${330 + i * 150} 530) rotate(${[-6, 3, -3][i]})`}><ContadorBadge n={i + 1} k={k} ativo={atual === i} /></g>;
    })}
  </g>
);
/** o anjo de pé na estrada (de lado) com a espada em pé — fica na borda direita dos planos do 1-2-3 */
const AnjoEstrada: React.FC<{ a: number; id: string; x: number; y: number; s: number }> = ({ a, id, x, y, s }) => (
  <g>
    <ellipse cx={x} cy={y - 290 * s} rx={260 * s} ry={360 * s} fill={LUZ_ANJO} opacity={0.55} filter="url(#bri2)" />
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#t2)">
      <Pessoa2 id={id} {...ANJO2} expr="firme" vira={-0.4} maoE={[-70, -130]} maoD={[104, -196]} piscar={pisca(a, 6)} objD={<EspadaNaMao a={a} ang={-90} comp={260} />} />
    </g>
  </g>
);

// ---- (1) pula pro campo
const CH5 = 1180;
const cena5a = (a: number) => {
  const t0 = M.saiu - 0.1, t1 = t0 + 0.36;
  const [x, y] = arco(a, t0, t1, [440, CH5], [330, CH5 + 190], 170, io);
  const sq = amassa(a, [t1], 0.2, 0.3);
  const quica = -36 * bump(a, t0 + 0.2, 0.12, 0.22);
  const rot = a > t0 && a < t1 ? -8 * Math.sin(((a - t0) / (t1 - t0)) * Math.PI) : 0;
  return (
    <g>
      <FundoLado a={a} id="i2l5a" sx={900} chao={CH5} frente="campo" />
      <AnjoEstrada a={a} id="i2an5a" x={810} y={CH5} s={1.1} />
      <g transform={`rotate(${f1(rot)} ${f1(x)} ${f1(y)})`}>
        <J a={a} id="i2j5a" x={x} y={y} s={1.45} sq={sq} anda={0} olho="arregalado" orelha={1} olhar={[4, 0]}>
          <Cavaleiro a={a} id="i2b5a" c={{ expr: "espanto", maoE: [-90, -230], maoD: [90, -236], dy: quica, objE: <Bolsa /> }} />
        </J>
      </g>
      {/* moedas voando */}
      {[0, 1, 2].map((i) => {
        const k = c01((a - t0 - 0.12) / 0.55);
        if (k <= 0 || k >= 1) return null;
        const mx = 420 + (i - 1) * 110 * k, my = 820 - 220 * Math.sin(Math.PI * k) + 300 * k * k;
        return <g key={i} transform={`translate(${f1(mx)} ${f1(my)})`}><Moeda r={16} gira={k * 4 + i} /></g>;
      })}
      <g transform={`translate(330 ${CH5 + 190})`}><Poeira k={c01((a - t1) / 0.45)} larg={170} /></g>
    </g>
  );
};
const cam5a: Plano["cam"] = (a) => [ir(a, P5A, P5B, 1.04, 1.08, lin), 520, 1050];

// ---- (2) espreme o pé do Balaão no muro
const CH5B = 1420, MURO5B = 1310;
const cena5b = (a: number) => {
  const tHit = M.estrada + 0.02;
  const enc = ir(a, P5B, tHit, 0, 1, entra);
  const x = lerp(520, 470, enc), y = lerp(CH5B - 20, CH5B, enc);
  const esmaga = c01((a - tHit) / 0.08);
  const s = 2.0;
  // pé do Balaão (perna pendurada pra fora da manta), coordenadas da jumenta
  const peLocal: Pt = [22, -54];
  const pe: Pt = [x + peLocal[0] * s, Math.min(MURO5B - 4, y + peLocal[1] * s)];
  return (
    <g>
      <FundoLado a={a} id="i2l5b" sx={1400} chao={CH5B - 40} />
      <J a={a} id="i2j5b" x={x} y={y} s={s} anda={0} olho={a > tHit ? "aperta" : "arregalado"} orelha={a > tHit ? 0.15 : 0.9} incl={a > tHit ? 6 : 0}>
        <Cavaleiro a={a} id="i2b5b" c={{ expr: a > tHit ? "clama" : "espanto", maoE: [-100, -220], maoD: [96, -226], incl: a > tHit ? -10 : 0, piscar: a > tHit }} />
      </J>
      {/* muro da frente (cobre as pernas da jumenta) */}
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-60 + i * 330} ${MURO5B + 24})`}><Videira s={1.3} seed={i + 4} /></g>)}
      <MuroPedra x0={-300} x1={1400} y0={MURO5B} y1={2000} sx={300} per={190} />
      {/* perna + pé (sandália) achatado em cima do muro */}
      <g filter="url(#t2)">
        <path d={`M${f1(x + 8 * s)} ${f1(y - 120 * s)} L${f1(pe[0])} ${f1(pe[1] - 14)}`} stroke={L} strokeWidth={48} strokeLinecap="round" />
        <path d={`M${f1(x + 8 * s)} ${f1(y - 120 * s)} L${f1(pe[0])} ${f1(pe[1] - 14)}`} stroke={BALAAO2.tunica} strokeWidth={38} strokeLinecap="round" />
        <g transform={`translate(${f1(pe[0])} ${f1(MURO5B)}) scale(${f1(1 + 0.8 * esmaga)} ${f1(1 - 0.6 * esmaga)})`}>
          <ellipse cx={20} cy={-34} rx={60} ry={34} fill={BALAAO2.pele} stroke={L} strokeWidth={5} />
          <path d="M-14 -62 q30 18 62 0 M30 -66 l6 60" stroke="#8a5631" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      </g>
      <g transform={`translate(${f1(pe[0] + 20)} ${MURO5B - 70})`}><Estrelinhas a={a} k={esmaga} r={90} /></g>
      <Grito txt="AI!" x={x - 250} y={y - 330 * s} k={pk(a, tHit + 0.04, 0.3)} tam={110} rot={-10} />
    </g>
  );
};
const cam5b: Plano["cam"] = (a) => camT([1.0, 520, 870], a, [M.estrada + 0.02], 8);

// ---- (3) deita + (p6) bateu nela
const CH5C = 1250, J5C = { x: 430, s: 1.55 }, SELA = -40;
const DEITA = M.tres + 0.02;
const ERGUE = M.bateu - 0.2, GOLPE_CAJ = M.bateu + 0.02, ERGUE2 = M.nela + 0.15;
/** estado do Balaão/cajado nos planos 5c–7 (coordenadas da Pessoa2) */
const cajado = (a: number): { mao: Pt; ang: number } => {
  // segurando de pé → ergue (antecipação) → desce (golpe) → ergue de novo (ameaça, até a jumenta falar) → solta
  const kE = ir(a, ERGUE, GOLPE_CAJ - 0.06, 0, 1, sai);
  const kG = ir(a, GOLPE_CAJ - 0.06, GOLPE_CAJ + 0.08, 0, 1, entra);
  const kE2 = ir(a, ERGUE2, ERGUE2 + 0.35, 0, 1, io);
  const parado: Pt = [-70, -150], alto: Pt = [-50, -300], baixo: Pt = [-112, -150];
  let mao: Pt = [lerp(parado[0], alto[0], kE), lerp(parado[1], alto[1], kE)];
  let ang = lerp(-8, 30, kE);
  if (kG > 0) { mao = [lerp(alto[0], baixo[0], kG), lerp(alto[1], baixo[1], kG)]; ang = lerp(30, -120, kG); }
  if (kE2 > 0) { mao = [lerp(baixo[0], alto[0], kE2), lerp(baixo[1], alto[1], kE2)]; ang = lerp(-120, 26, kE2) + 4 * Math.sin(a * 9) * kE2; }
  return { mao, ang };
};
const deitaK = (a: number) => ir(a, DEITA - 0.06, DEITA + 0.2, 0, 1, entra);
const QUEIXO = M.falou + 0.3, SOLTA = M.falou + 0.5;
/** Balaão nos planos 5c, 6 e 7 */
const cavalo57 = (a: number, id: string): Cav => {
  const cj = cajado(a);
  const bravo = ir(a, DEITA + 0.3, DEITA + 0.7, 0, 1) * (1 - ir(a, HIT_FALA, HIT_FALA + 0.15, 0, 1));
  const espanto = a >= HIT_FALA + 0.04;
  const queixo = ir(a, QUEIXO - 0.06, QUEIXO + 0.12, 0, 175, entra) + 14 * bump(a, QUEIXO + 0.14, 0.02, 0.25);
  const solto = a >= SOLTA;
  void id;
  return {
    expr: espanto ? "espanto" : a < DEITA + 0.3 && a > DEITA - 0.1 ? "espanto" : "firme",
    maoE: solto ? [-104, -196] : cj.mao, objE: solto ? undefined : <CajadoB ang={cj.ang} />,
    maoD: espanto ? [104, -196] : [60, -150], objD: espanto ? undefined : <Bolsa />,
    bravo, vapor: bravo, queixo, brava: espanto ? 0 : 1,
    dy: -30 * bump(a, DEITA + 0.12, 0.06, 0.3), vira: espanto ? 0.35 : 0.1,
  };
};
const cena5c = (a: number) => {
  const dk = deitaK(a);
  const sq = amassa(a, [DEITA + 0.14], 0.12, 0.3);
  const aiK = pk(a, GOLPE_CAJ + 0.12, 0.3) * (1 - ir(a, GOLPE_CAJ + 0.9, GOLPE_CAJ + 1.05, 0, 1));
  const doeu = a > GOLPE_CAJ + 0.04 && a < GOLPE_CAJ + 0.75;
  const cj = cajado(a);
  // ponto da mão esquerda do Balaão em coordenadas de cena (pra pôr o arco de movimento)
  const s = J5C.s, sb = 0.78 * s;
  const maoCena: Pt = [J5C.x + (SELA - 6 + cj.mao[0] * 0.78) * s, CH5C + (-112 + 92 * dk) * s + cj.mao[1] * sb];
  return (
    <g>
      <FundoLado a={a} id="i2l5c" sx={1900} chao={CH5C} />
      <J a={a} id="i2j5c" x={J5C.x} y={CH5C} s={s} sq={sq} deita={dk} anda={0} selaX={SELA} olho={doeu ? "aperta" : dk > 0.5 ? (pisca(a, 3) ? "fechado" : "normal") : "arregalado"}
        orelha={doeu ? 0 : 0.7} olhar={[4, -2]}>
        <Cavaleiro a={a} id="i2b5c" c={cavalo57(a, "i2b5c")} />
      </J>
      <g transform={`translate(${f1(maoCena[0])} ${f1(maoCena[1])})`}>
        <ArcoGolpe k={c01((a - (GOLPE_CAJ - 0.06)) / 0.36)} r={250} de={-70} ate={-200} />
      </g>
      <Grito txt="AI!" x={650} y={CH5C - 400 * s} k={aiK} tam={84} rot={10} />
      <g transform={`translate(${J5C.x} ${CH5C})`}><Poeira k={c01((a - DEITA - 0.12) / 0.5)} larg={260} /></g>
    </g>
  );
};
const C5C_0: Cam = [1.04, 500, 1000], C5C_1: Cam = [1.25, 480, 960];
const cam5c: Plano["cam"] = (a) => camPara(a, M.ele - 0.1, M.ele + 0.3, C5C_0, C5C_1, sai);
const hud5 = (a: number) => (
  <g>
    <Hud21 a={a} />
    {hudConta(a, M.ele - 0.1)}
  </g>
);

// ================================================================== p7 — A JUMENTA FALOU (golpe cômico)
const VIRA0 = M.ate + 0.06, VIRA1 = M.jumentaC + 0.02;
const C7_0: Cam = [1.55, 480, 880], C7_1: Cam = [1.62, 485, 880];
const cam7base = (a: number): Cam => {
  const c = camPara(a, P7, HIT_FALA - 0.05, C7_0, C7_1, lin);
  const z = c[0] + 0.07 * ir(a, HIT_FALA - 0.04, HIT_FALA + 0.06, 0, 1, sai);
  return [z, c[1], c[2]];
};
const cam7: Plano["cam"] = (a) => camT(cam7base(a), a, [HIT_FALA, QUEIXO + 0.12], 12);
const fala7 = (a: number) => (a > HIT_FALA - 0.05 && a < M.falou + 0.75 ? 0.4 + 0.6 * Math.abs(Math.sin((a - HIT_FALA) * 15)) : 0);
const cena7 = (a: number) => {
  const vira = ir(a, VIRA0, VIRA1, 0, 1, io);
  const solto = a >= SOLTA;
  // o cajado cai da mão depois do queixo
  const kc = c01((a - SOLTA) / 0.35);
  const s = J5C.s;
  const cav = cavalo57(a, "i2b7");
  return (
    <g>
      <FundoLado a={a} id="i2l7" sx={1900} chao={CH5C} />
      <J a={a} id="i2j7" x={J5C.x} y={CH5C} s={s} deita={1} anda={0} selaX={SELA} olhaTras={vira} boca={fala7(a)}
        olho={vira < 0.5 ? "normal" : a < HIT_FALA - 0.1 ? "meio" : "normal"} orelha={0.6} olhar={[2, 0]}>
        <Cavaleiro a={a} id="i2b7" c={{ ...cav, queixoFora: true }} />
      </J>
      {/* o queixo caído vai por cima da manta (até o lombo da jumenta) */}
      {(cav.queixo ?? 0) > 1 && (
        <g transform={`translate(${J5C.x} ${CH5C}) scale(${s}) translate(${SELA - 6} ${92 - 112}) scale(0.78)`} filter="url(#t2)">
          <QueixoBalaao queixo={cav.queixo ?? 0} vira={cav.vira} />
        </g>
      )}
      {solto && kc < 1 && (
        <g transform={`translate(${f1(J5C.x + (SELA - 120) * s + 60 * kc)} ${f1(CH5C - 300 * s + 380 * kc * kc)}) rotate(${f1(30 - 200 * kc)})`} filter="url(#t2)">
          <CajadoB ang={0} />
        </g>
      )}
      {solto && kc >= 1 && <g transform={`translate(${f1(J5C.x - 60 * s)} ${CH5C + 40}) rotate(-84)`}><CajadoB ang={0} /></g>}
    </g>
  );
};
const hud7 = (a: number) => {
  const c = cam7base(a);
  const boca = tela(c, [J5C.x + bocaJumenta(1, 1)[0] * J5C.s, CH5C + bocaJumenta(1, 1)[1] * J5C.s]);
  const B: Pt = [610, 610];
  const kB = pk(a, HIT_FALA, 0.32);
  return (
    <g>
      <Hud21 a={a} />
      <g transform={`translate(${B[0]} ${B[1]}) rotate(-2)`}>
        <BalaoFala20 w={500} h={240} cauda={[boca[0] - B[0] - 10, boca[1] - B[1] - 40]} linhas={["O QUE EU", "TE FIZ?"]} tam={92} k={kB} destaque="TE FIZ?" />
      </g>
      <Clarao a={a} t={HIT_FALA} op={0.35} />
    </g>
  );
};

// ================================================================== p8 — os olhos do Balaão se abrem (close) e ele despenca
const B8 = { x: 440, y: 1660, s: 2.45 };
const ABRE = M.anjoD - 0.1, CAI = M.disse + 0.32;
const cena8 = (a: number) => {
  const luz = ir(a, P8, ABRE + 0.1, 0, 1, sai);
  const viu = a >= ABRE;
  const cai = ir(a, CAI, CAI + 0.3, 0, 1, entra);
  const raios = (
    <g transform="translate(1180 760)" opacity={0.55 * luz}>
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} transform={`rotate(${f1(150 + i * 12 + 3 * Math.sin(a * 1.5 + i))})`} d="M0 -18 L1500 -90 L1500 90 L0 18 Z" fill="#fff3c4" />
      ))}
    </g>
  );
  return (
    <g>
      <FundoLado a={a} id="i2l8" sx={2300} chao={1360} sol={false} luz={luz * 0.8} />
      <ellipse cx={1150} cy={800} rx={520} ry={760} fill={LUZ_ANJO} opacity={0.8 * luz} filter="url(#bri2)" />
      {raios}
      <g transform={`translate(${B8.x} ${f1(B8.y + 1150 * cai)}) rotate(${f1(10 * cai)}) scale(${B8.s})`} filter="url(#t2)">
        <Balaao id="i2b8" a={a} expr={viu ? "espanto" : "firme"} vira={viu ? 0.55 : 0.1} incl={viu ? -4 : 3}
          maoE={viu ? [-104, -196 - 40 * cai] : [-66, -128]} maoD={viu ? [104, -196 - 40 * cai] : [66, -128]} bravo={viu ? 0 : 0.7} vapor={viu ? 0 : 0.6} brava={viu ? 0 : 1} />
        {/* rosto banhado da luz do anjo (lado direito) */}
        <ellipse cx={30} cy={-300} rx={46} ry={56} fill="#fff1b8" opacity={0.35 * luz} />
        <g transform="translate(6 -300)"><Susto k={viu ? c01((a - ABRE) / 0.25) * (1 - cai) : 0} r={96} /></g>
      </g>
      {/* a jumenta deitada (o lombo com a manta) embaixo */}
      <g transform={`translate(620 ${2070}) scale(2.6)`} filter="url(#t2)">
        <path d="M-300 0 C-300 -120 -160 -170 0 -170 C160 -170 300 -120 300 0 Z" fill="#aa9d91" stroke={L} strokeWidth={4} />
        <path d="M-120 -168 C-60 -176 40 -176 100 -168 L110 -60 C40 -52 -60 -52 -128 -60 Z" fill="#3f7a8c" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-126 -78 C-60 -70 40 -70 108 -78" stroke="#edbd4f" strokeWidth={5} fill="none" />
      </g>
      <g transform="translate(470 1500)"><Poeira k={c01((a - CAI - 0.28) / 0.5)} larg={340} /></g>
    </g>
  );
};
const cam8: Plano["cam"] = (a) => [ir(a, P8, ABRE, 1.0, 1.02, lin) + 0.08 * ir(a, ABRE, ABRE + 0.25, 0, 1, sai), 500, 960];

// ================================================================== p9 — o anjo fala; Balaão de cara no chão; a jumenta convencida
const CH9 = 1190, AN9 = { x: 690, s: 1.85 };
const cena9 = (a: number) => {
  const gesto = ir(a, M.ela - 0.18, M.ela + 0.1, 0, 1, sai) * (1 - ir(a, M.desviado + 0.5, M.desviado + 0.8, 0, 1, io));
  const maoE: Pt = [lerp(-66, -118, gesto), lerp(-128, -196, gesto)];
  const boca = falaBoca(a, "I2d", M.se);
  const convencida = a >= M.desviado - 0.08 && a < M.morrido + 0.4;
  const chega = 1 - ir(a, P9, P9 + 0.25, 0, 1, sai);
  return (
    <g>
      <FundoLado a={a} id="i2l9" sx={600} chao={CH9} luz={0.35} />
      <ellipse cx={AN9.x} cy={CH9 - 330 * AN9.s} rx={420} ry={600} fill={LUZ_ANJO} opacity={0.65 + 0.08 * Math.sin(a * 3)} filter="url(#bri2)" />
      <J a={a} id="i2j9" x={-40} y={CH9} s={1.55} anda={0} olho={convencida ? (a < M.desviado + 0.5 ? "pisca" : "meio") : pisca(a, 4) ? "fechado" : "normal"} sorri={convencida}
        corar={convencida ? 1 : 0} orelha={0.85} olhar={[4, 0]} manta />
      <g transform={`translate(${AN9.x} ${CH9}) scale(${AN9.s})`} filter="url(#t2)">
        <Pessoa2 id="i2an9" {...ANJO2} expr={boca > 0 ? "fala" : "firme"} boca={boca} vira={-0.25} maoE={maoE} maoD={[74, -140]} piscar={pisca(a, 2)}
          objD={<EspadaNaMao a={a} ang={100} comp={180} />} />
      </g>
      <g transform={`translate(330 ${f1(CH9 + 14 - 40 * chega)}) scale(1.6)`} filter="url(#t2)">
        <BalaaoProstrado a={a} treme={a > M.morrido - 0.05 ? 1.8 : 1} />
      </g>
      {convencida && <g transform={`translate(${-40 + 200 * 1.55} ${CH9 - 330 * 1.55})`}><Estrelinhas a={a} k={pk(a, M.desviado - 0.08, 0.3) * (1 - ir(a, M.desviado + 0.8, M.desviado + 1.0, 0, 1))} r={50} /></g>}
    </g>
  );
};
const cam9: Plano["cam"] = (a) => [ir(a, P9, P10, 1.0, 1.08, lin), 520, 940];
const hud9 = (a: number) => (
  <g>
    <Hud21 a={a} />
    <CarimboRef a={a} de={M.se + 0.22} txt="NM 22:33" x={390} y={540} s={1.05} rot={-7} id="i2nm" />
  </g>
);

// ================================================================== p10/p11 — HOJE: o sinal vermelho e quem segura a placa
const CALC = 1010, PE_RUA = 1120;
const OV = { x: 300, s: 1.45 }, SEM = { x: 120, h: 250 }, ANJ = { x: 770, s: 1.5 };
const VERDE = M.obst2 + 1.15, CARRO0 = M.obst2 + 0.5, CARRO1 = CARRO0 + 0.5;
const ovelhaRua = (a: number, id: string) => {
  const relogio = ir(a, M.anjoE - 0.15, M.anjoE + 0.1, 0, 1, sai) * (1 - ir(a, M.obst1 + 0.6, M.obst1 + 0.9, 0, 1, io));
  const bufa = bump(a, M.obst1 + 0.05, 0.1, 0.7);
  const carroPassa = a >= CARRO0 + 0.12 && a < VERDE;
  const anda = a >= VERDE + 0.1;
  const maoE: Pt = relogio > 0.01 ? [lerp(-34, -64, relogio), lerp(-108, -168, relogio)] : [-34, -108];
  const bate = anda ? 0 : 0.16 * Math.abs(Math.sin(a * (a > M.obst1 ? 12 : 8)));
  return (
    <g>
      <g transform={`translate(${OV.x} ${PE_RUA + (anda ? 20 * ir(a, VERDE + 0.1, VERDE + 0.5, 0, 1) : 0)}) scale(${f1(OV.s * (anda ? 1 + 0.05 * ir(a, VERDE + 0.1, VERDE + 0.5, 0, 1) : 1))})`} filter="url(#t2)">
        <OvelhaFam id={id} papel="voce" expr={carroPassa ? "surpresa" : anda ? "feliz" : "firme"} reacao={carroPassa}
          maoE={maoE} maoD={[34, -108]} objE={<Relogio a={a} />} olhar={relogio > 0.5 ? [-7, 4] : [-6, -5]}
          incl={relogio > 0.5 ? -8 : bufa * 6 * Math.sin(a * 20)} vira={relogio > 0.5 ? -0.3 : -0.15} passo={anda ? 0.5 * Math.abs(Math.sin(a * 7)) : bate}
          piscar={pisca(a, 7)} />
      </g>
      {/* bufada pelo nariz */}
      <Vapor a={a} k={bufa} x={OV.x - 70} y={PE_RUA - 175 * OV.s} s={0.9} dir={-1} />
      <Vapor a={a} k={bufa} x={OV.x + 70} y={PE_RUA - 175 * OV.s} s={0.9} dir={1} />
    </g>
  );
};
const ruaBase = (a: number, id: string) => (
  <g>
    <FundoRua a={a} id={id} calc={CALC} />
    <g transform={`translate(${SEM.x} ${PE_RUA - 30})`} filter="url(#t2)"><Semaforo a={a} verde={a >= VERDE ? 1 : 0} h={SEM.h} /></g>
  </g>
);
const cena10 = (a: number) => (
  <g>
    {ruaBase(a, "i2r10")}
    {ovelhaRua(a, "i2ov10")}
  </g>
);
const C10: Cam = [2.05, 290, 880];
const cam10: Plano["cam"] = (a) => [C10[0] + ir(a, P10, P11, 0, 0.08, lin), C10[1], C10[2]];
const hud10 = (a: number) => (
  <g>
    <Hud21 a={a} />
    <Tag txt="HOJE" x={640} y={520} k={pk(a, P10 + 0.15, 0.35)} tam={70} rot={-5} cor={VERM} />
  </g>
);
const cena11 = (a: number) => {
  const piscaA = a > M.obst2 - 0.25 && a < M.obst2 + 0.3;
  const kc = c01((a - CARRO0) / (CARRO1 - CARRO0));
  const abaixa = ir(a, VERDE + 0.05, VERDE + 0.4, 0, 1, io);
  const placa = (
    <g transform={`rotate(${f1(-14 - 10 * abaixa)})`}>
      <rect x={-7} y={-110} width={14} height={240} rx={5} fill="#9aa3a3" stroke={L} strokeWidth={3.4} />
      <g transform={`translate(0 -170) scale(0.55) rotate(${f1(3 * Math.sin(a * 2.4))})`}><PlacaPare /></g>
    </g>
  );
  return (
    <g>
      {ruaBase(a, "i2r11")}
      {ovelhaRua(a, "i2ov11")}
      <g transform={`translate(${ANJ.x} ${PE_RUA}) scale(${ANJ.s})`} filter="url(#t2)">
        <Anjo id="i2anj11" a={a} pose="pe" expr={piscaA ? "pisca" : a > VERDE ? "feliz" : "sorri"} vira={-0.25} maoE={[-104, -150]} objE={placa}
          maoD={a > M.obst2 + 0.2 && a < VERDE ? [96, -150] : [66, -96]} asasAbertas={0.3} bate={0.25 * Math.sin(a * 4)} brilho={0.45} />
      </g>
      {/* o carro passa zunindo na frente (ela estava parada: ninguém se machuca) */}
      {kc > 0 && kc < 1 && (
        <g transform={`translate(${f1(lerp(-520, 1640, kc))} ${PE_RUA + 215}) scale(0.95)`} filter="url(#t2)"><CarroLado a={a} vel={1} /></g>
      )}
    </g>
  );
};
const C11_0: Cam = [1.62, 300, 880], C11_1: Cam = [1.05, 520, 900];
const cam11base = (a: number): Cam => {
  const c = camPara(a, P11, P11 + 0.5, C11_0, C11_1, sai);
  return [c[0] + ir(a, P11 + 0.5, FIM_ITEM2, 0, 0.04, lin), c[1], c[2]];
};
const cam11: Plano["cam"] = (a) => camT(cam11base(a), a, [HIT_OBST], 14);
const hud11 = (a: number) => (
  <g>
    <Hud21 a={a} />
    <CarimboRef a={a} de={HIT_OBST} txt="ELE É O OBSTÁCULO" x={470} y={508} s={1.06} rot={-4} id="i2ob" />
    <Clarao a={a} t={HIT_OBST} op={0.32} />
  </g>
);

// ================================================================== planos
export const PLANOS_ITEM2: Plano[] = [
  { de: P1, xfade: 0.22, cam: cam1, cena: cena1, hud: hud1 },
  { de: P2, xfade: 0.22, cam: cam2, cena: cena2, hud: hudBase },
  { de: P3, flash: false, cam: cam3, cena: cena3, hud: hudBase },
  { de: P4, flash: false, cam: cam4, cena: cena4, hud: hudBase },
  { de: P5A, flash: false, cam: cam5a, cena: cena5a, hud: hud5 },
  { de: P5B, flash: false, cam: cam5b, cena: cena5b, hud: hud5 },
  { de: P5C, flash: false, cam: cam5c, cena: cena5c, hud: hud5 },
  { de: P7, flash: false, cam: cam7, cena: cena7, hud: hud7 },
  { de: P8, flash: false, cam: cam8, cena: cena8, hud: hudBase },
  { de: P9, xfade: 0.2, cam: cam9, cena: cena9, hud: hud9 },
  { de: P10, xfade: 0.27, cam: cam10, cena: cena10, hud: hud10 },
  { de: P11, flash: false, cam: cam11, cena: cena11, hud: hud11 },
];

/** efeitos sonoros do item 2 (instante exato da ação) */
export const SFX_ITEM2: { t: number; sfx: string; forca?: number }[] = [
  { t: M.dois, sfx: "brilho", forca: 0.5 },
  { t: M.anjoA - 0.08, sfx: "pop", forca: 0.4 },
  { t: M.meio - 0.1, sfx: "coral", forca: 0.3 },
  { t: M.balaao, sfx: "moedas", forca: 0.45 },
  { t: M.errado - 0.04, sfx: "carimbo", forca: 0.55 },
  { t: M.viu - 0.08, sfx: "pop", forca: 0.55 },
  { t: M.espada - 0.08, sfx: "impacto_luz", forca: 0.75 },
  { t: M.saiu - 0.08, sfx: "whoosh", forca: 0.5 },
  { t: M.estrada + 0.02, sfx: "pedra", forca: 0.6 },
  { t: DEITA + 0.12, sfx: "baque", forca: 0.6 },
  { t: GOLPE_CAJ, sfx: "whoosh", forca: 0.55 },
  { t: GOLPE_CAJ + 0.12, sfx: "zurro", forca: 0.45 },
  { t: HIT_FALA, sfx: "pop", forca: 1 },
  { t: QUEIXO + 0.12, sfx: "tum", forca: 0.7 },
  { t: ABRE, sfx: "brilho", forca: 0.65 },
  { t: CAI + 0.28, sfx: "baque", forca: 0.7 },
  { t: M.se + 0.22, sfx: "carimbo", forca: 0.6 },
  { t: M.desviado - 0.05, sfx: "plim", forca: 0.35 },
  { t: P10 + 0.1, sfx: "buzina", forca: 0.2 },
  { t: M.obst1 + 0.05, sfx: "vento", forca: 0.35 },
  { t: P11 + 0.02, sfx: "whoosh", forca: 0.5 },
  { t: HIT_OBST, sfx: "carimbo", forca: 1 },
  { t: CARRO0 + 0.15, sfx: "whoosh", forca: 0.7 },
  { t: VERDE, sfx: "plim", forca: 0.35 },
];
