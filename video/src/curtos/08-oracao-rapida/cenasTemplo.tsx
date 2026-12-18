// Curto 08 — MÓDULO TEMPLO (item 2, Lc 18:9-14): D1 ("Dois: Ó Deus, tem misericórdia de mim, pecador. O cobrador de impostos nem
// levantou os olhos.") · D2 ("O fariseu orou bonito e comprido. Quem voltou justificado foi o da frase curta.").
// Faixa: T.D1 − 0,17 até T.E1 − 0,17. ids SVG com prefixo "t8". Tudo ancorado na fala (w/T/TF).
// RITMO CALMO: 5 planos, 1–2 coisas animando por vez, letreiro um por vez; tremor/hit-stop/clarão SÓ no "justificado".
//   t1  "Dois: Ó Deus,"  carimbo "2" cai e voa pro slot 2. Pátio do Templo de dia (santuário, colunas, pedra clara, fiéis rezando);
//       o FARISEU na frente de braços erguidos, o PUBLICANO lá no fundo, no canto, junto da coluna. Em "Ó" ele começa a bater
//       no peito e a câmera vai chegando nele.
//   t2  "tem misericórdia de mim, pecador."  plano médio do publicano (cabeça baixa, batendo no peito, bolsinha de moedas);
//       balão simples com a frase entrando palavra por palavra; cronômetro dourado "3 s"; etiqueta LC 18:13.
//   t3  "O cobrador de impostos nem levantou os olhos."  close: olhos pro chão, lágrima, mão no peito.
//       Letreiro NEM LEVANTOU / OS OLHOS.
//   t4  "O fariseu orou bonito e comprido."  o fariseu (tallit com franjas azuis, filactério, peito estufado) de braços erguidos;
//       um rolo de fala sai da boca e não para de crescer (EU JEJUO DUAS VEZES… / EU DOU O DÍZIMO… / NÃO SOU COMO ESSE AÍ…),
//       dobra e enrola no chão; cronômetro "10 min" girando; os fiéis bocejam. Letreiro BONITO / E COMPRIDO.
//   t5  "Quem voltou justificado foi o da frase curta."  plano aberto com os dois; "justificado" = HIT (único tremor): facho
//       de luz dourada SÓ no publicano, carimbo dourado JUSTIFICADO, ele ergue o olhar surpreso; o rolo do fariseu despenca e
//       enrola nele mesmo. Etiqueta LC 18:14. Letreiro O DA FRASE / CURTA. Termina resolvido (corte seco pra cruz).
import { React, Easing, T, w, ir, pk, q, Etiqueta, FONTE, COR, VERM, TINTA, VERDE, DOURADO, INICIO, tremor, amassa, L } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { congela } from "../../estilo/dinamica";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ceu2, Sol2, Nuvem2, Morro2, Passaros2 } from "../../estilo/v2/cenario2";
import { Fio } from "../../estilo/v2/base";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Cintila } from "../05-celular-na-cama/elenco_terceiro";
import { Glow } from "../06-anjo-na-casa/elenco_casa_anjo";
import {
  Publicano, Fariseu, FIEIS, Pos, Gota, CronoBolso, Rolo, caminho, Coluna, Santuario, Piso, BalaoReza, CarimboOuro,
} from "./elenco_templo";
import type { Seg, Frase } from "./elenco_templo";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const lin = (x: number) => x;
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** Etiqueta usa quadros absolutos do vídeo (o vídeo começa em a = −INICIO) */
const fr = (t: number) => q(t + INICIO);
const mixP = (p: Pt, r: Pt, t: number): Pt => [mix(p[0], r[0], t), mix(p[1], r[1], t)];
/** câmera com tremor */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 14): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};
/** posição na TELA de um ponto da cena com a câmera [z,x,y] (mesma trava da montagem) */
const naTela = (p: Pt, [z, x, y]: Cam): Pt => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return [(p[0] - cx) * z + 540, (p[1] - cy) * z + 960];
};
/** batida no peito: 0 = mão afastada, 1 = encostou (contatos em t0 + per·(n + 0,5)) */
const batida = (a: number, t0: number, per = 0.62) => {
  if (a < t0) return 0;
  const ph = ((a - t0) / per) % 1;
  return ph < 0.5 ? io(ph / 0.5) : 1 - io((ph - 0.5) / 0.5);
};
const contato = (a: number, t0: number, per = 0.62) => {
  if (a < t0 + per * 0.5) return 0;
  const ph = ((a - t0) / per + 0.5) % 1; // 0 no contato
  return ph < 0.35 ? 1 - ph / 0.35 : 0;
};
const maoBate = (k: number): Pt => mixP([46, -176], [8, -204], k);

// ------------------------------------------------------------------ marcas na fala
const M = {
  dois: w("D1", "Dois"), o: w("D1", "Ó"), deus: w("D1", "Deus"), tem: w("D1", "tem"), miser: w("D1", "misericórdia"), de: w("D1", "de"),
  mim: w("D1", "mim"), pecador: w("D1", "pecador"), o2: w("D1", "O", 2), cobrador: w("D1", "cobrador"), impostos: w("D1", "impostos"),
  nem: w("D1", "nem"), levantou: w("D1", "levantou"), os: w("D1", "os"), olhos: w("D1", "olhos"),
  fariseu: w("D2", "fariseu"), orou: w("D2", "orou"), bonito: w("D2", "bonito"), e: w("D2", "e"), comprido: w("D2", "comprido"),
  quem: w("D2", "Quem"), voltou: w("D2", "voltou"), just: w("D2", "justificado"), foi: w("D2", "foi"), o3: w("D2", "o", 2),
  da: w("D2", "da"), frase: w("D2", "frase"), curta: w("D2", "curta"),
};
// inícios dos planos
const S1 = T.D1 - 0.17, S2 = M.miser - 0.08, S3 = M.o2 - 0.08, S4 = T.D2 - 0.08, S5 = M.quem - 0.08;
const FIM = T.E1 - 0.17;
/** o único golpe do módulo */
const HIT = M.just;
/** o publicano começa a bater no peito */
const BATE = M.o - 0.12;

// ------------------------------------------------------------------ rastreador "1 · 2 · 3" (igual aos curtos 06/07, com ícones)
const SLOT_X = [118, 195, 272], SLOT_Y = 330;
const VOO = 0.5, CHEGA = 0.78; // o carimbo "2" fica VOO s e chega ao rastreador em CHEGA s
const ACENDE2 = M.dois + CHEGA;

