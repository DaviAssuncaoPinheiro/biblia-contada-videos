// Curto 06 — MÓDULO ITEM 3 / ELISEU (2Rs 6): E1 ("Três: ele abre teus olhos. Eliseu acordou cercado, e o servo gelou.")
// · E2 ("Eliseu orou: Senhor, abre os olhos dele. E o monte estava cheio de cavalos e carros de fogo.").
// Faixa: T.E1 − 0,17 até T.O1 − 0,17. Tudo ancorado na fala (w/T/TF). ids SVG com prefixo "el".
// RITMO CALMO (decupagem, seção RITMO): 6 planos, câmera leve contínua, tremor/hit-stop/clarão só nos cavalos e carros de fogo.
//   el1  carta "3" cai; vira e mostra o OLHO desenhado fechado; "abre… olhos" = o olho abre com brilho dourado. Letreiro ELE ABRE TEUS OLHOS
//   el2  Dotã de madrugada: o servo abre a porta e boceja; "cercado" = a câmera abre e mostra o ANEL de soldados. Etiqueta 2RS 6
//   el3  no muro: "gelou" = o servo congela (cristais, dentes batendo), balão E AGORA?!, corre e sacode Eliseu;
//        "orou" = Eliseu fecha os olhos e ergue as mãos; "Senhor" = a luz dourada desce
//   el4  close do servo: olhos apertados → "olhos" = abrem com brilho, pupilas viram estrelinhas, o gelo derrete
//   el5  vista do muro: "monte… cheio" = os morros acendem; "cavalos" / "carros" = cavalos e carros de fogo (hit-stop, tremor, clarão)
//        Letreiro CAVALOS E CARROS DE FOGO, etiqueta 2RS 6:17
//   el6  o anel de fogo envolve o anel de soldados (que engolem seco); letreiro JÁ ESTAVA LÁ
import { React, Easing, T, w, ir, pk, q, Quadro, Etiqueta, Brilhos, tremor, amassa, L, FONTE, INICIO } from "./comum";
import type { Plano, Pt } from "./comum";
import { congela } from "../../estilo/dinamica";
import { Morro2, Estrelas2, Nuvem2, Lua2, Casa2, Cipreste2, Tufos } from "../../estilo/v2/cenario2";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Cintila, Gelo, LuzDeus } from "../05-celular-na-cama/elenco_terceiro";
import { Eliseu, Geazi, Soldado, CavaloFogo, CarroFogo, Labareda, OlhoCarta, BalaoGrito } from "./elenco_eliseu";
import type { ExprSold, GeaziProps } from "./elenco_eliseu";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const suave = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - suave((a - t) / dn));
/** frame da composição (a Etiqueta conta em quadros) */
const fr = (t: number) => q(t + INICIO);
type P3 = [number, number, number];
/** ponto de uma cúbica */
const bez = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t;
  return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]];
};

// ------------------------------------------------------------------ marcas da fala
const E = {
  tres: w("E1", "Três"), ele: w("E1", "ele"), abre1: w("E1", "abre"), teus: w("E1", "teus"), olhos1: w("E1", "olhos"),
  eliseu1: w("E1", "Eliseu"), acordou: w("E1", "acordou"), cercado: w("E1", "cercado"), e1: w("E1", "e"), servo: w("E1", "servo"), gelou: w("E1", "gelou"),
  eliseu2: w("E2", "Eliseu"), orou: w("E2", "orou"), senhor: w("E2", "Senhor"), abre2: w("E2", "abre"), olhos2: w("E2", "olhos"), dele: w("E2", "dele"),
  e2: w("E2", "E"), monte: w("E2", "monte"), cheio: w("E2", "cheio"), cavalos: w("E2", "cavalos"), carros: w("E2", "carros"), fogo: w("E2", "fogo"),
};
// inícios dos planos
const D1 = T.E1 - 0.17, D2 = E.eliseu1 - 0.04, D3 = E.e1 - 0.02, D4 = E.abre2 - 0.05, D5 = E.e2 - 0.04, D6 = E.fogo + 0.2;
const FIM = T.O1 - 0.17;
/** os dois golpes do módulo (únicos com hit-stop/tremor/clarão) */
const HITS = [E.cavalos, E.carros];

// ------------------------------------------------------------------ céu de madrugada
const CeuMadrugada: React.FC<{ id: string; a: number; fogo?: number; lua?: boolean }> = ({ id, a, fogo = 0, lua = true }) => (
  <g>
    <defs>
      <linearGradient id={`${id}ceu`} x1={0} y1={0} x2={0} y2={1160} gradientUnits="userSpaceOnUse">
        <stop offset={0} stopColor="#222b52" /><stop offset={0.45} stopColor="#3f4d86" /><stop offset={0.76} stopColor="#8f8dbd" /><stop offset={1} stopColor="#f1c3a3" />
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={1500} fill={`url(#${id}ceu)`} />
    <g opacity={0.85 - 0.5 * fogo}><Estrelas2 n={60} seed={6} y1={680} /></g>
    {lua && <Lua2 x={890} y={330} r={44} />}
    <ellipse cx={560} cy={1010} rx={720} ry={210} fill="#ffd3ad" opacity={0.35} filter="url(#nev2)" />
    {fogo > 0 && <ellipse cx={540} cy={1020} rx={900} ry={380} fill="#ffa040" opacity={0.6 * fogo} filter="url(#nev2)" />}
    <Nuvem2 x={220 + a * 6} y={640} s={1.15} cor="#b9b5d6" op={0.85} />
    <Nuvem2 x={860 - a * 5} y={560} s={0.9} cor="#c9c2dc" op={0.8} espelha />
  </g>
);

