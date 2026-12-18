// Curto 07 — MÓDULO JÓ (item 2): D1 ("Dois: Jó perdeu tudo num dia. E os amigos disseram: alguma coisa você fez.")
// · D2 ("No fim, Deus ficou bravo foi com os amigos."). Faixa: T.D1 − 0,17 até T.E1 − 0,17. ids SVG com prefixo "j7".
// Tudo ancorado na fala (w/T). RITMO CALMO: 5 planos, 1–2 coisas animando por vez, letreiro um por vez;
// tremor/hit-stop/clarão SÓ no "bravo".
//   j1  "Dois: Jó perdeu tudo"  carimbo "2" → rastreador. A fazenda de Jó num dia bonito; em 3 batidas:
//       "Jó" = bois e camelos somem em nuvenzinhas de poeira · "perdeu" = a casa racha e desaba · "tudo" = o céu fecha.
//       Jó: braços abertos → mãos no rosto → chora e cai de joelhos. Letreiro JÓ PERDEU / TUDO, etiqueta JÓ 1.
//   j2  "num dia. E os amigos disseram:"  (corte seco, mesmo lugar) Jó nas cinzas, roupa rasgada, curativos; os 3 amigos
//       (azul, verde, vinho) chegam por trás do muro quebrado com cara de pena e sentam.
//   j3  "alguma coisa você fez."  mais perto: em "alguma" os três apontam o dedo juntos; balão ALGUMA COISA / VOCÊ FEZ!;
//       em "fez" o dedo cutuca de novo; Jó encolhe.
//   j4  "No fim, Deus"  a câmera sobe pro céu: as nuvens roncam e brilham dourado por dentro; os amigos olham pra cima.
//   j5  "ficou bravo foi com os amigos."  "bravo" = HIT: as nuvens se abrem, raio e coluna de luz dourada caem ATRÁS dos
//       amigos (hit-stop + tremor + clarão); os dedos murcham, eles suam e encolhem; Jó levanta o olhar e a luz chega nele.
//       Letreiro DEUS FICOU BRAVO / COM OS AMIGOS, etiqueta JÓ 42:7.
import { React, Easing, T, w, ir, pk, q, Etiqueta, FONTE, COR, VERM, TINTA, VERDE, DOURADO, INICIO, tremor, amassa, L } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { congela } from "../../estilo/dinamica";
import { Pessoa2, PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ceu2, Sol2, Nuvem2, Morro2, Tufos, Arvore2, Passaros2, Flores2 } from "../../estilo/v2/cenario2";
import { Fio } from "../../estilo/v2/base";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Cintila, LuzDeus } from "./elenco";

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
/** sai de cena (encolhe) entre t e t+d */
const some = (a: number, t: number, d = 0.18) => 1 - io(c01((a - t) / d));
/** Etiqueta usa quadros absolutos do vídeo (o vídeo começa em a = −INICIO) */
const fr = (t: number) => q(t + INICIO);
const mixP = (p: Pt, r: Pt, t: number): Pt => [mix(p[0], r[0], t), mix(p[1], r[1], t)];
/** câmera com tremor */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 14): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};

// ------------------------------------------------------------------ marcas na fala
const J = {
  dois: w("D1", "Dois"), jo: w("D1", "Jó"), perdeu: w("D1", "perdeu"), tudo: w("D1", "tudo"), num: w("D1", "num"), dia: w("D1", "dia"),
  e: w("D1", "E"), amigos1: w("D1", "amigos"), disseram: w("D1", "disseram"),
  alguma: w("D1", "alguma"), coisa: w("D1", "coisa"), voce: w("D1", "você"), fez: w("D1", "fez"),
  no: w("D2", "No"), fim: w("D2", "fim"), deus: w("D2", "Deus"), ficou: w("D2", "ficou"), bravo: w("D2", "bravo"),
  foi: w("D2", "foi"), com: w("D2", "com"), amigos2: w("D2", "amigos"),
};
// inícios dos planos
const S1 = T.D1 - 0.17, S2 = J.dia - 0.05, S3 = J.alguma - 0.1, S4 = T.D2 - 0.06, S5 = J.bravo - 0.08;
const FIM = T.E1 - 0.17;
/** o único golpe do módulo */
const HIT = J.bravo;

// ------------------------------------------------------------------ rastreador "1 · 2 · 3" (igual ao curto 06)
const SLOT_X = [118, 195, 272], SLOT_Y = 330;
const VOO = 0.5, CHEGA = 0.78; // o carimbo "2" fica VOO s e chega ao rastreador em CHEGA s
const ACENDE2 = J.dois + CHEGA;

const Visto: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-12 0 L-3 9 L13 -9" stroke={TINTA} strokeWidth={9} />
    <path d="M-12 0 L-3 9 L13 -9" stroke="#fffaf0" strokeWidth={4.4} />
  </g>
);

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
      const corN = feito || ativo ? "#fffaf0" : "#a8977a";
      return (
        <g key={i} transform={`translate(${x} ${SLOT_Y}) rotate(${f1(espera)}) scale(${f1(pop * pul)})`}>
          {ativo && <circle r={40 + 4 * Math.sin(a * 6)} fill="none" stroke={DOURADO} strokeWidth={6} opacity={0.75} />}
          <circle r={30} fill={fundo} stroke={TINTA} strokeWidth={4.5} />
          <text y={17} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill={corN}>{i + 1}</text>
          {feito && <g transform="translate(22 -22)"><circle r={13} fill={VERDE} stroke={TINTA} strokeWidth={3} /><Visto s={0.75} /></g>}
        </g>
      );
    })}
  </g>
);

/** carimbo grande "2": cai, amassa e assenta em J.dois; em +VOO voa pro rastreador */
const Carimbo2: React.FC<{ a: number; x: number; y: number; r?: number; rot?: number }> = ({ a, x, y, r = 140, rot = -10 }) => {
  const t = J.dois;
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

/** balão de grito com duas linhas (centro na origem; cauda até `cauda`) */
const BalaoAcusa: React.FC<{ l1: string; l2: string; k2: number; w?: number; h?: number; tam?: number; cauda: Pt }> = ({ l1, l2, k2, w: bw = 640, h: bh = 300, tam = 82, cauda }) => {
  const n = 18;
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const ang = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? 0.86 : 1;
    return `${f1(Math.cos(ang) * (bw / 2) * r)},${f1(Math.sin(ang) * (bh / 2) * r)}`;
  }).join(" ");
  const bx = cauda[0] > 0 ? 60 : -60;
  return (
    <g strokeLinejoin="round">
      <polygon points={pts} fill={TINTA} opacity={0.22} transform="translate(10 14)" />
      <path d={`M${bx - 46} ${bh * 0.3} L${cauda[0]} ${cauda[1]} L${bx + 46} ${bh * 0.3} Z`} fill="#fff" stroke={L} strokeWidth={7} />
      <polygon points={pts} fill="#fff" stroke={L} strokeWidth={7} />
      <path d={`M${bx - 38} ${bh * 0.33} L${bx + 38} ${bh * 0.33}`} stroke="#fff" strokeWidth={16} />
      <text y={-tam * 0.2} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={TINTA} letterSpacing={2}>{l1}</text>
      {k2 > 0.001 && (
        <g transform={`translate(0 ${f1(tam * 0.92)}) scale(${f1(k2)})`}>
          <text y={tam * 0.06} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam * 1.12} fill="#c8372d" letterSpacing={2}>{l2}</text>
        </g>
      )}
    </g>
  );
};

// ================================================================== ELENCO DO MÓDULO
// ---- Jó: barba grisalha longa, cabelo curto grisalho. Rico (túnica dourada, manto roxo) → nas cinzas (túnica gasta, rasgada).
const JO_RICO: Omit<Pessoa2Props, "id"> = {
  tunica: "#e2c27e", faixa: "#8a3f5f", manto: { tipo: "capa", cor: "#7a5a9a", cor2: "#5f4580" }, cabeloTipo: "curto", cabelo: "#d5cfc4",
  barba: "longa", barbaCor: "#dcd6cb", pele: PELE.morena,
};
const JO_POBRE: Omit<Pessoa2Props, "id"> = { ...JO_RICO, tunica: "#b9aa8e", faixa: null, manto: undefined };
const CINZA_SUJA = "#7d766e";

