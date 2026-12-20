// Ep. 21 — ELENCO do ITEM 2 (Balaão, Nm 22:21-33). Estilo Mascote v2: traço #3b2416, cor chapada, cabeça grande.
//   Jumenta        de lado, virada pra DIREITA, pés na origem (altura ≈ 380 até a ponta das orelhas). Orelhas grandes, cílios, focinho creme.
//                  olho: normal · arregalado · aperta (>_<) · fechado · meio (cara de "sério?") · pisca (convencida). boca 0..1 (fala, dentes),
//                  orelha 0 caída … 1 em pé, deita 0..1 (dobra as pernas), olhaTras 0..1 (vira a cabeça pra trás, pro cavaleiro), anda (passo).
//                  O cavaleiro vai em `children` (coordenadas da jumenta; a manta cobre as pernas dele).
//   BALAAO2 / Balaao   profeta velho e carrancudo (turbante dourado, barba longa branca, túnica terracota, capa roxa). Extras: sobrancelhona,
//                  `bravo` (testa vermelha), `vapor` (fumacinha de raiva), `queixo` (px: o queixo cai — piada da jumenta falando).
//   BalaaoProstrado    de lado, de cara no chão (Nm 22:31), tremendo.
//   PlacaErrado    placa de madeira "CAMINHO / ERRADO" (origem = pé do poste).
//   FundoLado      estrada entre vinhas com muro de pedra (Nm 22:24), vista de lado, sol forte. `sx` = rolagem (anda), `frente`: "estrada"|"campo"|"muro".
//   FundoFrente    a mesma estrada vista de frente (ponto de fuga no meio) — plano de abertura e POV da jumenta.
//   OrelhasPOV     as orelhas da jumenta em primeiro plano (POV).
//   FundoRua       HOJE: rua de dia com casinhas pastel, calçada e faixa de pedestre; Semaforo (pedestre), CarroLado (amarelo, de lado).
//   Vapor, Relogio, Moeda, Bolsa, CajadoB, Estrelinhas, LinhasGolpe, Exclama, ContadorBadge.
import React from "react";
import { Easing } from "remotion";
import { Pessoa2, PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ceu2, Sol2, Nuvem2, Morro2, Massa, Tufos, Flores2, Pedra2, Arvore2 } from "../../estilo/v2/cenario2";
import { Fio } from "../../estilo/v2/base";
import { M as M2 } from "../../estilo/v2/ovelha2";
import { FONTE } from "../../estilo/tintaPapel";
import {
  L, VERM, CEU_DIA, CEU_DIA2, SOL, ASFALTO, ASFALTO_S, FAIXA, CALCADA, CALCADA_S, MURO, MURO_S, VINHA, OURO_ANJO, LUZ_ANJO,
} from "./comum";

type Pt = [number, number];
type Pre = Omit<Pessoa2Props, "id">;
const f1 = (n: number) => n.toFixed(1);
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (x: number, y: number, t: number) => x + (y - x) * t;
const mod = (v: number, p: number) => ((v % p) + p) % p;
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const SW = 4;
export const UVA_ROXA = "#7b4b94", UVA_ROXA_S = "#5e3574";