// ================================================================== el1 — "Três: ele abre teus olhos."
const CARTA = { x: 540, y: 1090, w: 560, h: 760 };
const FLIP0 = E.tres + 0.42, FLIP1 = FLIP0 + 0.34;
const cenaCarta = (a: number) => {
  const cai = ir(a, D1, E.tres, 0, 1, entra);
  const [sx, sy] = amassa(a, [E.tres], 0.12, 0.4);
  const flip = ir(a, FLIP0, FLIP1, 0, 1, Easing.inOut(Easing.quad));
  const c = Math.cos(Math.PI * flip);
  const abre = ir(a, E.abre1 - 0.06, E.olhos1 + 0.08, 0, 1, sai);
  const brilho = ir(a, E.olhos1 - 0.04, E.olhos1 + 0.32, 0, 1, sai);
  const y = CARTA.y - 700 * (1 - cai) + 6 * Math.sin(a * 1.8) * c01((a - E.tres - 0.3) / 0.4);
  const rot = mix(-14, -3, cai) + Math.sin(a * 1.3) * 1.2;
  const { w: cw, h: ch } = CARTA;
  return (
    <g>
      <defs>
        <radialGradient id="elBg1" cx={540} cy={1050} r={1200} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#46518a" /><stop offset={1} stopColor="#1d2242" /></radialGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#elBg1)" />
      <g opacity={0.8}><Estrelas2 n={70} seed={11} y1={1920} /></g>
      {/* clarão dourado atrás da carta quando o olho abre */}
      <circle cx={CARTA.x} cy={CARTA.y} r={620} fill="#ffd77a" opacity={0.45 * brilho} filter="url(#nev2)" />
      <g transform={`translate(${CARTA.x} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(sx)} ${f1(sy)})`}>
        <g transform={`scale(${f1(Math.max(0.02, Math.abs(c)))} 1)`} filter="url(#t2)">
          <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} rx={36} fill={L} opacity={0.3} transform="translate(14 20)" />
          <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} rx={36} fill={c > 0 ? "#fbf3df" : "#fff7e4"} stroke={L} strokeWidth={9} />
          <rect x={-cw / 2 + 26} y={-ch / 2 + 26} width={cw - 52} height={ch - 52} rx={22} fill="none" stroke="#d9a63a" strokeWidth={6} />
          {c > 0 ? (
            <g>
              <text y={150} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={440} fill={L}>3</text>
              <text x={-cw / 2 + 70} y={-ch / 2 + 110} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={72} fill="#c8372d">3</text>
              <text x={cw / 2 - 70} y={ch / 2 - 50} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={72} fill="#c8372d">3</text>
            </g>
          ) : (
            <g>
              <g transform="translate(0 -20) scale(1.55)"><OlhoCarta abre={abre} brilho={brilho} a={a} id="elOlho1" /></g>
              <text y={ch / 2 - 74} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill="#c8372d">3</text>
            </g>
          )}
        </g>
      </g>
      {brilho > 0 && <Brilhos a={a} pts={[[CARTA.x - 300, CARTA.y - 360, 26 * brilho], [CARTA.x + 310, CARTA.y - 300, 20 * brilho], [CARTA.x + 290, CARTA.y + 330, 24 * brilho], [CARTA.x - 320, CARTA.y + 260, 18 * brilho]]} />}
    </g>
  );
};
const hudCarta = (a: number) => (
  <Quadro x={540} y={430} rot={-2} k={pk(a, E.ele - 0.08, 0.32)} larg={760} linhas={[
    { t: "ELE ABRE", tam: 96 },
    { t: "TEUS OLHOS", tam: 116, cor: "#c47f12", k: pk(a, E.teus - 0.08, 0.32) },
  ]} />
);

// ================================================================== el2 — "Eliseu acordou cercado,"
// Panorama: Dotã no alto do morro; a casa do servo em cima do muro; anel de soldados em volta.
const SERVO2 = { x: 650, y: 905, s: 0.29 };
const PORTA2 = { x0: 622, x1: 678, topo: 792 };
const ANEL2 = { cx: 540, cy: 1205, rx: 470, ry: 205, n: 18 };
const anel2 = Array.from({ length: ANEL2.n }, (_, i) => {
  const th = -Math.PI / 2 + (i * 2 * Math.PI) / ANEL2.n + 0.12;
  const sn = Math.sin(th);
  return { i, x: ANEL2.cx + ANEL2.rx * Math.cos(th), y: ANEL2.cy + ANEL2.ry * sn, s: 0.36 + 0.16 * (sn + 1) / 2, costas: sn > 0.4, atras: sn < -0.1 };
}).sort((p, r) => p.y - r.y);

const SoldadoEm: React.FC<{ x: number; y: number; s: number; costas?: boolean; expr?: ExprSold; sq?: [number, number]; pisca?: boolean; espelha?: boolean }> = ({ x, y, s, costas, expr, sq = [1, 1], pisca: pc, espelha }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s * sq[0] * (espelha ? -1 : 1))} ${f1(s * sq[1])})`} filter="url(#t2)">
    <Soldado costas={costas} expr={expr} lw={2.8 / s} pisca={pc} />
  </g>
);

/** muralha de Dotã com torres e portão (base em y=985) */
const MuroDota: React.FC = () => {
  const ameias = (x0: number, x1: number, y: number) => {
    let d = `M${x0} 985 L${x0} ${y}`;
    for (let x = x0; x < x1; x += 30) d += ` L${x} ${y - 16} L${Math.min(x + 15, x1)} ${y - 16} L${Math.min(x + 15, x1)} ${y} L${Math.min(x + 30, x1)} ${y}`;
    return `${d} L${x1} 985 Z`;
  };
  return (
    <g strokeLinejoin="round">
      <path d={ameias(290, 790, 905)} fill="#e3cfa3" stroke={L} strokeWidth={4} />
      {[930, 955].map((y) => <path key={y} d={`M292 ${y} L788 ${y}`} stroke={L} strokeWidth={2} opacity={0.3} />)}
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${310 + i * 40 + (i % 2) * 18} ${930 + (i % 2) * 25} l0 25`} stroke={L} strokeWidth={2} opacity={0.3} />)}
      {[315, 765].map((x) => (
        <g key={x}>
          <path d={ameias(x - 38, x + 38, 840)} fill="#efdcb2" stroke={L} strokeWidth={4} />
          <rect x={x - 8} y={870} width={16} height={28} rx={8} fill="#5a3d2c" stroke={L} strokeWidth={3} />
        </g>
      ))}
      <path d="M505 985 L505 935 Q540 900 575 935 L575 985 Z" fill="#5a3d2c" stroke={L} strokeWidth={4} />
      <path d="M520 985 L520 945 M540 985 L540 930 M560 985 L560 945" stroke="#8a5a36" strokeWidth={3} />
    </g>
  );
};

