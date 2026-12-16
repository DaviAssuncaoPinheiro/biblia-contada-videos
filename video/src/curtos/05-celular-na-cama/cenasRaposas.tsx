// Curto 05 — MÓDULO RAPOSAS: R1 ("O celular não é o pecado… são as raposinhas… é o pouquinho, toda noite") · Q1 (pergunta de engajamento).
// Faixa: T.R1 − 0,2 (30,0) até T.L1 − 0,17 (44,9). Tudo ancorado na fala (w/T). ids SVG com prefixo "rp".
//   rp1  julgamento: o Terceiro no banquinho, suando; "pecado" = carimbo VERDE "NÃO É PECADO" → alívio, "UFA!", se abana
//   rp2  a Bíblia abre em CÂNTICOS (CT 2:15); "avisa" = a página vira e a ilustração da vinha cresce até virar a cena
//   rp3  vinha à noite: 3 raposinhas com selos de notificação entram correndo, pulam e mordem os cachos (pop, cacho some); "vinha" = murcha
//   rp4  "não é a briga grande": nuvem BRIGA enorme desce com raio… e leva um X vermelho e some; as raposinhas dão risadinha
//   rp5  close: a raposinha 9+ mordendo UMA uva de cada vez, contador de noites, pisca pra câmera — "É O POUQUINHO"
//   rp6  Q1: o Carneiro deitado, desconfiado, "RESPONDE AQUI" ↓; "sem mentir" = o Terceiro tapa a câmera e assobia sonso
//   rp7  Q1: enquete "QUEM DORME DO SEU LADO" × "A TELA"; "última olhada" = close no olho com o reflexo; o marcador para no meio
// O "?" dourado (plantado no gancho) fica pequeno no canto superior direito em todos os planos (hud).
import { React, Easing, T, w, ir, pk, q, Quadro, Etiqueta, Impacto, Brilhos, tremor, VERM, VERDE, L, FONTE, INICIO } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import {
  Terceiro, Raposinha, Vinha, VINHA_CACHOS, VINHA, Uvas, NuvemBriga, CarimboSelo, PlacaEnquete, BalaoComentario, InterrogacaoDourada,
  BibliaDourada, SeloNotif, QuartoFrente, QF, CabecaDeitada, Zzz, Cintila, NaLuz, CEL,
} from "./elenco";
import type { RaposinhaProps, TerceiroProps } from "./elenco";
import { congela, amassa, QuadroImpacto } from "../../estilo/dinamica";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const suave = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.cubic);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - suave((a - t) / dn));
/** piscada (0..1) defasada por k */
const piscaT = (a: number, k = 0) => { const f = (Math.floor(a * 30) + k * 37) % 97; return f < 2 ? 1 : f < 3 ? 0.6 : 0; };
/** frame da composição para a Etiqueta (que conta em quadros) */
const fr = (t: number) => q(t + INICIO);
/** mesma trava da câmera da Montagem → ponto do mundo na tela */
const naTela = (cam: Cam, [x, y]: Pt): Pt => {
  const [z, cx0, cy0] = cam;
  const cx = Math.min(Math.max(cx0, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(cy0, 960 / z), 1920 - 960 / z);
  return [540 + (x - cx) * z, 960 + (y - cy) * z];
};

// ------------------------------------------------------------------ marcas da fala
const R = {
  celular: w("R1", "celular"), nao: w("R1", "não"), pecado: w("R1", "pecado"), cantares: w("R1", "Cantares"), avisa: w("R1", "avisa"),
  sao: w("R1", "são"), raposinhas: w("R1", "raposinhas"), estragam: w("R1", "estragam"), vinha: w("R1", "vinha"),
  nao2: w("R1", "não", 2), briga: w("R1", "briga"), grande: w("R1", "grande"), e3: w("R1", "é", 3), pouquinho: w("R1", "pouquinho"),
  toda: w("R1", "toda"), noite: w("R1", "noite"),
};
const Q = {
  responde: w("Q1", "Responde"), aqui: w("Q1", "aqui"), embaixo: w("Q1", "embaixo"), sem: w("Q1", "sem"), mentir: w("Q1", "mentir"),
  quem: w("Q1", "quem"), ganha: w("Q1", "ganha"), ultima: w("Q1", "última"), olhada: w("Q1", "olhada"), teu: w("Q1", "teu"), dia: w("Q1", "dia"),
};
// inícios dos planos
const D1 = T.R1 - 0.2, D2 = R.cantares - 0.1, D3 = R.sao - 0.08, D4 = R.nao2 - 0.1, D5 = R.e3 - 0.06, D6 = T.Q1 - 0.12, D7 = Q.quem - 0.1;
const FIM = T.L1 - 0.17;

// ------------------------------------------------------------------ peças comuns do módulo
/** o "?" dourado plantado no gancho: pequeno no canto superior direito, pulsando de leve (hud) */
const Interroga: React.FC<{ a: number }> = ({ a }) => (
  <g transform={`translate(930 ${f1(330 + Math.sin(a * 1.7) * 6)}) rotate(${f1(Math.sin(a * 1.3) * 4)})`}>
    <InterrogacaoDourada k={1} a={a} s={0.45 * (1 + 0.035 * Math.sin(a * 2.6))} />
  </g>
);

type TP = TerceiroProps & { x: number; y: number; s: number; rot?: number; sq?: [number, number] };
/** Terceiro posicionado (pés/assento em x,y), com squash opcional */
const Ter: React.FC<TP> = ({ x, y, s, rot = 0, sq = [1, 1], ...p }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * sq[0])} ${f1(s * sq[1])})`} filter="url(#t2)"><Terceiro {...p} /></g>
);
type RP = RaposinhaProps & { x: number; y: number; s: number; rot?: number; sq?: [number, number] };
const Rap: React.FC<RP> = ({ x, y, s, rot = 0, sq = [1, 1], ...p }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * sq[0])} ${f1(s * sq[1])})`} filter="url(#t2)"><Raposinha {...p} /></g>
);

/** gota de suor (ponta pra cima) */
const Gota: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => (
  <path transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`} opacity={op} d="M0 -13 C5 -6 9 -1 9 4 C9 9 5 12 0 12 C-5 12 -9 9 -9 4 C-9 -1 -5 -6 0 -13 Z" fill={CEL.lagrima} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
);
/** nota musical (assobio) */
const Nota: React.FC<{ x: number; y: number; s?: number; op?: number; rot?: number }> = ({ x, y, s = 1, op = 1, rot = 0 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})`} opacity={op}>
    <path d="M0 0 L0 -54 L30 -62 L30 -14" stroke={L} strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M0 -54 L30 -62 L30 -50 L0 -42 Z" fill={L} />
    <ellipse cx={-9} cy={2} rx={11} ry={8} fill="#fffaf0" stroke={L} strokeWidth={4.5} transform="rotate(-18 -9 2)" />
    <ellipse cx={21} cy={-12} rx={11} ry={8} fill="#fffaf0" stroke={L} strokeWidth={4.5} transform="rotate(-18 21 -12)" />
  </g>
);
/** onomatopeia que pipoca (NHAC!) */
const Onom: React.FC<{ a: number; t: number; x: number; y: number; txt?: string; tam?: number; rot?: number; cor?: string }> = ({ a, t, x, y, txt = "NHAC!", tam = 60, rot = -10, cor = "#fffaf0" }) => {
  if (a < t || a > t + 0.55) return null;
  const k = pk(a, t, 0.25), op = 1 - c01((a - t - 0.35) / 0.2);
  return (
    <g transform={`translate(${f1(x)} ${f1(y - 30 * c01((a - t) / 0.55))}) rotate(${rot}) scale(${f1(k)})`} opacity={op}>
      <text textAnchor="middle" y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke={L} strokeWidth={12} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>{txt}</text>
    </g>
  );
};
/** bagos voando de uma mordida */
const Farelos: React.FC<{ a: number; t: number; x: number; y: number; s?: number; n?: number }> = ({ a, t, x, y, s = 1, n = 5 }) => {
  const p = (a - t) / 0.5;
  if (p < 0 || p > 1) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const ang = -2.6 + i * 0.55 + hs(i, t) * 0.3, v = (90 + hs(i, 2) * 80) * s;
        const px = x + Math.cos(ang) * v * p, py = y + Math.sin(ang) * v * p + 260 * s * p * p;
        return <circle key={i} cx={f1(px)} cy={f1(py)} r={f1((7 + hs(i, 3) * 5) * s * (1 - 0.5 * p))} fill={i % 2 ? "#7b4b94" : "#94609f"} stroke={L} strokeWidth={2.4} opacity={1 - p * p} />;
      })}
    </g>
  );
};