const Visto: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-12 0 L-3 9 L13 -9" stroke={TINTA} strokeWidth={9} />
    <path d="M-12 0 L-3 9 L13 -9" stroke="#fffaf0" strokeWidth={4.4} />
  </g>
);

/** ícone do slot (centro na origem, cabe em r≈22): 0 = mãozinha saindo da água, 1 = cabeça baixa, 2 = cruz */
const IconeSlot: React.FC<{ i: number; cor: string; linha: string }> = ({ i, cor, linha }) => {
  const st = { fill: cor, stroke: linha, strokeWidth: 2.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  if (i === 0) {
    const ded: [number, number, number, number][] = [[-7, -2, -9, -15], [-2.4, -3, -3, -19], [2.4, -3, 3, -19], [7, -2, 9, -15]];
    return (
      <g transform="translate(0 -2)">
        {ded.map(([x0, y0, x1, y1], j) => <path key={j} d={`M${x0} ${y0} L${x1} ${y1}`} stroke={linha} strokeWidth={7.4} strokeLinecap="round" />)}
        <path d="M-9 4 L-17 -4" stroke={linha} strokeWidth={7.4} strokeLinecap="round" />
        {ded.map(([x0, y0, x1, y1], j) => <path key={`b${j}`} d={`M${x0} ${y0} L${x1} ${y1}`} stroke={cor} strokeWidth={3.6} strokeLinecap="round" />)}
        <path d="M-9 4 L-17 -4" stroke={cor} strokeWidth={3.6} strokeLinecap="round" />
        <rect x={-10.5} y={-6} width={21} height={20} rx={7} {...st} />
        <path d="M-23 12 q5.75 -6 11.5 0 q5.75 6 11.5 0 q5.75 -6 11.5 0 q5.75 6 11.5 0 L23 24 L-23 24 Z" fill="#bfe3f5" stroke={linha} strokeWidth={2.6} strokeLinejoin="round" />
      </g>
    );
  }
  if (i === 1)
    return (
      <g>
        <path d="M-19 17 C-18 4 -8 -2 2 1 C11 4 17 10 19 17 Z" {...st} />
        <g transform="rotate(36 2 2)">
          <circle cx={2} cy={-9} r={10.5} {...st} />
          <path d="M11 -7 l4 3 l-4 1.5" {...st} strokeWidth={2.2} />
          <path d="M3 -8 q3 2 6 0" stroke={linha} strokeWidth={2.2} fill="none" strokeLinecap="round" />
        </g>
      </g>
    );
  return (
    <g>
      <rect x={-4.5} y={-19} width={9} height={37} rx={2} {...st} />
      <rect x={-13} y={-10} width={26} height={9} rx={2} {...st} />
    </g>
  );
};

const Rastreador: React.FC<{ a: number }> = ({ a }) => (
  <g transform="translate(195 330) rotate(-2) translate(-195 -330)" filter="url(#tintaFixa)">
    <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={TINTA} opacity={0.22} transform="translate(6 9)" />
    <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={COR.papelClaro} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
    {[156.5, 233.5].map((x) => <circle key={x} cx={x} cy={SLOT_Y} r={5.5} fill={TINTA} />)}
    {SLOT_X.map((x, i) => {
      const feito = i === 0;
      const ativo = i === 1 && a >= ACENDE2;
      // o "2" balança esperando até o carimbo chegar
      const espera = i === 1 && !ativo ? Math.sin(a * 7) * 7 : 0;
      const pop = ativo ? 0.6 + 0.4 * pk(a, ACENDE2, 0.4) : 1;
      const pul = ativo ? 1.12 + 0.05 * Math.sin(a * 6) : 1;
      const fundo = feito ? VERDE : ativo ? VERM : "#e6d7b8";
      const corI = feito || ativo ? "#fffaf0" : "#cdbd9c";
      const linI = feito || ativo ? TINTA : "#a8977a";
      return (
        <g key={i} transform={`translate(${x} ${SLOT_Y}) rotate(${f1(espera)}) scale(${f1(pop * pul)})`}>
          {ativo && <circle r={40 + 4 * Math.sin(a * 6)} fill="none" stroke={DOURADO} strokeWidth={6} opacity={0.75} />}
          <circle r={30} fill={fundo} stroke={TINTA} strokeWidth={4.5} />
          <IconeSlot i={i} cor={corI} linha={linI} />
          {feito && <g transform="translate(22 -22)"><circle r={13} fill={VERDE} stroke={TINTA} strokeWidth={3} /><Visto s={0.75} /></g>}
        </g>
      );
    })}
  </g>
);

/** carimbo grande "2": cai, amassa e assenta em M.dois; em +VOO voa pro rastreador */
const Carimbo2: React.FC<{ a: number; x: number; y: number; r?: number; rot?: number }> = ({ a, x, y, r = 140, rot = -10 }) => {
  const t = M.dois;
  if (a < t - 0.14 || a > t + CHEGA) return null;
  const kk = c01((a - (t - 0.14)) / 0.5);
  const s0 = kk < 0.28 ? mix(2.2, 0.9, (kk / 0.28) ** 2) : kk < 0.6 ? mix(0.9, 1.05, (kk - 0.28) / 0.32) : mix(1.05, 1, (kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const v = io(c01((a - t - VOO) / (CHEGA - VOO)));
  const tx = mix(x, SLOT_X[1], v), ty = mix(y, SLOT_Y, v) - Math.sin(v * Math.PI) * 110;
  const s = s0 * mix(1, 30 / r, v);
  const op = c01(kk * 4) * (v > 0.92 ? 1 - (v - 0.92) / 0.08 : 1);
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot * (1 - v))}) scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`} opacity={op} filter="url(#tintaFixa)">
      <circle r={r} fill="#fffaf0" opacity={0.9} />
      <circle r={r} fill="none" stroke={VERM} strokeWidth={14} />
      <circle r={r - 22} fill="none" stroke={VERM} strokeWidth={5} />
      <text y={r * 0.46} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 1.3} fill={VERM}>2</text>
      {[0, 1, 2, 3, 4].map((i) => {
        const g = -Math.PI / 2 + (i - 2) * 0.42;
        return <g key={i} transform={`translate(${f1(Math.cos(g) * (r - 11))} ${f1(Math.sin(g) * (r - 11))})`}><Cintila r={9} cor={VERM} /></g>;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ letreiro de papel (cada parte pode entrar depois: `on`)
type Parte = { t: string; cor?: string; on?: boolean };
const Letreiro: React.FC<{ x?: number; y: number; linhas: Parte[][]; tam: number; ks: number[]; rot?: number; sq?: [number, number] }> = ({ x = 540, y, linhas, tam, ks, rot = -2, sq = [1, 1] }) => {
  const k0 = ks[0] ?? 0;
  if (k0 <= 0.001) return null;
  const largs = linhas.map((l, i) => l.reduce((s, p) => s + p.t.length, 0) * tam * 0.5 * (i === 0 ? 1 : c01((ks[i] ?? 0) * 1.5)));
  const nVis = 1 + linhas.slice(1).reduce((s, _, i) => s + c01((ks[i + 1] ?? 0) * 1.5), 0);
  const wd = Math.max(...largs) + tam * 0.9, lh = tam * 1.08, h = lh * nVis + tam * 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${f1(k0 * sq[0])} ${f1(k0 * sq[1])})`} filter="url(#tintaFixa)">
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={TINTA} opacity={0.22} transform="translate(8 12)" />
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={COR.papelClaro} stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
      {linhas.map((l, i) => {
        const k = ks[i] ?? 0;
        if (k <= 0.001) return null;
        const yb = -h / 2 + tam * 0.25 + lh * i + lh * 0.5;
        return (
          <g key={i} transform={`translate(0 ${f1(yb)}) scale(${f1(k)})`}>
            <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} letterSpacing={1.5}>
              {l.map((p, j) => <tspan key={j} fill={p.cor ?? TINTA} opacity={p.on === false ? 0 : 1}>{p.t}</tspan>)}
            </text>
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== CENÁRIO: pátio do Templo (plano aberto)
const PEDRA = "#f2e5c7";
const HORIZ = 1180;
/** colunata lateral (pórtico de um lado): lado −1 = esquerda, 1 = direita */
const COLS: { x: number; y: number; w: number; h: number }[] = [
  { x: 1040, y: 1450, w: 74, h: 960 },
  { x: 902, y: 1302, w: 56, h: 650 },
  { x: 800, y: 1226, w: 44, h: 505 },
];
const Portico: React.FC<{ lado: 1 | -1; ate?: number }> = ({ lado, ate = 3 }) => {
  const X = (x: number) => (lado === 1 ? x : 1080 - x);
  const pol = (ps: Pt[]) => ps.map(([x, y], i) => `${i ? "L" : "M"}${X(x)} ${y}`).join(" ") + " Z";
  return (
    <g strokeLinejoin="round">
      {/* teto e parede do fundo do pórtico (sombra) */}
      <path d={pol([[1200, 540], [760, 752], [760, HORIZ], [1200, HORIZ + 40]])} fill="#e2cfa6" stroke={L} strokeWidth={4} />
      <path d={pol([[1200, 540], [760, 752], [760, HORIZ], [1200, HORIZ + 40]])} fill="#7a6c94" opacity={0.14} />
      <Fio d={`M${X(1200)} 760 L${X(760)} 860 M${X(1200)} 980 L${X(760)} 1010`} sw={2.4} op={0.2} cor={L} />
      {/* entablamento */}
      <path d={pol([[1200, 452], [760, 716], [760, 752], [1200, 548]])} fill={PEDRA} stroke={L} strokeWidth={4} />
      <path d={pol([[1200, 470], [760, 724], [760, 732], [1200, 488]])} fill="#e9b949" />
      {COLS.slice(0, ate).map((c, i) => <Coluna key={i} x={X(c.x)} y={c.y} w={c.w} h={c.h} />)}
    </g>
  );
};

const FundoPatio: React.FC<{ a: number; id: string }> = ({ a, id }) => (
  <g>
    <Ceu2 tipo="dia" id={id} />
    <Sol2 x={868} y={600} r={40} />
    <Nuvem2 x={200 + a * 7 - 29 * 7} y={560} s={0.9} op={0.95} />
    <Nuvem2 x={700 - a * 5 + 29 * 5} y={470} s={0.7} op={0.9} espelha />
    <Passaros2 pts={[[Math.round(300 + (a - 29) * 60), 640, 0.9], [Math.round(340 + (a - 29) * 60), 664, 0.7], [Math.round(-120 + (a - 29) * 45), 600, 0.8]]} />
    <Morro2 longe d="M-200 1080 C40 1000 260 990 460 1030 C640 1060 800 990 1000 1000 C1120 1006 1220 1030 1300 1060 L1300 1300 L-200 1300 Z" cor="#cdd8b8" />
    <Piso y0={HORIZ} />
    <Santuario x={540} y={HORIZ} s={0.92} a={a} />
    <Portico lado={-1} />
    <Portico lado={1} />
  </g>
);

// ---- gente do pátio aberto
const FAR = { x: 290, y: 1780, s: 1.45 };
const PUB = { x: 925, y: 1392, s: 0.84 };
const FIEIS_PATIO = [
  { x: 572, y: 1262, s: 0.5, i: 0, f: 0 },
  { x: 690, y: 1238, s: 0.46, i: 1, f: 1.3 },
  { x: 462, y: 1222, s: 0.44, i: 2, f: 2.1 },
];
/** fiel rezando (mãos juntas ou erguidas), balançando devagar */
const FielReza: React.FC<{ a: number; i: number; f: number; id: string }> = ({ a, i, f, id }) => {
  const balanca = Math.sin(a * 2.2 + f);
  const ergue = i === 1;
  const mE: Pt = ergue ? [-100, -250 + balanca * 8] : [-12, -196];
  const mD: Pt = ergue ? [100, -254 - balanca * 8] : [12, -196];
  return (
    <g transform={`rotate(${f1(balanca * 2)} 0 0)`}>
      <Pessoa2 id={id} {...FIEIS[i]} expr={ergue ? "calmo" : "olhos-fechados"} maoE={mE} maoD={mD} incl={ergue ? -4 : 6 * Math.sin(a * 1.1 + f)} piscar={ergue && pisca(a, i * 2)} />
    </g>
  );
};

// ================================================================== t1 — "Dois: Ó Deus," (pátio aberto)
const cenaPatio1 = (a: number) => {
  const bate = batida(a, BATE);
  const [sx, sy] = amassa(a, [BATE + 0.31, BATE + 0.93], 0.06, 0.22);
  const boca = 0.5 + 0.5 * Math.sin(a * 21);
  const bal = Math.sin(a * 2.6);
  return (
    <g>
      <FundoPatio a={a} id="t8c1" />
      {FIEIS_PATIO.map((p, k) => (
        <Pos key={k} x={p.x} y={p.y} s={p.s}><FielReza a={a} i={p.i} f={p.f} id={`t8F1${k}`} /></Pos>
      ))}
      {/* publicano no canto, junto da coluna */}
      <Pos x={PUB.x} y={PUB.y} s={PUB.s} sq={[sx, sy]} rot={-2}>
        <Publicano id="t8P1" a={a} baixos expr="triste" incl={10} maoD={a >= BATE ? maoBate(bate) : [-10, -170]} maoE={a >= BATE ? [-66, -126] : [-30, -164]} />
      </Pos>
      {/* fariseu na frente, braços erguidos */}
      <Pos x={FAR.x} y={FAR.y} s={FAR.s} sq={[1, 1 + 0.015 * bal]}>
        <Fariseu id="t8R1" expr={Math.floor(a * 2.4) % 3 === 2 ? "sorri" : "fala"} boca={boca} incl={-3 + bal * 2} vira={0.15} maoE={[-112, -296 + bal * 6]} maoD={[112, -300 - bal * 6]} />
      </Pos>
    </g>
  );
};
const camPatio1: Plano["cam"] = (a) => {
  const u = ir(a, M.o - 0.25, S2 + 0.05, 0, 1, io);
  return [mix(1.0, 1.26, u) + 0.02 * ir(a, S1, M.o, 0, 1, lin), mix(540, 760, u), mix(960, 1160, u)];
};
const hudPatio1 = (a: number) => (
  <g>
    <Carimbo2 a={a} x={540} y={760} r={140} rot={-10} />
    <Rastreador a={a} />
  </g>
);

// ================================================================== t2 — "tem misericórdia de mim, pecador." (plano médio)
const PUB2 = { x: 590, y: 1722, s: 1.85 };
const cenaPub2 = (a: number) => {
  const bate = batida(a, BATE);
  const ct = contato(a, BATE);
  const [sx, sy] = amassa(a, [BATE + 0.31 + 0.62 * Math.floor((a - BATE - 0.31) / 0.62)], 0.045, 0.24);
  const boca = 0.5 + 0.5 * Math.sin(a * 23);
  const fala = a < M.pecador + 0.55;
  return (
    <g>
      <Ceu2 tipo="dia" id="t8c2" />
      <Nuvem2 x={300 + (a - S2) * 10} y={420} s={0.8} op={0.9} />
      {/* parede do santuário (pedra clara, faixa dourada) com o portal ao fundo à esquerda */}
      <rect x={-100} y={520} width={1280} height={820} fill={PEDRA} stroke={L} strokeWidth={4} />
      <rect x={-100} y={516} width={1280} height={30} fill="#e9b949" stroke={L} strokeWidth={4} />
      <g stroke={L} strokeWidth={2.6} opacity={0.2}>
        {[640, 760, 880, 1000, 1120, 1240].map((y, r) => (
          <g key={y}>
            <path d={`M-100 ${y} L1180 ${y}`} />
            {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-40 + i * 220 + (r % 2) * 110} ${y - 120} l0 120`} />)}
          </g>
        ))}
      </g>
      <g>
        <rect x={-60} y={780} width={250} height={560} fill="#e8c46a" stroke={L} strokeWidth={4} />
        {["#4f6fa8", "#7a4f8f", "#b8432e", "#f1e4c6", "#4f6fa8", "#7a4f8f"].map((c, i) => <rect key={i} x={-40} y={800 + i * 90} width={210} height={90} fill={c} />)}
        <rect x={-40} y={800} width={210} height={540} fill="none" stroke={L} strokeWidth={3.4} />
        <Fio d={`M40 800 C${f1(36 + Math.sin(a * 1.3) * 4)} 1000 44 1160 40 1340 M110 800 C${f1(106 + Math.sin(a * 1.1) * 4)} 1000 114 1160 110 1340`} sw={2.4} op={0.35} cor={L} />
      </g>
      <Piso y0={1330} vx={400} />
      {/* fiel e fariseu pequenos lá na frente do portal */}
      <Pos x={120} y={1420} s={0.5}><FielReza a={a} i={0} f={0.4} id="t8F2a" /></Pos>
      <Pos x={318} y={1432} s={0.56} op={0.95}>
        <Fariseu id="t8R2" expr="fala" boca={boca} incl={-3} maoE={[-112, -296 + Math.sin(a * 2.6) * 6]} maoD={[112, -300 - Math.sin(a * 2.6) * 6]} />
      </Pos>
      <rect x={-100} y={1100} width={1280} height={420} fill="#f6efe0" opacity={0.18} />
      {/* coluna em primeiro plano à direita */}
      <Coluna x={1010} y={1990} w={150} h={1640} />
      {/* publicano */}
      <Pos x={PUB2.x} y={PUB2.y + 6 * ct} s={PUB2.s} sq={[sx, sy * (1 + 0.01 * Math.sin(a * 3))]}>
        <Publicano id="t8P2" a={a} baixos expr={fala ? "clama" : "triste"} boca={fala ? boca : 0} incl={10 + 2 * Math.sin(a * 1.7)} maoD={maoBate(bate)} maoE={[-68, -124]} />
        {ct > 0.05 && (
          <g opacity={ct} stroke={L} strokeWidth={4} strokeLinecap="round">
            <path d="M-26 -226 l-14 -8 M-30 -204 l-16 0 M-26 -182 l-14 8" />
          </g>
        )}
      </Pos>
    </g>
  );
};
const camPub2: Plano["cam"] = (a) => [ir(a, S2, S3, 1.0, 1.05, lin), 560, ir(a, S2, S3, 1000, 1040, lin)];
const hudPub2 = (a: number) => {
  const k = pk(a, S2 - 0.02, 0.3);
  const cam = camPub2(a, S2, S3) as Cam;
  const cab = naTela([PUB2.x - 6, PUB2.y - 372 * PUB2.s - 10], cam);
  const on = (t: number) => c01((a - t + 0.04) / 0.1);
  const C = { x: 470, y: 640 };
  const ang = ((a - BATE) / 3) * 360;
  return (
    <g>
      {k > 0.001 && (
        <g transform={`translate(${C.x} ${f1(C.y + Math.sin(a * 2.4) * 3)}) rotate(-2) scale(${f1(k)})`} filter="url(#t2)">
          <BalaoReza w={800} h={250} tam={60} cauda={[cab[0] - C.x, cab[1] - C.y]}
            linhas={[
              [{ t: "Ó DEUS, ", on: on(M.o) }, { t: "TEM ", on: on(M.tem) }, { t: "MISERICÓRDIA", on: on(M.miser) }],
              [{ t: "DE MIM, ", on: on(M.de) }, { t: "PECADOR", cor: VERM, on: on(M.pecador) }],
            ]} />
        </g>
      )}
      {k > 0.001 && (
        <g transform={`translate(936 ${f1(840 + Math.sin(a * 3) * 3)}) rotate(8) scale(${f1(pk(a, S2 + 0.12, 0.3))})`} filter="url(#t2)">
          <CronoBolso r={62} ang={ang} rotulo="3 s" corRot="#b8862a" />
        </g>
      )}
      <Etiqueta texto="LC 18:13" de={fr(S2 + 0.35)} x={250} y={960} tam={58} rot={-3} />
      <Rastreador a={a} />
    </g>
  );
};

// ================================================================== t3 — "O cobrador de impostos nem levantou os olhos." (close)
const PUB3 = { x: 556, y: 2250, s: 4.0 };
const cenaPub3 = (a: number) => {
  const t0 = S3 - 0.15;
  const bate = batida(a, t0, 0.7);
  const ct = contato(a, t0, 0.7);
  const nega = Math.sin((a - M.nem) * 9) * 0.12 * bump(a, M.levantou, 0.25, 0.5);
  const lagr = ((a - S3) * 0.75 + 0.15) % 1;
  return (
    <g>
      {/* parede de pedra quente */}
      <rect x={-200} y={-200} width={1480} height={2400} fill="#efe0bf" />
      <g stroke={L} strokeWidth={3} opacity={0.18}>
        {[380, 560, 740, 920, 1100, 1280, 1460, 1640, 1820].map((y, r) => (
          <g key={y}>
            <path d={`M-100 ${y} L1180 ${y}`} />
            {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${60 + i * 300 + (r % 2) * 150} ${y} l0 180`} />)}
          </g>
        ))}
      </g>
      <Glow id="t8g3" cx={260} cy={520} rx={620} ry={520} cor="#fff3c8" op={0.75} />
      <Coluna x={60} y={2140} w={230} h={2400} />
      {/* publicano em close */}
      <Pos x={PUB3.x} y={PUB3.y + 10 * ct} s={PUB3.s} sq={[1 + 0.004 * Math.sin(a * 2.7), 1 + 0.006 * Math.sin(a * 2.7)]}>
        <Publicano id="t8P3" a={a} baixos lagr={lagr} expr="triste" incl={9 + 1.5 * Math.sin(a * 1.4)} vira={nega} maoD={maoBate(bate * 0.8 + 0.2)} maoE={[-70, -120]} />
        {ct > 0.05 && (
          <g opacity={ct} stroke={L} strokeWidth={3} strokeLinecap="round">
            <path d="M-24 -228 l-12 -7 M-28 -206 l-14 0 M-24 -184 l-12 7" />
          </g>
        )}
      </Pos>
    </g>
  );
};
const camPub3: Plano["cam"] = (a) => [ir(a, S3, S4, 1.0, 1.07, lin), 556, ir(a, S3, S4, 1060, 1040, lin)];
const hudPub3 = (a: number) => (
  <g>
    <Letreiro x={650} y={440} tam={92} linhas={[[{ t: "NEM LEVANTOU" }], [{ t: "OS " }, { t: "OLHOS", cor: VERM }]]}
      ks={[pk(a, M.nem - 0.08, 0.32), pk(a, M.os - 0.08, 0.3)]} />
    <Rastreador a={a} />
  </g>
);