// ================================================================== JUMENTA
export type OlhoJ = "normal" | "arregalado" | "aperta" | "fechado" | "meio" | "pisca";
const CJ = { cor: "#aa9d91", corS: "#8f8276", claro: "#eee4d4", crina: "#5e4c42", casco: "#4a3426", rosa: "#efb3a4" };
export type JumentaProps = {
  a: number; id: string; anda?: number; olho?: OlhoJ; olhar?: Pt; boca?: number; sorri?: boolean; orelha?: number; deita?: number;
  olhaTras?: number; treme?: number; incl?: number; manta?: boolean; children?: React.ReactNode; corar?: number; /** desloca a sela (cavaleiro + manta) em x */ selaX?: number;
};
/** Jumenta de Balaão. De lado (pra direita), pés na origem. Cabeça grande (1,25× o Burro do ep. 19). */
export const Jumenta: React.FC<JumentaProps> = ({
  a, anda = 0, olho = "normal", olhar = [0, 0], boca = 0, sorri, orelha = 0.4, deita = 0, olhaTras = 0, treme = 0, incl = 0, manta = true, children, corar = 0, selaX = 0,
}) => {
  const ph = a * Math.PI * 2 * 1.4;
  const dk = c01(deita);
  const d = 92 * dk;
  const bob = -5 * Math.abs(Math.sin(ph)) * anda * (1 - dk);
  const tx = treme * 3.2 * Math.sin(a * 71), ty = treme * 1.6 * Math.cos(a * 53);
  const perna = (x: number, fase: number, longe: boolean, frente: boolean) => {
    const hip: Pt = [x, -118 + d];
    const ang = (20 * Math.sin(ph + fase) * anda * (1 - dk) * Math.PI) / 180;
    const em: Pt = [hip[0] - Math.sin(ang) * 118, hip[1] + Math.cos(ang) * 118];
    const deit: Pt = [x + (frente ? 58 : 50), -8];
    const p: Pt = [lerp(em[0], deit[0], dk), lerp(em[1], deit[1], dk)];
    const cx = lerp((hip[0] + p[0]) / 2, x + (frente ? 6 : -4), dk), cy = lerp((hip[1] + p[1]) / 2, -2, dk);
    const dd = `M${f1(hip[0])} ${f1(hip[1])} Q${f1(cx)} ${f1(cy)} ${f1(p[0])} ${f1(p[1])}`;
    const angC = lerp((ang * 180) / Math.PI, frente ? -70 : -64, dk);
    return (
      <g key={`${x}${fase}`}>
        <path d={dd} stroke={L} strokeWidth={30} strokeLinecap="round" fill="none" />
        <path d={dd} stroke={longe ? CJ.corS : CJ.cor} strokeWidth={21} strokeLinecap="round" fill="none" />
        <g transform={`translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(angC)})`}>
          <rect x={-14} y={-8} width={28} height={16} rx={5} fill={CJ.casco} stroke={L} strokeWidth={3.4} />
        </g>
      </g>
    );
  };
  // pescoço → cabeça (pivô)
  const kT = c01(olhaTras);
  const piv: Pt = [lerp(146, 156, kT), lerp(-262, -336, kT) + d * 0.78];
  const base: Pt = [88, -176 + d];
  const flip = Math.cos(Math.PI * kT);
  const sxH = (Math.abs(flip) < 0.18 ? 0.18 * Math.sign(flip || 1) : flip) * 1.25;
  const rotH = incl + lerp(0, -12, kT) + 4 * Math.sin(ph * 0.5) * anda * (1 - dk);
  // orelhas: 0 = caídas pra trás, 1 = em pé
  const or = c01(orelha);
  const angO1 = lerp(-62, -10, or) + 3 * Math.sin(a * 2.1), angO2 = lerp(-48, 6, or) + 3 * Math.sin(a * 2.4 + 1);
  const orelhaD = (x: number, y: number, ang: number, sz = 1) => (
    <g transform={`translate(${x} ${y}) rotate(${f1(ang)}) scale(${sz})`}>
      <path d="M0 4 C-18 -10 -22 -60 -8 -92 C-2 -104 6 -104 10 -92 C22 -60 18 -10 0 4 Z" fill={CJ.cor} stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
      <path d="M0 -8 C-9 -20 -10 -58 -2 -80 C4 -60 6 -26 0 -8 Z" fill={CJ.rosa} />
    </g>
  );
  const ox = 26, oy = -12;
  const olhoD = (() => {
    const cil = (k = 1, baixo = false) => (
      <Fio d={baixo
        ? `M${ox + 8} ${oy + 2} l${7 * k} ${5 * k} M${ox + 3} ${oy + 4} l${4 * k} ${7 * k} M${ox + 11} ${oy - 2} l${9 * k} ${2 * k}`
        : `M${ox + 6} ${oy - 9} l${7 * k} ${-8 * k} M${ox} ${oy - 11} l${2 * k} ${-11 * k} M${ox + 10} ${oy - 4} l${10 * k} ${-4 * k}`} sw={3.2} op={1} cor={L} />
    );
    switch (olho) {
      case "arregalado":
        return (
          <g>
            <ellipse cx={ox} cy={oy - 2} rx={17} ry={20} fill="#fffdf6" stroke={L} strokeWidth={3.6} />
            <circle cx={ox + 3 + olhar[0]} cy={oy - 1 + olhar[1]} r={6.4} fill={L} />
            <circle cx={ox + 1 + olhar[0]} cy={oy - 4 + olhar[1]} r={2.2} fill="#fff" />
            <Fio d={`M${ox + 10} ${oy - 18} l10 -12 M${ox + 2} ${oy - 22} l3 -14 M${ox + 16} ${oy - 10} l13 -5`} sw={3.2} op={1} cor={L} />
          </g>
        );
      case "aperta": return <g><Fio d={`M${ox - 8} ${oy - 10} L${ox + 8} ${oy - 1} L${ox - 8} ${oy + 8}`} sw={4.2} op={1} cor={L} />{cil(0.8)}</g>;
      case "fechado": case "pisca": return <g><Fio d={`M${ox - 10} ${oy - 2} q10 ${olho === "pisca" ? 9 : 7} 20 0`} sw={3.8} op={1} cor={L} />{cil(1, true)}</g>;
      case "meio":
        return (
          <g>
            <ellipse cx={ox} cy={oy} rx={7.6} ry={9.6} fill={L} />
            <circle cx={ox - 2} cy={oy + 2} r={2.2} fill="#fff" />
            <path d={`M${ox - 11} ${oy - 1} L${ox + 11} ${oy - 1} L${ox + 11} ${oy - 14} L${ox - 11} ${oy - 14} Z`} fill={CJ.cor} />
            <Fio d={`M${ox - 11} ${oy - 1} L${ox + 11} ${oy - 1}`} sw={3.6} op={1} cor={L} />
            {cil(0.8)}
          </g>
        );
      default:
        return (
          <g>
            <ellipse cx={ox + olhar[0] * 0.4} cy={oy + olhar[1] * 0.4} rx={7.6} ry={9.6} fill={L} />
            <circle cx={ox - 2 + olhar[0] * 0.4} cy={oy - 3 + olhar[1] * 0.4} r={2.6} fill="#fff" />
            {cil()}
          </g>
        );
    }
  })();
  const sobr = olho === "arregalado" ? `M${ox - 12} ${oy - 34} q12 -9 26 -3` : olho === "aperta" ? `M${ox - 12} ${oy - 20} q10 2 22 8` : olho === "meio" ? `M${ox - 12} ${oy - 20} l24 0` : `M${ox - 10} ${oy - 24} q10 -5 20 0`;
  const b = c01(boca);
  const cabeca = (
    <g transform={`translate(${f1(piv[0])} ${f1(piv[1])}) rotate(${f1(rotH)}) scale(${f1(sxH)} 1.25)`}>
      {orelhaD(-6, -28, angO1)}
      {orelhaD(12, -32, angO2, 1.04)}
      <path d="M-24 -20 C-12 -46 32 -48 58 -28 C82 -8 104 12 102 32 C100 52 80 58 60 52 C40 48 14 36 -4 22 C-24 10 -32 -4 -24 -20 Z" fill={CJ.cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M-8 -36 q4 -20 16 -8 q4 -16 16 -4 q-6 8 -14 10 Z" fill={CJ.crina} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
      <path d="M56 2 C80 -4 106 12 104 34 C102 54 82 60 64 54 C46 48 42 18 56 2 Z" fill={CJ.claro} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <ellipse cx={92} cy={22} rx={3.6} ry={5.6} fill={L} transform="rotate(-20 92 22)" />
      <ellipse cx={44} cy={18} rx={11} ry={7} fill={M2.rosa} opacity={0.35 + 0.5 * corar + (sorri ? 0.2 : 0)} />
      {b > 0.05 ? (
        <g>
          <path d={`M62 ${40} Q80 ${f1(40 + 30 * b)} 100 ${36} Q82 ${f1(46 + 6 * b)} 62 40 Z`} fill={M2.boca} stroke={L} strokeWidth={3.2} strokeLinejoin="round" />
          <path d={`M68 ${f1(41 + 14 * b)} q12 ${f1(8 * b)} 24 ${f1(-2 * b)}`} fill="#e98a86" opacity={b > 0.3 ? 1 : 0} />
          <rect x={70} y={37} width={11} height={f1(6 + 5 * b)} rx={2} fill="#fffdf6" stroke={L} strokeWidth={2.4} />
          <rect x={81} y={36.5} width={11} height={f1(6 + 5 * b)} rx={2} fill="#fffdf6" stroke={L} strokeWidth={2.4} />
        </g>
      ) : sorri ? <Fio d="M62 38 q18 14 38 -4" sw={3.4} op={1} cor={L} /> : <Fio d="M64 42 q14 6 32 -2" sw={3.2} op={1} cor={L} />}
      <Fio d={sobr} sw={3.4} op={1} cor={L} />
      {olhoD}
    </g>
  );
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)})`}>
      <ellipse cx={14} cy={4} rx={170} ry={15} fill={L} opacity={0.15} />
      <g transform={`translate(0 ${f1(bob)})`}>
        {perna(-82, Math.PI, true, false)}{perna(78, 0, true, true)}
        {/* rabo */}
        <path d={`M-118 ${-168 + d} C-150 ${-150 + d} -150 ${f1(-110 + d + 6 * Math.sin(ph))} -142 ${-92 + d}`} stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d={`M-150 ${-100 + d} C-160 ${-84 + d} -146 ${-70 + d} -134 ${-82 + d} C-134 ${-92 + d} -140 ${-100 + d} -150 ${-100 + d} Z`} fill={CJ.crina} stroke={L} strokeWidth={3} />
        {/* pescoço */}
        <path d={`M${base[0]} ${base[1]} Q${f1(lerp(base[0], piv[0], 0.5) + 6)} ${f1(lerp(base[1], piv[1], 0.5) - 4)} ${f1(piv[0])} ${f1(piv[1])}`} stroke={L} strokeWidth={78} strokeLinecap="round" fill="none" />
        <path d={`M${base[0]} ${base[1]} Q${f1(lerp(base[0], piv[0], 0.5) + 6)} ${f1(lerp(base[1], piv[1], 0.5) - 4)} ${f1(piv[0])} ${f1(piv[1])}`} stroke={CJ.cor} strokeWidth={69} strokeLinecap="round" fill="none" />
        <path d={`M${base[0] - 22} ${base[1] - 22} Q${f1(lerp(base[0], piv[0], 0.5) - 20)} ${f1(lerp(base[1], piv[1], 0.5) - 26)} ${f1(piv[0] - 26)} ${f1(piv[1] - 18)}`} stroke={CJ.crina} strokeWidth={11} fill="none" strokeLinecap="round" strokeDasharray="9 7" />
        {/* corpo */}
        <path d={`M-126 ${-170 + d} C-130 ${-214 + d} -84 ${-222 + d} -20 ${-220 + d} C40 ${-220 + d} 96 ${-224 + d} 116 ${-190 + d} C130 ${-164 + d} 116 ${-112 + d} 80 ${-106 + d} C30 ${-98 + d} -40 ${-98 + d} -90 ${-106 + d} C-120 ${-112 + d} -124 ${-140 + d} -126 ${-170 + d} Z`} fill={CJ.cor} stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M-80 ${-112 + d} C-40 ${-104 + d} 30 ${-104 + d} 70 ${-112 + d} C60 ${-126 + d} -60 ${-128 + d} -80 ${-112 + d} Z`} fill={CJ.claro} opacity={0.85} />
        {perna(-60, 0, false, false)}{perna(98, Math.PI, false, true)}
        {kT > 0.5 && <g>{cabeca}</g>}
        <g transform={`translate(${selaX} ${f1(d)})`}>
          {children}
          {manta && (
            <g>
              <path d="M-62 -222 C-20 -230 30 -230 60 -222 L66 -120 C30 -112 -30 -112 -68 -120 Z" fill="#3f7a8c" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
              <path d="M-66 -136 C-30 -128 30 -128 64 -136" stroke="#edbd4f" strokeWidth={6} fill="none" />
              {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-62 + i * 16} -118 l0 12`} stroke={L} strokeWidth={3} strokeLinecap="round" />)}
            </g>
          )}
        </g>
        {kT <= 0.5 && cabeca}
      </g>
    </g>
  );
};
/** posição (coordenadas da jumenta) da boca, pra apontar o rabicho do balão */
export const bocaJumenta = (olhaTras: number, deita: number): Pt => {
  const kT = c01(olhaTras), d = 92 * c01(deita);
  const piv: Pt = [lerp(146, 156, kT), lerp(-262, -336, kT) + d * 0.78];
  const flip = Math.cos(Math.PI * kT);
  const rot = (lerp(0, -12, kT) * Math.PI) / 180;
  const lx = 82 * 1.25 * flip, ly = 44 * 1.25;
  return [piv[0] + lx * Math.cos(rot) - ly * Math.sin(rot), piv[1] + lx * Math.sin(rot) + ly * Math.cos(rot)];
};
/** cabeça da jumenta (pivô) — pra pôr "!" e estrelinhas */
export const cabecaJumenta = (olhaTras: number, deita: number): Pt => {
  const kT = c01(olhaTras), d = 92 * c01(deita);
  return [lerp(146, 156, kT) + 40 * Math.cos(Math.PI * kT), lerp(-262, -336, kT) + d * 0.78];
};

// ================================================================== BALAÃO
export const BALAAO2: Pre = {
  tunica: "#c0623f", faixa: "#edbd4f", manto: { tipo: "capa", cor: "#6c4a8a", cor2: "#573873" }, cabeca: "turbante", cabecaCor: "#f2d886",
  cabeloTipo: "curto", cabelo: "#d9d3c7", barba: "longa", barbaCor: "#ece7dd", pele: PELE.media, larg: 1.12,
};
const BARBA_LONGA = "M-53 -302 C-52 -288 -44 -278 -31 -278 C-19 -278 -10 -284 0 -280 C10 -284 19 -278 31 -278 C44 -278 52 -288 53 -302 C61 -262 42 -206 0 -192 C-42 -206 -61 -262 -53 -302 Z";
/** Balaão: Pessoa2 + sobrancelhona branca + extras de comédia. Mesmo sistema de coordenadas da Pessoa2 (pés na origem). */
export const Balaao: React.FC<Omit<Pessoa2Props, "id"> & { id: string; a: number; queixo?: number; vapor?: number; bravo?: number; brava?: number; queixoFora?: boolean }> = ({
  id, a, queixo = 0, vapor = 0, bravo = 0, brava = 1, queixoFora, ...p
}) => {
  const vira = p.vira ?? 0, incl = p.incl ?? 0;
  const dx = vira * 10;
  const exE = -20 * (1 - 0.15 * Math.max(0, -vira)), exD = 20 * (1 - 0.15 * Math.max(0, vira));
  const caiu = queixo > 1;
  const sobeS = p.expr === "espanto" ? -10 : 0;
  const ang = brava * 14;
  return (
    <g>
      <Pessoa2 id={id} {...BALAAO2} {...p} barba={caiu ? "nenhuma" : "longa"} expr={caiu ? "espanto" : p.expr} />
      <g transform={`rotate(${incl} 0 -246)`}>
        {/* sobrancelhona branca (carranca) */}
        {[[exE, -1], [exD, 1]].map(([x, l]) => (
          <g key={l} transform={`translate(${f1(x + dx)} ${-316 + sobeS}) rotate(${f1(l * (sobeS ? -10 : ang))})`}>
            <path d="M-15 2 C-14 -8 14 -10 16 -2 C10 4 -8 6 -15 2 Z" fill="#f4f0e8" stroke={L} strokeWidth={3} strokeLinejoin="round" />
          </g>
        ))}
        {bravo > 0.01 && <path d={`M${f1(dx * 0.3 - 40)} -318 C${f1(dx * 0.3 - 36)} -342 ${f1(dx * 0.3 + 36)} -342 ${f1(dx * 0.3 + 40)} -318 C${f1(dx * 0.3 + 20)} -326 ${f1(dx * 0.3 - 20)} -326 ${f1(dx * 0.3 - 40)} -318 Z`} fill="#e0573f" opacity={0.5 * c01(bravo)} />}
        {caiu && !queixoFora && <QueixoBalaao queixo={queixo} vira={vira} />}
      </g>
      {vapor > 0.01 && <Vapor a={a} k={vapor} x={0} y={-400} s={1.1} />}
    </g>
  );
};

/** o queixo caído do Balaão (boca escancarada + barba lá embaixo), coordenadas da Pessoa2 já com a inclinação da cabeça */
export const QueixoBalaao: React.FC<{ queixo: number; vira?: number }> = ({ queixo, vira = 0 }) => {
  const dx = vira * 10;
  return (
    <g transform={`translate(${f1(dx * 0.5)} 0)`}>
      <path d={`M-24 -278 C-28 ${f1(-270 + queixo * 0.5)} -22 ${f1(-258 + queixo)} 0 ${f1(-258 + queixo)} C22 ${f1(-258 + queixo)} 28 ${f1(-270 + queixo * 0.5)} 24 -278 C14 -286 -14 -286 -24 -278 Z`} fill={M2.boca} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
      <path d="M-16 -282 L16 -282 L14 -270 L-14 -270 Z" fill="#fffdf6" stroke={L} strokeWidth={2.4} strokeLinejoin="round" />
      <ellipse cx={0} cy={f1(-268 + queixo)} rx={15} ry={9} fill="#e98a86" />
      <g transform={`translate(0 ${f1(queixo)})`}>
        <path d={BARBA_LONGA} fill={BALAAO2.barbaCor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <Fio d="M-22 -244 C-18 -226 -10 -212 -2 -204 M22 -244 C18 -226 10 -212 2 -204" sw={2.4} op={0.45} cor={L} />
      </g>
      <path d="M-32 -284 C-22 -293 -6 -291 0 -286 C6 -291 22 -293 32 -284 C24 -277 8 -277 0 -280 C-8 -277 -24 -277 -32 -284 Z" fill={BALAAO2.barbaCor} stroke={L} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};

/** Balaão de cara no chão, visto de lado (cabeça pra direita). Origem no chão, largura ≈ 340. */
export const BalaaoProstrado: React.FC<{ a: number; treme?: number }> = ({ a, treme = 1 }) => {
  const t = treme * 2.2 * Math.sin(a * 64);
  return (
    <g transform={`translate(${f1(t)} 0)`}>
      <ellipse cx={20} cy={2} rx={190} ry={13} fill={L} opacity={0.15} />
      {/* pés (sola) */}
      {[[-150, -18], [-132, -34]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(-20)`}>
          <ellipse rx={13} ry={20} fill={PELE.media} stroke={L} strokeWidth={SW} />
          <path d="M-12 -4 L12 -4" stroke="#8a5631" strokeWidth={4} />
        </g>
      ))}
      {/* barra da túnica */}
      <path d="M-148 -6 C-146 -40 -120 -54 -96 -52 L-80 -2 Z" fill={BALAAO2.tunica} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      {/* capa (o "morrinho" das costas) */}
      <path d="M-130 -2 C-136 -80 -78 -132 -12 -132 C52 -132 98 -96 108 -40 L112 -2 Z" fill="#6c4a8a" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <Fio d="M-70 -110 C-60 -80 -56 -46 -58 -10 M0 -126 C8 -90 10 -50 6 -8 M56 -108 C64 -80 70 -50 72 -14" sw={2.6} op={0.4} cor={L} />
      {/* braços esticados pra frente */}
      <path d="M60 -70 C100 -60 150 -40 190 -22 L184 -2 C140 -16 96 -30 54 -40 Z" fill="#573873" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      {[0, 1].map((i) => <ellipse key={i} cx={204 + i * 10} cy={-8 - i * 6} rx={16} ry={9} fill={PELE.media} stroke={L} strokeWidth={SW} />)}
      {/* barba espalhada no chão */}
      <path d="M126 -4 C140 -30 172 -30 188 -6 C170 2 140 4 126 -4 Z" fill={BALAAO2.barbaCor} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      {/* turbante encostado no chão */}
      <path d="M86 -12 C80 -56 108 -86 140 -76 C170 -66 172 -30 158 -8 C140 0 104 2 86 -12 Z" fill={BALAAO2.cabecaCor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <Fio d="M96 -54 C116 -66 142 -64 160 -48 M92 -34 C114 -46 144 -44 164 -28" sw={3} op={0.55} cor={L} />
      {/* risquinhos de tremedeira */}
      <Fio d="M-40 -152 l-8 -16 M-6 -158 l0 -18 M30 -152 l8 -16" sw={3.4} op={0.7 * c01(treme)} cor={L} />
    </g>
  );
};