// ================================================================== rp1 — "O celular não é o pecado."
// Palco escuro de julgamento: o Terceiro num banquinho, suando, olhando a SENTENÇA no cavalete. "pecado": carimbo VERDE.
const HIT1 = R.pecado; // 31,28 — o carimbo bate
const TER1 = { x: 400, y: 1228, s: 1.8 };
const FOLHA = { x: 812, y: 1022, rot: 3, s: 1.12 };
const SELO_L: Pt = [0, 46]; // ponto do selo dentro da folha

const Palco: React.FC<{ a: number }> = ({ a }) => {
  const cortina = (
    <g>
      <path d="M-160 -60 L240 -60 C214 300 176 720 196 1080 C206 1280 170 1400 128 1480 L-160 1480 Z" fill="#7a2232" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M40 -40 C36 360 30 760 60 1460 M120 -40 C110 360 96 800 110 1300 M180 -40 C160 400 140 760 150 1100" stroke="#5b1824" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d="M70 -40 C66 360 62 760 86 1420" stroke="#a23a4a" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
      <path d="M-20 820 C40 840 120 830 190 800" stroke="#e3b150" strokeWidth={14} fill="none" strokeLinecap="round" />
      <circle cx={196} cy={800} r={20} fill="#e3b150" stroke={L} strokeWidth={4} />
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id="rpPg" x1={0} y1={0} x2={0} y2={1500} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#151931" /><stop offset={1} stopColor="#2c3159" /></linearGradient>
        <radialGradient id="rpSpot"><stop offset={0} stopColor="#fff4cf" stopOpacity={0.6} /><stop offset={0.6} stopColor="#ffe9a8" stopOpacity={0.2} /><stop offset={1} stopColor="#ffe9a8" stopOpacity={0} /></radialGradient>
        <linearGradient id="rpCone" x1={0} y1={0} x2={0} y2={1} ><stop offset={0} stopColor="#fff3c8" stopOpacity={0.34} /><stop offset={1} stopColor="#fff3c8" stopOpacity={0.1} /></linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#rpPg)" />
      {/* lambri da parede */}
      <g filter="url(#t2)">
        <rect x={-300} y={1140} width={1680} height={340} fill="#3a3157" />
        <path d="M-300 1140 L1380 1140" stroke={L} strokeWidth={5} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-60 + i * 140} y={1180} width={110} height={250} rx={8} fill="none" stroke="#2a2444" strokeWidth={4} />)}
        {/* piso de tábua */}
        <rect x={-300} y={1480} width={1680} height={900} fill="#5e4130" />
        <path d="M-300 1480 L1380 1480" stroke={L} strokeWidth={6} />
        {[1530, 1600, 1700, 1840].map((y) => <path key={y} d={`M-300 ${y} L1380 ${y}`} stroke={L} strokeWidth={2.4} opacity={0.4} />)}
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-200 + i * 110 + (i % 2) * 40} ${1480 + (i % 3) * 70} l0 70`} stroke={L} strokeWidth={2.4} opacity={0.35} />)}
      </g>
      {/* canhão de luz em cima do réu */}
      <g style={{ mixBlendMode: "screen" }}>
        <path d="M320 -80 L510 -80 L740 1500 L80 1500 Z" fill="url(#rpCone)" opacity={0.85 + 0.15 * Math.sin(a * 9) * Math.sin(a * 3.1)} />
        <ellipse cx={410} cy={1500} rx={360} ry={70} fill="url(#rpSpot)" />
      </g>
      {/* cortinas e bandô */}
      <g filter="url(#t2)">
        {cortina}
        <g transform="translate(1080 0) scale(-1 1)">{cortina}</g>
        <path d={`M-160 -80 L1240 -80 L1240 170 ${Array.from({ length: 10 }, (_, i) => { const x0 = 1240 - i * 140; return `Q${x0 - 70} 250 ${x0 - 140} 170`; }).join(" ")} Z`} fill="#8f2c3d" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d={Array.from({ length: 10 }, (_, i) => { const x0 = 1240 - i * 140; return `M${x0} 160 Q${x0 - 70} 236 ${x0 - 140} 160`; }).join(" ")} stroke="#e3b150" strokeWidth={6} fill="none" />
      </g>
    </g>
  );
};

/** banquinho de madeira (origem = centro do assento) */
const Banquinho: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {[[-80, 12, -104, 246], [80, 12, 104, 246]].map(([x0, y0, x1, y1], i) => (
      <g key={i}><path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={L} strokeWidth={26} /><path d={`M${x0} ${y0} L${x1} ${y1}`} stroke="#9a6740" strokeWidth={16} /></g>
    ))}
    {[[-40, 12, -50, 230], [40, 12, 50, 230]].map(([x0, y0, x1, y1], i) => (
      <g key={`t${i}`}><path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={L} strokeWidth={20} /><path d={`M${x0} ${y0} L${x1} ${y1}`} stroke="#7d5232" strokeWidth={11} /></g>
    ))}
    <path d="M-96 150 L96 150" stroke={L} strokeWidth={16} /><path d="M-96 150 L96 150" stroke="#8a5a36" strokeWidth={8} />
    <path d="M-122 -6 L122 -6 L122 18 C60 26 -60 26 -122 18 Z" fill="#8f5c38" stroke={L} strokeWidth={5} />
    <ellipse cx={0} cy={-8} rx={124} ry={22} fill="#c99363" stroke={L} strokeWidth={5} />
    <path d="M-70 -14 Q0 -24 60 -14" stroke="#fff" strokeWidth={3} fill="none" opacity={0.35} />
  </g>
);

/** cavalete com a folha da SENTENÇA (origem = centro da folha) */
const Cavalete: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 -250 L0 400" stroke={L} strokeWidth={22} /><path d="M0 -250 L0 400" stroke="#6f4a2e" strokeWidth={12} />
    {[[-90, -230, -130, 410], [90, -230, 130, 410]].map(([x0, y0, x1, y1], i) => (
      <g key={i}><path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={L} strokeWidth={24} /><path d={`M${x0} ${y0} L${x1} ${y1}`} stroke="#9a6740" strokeWidth={14} /></g>
    ))}
    <rect x={-190} y={226} width={380} height={26} rx={8} fill="#9a6740" stroke={L} strokeWidth={5} />
    <rect x={-186} y={-240} width={372} height={470} rx={18} fill="#8f5c38" stroke={L} strokeWidth={5} />
    <rect x={-166} y={-222} width={332} height={434} rx={6} fill="#fbf3df" stroke={L} strokeWidth={4} />
    <rect x={-56} y={-252} width={112} height={44} rx={10} fill="#c9c3b8" stroke={L} strokeWidth={4.5} />
    <text x={0} y={-140} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={L} letterSpacing={2}>SENTENÇA</text>
    <path d="M-120 -118 L120 -118" stroke={L} strokeWidth={3} opacity={0.5} />
    <g stroke={L} strokeWidth={3} opacity={0.22} fill="none" strokeLinecap="round">
      {[-84, -56, 150, 178].map((y, i) => <path key={i} d={`M-128 ${y} Q-40 ${y - 8} 40 ${y} T${i % 2 ? 100 : 128} ${y}`} />)}
    </g>
  </g>
);

/** carimbo de madeira (origem = centro da borracha, que fica embaixo) */
const CarimboCabo: React.FC<{ sq?: number }> = ({ sq = 0 }) => (
  <g transform={`scale(${f1(1 + sq * 0.08)} ${f1(1 - sq * 0.1)})`} strokeLinejoin="round">
    <rect x={-122} y={-24} width={244} height={26} rx={6} fill="#3f7a52" stroke={L} strokeWidth={5} />
    <rect x={-112} y={-86} width={224} height={64} rx={12} fill="#b07a4e" stroke={L} strokeWidth={5} />
    <path d="M-96 -70 L80 -70" stroke="#fff" strokeWidth={3} opacity={0.35} strokeLinecap="round" />
    <path d="M-26 -88 L-20 -160 L20 -160 L26 -88 Z" fill="#8f5c38" stroke={L} strokeWidth={5} />
    <circle cx={0} cy={-196} r={50} fill="#c99363" stroke={L} strokeWidth={5} />
    <path d="M-26 -214 Q-14 -230 6 -228" stroke="#fff" strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" />
  </g>
);

/** nuvenzinha de suspiro "UFA!" */
const Ufa: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  if (a < t || a > t + 0.9) return null;
  const k = pk(a, t, 0.3), op = 1 - c01((a - t - 0.65) / 0.25);
  return (
    <g transform={`translate(${f1(x - 40 * c01((a - t) / 0.9))} ${f1(y - 30 * c01((a - t) / 0.9))}) scale(${f1(k)})`} opacity={op} filter="url(#t2)">
      {[[-70, 10, 52], [-20, -22, 60], [44, -12, 56], [80, 22, 44], [10, 30, 58], [-60, 40, 40]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fffaf0" stroke={L} strokeWidth={4.5} />)}
      {[[-70, 10, 48], [-20, -22, 56], [44, -12, 52], [80, 22, 40], [10, 30, 54], [-60, 40, 36]].map(([cx, cy, r], i) => <circle key={`b${i}`} cx={cx} cy={cy} r={r} fill="#fffaf0" />)}
      <circle cx={130} cy={60} r={14} fill="#fffaf0" stroke={L} strokeWidth={4} />
      <circle cx={160} cy={88} r={8} fill="#fffaf0" stroke={L} strokeWidth={3.5} />
      <text x={4} y={26} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={62} fill={VERDE} letterSpacing={2}>UFA!</text>
    </g>
  );
};

const cenaJulgamento = (a: number) => {
  const aa = congela(a, [HIT1], 3);
  const antes = aa < HIT1;
  // carimbo: desce rápido, aperta, sobe
  const desce = antes ? ir(aa, HIT1 - 0.26, HIT1, -980, 0, entra) : aa < HIT1 + 0.16 ? 0 : ir(aa, HIT1 + 0.16, HIT1 + 0.46, 0, -980, entra);
  const aperta = !antes && aa < HIT1 + 0.16 ? 1 - (aa - HIT1) / 0.16 : 0;
  const kSelo = antes ? 0 : ir(aa, HIT1, HIT1 + 0.42, 0.55, 1, lin);
  // o Terceiro
  const fase = aa < R.nao - 0.04 ? "medo" : antes ? "espera" : aa < HIT1 + 0.32 ? "pulo" : "ufa";
  const tremeX = fase === "medo" || fase === "espera" ? Math.sin(aa * 61) * 2.6 : 0;
  const susto = 26 * bump(aa, R.celular + 0.04, 0.05, 0.3) + 60 * bump(aa, HIT1 + 0.05, 0.06, 0.32);
  const [sxA, syA] = amassa(aa, [HIT1 + 0.38], 0.2, 0.55);
  const resp = 1 + 0.014 * Math.sin(aa * 5.2);
  const abana = fase === "ufa" ? c01((aa - HIT1 - 0.45) / 0.15) : 0;
  const mao = (l: number): Pt => {
    if (fase === "medo") return [l * 26 + Math.sin(aa * 40 + l) * 3, -46 + Math.cos(aa * 37) * 3];
    if (fase === "espera") return [l * 34, -150];
    if (fase === "pulo") return [l * 118, -236];
    if (l < 0) return [-26, -84];
    return [mix(70, 104 + 22 * Math.sin(aa * 30), abana), mix(-120, -200 + 10 * Math.cos(aa * 30), abana)];
  };
  const expr: TerceiroProps["expr"] = fase === "medo" ? "susto" : fase === "espera" ? "esforco" : fase === "pulo" ? "susto" : "feliz";
  const suor = fase !== "ufa" || aa < HIT1 + 0.5;
  return (
    <g>
      <Palco a={a} />
      <g transform={`translate(${TER1.x} ${TER1.y + 252}) scale(1.22 1.03)`} filter="url(#t2)"><g transform="translate(0 -246)"><Banquinho /></g></g>
      {/* cavalete + folha + selo + carimbo */}
      <g transform={`translate(${FOLHA.x} ${FOLHA.y}) rotate(${FOLHA.rot}) scale(${FOLHA.s})`}>
        <g filter="url(#t2)"><Cavalete /></g>
        {/* sombra do carimbo chegando */}
        {desce < -10 && desce > -900 && <ellipse cx={SELO_L[0]} cy={SELO_L[1] + 10} rx={f1(130 * (1 - (-desce / 980) * 0.6))} ry={f1(30 * (1 - (-desce / 980) * 0.5))} fill={L} opacity={0.25 * (1 + desce / 980)} />}
        {kSelo > 0 && (
          <g transform={`translate(${SELO_L[0]} ${SELO_L[1]})`}>
            <circle r={210} fill="#9fe0a8" opacity={0.35 * (1 - c01((aa - HIT1) / 0.6))} filter="url(#bri2)" />
            <CarimboSelo txt={"NÃO É\nPECADO"} cor={VERDE} forma="redondo" r={140} k={kSelo} rot={-10} />
          </g>
        )}
        {desce > -970 && <g transform={`translate(${SELO_L[0]} ${f1(SELO_L[1] + desce)})`} filter="url(#t2)"><CarimboCabo sq={aperta} /></g>}
      </g>
      <QuadroImpacto a={a} t={HIT1} x={FOLHA.x} y={FOLHA.y + SELO_L[1] * FOLHA.s} r={250} />
      <Impacto a={a} de={HIT1} x={FOLHA.x} y={FOLHA.y + SELO_L[1] * FOLHA.s} r={210} n={12} />
      {/* o réu */}
      <Ter x={TER1.x + tremeX} y={TER1.y - susto} s={TER1.s} sq={[sxA, syA * resp]} id="rpT1" pernas="sentado" expr={expr} a={a}
        olhar={fase === "medo" ? [7, -3] : [0, 0]} pisca={fase === "ufa" ? 0 : piscaT(a, 1)} maoE={mao(-1)} maoD={mao(1)} rabo={Math.sin(a * 2.4)} />
      {/* suor */}
      {suor && [0, 1, 2, 3].map((i) => {
        const ph = (aa * 1.7 + i * 0.27) % 1, l = i % 2 ? 1 : -1;
        const x = TER1.x + tremeX + l * (88 + ph * 70) * TER1.s * 0.7, y = TER1.y - susto - 236 * TER1.s + (ph * 50 + ph * ph * 180) * TER1.s * 0.7;
        return <Gota key={i} x={x} y={y} s={1.5} op={(1 - ph) * (fase === "ufa" ? 1 - c01((aa - HIT1 - 0.32) / 0.2) : 1)} />;
      })}
      {fase === "ufa" && <Brilhos a={a} pts={[[TER1.x - 150, TER1.y - 420, 22 * pk(a, HIT1 + 0.4)], [TER1.x + 160, TER1.y - 470, 16 * pk(a, HIT1 + 0.5)]]} />}
      <Ufa a={a} t={HIT1 + 0.36} x={185} y={800} />
    </g>
  );
};
const camJulgamento: Plano["cam"] = (a, de, ate) => {
  const [tx, ty] = tremor(a, [HIT1], 16, 0.45);
  const z = ir(a, de, ate, 1.0, 1.07, lin) + 0.06 * bump(a, HIT1, 0.05, 0.5);
  return [z, 560 + tx, 1070 + ty];
};
const hudJulgamento = (a: number) => (
  <g>
    <Quadro x={470} y={420} rot={-2} k={pk(a, R.celular - 0.12, 0.3)} larg={760} linhas={[
      { t: "O CELULAR", tam: 84, k: pk(a, R.celular - 0.1, 0.3) },
      { t: "NÃO É O PECADO", tam: 104, cor: VERDE, k: pk(a, R.nao - 0.08, 0.3) * (1 + 0.18 * bump(a, HIT1, 0.05, 0.35)) },
    ]} />
    <Interroga a={a} />
  </g>
);

// ================================================================== rp2 — "Cantares avisa:"
const BIB = { x: 540, y: 1010, s: 2.5 };
const FLIP0 = R.avisa + 0.03, FLIP1 = R.avisa + 0.36; // a página vira
const WIPE0 = FLIP1 + 0.02; // a ilustração da vinha cresce até virar a cena
const DY_V = -70; // a Vinha sobe 130 px (raposinhas acima da legenda)
const PAG_D = "M0 -66 Q74 -92 146 -72 L146 66 Q74 48 0 72 Z"; // página direita (coords da Bíblia)
const VINHA_NA_PAG = { s: 0.135, y0: 620 }; // Vinha (y 620..1680) → página (y −72..71)

const camBiblia = (a: number, de: number, ate: number): Cam => {
  const p = ir(a, de, FLIP1, 0, 1, lin), d = ir(a, FLIP1, ate, 0, 1, entra);
  return [mix(1.0, 1.08, p) + 0.5 * d, mix(540, 580, p) + 120 * d, 1000 + 10 * d];
};
const yBib = (a: number) => BIB.y + Math.sin(a * 1.8) * 6 * (1 - c01((a - FLIP0) / 0.3));

const cenaBiblia = (a: number) => {
  const kb = pk(a, D2, 0.4);
  const flip = ir(a, FLIP0, FLIP1, 0, 1, Easing.inOut(Easing.quad));
  const c = Math.cos(Math.PI * flip);
  const avisa = pk(a, R.avisa - 0.06, 0.3);
  const ter = pk(a, D2 + 0.25, 0.35);
  return (
    <g>
      <defs>
        <radialGradient id="rpBg2" cx={540} cy={980} r={1100} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#4a3a5e" /><stop offset={1} stopColor="#1d1a33" /></radialGradient>
        <clipPath id="rpPgC"><path d={PAG_D} /></clipPath>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#rpBg2)" />
      <g transform={`translate(${BIB.x} ${f1(yBib(a) - 60)}) rotate(${f1(a * 7)})`} opacity={0.5 * kb}>
        {Array.from({ length: 16 }, (_, i) => <path key={i} d="M0 0 L-70 -1300 L70 -1300 Z" fill="#f6d98a" transform={`rotate(${i * 22.5})`} opacity={0.35} />)}
      </g>
      <circle cx={BIB.x} cy={BIB.y - 80} r={520} fill="#ffe7a8" opacity={0.18 * kb} filter="url(#nev2)" />
      <g transform={`translate(${BIB.x} ${f1(yBib(a))}) rotate(${f1((1 - c01(kb)) * -8)}) scale(${f1(BIB.s * kb)})`}>
        <g filter="url(#t2)"><BibliaDourada luz={1} a={a} titulo="CÂNTICOS" /></g>
        {flip > 0 && (
          <g>
            {/* a página de baixo: a ilustração da vinha */}
            <path d={PAG_D} fill="#fffaf0" />
            <g clipPath="url(#rpPgC)">
              <g transform={`translate(0 -72) scale(${VINHA_NA_PAG.s}) translate(0 ${-VINHA_NA_PAG.y0})`}><Vinha id="rpvP" a={a} /></g>
            </g>
            <path d={PAG_D} fill="none" stroke={L} strokeWidth={3} />
            {/* a página que vira */}
            <g transform={`translate(0 ${f1(-10 * Math.sin(Math.PI * flip))}) scale(${f1(c)} 1)`} filter="url(#t2)">
              <path d={PAG_D} fill={c > 0 ? "#fffaf0" : "#f1e4c6"} stroke={L} strokeWidth={3} strokeLinejoin="round" />
              {c > 0 && <g stroke={L} strokeWidth={2.6} opacity={0.32} strokeLinecap="round">{[-34, -20, -6, 8, 22, 36].map((y, i) => <path key={i} d={`M22 ${y} Q70 ${y - 14} 128 ${y + 2}`} />)}</g>}
              {c < 0 && <path d={PAG_D} fill={L} opacity={0.08 * -c} />}
            </g>
          </g>
        )}
      </g>
      {/* aviso */}
      {avisa > 0.01 && (
        <g transform={`translate(255 ${f1(700 + Math.sin(a * 6) * 5)}) rotate(${f1(-8 + Math.sin(a * 14) * 6 * Math.exp(-3 * (a - R.avisa)))}) scale(${f1(avisa)})`} filter="url(#t2)">
          <path d="M0 -92 L86 64 L-86 64 Z" fill="#f6d24a" stroke={L} strokeWidth={8} strokeLinejoin="round" />
          <path d="M0 -60 L60 46 L-60 46 Z" fill="none" stroke={VERM} strokeWidth={6} strokeLinejoin="round" />
          <path d="M0 -26 L0 12" stroke={L} strokeWidth={14} strokeLinecap="round" />
          <circle cx={0} cy={32} r={8} fill={L} />
        </g>
      )}
      {/* o Terceiro espiando a Bíblia de baixo */}
      {ter > 0.01 && (
        <Ter x={175} y={1440 + 200 * (1 - c01(ter))} s={0.95} id="rpT2" expr={a > R.avisa - 0.05 && a < R.avisa + 0.4 ? "susto" : "sonso"} a={a}
          olhar={[4, -4]} pisca={piscaT(a, 3)} maoD={[96, -236 + 10 * Math.sin(a * 5)]} maoE={[-60, -120]} rot={6 * Math.sin(a * 2)} />
      )}
    </g>
  );
};
/** ilustração da página crescendo até cobrir a tela (fica no hud: não sofre a câmera) */
const WipeVinha: React.FC<{ a: number; de: number; ate: number }> = ({ a, de, ate }) => {
  if (a < WIPE0) return null;
  const u = ir(a, WIPE0, ate - 0.07, 0, 1, Easing.in(Easing.quad)); // termina 2 quadros antes do corte (emenda exata com rp3)
  const [z] = camBiblia(a, de, ate);
  // mapa inicial (Vinha → tela, como desenhada na página) e final (Vinha → tela, como no plano rp3)
  const s0 = BIB.s * VINHA_NA_PAG.s * z;
  const [ox0, oy0] = naTela(camBiblia(a, de, ate), [BIB.x, yBib(a) + BIB.s * (-72 - VINHA_NA_PAG.y0 * VINHA_NA_PAG.s)]);
  const sc = Math.exp(mix(Math.log(s0), 0, u));
  const ox = mix(ox0, 0, u), oy = mix(oy0, DY_V, u);
  // recorte em coordenadas da Vinha: começa no miolo da página e abre para a tela inteira
  const rx0 = 4 / VINHA_NA_PAG.s, ry0 = VINHA_NA_PAG.y0 + 10 / VINHA_NA_PAG.s, rx1 = 142 / VINHA_NA_PAG.s, ry1 = VINHA_NA_PAG.y0 + 134 / VINHA_NA_PAG.s;
  const v = Easing.in(Easing.quad)(u);
  const x0 = mix(rx0, -80, v), y0 = mix(ry0, -DY_V - 80, v), x1 = mix(rx1, 1160, v), y1 = mix(ry1, 1920 - DY_V + 80, v);
  return (
    <g transform={`translate(${f1(ox)} ${f1(oy)}) scale(${sc.toFixed(4)})`}>
      <clipPath id="rpWipe"><rect x={f1(x0)} y={f1(y0)} width={f1(x1 - x0)} height={f1(y1 - y0)} rx={f1(40 * (1 - v))} /></clipPath>
      <g clipPath="url(#rpWipe)"><Vinha id="rpvW" a={a} /></g>
    </g>
  );
};

// ================================================================== rp3 — "são as raposinhas que estragam a vinha."
const FS = 1.55; // escala das raposinhas na vinha
const CHAO3 = VINHA.chao + DY_V;
type Fox = { id: string; selo: string; seed: number; cacho: number; corre0: number; chega: number; morde: number; senta: number };
const RAPOSAS: Fox[] = [
  { id: "rpRa", selo: "1", seed: 1, cacho: 1, corre0: D3 + 0.1, chega: R.raposinhas + 0.1, morde: R.raposinhas + 0.28, senta: R.vinha + 0.28 },
  { id: "rpRb", selo: "3", seed: 2, cacho: 3, corre0: D3 + 0.2, chega: R.estragam - 0.2, morde: R.estragam, senta: R.vinha + 0.36 },
  { id: "rpRc", selo: "9+", seed: 3, cacho: 5, corre0: D3 + 0.3, chega: R.estragam + 0.04, morde: R.estragam + 0.24, senta: R.vinha + 0.44 },
];
/** boca da raposa na pose "morde" (coords locais, antes da escala) */
const BOCA_MORDE: Pt = [100, -50];
const cachoAlvo = (i: number): Pt => { const [x, y, s] = VINHA_CACHOS[i]; return [x, y + DY_V + 70 * s]; };
const raposaNaVinha = (f: Fox, a: number) => {
  const [cx, cy] = cachoAlvo(f.cacho);
  const x1 = cx - BOCA_MORDE[0] * FS;
  const hop = Math.max(0, CHAO3 + BOCA_MORDE[1] * FS - cy);
  const x = ir(a, f.corre0, f.chega, -260, x1, Easing.out(Easing.quad));
  // pulo até o cacho: agacha → sobe → morde no topo → desce
  const sobe = a < f.morde ? ir(a, f.morde - 0.16, f.morde, 0, 1, sai) : ir(a, f.morde + 0.08, f.morde + 0.32, 1, 0, entra);
  const agacha = bump(a, f.morde - 0.2, 0.06, 0.06);
  const pousa = amassa(a, [f.morde + 0.32, f.chega], 0.18, 0.3);
  const correndo = a < f.chega;
  const sentou = a >= f.senta;
  const mordeu = a >= f.morde;
  const comeu = ir(a, f.morde + 0.12, f.senta - 0.02, 0, 1, lin);
  const mastiga = mordeu && !sentou ? Math.abs(Math.sin((a - f.morde) * 16)) : 0;
  const uvas = mordeu && !sentou && comeu < 1 ? (
    <g transform="translate(-6 -6) rotate(-24) scale(0.66)"><Uvas comido={comeu} seed={f.seed + 4} s={1} /></g>
  ) : undefined;
  if (sentou) {
    const k = pk(a, f.senta, 0.3);
    return (
      <Rap key={f.id} x={x1 + 50} y={CHAO3} s={FS} sq={[1 + 0.15 * (1 - k), 0.6 + 0.4 * k]} id={f.id} pose="senta" expr={a > f.senta + 0.25 ? "travessa" : "feliz"} selo={f.selo} a={a} seed={f.seed} pisca={piscaT(a, f.seed)} />
    );
  }
  return (
    <Rap key={f.id} x={x} y={CHAO3 - hop * sobe + 14 * agacha} s={FS} sq={correndo ? [1, 1] : [pousa[0] * (1 + 0.1 * agacha), pousa[1] * (1 - 0.14 * agacha)]} id={f.id}
      pose={correndo ? "corre" : "morde"} expr={mordeu ? "mastiga" : "travessa"} boca={mordeu ? mastiga : a > f.morde - 0.2 ? 1 : 0.2} selo={f.selo} a={a} seed={f.seed}
      objBoca={uvas} poeira={correndo} />
  );
};
const comidos3 = (a: number) => RAPOSAS.filter((f) => a >= f.morde).map((f) => f.cacho);

const cenaVinha = (a: number) => {
  const murcha = ir(a, R.vinha, R.vinha + 0.7, 0, 1, suave);
  return (
    <g>
      <g transform={`translate(0 ${DY_V})`}><Vinha id="rpv3" a={a} murcha={murcha} comidos={comidos3(a)} /></g>
      {[...RAPOSAS].reverse().map((f) => raposaNaVinha(f, a))}
      {RAPOSAS.map((f) => {
        const [cx, cy] = cachoAlvo(f.cacho);
        return (
          <g key={`fx${f.id}`}>
            <Impacto a={a} de={f.morde} x={cx} y={cy} r={70} n={9} />
            <Farelos a={a} t={f.morde} x={cx} y={cy} />
            <Onom a={a} t={f.morde} x={cx + (f.cacho === 5 ? -70 : 60)} y={cy - 150} rot={f.cacho === 5 ? 8 : -10} />
          </g>
        );
      })}
    </g>
  );
};
const camVinha: Plano["cam"] = (a, de) => {
  const [tx, ty] = tremor(a, RAPOSAS.map((f) => f.morde), 6, 0.25);
  const p = ir(a, de, R.vinha, 0, 1, lin), b = ir(a, R.vinha, R.vinha + 0.6, 0, 1, suave);
  return [mix(1, 1.07, p) - 0.04 * b, mix(540, 560, p) + tx, mix(960, 1000, p) + ty];
};
const hudVinha = (a: number) => (
  <g>
    <Quadro x={470} y={420} rot={-2} k={pk(a, R.raposinhas - 0.08, 0.3)} larg={700} linhas={[
      { t: "AS RAPOSINHAS", tam: 100, cor: "#c8572a" },
      { t: "ESTRAGAM A VINHA", tam: 70, k: pk(a, R.vinha - 0.08, 0.3) },
    ]} />
    <Etiqueta texto="CT 2:15" de={fr(D3 + 0.15)} x={190} y={640} tam={56} rot={-4} />
    <Interroga a={a} />
  </g>
);

// ================================================================== rp4 — "Não é a briga grande."
const NUV_CHEGA = R.briga - 0.02, NUV_X = R.grande + 0.12, NUV_SOME = NUV_X + 0.3;
const cenaBriga = (a: number) => {
  const yN = a < NUV_CHEGA ? ir(a, D4, NUV_CHEGA, -420, 720, Easing.in(Easing.quad)) : 720 + 22 * Math.exp(-6 * (a - NUV_CHEGA)) * Math.sin((a - NUV_CHEGA) * 20);
  const cresce = ir(a, R.grande - 0.06, R.grande + 0.12, 0, 1, sai);
  const some = ir(a, NUV_SOME, NUV_SOME + 0.2, 0, 1, entra);
  const sN = (1.95 + 0.4 * cresce) * (1 - some);
  const raio = Math.max(bump(a, NUV_CHEGA, 0.02, 0.18), 0.8 * bump(a, R.grande + 0.02, 0.02, 0.15));
  const xk1 = ir(a, NUV_X, NUV_X + 0.1, 0, 1, lin), xk2 = ir(a, NUV_X + 0.09, NUV_X + 0.19, 0, 1, lin);
  const risada = a > NUV_X + 0.1;
  return (
    <g>
      <g transform={`translate(0 ${DY_V})`}><Vinha id="rpv4" a={a} murcha={1} comidos={[0, 1, 2, 3, 4, 5]} /></g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#1c1a2a" opacity={0.42 * (1 - some)} />
      <rect x={-300} y={-300} width={1680} height={2520} fill="#fffaf0" opacity={0.55 * raio} />
      {/* as raposinhas olhando a nuvem */}
      {[["rpSa", "1", 200, 1], ["rpSb", "9+", 540, 3], ["rpSc", "3", 880, 2]].map(([id, selo, x, seed], i) => (
        <Rap key={id as string} x={(x as number) + (risada ? 0 : Math.sin(a * 50 + i) * 2.5)} y={CHAO3 + 10} s={1.5} sq={[1, 1 + 0.03 * Math.sin(a * 6 + i)]} id={id as string} pose="senta"
          expr={risada ? (i === 1 ? "feliz" : "travessa") : "susto"} selo={selo as string} a={a} seed={seed as number} pisca={risada && i === 2 && a > NUV_SOME ? 1 : piscaT(a, i)} />
      ))}
      {sN > 0.02 && (
        <g transform={`translate(540 ${f1(yN)}) scale(${f1(sN)}) rotate(${f1(-3 * cresce)})`} filter="url(#t2)">
          <NuvemBriga a={a} raio={a < NUV_CHEGA - 0.15 ? 0.6 : 1} />
        </g>
      )}
      {/* X vermelho riscando a nuvem */}
      {xk1 > 0 && some < 1 && (
        <g opacity={1 - some} fill="none" strokeLinecap="round" filter="url(#tintaFixa)">
          {[[[250, 470], [830, 1000], xk1], [[830, 470], [250, 1000], xk2]].map(([p0, p1, k], i) => {
            const [x0, y0] = p0 as Pt, [x1, y1] = p1 as Pt, kk = k as number;
            if (kk <= 0) return null;
            const d = `M${x0} ${y0} L${f1(mix(x0, x1, kk))} ${f1(mix(y0, y1, kk))}`;
            return <g key={i}><path d={d} stroke={L} strokeWidth={62} /><path d={d} stroke={VERM} strokeWidth={44} /></g>;
          })}
        </g>
      )}
      {/* puf */}
      {some > 0 && some < 1 && [[-160, -40], [0, -100], [160, -30], [-90, 80], [100, 90]].map(([dx, dy], i) => (
        <circle key={i} cx={540 + dx * (1 + some)} cy={yN + dy * (1 + some)} r={70 * (1 - some * 0.6)} fill="#e8e2ee" stroke={L} strokeWidth={5} opacity={1 - some} filter="url(#t2)" />
      ))}
      <QuadroImpacto a={a} t={NUV_X + 0.1} x={540} y={735} r={300} />
    </g>
  );
};
const camBriga: Plano["cam"] = (a, de, ate) => {
  const [tx, ty] = tremor(a, [NUV_CHEGA, NUV_X + 0.1], 18, 0.4);
  return [ir(a, de, ate, 1.0, 1.05, lin) + 0.05 * bump(a, R.grande, 0.05, 0.4), 540 + tx, 980 + ty];
};
const hudBriga = (a: number) => <Interroga a={a} />;

// ================================================================== rp5 — "É o pouquinho, toda noite."
const MORD5 = [R.pouquinho - 0.02, R.pouquinho + 0.36, R.toda - 0.02, R.noite + 0.02, R.noite + 0.38, R.noite + 0.72, R.noite + 1.04];
const PISCA5 = R.noite + 0.2;
const FOX5 = { x: 300, y: 1255, s: 3.0 };
const UVA5 = { x: 722, y: 850, s: 1.7 };
const ORELHA5: Pt = [96, -150]; // selo na orelha (pose morde), coords locais

/** galho da videira atravessando o alto do close (folhas + gavinha) */
const Galho: React.FC<{ a: number }> = ({ a }) => (
  <g filter="url(#t2)" strokeLinejoin="round">
    <path d="M-120 720 C160 650 420 700 640 690 C820 682 980 640 1200 600" stroke={L} strokeWidth={40} fill="none" strokeLinecap="round" />
    <path d="M-120 720 C160 650 420 700 640 690 C820 682 980 640 1200 600" stroke="#9a6740" strokeWidth={28} fill="none" strokeLinecap="round" />
    <path d="M-100 712 C160 646 420 692 640 682" stroke="#c08a5a" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
    <path d="M520 694 c-20 30 20 50 0 80 c-14 20 -36 6 -24 -10" stroke="#6f8a4c" strokeWidth={6} fill="none" strokeLinecap="round" />
    {[[60, 690, -20, 1.5], [300, 680, 15, 1.8], [480, 700, -30, 1.3], [880, 650, 20, 1.7], [1060, 620, -10, 1.6], [790, 690, 160, 1.4]].map(([x, y, r, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${f1(r + Math.sin(a * 1.4 + i) * 3)}) scale(${s})`}>
        <path d="M0 0 C-20 -6 -36 -24 -30 -40 C-24 -46 -16 -44 -12 -40 C-12 -54 0 -62 10 -54 C16 -60 30 -56 30 -44 C38 -40 40 -28 30 -20 C20 -6 8 -2 0 0 Z" fill={i % 2 ? "#86a865" : "#7da05c"} stroke={L} strokeWidth={4} />
        <path d="M0 0 L2 -48 M1 -20 L-20 -34 M1 -24 L24 -36" stroke={L} strokeWidth={2.4} opacity={0.4} fill="none" />
      </g>
    ))}
  </g>
);