type JoP = Omit<Pessoa2Props, "id"> & { id: string; pobre?: boolean };
/** Jó (pés na origem, altura ≈ 372). `pobre` = túnica rasgada, remendo, curativo na cabeça, no rosto e no braço, sujeira de cinza. */
const Jo7: React.FC<JoP> = ({ id, pobre, ...p }) => {
  const incl = p.incl ?? 0, vira = p.vira ?? 0, dxF = vira * 3;
  const maoE = p.maoE ?? [-66, -128];
  const ombE: Pt = [-46, -222];
  const band = mixP(ombE, maoE, 0.62);
  const angB = (Math.atan2(maoE[1] - ombE[1], maoE[0] - ombE[0]) * 180) / Math.PI;
  return (
    <g>
      <Pessoa2 id={id} {...(pobre ? JO_POBRE : JO_RICO)} {...p} />
      {pobre && (
        <g>
          {/* rasgos e remendo na túnica */}
          <path d="M-34 -196 L-22 -188 L-30 -176 L-16 -168 L-26 -154 L-40 -164 L-36 -178 Z" fill="#5c4a3a" stroke={L} strokeWidth={3} strokeLinejoin="round" />
          <path d="M18 -150 L30 -158 L28 -144 L40 -138 L26 -130 L16 -138 Z" fill="#5c4a3a" stroke={L} strokeWidth={3} strokeLinejoin="round" />
          <g transform="translate(22 -204) rotate(8)">
            <rect x={-15} y={-14} width={30} height={28} rx={3} fill="#9a8a6c" stroke={L} strokeWidth={3} />
            <path d="M-11 -10 l4 0 M-11 -2 l4 0 M-11 6 l4 0 M8 -10 l4 0 M8 -2 l4 0 M8 6 l4 0" stroke={L} strokeWidth={2.2} strokeLinecap="round" />
          </g>
          {/* manchas de cinza */}
          <ellipse cx={-6} cy={-110} rx={26} ry={10} fill={CINZA_SUJA} opacity={0.3} />
          <ellipse cx={34} cy={-178} rx={14} ry={8} fill={CINZA_SUJA} opacity={0.3} />
          {/* atadura no braço esquerdo */}
          <g transform={`translate(${f1(band[0])} ${f1(band[1])}) rotate(${f1(angB)})`}>
            <rect x={-14} y={-17} width={28} height={34} rx={6} fill="#fbf4e4" stroke={L} strokeWidth={3} />
            <path d="M-6 -15 L-6 15 M5 -15 L5 15" stroke={L} strokeWidth={1.8} opacity={0.4} />
          </g>
          {/* cabeça: faixa com nó + curativo no rosto */}
          <g transform={`rotate(${f1(incl)} 0 -246) translate(${f1(dxF)} 0)`}>
            <path d="M-55 -336 Q0 -350 55 -336 L54 -318 Q0 -332 -54 -318 Z" fill="#fbf4e4" stroke={L} strokeWidth={3.2} strokeLinejoin="round" />
            <path d="M-30 -340 l-2 16 M18 -342 l-1 16" stroke={L} strokeWidth={1.8} opacity={0.35} />
            <path d="M52 -330 C70 -336 78 -326 72 -316 C66 -308 58 -318 54 -324 Z" fill="#fbf4e4" stroke={L} strokeWidth={3} strokeLinejoin="round" />
            <path d="M58 -322 C66 -312 70 -300 64 -292 M60 -322 C72 -318 80 -308 80 -298" stroke={L} strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d="M58 -322 C66 -312 70 -300 64 -292 M60 -322 C72 -318 80 -308 80 -298" stroke="#fbf4e4" strokeWidth={4} fill="none" strokeLinecap="round" />
            <g transform={`translate(${f1(-36 + vira * 6)} -290) rotate(-28)`}>
              <rect x={-14} y={-6} width={28} height={12} rx={5} fill="#f2c79a" stroke={L} strokeWidth={2.6} />
              <rect x={-5} y={-6} width={10} height={12} fill="#e5b282" stroke={L} strokeWidth={1.6} />
            </g>
            <ellipse cx={f1(30 + vira * 6)} cy={-312} rx={9} ry={5} fill={CINZA_SUJA} opacity={0.3} />
          </g>
        </g>
      )}
      {/* rugas */}
      <g transform={`rotate(${f1(incl)} 0 -246) translate(${f1(dxF)} 0)`}>
        <Fio d="M-44 -306 l-7 -3 M-44 -299 l-8 1 M44 -306 l7 -3 M44 -299 l8 1" sw={2.4} op={0.45} cor={L} />
      </g>
    </g>
  );
};

// ---- os três amigos (Jó 2:11): Elifaz (azul, turbante), Bildade (verde, touca), Zofar (vinho, barba preta)
const AMIGOS: Omit<Pessoa2Props, "id">[] = [
  { tunica: "#5f86ad", faixa: "#f0c768", cabeca: "turbante", cabecaCor: "#f3e6c8", barba: "cheia", barbaCor: "#ece6da", pele: PELE.media },
  { tunica: "#7fa05a", faixa: "#8a5631", cabeca: "touca", cabecaCor: "#e9d29a", cabecaCor2: "#5f7a45", barba: "curta", barbaCor: "#6b4329", cabelo: "#6b4329", pele: PELE.clara },
  { tunica: "#a8485a", faixa: "#edbd4f", manto: { tipo: "faixa", cor: "#6a3a5e", cor2: "#57304d" }, cabeloTipo: "curto", cabelo: "#2f2018", barba: "cheia", barbaCor: "#2f2018", pele: PELE.escura, larg: 1.06 },
];

/** gota de suor (centro na origem) */
const Gota: React.FC<{ s?: number; op?: number }> = ({ s = 1, op = 1 }) => (
  <path transform={`scale(${s})`} d="M0 -13 C5 -6 9 -1 9 4 C9 9 5 12 0 12 C-5 12 -9 9 -9 4 C-9 -1 -5 -6 0 -13 Z" fill="#bfe3f5" stroke={L} strokeWidth={2.6} opacity={op} />
);