/** cajado do Balaão, preso na mão (origem = mão). `ang` gira em volta da mão (0 = em pé). */
export const CajadoB: React.FC<{ ang?: number }> = ({ ang = 0 }) => (
  <g transform={`rotate(${f1(ang)})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M0 60 L0 -190 C0 -232 46 -236 48 -200 C49 -184 38 -178 30 -186" stroke={L} strokeWidth={16} />
    <path d="M0 60 L0 -190 C0 -232 46 -236 48 -200 C49 -184 38 -178 30 -186" stroke="#a37450" strokeWidth={8.5} />
  </g>
);
/** moeda de prata/ouro (origem no centro). `gira` 0..1 = de frente → de lado (moeda girando no ar) */
export const Moeda: React.FC<{ r?: number; gira?: number; cor?: string }> = ({ r = 14, gira = 0, cor = "#f2c14e" }) => (
  <g transform={`scale(${f1(Math.max(0.15, Math.abs(Math.cos(gira * Math.PI))))} 1)`}>
    <circle r={r} fill={cor} stroke={L} strokeWidth={3} />
    <circle r={r * 0.62} fill="none" stroke="#b7862c" strokeWidth={2.2} />
  </g>
);
/** bolsinha de moedas (origem = mão que segura) */
export const Bolsa: React.FC = () => (
  <g>
    <path d="M-26 -4 C-34 22 -24 44 0 46 C24 44 34 22 26 -4 C16 -12 -16 -12 -26 -4 Z" fill="#a0683e" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-16 -8 C-10 -16 10 -16 16 -8" stroke="#edbd4f" strokeWidth={5} fill="none" strokeLinecap="round" />
    <circle cx={-6} cy={-12} r={8} fill="#f2c14e" stroke={L} strokeWidth={2.6} />
    <circle cx={8} cy={-14} r={8} fill="#f2c14e" stroke={L} strokeWidth={2.6} />
    <text x={0} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={26} fill="#f6dc8a">$</text>
  </g>
);

// ================================================================== EFEITOS
/** fumacinha de raiva / bufada: `k` 0..1 intensidade. Sobe a partir de (x,y). */
export const Vapor: React.FC<{ a: number; k: number; x: number; y: number; s?: number; dir?: number }> = ({ a, k, x, y, s = 1, dir = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={c01(k)}>
    {[0, 1, 2].map((i) => {
      const t = mod(a * 1.6 + i / 3, 1);
      const r = 14 + t * 22;
      return <circle key={i} cx={f1((i - 1) * 26 + Math.sin(a * 5 + i) * 6 + dir * t * 50)} cy={f1(-t * 90)} r={f1(r)} fill="#fbf7ee" stroke={L} strokeWidth={3} opacity={f1(1 - t)} />;
    })}
  </g>
);
/** estrelinhas de "ai!" girando (origem no centro) */
export const Estrelinhas: React.FC<{ a: number; k?: number; r?: number }> = ({ a, k = 1, r = 46 }) =>
  k > 0.01 ? (
    <g opacity={c01(k * 2)}>
      {[0, 1, 2].map((i) => {
        const g = a * 6 + (i * Math.PI * 2) / 3;
        return (
          <g key={i} transform={`translate(${f1(Math.cos(g) * r)} ${f1(Math.sin(g) * r * 0.35)}) scale(${f1(0.7 + 0.3 * k)})`}>
            <path d="M0 -14 L4 -4 L14 -4 L6 3 L9 14 L0 7 L-9 14 L-6 3 L-14 -4 L-4 -4 Z" fill="#f6d36b" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  ) : null;
/** arco de movimento (o cajado passando) */
export const ArcoGolpe: React.FC<{ k: number; r?: number; de?: number; ate?: number }> = ({ k, r = 220, de = -150, ate = -40 }) => {
  if (k <= 0.01 || k >= 1) return null;
  const a0 = (de * Math.PI) / 180, a1 = (lerp(de, ate, Math.min(1, k * 1.6)) * Math.PI) / 180;
  const op = 1 - c01((k - 0.5) / 0.5);
  return (
    <g opacity={op} fill="none" strokeLinecap="round">
      {[0, 1, 2].map((i) => {
        const rr = r - i * 26;
        return <path key={i} d={`M${f1(Math.cos(a0) * rr)} ${f1(Math.sin(a0) * rr)} A${rr} ${rr} 0 0 1 ${f1(Math.cos(a1) * rr)} ${f1(Math.sin(a1) * rr)}`} stroke={L} strokeWidth={6 - i * 1.5} opacity={1 - i * 0.25} />;
      })}
    </g>
  );
};
/** "!" de susto */
export const Exclama: React.FC<{ k: number; cor?: string }> = ({ k, cor = VERM }) =>
  k > 0.01 ? (
    <g transform={`scale(${f1(k)})`}>
      <path d="M-14 -96 L14 -96 L8 -26 L-8 -26 Z" fill={cor} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={0} cy={-2} r={12} fill={cor} stroke={L} strokeWidth={5} />
    </g>
  ) : null;
/** risquinhos de susto em volta de um ponto */
export const Susto: React.FC<{ k: number; r?: number }> = ({ k, r = 70 }) =>
  k > 0.01 ? (
    <g opacity={c01(k * 2)}>
      {[-150, -120, -90, -60, -30].map((g) => {
        const rad = (g * Math.PI) / 180, r0 = r, r1 = r + 26 * eo(k);
        return <path key={g} d={`M${f1(Math.cos(rad) * r0)} ${f1(Math.sin(rad) * r0)} L${f1(Math.cos(rad) * r1)} ${f1(Math.sin(rad) * r1)}`} stroke={L} strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  ) : null;
/** poeirinha de impacto no chão */
export const Poeira: React.FC<{ k: number; larg?: number }> = ({ k, larg = 160 }) =>
  k > 0.01 && k < 1 ? (
    <g opacity={1 - k}>
      {[-1, -0.5, 0.5, 1].map((l, i) => (
        <circle key={i} cx={f1(l * larg * (0.4 + 0.6 * eo(k)))} cy={f1(-14 - 30 * eo(k) * (i % 2 ? 1 : 0.6))} r={f1(16 + 20 * k)} fill="#f3e6c8" stroke={L} strokeWidth={3} />
      ))}
    </g>
  ) : null;
/** selo de número (contador 1-2-3) */
export const ContadorBadge: React.FC<{ n: number; k: number; ativo: boolean }> = ({ n, k, ativo }) => (
  <g transform={`scale(${f1(0.86 + 0.14 * k)})`}>
    <circle r={58} fill={L} opacity={0.22} transform="translate(6 8)" />
    <circle r={58} fill={k > 0.5 ? VERM : "#fbf6ea"} stroke={L} strokeWidth={6} strokeDasharray={k > 0.5 ? undefined : "14 10"} />
    <text x={0} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={88} fill={k > 0.5 ? "#fffaf0" : "#d8c7a4"}>{n}</text>
    {ativo && k > 0.5 && <circle r={70} fill="none" stroke={OURO_ANJO} strokeWidth={5} opacity={0.8} />}
  </g>
);

// ================================================================== PLACA "CAMINHO ERRADO"
export const PlacaErrado: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => (
  <g transform={`rotate(${f1(-3 + 2 * Math.sin(a * 3) * (1 - c01(k)))})`}>
    <rect x={-12} y={-300} width={24} height={300} fill="#a37450" stroke={L} strokeWidth={SW} />
    <g transform="translate(0 -330)">
      <path d="M-178 -92 L160 -100 L190 0 L162 92 L-176 86 Z" fill={L} opacity={0.22} transform="translate(8 10)" />
      <path d="M-178 -92 L160 -100 L190 0 L162 92 L-176 86 Z" fill="#e9c98f" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <Fio d="M-160 -50 L140 -56 M-160 40 L150 36" sw={2.4} op={0.3} cor={L} />
      {[[-160, -72], [-160, 68], [140, -78], [142, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#8a5631" />)}
      <text x={-2} y={-14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={66} fill={L} letterSpacing={2}>CAMINHO</text>
      <text x={-2} y={60} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={VERM} letterSpacing={3}>ERRADO</text>
    </g>
  </g>
);

// ================================================================== VINHAS / MURO
/** pé de videira (moita verde com cachos roxos). Base em (0,0). */
export const Videira: React.FC<{ s?: number; seed?: number; longe?: boolean; uvas?: boolean }> = ({ s = 1, seed = 1, longe, uvas = true }) => {
  const cs: [number, number, number][] = [[-46, -52, 38], [0, -74, 46], [44, -54, 38], [-18, -36, 34], [24, -32, 34]];
  return (
    <g transform={`scale(${s})`}>
      <path d="M0 0 L0 -40" stroke={longe ? "#8a6c58" : "#7a5236"} strokeWidth={longe ? 6 : 9} strokeLinecap="round" />
      <Massa cs={cs} fill={longe ? "#a9c475" : (seed % 2 ? VINHA : "#8cba58")} sw={longe ? 2.6 : SW} linha={longe ? "#8a6c58" : L} />
      <Fio d="M-30 -66 q10 -8 20 0 M14 -84 q10 -8 20 0" sw={longe ? 2 : 2.6} op={0.45} cor={longe ? "#5f7a3a" : L} />
      {uvas && [[-26 + 8 * hs(seed, 1), -26], [26 - 6 * hs(seed, 2), -22]].map(([x, y], i) => (
        <g key={i} transform={`translate(${f1(x)} ${y})`}>
          {[[0, 0], [-9, -9], [9, -9], [0, -16], [-5, 8], [5, 8], [0, 16]].map(([u, v], j) => (
            <circle key={j} cx={u} cy={v} r={longe ? 6 : 7.5} fill={j % 3 ? UVA_ROXA : "#9662b0"} stroke={longe ? "#5e3574" : L} strokeWidth={longe ? 1.6 : 2.2} />
          ))}
        </g>
      ))}
    </g>
  );
};
/** faixa de muro de pedra (de lado). x0..x1, topo y0, base y1. `sx` rola as pedras. */
export const MuroPedra: React.FC<{ x0: number; x1: number; y0: number; y1: number; sx?: number; cor?: string; corS?: string; per?: number }> = ({ x0, x1, y0, y1, sx = 0, cor = MURO, corS = MURO_S, per = 132 }) => {
  const h = y1 - y0, fileiras = Math.max(2, Math.round(h / 52)), fh = h / fileiras;
  const pedras: React.ReactNode[] = [];
  for (let r = 0; r < fileiras; r++) {
    const off = r % 2 ? per / 2 : 0;
    const n = Math.ceil((x1 - x0) / per) + 2;
    for (let i = -1; i < n; i++) {
      const x = x0 + mod(i * per + off - sx, n * per) - per;
      const w = per - 10 - 14 * hs(i + r * 7, 3), yy = y0 + r * fh + 4;
      pedras.push(<rect key={`${r}_${i}`} x={f1(x + 5)} y={f1(yy)} width={f1(w)} height={f1(fh - 8)} rx={14} fill={hs(i, r) > 0.6 ? corS : cor} stroke={L} strokeWidth={3.2} />);
    }
  }
  return (
    <g>
      <clipPath id={`mp${x0}_${y0}_${y1}`}><rect x={x0} y={y0} width={x1 - x0} height={h} /></clipPath>
      <rect x={x0} y={y0} width={x1 - x0} height={h} fill="#8d7a60" />
      <g clipPath={`url(#mp${x0}_${y0}_${y1})`}>{pedras}</g>
      <path d={`M${x0} ${y0} H${x1}`} stroke={L} strokeWidth={5} />
      <path d={`M${x0} ${y1} H${x1}`} stroke={L} strokeWidth={4} />
    </g>
  );
};

// ================================================================== FUNDO DE LADO (estrada entre vinhas)
export type FrenteLado = "estrada" | "campo" | "muro";
export const FundoLado: React.FC<{ a: number; id: string; sx?: number; chao?: number; frente?: FrenteLado; muroFrenteY?: number; sol?: boolean; luz?: number }> = ({
  a, id, sx = 0, chao = 1200, frente = "estrada", muroFrenteY, sol = true, luz = 0,
}) => {
  const topoMuro = chao - 160;
  const mfY = muroFrenteY ?? chao + 120;
  return (
    <g>
      <Ceu2 tipo="dia" id={`${id}c`} />
      <rect x={-200} y={-200} width={1480} height={chao} fill={CEU_DIA} opacity={0.25} />
      {sol && <Sol2 x={810} y={500} r={66} halo={1.2} cor={SOL} />}
      <Nuvem2 x={mod(220 - sx * 0.04, 1500) - 200} y={640} s={0.8} />
      <Nuvem2 x={mod(980 - sx * 0.04, 1500) - 200} y={560} s={0.6} espelha />
      {/* morros longe */}
      <Morro2 longe cor="#d8e3b2" d={`M-300 ${chao - 330} C-60 ${chao - 420} 260 ${chao - 380} 480 ${chao - 410} C720 ${chao - 440} 980 ${chao - 370} 1400 ${chao - 400} L1400 ${chao} L-300 ${chao} Z`} />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`translate(${f1(mod(i * 130 - sx * 0.25, 1560) - 240)} ${chao - 318 + (i % 2) * 10})`}><Videira s={0.42} seed={i} longe uvas={false} /></g>
      ))}
      <Morro2 cor="#bfd68e" d={`M-300 ${chao - 250} C40 ${chao - 300} 300 ${chao - 260} 560 ${chao - 280} C820 ${chao - 300} 1100 ${chao - 250} 1400 ${chao - 270} L1400 ${chao} L-300 ${chao} Z`} />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} transform={`translate(${f1(mod(i * 190 - sx * 0.5, 1710) - 260)} ${chao - 214 + (i % 2) * 8})`}><Videira s={0.66} seed={i + 3} longe /></g>
      ))}
      {/* muro de trás + vinhas espiando por cima */}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`translate(${f1(mod(i * 230 - sx * 0.9, 1840) - 260)} ${topoMuro + 12})`}><Videira s={1.05} seed={i + 7} /></g>
      ))}
      <MuroPedra x0={-300} x1={1400} y0={topoMuro} y1={chao - 6} sx={sx * 0.9} />
      {/* estrada */}
      <rect x={-300} y={chao - 6} width={1700} height={1100} fill="#ecd7aa" />
      <path d={`M-300 ${chao - 6} H1400`} stroke={L} strokeWidth={4} />
      <path d={`M-300 ${chao + 44} C200 ${chao + 34} 700 ${chao + 54} 1400 ${chao + 40}`} stroke="#d8bd86" strokeWidth={12} fill="none" opacity={0.7} />
      <path d={`M-300 ${chao + 112} C300 ${chao + 102} 800 ${chao + 122} 1400 ${chao + 108}`} stroke="#d8bd86" strokeWidth={10} fill="none" opacity={0.6} />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`translate(${f1(mod(i * 170 + 40 - sx, 1700) - 200)} ${chao + 20 + (i % 3) * 46})`}><Pedra2 x={0} y={0} s={0.42 + 0.2 * hs(i, 5)} cor="#d9c7a2" /></g>
      ))}
      {frente === "campo" && (
        <g>
          <path d={`M-300 ${chao + 150} C100 ${chao + 130} 600 ${chao + 160} 1400 ${chao + 140} L1400 3000 L-300 3000 Z`} fill="#b5d07a" stroke={L} strokeWidth={4} />
          <Tufos pts={Array.from({ length: 16 }, (_, i) => [mod(i * 97 - sx * 1.2, 1600) - 200, chao + 200 + (i % 4) * 70, 1.2])} cor="#5f8a35" sw={3.4} />
          <Flores2 pts={Array.from({ length: 12 }, (_, i) => [mod(i * 131 + 50 - sx * 1.2, 1600) - 200, chao + 230 + (i % 3) * 90, 1.3])} />
        </g>
      )}
      {frente === "muro" && (
        <g>
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i} transform={`translate(${f1(mod(i * 250 + 80 - sx * 1.2, 1750) - 260)} ${mfY + 20})`}><Videira s={1.25} seed={i + 2} /></g>
          ))}
          <MuroPedra x0={-300} x1={1400} y0={mfY} y1={mfY + 700} sx={sx * 1.2} per={170} />
        </g>
      )}
      {frente === "estrada" && <Tufos pts={Array.from({ length: 10 }, (_, i) => [mod(i * 150 - sx * 1.1, 1500) - 200, chao + 170 + (i % 2) * 40, 1.1])} cor="#8a9a4a" sw={3} op={0.7} />}
      {luz > 0.01 && <rect x={-300} y={-300} width={1800} height={2600} fill={LUZ_ANJO} opacity={0.28 * c01(luz)} />}
    </g>
  );
};