/** a casa do servo em cima do muro (porta 0..1 = aberta) */
const CasaServo: React.FC<{ porta: number }> = ({ porta }) => (
  <g strokeLinejoin="round">
    <path d="M585 905 L585 760 L715 760 L715 905 Z" fill="#f1e0b8" stroke={L} strokeWidth={4} />
    <path d="M578 760 L722 760" stroke={L} strokeWidth={7} strokeLinecap="round" />
    <rect x={690} y={784} width={16} height={20} rx={3} fill="#6b4a36" stroke={L} strokeWidth={2.6} />
    {/* vão escuro e luzinha de lamparina */}
    <path d={`M${PORTA2.x0} 905 L${PORTA2.x0} ${PORTA2.topo + 10} Q650 ${PORTA2.topo - 6} ${PORTA2.x1} ${PORTA2.topo + 10} L${PORTA2.x1} 905 Z`} fill="#2a2036" stroke={L} strokeWidth={3} />
    <circle cx={664} cy={850} r={12} fill="#ffd27a" opacity={0.5 * porta} filter="url(#bri2)" />
    {/* folha da porta (dobradiça na esquerda) */}
    <g transform={`translate(${PORTA2.x0} 0) scale(${f1(1 - 0.8 * porta)} 1)`}>
      <path d={`M0 905 L0 ${PORTA2.topo + 10} Q28 ${PORTA2.topo - 6} 56 ${PORTA2.topo + 10} L56 905 Z`} fill="#9a6740" stroke={L} strokeWidth={3} />
      <path d={`M18 900 L18 ${PORTA2.topo + 8} M38 900 L38 ${PORTA2.topo + 8}`} stroke={L} strokeWidth={2} opacity={0.45} />
    </g>
    {/* um vasinho no muro */}
    <path d="M598 905 L594 884 L614 884 L610 905 Z" fill="#c9734a" stroke={L} strokeWidth={2.6} />
    <path d="M604 884 q-6 -12 -2 -18 M604 884 q6 -10 10 -14" stroke="#5f7a45" strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);

const cenaDota = (a: number) => {
  const porta = ir(a, D2 + 0.02, D2 + 0.3, 0, 1, sai);
  const sai2 = ir(a, D2 + 0.2, D2 + 0.45, 0, 1, sai); // o servo dá um passo pra fora
  const bocejo = Math.min(ir(a, D2 + 0.34, E.acordou + 0.1, 0, 1, sai), ir(a, E.cercado - 0.16, E.cercado - 0.02, 1, 0, lin));
  const viu = a >= E.cercado;
  const estica = ir(a, D2 + 0.36, E.acordou + 0.15, 0, 1, sai) * ir(a, E.cercado - 0.18, E.cercado, 1, 0, lin);
  const mao = (l: number): Pt => (viu ? [l * 58, -236] : [mix(l * 66, l * 108, estica), mix(-128, -304, estica)]);
  const salto = 10 * bump(a, E.cercado + 0.05, 0.06, 0.3);
  const s = SERVO2.s;
  return (
    <g>
      <CeuMadrugada id="el2" a={a} />
      <Morro2 longe d="M-200 1000 C0 920 140 880 300 900 C460 920 600 860 760 870 C900 880 1000 850 1280 910 L1280 1200 L-200 1200 Z" cor="#a5a9cf" />
      <Morro2 d="M-220 1160 C-80 990 70 905 200 910 C320 915 400 1000 470 1160 Z" cor="#7f9a95" />
      <Morro2 d="M610 1160 C690 1000 810 895 930 895 C1060 897 1160 985 1290 1160 Z" cor="#7a9690" />
      <Morro2 d="M-220 1140 C300 1118 780 1118 1300 1140 L1300 2100 L-220 2100 Z" cor="#93a683">
      </Morro2>
      <path d="M500 1150 C470 1400 380 1700 260 2100 L600 2100 C620 1700 610 1400 580 1150 Z" fill="#e3d2a6" opacity={0.75} />
      <Tufos pts={[[140, 1500, 1.4], [880, 1560, 1.5], [760, 1700, 1.3], [200, 1760, 1.5], [960, 1320, 1.1], [100, 1300, 1.1]]} />
      {/* soldados de trás (atrás do morro) */}
      {anel2.filter((p) => p.atras).map((p) => <SoldadoEm key={p.i} x={p.x} y={p.y} s={p.s} pisca={pisca(a, p.i)} espelha={p.x > 540} />)}
      {/* o morro de Dotã, a cidade e a casa do servo */}
      <Morro2 d="M120 1225 C210 1110 280 990 360 966 L720 966 C800 990 870 1110 960 1225 Z" cor="#a6b28c" />
      <Tufos pts={[[260, 1120, 1], [820, 1140, 1], [420, 1040, 0.8], [700, 1060, 0.8]]} />
      <Casa2 x={335} y={905} w={90} h={66} porta={false} />
      <Casa2 x={430} y={905} w={78} h={96} cor="#f6e8c6" porta={false} />
      <Cipreste2 x={530} y={905} s={0.62} />
      <Casa2 x={725} y={905} w={58} h={74} porta={false} />
      <MuroDota />
      <CasaServo porta={porta} />
      <g transform={`translate(${f1(SERVO2.x + 4 * sai2)} ${f1(SERVO2.y - salto * 0.3)}) scale(${f1(s * (1 + 0.04 * estica * 0))} ${f1(s * (1 + 0.04 * estica))})`} filter="url(#t2)">
        <Geazi id="elG2" a={a} expr={viu ? "espanto" : bocejo > 0.1 ? "olhos-fechados" : "calmo"} piscar={!viu && bocejo < 0.1 && pisca(a, 3)}
          bocejo={bocejo} arrepio={viu ? pk(a, E.cercado + 0.02, 0.3) : 0} maoE={mao(-1)} maoD={mao(1)} />
      </g>
      {/* "!" do susto */}
      {viu && (
        <g transform={`translate(${SERVO2.x + 40} ${f1(SERVO2.y - 140)}) rotate(10) scale(${f1(pk(a, E.cercado + 0.02, 0.3))})`}>
          <text textAnchor="middle" y={20} fontFamily={FONTE.titulo} fontSize={64} fill="#c8372d" stroke={L} strokeWidth={5} paintOrder="stroke">!</text>
        </g>
      )}
      {/* soldados do lado e da frente */}
      {anel2.filter((p) => !p.atras).map((p) => <SoldadoEm key={p.i} x={p.x} y={p.y} s={p.s} costas={p.costas} pisca={!p.costas && pisca(a, p.i)} espelha={!p.costas && p.x > 540} />)}
    </g>
  );
};
const camDota: Plano["cam"] = (a, de, ate) => {
  const p = ir(a, E.cercado - 0.1, E.cercado + 0.65, 0, 1, suave);
  const [tx, ty] = tremor(a, [E.cercado + 0.02], 5, 0.3);
  const z0 = ir(a, de, E.cercado - 0.1, 2.85, 3.0, lin);
  return [mix(z0, 1.0, p) + ir(a, E.cercado + 0.65, ate, 0, 0.025, lin), mix(650, 540, p) + tx, mix(842, 980, p) + ty];
};
const hudDota = () => <Etiqueta texto="2RS 6" de={fr(E.cercado + 0.2)} x={860} y={400} tam={60} rot={3} />;