// ================================================================== t4 — "O fariseu orou bonito e comprido." (o rolo que não acaba)
const FAR4 = { x: 420, y: 1770, s: 1.55 };
const coil = (cx: number, cy: number, rx0: number, rx1: number, ry: number, voltas: number, sobe: number, th0: number): Pt[] => {
  const n = Math.ceil(voltas * 40);
  return Array.from({ length: n + 1 }, (_, k) => {
    const u = k / n, th = th0 + u * voltas * Math.PI * 2;
    return [cx + mix(rx0, rx1, u) * Math.cos(th), cy + ry * Math.sin(th) - sobe * u] as Pt;
  });
};
const SEGS4: Seg[] = [
  { d: [[522, 1336], [566, 1250], [560, 1080], [650, 995]], marca: "f1" },
  { d: [[650, 995], [740, 930], [880, 932], [985, 958]] },
  { d: [[985, 958], [1036, 972], [1036, 1062], [980, 1076]], verso: true },
  { d: [[980, 1076], [880, 1080], [780, 1082], [690, 1086]], verso: true },
  { d: [[690, 1086], [618, 1090], [618, 1182], [690, 1186]], verso: true },
  { d: [[690, 1186], [790, 1186], [890, 1182], [990, 1190]], marca: "f2" },
  { d: [[990, 1190], [1040, 1200], [1040, 1290], [980, 1298]], verso: true },
  { d: [[980, 1298], [860, 1302], [740, 1304], [640, 1306]], verso: true },
  { d: [[640, 1306], [570, 1310], [570, 1402], [640, 1406]], verso: true },
  { d: [[640, 1406], [770, 1408], [890, 1412], [1000, 1420]], marca: "f3" },
  { d: [[1000, 1420], [1050, 1430], [1050, 1560], [970, 1610]] },
  { d: [[970, 1610], [880, 1660], [740, 1690], [722, 1748]] },
  { pts: coil(872, 1748, 150, 112, 38, 2.6, 46, Math.PI) },
];
const C4 = caminho(SEGS4);
const FRASES4: Frase[] = [
  { t: "EU JEJUO DUAS VEZES…", s0: C4.marca.f1 + 230, tam: 38 },
  { t: "EU DOU O DÍZIMO…", s0: C4.marca.f2 + 14, tam: 38 },
  { t: "NÃO SOU COMO ESSE AÍ…", s0: C4.marca.f3 + 6, tam: 33, cor: "#8f3427" },
];
const vis4 = (a: number) => 160 + 1250 * Math.max(0, a - S4) + 260 * Math.max(0, a - S4) ** 2;
const BOCEJO = [M.bonito - 0.05, M.comprido - 0.1];
const Bocejador: React.FC<{ a: number; i: number; t: number; id: string; f: number }> = ({ a, i, t, id, f }) => {
  const k = bump(a, t + 0.3, 0.3, 0.55);
  const boc = k > 0.25;
  const maoD: Pt = boc ? mixP([60, -150], [44, -262], c01(k * 1.4)) : [60, -146];
  const maoE: Pt = boc && i === 1 ? mixP([-60, -146], [-106, -300], c01(k * 1.3)) : [-12 - 40 * (1 - c01(k)), -160];
  return (
    <g transform={`rotate(${f1(Math.sin(a * 1.6 + f) * 1.5 - 3 * k)} 0 0)`}>
      <Pessoa2 id={id} {...FIEIS[i]} expr={boc ? "espanto" : "triste"} piscar={boc || pisca(a, i * 5)} maoD={maoD} maoE={maoE} incl={boc ? -8 * k : 7} />
    </g>
  );
};
const cenaFariseu4 = (a: number) => {
  const boca = 0.5 + 0.5 * Math.sin(a * 24);
  const estufa = ir(a, M.fariseu - 0.1, M.fariseu + 0.3, 1.06, 1.18, sai);
  const bal = Math.sin(a * 3);
  const vis = vis4(a);
  return (
    <g>
      <Ceu2 tipo="dia" id="t8c4" />
      <Sol2 x={940} y={560} r={38} />
      <Nuvem2 x={420 + (a - S4) * 10} y={600} s={0.8} op={0.9} />
      <Morro2 longe d="M-200 1060 C40 990 260 980 460 1020 C640 1050 800 980 1000 990 C1120 996 1220 1020 1300 1050 L1300 1300 L-200 1300 Z" cor="#cdd8b8" />
      <Piso y0={1172} vx={620} />
      <Santuario x={720} y={1172} s={1.0} a={a} />
      <Portico lado={-1} ate={2} />
      {/* fiéis entediados, bocejando */}
      <Pos x={112} y={1262} s={0.62}><Bocejador a={a} i={0} t={BOCEJO[0]} id="t8B0" f={0} /></Pos>
      <Pos x={262} y={1226} s={0.54}><Bocejador a={a} i={2} t={BOCEJO[1]} id="t8B1" f={1.2} /></Pos>
      {/* fariseu */}
      <Pos x={FAR4.x} y={FAR4.y} s={FAR4.s} sq={[1, 1 + 0.015 * bal]}>
        <Fariseu id="t8R4" expr={Math.floor(a * 2.2) % 4 === 3 ? "sorri" : "fala"} boca={boca} larg={estufa} incl={-4 + bal * 2} vira={0.25}
          maoE={[-114, -292 + bal * 8]} maoD={[124, -252 - bal * 6]} />
        {/* brilhinho de "olha como eu sou bom" */}
        {a > M.fariseu && <g transform={`translate(-44 -176) rotate(${f1(a * 60)})`} opacity={Math.abs(Math.sin(a * 5))}><Cintila r={16} cor="#fff6d0" /></g>}
      </Pos>
      {/* o rolo de fala */}
      <Rolo id="t8rolo4" c={C4} vis={vis} larg={60} frases={FRASES4} />
      {/* risquinhos de fala da boca até o rolo */}
      <g stroke={L} strokeWidth={4.5} strokeLinecap="round" fill="none" opacity={0.55 + 0.45 * Math.abs(Math.sin(a * 9))}>
        <path d="M462 1352 q12 -8 24 -6" /><path d="M466 1372 q14 -2 26 4" />
      </g>
    </g>
  );
};
const camFariseu4: Plano["cam"] = (a) => [ir(a, S4, S5, 1.0, 1.04, lin), 545, ir(a, S4, S5, 1060, 1120, lin)];
const hudFariseu4 = (a: number) => {
  const k = pk(a, M.orou - 0.1, 0.3);
  const ang = (a - S4) * 1100;
  return (
    <g>
      <Letreiro x={640} y={440} tam={96} linhas={[[{ t: "BONITO" }], [{ t: "E " }, { t: "COMPRIDO", cor: VERM }]]}
        ks={[pk(a, M.bonito - 0.08, 0.32), pk(a, M.e - 0.06, 0.3)]} />
      {k > 0.001 && (
        <g transform={`translate(178 ${f1(740 + Math.sin(a * 31) * 3)}) rotate(${f1(Math.sin(a * 37) * 5)}) scale(${f1(k)})`} filter="url(#t2)">
          <CronoBolso r={66} ang={ang} rotulo="10 min" giro={1} corRot={VERM} />
        </g>
      )}
      <Rastreador a={a} />
    </g>
  );
};