const cenaPouquinho = (a: number) => {
  const n = MORD5.filter((t) => a >= t).length;
  const prox = MORD5.find((t) => a < t + 0.3) ?? 99;
  const ult = [...MORD5].reverse().find((t) => a >= t) ?? -99;
  const avanca = bump(a, prox, 0.16, 0.22);
  const abre = a < prox && a > prox - 0.16 ? Math.sin(((a - (prox - 0.16)) / 0.16) * Math.PI * 0.5) : 0;
  const mastigando = a - ult < 0.3;
  const expr = mastigando ? "mastiga" : "travessa";
  const boca = mastigando ? Math.abs(Math.sin((a - ult) * 22)) : abre;
  const pisca = a > PISCA5 && a < PISCA5 + 0.28 ? 1 : piscaT(a, 5);
  const balanca = MORD5.reduce((s, t) => (a >= t ? s + 6 * Math.exp(-4 * (a - t)) * Math.sin((a - t) * 14) : s), 0);
  const [sx, sy] = amassa(a, MORD5.map((t) => t + 0.02), 0.06, 0.25);
  const pulsa = 1 + 0.12 * Math.abs(Math.sin(a * 5)) + 0.45 * Math.max(...MORD5.map((t) => bump(a, t + 0.04, 0.04, 0.3)));
  const fx = FOX5.x + 26 * avanca, fy = FOX5.y - 6 * avanca;
  const selo: Pt = [fx + ORELHA5[0] * FOX5.s, fy + ORELHA5[1] * FOX5.s];
  const boca5: Pt = [fx + BOCA_MORDE[0] * FOX5.s, fy + BOCA_MORDE[1] * FOX5.s];
  return (
    <g>
      <g transform="translate(540 960) scale(2.0) translate(-560 -1110)"><Vinha id="rpv5" a={a} murcha={0.35} comidos={[0, 1, 2, 3, 4, 5]} /></g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#1c1a2a" opacity={0.3} />
      <circle cx={UVA5.x} cy={UVA5.y + 140} r={360} fill="#c9d6ff" opacity={0.12} filter="url(#nev2)" />
      <Galho a={a} />
      <g transform={`translate(${UVA5.x} ${UVA5.y}) rotate(${f1(balanca + Math.sin(a * 1.6) * 1.5)}) scale(${UVA5.s})`} filter="url(#t2)"><Uvas comido={n / 17} seed={7} /></g>
      <Rap x={fx} y={fy} s={FOX5.s} sq={[sx, sy]} id="rpR5" pose="morde" expr={expr} boca={boca} selo="" a={a} seed={3} pisca={pisca} />
      {/* selo 9+ pulsando, com ondas de notificação */}
      <g transform={`translate(${f1(selo[0])} ${f1(selo[1])})`}>
        {[0, 1].map((i) => { const ph = (a * 1.4 + i * 0.5) % 1; return <circle key={i} r={f1(40 + ph * 90)} fill="none" stroke={RAP_SELO} strokeWidth={8 * (1 - ph)} opacity={0.8 * (1 - ph)} />; })}
        <g transform={`scale(${f1(FOX5.s * pulsa)})`}><SeloNotif txt="9+" r={15} /></g>
      </g>
      {MORD5.map((t, i) => (
        <g key={i}>
          <Impacto a={a} de={t} x={boca5[0] + 30} y={boca5[1] - 20} r={60} n={8} />
          <Onom a={a} t={t} x={boca5[0] + (i % 2 ? 170 : -40)} y={boca5[1] - (i % 2 ? 150 : 210)} txt={i % 2 ? "NHAC" : "NHÉC"} tam={54} rot={i % 2 ? 10 : -12} />
        </g>
      ))}
      {a > PISCA5 && a < PISCA5 + 0.6 && <g transform={`translate(${f1(fx + 66 * FOX5.s + 40)} ${f1(fy - 116 * FOX5.s - 40)}) rotate(${f1(a * 90)})`}><Cintila r={34 * pk(a, PISCA5, 0.25) * (1 - c01((a - PISCA5 - 0.35) / 0.25))} /></g>}
    </g>
  );
};
const RAP_SELO = "#e0453a";
/** contador de noites (cartão de papel) */
const ContaNoite: React.FC<{ a: number }> = ({ a }) => {
  const n = Math.max(1, MORD5.filter((t) => a >= t).length);
  const ult = [...MORD5].reverse().find((t) => a >= t) ?? D5;
  const k = pk(a, D5 + 0.15, 0.3), bate = bump(a, ult, 0.02, 0.25);
  if (k <= 0.001) return null;
  return (
    <g transform={`translate(830 1330) rotate(${f1(4 - 5 * bate)}) scale(${f1(k * (1 + 0.14 * bate))})`} filter="url(#tintaFixa)">
      <rect x={-196} y={-62} width={392} height={124} rx={22} fill={L} opacity={0.25} transform="translate(8 10)" />
      <rect x={-196} y={-62} width={392} height={124} rx={22} fill="#fffaf0" stroke={L} strokeWidth={7} />
      <g transform="translate(-130 0)">
        <path d="M20 -38 A42 42 0 1 0 34 30 A32 32 0 1 1 20 -38 Z" fill="#f6d98a" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
      </g>
      <text x={34} y={24} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={66} fill={L} letterSpacing={2}>NOITE {n}</text>
    </g>
  );
};
const camPouquinho: Plano["cam"] = (a, de, ate) => {
  const [tx, ty] = tremor(a, MORD5, 4, 0.2);
  return [ir(a, de, ate, 1.0, 1.08, lin) + 0.015 * Math.max(...MORD5.map((t) => bump(a, t, 0.03, 0.2))), 520 + tx, 1000 + ty];
};
const hudPouquinho = (a: number) => (
  <g>
    <Quadro x={470} y={420} rot={-2} k={pk(a, D5 + 0.02, 0.3)} larg={640} linhas={[
      { t: "É O", tam: 76 },
      { t: "POUQUINHO", tam: 128, cor: VERM, k: pk(a, R.pouquinho - 0.08, 0.3) * (1 + 0.1 * bump(a, MORD5[1], 0.03, 0.25)) },
    ]} />
    <ContaNoite a={a} />
    <Interroga a={a} />
  </g>
);