// ================================================================== vista do muro (el3, el5, el6)
const MERLOES: [number, number][] = [[-40, 170], [940, 1130]];
const PE_Y = 1640, PS = 1.35; // pés dos personagens (atrás do parapeito) e escala
const X_ELISEU = 760, X_SERVO_FIM = 575;
type Morro = { id: string; d: string; cor: string; segs: [Pt, Pt, Pt, Pt][]; cav: P3[] };
const MORROS: Morro[] = [
  { id: "C", d: "M300 1160 C380 1050 470 1000 560 1000 C650 1000 740 1050 820 1160 Z", cor: "#86a199", segs: [[[300, 1160], [380, 1050], [470, 1000], [560, 1000]], [[560, 1000], [650, 1000], [740, 1050], [820, 1160]]], cav: [[560, 1084, 1]] },
  { id: "L", d: "M-140 1160 C-70 1030 60 940 180 935 C300 930 390 1010 480 1160 Z", cor: "#7d9993", segs: [[[-140, 1160], [-70, 1030], [60, 940], [180, 935]], [[180, 935], [300, 930], [390, 1010], [480, 1160]]], cav: [[70, 1040, 1], [205, 1018, 1], [335, 1062, 1]] },
  { id: "R", d: "M580 1160 C660 1020 790 925 905 922 C1020 920 1120 990 1220 1160 Z", cor: "#7a9690", segs: [[[580, 1160], [660, 1020], [790, 925], [905, 922]], [[905, 922], [1020, 920], [1120, 990], [1220, 1160]]], cav: [[745, 1048, -1], [880, 1008, -1], [1010, 1040, -1]] },
];
/** pontos da crista de cada morro (onde nascem as labaredas), em ordem de acender */
const CRISTAS: { x: number; y: number; m: number; ordem: number }[] = (() => {
  const out: { x: number; y: number; m: number; ordem: number }[] = [];
  MORROS.forEach((m, mi) => m.segs.forEach((sg) => [0.25, 0.5, 0.75, 1].forEach((t) => {
    const [x, y] = bez(sg[0], sg[1], sg[2], sg[3], t);
    if (y < 1110 && x > -30 && x < 1110) out.push({ x, y, m: mi, ordem: 0 });
  })));
  return out.map((p, i) => ({ ...p, ordem: hs(i, 3) }));
})();
const CAVALOS = MORROS.flatMap((m, mi) => m.cav.map(([x, y, dir], j) => ({ x, y, dir, mi, j })));
/** soldados no campo: fileira de trás e fileira da frente */
const CAMPO: P3[] = [[70, 1206, 0.4], [190, 1210, 0.4], [315, 1204, 0.41], [440, 1208, 0.4], [655, 1204, 0.41], [785, 1210, 0.4], [905, 1204, 0.41], [1020, 1208, 0.4], [120, 1326, 0.52], [275, 1332, 0.53], [415, 1326, 0.52], [945, 1330, 0.52]];
type SoldEst = { costas?: boolean; expr?: ExprSold; sq?: [number, number]; dy?: number };