// ================================================================== t5 — "Quem voltou justificado foi o da frase curta." (HIT)
const MOUTH5: Pt = [FAR.x + 5, FAR.y - 264 * FAR.s];
const SEGS5: Seg[] = [
  { d: [[382, 1386], [420, 1380], [474, 1330], [458, 1232]] },
  { d: [[458, 1232], [448, 1176], [404, 1160], [330, 1160]], verso: true },
  { d: [[330, 1160], [250, 1160], [190, 1160], [150, 1160]], verso: true },
  { d: [[150, 1160], [94, 1160], [94, 1060], [150, 1060]], verso: true },
  { d: [[150, 1060], [300, 1058], [450, 1052], [600, 1048]], marca: "f1" },
  { d: [[600, 1048], [656, 1046], [656, 948], [600, 946]], verso: true },
  { d: [[600, 946], [450, 944], [300, 944], [150, 946]], verso: true },
  { d: [[150, 946], [94, 946], [94, 840], [150, 838]], verso: true },
  { d: [[150, 838], [300, 836], [450, 832], [600, 830]], marca: "f2" },
  { d: [[600, 830], [656, 828], [656, 730], [600, 728]], verso: true },
  { d: [[600, 728], [450, 726], [300, 726], [170, 728]], verso: true },
];
const C5 = caminho(SEGS5);
const FRASES5: Frase[] = [
  { t: "EU DOU O DÍZIMO…", s0: C5.marca.f1 + 60, tam: 32 },
  { t: "NÃO SOU COMO ESSE AÍ…", s0: C5.marca.f2 + 40, tam: 30, cor: "#8f3427" },
];
// o rolo despenca e enrola no fariseu (alvo: espiral do peito até o chão)
const ENROLA = { cx: FAR.x, peito: FAR.y - 212 * FAR.s, chao: FAR.y - 8, rx: 128, ry: 26, voltas: 6.5 };
const caiRolo = (aa: number) => {
  const { pts, s, total } = C5;
  const out: Pt[] = [], atras: boolean[] = [];
  let gMin = 1;
  for (let i = 0; i < pts.length; i++) {
    const u = s[i] / total, p = pts[i];
    let alvo: Pt, th = Math.PI / 2;
    if (u < 0.03) alvo = [ENROLA.cx, ENROLA.peito + ENROLA.ry];
    else {
      const v = (u - 0.03) / 0.97;
      th = Math.PI / 2 + v * ENROLA.voltas * Math.PI * 2;
      const yy = mix(ENROLA.peito, ENROLA.chao - 12, c01(v * 1.12));
      const rx = ENROLA.rx + (v > 0.86 ? ((v - 0.86) / 0.14) * 64 : 0);
      alvo = [ENROLA.cx + rx * Math.cos(th), yy + ENROLA.ry * Math.sin(th)];
    }
    const d = 0.02 + c01((MOUTH5[1] - p[1]) / 700) * 0.2;
    const g = entra(c01((aa - HIT - 0.03 - d) / 0.3));
    gMin = Math.min(gMin, g);
    out.push(mixP(p, alvo, g));
    atras.push(u >= 0.03 && g > 0.55 && Math.sin(th) < -0.08);
  }
  return { pts: out, atras, gMin };
};
const vis5 = (a: number) => Math.min(C5.total, C5.total * 0.78 + (a - S5) * 900);
const PUB5_LUZ = 0.32; // o facho leva 0,32 s pra cair inteiro