// ================================================================== rp6 / rp7 — Q1 (pergunta de engajamento)
const CABECA_ELE: Pt = [QF.travesseiros.esq[0], QF.linhaCobertor];
const CABECA_ELA: Pt = [QF.travesseiros.dir[0], QF.linhaCobertor];
/** olho direito (da tela) do Carneiro deitado, no mundo */
const OLHO: Pt = [CABECA_ELE[0] + 27, CABECA_ELE[1] - 66];

const Quarto: React.FC<{ a: number; id: string; exprEle: "desconfia" | "surpresa" | "firme"; olharEle?: Pt; luzEle?: number; reflexo?: number }> = ({ a, id, exprEle, olharEle = [0, 0], luzEle = 0.25, reflexo = -1 }) => (
  <QuartoFrente a={a} id={id} luz="tela" cobertor="dois" naCama={
    <NaLuz id={`${id}nl`} luz="tela" forca={0.4}>
      <g transform={`translate(${CABECA_ELA[0]} ${CABECA_ELA[1]})`} filter="url(#t2)">
        <g transform={`rotate(${f1(Math.sin(a * 1.3) * 1.5)} 0 -60)`}><CabecaDeitada quem="ela" id={`${id}Ca`} vista="lado" virado="cima" expr="dorme" luzTela={0.15} boca={0.2 + 0.2 * Math.sin(a * 2.2)} /></g>
      </g>
      <g transform={`translate(${CABECA_ELE[0]} ${CABECA_ELE[1]})`} filter="url(#t2)">
        <CabecaDeitada quem="ele" id={`${id}Ce`} vista="lado" virado="cima" expr={exprEle} olhar={olharEle} luzTela={luzEle} piscar={exprEle !== "desconfia" && piscaT(a, 2) > 0.5} />
      </g>
      {reflexo >= 0 && (
        <g transform={`translate(${OLHO[0]} ${OLHO[1]})`}>
          <circle r={9} fill={reflexo > 0.5 ? "#7fd3ff" : "#ffb3a8"} opacity={0.4} filter="url(#bri2)" />
          {reflexo > 0.5 ? (
            <g transform="translate(1.5 -1)"><rect x={-3.6} y={-5.8} width={7.2} height={11.6} rx={1.6} fill="#7fd3ff" stroke="#e6f7ff" strokeWidth={0.9} /><rect x={-2.4} y={-4.4} width={4.8} height={2.6} fill="#f08a6b" /><rect x={-2.4} y={-0.8} width={4.8} height={2.6} fill="#9fd08a" /></g>
          ) : (
            <path transform="translate(1.5 -0.5) scale(0.12)" d="M0 40 C-44 12 -56 -16 -42 -34 C-28 -50 -6 -44 0 -26 C6 -44 28 -50 42 -34 C56 -16 44 12 0 40 Z" fill="#ff6b5e" stroke="#fff" strokeWidth={8} />
          )}
        </g>
      )}
    </NaLuz>
  } naFrente={<g transform={`translate(${CABECA_ELA[0] + 40} ${CABECA_ELA[1] - 150})`}><Zzz a={a} s={0.8} /></g>} />
);