type VistaP = {
  a: number; fogo?: number; brasa?: number; cav?: (i: number) => number; carros?: { x: number; dir: number; k: number }[];
  anel?: number; sold?: (i: number) => SoldEst; pessoas?: React.ReactNode; aa?: number;
};
/** vista de cima do muro de Dotã: céu, morros em volta, campo com os soldados, parapeito em primeiro plano */
const Vista: React.FC<VistaP> = ({ a, fogo = 0, brasa = 0, cav, carros = [], anel = 0, sold, pessoas, aa = a }) => (
  <g>
    <defs>
      <linearGradient id="elFogoM" x1={0} y1={900} x2={0} y2={1160} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#f3b565" /><stop offset={1} stopColor="#b8523a" /></linearGradient>
    </defs>
    <CeuMadrugada id="elV" a={a} fogo={fogo} />
    <Morro2 longe d="M-200 960 C0 900 160 870 320 890 C460 906 580 860 720 866 C880 872 1000 850 1280 900 L1280 1200 L-200 1200 Z" cor="#a3a7cd" />
    {MORROS.map((m, mi) => (
      <g key={m.id}>
        <Morro2 d={m.d} cor={m.cor} />
        {fogo > 0 && <path d={m.d} fill="url(#elFogoM)" opacity={0.72 * fogo} />}
        {fogo > 0 && <path d={m.d} fill="none" stroke="#fff0b0" strokeWidth={8} opacity={0.6 * fogo} filter="url(#bri2)" />}
        {CRISTAS.filter((p) => p.m === mi).map((p, i) => {
          const k = c01((brasa - p.ordem * 0.85) / 0.15);
          if (k <= 0) return null;
          return <g key={i} transform={`translate(${f1(p.x)} ${f1(p.y + 8)}) scale(${f1(0.55 * k * (1 + 0.3 * fogo))})`}><Labareda a={a} h={70} w={44} seed={i + mi * 7} lw={4.5} /></g>;
        })}
        {CAVALOS.filter((c) => c.mi === mi).map((c) => {
          const i = CAVALOS.indexOf(c);
          const k = cav ? cav(i) : 0;
          if (k <= 0.01) return null;
          const s = 0.34 * k;
          return (
            <g key={i} transform={`translate(${c.x} ${c.y}) scale(${f1(s * c.dir)} ${f1(s)})`} filter="url(#t2)">
              <CavaloFogo a={aa} fase={i * 1.7} vel={2.0} lw={2.8 / 0.34} brilho={0.8} />
            </g>
          );
        })}
      </g>
    ))}
    {/* campo */}
    <Morro2 d="M-220 1122 C200 1098 880 1098 1300 1122 L1300 1700 L-220 1700 Z" cor="#93a683" />
    <Tufos pts={[[60, 1230, 1.1], [500, 1220, 1], [860, 1240, 1.1], [330, 1340, 1.2], [720, 1330, 1.2]]} />
    {/* carros de fogo correndo no pé dos morros */}
    {carros.map((c, i) => c.k > 0 && (
      <g key={i} transform={`translate(${f1(c.x)} ${c.dir > 0 ? 962 : 950}) scale(${f1(0.5 * c.dir)} 0.5)`} filter="url(#t2)">
        <CarroFogo a={aa} fase={i * 2.1} lw={2.8 / 0.5} brilho={0.8} />
      </g>
    ))}
    {/* anel de fogo atrás e dos lados dos soldados (acende do meio pros lados) */}
    {anel > 0 && Array.from({ length: 27 }, (_, j) => {
      const u = (j - 13) / 13;
      if (Math.abs(u) > anel) return null;
      const th = 1.5 * Math.PI + u * 0.5 * Math.PI;
      const x = 540 + 640 * Math.cos(th), y = 1345 + 225 * Math.sin(th);
      const k = c01((anel - Math.abs(u)) / 0.15);
      const s = (0.62 + 0.4 * (y - 1120) / 225) * k;
      return <g key={j} transform={`translate(${f1(x)} ${f1(y + 40)}) scale(${f1(s)})`}><circle cy={-50} r={70} fill="#fff0b0" opacity={0.55} filter="url(#bri2)" /><Labareda a={a} h={120} w={62} seed={j * 3} lw={4.5} /></g>;
    })}
    {/* soldados */}
    {CAMPO.map(([x, y, s], i) => {
      const e = sold ? sold(i) : {};
      return <SoldadoEm key={i} x={x} y={y + (e.dy ?? 0)} s={s} costas={e.costas} expr={e.expr} sq={e.sq} pisca={!e.costas && e.expr !== "engole" && pisca(a, i + 5)} espelha={x > 540} />;
    })}
    {/* madrugada fria sobre o chão; calor do fogo */}
    <rect x={-300} y={870} width={1680} height={1200} fill="#7f8cc4" opacity={0.3 * (1 - 0.7 * fogo)} style={{ mixBlendMode: "multiply" }} />
    {fogo > 0 && <rect x={-300} y={870} width={1680} height={1200} fill="#ffb060" opacity={0.16 * fogo} style={{ mixBlendMode: "screen" }} />}
    {pessoas}
    {/* parapeito do muro em primeiro plano */}
    <g strokeLinejoin="round" filter="url(#t2)">
      {MERLOES.map(([x0, x1], i) => <path key={i} d={`M${x0} 1450 L${x0} 1378 L${x1} 1378 L${x1} 1450 Z`} fill="#d6c198" stroke={L} strokeWidth={5} />)}
      <rect x={-300} y={1438} width={1680} height={700} fill="#cdb791" stroke={L} strokeWidth={5} />
      <rect x={-300} y={1438} width={1680} height={30} fill="#dcc8a0" stroke={L} strokeWidth={5} />
      {[1560, 1660, 1760, 1860].map((y, r) => (
        <g key={y}>
          <path d={`M-300 ${y} L1380 ${y}`} stroke={L} strokeWidth={3} opacity={0.35} />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-60 + i * 170 + (r % 2) * 85} ${y - 92} l0 92`} stroke={L} strokeWidth={3} opacity={0.35} />)}
        </g>
      ))}
    </g>
    {fogo > 0 && <rect x={-300} y={1438} width={1680} height={700} fill="#ffb060" opacity={0.14 * fogo} style={{ mixBlendMode: "screen" }} />}
  </g>
);

/** personagem v2 no muro (pés atrás do parapeito) */
const NoMuro: React.FC<{ x: number; dy?: number; sq?: [number, number]; children: React.ReactNode }> = ({ x, dy = 0, sq = [1, 1], children }) => (
  <g transform={`translate(${f1(x)} ${f1(PE_Y + dy)}) scale(${f1(PS * sq[0])} ${f1(PS * sq[1])})`} filter="url(#t2)">{children}</g>
);

// ================================================================== el3 — "e o servo gelou." + "Eliseu orou: Senhor,"
const PULA0 = E.gelou + 0.62, PULA1 = PULA0 + 0.3;          // o servo corre até Eliseu
const SACODE1 = Math.min(E.orou - 0.06, PULA1 + 0.45);      // sacode o ombro dele
const APERTA = E.senhor + 0.3;                              // o servo aperta os olhos (prepara o close)
const GELOS: P3[] = [[-70, -330, 1], [72, -350, 0.8], [-86, -250, 0.7], [84, -268, 0.9], [0, -400, 0.75]];

const servo3X = (a: number) => mix(360, X_SERVO_FIM, ir(a, PULA0, PULA1, 0, 1, suave));
const cenaMuro = (a: number) => {
  const frio = ir(a, E.gelou - 0.02, E.gelou + 0.2, 0, 1, sai);
  const gelado = a >= E.gelou;
  const pulo = ir(a, PULA0, PULA1, 0, 1, lin);
  const sx = servo3X(a), sy = -50 * Math.sin(Math.PI * pulo);
  const sacode = a > PULA1 && a < SACODE1 ? Math.sin(a * 42) : 0;
  const treme = gelado ? Math.sin(a * 70) * 1.6 : Math.sin(a * 50) * 1.2;
  const gulp = 8 * bump(a, E.servo + 0.05, 0.06, 0.22);
  const ora = ir(a, E.orou - 0.02, E.orou + 0.4, 0, 1, suave);
  const luz = ir(a, E.senhor - 0.12, E.senhor + 0.4, 0, 1, sai);
  // braços do servo: tremendo junto ao corpo → no ombro de Eliseu
  const ombroE: Pt = [(X_ELISEU - 46 * PS - X_SERVO_FIM) / PS, -222];
  const noOmbro = a > PULA1 - 0.05 && a < SACODE1 + 0.1;
  const mE: Pt = noOmbro ? [ombroE[0] - 30, ombroE[1] + 18 + sacode * 6] : gelado ? [-30, -196] : [-62, -150];
  const mD: Pt = noOmbro ? [ombroE[0] + 4, ombroE[1] + 4 + sacode * 6] : gelado ? [30, -196] : [62, -150];
  const aperta = a > APERTA;
  const gz: GeaziProps = {
    id: "elG3", a, frio, bater: gelado && a > E.gelou + 0.18, expr: aperta ? "triste" : "espanto", arrepio: gelado ? 1 : 0.5,
    vira: a < E.gelou ? -0.5 + 0.3 * Math.sin(a * 2.4) : pulo > 0 && !aperta ? 0.6 : 0, maoE: mE, maoD: mD,
    olhos: aperta ? { abre: 1, aperta: true } : undefined,
  };
  const eliseuMao = (l: number): Pt => [mix(l * 66, l * 104, ora), mix(-128, -292, ora)];
  return (
    <Vista a={a} pessoas={
      <g>
        {/* luz dourada que desce em Eliseu */}
        {luz > 0 && (
          <g>
            <defs>
              <linearGradient id="elFeixe" x1={0} y1={-200} x2={0} y2={1300} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#fff3c4" stopOpacity={0.9} /><stop offset={1} stopColor="#ffe08a" stopOpacity={0.15} /></linearGradient>
            </defs>
            <path d={`M${X_ELISEU - 120} -200 L${X_ELISEU + 120} -200 L${X_ELISEU + 190} ${f1(mix(-200, 1400, luz))} L${X_ELISEU - 190} ${f1(mix(-200, 1400, luz))} Z`} fill="url(#elFeixe)" opacity={0.7} style={{ mixBlendMode: "screen" }} />
            <g transform={`translate(${X_ELISEU} 1160)`}><LuzDeus a={a} k={luz} r={150} /></g>
          </g>
        )}
        {ora > 0 && <circle cx={X_ELISEU} cy={1260} r={170} fill="#ffe7a8" opacity={0.3 * ora} filter="url(#bri2)" />}
        <NoMuro x={X_ELISEU + sacode * 3}>
          <Eliseu id="elE3" expr={a > E.orou - 0.05 ? "olhos-fechados" : "calmo"} piscar={a < E.orou - 0.05 && pisca(a, 7)} maoE={eliseuMao(-1)} maoD={eliseuMao(1)} />
        </NoMuro>
        <NoMuro x={sx + (gelado ? treme : treme * 0.6)} dy={sy - gulp}>
          <Geazi {...gz} />
          {/* gota de suor antes de gelar */}
          {!gelado && <path transform={`translate(58 ${f1(-330 + ((a * 1.6) % 1) * 60)})`} d="M0 -13 C5 -6 9 -1 9 4 C9 9 5 12 0 12 C-5 12 -9 9 -9 4 C-9 -1 -5 -6 0 -13 Z" fill="#bfe3f5" stroke={L} strokeWidth={2.6} opacity={1 - ((a * 1.6) % 1)} />}
          {/* cristais de gelo */}
          {gelado && GELOS.map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${f1(pk(a, E.gelou + i * 0.05, 0.3) * s)})`}><Gelo r={14} a={a * 0.5 + i} /></g>
          ))}
        </NoMuro>
        {luz > 0 && <Brilhos a={a} pts={[[X_ELISEU - 150, 1060, 16 * luz], [X_ELISEU + 160, 1100, 20 * luz], [X_ELISEU + 40, 980, 14 * luz]]} />}
      </g>
    } />
  );
};
const camMuro: Plano["cam"] = (a, de, ate) => {
  const p = ir(a, PULA0 - 0.1, PULA1 + 0.25, 0, 1, suave);
  const z = mix(ir(a, de, PULA0, 1.72, 1.8, lin), 1.6, p) + ir(a, PULA1 + 0.25, ate, 0, 0.1, lin);
  return [z, mix(440, 680, p), mix(1210, 1160, ir(a, E.orou, ate, 0, 1, suave))];
};
/** balão E AGORA?! (tela) */
const hudMuro = (a: number) => {
  const t0 = E.gelou + 0.3, t1 = PULA1 + 0.2;
  if (a < t0 || a > t1) return null;
  const k = pk(a, t0, 0.3), op = ir(a, t1 - 0.15, t1, 1, 0, lin);
  return (
    <g transform={`translate(400 ${f1(700 + Math.sin(a * 30) * 3)}) rotate(-4) scale(${f1(k)})`} opacity={op} filter="url(#t2)">
      <BalaoGrito txt="E AGORA?!" w={480} h={220} tam={84} cauda={[90, 200]} />
    </g>
  );
};