const cenaFinal5 = (a: number) => {
  const aa = congela(a, [HIT], 3);
  const luz = ir(aa, HIT - 0.02, HIT + PUB5_LUZ, 0, 1, sai);
  const caiu = aa >= HIT + 0.05;
  const rolo = caiRolo(aa);
  const vis = vis5(a);
  // fariseu
  const bal = Math.sin(a * 3);
  const prende = ir(aa, HIT + 0.12, HIT + 0.3, 0, 1, io);
  const [fsx, fsy] = amassa(aa, [HIT + 0.33], 0.12, 0.34);
  const maoEF: Pt = mixP([-112, -296 + bal * 6], [-58, -150], prende);
  const maoDF: Pt = mixP([112, -300 - bal * 6], [58, -150], prende);
  const exprF: Pessoa2Props["expr"] = !caiu ? (Math.floor(a * 2.4) % 3 === 2 ? "sorri" : "fala") : aa < HIT + 0.75 ? "espanto" : "triste";
  const tonto = ir(aa, HIT + 0.45, HIT + 0.7, 0, 1) * (1 - ir(aa, FIM - 0.5, FIM, 0, 0.4));
  // publicano
  const olha = ir(aa, HIT + 0.06, HIT + 0.34, 0, 1, sai);
  const pulinho = 16 * bump(aa, HIT + 0.08, 0.05, 0.3);
  const bate = batida(a, BATE) * (1 - olha);
  const exprP: Pessoa2Props["expr"] = aa < HIT + 0.05 ? "triste" : aa < M.da - 0.05 ? "espanto" : "sorri";
  return (
    <g>
      <FundoPatio a={a} id="t8c5" />
      {/* o pátio esquenta com a luz */}
      {luz > 0 && <rect x={-300} y={-300} width={1680} height={2500} fill="#ffcf6a" opacity={0.1 * luz} style={{ mixBlendMode: "screen" }} />}
      {FIEIS_PATIO.map((p, k) => (
        <Pos key={k} x={p.x} y={p.y} s={p.s}><FielReza a={a} i={p.i} f={p.f} id={`t8F5${k}`} /></Pos>
      ))}
      {/* facho de luz dourada só no publicano */}
      {luz > 0 && (
        <g>
          <defs>
            <linearGradient id="t8Feixe" x1={0} y1={150} x2={0} y2={1400} gradientUnits="userSpaceOnUse">
              <stop offset={0} stopColor="#fff6cf" stopOpacity={0.95} /><stop offset={1} stopColor="#ffd56a" stopOpacity={0.45} />
            </linearGradient>
          </defs>
          <path d={`M850 120 L1000 120 L${f1(mix(1000, 1080, luz))} ${f1(mix(120, 1390, luz))} L${f1(mix(850, 772, luz))} ${f1(mix(120, 1390, luz))} Z`} fill="url(#t8Feixe)" opacity={0.92} />
          <Glow id="t8g5" cx={PUB.x} cy={PUB.y - 150} rx={260} ry={300} cor="#fff0b0" op={0.85 * luz} />
          <ellipse cx={PUB.x} cy={PUB.y + 2} rx={170 * luz} ry={36} fill="#fff1b8" opacity={0.75} />
        </g>
      )}
      {/* publicano */}
      <Pos x={PUB.x} y={PUB.y - pulinho} s={PUB.s} rot={-2 * (1 - olha)}>
        <Publicano id="t8P5" a={a} baixos={olha < 0.3} expr={exprP} incl={mix(10, -7, olha)} maoD={olha > 0 ? mixP(maoBate(bate), [10, -200], olha) : maoBate(bate)} maoE={mixP([-66, -126], [-96, -176], olha)} />
      </Pos>
      {/* risquinhos de surpresa quando a luz chega */}
      {aa > HIT + 0.05 && aa < HIT + 0.75 && (
        <g transform={`translate(${PUB.x} ${PUB.y - 372 * PUB.s - 26})`} opacity={1 - c01((aa - HIT - 0.5) / 0.25)} stroke={L} strokeWidth={5} strokeLinecap="round">
          {[-44, -15, 15, 44].map((x, i) => <path key={i} d={`M${x} -4 L${x * 1.4} -34`} />)}
        </g>
      )}
      {luz > 0.3 && Array.from({ length: 6 }, (_, i) => {
        const u = (a * 0.45 + hs(i, 3)) % 1;
        return <g key={i} transform={`translate(${f1(PUB.x - 110 + hs(i, 1) * 220)} ${f1(PUB.y - 40 - u * 380)}) rotate(${f1(a * 40 + i * 20)})`} opacity={Math.sin(Math.PI * u) * luz}><Cintila r={10 + 8 * hs(i, 2)} cor="#fff6d8" /></g>;
      })}
      {/* o rolo: parte de trás, fariseu, parte da frente */}
      <Rolo id="t8rolo5a" c={C5} pts={rolo.pts} vis={vis} larg={50} parte="atras" atras={rolo.atras} />
      <Pos x={FAR.x} y={FAR.y + 4 * prende} s={FAR.s} sq={[fsx, fsy * (1 + 0.015 * bal * (1 - prende))]}>
        <Fariseu id="t8R5" expr={exprF} boca={0.5 + 0.5 * Math.sin(a * 21)} incl={caiu ? mix(-8, 6, ir(aa, HIT + 0.5, HIT + 0.9, 0, 1)) : -3 + bal * 2} vira={0.15} maoE={maoEF} maoD={maoDF} />
        {aa > HIT + 0.8 && <g transform={`translate(64 ${f1(-330 + ((a * 1.4) % 1) * 46)})`}><Gota s={1.1} op={1 - ((a * 1.4) % 1)} /></g>}
      </Pos>
      <Rolo id="t8rolo5b" c={C5} pts={rolo.pts} vis={vis} larg={50} parte="frente" atras={rolo.atras} frases={FRASES5} textoOp={1 - c01((aa - HIT) / 0.12)} ponta={rolo.gMin < 0.5} />
      {/* poeirinha quando o rolo assenta + estrelinhas de tonto */}
      {[-1, 1].map((l) => {
        const k = ir(aa, HIT + 0.3, HIT + 0.85, 0, 1, lin);
        if (k <= 0 || k >= 1) return null;
        return <ellipse key={l} cx={FAR.x + l * (150 + 90 * sai(k))} cy={FAR.y - 10 - 20 * k} rx={50 * (1 - k * 0.4)} ry={26 * (1 - k * 0.4)} fill="#efe6d4" stroke={L} strokeWidth={3} opacity={1 - k} />;
      })}
      {tonto > 0.01 && [0, 1, 2].map((i) => {
        const g = a * 5 + (i * Math.PI * 2) / 3;
        return (
          <g key={i} transform={`translate(${f1(FAR.x + 8 + Math.cos(g) * 92)} ${f1(FAR.y - 372 * FAR.s - 30 + Math.sin(g) * 20)}) rotate(${f1(a * 90)})`} opacity={tonto}>
            <Cintila r={18} cor="#f6d98a" />
          </g>
        );
      })}
    </g>
  );
};
const camFinal5: Plano["cam"] = (a) => {
  const u = ir(a, M.foi - 0.1, FIM, 0, 1, io);
  const z = 1.0 + 0.04 * bump(a, HIT, 0.03, 0.4) + 0.13 * u;
  return camT(z, mix(540, 720, u), mix(960, 1110, u), a, [HIT], 18);
};
const hudFinal5 = (a: number) => {
  const aa = congela(a, [HIT], 3);
  const clarao = 0.5 * bump(a, HIT, 0.02, 0.3);
  // carimbo dourado: cai e amassa no HIT
  const kk = c01((aa - (HIT - 0.1)) / 0.45);
  const s0 = kk < 0.25 ? mix(2.3, 0.88, (kk / 0.25) ** 2) : kk < 0.6 ? mix(0.88, 1.05, (kk - 0.25) / 0.35) : mix(1.05, 1, (kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.22) / 0.3));
  const cam = camFinal5(a, S5, FIM) as Cam;
  const pc = naTela([700, 836], cam);
  const z = cam[0];
  return (
    <g>
      {aa >= HIT - 0.1 && (
        <g transform={`translate(${f1(pc[0])} ${f1(pc[1])}) rotate(-8) scale(${f1(s0 * z * (1 + sq))} ${f1(s0 * z * (1 - sq))})`} opacity={c01(kk * 5)} filter="url(#t2)">
          <CarimboOuro tam={62} brilho={ir(aa, HIT + 0.2, HIT + 0.5, 0, 1)} a={a} />
        </g>
      )}
      <Etiqueta texto="LC 18:14" de={fr(M.foi - 0.05)} x={232} y={736} tam={58} rot={-3} />
      <Letreiro x={640} y={440} tam={96} linhas={[[{ t: "O DA " }, { t: "FRASE", cor: VERM, on: a >= M.frase - 0.04 }], [{ t: "CURTA", cor: VERM }]]}
        ks={[pk(a, M.o3 - 0.08, 0.32), pk(a, M.curta - 0.08, 0.3)]} />
      <Rastreador a={a} />
      {clarao > 0.01 && <rect x={0} y={0} width={1080} height={1920} fill="#fff4d6" opacity={clarao} />}
    </g>
  );
};

// ================================================================== planos
export const PLANOS_TEMPLO: Plano[] = [
  // 1 · "Dois: Ó Deus," — carimbo 2; pátio do Templo; o publicano no canto começa a bater no peito
  { de: S1, cam: camPatio1, cena: cenaPatio1, hud: hudPatio1 },
  // 2 · "tem misericórdia de mim, pecador." — plano médio do publicano, balão, cronômetro 3 s, LC 18:13
  { de: S2, cam: camPub2, cena: cenaPub2, hud: hudPub2 },
  // 3 · "O cobrador de impostos nem levantou os olhos." — close: olhos pro chão, lágrima
  { de: S3, cam: camPub3, cena: cenaPub3, hud: hudPub3 },
  // 4 · "O fariseu orou bonito e comprido." — o rolo de fala que não acaba; cronômetro 10 min; bocejos
  { de: S4, cam: camFariseu4, cena: cenaFariseu4, hud: hudFariseu4 },
  // 5 · "Quem voltou justificado foi o da frase curta." — HIT: luz no publicano, carimbo JUSTIFICADO, o rolo despenca no fariseu
  { de: S5, cam: camFinal5, cena: cenaFinal5, hud: hudFinal5 },
];