// ---- bichos da fazenda (vista de lado, olhando pra direita; pés na origem)
const BOI = { c: "#c98d58", esc: "#a8703f", mancha: "#f4e8d2", focinho: "#f0b9a2", chifre: "#f3e6c8" } as const;
const Boi: React.FC<{ a: number; fase?: number }> = ({ a, fase = 0 }) => {
  const mastiga = Math.sin(a * 9 + fase) * 2.5;
  const nod = Math.sin(a * 2.2 + fase) * 4;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={4} cy={3} rx={100} ry={11} fill={L} opacity={0.14} />
      <path d={`M-86 -96 C-104 -84 -106 -60 ${f1(-100 + Math.sin(a * 3 + fase) * 6)} -40`} stroke={L} strokeWidth={9} fill="none" />
      <path d={`M-86 -96 C-104 -84 -106 -60 ${f1(-100 + Math.sin(a * 3 + fase) * 6)} -40`} stroke={BOI.esc} strokeWidth={4} fill="none" />
      <ellipse cx={f1(-100 + Math.sin(a * 3 + fase) * 6)} cy={-34} rx={8} ry={10} fill="#5a3d2c" stroke={L} strokeWidth={3} />
      {[-62, -36, 38, 62].map((x, i) => (
        <g key={i}>
          <rect x={x - 10} y={-58} width={20} height={56} rx={7} fill={i % 2 ? BOI.c : BOI.esc} stroke={L} strokeWidth={4} />
          <rect x={x - 10} y={-12} width={20} height={12} rx={4} fill="#5a3d2c" stroke={L} strokeWidth={3} />
        </g>
      ))}
      <path d="M-92 -62 C-100 -116 -60 -138 -6 -136 C44 -138 84 -124 90 -90 C94 -60 74 -42 32 -42 L-52 -42 C-82 -42 -90 -50 -92 -62 Z" fill={BOI.c} stroke={L} strokeWidth={4} />
      <path d="M-52 -122 C-30 -128 -14 -114 -20 -96 C-26 -80 -52 -80 -60 -94 C-66 -106 -62 -118 -52 -122 Z" fill={BOI.mancha} />
      <Fio d="M-20 -70 q20 6 40 0" sw={2.6} op={0.35} cor={L} />
      <g transform={`translate(98 ${f1(-124 + nod)})`}>
        {[-1, 1].map((l) => <path key={`c${l}`} d={`M${l * 20} -38 C${l * 30} -56 ${l * 48} -60 ${l * 58} -50 C${l * 46} -48 ${l * 36} -42 ${l * 32} -30 Z`} fill={BOI.chifre} stroke={L} strokeWidth={3.6} />)}
        {[-1, 1].map((l) => <path key={`o${l}`} d={`M${l * 30} -24 C${l * 52} -34 ${l * 62} -22 ${l * 58} -12 C${l * 48} -8 ${l * 38} -12 ${l * 30} -14 Z`} fill={BOI.esc} stroke={L} strokeWidth={3.6} />)}
        <path d="M-34 -18 C-36 -48 36 -48 34 -18 C38 10 22 38 0 38 C-22 38 -38 10 -34 -18 Z" fill={BOI.c} stroke={L} strokeWidth={4} />
        <path d="M-6 -40 C4 -46 14 -40 12 -30 C4 -26 -4 -30 -6 -40 Z" fill={BOI.mancha} />
        <ellipse cx={0} cy={f1(22 + mastiga * 0.3)} rx={27} ry={18} fill={BOI.focinho} stroke={L} strokeWidth={3.6} />
        <ellipse cx={-9} cy={20} rx={4} ry={5} fill={L} /><ellipse cx={9} cy={20} rx={4} ry={5} fill={L} />
        <ellipse cx={-14} cy={-12} rx={5.5} ry={6.5} fill={L} /><ellipse cx={14} cy={-12} rx={5.5} ry={6.5} fill={L} />
        <circle cx={-16} cy={-14} r={1.8} fill="#fff" /><circle cx={12} cy={-14} r={1.8} fill="#fff" />
        <ellipse cx={-26} cy={4} rx={6} ry={4} fill="#e88f86" opacity={0.6} /><ellipse cx={26} cy={4} rx={6} ry={4} fill="#e88f86" opacity={0.6} />
      </g>
    </g>
  );
};
const CAM = { c: "#ddb27a", esc: "#c4945c", claro: "#f0d3a2" } as const;
const Camelo: React.FC<{ a: number; fase?: number }> = ({ a, fase = 0 }) => {
  const nod = Math.sin(a * 1.8 + fase) * 5;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={4} cy={3} rx={96} ry={11} fill={L} opacity={0.14} />
      {[-58, -34, 40, 62].map((x, i) => (
        <g key={i}>
          <path d={`M${x - 8} -150 L${x - 8} -4 L${x + 8} -4 L${x + 8} -150 Z`} fill={i % 2 ? CAM.c : CAM.esc} stroke={L} strokeWidth={4} />
          <ellipse cx={x} cy={-4} rx={12} ry={6} fill={CAM.esc} stroke={L} strokeWidth={3} />
          <circle cx={x} cy={-78} r={9} fill={i % 2 ? CAM.c : CAM.esc} stroke={L} strokeWidth={3} />
        </g>
      ))}
      <path d="M-84 -146 C-94 -130 -96 -112 -90 -100" stroke={L} strokeWidth={8} fill="none" />
      <path d="M-90 -170 C-100 -206 -60 -214 -40 -204 C-36 -262 40 -266 44 -206 C70 -210 96 -196 96 -168 C96 -142 70 -128 30 -128 L-50 -128 C-80 -128 -92 -144 -90 -170 Z" fill={CAM.c} stroke={L} strokeWidth={4} />
      <Fio d="M-24 -226 q22 -14 44 0" sw={2.6} op={0.35} cor={L} />
      {/* pescoço e cabeça */}
      <path d={`M78 -168 C96 -200 104 -236 ${f1(118)} ${f1(-262 + nod)}`} stroke={L} strokeWidth={38} fill="none" />
      <path d={`M78 -168 C96 -200 104 -236 ${f1(118)} ${f1(-262 + nod)}`} stroke={CAM.c} strokeWidth={30} fill="none" />
      <g transform={`translate(128 ${f1(-268 + nod)})`}>
        <path d="M-8 -20 C-2 -34 8 -34 10 -22 Z" fill={CAM.esc} stroke={L} strokeWidth={3.2} />
        <path d="M-26 -8 C-28 -30 10 -34 30 -20 C50 -12 56 4 46 14 C34 24 -12 24 -22 12 C-28 6 -28 0 -26 -8 Z" fill={CAM.c} stroke={L} strokeWidth={4} />
        <ellipse cx={44} cy={4} rx={10} ry={8} fill={CAM.claro} stroke={L} strokeWidth={3} />
        <path d="M44 0 l6 -2" stroke={L} strokeWidth={2.6} />
        <ellipse cx={6} cy={-6} rx={5} ry={6} fill={L} /><circle cx={4} cy={-8} r={1.8} fill="#fff" />
        <path d="M-2 -14 q8 -5 16 0" stroke={L} strokeWidth={2.6} fill="none" opacity={0.7} />
        <ellipse cx={18} cy={8} rx={6} ry={3.6} fill="#e88f86" opacity={0.55} />
      </g>
    </g>
  );
};

/** nuvenzinha de poeira (puf) que cresce e some; k 0..1 */
const Puf: React.FC<{ k: number; r?: number; cor?: string }> = ({ k, r = 90, cor = "#efe6d4" }) => {
  if (k <= 0 || k >= 1) return null;
  const e = sai(k), op = 1 - k * k;
  return (
    <g opacity={op}>
      {Array.from({ length: 7 }, (_, i) => {
        const ang = (i / 7) * Math.PI * 2 + 0.3;
        const d = r * (0.25 + 0.6 * e);
        const rr = r * (0.42 + 0.12 * hs(i, 2)) * (1 - 0.35 * k);
        return <circle key={i} cx={f1(Math.cos(ang) * d)} cy={f1(Math.sin(ang) * d * 0.7 - r * 0.2 * e)} r={f1(rr)} fill={cor} stroke={L} strokeWidth={3.4} />;
      })}
      <circle cy={f1(-r * 0.2 * e)} r={f1(r * 0.5 * (1 - 0.3 * k))} fill={cor} />
    </g>
  );
};