// ================================================================== el4 — "abre os olhos dele."
const ABRE4 = E.olhos2, ESTRELA4 = E.olhos2 + 0.2, DERRETE4 = E.olhos2 + 0.25;
const SERVO4 = { x: 540, y: 2440, s: 5.2 }; // rosto centrado em ~ (540, 890)
const GELOS4: P3[] = [[250, 640, 1.2], [830, 600, 1.0], [180, 980, 0.9], [900, 1000, 1.1], [360, 470, 0.8], [720, 450, 0.9]];
const cenaClose = (a: number) => {
  const abre = a < ABRE4 ? 0 : Math.min(1.15, ir(a, ABRE4, ABRE4 + 0.1, 0, 1.15, sai)) - 0.15 * ir(a, ABRE4 + 0.1, ABRE4 + 0.3, 0, 1, suave);
  const estrela = pk(a, ESTRELA4, 0.35);
  const brilho = bump(a, ABRE4 + 0.04, 0.05, 0.6);
  const frio = ir(a, DERRETE4, DERRETE4 + 0.55, 1, 0, suave);
  const aberto = a >= ABRE4;
  const boca = ir(a, E.dele, E.dele + 0.3, 0, 1, sai);
  // poeira dourada descendo até os olhos
  const pd = ir(a, D4, ABRE4, 0, 1, Easing.inOut(Easing.quad));
  const pdx = mix(930, 560, pd), pdy = mix(260, 860, pd) - 120 * Math.sin(Math.PI * pd);
  const treme = aberto ? 0 : Math.sin(a * 70) * 2.5;
  return (
    <g>
      <CeuMadrugada id="el4" a={a} lua={false} />
      <rect x={-300} y={1100} width={1680} height={1000} fill="#8a92b8" />
      <circle cx={540} cy={880} r={520} fill="#ffe7a8" opacity={0.5 * Math.max(brilho, 0.6 * estrela)} filter="url(#nev2)" />
      {/* bokeh */}
      {[[150, 380, 40], [930, 520, 56], [120, 1250, 48], [960, 1300, 36], [300, 220, 30]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff3d6" opacity={0.18 + 0.08 * Math.sin(a * 2 + i)} />)}
      <g transform={`translate(${f1(SERVO4.x + treme)} ${SERVO4.y}) scale(${SERVO4.s})`} filter="url(#t2)">
        <Geazi id="elG4" a={a} frio={frio} bater={!aberto} expr={aberto ? "espanto" : "triste"} arrepio={aberto ? 0.6 : 1}
          olhos={aberto ? { abre, estrela, brilho } : { abre: 1, aperta: true }} boquiaberto={aberto ? boca : 0} maoE={[-66, -128]} maoD={[66, -128]} />
      </g>
      {/* gelo em volta, derretendo e caindo */}
      {GELOS4.map(([x, y, s], i) => {
        const cai = ir(a, DERRETE4 + i * 0.04, DERRETE4 + 0.5 + i * 0.04, 0, 1, entra);
        const op = 1 - cai;
        if (op <= 0) return null;
        return <g key={i} transform={`translate(${x} ${f1(y + 500 * cai)}) rotate(${f1(a * 20 + i * 30)}) scale(${f1(s * 1.8)})`} opacity={op}><Gelo r={22} a={i} /></g>;
      })}
      {/* poeira dourada */}
      {a < ABRE4 + 0.05 && [0, 1, 2, 3, 4].map((i) => {
        const pp = Math.max(0, pd - i * 0.06);
        const x = mix(930, 560, pp), y = mix(260, 860, pp) - 120 * Math.sin(Math.PI * pp);
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a * 200 + i * 40)})`} opacity={(1 - i * 0.18) * c01((a - D4) / 0.1)}><Cintila r={i ? 14 - i * 2 : 26} cor="#fff3c4" /></g>;
      })}
      {a < ABRE4 && <circle cx={pdx} cy={pdy} r={40} fill="#ffe7a8" opacity={0.6} filter="url(#bri2)" />}
      {/* brilho nos olhos ao abrir */}
      {brilho > 0.02 && [436, 644].map((x, i) => <g key={i} transform={`translate(${x} 840) rotate(${f1(a * 60)})`}><Cintila r={70 * brilho} cor="#fff6d8" /></g>)}
    </g>
  );
};
const camClose: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.0, 1.08, lin), 540, ir(a, de, ate, 960, 920, lin)];

// ================================================================== el5 / el6 — "E o monte estava cheio de cavalos e carros de fogo." · JÁ ESTAVA LÁ
const servoFim = (a: number, olhaMorro: number) => (
  <Geazi id="elG5" a={a} expr="espanto" olhos={{ abre: 1, estrela: 1 }} boquiaberto={0.7 + 0.3 * Math.sin(a * 2)} vira={olhaMorro} maoE={[-70, -205]} maoD={[70, -205]} arrepio={0.4} />
);
const carrosEm = (a: number) => {
  const p = ir(a, E.carros - 0.32, E.carros + 0.02, 0, 1, sai);
  if (a < E.carros - 0.32) return [];
  return [{ x: mix(-560, 130, p), dir: 1, k: 1 }, { x: mix(1640, 950, p), dir: -1, k: 1 }];
};
const cenaMonte = (a: number) => {
  const aa = congela(a, HITS, 3);
  const fogo = ir(aa, E.cheio - 0.06, E.cheio + 0.28, 0, 1, sai);
  const brasa = ir(aa, E.monte - 0.05, E.cheio, 0, 1, lin);
  const cav = (i: number) => pk(aa, E.cavalos - 0.04 + i * 0.035, 0.35);
  const olha = ir(a, E.monte, E.monte + 0.4, 0, -0.6, suave);
  const aponta = ir(a, E.monte - 0.1, E.monte + 0.3, 0, 1, suave);
  return (
    <Vista a={a} aa={aa} fogo={fogo} brasa={brasa} cav={cav} carros={carrosEm(aa)} pessoas={
      <g>
        <NoMuro x={X_ELISEU}>
          <Eliseu id="elE5" expr="sorri" maoE={[-66, -128]} maoD={[mix(66, 100, aponta), mix(-128, -250, aponta)]} dedoD={aponta > 0.5} vira={-0.2} />
        </NoMuro>
        <NoMuro x={X_SERVO_FIM}>{servoFim(a, olha)}</NoMuro>
      </g>
    } />
  );
};
const camMonte: Plano["cam"] = (a, de, ate) => {
  const p = ir(a, de, E.cheio - 0.05, 0, 1, suave);
  const [tx, ty] = tremor(a, HITS, 13, 0.4);
  return [mix(1.32, 1.0, p) + ir(a, E.cheio, ate, 0, 0.05, lin) + 0.025 * Math.max(...HITS.map((h) => bump(a, h, 0.03, 0.35))), mix(640, 540, p) + tx, mix(1240, 990, p) + ty];
};
const hudMonte = (a: number) => {
  const clarao = Math.max(0.55 * bump(a, E.cavalos, 0.02, 0.32), 0.45 * bump(a, E.carros, 0.02, 0.3));
  return (
    <g>
      <Quadro x={540} y={480} rot={-2} k={pk(a, E.cavalos - 0.08, 0.32)} larg={820} linhas={[
        { t: "CAVALOS", tam: 112 },
        { t: "E CARROS", tam: 88, k: pk(a, E.carros - 0.08, 0.3) },
        { t: "DE FOGO", tam: 120, cor: "#d9662a", k: pk(a, E.fogo - 0.08, 0.3) },
      ]} />
      <Etiqueta texto="2RS 6:17" de={fr(E.cavalos + 0.35)} x={850} y={790} tam={56} rot={3} />
      {clarao > 0.01 && <rect x={0} y={0} width={1080} height={1920} fill="#fff4d6" opacity={clarao} />}
    </g>
  );
};

// ---- el6: o anel de fogo envolve os soldados; JÁ ESTAVA LÁ
const ENGOLE6 = D6 + 0.16;
const cenaAnel = (a: number) => {
  const anel = ir(a, D6, D6 + 0.4, 0, 1, sai);
  const sold = (i: number): SoldEst => {
    if (a < ENGOLE6 + i * 0.02) return {};
    const k = pk(a, ENGOLE6 + i * 0.02, 0.25);
    return { expr: "engole", sq: [1 + 0.08 * (1 - c01(k)), 1 - 0.08 * (1 - c01(k))], dy: -6 * bump(a, ENGOLE6 + 0.2 + i * 0.02, 0.06, 0.2) };
  };
  return (
    <Vista a={a} fogo={1} brasa={1} cav={() => 1} carros={[{ x: 130, dir: 1, k: 1 }, { x: 950, dir: -1, k: 1 }]} anel={anel} sold={sold} pessoas={
      <g>
        <NoMuro x={X_ELISEU}>
          <Eliseu id="elE6" expr="sorri" vira={-0.5} incl={-4} maoE={[-66, -128]} maoD={[66, -128]} />
        </NoMuro>
        <NoMuro x={X_SERVO_FIM}>{servoFim(a, 0.2)}</NoMuro>
      </g>
    } />
  );
};
const camAnel: Plano["cam"] = (a, de) => { const p = ir(a, de, FIM, 0, 1, suave); return [mix(1.05, 1.3, p), mix(540, 400, p), mix(1000, 1150, p)]; };
const hudAnel = (a: number) => (
  <g>
    <Quadro x={540} y={470} rot={-2} k={pk(a, D6 + 0.02, 0.3)} larg={700} linhas={[
      { t: "JÁ ESTAVA", tam: 104 },
      { t: "LÁ", tam: 150, cor: "#d9662a" },
    ]} />
    <Etiqueta texto="2RS 6:17" de={fr(E.cavalos + 0.35)} x={850} y={790} tam={56} rot={3} />
  </g>
);

// ================================================================== planos
export const PLANOS_ELISEU: Plano[] = [
  // 1 · "Três: ele abre teus olhos." — carta 3 vira; o olho desenhado abre com brilho dourado
  { de: D1, fundo: "nenhum", cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.06, lin), 540, 1020], cena: cenaCarta, hud: hudCarta },
  // 2 · "Eliseu acordou cercado," — Dotã; o servo boceja na porta; a câmera abre no anel de soldados
  { de: D2, fundo: "nenhum", cam: camDota, cena: cenaDota, hud: hudDota },
  // 3 · "e o servo gelou. Eliseu orou: Senhor," — o servo congela e sacode Eliseu; Eliseu ora; a luz desce
  { de: D3, fundo: "nenhum", cam: camMuro, cena: cenaMuro, hud: hudMuro },
  // 4 · "abre os olhos dele." — close: os olhos abrem com brilho, viram estrelinhas, o gelo derrete
  { de: D4, fundo: "nenhum", cam: camClose, cena: cenaClose },
  // 5 · "E o monte estava cheio de cavalos e carros de fogo." — os morros acendem; cavalos e carros (golpes)
  { de: D5, fundo: "nenhum", cam: camMonte, cena: cenaMonte, hud: hudMonte },
  // 6 · (fim de "fogo") — o anel de fogo em volta dos soldados; JÁ ESTAVA LÁ
  { de: D6, flash: false, fundo: "nenhum", cam: camAnel, cena: cenaAnel, hud: hudAnel },
];