// ================================================================== FUNDO DE FRENTE (ponto de fuga)
const VF: Pt = [540, 880];
export const FundoFrente: React.FC<{ a: number; id: string; luz?: number }> = ({ a, id, luz = 0 }) => {
  const yH = VF[1];
  // bordas da estrada (fuga → perto)
  const eE = (y: number) => lerp(VF[0] - 22, -120, (y - yH) / (1920 - yH));
  const eD = (y: number) => 1080 - eE(y);
  // topo do muro: do ponto de fuga até a borda da tela
  const topoE = (x: number) => lerp(yH - 22, yH + 250, (VF[0] - 30 - x) / (VF[0] + 230));
  const muroE = `M${VF[0] - 26} ${yH - 18} L-260 ${f1(topoE(-260))} L-260 2100 L${f1(eE(2100))} 2100 L${VF[0] - 22} ${yH + 4} Z`;
  // pedras em perspectiva: colunas que encolhem perto do ponto de fuga, 3 fileiras desencontradas
  const yBase = (x: number) => yH + 4 + ((VF[0] - 22 - x) / (VF[0] - 22 + 120)) * (1920 - yH);
  const pW = (x: number, t: number): Pt => [x, lerp(yBase(x), topoE(x), t)];
  const xs = Array.from({ length: 15 }, (_, i) => (VF[0] - 28) - 790 * Math.pow(i / 14, 1.7));
  const pedras: React.ReactNode[] = [];
  for (let r = 0; r < 3; r++) {
    for (let j = 0; j < xs.length - 1; j++) {
      const xa = r % 2 ? (xs[j] + (j > 0 ? xs[j - 1] : xs[j]) ) / 2 : xs[j], xb = r % 2 ? (xs[j] + xs[j + 1]) / 2 : xs[j + 1];
      if (xa - xb < 3) continue;
      const g = Math.min(6, (xa - xb) * 0.08);
      const t0 = r / 3 + 0.02, t1 = (r + 1) / 3 - 0.02;
      const q = [pW(xa - g, t0), pW(xb + g, t0), pW(xb + g, t1), pW(xa - g, t1)];
      pedras.push(<path key={`${r}_${j}`} d={`M${q.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")} Z`} fill={hs(j, r) > 0.62 ? MURO_S : MURO} stroke={L} strokeWidth={f1(1.6 + 2.2 * (j / 14))} strokeLinejoin="round" />);
    }
  }
  const muro = (lado: number) => (
    <g transform={lado < 0 ? undefined : "translate(1080 0) scale(-1 1)"}>
      <path d={muroE} fill="#8d7a60" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {pedras}
      <path d={`M${VF[0] - 26} ${yH - 18} L-260 ${f1(topoE(-260))}`} stroke={L} strokeWidth={6} />
      {/* vinhas espiando por cima do muro */}
      {[0.06, 0.13, 0.22, 0.34, 0.5, 0.7, 0.95].map((s, i) => {
        const x = lerp(VF[0] - 40, -200, s);
        return <g key={i} transform={`translate(${f1(x)} ${f1(topoE(x) + 6)})`}><Videira s={0.25 + 1.5 * s} seed={i + 1} longe={s < 0.15} /></g>;
      })}
    </g>
  );
  return (
    <g>
      <Ceu2 tipo="dia" id={`${id}c`} />
      <Sol2 x={800} y={560} r={60} halo={1.3} cor={SOL} />
      <Nuvem2 x={200} y={640} s={0.7} />
      <Morro2 longe cor="#d8e3b2" d={`M-300 ${yH - 60} C0 ${yH - 130} 300 ${yH - 80} 540 ${yH - 100} C780 ${yH - 120} 1060 ${yH - 70} 1400 ${yH - 110} L1400 ${yH + 60} L-300 ${yH + 60} Z`} />
      {/* campos de vinha (fileiras que fogem pro centro) */}
      {[-1, 1].map((lado) => (
        <g key={lado} transform={lado < 0 ? undefined : "translate(1080 0) scale(-1 1)"}>
          <path d={`M${VF[0] - 20} ${yH - 30} L-300 ${yH - 30} L-300 ${yH + 520} Z`} fill="#b9d184" stroke="#8a6c58" strokeWidth={2.6} />
          {[0, 1, 2, 3, 4].map((k) => {
            const yN = yH + 10 + k * 70;
            return <path key={k} d={`M${VF[0] - 30} ${yH - 24} L-300 ${f1(yN)}`} stroke="#8fb259" strokeWidth={10 + k * 5} strokeLinecap="round" />;
          })}
        </g>
      ))}
      {/* estrada */}
      <path d={`M${VF[0] - 22} ${yH + 4} L${VF[0] + 22} ${yH + 4} L${f1(eD(2100))} 2100 L${f1(eE(2100))} 2100 Z`} fill="#ecd7aa" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${VF[0] - 6} ${yH + 6} L${f1(VF[0] - 150)} 2100 M${VF[0] + 6} ${yH + 6} L${f1(VF[0] + 150)} 2100`} stroke="#d8bd86" strokeWidth={14} opacity={0.7} />
      {Array.from({ length: 9 }, (_, i) => {
        const y = lerp(yH + 60, 1880, (i / 8) ** 1.6), s = 0.2 + 0.9 * ((y - yH) / (1920 - yH));
        const x = lerp(eE(y), eD(y), 0.15 + 0.7 * hs(i, 9));
        return <Pedra2 key={i} x={Math.round(x)} y={Math.round(y)} s={s} cor="#d9c7a2" />;
      })}
      {muro(-1)}
      {muro(1)}
      {luz > 0.01 && <rect x={-300} y={-300} width={1800} height={2600} fill={LUZ_ANJO} opacity={0.3 * c01(luz)} />}
    </g>
  );
};
/** largura da estrada (frente) na altura y */
export const larguraEstrada = (y: number) => 2 * (540 - lerp(VF[0] - 22, -120, (y - VF[1]) / (1920 - VF[1])));

/** orelhas da jumenta em primeiro plano (POV). Origem = base entre as orelhas (fundo da tela). */
export const OrelhasPOV: React.FC<{ a: number; treme?: number; alerta?: number }> = ({ a, treme = 0, alerta = 1 }) => {
  const tr = treme * 3 * Math.sin(a * 60);
  const orelha = (l: number) => (
    <g transform={`translate(${l * 230} 0) rotate(${f1(l * lerp(34, 14, alerta) + tr)})`}>
      <path d="M0 40 C-90 -60 -96 -420 -30 -620 C-8 -680 22 -680 40 -620 C100 -420 90 -60 0 40 Z" fill={CJ.cor} stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <path d="M2 -40 C-50 -120 -54 -420 -8 -560 C30 -420 42 -130 2 -40 Z" fill={CJ.rosa} />
      <Fio d="M-40 -300 C-34 -380 -20 -460 -4 -520" sw={3} op={0.4} cor={L} />
    </g>
  );
  return (
    <g>
      {orelha(-1)}{orelha(1)}
      <path d="M-330 120 C-300 -10 -120 -60 0 -60 C120 -60 300 -10 330 120 Z" fill={CJ.cor} stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-90 -40 q30 -70 70 -24 q20 -60 70 -10 q30 -40 60 14 q-90 30 -200 20 Z" fill={CJ.crina} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};

// ================================================================== HOJE: RUA DE DIA
/** semáforo de pedestre. Origem = pé do poste. `verde` 0..1 troca a luz. */
export const Semaforo: React.FC<{ a: number; verde?: number; h?: number }> = ({ a, verde = 0, h = 470 }) => {
  const v = c01(verde);
  const pisca = 0.85 + 0.15 * Math.sin(a * 6);
  return (
    <g>
      <rect x={-11} y={-h} width={22} height={h} fill="#6e7a78" stroke={L} strokeWidth={SW} />
      <g transform={`translate(0 ${-h - 10})`}>
        <rect x={-62} y={-200} width={124} height={210} rx={18} fill="#3f4a4a" stroke={L} strokeWidth={5} />
        {/* vermelho: mãozinha */}
        <circle cx={0} cy={-148} r={46} fill={v < 0.5 ? "#e5483a" : "#5a3a36"} stroke={L} strokeWidth={4} />
        {v < 0.5 && <circle cx={0} cy={-148} r={78} fill="#ff6a4a" opacity={0.28 * pisca} filter="url(#bri2)" />}
        <path d="M-16 -128 L-16 -158 q0 -8 6 -8 q6 0 6 8 L-4 -168 q0 -8 6 -8 q6 0 6 8 L8 -164 q0 -7 6 -7 q6 0 6 7 L20 -136 q0 12 -12 14 L-6 -120 q-10 0 -10 -8 Z" fill={v < 0.5 ? "#fff1e6" : "#7a5c58"} />
        {/* verde: bonequinho andando */}
        <circle cx={0} cy={-48} r={46} fill={v >= 0.5 ? "#4cc17a" : "#2f4a3a"} stroke={L} strokeWidth={4} />
        {v >= 0.5 && <circle cx={0} cy={-48} r={78} fill="#6ee59a" opacity={0.3} filter="url(#bri2)" />}
        <g fill={v >= 0.5 ? "#effff4" : "#3e5a48"} stroke="none">
          <circle cx={2} cy={-76} r={7} />
          <path d="M-4 -68 L8 -68 L10 -46 L18 -28 L10 -26 L2 -42 L-6 -26 L-14 -28 L-6 -46 Z" />
        </g>
      </g>
    </g>
  );
};
/** carrinho amarelo de lado (virado pra direita). Origem = chão no meio. ~560 de largura, ~220 de altura. */
export const CarroLado: React.FC<{ a: number; vel?: number }> = ({ a, vel = 1 }) => {
  const g = a * 900 * vel;
  const roda = (x: number) => (
    <g transform={`translate(${x} -46)`}>
      <circle r={50} fill="#2f2a2a" stroke={L} strokeWidth={5} />
      <circle r={22} fill="#cfd3d3" stroke={L} strokeWidth={3} />
      <path d={`M${f1(Math.cos(g / 50) * 20)} ${f1(Math.sin(g / 50) * 20)} L${f1(-Math.cos(g / 50) * 20)} ${f1(-Math.sin(g / 50) * 20)}`} stroke={L} strokeWidth={3} />
    </g>
  );
  return (
    <g>
      <ellipse cx={0} cy={4} rx={290} ry={16} fill={L} opacity={0.18} />
      {vel > 0.2 && [0, 1, 2].map((i) => <path key={i} d={`M${-330 - i * 40} ${-170 + i * 50} L${-460 - i * 60} ${-170 + i * 50}`} stroke={L} strokeWidth={6 - i} strokeLinecap="round" opacity={0.7} />)}
      <path d="M-270 -60 C-274 -120 -250 -138 -200 -142 L-150 -146 C-120 -210 -80 -226 0 -228 C80 -228 120 -214 160 -150 L240 -140 C276 -134 290 -110 286 -60 C286 -40 270 -34 250 -34 L-250 -34 C-266 -34 -272 -44 -270 -60 Z" fill="#e9b949" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-130 -146 C-104 -196 -74 -208 -10 -210 L-10 -146 Z" fill="#cfe8f2" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M10 -210 C70 -208 100 -196 136 -146 L10 -146 Z" fill="#cfe8f2" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-100 -168 l30 -26 M40 -190 l30 30" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      {/* motorista (carneiro) */}
      <circle cx={70} cy={-170} r={24} fill="#fff7ea" stroke={L} strokeWidth={3.4} />
      <circle cx={80} cy={-172} r={3.4} fill={L} />
      <path d="M-260 -92 L280 -92" stroke="#c99a2e" strokeWidth={5} opacity={0.6} />
      <ellipse cx={276} cy={-96} rx={12} ry={16} fill="#fff4c8" stroke={L} strokeWidth={3} />
      <rect x={-276} y={-104} width={14} height={20} rx={4} fill="#e5483a" stroke={L} strokeWidth={3} />
      {roda(-160)}{roda(170)}
    </g>
  );
};
/** relógio de pulso (origem = casco/mão da ovelha) */
export const Relogio: React.FC<{ a: number }> = ({ a }) => (
  <g transform="translate(-2 14)">
    <rect x={-20} y={-8} width={40} height={16} rx={6} fill="#5d4a3e" stroke={L} strokeWidth={3} />
    <circle r={17} fill="#fffdf6" stroke={L} strokeWidth={3.6} />
    <path d={`M0 0 L0 -11 M0 0 L${f1(9 * Math.cos(a * 3))} ${f1(9 * Math.sin(a * 3))}`} stroke={L} strokeWidth={2.6} strokeLinecap="round" />
  </g>
);
/** rua de dia: céu claro, casinhas pastel, calçada (topo em `calc`), meio-fio e faixa de pedestre na frente. */
export const FundoRua: React.FC<{ a: number; id: string; calc?: number }> = ({ a, id, calc = 1010 }) => {
  const meio = calc + 130;
  const casas: [number, number, number, string, string][] = [
    [-80, 330, 460, "#f3c6b0", "#d99c84"], [250, 300, 520, "#bfe0d0", "#8fbfa9"], [550, 300, 440, "#f6e3a1", "#d9bf68"], [850, 330, 500, "#c9d8f0", "#97acd2"],
  ];
  return (
    <g>
      <defs><linearGradient id={`${id}ceu`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9d6ea" /><stop offset="0.6" stopColor={CEU_DIA} /><stop offset="1" stopColor={CEU_DIA2} /></linearGradient></defs>
      <rect x={-300} y={-300} width={1700} height={calc + 300} fill={`url(#${id}ceu)`} />
      <Sol2 x={830} y={360} r={58} halo={1.1} cor={SOL} />
      <Nuvem2 x={mod(300 + a * 8, 1400) - 160} y={500} s={0.8} />
      {/* prédios do fundo, lavados */}
      {[[-60, 380, 260], [180, 300, 220], [420, 420, 240], [700, 360, 260], [960, 400, 220]].map(([x, h, w], i) => (
        <rect key={i} x={x} y={calc - 380 - h} width={w} height={h + 40} fill="#dfe6e2" stroke="#8a6c58" strokeWidth={2.6} />
      ))}
      {casas.map(([x, w, h, cor, cs], i) => (
        <g key={i}>
          <rect x={x} y={calc - h} width={w} height={h} fill={cor} stroke={L} strokeWidth={SW} />
          <path d={`M${x - 16} ${calc - h} L${x + w + 16} ${calc - h} L${x + w + 6} ${calc - h - 28} L${x - 6} ${calc - h - 28} Z`} fill={cs} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          {[0, 1].map((r) => [0, 1].map((c) => (
            <g key={`${r}${c}`} transform={`translate(${x + 50 + c * (w - 160)} ${calc - h + 50 + r * 130})`}>
              <rect width={60} height={76} rx={6} fill="#e8f6fb" stroke={L} strokeWidth={3.4} />
              <path d="M30 0 V76 M0 38 H60" stroke={L} strokeWidth={2.6} />
              <rect x={-8} y={76} width={76} height={10} rx={3} fill={cs} stroke={L} strokeWidth={2.6} />
            </g>
          )))}
          {i === 2 && (
            <g>
              <path d={`M${x + 10} ${calc - 150} L${x + w - 10} ${calc - 150} L${x + w + 10} ${calc - 110} L${x - 10} ${calc - 110} Z`} fill="#e5483a" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
              {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${x + 10 + k * ((w - 20) / 6) + (w - 20) / 12} ${calc - 150} l0 40`} stroke="#fffaf0" strokeWidth={14} opacity={0.85} />)}
            </g>
          )}
          <rect x={x + w / 2 - 34} y={calc - 104} width={68} height={104} rx={4} fill={cs} stroke={L} strokeWidth={3.4} />
        </g>
      ))}
      <g transform={`translate(1010 ${calc + 6})`}><Arvore2 x={0} y={0} s={1.2} seed={4} /></g>
      {/* calçada */}
      <rect x={-300} y={calc} width={1700} height={meio - calc} fill={CALCADA} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-200 + i * 110} ${calc} l-30 ${meio - calc}`} stroke={CALCADA_S} strokeWidth={3} />)}
      <path d={`M-300 ${calc} H1400`} stroke={L} strokeWidth={4} />
      <rect x={-300} y={meio} width={1700} height={22} fill={CALCADA_S} stroke={L} strokeWidth={4} />
      {/* rua + faixa de pedestre */}
      <rect x={-300} y={meio + 22} width={1700} height={1200} fill={ASFALTO} />
      <path d={`M-300 ${meio + 22} H1400`} stroke={L} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((k) => {
        const y = meio + 40 + k * 64 + k * k * 10, h = 34 + k * 9;
        const x0 = 90 - k * 26, x1 = 760 + k * 26;
        return <path key={k} d={`M${x0} ${y} L${x1} ${y} L${x1 + 6} ${y + h} L${x0 - 6} ${y + h} Z`} fill={FAIXA} stroke={ASFALTO_S} strokeWidth={2.6} />;
      })}
    </g>
  );
};