// ---- casa da fazenda que racha (racha 0..1) e desaba (cai 0..1). Base no centro (origem).
const RACHA = "M10 -300 L-12 -250 L14 -200 L-8 -150 L12 -100 L-6 -50 L8 0";
const CasaFazenda: React.FC<{ racha: number; cai: number }> = ({ racha, cai }) => {
  const corpo = (
    <g strokeLinejoin="round">
      <rect x={96} y={-292} width={34} height={62} fill="#d9c7a0" stroke={L} strokeWidth={4} />
      <rect x={90} y={-300} width={46} height={14} rx={3} fill="#c9b68e" stroke={L} strokeWidth={4} />
      <path d="M-150 0 L-150 -190 L150 -190 L150 0 Z" fill="#f1e0b8" stroke={L} strokeWidth={4} />
      <Fio d="M-150 -60 L150 -60 M-150 -120 L150 -120 M-110 -60 l0 -60 M-30 -120 l0 -70 M60 -60 l0 -60 M120 -120 l0 -70" sw={2.4} op={0.25} cor={L} />
      <rect x={-156} y={-28} width={312} height={28} fill="#cdb791" stroke={L} strokeWidth={4} />
      <path d="M-40 0 L-40 -96 Q-10 -128 20 -96 L20 0 Z" fill="#8a5631" stroke={L} strokeWidth={4} />
      <Fio d="M-22 -4 L-22 -100 M2 -4 L2 -100" sw={2.4} op={0.45} cor={L} />
      {[-104, 82].map((x) => (
        <g key={x}>
          <rect x={x - 24} y={-146} width={48} height={42} rx={4} fill="#6b4a36" stroke={L} strokeWidth={3.6} />
          <path d={`M${x} -146 L${x} -104 M${x - 24} -125 L${x + 24} -125`} stroke={L} strokeWidth={3} />
          <rect x={x - 30} y={-106} width={60} height={10} rx={3} fill="#cdb791" stroke={L} strokeWidth={3} />
        </g>
      ))}
      <path d="M-182 -184 L0 -304 L182 -184 Z" fill="#b8603e" stroke={L} strokeWidth={4} />
      <Fio d="M-130 -200 L130 -200 M-84 -232 L84 -232 M-40 -262 L40 -262" sw={2.6} op={0.35} cor={L} />
      <path d="M-190 -182 L190 -182" stroke={L} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
  if (cai >= 1) return null;
  const k = cai;
  return (
    <g>
      <defs>
        <clipPath id="j7cE"><path d={`M-400 -400 L10 -400 ${RACHA.replace("M10 -300", "L10 -300")} L8 100 L-400 100 Z`} /></clipPath>
        <clipPath id="j7cD"><path d={`M400 -400 L10 -400 ${RACHA.replace("M10 -300", "L10 -300")} L8 100 L400 100 Z`} /></clipPath>
      </defs>
      <g transform={`translate(${f1(-40 * k)} ${f1(80 * k * k)}) rotate(${f1(-32 * entra(k))} -150 0)`}><g clipPath="url(#j7cE)">{corpo}</g></g>
      <g transform={`translate(${f1(40 * k)} ${f1(90 * k * k)}) rotate(${f1(26 * entra(k))} 150 0)`}><g clipPath="url(#j7cD)">{corpo}</g></g>
      {racha > 0 && k < 0.05 && (
        <path d={RACHA} pathLength={1} strokeDasharray={1} strokeDashoffset={f1(1 - racha)} stroke={L} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </g>
  );
};

/** escombros da casa (base no centro): monte de pedra, tábuas, um toco de parede rachado, telhas */
const Escombros: React.FC<{ fumaca?: number; a?: number }> = ({ fumaca = 0, a = 0 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M62 -40 L62 -186 L80 -168 L94 -206 L110 -176 L128 -196 L140 -40 Z" fill="#e6d4ad" stroke={L} strokeWidth={4} />
    <path d="M96 -150 L104 -120 L94 -96 L102 -70" stroke={L} strokeWidth={3.6} fill="none" />
    <g transform="translate(-70 -50) rotate(34)"><rect x={-11} y={-150} width={22} height={160} rx={4} fill="#8a5a36" stroke={L} strokeWidth={4} /><Fio d="M0 -140 L0 0" sw={2} op={0.4} cor={L} /></g>
    <g transform="translate(20 -40) rotate(-58)"><rect x={-10} y={-130} width={20} height={140} rx={4} fill="#9a6a44" stroke={L} strokeWidth={4} /></g>
    <path d="M-200 0 C-180 -56 -120 -92 -40 -98 C40 -102 130 -84 190 -30 L204 0 Z" fill="#cbb994" stroke={L} strokeWidth={4} />
    {[[-140, -34, 1], [-80, -66, 1.2], [-10, -74, 0.9], [60, -60, 1.1], [130, -30, 0.9], [-40, -30, 1], [30, -24, 0.8]].map(([x, y, s], i) => (
      <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M-26 0 C-30 -16 -12 -24 2 -21 C18 -24 30 -11 26 0 C14 6 -14 6 -26 0 Z" fill={i % 2 ? "#e6d4ad" : "#d9c39a"} stroke={L} strokeWidth={3.4} />
    ))}
    {[[-110, -78, 20], [96, -64, -30], [-20, -96, 8]].map(([x, y, r], i) => (
      <path key={i} transform={`translate(${x} ${y}) rotate(${r})`} d="M-22 6 L0 -14 L22 6 Z" fill="#b8603e" stroke={L} strokeWidth={3.4} />
    ))}
    {fumaca > 0 && [0, 1, 2].map((i) => {
      const u = ((a * 0.35 + i / 3) % 1);
      return <circle key={i} cx={f1(-30 + i * 40 + Math.sin(a + i) * 10)} cy={f1(-110 - u * 220)} r={f1(18 + u * 30)} fill="#8f8a88" opacity={0.35 * fumaca * (1 - u)} />;
    })}
  </g>
);

/** monte de cinzas (centro da base na origem) */
const MonteCinzas: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-290 60 C-262 -30 -176 -196 -10 -204 C160 -210 262 -70 292 60 Z" fill="#aaa298" stroke={L} strokeWidth={4} />
    <path d="M-150 -150 C-90 -190 60 -196 120 -160 C70 -176 -70 -176 -150 -150 Z" fill="#c9c3b9" />
    <path d="M-236 -40 C-150 -70 120 -76 250 -30" stroke={L} strokeWidth={2.6} fill="none" opacity={0.25} />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={f1(-230 + hs(i, 1) * 470)} cy={f1(-150 + hs(i, 2) * 190)} r={f1(2 + hs(i, 3) * 3)} fill="#5f5850" opacity={0.45} />)}
    {/* caco de barro (Jó 2:8) */}
    <path d="M150 -40 L198 -52 L206 -26 L164 -18 Z" fill="#c4754a" stroke={L} strokeWidth={3.4} />
  </g>
);

/** muro baixo quebrado (resto da casa), primeiro plano do lado dos amigos */
const MuroQuebrado: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M470 1760 L470 1446 L500 1430 L520 1452 L566 1420 L610 1432 L650 1412 L700 1428 L736 1404 L790 1426 L836 1414 L880 1432 L930 1410 L980 1424 L1030 1404 L1080 1420 L1140 1412 L1140 1760 Z" fill="#dbc9a2" stroke={L} strokeWidth={5} />
    {[1478, 1540, 1602].map((y, r) => (
      <g key={y}>
        <path d={`M474 ${y} L1140 ${y}`} stroke={L} strokeWidth={3} opacity={0.3} />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${500 + i * 100 + (r % 2) * 50} ${y} l0 62`} stroke={L} strokeWidth={3} opacity={0.3} />)}
      </g>
    ))}
    <path d="M760 1426 L748 1470 L770 1500 L756 1540" stroke={L} strokeWidth={3.6} fill="none" strokeLinecap="round" />
  </g>
);

/** pessoa posicionada (pés em x,y); esp = espelhada (olha pra esquerda) */
const Pes: React.FC<{ x: number; y: number; s: number; esp?: boolean; sq?: [number, number]; rot?: number; children: React.ReactNode }> = ({ x, y, s, esp, sq = [1, 1], rot = 0, children }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * sq[0] * (esp ? -1 : 1))} ${f1(s * sq[1])})`} filter="url(#t2)">{children}</g>
);

// ================================================================== j1 — "Dois: Jó perdeu tudo" (a fazenda)
const SOME = J.jo - 0.05; // bichos somem (um a cada 0,07 s)
const RACHA0 = J.perdeu - 0.05, RACHA1 = J.perdeu + 0.12, CAI0 = J.perdeu + 0.14, CAI1 = CAI0 + 0.32;
const FECHA0 = J.tudo - 0.06, FECHA1 = J.tudo + 0.36; // o céu fecha
const AJOELHA = J.tudo + 0.12;
const CASA1: Pt = [790, 1190];
const JO1 = { x: 300, y: 1600, s: 1.36 };
const BICHOS: { tipo: "boi" | "camelo"; x: number; y: number; s: number; esp?: boolean }[] = [
  { tipo: "camelo", x: 96, y: 1150, s: 0.74 },
  { tipo: "camelo", x: 500, y: 1112, s: 0.56 },
  { tipo: "boi", x: 600, y: 1330, s: 0.78 },
  { tipo: "boi", x: 975, y: 1362, s: 0.8, esp: true },
];
const ordemSome = [2, 0, 3, 1];

const cenaFazenda = (a: number) => {
  const fecha = ir(a, FECHA0, FECHA1, 0, 1, io);
  const racha = ir(a, RACHA0, RACHA1, 0, 1, lin);
  const cai = ir(a, CAI0, CAI1, 0, 1, lin);
  const ruina = ir(a, CAI0 + 0.16, CAI1 + 0.05, 0, 1, sai);
  // Jó
  const susto = a >= SOME - 0.02;
  const choro = a >= FECHA0 + 0.04;
  const abre = !susto ? 1 : 1 - ir(a, SOME - 0.02, SOME + 0.12, 0, 1, sai);
  const rosto = susto ? ir(a, SOME - 0.02, SOME + 0.14, 0, 1, sai) * (1 - ir(a, AJOELHA, AJOELHA + 0.16, 0, 1, io)) : 0;
  const aceno = Math.sin(a * 5) * 10 * (1 - ir(a, J.dois + 0.4, SOME, 0, 1, lin));
  let maoE: Pt = mixP([-66, -128], [-104, -200 + aceno * 0.3], abre);
  let maoD: Pt = mixP([66, -128], [106, -206 + aceno], abre);
  maoE = mixP(maoE, [-46, -274], rosto); maoD = mixP(maoD, [46, -274], rosto);
  if (a >= AJOELHA) { const t = ir(a, AJOELHA, AJOELHA + 0.16, 0, 1, io); maoE = mixP([-46, -274], [-62, -150], t); maoD = mixP([46, -274], [62, -150], t); }
  const vira = ir(a, J.perdeu - 0.1, J.perdeu + 0.1, 0, 0.55, io) * (1 - ir(a, AJOELHA, AJOELHA + 0.2, 0, 1, io));
  const expr = choro ? "chora" : susto ? "espanto" : "sorri";
  const desce = ir(a, AJOELHA, AJOELHA + 0.2, 0, 1, entra);
  const [sx, sy] = amassa(a, [SOME + 0.02], 0.1, 0.3);
  const respira = 1 + 0.012 * Math.sin(a * 3.2);
  const pulinho = -14 * bump(a, SOME + 0.02, 0.06, 0.22);
  return (
    <g>
      <Ceu2 tipo="dia" id="j7c1" />
      <g opacity={fecha}><Ceu2 tipo="tempestade" id="j7c1" /></g>
      <g opacity={1 - 0.85 * fecha}><Sol2 x={835} y={600} r={62} halo={1 - fecha} /></g>
      <Nuvem2 x={250 + a * 8} y={520} s={1.1} op={0.9 * (1 - fecha)} />
      <Nuvem2 x={640 - a * 5} y={420} s={0.8} op={0.85 * (1 - fecha)} espelha />
      {a < FECHA1 && <g opacity={1 - fecha}><Passaros2 pts={[[Math.round(160 + (a - S1) * 90), 700, 1.1], [Math.round(220 + (a - S1) * 90), 730, 0.8]]} /></g>}
      {/* nuvens de tempestade entrando */}
      {fecha > 0 && (
        <g>
          <Nuvem2 x={mix(-420, 330, fecha)} y={640} s={2.6} cor="#77728a" />
          <Nuvem2 x={mix(1500, 820, fecha)} y={560} s={2.8} cor="#6b667e" espelha />
          <Nuvem2 x={mix(-380, 640, fecha)} y={800} s={2.1} cor="#857f95" />
          <Nuvem2 x={mix(1480, 980, fecha)} y={860} s={1.8} cor="#8a849a" espelha />
        </g>
      )}
      <Morro2 longe d="M-200 1060 C40 960 220 930 420 980 C600 1020 760 940 960 960 C1100 970 1200 1000 1300 1040 L1300 1300 L-200 1300 Z" cor="#c9d6b4" />
      <Arvore2 x={1010} y={1050} s={0.55} longe seed={5} />
      <Morro2 d="M-220 1100 C200 1060 760 1060 1300 1090 L1300 2100 L-220 2100 Z" cor="#b7c98c" />
      <path d="M700 1190 C640 1400 520 1650 420 2000 L760 2000 C780 1650 800 1400 820 1190 Z" fill="#ecdcae" opacity={0.85} />
      <Tufos pts={[[90, 1420, 1.3], [880, 1480, 1.4], [520, 1520, 1.2], [1000, 1700, 1.4], [150, 1760, 1.4], [700, 1800, 1.3]]} />
      <Flores2 pts={[[60, 1500, 1.1], [960, 1560, 1.1], [860, 1760, 1.2], [480, 1720, 1]]} />
      {/* casa */}
      <g transform={`translate(${CASA1[0]} ${CASA1[1]})`} filter="url(#t2)">
        {ruina > 0 && <g opacity={ruina} transform={`scale(${f1(mix(0.7, 1, ruina))})`}><Escombros fumaca={ruina} a={a} /></g>}
        <CasaFazenda racha={racha} cai={cai} />
        <g transform="translate(0 -110)"><Puf k={ir(a, CAI0 + 0.1, CAI0 + 0.85, 0, 1, lin)} r={230} cor="#e9dcc3" /></g>
      </g>
      {/* bichos */}
      {BICHOS.map((b, i) => {
        const t0 = SOME + ordemSome.indexOf(i) * 0.07;
        const k = 1 - ir(a, t0, t0 + 0.1, 0, 1, entra);
        const pulo = -18 * bump(a, t0 - 0.02, 0.05, 0.1);
        return (
          <g key={i}>
            {k > 0.01 && (
              <g transform={`translate(${b.x} ${f1(b.y + pulo)}) scale(${f1(b.s * k * (b.esp ? -1 : 1))} ${f1(b.s * k)})`} filter="url(#t2)">
                {b.tipo === "boi" ? <Boi a={a} fase={i * 1.3} /> : <Camelo a={a} fase={i * 1.7} />}
              </g>
            )}
            <g transform={`translate(${b.x + (b.esp ? -10 : 10)} ${b.y - 110 * b.s})`}><Puf k={ir(a, t0, t0 + 0.55, 0, 1, lin)} r={120 * b.s} /></g>
          </g>
        );
      })}
      {/* escurece o chão quando o céu fecha */}
      <rect x={-300} y={950} width={1680} height={1200} fill="#7d7a96" opacity={0.42 * fecha} style={{ mixBlendMode: "multiply" }} />
      {/* Jó */}
      <Pes x={JO1.x} y={JO1.y + 70 * desce + pulinho} s={JO1.s} sq={[sx * (1 + 0.04 * desce), sy * respira * (1 - 0.1 * desce)]}>
        <Jo7 id="j7Jo1" expr={expr} maoE={maoE} maoD={maoD} vira={vira} incl={choro ? 6 : 0} lagrima={choro ? (a * 1.4) % 1 : 0} piscar={!susto && pisca(a, 2)} />
      </Pes>
      {/* risquinhos do susto */}
      {a > SOME && a < SOME + 0.5 && (
        <g transform={`translate(${JO1.x} ${JO1.y - 520 * JO1.s / 1.36})`} opacity={1 - c01((a - SOME - 0.3) / 0.2)}>
          {[-60, -20, 20, 60].map((x, i) => <path key={i} d={`M${x * 1.2} -6 L${x * 1.5} -40`} stroke={L} strokeWidth={6} strokeLinecap="round" />)}
        </g>
      )}
    </g>
  );
};
const camFazenda: Plano["cam"] = (a) => [ir(a, S1, S2, 1.04, 1.12, lin), ir(a, S1, S2, 540, 520, lin), ir(a, S1, S2, 1080, 1160, lin)];
const hudFazenda = (a: number) => (
  <g>
    <Letreiro x={620} y={450} tam={100} linhas={[[{ t: "JÓ PERDEU" }], [{ t: "TUDO", cor: VERM }]]} ks={[pk(a, J.jo - 0.06, 0.32), pk(a, J.tudo - 0.08, 0.3)]} />
    <Etiqueta texto="JÓ 1" de={fr(J.perdeu + 0.25)} x={890} y={660} tam={60} rot={3} />
    <Carimbo2 a={a} x={540} y={760} r={140} rot={-10} />
    <Rastreador a={a} />
  </g>
);

// ================================================================== j2…j5 — as cinzas (mesmo lugar, câmeras diferentes)
const JO2 = { x: 330, y: 1690, s: 1.45 };
const MONTE: Pt = [330, 1680];
const AM = { x: [612, 768, 924], y: 1530, s: 1.18, senta: 76 };
// chegada dos amigos
const CHEGA0 = (i: number) => J.e - 0.06 + i * 0.1;
const ANDA = 0.55;
const SENTA = (i: number) => CHEGA0(i) + ANDA + 0.04;
// acusação
const APONTA = J.alguma - 0.04;
const CUTUCA = J.fez;
// céu
const RONCO = J.fim - 0.02;
const OLHA = J.fim + 0.06;

/** estado de cada amigo ao longo do tempo (aa = tempo com hit-stop) */
const amigoEm = (i: number, a: number) => {
  const t0 = CHEGA0(i);
  const anda = ir(a, t0, t0 + ANDA, 0, 1, lin);
  const x = AM.x[i] + 520 * (1 - sai(anda));
  const passo = anda > 0 && anda < 1 ? Math.abs(Math.sin(anda * Math.PI * 3)) : 0;
  const senta = ir(a, SENTA(i), SENTA(i) + 0.22, 0, 1, io);
  const aponta = ir(a, APONTA + i * 0.015, APONTA + 0.12 + i * 0.015, 0, 1, sai);
  const cut = bump(a, CUTUCA, 0.06, 0.3);
  const susto = a >= HIT;
  const murcha = ir(a, HIT + 0.08, HIT + 0.45, 0, 1, io);
  const encolhe = ir(a, HIT + 0.1, HIT + 0.6, 0, 1, sai);
  const junta = ir(a, J.amigos2, J.amigos2 + 0.4, 0, 1, io);
  const pulo = 22 * bump(a, HIT, 0.04, 0.3);
  // mãos (desenho local: olhando pra direita; o grupo é espelhado → apontam pra esquerda, pro Jó)
  let maoE: Pt = [-18, -188], maoD: Pt = [20, -192];
  if (aponta > 0) { maoE = mixP(maoE, [-62, -138], aponta); maoD = mixP(maoD, [150 + 14 * cut, [-210, -240, -174][i] - 4 * cut], aponta); }
  // tremidinha do dedo quando o céu ronca
  if (a > RONCO && !susto) maoD = [maoD[0], maoD[1] + Math.sin(a * 55) * 3 * ir(a, RONCO, J.deus, 0.3, 1, lin)];
  if (murcha > 0) { maoD = mixP(maoD, [26, -166], murcha); maoE = mixP(maoE, [-22, -164], murcha); }
  const dedo = aponta > 0.3 && murcha < 0.5;
  let expr: Pessoa2Props["expr"] = "triste";
  if (a >= APONTA) expr = i === 0 && a < J.fez + 0.4 ? "fala" : "firme";
  if (a >= OLHA + i * 0.08) expr = "calmo";
  if (susto) expr = "espanto";
  if (a > J.amigos2 + 0.1) expr = "triste";
  const vira = a < APONTA ? 0.45 : a < OLHA + i * 0.08 ? 0.55 : susto ? 0.2 : 0;
  const incl = a >= OLHA + i * 0.08 && !susto ? 8 : a < APONTA ? 6 : 0;
  const treme = susto ? Math.sin(a * 64 + i) * 2.4 * (1 - 0.5 * ir(a, HIT + 1, HIT + 2, 0, 1)) : 0;
  return {
    x: x + treme + 14 * cut * -1 + junta * (i === 0 ? 40 : i === 2 ? -40 : 0),
    y: AM.y + AM.senta * senta - 12 * passo - pulo,
    sq: [1 - 0.04 * encolhe, (1 - 0.1 * encolhe) * (1 + 0.012 * Math.sin(a * 3 + i))] as [number, number],
    rot: (anda > 0 && anda < 1 ? 3 * Math.sin(anda * Math.PI * 3) : 0) + (aponta > 0 && murcha < 1 ? 3 * aponta * (1 - murcha) : 0),
    p: { expr, maoE, maoD, dedoD: dedo, vira, incl, piscar: !susto && a < APONTA && pisca(a, i * 3) } as Omit<Pessoa2Props, "id">,
    suor: susto ? ir(a, HIT + 0.15, HIT + 0.4, 0, 1) : a > J.deus + 0.05 ? 0.6 : 0,
    arrepio: susto ? bump(a, HIT + 0.05, 0.04, 0.5) : 0,
    risco: bump(a, APONTA + 0.08, 0.05, 0.35) + 0.8 * bump(a, CUTUCA + 0.04, 0.05, 0.3),
    duvida: a >= OLHA + i * 0.08 && !susto ? pk(a, OLHA + i * 0.08, 0.3) : 0,
  };
};

/** estado do Jó nas cinzas */
const joEm = (a: number) => {
  const cai = ir(a, S2 - 0.02, S2 + 0.14, 0, 1, entra);
  const olha = ir(a, J.amigos1 + 0.05, J.amigos1 + 0.35, 0, 1, io);
  const encolhe = ir(a, APONTA + 0.02, APONTA + 0.18, 0, 1, sai) * (1 - ir(a, HIT + 0.3, HIT + 0.8, 0, 1, io));
  const cut = bump(a, CUTUCA + 0.03, 0.05, 0.3);
  const susto = a >= HIT;
  const sobe = ir(a, HIT + 0.2, HIT + 0.7, 0, 1, io);
  let maoE: Pt = [-72, -158], maoD: Pt = [72, -158];
  const defende = ir(a, APONTA, APONTA + 0.14, 0, 1, sai) * (1 - ir(a, J.fez + 0.5, J.fez + 0.8, 0, 1, io));
  maoE = mixP(maoE, [-30, -200], defende); maoD = mixP(maoD, [30, -206], defende);
  let expr: Pessoa2Props["expr"] = "chora";
  if (a >= J.amigos1 + 0.2) expr = "triste";
  if (susto) expr = "espanto";
  if (a >= J.foi + 0.05) expr = "calmo";
  if (a >= J.amigos2 + 0.35) expr = "sorri";
  const vira = susto ? 0.35 * sobe : 0.4 * olha;
  let incl = mix(9, 2, olha) + 5 * encolhe;
  if (a >= S4 && !susto) incl = 10;
  if (susto) incl = mix(10, -7, sobe);
  return {
    y: JO2.y - 30 * (1 - cai) - 16 * bump(a, HIT, 0.04, 0.3),
    sq: [1 - 0.04 * encolhe - 0.03 * cut, (1 - 0.12 * encolhe - 0.05 * cut) * (1 + 0.012 * Math.sin(a * 2.6))] as [number, number],
    rot: -5 * encolhe,
    p: { expr, maoE, maoD, vira, incl, lagrima: expr === "chora" || (expr === "triste" && a >= S4) ? (a * 1.3) % 1 : 0, piscar: expr !== "espanto" && pisca(a, 5) } as Omit<Pessoa2Props, "id">,
    suor: encolhe > 0.5 ? 1 : 0,
    plop: ir(a, S2 + 0.06, S2 + 0.45, 0, 1, lin),
  };
};

// céu das cinzas: nuvem pesada que ronca, brilha e se abre
const GAP: Pt = [770, 330];
const CeuCinzas: React.FC<{ a: number; aa: number }> = ({ a, aa }) => {
  const ronco = bump(a, RONCO, 0.05, 0.6) + 0.7 * bump(a, J.deus, 0.05, 0.5);
  const brilho = ir(a, J.deus - 0.15, HIT, 0, 1, entra);
  const abre = ir(aa, HIT - 0.02, HIT + 0.32, 0, 1, sai);
  const luz = ir(aa, HIT - 0.02, HIT + 0.3, 0, 1, sai);
  const sh = (k: number) => Math.sin(a * 47 + k) * 9 * ronco - (k === 1 ? 1 : -1) * 40 * brilho * (1 - abre);
  const escuro = ir(a, J.no - 0.1, J.fim + 0.3, 0, 1, io) * (1 - luz);
  return (
    <g>
      <Ceu2 tipo="tempestade" id="j7c2" />
      <rect x={-300} y={-300} width={1680} height={1600} fill="#2e2a40" opacity={0.3 * escuro} />
      {/* brilho dourado por trás das nuvens */}
      {brilho > 0 && <ellipse cx={GAP[0]} cy={GAP[1] + 60} rx={420} ry={260} fill="#ffd77a" opacity={0.75 * brilho} filter="url(#nev2)" />}
      {/* coluna de luz + presença (sem pessoa) */}
      {luz > 0 && (
        <g>
          <defs>
            <linearGradient id="j7Feixe" x1={0} y1={200} x2={0} y2={1450} gradientUnits="userSpaceOnUse">
              <stop offset={0} stopColor="#fff6cf" stopOpacity={0.95} /><stop offset={1} stopColor="#ffd56a" stopOpacity={0.35} />
            </linearGradient>
          </defs>
          <path d={`M${GAP[0] - 110} 250 L${GAP[0] + 110} 250 L${GAP[0] + 300} ${f1(mix(250, 1460, luz))} L${GAP[0] - 300} ${f1(mix(250, 1460, luz))} Z`} fill="url(#j7Feixe)" opacity={0.85} />
          <g transform={`translate(${GAP[0]} ${GAP[1]})`}><LuzDeus a={a} k={luz} r={210} /></g>
          {Array.from({ length: 9 }, (_, i) => {
            const ang = -Math.PI / 2 + (i - 4) * 0.2;
            return <path key={i} d={`M${GAP[0]} ${GAP[1]} L${f1(GAP[0] + Math.cos(ang + Math.PI) * -900)} ${f1(GAP[1] + Math.sin(ang + Math.PI) * -1300)}`} stroke="#fff1b8" strokeWidth={26} opacity={0.18 * luz} strokeLinecap="round" />;
          })}
        </g>
      )}
      {/* massas de nuvem: esquerda e direita (abrem no "bravo") */}
      <g transform={`translate(${f1(-470 * abre + sh(1))} ${f1(-40 * abre)})`}>
        <Nuvem2 x={420 + a * 6} y={250} s={3.0} cor="#615c75" />
        <Nuvem2 x={250} y={470} s={2.6} cor="#6d6881" />
        <Nuvem2 x={640} y={420} s={2.2} cor="#77718a" />
      </g>
      <g transform={`translate(${f1(470 * abre + sh(2))} ${f1(-30 * abre)})`}>
        <Nuvem2 x={980 - a * 5} y={260} s={3.1} cor="#5b566f" espelha />
        <Nuvem2 x={900} y={480} s={2.5} cor="#6a657e" espelha />
      </g>
      {/* a nuvem acende dourado por dentro antes de abrir */}
      {brilho > 0 && abre < 1 && (
        <g opacity={(1 - abre)}>
          <ellipse cx={GAP[0]} cy={GAP[1] + 120} rx={380} ry={220} fill="#ffcf5a" opacity={0.55 * brilho * (0.85 + 0.15 * Math.sin(a * 30))} filter="url(#nev2)" style={{ mixBlendMode: "screen" }} />
          <g opacity={c01(brilho * 1.4)} strokeLinecap="round" strokeLinejoin="round" fill="none">
            {[`M${GAP[0] - 150} 300 L${GAP[0] - 90} 380 L${GAP[0] - 130} 450 L${GAP[0] - 80} 520`, `M${GAP[0] + 20} 240 L${GAP[0] - 20} 330 L${GAP[0] + 30} 410 L${GAP[0] - 10} 500`, `M${GAP[0] + 170} 320 L${GAP[0] + 120} 400 L${GAP[0] + 160} 470`].map((d, i) => (
              <g key={i}><path d={d} stroke="#fff3c4" strokeWidth={26} opacity={0.5} filter="url(#bri2)" /><path d={d} stroke="#ffe08a" strokeWidth={10} /></g>
            ))}
          </g>
        </g>
      )}
      {/* risquinhos de trovão (ronco) */}
      {ronco > 0.05 && abre < 0.1 && [[-150, 660], [170, 640], [10, 700]].map(([dx, y], i) => (
        <path key={i} d={`M${GAP[0] + dx - 30} ${y} q15 -12 30 0 q15 12 30 0`} stroke="#fff3c4" strokeWidth={6} fill="none" strokeLinecap="round" opacity={ronco} />
      ))}
    </g>
  );
};

/** raio no "bravo": cai da fresta até atrás dos amigos */
const Raio: React.FC<{ a: number }> = ({ a }) => {
  const k = Math.max(bump(a, HIT, 0.01, 0.32), 0.7 * bump(a, HIT + 0.2, 0.02, 0.2));
  if (k <= 0.02) return null;
  const d = `M${GAP[0] - 10} ${GAP[1] + 40} L${GAP[0] - 70} 640 L${GAP[0] + 10} 660 L${GAP[0] - 60} 950 L${GAP[0] + 30} 960 L${GAP[0] - 20} 1260`;
  return (
    <g opacity={k}>
      <path d={d} stroke="#fff3c4" strokeWidth={60} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.5} filter="url(#bri2)" />
      <path d={d} stroke={L} strokeWidth={26} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke="#fff7d6" strokeWidth={16} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <ellipse cx={GAP[0] - 20} cy={1280} rx={260} ry={70} fill="#fff1b8" opacity={0.8} filter="url(#bri2)" />
    </g>
  );
};

const cenaCinzas = (a: number) => {
  const aa = congela(a, [HIT], 3);
  const jo = joEm(aa);
  const luz = ir(aa, HIT - 0.02, HIT + 0.35, 0, 1, sai);
  const luzJo = ir(aa, HIT + 0.35, HIT + 0.9, 0, 1, io);
  return (
    <g>
      <CeuCinzas a={a} aa={aa} />
      <Morro2 longe d="M-200 1050 C40 980 220 960 420 1000 C600 1030 760 970 960 985 C1100 995 1200 1010 1300 1040 L1300 1300 L-200 1300 Z" cor="#b3ada8" />
      <Morro2 d="M-220 1110 C200 1080 760 1080 1300 1100 L1300 2100 L-220 2100 Z" cor="#b8ad96" />
      <Tufos pts={[[130, 1230, 1.1], [560, 1250, 1], [1010, 1240, 1.1]]} cor="#6b5e4e" />
      {/* árvore seca */}
      <g transform="translate(120 1170)" filter="url(#t2)">
        <path d="M-12 0 C-8 -60 -14 -120 -6 -170 L-40 -220 M-8 -150 L30 -200 L52 -214 M-10 -100 L-46 -130 M10 -190 L14 -236" stroke={L} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M-12 0 C-8 -60 -14 -120 -6 -170 L-40 -220 M-8 -150 L30 -200 L52 -214 M-10 -100 L-46 -130 M10 -190 L14 -236" stroke="#7d6a5a" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(800 1236) scale(1.15)" filter="url(#t2)"><Escombros fumaca={0.6} a={a} /></g>
      <Raio a={a} />
      {/* brilho da luz no chão, atrás dos amigos */}
      {luz > 0 && <ellipse cx={GAP[0]} cy={1380} rx={520} ry={150} fill="#ffe7a0" opacity={0.6 * luz} filter="url(#nev2)" />}
      {/* clima: escurece com o ronco, esquenta com a luz */}
      <rect x={-300} y={950} width={1680} height={1200} fill="#7d7a96" opacity={0.32 * (1 - luz)} style={{ mixBlendMode: "multiply" }} />
      {luz > 0 && <rect x={-300} y={-300} width={1680} height={2400} fill="#ffcf6a" opacity={0.14 * luz} style={{ mixBlendMode: "screen" }} />}
      {/* amigos (atrás do muro) */}
      {[0, 1, 2].map((i) => {
        const m = amigoEm(i, aa);
        if (a < CHEGA0(i)) return null;
        return (
          <g key={i}>
            <Pes x={m.x} y={m.y} s={AM.s} esp sq={m.sq} rot={-m.rot}>
              <Pessoa2 id={`j7Am${i}`} {...AMIGOS[i]} {...m.p} />
              {/* riscos de "acusação" saindo do dedo */}
              {m.risco > 0.02 && (
                <g opacity={c01(m.risco)} stroke={L} strokeWidth={5} strokeLinecap="round">
                  <path d="M196 -232 L232 -246" /><path d="M200 -206 L242 -206" /><path d="M196 -180 L232 -166" />
                </g>
              )}
              {m.arrepio > 0.02 && (
                <g opacity={c01(m.arrepio * 1.5)} stroke={L} strokeWidth={5} strokeLinecap="round">
                  <path d="M-40 -380 L-56 -410" /><path d="M0 -392 L0 -426" /><path d="M40 -380 L56 -410" />
                </g>
              )}
              {m.suor > 0 && [[-64, -330], [62, -320]].map(([x, y], j) => {
                const u = (a * 1.5 + j * 0.5 + i * 0.3) % 1;
                return <g key={j} transform={`translate(${x} ${f1(y + u * 50)})`}><Gota s={1.2} op={m.suor * (1 - u)} /></g>;
              })}
              {m.duvida > 0.02 && (
                <g transform={`translate(-34 -392) scale(-1 1) rotate(-8) scale(${f1(c01(m.duvida))})`}>
                  <text textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill="#fff7e0" stroke={L} strokeWidth={6} paintOrder="stroke">?</text>
                </g>
              )}
            </Pes>
          </g>
        );
      })}
      <g filter="url(#t2)"><MuroQuebrado /></g>
      <rect x={-300} y={1700} width={1680} height={400} fill="#b0a593" />
      {/* Jó no monte de cinzas */}
      {luzJo > 0 && <ellipse cx={JO2.x} cy={JO2.y - 330} rx={300} ry={260} fill="#ffe7a8" opacity={0.45 * luzJo} filter="url(#nev2)" />}
      <Pes x={JO2.x} y={jo.y} s={JO2.s} sq={jo.sq} rot={jo.rot}>
        <Jo7 id="j7Jo2" pobre {...jo.p} />
        {jo.suor > 0 && <g transform={`translate(66 ${f1(-330 + ((a * 1.5) % 1) * 46)})`}><Gota s={1.1} op={1 - ((a * 1.5) % 1)} /></g>}
      </Pes>
      <g transform={`translate(${MONTE[0]} ${MONTE[1]})`} filter="url(#t2)"><MonteCinzas /></g>
      {[-1, 1].map((l) => <g key={l} transform={`translate(${MONTE[0] + l * 190} ${MONTE[1] - 150})`}><Puf k={jo.plop} r={95} cor="#c9c3b9" /></g>)}
      {luzJo > 0 && <Brilhos3 a={a} k={luzJo} />}
      {/* cinza caindo */}
      {Array.from({ length: 26 }, (_, i) => {
        const u = (hs(i, 4) + (a - S2) * (0.05 + 0.04 * hs(i, 5))) % 1;
        const x = hs(i, 6) * 1080 + Math.sin(a * 1.2 + i) * 20;
        const y = 300 + u * 1500;
        return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(3 + hs(i, 7) * 4)} fill={luz > 0.5 ? "#fff3c4" : "#8c857e"} opacity={0.55 * Math.sin(Math.PI * u)} />;
      })}
    </g>
  );
};
/** cintilas na luz que chega no Jó */
const Brilhos3: React.FC<{ a: number; k: number }> = ({ a, k }) => (
  <g>
    {[[JO2.x - 170, JO2.y - 560], [JO2.x + 160, JO2.y - 600], [JO2.x + 60, JO2.y - 700]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${f1(a * 40 + i * 30)})`} opacity={k * (0.4 + 0.6 * Math.abs(Math.sin(a * 3 + i * 1.7)))}><Cintila r={22} cor="#fff6d8" /></g>
    ))}
  </g>
);

// ---- câmeras
// j2: Jó nas cinzas + o muro dos amigos
const camCinzas2: Plano["cam"] = (a) => [ir(a, S2, S3, 1.2, 1.26, lin), ir(a, S2, S3, 590, 610, lin), 1180];
// j3: mais perto, dos amigos até o Jó
const camAcusa: Plano["cam"] = (a) => [ir(a, S3, S4, 1.26, 1.34, lin) + 0.03 * bump(a, CUTUCA, 0.05, 0.3), ir(a, S3, S4, 600, 610, lin), 1250];
// j4: sobe pro céu que ronca
const camCeu: Plano["cam"] = (a) => {
  const u = ir(a, S4, S5, 0, 1, io);
  return [mix(1.34, 1.06, u), mix(610, 580, u), mix(1250, 990, u)];
};
// j5: o golpe (tremor + empurrão) e depois desce devagar até o Jó
const camBravo: Plano["cam"] = (a) => {
  const z = 1.08 + 0.07 * bump(a, HIT, 0.03, 0.45) + ir(a, HIT + 0.6, FIM, 0, 0.16, io);
  return camT(z, ir(a, HIT + 0.6, FIM, 580, 560, io), ir(a, HIT + 0.6, FIM, 990, 1160, io), a, [HIT], 20);
};

// ---- hud
const hudCinzas2 = (a: number) => (
  <g>
    <Letreiro x={620} y={450} tam={100} linhas={[[{ t: "JÓ PERDEU" }], [{ t: "TUDO", cor: VERM }]]} ks={[pk(a, J.jo - 0.06, 0.32) * some(a, J.amigos1 + 0.3, 0.2), pk(a, J.tudo - 0.08, 0.3)]} />
    {a < J.amigos1 + 0.5 && <Etiqueta texto="JÓ 1" de={fr(J.perdeu + 0.25)} x={890} y={660} tam={60} rot={3} />}
    <Rastreador a={a} />
  </g>
);
const hudAcusa = (a: number) => {
  const k = pk(a, J.alguma - 0.06, 0.3) * some(a, S4 - 0.12, 0.12);
  const [sx, sy] = amassa(a, [CUTUCA], 0.12, 0.3);
  return (
    <g>
      {k > 0.001 && (
        <g transform={`translate(650 ${f1(480 + Math.sin(a * 20) * 2)}) rotate(-3) scale(${f1(k * sx)} ${f1(k * sy)})`} filter="url(#t2)">
          <BalaoAcusa l1="ALGUMA COISA" l2="VOCÊ FEZ!" k2={pk(a, J.voce - 0.06, 0.28)} w={620} h={300} tam={78} cauda={[170, 300]} />
        </g>
      )}
      <Rastreador a={a} />
    </g>
  );
};
const letreiroBravo = (a: number) => {
  const [sx, sy] = amassa(a, [HIT], 0.2, 0.34);
  return (
    <Letreiro x={640} y={478} tam={76} sq={[sx, sy]}
      linhas={[[{ t: "DEUS FICOU " }, { t: "BRAVO", cor: VERM, on: a >= HIT - 0.02 }], [{ t: "COM OS " }, { t: "AMIGOS", cor: VERM }]]}
      ks={[pk(a, J.deus - 0.06, 0.32), pk(a, J.com - 0.08, 0.3)]} />
  );
};
const hudCeu = (a: number) => (
  <g>
    {letreiroBravo(a)}
    <Rastreador a={a} />
  </g>
);
const hudBravo = (a: number) => {
  const clarao = 0.6 * bump(a, HIT, 0.02, 0.35);
  return (
    <g>
      {letreiroBravo(a)}
      <Etiqueta texto="JÓ 42:7" de={fr(J.foi - 0.05)} x={880} y={700} tam={58} rot={3} />
      <Rastreador a={a} />
      {clarao > 0.01 && <rect x={0} y={0} width={1080} height={1920} fill="#fff4d6" opacity={clarao} />}
    </g>
  );
};

// ================================================================== planos
export const PLANOS_JO: Plano[] = [
  // 1 · "Dois: Jó perdeu tudo" — carimbo 2; bichos somem, a casa racha e cai, o céu fecha
  { de: S1, cam: camFazenda, cena: cenaFazenda, hud: hudFazenda },
  // 2 · "num dia. E os amigos disseram:" — Jó nas cinzas; os amigos chegam e sentam
  { de: S2, flash: false, cam: camCinzas2, cena: cenaCinzas, hud: hudCinzas2 },
  // 3 · "alguma coisa você fez." — os três apontam juntos; balão; Jó encolhe
  { de: S3, flash: false, cam: camAcusa, cena: cenaCinzas, hud: hudAcusa },
  // 4 · "No fim, Deus" — a câmera sobe: o céu ronca e brilha
  { de: S4, flash: false, cam: camCeu, cena: cenaCinzas, hud: hudCeu },
  // 5 · "ficou bravo foi com os amigos." — HIT: as nuvens abrem, raio e luz atrás dos amigos; eles murcham; Jó olha pra cima
  { de: S5, flash: false, cam: camBravo, cena: cenaCinzas, hud: hudBravo },
];