// ---- rp6: "Responde aqui embaixo, sem mentir:"
const TAPA0 = Q.mentir - 0.06, TAPA1 = Q.mentir + 0.3, SOLTA = TAPA1 + 0.16; // o Terceiro tapa a câmera
const TER6 = { x: 862, y: 1625, s: 1.8 };
const cenaResponde = (a: number) => {
  const pego = a > SOLTA;
  return <Quarto a={a} id="rpq6" exprEle="desconfia" olharEle={pego ? [5, 4] : [0, 0]} />;
};
const camResponde: Plano["cam"] = (a, de) => {
  const [tx, ty] = tremor(a, [TAPA0 + 0.1], 10, 0.3);
  const z = ir(a, de, Q.aqui, 2.0, 2.12, lin) + 0.14 * bump(a, Q.aqui - 0.02, 0.06, 0.45) + ir(a, Q.aqui, Q.sem, 0, 0.06, lin);
  return [z, 455 + tx, 1075 + ty];
};
/** mão gigante (perto da lente) */
const Palma: React.FC<{ x: number; y: number; r: number; l: number }> = ({ x, y, r, l }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${l} 1)`} filter="url(#t2)">
    <ellipse cx={r * 0.62} cy={-r * 0.55} rx={r * 0.42} ry={r * 0.3} transform={`rotate(-34 ${r * 0.62} ${-r * 0.55})`} fill={CEL.membro} stroke={L} strokeWidth={10} />
    <circle r={r} fill={CEL.membro} stroke={L} strokeWidth={12} />
    <path d={`M${-r * 0.55} ${-r * 0.35} q${r * 0.3} ${-r * 0.3} ${r * 0.7} ${-r * 0.22}`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);
const hudResponde = (a: number) => {
  const kb = pk(a, Q.responde - 0.06, 0.32);
  const aqui = bump(a, Q.aqui - 0.03, 0.05, 0.35);
  // o Terceiro: entra pulando em "sem", tapa em "mentir", é pego e assobia sonso
  const kt = ir(a, Q.sem - 0.08, Q.sem + 0.16, 0, 1, sai);
  const tapa = a < TAPA0 ? 0 : a < TAPA1 ? ir(a, TAPA0, TAPA0 + 0.1, 0, 1, sai) : ir(a, TAPA1, SOLTA, 1, 0, entra);
  const tx = TER6.x, ty = TER6.y + 760 * (1 - kt) - 40 * Math.sin(Math.PI * kt) - 30 * tapa;
  const assobia = a > SOLTA;
  const omb = (l: number): Pt => [tx + l * 69 * TER6.s, ty - 160 * TER6.s];
  const alvo = (l: number): Pt => (l < 0 ? [380, 930] : [650, 1010]);
  const palmaPos = (l: number): Pt => { const o = omb(l), t = alvo(l); return [mix(o[0], t[0], tapa), mix(o[1], t[1], tapa)]; };
  return (
    <g>
      {kb > 0.001 && (
        <g transform={`translate(455 1175) scale(${f1(kb * (1 + 0.12 * aqui))}) rotate(${f1(-2 + 3 * aqui)})`} filter="url(#t2)">
          <BalaoComentario txt="RESPONDE AQUI" w={640} a={a} />
        </g>
      )}
      {kt > 0.001 && (
        <g>
          {tapa > 0.01 && <rect x={-100} y={-100} width={1280} height={2120} fill="#1c1a2a" opacity={0.4 * tapa} />}
          <Ter x={tx} y={ty} s={TER6.s} id="rpT6" expr={tapa > 0.3 ? "esforco" : assobia ? "sonso" : "maroto"} a={a} pisca={assobia ? 0 : piscaT(a, 4)}
            olhar={assobia ? [-5, -5] : [0, 0]} rot={assobia ? 4 * Math.sin(a * 3) : -6 * tapa}
            maoE={tapa > 0.05 ? [-110, -330] : assobia ? [-46, -96] : [-110, -250]} maoD={tapa > 0.05 ? [110, -330] : assobia ? [46, -96] : [116, -240]} />
          {tapa > 0.05 && ([-1, 1] as const).map((l) => {
            const [px, py] = palmaPos(l), [ox, oy] = omb(l);
            const d = `M${f1(ox)} ${f1(oy)} Q${f1(mix(ox, px, 0.5) + l * 40)} ${f1(mix(oy, py, 0.5) + 60)} ${f1(px)} ${f1(py)}`;
            return (
              <g key={l}>
                <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={30 + 40 * tapa} /><path d={d} stroke={CEL.membro} strokeWidth={14 + 30 * tapa} /></g>
                <Palma x={px} y={py} r={40 + 230 * tapa} l={l} />
              </g>
            );
          })}
          {assobia && [0, 1, 2].map((i) => {
            const ph = ((a - SOLTA) * 1.3 + i * 0.33) % 1;
            return <Nota key={i} x={tx - 90 - ph * 200} y={ty - 380 - ph * 200 + Math.sin(ph * 9) * 16} s={1.6 + 0.4 * (i % 2)} rot={-12 + 20 * Math.sin(ph * 5)} op={c01(ph * 6) * (1 - ph * ph)} />;
          })}
        </g>
      )}
      <Quadro x={470} y={430} rot={-3} k={pk(a, Q.mentir - 0.1, 0.3) * (1 + 0.15 * bump(a, TAPA0 + 0.1, 0.04, 0.3))} linhas={[{ t: "SEM MENTIR!", tam: 112, cor: VERM }]} />
      <Interroga a={a} />
    </g>
  );
};

// ---- rp7: "quem ganha a última olhada do teu dia?"
const ULT = Q.ultima - 0.06;
const OLHO_TELA: Pt = [400, 520]; // onde o olho do Carneiro fica na tela (acima das placas)
/** marcador: 0 = placa de cima, 1 = de baixo, 0,5 = parou no meio */
/** cada vez mais devagar, até parar no meio em "dia?" */
const MARCA: [number, number][] = [[Q.ganha + 0.18, 0], [Q.ganha + 0.4, 1], [ULT + 0.11, 0], [ULT + 0.31, 1], [Q.olhada + 0.18, 0], [Q.olhada + 0.48, 1], [Q.dia + 0.22, 0], [Q.dia + 0.52, 0.5]];
const marca = (a: number) => {
  let v = -1, de = 0, ant = -1;
  for (const [t, m] of MARCA) if (a >= t) { ant = v; v = m; de = t; }
  if (v < 0) return { pos: -1, k: 0 };
  const k = ant < 0 ? pk(a, de, 0.25) : 1;
  const pos = ant < 0 ? v : mix(ant, v, ir(a, de, de + 0.09, 0, 1, sai));
  return { pos, k };
};
const PLACA_Y = [860, 1170];
const PLACA_S = 1.75;
const camEnquete: Plano["cam"] = (a, de) => {
  const z = ir(a, de, ULT, 2.15, 2.3, lin) + ir(a, ULT, ULT + 0.22, 0, 2.6, sai) + ir(a, ULT + 0.22, Q.dia + 0.6, 0, 0.25, lin);
  // mantém o olho parado em OLHO_TELA enquanto o zoom muda
  return [z, OLHO[0] + (540 - OLHO_TELA[0]) / z, OLHO[1] + (960 - OLHO_TELA[1]) / z];
};
const cenaEnquete = (a: number) => {
  const { pos } = marca(a);
  const surpresa = a > ULT;
  const refl = surpresa ? (pos > 0.75 ? 1 : pos >= 0 && pos < 0.25 ? 0 : 0.5) : -1;
  return (
    <g>
      <Quarto a={a} id="rpq7" exprEle={surpresa ? "surpresa" : "desconfia"} olharEle={surpresa ? [0, 0] : [2, 2]} luzEle={refl === 1 ? 0.65 : 0.25} reflexo={refl === 0.5 ? -1 : refl} />
      <rect x={-300} y={-300} width={1680} height={2520} fill="#1c1a2a" opacity={0.18} />
    </g>
  );
};
const hudEnquete = (a: number) => {
  const { pos, k } = marca(a);
  const k1 = pk(a, Q.quem - 0.06, 0.32), k2 = pk(a, Q.ganha - 0.06, 0.32);
  const fim = pos === 0.5;
  const yM = pos < 0 ? PLACA_Y[0] : mix(PLACA_Y[0], PLACA_Y[1], pos);
  const piscaM = fim ? 0.6 + 0.4 * Math.abs(Math.sin(a * 7)) : 1;
  const kt = pk(a, Q.olhada + 0.1, 0.35);
  const terExpr: TerceiroProps["expr"] = fim ? "sonso" : pos > 0.75 ? "feliz" : pos >= 0 && pos < 0.25 ? "abandonado" : "sonso";
  const placa = (i: number, kk: number) => {
    const ativo = pos < 0 || fim ? 0 : 1 - Math.min(1, Math.abs(pos - i) * 2);
    return kk > 0.001 ? (
      <g transform={`translate(540 ${f1(PLACA_Y[i] + Math.sin(a * 2 + i * 2) * 5)}) rotate(${i ? 1.5 : -1.5}) scale(${f1(PLACA_S * kk * (1 + 0.04 * ativo))})`} filter="url(#t2)">
        <PlacaEnquete txt={i ? "A TELA" : "QUEM DORME\nDO SEU LADO"} icone={i ? "celular" : "coracao"} w={470} destaque={ativo} marcado={ativo} />
      </g>
    ) : null;
  };
  return (
    <g>
      {/* brilho atrás do olho em close */}
      {a > ULT && <circle cx={OLHO_TELA[0]} cy={OLHO_TELA[1]} r={240} fill="#fff6d8" opacity={0.12 * pk(a, ULT, 0.3)} filter="url(#nev2)" />}
      {placa(0, k1)}
      {placa(1, k2)}
      {/* marcador (seta vermelha na esquerda) */}
      {pos >= 0 && (
        <g transform={`translate(${f1(72 + (fim ? 8 * Math.sin(a * 9) : 0))} ${f1(yM)}) scale(${f1(k)})`} opacity={piscaM} filter="url(#tintaFixa)">
          <path d="M-46 -46 L40 0 L-46 46 Z" fill={L} transform="translate(5 7)" opacity={0.25} />
          <path d="M-46 -46 L40 0 L-46 46 Z" fill={VERM} stroke={L} strokeWidth={7} strokeLinejoin="round" />
        </g>
      )}
      {fim && (
        <g transform={`translate(540 1015) scale(${f1(pk(a, MARCA[MARCA.length - 1][0], 0.3))})`} filter="url(#tintaFixa)">
          <circle r={46} fill="#fffaf0" stroke={L} strokeWidth={7} />
          <text y={26} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={74} fill={VERM}>?</text>
        </g>
      )}
      {/* o Terceiro torcendo pela própria placa */}
      {kt > 0.001 && (
        <Ter x={1008} y={1478 + 300 * (1 - c01(kt))} s={0.95} id="rpT7" expr={terExpr} a={a} pisca={piscaT(a, 6)} olhar={[-5, -2]}
          maoE={terExpr === "feliz" ? [-50, -330] : [-112, -196]} maoD={terExpr === "feliz" ? [110, -300] : [40, -100]} rot={terExpr === "feliz" ? 5 * Math.sin(a * 12) : 0} lagrima={terExpr === "abandonado" ? 0.5 : 0} />
      )}
      <Interroga a={a} />
    </g>
  );
};

// ================================================================== planos
export const PLANOS_RAPOSAS: Plano[] = [
  // 1 · "O celular não é o pecado." — julgamento; carimbo VERDE; alívio
  { de: D1, fundo: "nenhum", cam: camJulgamento, cena: cenaJulgamento, hud: hudJulgamento },
  // 2 · "Cantares avisa:" — a Bíblia em CÂNTICOS; a página vira e a vinha cresce
  {
    de: D2, fundo: "nenhum", cam: camBiblia, cena: cenaBiblia,
    hud: (a) => (
      <g>
        <Etiqueta texto="CT 2:15" de={fr(R.cantares + 0.08)} x={770} y={1330} tam={64} rot={3} />
        <WipeVinha a={a} de={D2} ate={D3} />
        <Interroga a={a} />
      </g>
    ),
  },
  // 3 · "são as raposinhas que estragam a vinha." — raposinhas mordendo os cachos; a vinha murcha
  { de: D3, flash: false, fundo: "nenhum", cam: camVinha, cena: cenaVinha, hud: hudVinha },
  // 4 · "Não é a briga grande." — nuvem BRIGA desce e leva um X
  { de: D4, fundo: "nenhum", cam: camBriga, cena: cenaBriga, hud: hudBriga },
  // 5 · "É o pouquinho, toda noite." — close: uma uva por vez
  { de: D5, fundo: "nenhum", cam: camPouquinho, cena: cenaPouquinho, hud: hudPouquinho },
  // 6 · "Responde aqui embaixo, sem mentir:" — Carneiro desconfiado; RESPONDE AQUI; o Terceiro tapa a câmera
  { de: D6, fundo: "nenhum", cam: camResponde, cena: cenaResponde, hud: hudResponde },
  // 7 · "quem ganha a última olhada do teu dia?" — enquete; olho em close com o reflexo; marcador para no meio
  { de: D7, fundo: "nenhum", flash: false, cam: camEnquete, cena: cenaEnquete, hud: hudEnquete },
];
void FIM;
