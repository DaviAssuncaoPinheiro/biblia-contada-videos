// CENÁRIO · ESTÔMAGO ("a caverna") — ep01, cenas 1, 2, 4, 5, 6, 7 e o tobogã do esôfago (cena 4).
//
// MUNDO: 1920x1080 é o enquadramento padrão (câmera x=960,y=540,z=1). Tudo é desenhado de x −360…2280 e y −300…1380,
// então a câmera pode passear/afastar até z≈0,75 sem ver borda (com paralaxe do fundo a 0,55 também cobre).
// Coordenadas úteis em EST (abaixo). Personagens: pés na origem, ~300 de altura em escala 1.
//
// CAMADAS (de trás pra frente):
//   <EstomagoFundo/>  parede do fundo + teto (escura, linha clara)          → paralaxe sugerida k=0,55 (camCamada)
//   <EstomagoMeio/>   paredes laterais, arco do teto, esôfago, piloro, torneiras → k=1
//   <LagoAcido/>      lago emissivo (ondas, bolhas, vapor, splash)         → k=1
//   …personagens no lago (Gotas, Glóbi de boia)…
//   <Plataforma/>     andaime + painel/alavanca + medidor de pH            → k=1
//   …Bucho na plataforma (pés em y=EST.plataforma.y)…
//   <EstomagoFrente/> pregas perto da câmera, desfocadas                   → k=1,35
// `Estomago` monta tudo com uma câmera (atalho).
import React from "react";
import { C, Cam, Camera, FONTE, Massa, Pt, Risco, c01, lerp, useUid } from "../base";
import { CARNE_FUNDO, CARNE_LONGE, CARNE_PERTO, Gotejo, Parafuso, Prega, Tubo, Zebra, camCamada, curvaPor, linhaPor, seededList } from "./comum";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
const X0 = -360, X1 = 2280, Y0 = -300, Y1 = 1380;

/** Coordenadas de mundo do estômago (enquadramento padrão 0…1920 x 0…1080). */
export const EST = {
  area: { x0: X0, x1: X1, y0: Y0, y1: Y1 },
  /** y da superfície do lago (padrão de `nivel`) */
  lago: 820,
  /** centro da boca do esôfago (o que cai sai daqui, indo para baixo/direita) */
  esofago: { x: 420, y: 285, rot: -9 },
  /** centro do piloro (saída, parede direita, meio afundado no lago) */
  piloro: { x: 1850, y: 770 },
  /** tábuas da plataforma: pés do Bucho em y=610; x útil 1250…1580 (Bucho sugerido x=1400, s=1) */
  plataforma: { x0: 1230, x1: 1775, y: 610, bucho: 1400 },
  /** console do painel (base no deck) e pivô da alavanca */
  painel: { x: 1670, y: 596, pivo: [1600, 446] as Pt },
  /** centro do mostrador de pH (raio 110) */
  ph: { x: 1760, y: 240, r: 110 },
  /** torneiras (glândulas): posição da base e ângulo do bico em graus (0 = direita, 90 = baixo) */
  torneiras: [
    { x: 228, y: 600, ang: 14 },
    { x: 700, y: 128, ang: 62 },
    { x: 1290, y: 118, ang: 118 },
  ],
  /** faixa livre para personagens (terço do meio), chão = lago */
  livre: { x0: 560, x1: 1180 },
};

/* ================================================================== FUNDO */
// veias ramificadas e poros pintados (gerados uma vez, determinísticos)
const VEIAS: string[] = (() => {
  const r = seededList(404, 400); let k = 0;
  const out: string[] = [];
  const galho = (x: number, y: number, ang: number, len: number, prof: number) => {
    const pts: Pt[] = [[x, y]];
    let cx = x, cy = y, g = ang;
    for (let i = 0; i < 6; i++) { g += (r[k++ % 400] - 0.5) * 0.9; cx += Math.cos(g) * len / 6; cy += Math.sin(g) * len / 6; pts.push([cx, cy]); }
    out.push(linhaPor(pts));
    if (prof > 0) { galho(pts[3][0], pts[3][1], g + 0.8, len * 0.55, prof - 1); galho(pts[5][0], pts[5][1], g - 0.7, len * 0.5, prof - 1); }
  };
  [[80, 120, 0.4], [1880, 150, 2.6], [760, 40, 1.4], [1150, 60, 1.9], [420, 560, -0.2], [1500, 480, 3.4]].forEach(([x, y, g]) => galho(x, y, g, 340, 2));
  return out;
})();
const POROS: [number, number, number][] = (() => { const r = seededList(505, 180); return Array.from({ length: 60 }, (_, i) => [-200 + r[i] * 2300, 60 + r[i + 60] * 700, 3 + r[i + 120] * 5] as [number, number, number]); })();

/** Parede do fundo, teto abobadado e rugas convergindo para o piloro. Escurecido, linha clara. */
export const EstomagoFundo: React.FC<{ a: number; nivel?: number; luzLago?: number }> = ({ a, nivel = EST.lago, luzLago = 1 }) => {
  const id = useUid("ef");
  const domo = `M${X0} ${Y1} L${X0} 420 C40 -150 1880 -150 ${X1} 420 L${X1} ${Y1} Z`;
  // rugas longas (cárdia → piloro)
  const rugas: { p: Pt[]; w: number; pg?: number[] }[] = [
    { p: [[-260, 250], [420, 110], [1250, 300], [1980, 560]], w: 62, pg: [0.35, 0.7] },
    { p: [[-260, 390], [440, 270], [1240, 450], [1980, 640]], w: 66, pg: [0.5] },
    { p: [[-260, 530], [460, 420], [1200, 580], [1980, 700]], w: 62, pg: [0.28, 0.62] },
    { p: [[-260, 660], [470, 580], [1150, 690], [1980, 760]], w: 54 },
    { p: [[-260, 780], [500, 720], [1100, 790], [1980, 815]], w: 44 },
  ];
  const ramos: Pt[][] = [
    [[560, 250], [600, 290], [640, 340], [700, 380]],
    [[980, 330], [1010, 380], [1040, 420], [1100, 480]],
    [[300, 470], [340, 510], [360, 540], [420, 570]],
    [[1350, 520], [1380, 560], [1420, 590], [1470, 630]],
    [[760, 560], [800, 600], [830, 620], [880, 660]],
  ];
  return (
    <g>
      <defs>
        <linearGradient id={id + "v"} x1="0" y1="300" x2="0" y2={nivel + 20} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={C.acidoBrilho} stopOpacity={0} />
          <stop offset="0.7" stopColor={C.acidoBrilho} stopOpacity={0.16 * luzLago} />
          <stop offset="1" stopColor={C.acidoBrilho} stopOpacity={0.5 * luzLago} />
        </linearGradient>
        <radialGradient id={id + "l"} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd9de" stopOpacity={0.26} />
          <stop offset="1" stopColor="#ffd9de" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="#4a1426" />
      {/* cavidade do fundo (abóbada) */}
      <Massa d={domo} cor={CARNE_LONGE.cor} sombra={CARNE_LONGE.sombra} luz={60} brilho={null} linha={CARNE_LONGE.linha} sw={4}>
        {/* manchas pintadas grandes */}
        {[[300, 200, 160, 60], [900, 160, 220, 70], [1500, 260, 180, 60], [700, 470, 200, 50], [1300, 640, 240, 40]].map(([x, y, rx, ry], i) => (
          <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill={CARNE_LONGE.mancha} opacity={0.55} transform={`rotate(${-8 + i * 5} ${x} ${y})`} />
        ))}
        {VEIAS.map((d, i) => <path key={"v" + i} d={d} fill="none" stroke="#6e2a40" strokeWidth={i % 3 === 0 ? 5 : 3} opacity={0.45} strokeLinecap="round" />)}
        {POROS.map(([x, y, r], i) => <ellipse key={"p" + i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#6e2a40" opacity={0.35} />)}
      </Massa>
      {/* arcos do teto lá atrás */}
      <Prega p={[[-120, 360], [260, 10], [1660, 10], [2040, 360]]} w={78} pal={CARNE_LONGE} a={a} seed={11} manchas={4} molhado={0.6} vive={0.3} />
      <Prega p={[[80, 300], [420, 90], [1500, 90], [1840, 300]]} w={46} pal={CARNE_LONGE} a={a} seed={12} manchas={2} molhado={0.5} vive={0.3} />
      {/* rugas */}
      {ramos.map((p, i) => <Prega key={"r" + i} p={p} w={26} pal={CARNE_FUNDO} a={a} seed={30 + i} manchas={0} molhado={0.7} vive={0} />)}
      {rugas.map((r, i) => (
        <Prega key={i} p={r.p} w={r.w} pal={CARNE_FUNDO} a={a} seed={20 + i} rim={0.12 + i * 0.12} manchas={4} pingos={r.pg} compPingo={90} vive={0.5} />
      ))}
      <path d={`M${X0} -300 L${X1} -300 L${X1} 300 C1700 60 220 60 ${X0} 300 Z`} fill="#3a0d1f" opacity={0.35} />
      {/* luz do lago subindo pela parede e luz-chave de cima/esquerda */}
      <rect x={X0} y={300} width={X1 - X0} height={nivel - 280} fill={`url(#${id}v)`} />
      <ellipse cx={380} cy={120} rx={900} ry={520} fill={`url(#${id}l)`} />
      {/* margem molhada (encontro com o lago) */}
      <path d={`${linhaPor(Array.from({ length: 27 }, (_, i) => [X0 + i * 102, nivel - 26 + 8 * Math.sin(i * 1.7)] as Pt))} L${X1} ${nivel + 30} L${X0} ${nivel + 30} Z`} fill="#5b1c33" opacity={0.85} />
      {Array.from({ length: 16 }, (_, i) => {
        const x = X0 + 80 + i * 165 + 30 * Math.sin(i * 2.3);
        return <path key={i} d={`M${x} ${nivel - 12} q${18} ${-5} ${36} 0`} stroke={C.acidoB} strokeWidth={3} fill="none" opacity={0.55 + 0.3 * Math.sin(a * 2 + i)} strokeLinecap="round" />;
      })}
    </g>
  );
};

/* ================================================================== MEIO */
const PAREDE_E: Pt[] = [[X0, Y0], [300, Y0], [260, 60], [185, 200], [235, 340], [175, 480], [245, 620], [205, 760], [262, 900], [300, Y1], [X0, Y1]];
const PAREDE_D: Pt[] = [[X1, Y0], [1600, Y0], [1680, 90], [1765, 235], [1705, 380], [1790, 520], [1725, 660], [1795, 820], [1745, 960], [1700, Y1], [X1, Y1]];
const ARCO_TETO: Pt[] = [[120, 300], [420, 30], [1420, 10], [1820, 250]];

/** Paredes laterais com pregas, arco do teto, esôfago, piloro e torneiras.
 *  `jorro` = número (todas) ou lista por torneira (EST.torneiras). `abre` = esôfago, `piloro` = abertura da saída. */
export const EstomagoMeio: React.FC<{ a: number; abre?: number; piloro?: number; jorro?: number | number[]; nivel?: number; torneiras?: boolean }> = ({
  a, abre = 0, piloro = 0.25, jorro = 0, nivel = EST.lago, torneiras = true,
}) => {
  const ys = [10, 140, 270, 400, 530, 660, 790];
  const xE = [280, 225, 225, 205, 230, 225, 250];
  const xD = [1660, 1735, 1745, 1745, 1765, 1765, 1780];
  const jr = (i: number) => (Array.isArray(jorro) ? jorro[i] ?? 0 : jorro);
  return (
    <g>
      {/* parede esquerda */}
      <Massa d={curvaPor(PAREDE_E)} cor={C.carne} sombra={C.carneS} luz={34} brilho={null}>
        <ellipse cx={60} cy={300} rx={120} ry={300} fill={C.carneB} opacity={0.18} />
      </Massa>
      {ys.map((y, i) => {
        const ab = (y - 470) * 0.95;
        return <Prega key={"e" + i} p={[[X0, y + 30 + ab], [-80, y + ab * 0.5 - 30], [120, y - 20 + ab * 0.12], [xE[i] + 22, y + 52]]} w={(118 - i * 5) * (1 + Math.abs(ab) / 900)} a={a} seed={40 + i}
          rim={c01((y - 250) / 480) * 0.95} pingos={i % 2 === 0 ? [0.55, 0.85] : [0.72]} compPingo={70 + i * 6} />;
      })}
      {/* parede direita */}
      <Massa d={curvaPor(PAREDE_D)} cor={C.carne} sombra={C.carneS} luz={34} brilho={null} />
      {ys.map((y, i) => {
        if (i >= 5) return null;
        const ab = (y - 470) * 0.95;
        return <Prega key={"d" + i} p={[[xD[i] - 22, y + 52], [1820, y - 20 + ab * 0.12], [2020, y + ab * 0.5 - 30], [X1, y + 30 + ab]]} w={(118 - i * 5) * (1 + Math.abs(ab) / 900)} a={a} seed={60 + i}
          rim={c01((y - 250) / 480) * 0.95} pingos={i % 2 === 1 ? [0.2] : [0.15, 0.4]} compPingo={70 + i * 6} />;
      })}
      <Prega p={[[1790, 860], [1900, 900], [2050, 960], [X1, 1000]]} w={90} a={a} seed={69} rim={0.9} />
      <Piloro a={a} x={EST.piloro.x} y={EST.piloro.y} abre={piloro} />
      {/* arco do teto (de onde pendem as torneiras de cima) */}
      <Prega p={ARCO_TETO} w={128} a={a} seed={77} rim={0.05} manchas={5} pingos={[0.3, 0.46, 0.64, 0.8]} compPingo={140} />
      <Prega p={[[300, 170], [520, 20], [1320, 0], [1640, 140]]} w={44} a={a} seed={78} manchas={2} vive={0.3} />
      <Esofago a={a} abre={abre} />
      {torneiras && EST.torneiras.map((t, i) => <Torneira key={i} a={a} x={t.x} y={t.y} ang={t.ang} jorro={jr(i)} nivel={nivel} seed={i + 1} />)}
    </g>
  );
};

/** PILORO (saída para o intestino): anel muscular grosso com túnel escuro. `abre` 0…1. */
export const Piloro: React.FC<{ a: number; x?: number; y?: number; abre?: number; s?: number }> = ({ a, x = EST.piloro.x, y = EST.piloro.y, abre = 0.25, s = 1 }) => {
  const rx = 34 + 46 * abre, ry = 44 + 56 * abre;
  const pulso = 1 + 0.03 * Math.sin(a * 2.1);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * pulso})`}>
      <Massa d="M-130 0 A130 150 0 1 1 130 0 A130 150 0 1 1 -130 0 Z" cor={C.carne} sombra={C.carneS} luz={22} brilho={[-60, -90, 40, 20, -30]} corBrilho={C.carneB} opBrilho={0.7}>
        {Array.from({ length: 12 }, (_, i) => {
          const g = (i / 12) * Math.PI * 2;
          return <Risco key={i} d={`M${Math.cos(g) * (rx + 14)} ${Math.sin(g) * (ry + 14)} Q${Math.cos(g + 0.15) * 95} ${Math.sin(g + 0.15) * 112} ${Math.cos(g + 0.05) * 124} ${Math.sin(g + 0.05) * 144}`} cor={C.carneS} sw={5} op={0.6} />;
        })}
      </Massa>
      <ellipse cx={0} cy={0} rx={rx + 16} ry={ry + 16} fill={C.carneS} stroke={C.linha} strokeWidth={4} />
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="#2a0a16" stroke={C.linha} strokeWidth={4} />
      {[0.72, 0.48, 0.28].map((k, i) => <ellipse key={i} cx={6 * (1 - k)} cy={4 * (1 - k)} rx={rx * k} ry={ry * k} fill="none" stroke="#6a2038" strokeWidth={4} opacity={0.8} />)}
      <ellipse cx={-rx * 0.35} cy={-ry * 0.45} rx={rx * 0.25} ry={ry * 0.12} fill="#fff" opacity={0.25} transform={`rotate(-30 ${-rx * 0.35} ${-ry * 0.45})`} />
    </g>
  );
};

/** ESÔFAGO: tubo de carne com anéis (peristalse) descendo do teto; boca com esfíncter. `abre` 0 fechado … 1 aberto.
 *  Origem = centro da boca; o tubo sobe na direção −y local (girado por `rot`). Visto um pouco de baixo. */
export const Esofago: React.FC<{ a: number; abre?: number; x?: number; y?: number; rot?: number; s?: number }> = ({
  a, abre = 0, x = EST.esofago.x, y = EST.esofago.y, rot = EST.esofago.rot, s = 0.8,
}) => {
  const ab = c01(abre);
  const labio = curvaPor(Array.from({ length: 36 }, (_, i) => { const g = (i / 36) * Math.PI * 2, k = 1 + 0.035 * Math.sin(g * 9 + 0.5) * (1 - ab * 0.6); return [Math.cos(g) * 150 * k, Math.sin(g) * 60 * k] as Pt; }));
  const per = (a * 70) % 130;
  const vinco = Array.from({ length: 11 }, (_, i) => -40 - i * 130 + per).filter((v) => v < -50 && v > -1400);
  const larg = (yy: number) => 96 + c01((yy + 260) / 230) * 40 + vinco.reduce((m, r) => m + c01((-r - 50) / 90) * (12 * Math.exp(-Math.pow((yy - (r - 65)) / 34, 2)) - 10 * Math.exp(-Math.pow((yy - r) / 14, 2))), 0)
    + 18 * ab * Math.exp(-Math.pow((yy + 380 - ((a * 300) % 700)) / 90, 2));
  const ys = Array.from({ length: 54 }, (_, i) => -1300 + i * 24.5);
  const contorno = curvaPor([...ys.map((yy) => [-larg(yy), yy] as Pt), ...ys.slice().reverse().map((yy) => [larg(yy), yy] as Pt)], true);
  const hx = 30 + 92 * ab, hy = 7 + 36 * ab;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${s})`}>
      <Massa d={contorno} cor={C.carne} sombra={C.carneS} luz={24} brilho={null}>
        <rect x={-70} y={-1300} width={26} height={1240} rx={13} fill={C.carneB} opacity={0.45} />
        {vinco.map((r, i) => {
          const w = larg(r) + 10;
          return (
            <g key={i} opacity={c01((-r - 50) / 90)}>
              <path d={`M${-w} ${r} Q0 ${r - 34} ${w} ${r}`} fill="none" stroke={C.carneS} strokeWidth={9} opacity={0.9} />
              <path d={`M${-w * 0.75} ${r - 52} Q${-w * 0.2} ${r - 74} ${w * 0.2} ${r - 76}`} fill="none" stroke={C.carneB} strokeWidth={6} opacity={0.6} strokeLinecap="round" />
              <ellipse cx={-w * 0.55} cy={r - 58} rx={9} ry={5} fill="#fff" opacity={0.8} />
            </g>
          );
        })}
      </Massa>
      {vinco.map((r, i) => <Risco key={i} d={`M${-larg(r) - 6} ${r} Q${-larg(r) + 8} ${r - 6} ${-larg(r) + 16} ${r - 14}`} sw={4} op={c01((-r - 50) / 90)} />)}
      {/* lábio do esfíncter: espessura embaixo + anel */}
      <path d={labio} transform="translate(0 18)" fill={C.carneS} stroke={C.linha} strokeWidth={5} />
      <Massa d={labio} cor={C.carne} sombra={C.carneS} luz={10} brilho={[-80, -30, 36, 10, -8]} corBrilho={C.carneB} opBrilho={0.8}>
        <ellipse cx={0} cy={2} rx={hx + 34} ry={hy + 18} fill={C.carneS} />
        {Array.from({ length: 16 }, (_, i) => {
          const g = (i / 16) * Math.PI * 2;
          return <path key={i} d={`M${f1(Math.cos(g) * (hx + 6))} ${f1(Math.sin(g) * (hy + 4))} Q${f1(Math.cos(g + 0.2) * (hx + 60))} ${f1(Math.sin(g + 0.2) * (hy + 26))} ${f1(Math.cos(g + 0.1) * 140)} ${f1(Math.sin(g + 0.1) * 55)}`} fill="none" stroke={C.carneS} strokeWidth={4.5} opacity={0.75 - ab * 0.35} />;
        })}
      </Massa>
      {/* abertura */}
      <ellipse cx={0} cy={2} rx={hx} ry={hy} fill="#2a0a16" stroke={C.linha} strokeWidth={4.5} />
      {ab > 0.2 && [0.7, 0.45, 0.24].map((k, i) => <ellipse key={i} cx={0} cy={2 - hy * (1 - k) * 0.9} rx={hx * k} ry={hy * k} fill="none" stroke="#6a2038" strokeWidth={5 - i} opacity={ab} />)}
      <Gotejo x={70} y={56} a={a} seed={5} comp={130} per={2.6} />
      <Gotejo x={-96} y={48} a={a} seed={8} comp={110} per={3.4} />
    </g>
  );
};

/** TORNEIRA/glândula: bico de carne com registro (volante vermelho). `jorro` 0…1 abre e solta o jato curvo de ácido
 *  (coordenadas de mundo; o jato cai até `nivel`). */
export const Torneira: React.FC<{ a: number; x: number; y: number; ang?: number; jorro?: number; nivel?: number; s?: number; seed?: number }> = ({
  a, x, y, ang = 0, jorro = 0, nivel = EST.lago, s = 1, seed = 1,
}) => {
  const j = c01(jorro);
  const rad = (ang * Math.PI) / 180, ca = Math.cos(rad), sa = Math.sin(rad);
  const tip: Pt = [x + ca * 122 * s, y + sa * 122 * s];
  // jato (parábola em coordenadas de mundo)
  const v = (360 + 560 * j) * s, g = 1500;
  const pts: Pt[] = [];
  let T = 0;
  for (let i = 0; i <= 40; i++) {
    const t = i * 0.02;
    const p: Pt = [tip[0] + ca * v * t, tip[1] + sa * v * t + 0.5 * g * t * t];
    pts.push(p); T = t;
    if (p[1] > nivel + 10) break;
  }
  const larg = (7 + 17 * j) * s;
  const fim = pts[pts.length - 1];
  const pos = (t: number): Pt => [tip[0] + ca * v * t, tip[1] + sa * v * t + 0.5 * g * t * t];
  const tng = (t: number): Pt => { const dx = ca * v, dy = sa * v + g * t, l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  // filete contínuo (afina e ondula) até ~70% do caminho; depois quebra em gotas
  const Tq = T * 0.7, N = 18, Lb: Pt[] = [], Rb: Pt[] = [], Hb: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const t = (Tq * i) / N, c = pos(t), tg = tng(t), nx = -tg[1], ny = tg[0];
    const w = (larg / 2) * (1 - 0.5 * (i / N)) * (1 + 0.2 * Math.sin(t * 40 - a * 22 + seed)), wob = larg * 0.16 * Math.sin(t * 26 - a * 17 + seed);
    Lb.push([c[0] + nx * (w + wob), c[1] + ny * (w + wob)]);
    Rb.push([c[0] - nx * (w - wob), c[1] - ny * (w - wob)]);
    Hb.push([c[0] + nx * (w * 0.45 + wob), c[1] + ny * (w * 0.45 + wob)]);
  }
  const dFilete = curvaPor([...Lb, ...Rb.slice().reverse()], true);
  const gotas = Array.from({ length: 8 }, (_, i) => {
    const q = (a * 2.6 + i / 8 + seed * 0.21) % 1, t = lerp(T * 0.6, T, q), c = pos(t), tg = tng(t);
    const off = Math.sin(i * 2.3 + seed) * larg * 0.7 * (0.3 + q);
    return { p: [c[0] - tg[1] * off, c[1] + tg[0] * off] as Pt, r: (larg * 0.34 + 2) * (1 - q * 0.35) };
  });
  const spray = Array.from({ length: 5 }, (_, i) => {
    const q = (a * 3.1 + i / 5 + seed * 0.37) % 1, t = T * (0.1 + 0.5 * ((i * 0.37) % 1)), c = pos(t), tg = tng(t), lado = i % 2 ? 1 : -1;
    return { p: [c[0] - tg[1] * lado * (larg * 0.6 + q * 40), c[1] + tg[0] * lado * (larg * 0.6 + q * 40) + q * q * 30] as Pt, r: 3.2 * (1 - q * 0.5), op: 1 - q };
  });
  const roda = j * 300;
  return (
    <g>
      {j > 0.04 && (
        <g>
          <path d={dFilete} fill={C.acidoBrilho} stroke={C.acidoBrilho} strokeWidth={larg * 0.8} opacity={0.55} filter="url(#glowP)" />
          <path d={dFilete} fill={C.acido} stroke={C.linha} strokeWidth={3.2} strokeLinejoin="round" />
          <path d={linhaPor(Hb.slice(1, -3))} stroke={C.acidoB} strokeWidth={Math.max(2, larg * 0.22)} fill="none" strokeLinecap="round" />
          {gotas.map((o, i) => <circle key={i} cx={f1(o.p[0])} cy={f1(o.p[1])} r={f1(o.r)} fill={C.acido} stroke={C.linha} strokeWidth={2.5} />)}
          {gotas.map((o, i) => <circle key={"b" + i} cx={f1(o.p[0] - o.r * 0.3)} cy={f1(o.p[1] - o.r * 0.35)} r={f1(o.r * 0.32)} fill="#fff" />)}
          {spray.map((o, i) => <circle key={"s" + i} cx={f1(o.p[0])} cy={f1(o.p[1])} r={f1(o.r)} fill={C.acidoB} stroke={C.linha} strokeWidth={1.6} opacity={o.op} />)}
          {/* espirro onde cai */}
          {[0, 1].map((k) => {
            const q = (a * 2.4 + k * 0.5) % 1;
            return <ellipse key={k} cx={fim[0]} cy={nivel + 8} rx={(20 + 70 * q) * (0.5 + j)} ry={(5 + 14 * q) * (0.5 + j)} fill="none" stroke={C.acidoB} strokeWidth={4 * (1 - q)} opacity={1 - q} />;
          })}
          {[-1, 0, 1].map((k) => {
            const q = (a * 3 + k * 0.33 + 1) % 1;
            return <circle key={"s" + k} cx={fim[0] + k * 40 * q} cy={nivel - 60 * Math.sin(q * Math.PI) * j} r={6 * (1 - q * 0.5)} fill={C.acidoB} stroke={C.linha} strokeWidth={2} opacity={1 - q * 0.6} />;
          })}
        </g>
      )}
      {j <= 0.04 && <Gotejo x={tip[0]} y={tip[1] + 6} a={a} seed={seed * 3} comp={70} per={2.4} cor={C.acido} />}
      <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${ang}) scale(${s})`}>
        {/* bico (glândula) saindo da parede */}
        <Massa d="M-24 -66 C20 -68 52 -48 70 -30 C84 -18 98 -16 112 -18 L114 18 C98 16 84 18 70 30 C52 48 20 68 -24 66 C-34 30 -34 -30 -24 -66 Z" cor={C.carne} sombra={C.carneS} luz={13} brilho={[22, -36, 26, 9, 18]} corBrilho={C.carneB} opBrilho={0.85}>
          <path d="M30 -60 Q46 0 30 60" stroke={C.carneS} strokeWidth={8} fill="none" opacity={0.75} />
          <path d="M74 -26 Q82 0 74 26" stroke={C.carneS} strokeWidth={6} fill="none" opacity={0.7} />
          <ellipse cx={8} cy={20} rx={9} ry={6} fill={C.carneS} opacity={0.5} />
          <ellipse cx={-2} cy={-30} rx={5} ry={4} fill={C.carneS} opacity={0.5} />
        </Massa>
        {/* lábio/esfíncter da ponta */}
        <Massa d="M108 -30 C128 -30 134 -14 134 0 C134 14 128 30 108 30 C100 18 100 -18 108 -30 Z" cor={C.carneS} sombra="#93344a" luz={5} brilho={null} />
        <ellipse cx={124} cy={0} rx={3 + 5 * j} ry={4 + 16 * j} fill={j > 0.04 ? C.acido : "#3a0d1f"} stroke={C.linha} strokeWidth={3} />
        {j > 0.04 && <ellipse cx={124} cy={0} rx={6 + 8 * j} ry={8 + 20 * j} fill={C.acidoBrilho} opacity={0.6 * j} filter="url(#glowP)" />}
        {/* registro: volante vermelho */}
        <path d="M40 -52 L40 -76" stroke={C.linha} strokeWidth={11} strokeLinecap="round" />
        <path d="M40 -52 L40 -76" stroke={C.metal} strokeWidth={5} strokeLinecap="round" />
        <g transform={`translate(40 -82) scale(1 0.45) rotate(${roda})`}>
          <circle r={24} fill="none" stroke={C.linha} strokeWidth={14} />
          <circle r={24} fill="none" stroke={C.verm} strokeWidth={7} />
          {[0, 60, 120].map((g) => <path key={g} d="M-22 0 L22 0" transform={`rotate(${g})`} stroke={C.linha} strokeWidth={6} />)}
          <circle r={7} fill={C.verm} stroke={C.linha} strokeWidth={3} />
        </g>
        
      </g>
    </g>
  );
};

/* ================================================================== LAGO */
export type Splash = { x: number; t: number; prof?: number; forca?: number };
export type Reflexo = { x0: number; x1: number; cor?: string };
export const REFLEXOS_PADRAO: Reflexo[] = [
  { x0: X0, x1: 250, cor: "#c24f6a" }, { x0: 1720, x1: X1, cor: "#c24f6a" },
  { x0: 1252, x1: 1274, cor: "#4f5d6c" }, { x0: 1442, x1: 1464, cor: "#4f5d6c" }, { x0: 1632, x1: 1654, cor: "#4f5d6c" }, { x0: 1738, x1: 1760, cor: "#4f5d6c" },
  { x0: 1170, x1: 1236, cor: "#4f5d6c" },
];

/**
 * LAGO DE ÁCIDO (emissivo). `nivel` = y da superfície (padrão 820). `agitacao` 0 calmo … 1 fervendo
 * (ondas, ritmo de bolhas e vapor). `splash` = [{x, t (s), prof?, forca?}] gera coroa + ondas concêntricas que correm
 * pela superfície a partir de x no instante t. `ondaEm(x)` (exportada) dá o y da superfície para boiar coisas.
 */
export const LagoAcido: React.FC<{
  a: number; nivel?: number; agitacao?: number; splash?: Splash[]; x0?: number; x1?: number; fundo?: number;
  reflexos?: Reflexo[]; bolhas?: boolean; vapor?: boolean; brilho?: number;
}> = ({ a, nivel = EST.lago, agitacao = 0.35, splash = [], x0 = X0, x1 = X1, fundo = Y1, reflexos = REFLEXOS_PADRAO, bolhas = true, vapor = true, brilho = 1 }) => {
  const id = useUid("lg");
  const ag = c01(agitacao);
  const surf = (x: number) => ondaEm(x, a, nivel, ag, splash);
  const n = Math.ceil((x1 - x0) / 36);
  const sup: Pt[] = Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (i * (x1 - x0)) / n; return [x, surf(x)]; });
  const dSup = linhaPor(sup);
  const fecha = ` L${x1} ${fundo} L${x0} ${fundo} Z`;
  const bandas: [number, string][] = [[20, C.acido], [80, "#97e534"], [165, "#86d62e"], [280, "#74c428"], [420, "#64b022"]];
  const banda = (off: number, k: number) => {
    const pts: Pt[] = Array.from({ length: Math.ceil(n / 2) + 1 }, (_, i) => {
      const x = x0 + (i * (x1 - x0)) / Math.ceil(n / 2);
      return [x, nivel + off + (5 + off * 0.03) * Math.sin(x * 0.006 + a * (0.8 + k * 0.15) + k * 2.1) + (surf(x) - nivel) * Math.exp(-off / 120)];
    });
    return linhaPor(pts) + fecha;
  };
  const rnd = seededList(91, 200);
  return (
    <g>
      <defs>
        <radialGradient id={id + "g"} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={C.acidoBrilho} stopOpacity={0.55 * brilho} />
          <stop offset="0.55" stopColor={C.acidoBrilho} stopOpacity={0.16 * brilho} />
          <stop offset="1" stopColor={C.acidoBrilho} stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* luz verde que o lago joga nas paredes */}
      <ellipse cx={(x0 + x1) / 2} cy={nivel} rx={(x1 - x0) * 0.62} ry={560} fill={`url(#${id}g)`} />
      {/* vapor atrás da superfície */}
      {vapor && <Vapor a={a} surf={surf} ag={ag} xs={[-120, 120, 380, 620, 860, 1060, 1250, 1460, 1700, 1960, 2160]} />}
      {/* corpo do lago em faixas chapadas */}
      <path d={dSup + fecha} fill={C.acidoBrilho} />
      {bandas.map(([off, cor], k) => <path key={k} d={banda(off, k)} fill={cor} />)}
      {/* reflexos quebrados */}
      {reflexos.map((r, i) => {
        const cx = (r.x0 + r.x1) / 2, hw = (r.x1 - r.x0) / 2;
        return (
          <g key={i} opacity={0.42}>
            {Array.from({ length: 7 }, (_, k) => {
              const y = surf(cx) + 16 + k * 15, w = hw * (1 - k * 0.09) + 6, dx = 9 * Math.sin(a * 2.6 + k * 1.3 + i);
              return <path key={k} d={`M${f1(cx - w + dx)} ${f1(y)} L${f1(cx + w + dx)} ${f1(y)}`} stroke={r.cor ?? "#c24f6a"} strokeWidth={Math.max(3, 9 - k)} strokeLinecap="round" opacity={1 - k / 8} />;
            })}
          </g>
        );
      })}
      {/* marcas de onda (claras nas cristas, escuras nos vales) */}
      {[34, 92, 170, 270, 390].map((off, row) => {
        const cnt = [22, 18, 15, 12, 10][row], L = 26 + off * 0.28, W = x1 - x0;
        return Array.from({ length: cnt }, (_, i) => {
          const dir = row % 2 ? 1 : -1;
          const x = x0 + ((((i + rnd[row * 30 + i] * 0.8) / cnt) * W + a * (14 + off * 0.06) * dir) % W + W) % W;
          const y = surf(x) - nivel + nivel + off + 5 * Math.sin(a * 2 + i * 1.7) - (surf(x) - nivel) * (1 - Math.exp(-off / 120));
          const escura = i % 3 === 2;
          return <path key={row * 40 + i} d={`M${f1(x - L / 2)} ${f1(y)} Q${f1(x)} ${f1(y - L * (escura ? -0.1 : 0.13))} ${f1(x + L / 2)} ${f1(y)}`} fill="none"
            stroke={escura ? C.acidoS : C.acidoB} strokeWidth={2.5 + off * 0.012} strokeLinecap="round" opacity={escura ? 0.45 : 0.85} />;
        });
      })}
      {/* espuma na margem (junto às paredes e postes) */}
      {ESPUMA.map(([x, r0], i) => {
        const y = surf(x) + 4, r = r0 * (1 + 0.12 * Math.sin(a * 2 + i));
        return <g key={"e" + i}><ellipse cx={f1(x)} cy={f1(y)} rx={f1(r * 1.6)} ry={f1(r * 0.55)} fill="#eaffb0" stroke={C.acidoS} strokeWidth={2.5} /><ellipse cx={f1(x - r * 0.4)} cy={f1(y - r * 0.15)} rx={f1(r * 0.5)} ry={f1(r * 0.18)} fill="#fff" opacity={0.8} /></g>;
      })}
      {/* ondas concêntricas dos splashes */}
      {splash.map((sp, i) => <OndasSplash key={i} a={a} sp={sp} nivel={nivel} />)}
      {bolhas && <Bolhas a={a} surf={surf} ag={ag} nivel={nivel} />}
      {/* borda da superfície: brilho, faixa clara, linha */}
      <path d={dSup} stroke={C.acidoBrilho} strokeWidth={16} fill="none" opacity={0.9 * brilho} filter="url(#glow)" />
      <path d={dSup} stroke="#f4ffd2" strokeWidth={7} fill="none" transform="translate(0 6)" opacity={0.9} />
      <path d={dSup} stroke={C.linha} strokeWidth={4.5} fill="none" />
    </g>
  );
};

const ESPUMA: [number, number][] = [[150, 16], [196, 11], [232, 14], [268, 9], [1240, 9], [1286, 7], [1446, 10], [1478, 7], [1636, 9], [1668, 8], [1720, 14], [1760, 10], [1800, 15], [1850, 11]];

/** y da superfície do lago em x (para boiar objetos/personagens no ritmo das ondas) */
export const ondaEm = (x: number, a: number, nivel = EST.lago, agitacao = 0.35, splash: Splash[] = []) => {
  const amp = 3 + 13 * agitacao;
  let y = nivel + amp * (0.55 * Math.sin(x * 0.011 + a * 1.7) + 0.3 * Math.sin(x * 0.029 - a * 2.6 + 1.3) + 0.4 * Math.sin(x * 0.0047 + a * 0.8));
  for (const sp of splash) {
    const e = a - sp.t, F = sp.forca ?? 1;
    if (e < 0 || e > 3.2) continue;
    const d = Math.abs(x - sp.x), fr = 60 + e * 430;
    y += -24 * F * Math.cos((d - fr) / 36) * Math.exp(-Math.pow((d - fr) / 130, 2)) * Math.exp(-e * 1.1);
    if (e < 0.4) y += 34 * F * (1 - e / 0.4) * Math.exp(-(d * d) / 9000);
  }
  return y;
};

const OndasSplash: React.FC<{ a: number; sp: Splash; nivel: number }> = ({ a, sp, nivel }) => {
  const e = a - sp.t, F = sp.forca ?? 1, prof = sp.prof ?? 24;
  if (e < 0 || e > 3) return null;
  const cy = nivel + prof;
  return (
    <g>
      {[0, 0.22, 0.44, 0.7].map((d, k) => {
        const q = e - d;
        if (q <= 0) return null;
        const r = (50 + q * 360) * F;
        return <ellipse key={k} cx={sp.x} cy={cy} rx={f1(r)} ry={f1(r * 0.16)} fill="none" stroke={C.acidoB} strokeWidth={f1(Math.max(1, 8 * (1 - q / 3)))} opacity={c01(1 - q / 2.6)} />;
      })}
      {e < 0.9 && Array.from({ length: 9 }, (_, i) => {
        const th = Math.PI * (0.12 + (0.76 * i) / 8), vv = (380 + (i % 3) * 90) * F;
        const x = sp.x + Math.cos(th) * vv * e * 0.9 * (i % 2 ? 1 : -1) * 0.8;
        const y = cy - Math.sin(th) * vv * e + 0.5 * 1800 * e * e;
        if (y > cy + 10) return null;
        const r = (10 - i % 3 * 2) * F * (1 - e * 0.5);
        return <g key={"c" + i}><circle cx={f1(x)} cy={f1(y)} r={f1(r)} fill={C.acido} stroke={C.linha} strokeWidth={2.5} /><circle cx={f1(x - r * 0.3)} cy={f1(y - r * 0.35)} r={f1(r * 0.3)} fill="#fff" /></g>;
      })}
    </g>
  );
};

/** bolhas: sobem, viram cúpula na superfície, estouram com respingos */
const Bolhas: React.FC<{ a: number; surf: (x: number) => number; ag: number; nivel: number }> = ({ a, surf, ag, nivel }) => {
  const r = seededList(57, 90);
  const linhas = [18, 60, 130, 230];
  return (
    <g>
      {Array.from({ length: 18 }, (_, i) => {
        const x = 120 + r[i] * 1560 + (i % 3) * 40;
        const off = linhas[i % 4], sc = 0.65 + off / 260;
        const vel = (0.32 + r[i + 20] * 0.25) * (0.55 + 0.9 * ag);
        const p = (a * vel + r[i + 40]) % 1;
        const ys = surf(x) + off - (surf(x) - nivel) * (1 - Math.exp(-off / 120));
        if (p < 0.55) {
          const q = p / 0.55;
          const rr = (3 + 3 * q) * sc;
          return <circle key={i} cx={f1(x + 5 * Math.sin(q * 9 + i))} cy={f1(ys + (1 - q) * 70 * sc)} r={f1(rr)} fill="none" stroke={C.acidoB} strokeWidth={2.2} opacity={0.4 + 0.5 * q} />;
        }
        if (p < 0.86) {
          const q = (p - 0.55) / 0.31, R = sc * (7 + 17 * Math.sqrt(q));
          return (
            <g key={i}>
              <ellipse cx={x} cy={ys + 2} rx={R * 1.5} ry={R * 0.32} fill="none" stroke={C.acidoB} strokeWidth={2.5} opacity={0.8} />
              <path d={`M${f1(x - R)} ${f1(ys)} A${f1(R)} ${f1(R * 0.95)} 0 0 1 ${f1(x + R)} ${f1(ys)} Z`} fill={C.acido} stroke={C.linha} strokeWidth={2.8 * sc} strokeLinejoin="round" />
              <path d={`M${f1(x - R * 0.62)} ${f1(ys - R * 0.4)} A${f1(R * 0.7)} ${f1(R * 0.7)} 0 0 1 ${f1(x - R * 0.1)} ${f1(ys - R * 0.8)}`} fill="none" stroke="#fff" strokeWidth={2.6 * sc} strokeLinecap="round" />
            </g>
          );
        }
        const q = (p - 0.86) / 0.14, R = sc * 24;
        return (
          <g key={i} opacity={1 - q * 0.8}>
            <ellipse cx={x} cy={ys} rx={f1(R * (0.9 + 1.6 * q))} ry={f1(R * 0.3 * (1 + q))} fill="none" stroke={C.acidoB} strokeWidth={3} />
            {Array.from({ length: 5 }, (_, k) => {
              const th = Math.PI * (0.15 + 0.175 * k), d = R * (0.6 + 2.2 * q);
              return <circle key={k} cx={f1(x + Math.cos(th) * d * (k % 2 ? 1 : -1) * 0.9)} cy={f1(ys - Math.sin(th) * d * 1.1 + q * q * 30)} r={f1(3.4 * sc * (1 - 0.4 * q))} fill={C.acidoB} stroke={C.linha} strokeWidth={1.6} />;
            })}
            {Array.from({ length: 4 }, (_, k) => {
              const th = -Math.PI * (0.2 + 0.2 * k);
              return <Risco key={"l" + k} d={`M${f1(x + Math.cos(th) * R * 1.1)} ${f1(ys + Math.sin(th) * R * 1.1)} L${f1(x + Math.cos(th) * R * (1.5 + q))} ${f1(ys + Math.sin(th) * R * (1.5 + q))}`} sw={2.4} cor={C.acidoB} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

/** vapor verde subindo em espiral */
const Vapor: React.FC<{ a: number; surf: (x: number) => number; ag: number; xs: number[] }> = ({ a, surf, ag, xs }) => (
  <g>
    {xs.map((x0, c) => {
      const seed = c * 0.37;
      const pts: Pt[] = [];
      const puffs = Array.from({ length: 6 }, (_, i) => {
        const q = (a * 0.2 * (0.8 + 0.5 * ag) + i / 6 + seed) % 1;
        const x = x0 + Math.sin(q * 7 + c * 3 + a * 0.6) * (16 + q * 70);
        const y = surf(x0) - 10 - q * 360;
        pts.push([x, y]);
        return { x, y, r: 10 + q * 36, op: (1 - q) * Math.sin(q * Math.PI) * (0.12 + 0.18 * ag), q };
      });
      pts.sort((p, q) => q[1] - p[1]);
      return (
        <g key={c}>
          {puffs.map((p, i) => <circle key={i} cx={f1(p.x)} cy={f1(p.y)} r={f1(p.r)} fill="#d9ff86" opacity={f1(p.op)} />)}
          <path d={linhaPor(pts.slice(0, 4))} fill="none" stroke={C.acidoB} strokeWidth={3} opacity={0.15 + 0.2 * ag} strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

/* ================================================================== PLATAFORMA */
/** Ponta (bola) da alavanca em coordenadas de mundo — para a mão do Bucho segurar. */
export const alavancaPonta = (alavanca: number): Pt => {
  const g = (lerp(4, -32, c01(alavanca)) * Math.PI) / 180, [px, py] = EST.painel.pivo;
  return [px + Math.sin(g) * 200, py - Math.cos(g) * 200];
};

/** Andaime de obra: tábuas, escadinha, corrimão, faixa zebrada, cone, placa; inclui Painel e MedidorPH. */
export const Plataforma: React.FC<{ a: number; nivel?: number; alavanca?: number; ph?: number; painel?: boolean; medidor?: boolean }> = ({
  a, nivel = EST.lago, alavanca = 0, ph = 7, painel = true, medidor = true,
}) => {
  const { x0, x1 } = EST.plataforma;
  const postes = [1263, 1453, 1643, 1749];
  const tabuas = Array.from({ length: 8 }, (_, i) => x0 + i * 68);
  const gid = useUid("sub");
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fb84a" stopOpacity={0.95} />
          <stop offset="1" stopColor="#9be04a" stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* andaime: postes e contraventos */}
      {postes.slice(0, -1).map((x, i) => (
        <g key={"x" + i}>
          <Tubo de={[x, 668]} ate={[postes[i + 1], nivel - 34]} r={6} />
          <Tubo de={[x, nivel - 34]} ate={[postes[i + 1], 668]} r={6} />
        </g>
      ))}
      <Tubo de={[x0 + 20, nivel - 40]} ate={[x1 - 20, nivel - 40]} r={7} />
      {postes.map((x, i) => (
        <g key={i}>
          <Tubo de={[x, 640]} ate={[x, nivel + 4]} r={11} />
          <rect x={x - 15} y={nivel + 2} width={30} height={70} fill={`url(#${gid})`} />
          <ellipse cx={x} cy={nivel + 6} rx={30 + 4 * Math.sin(a * 3 + i)} ry={8} fill="none" stroke={C.acidoB} strokeWidth={3.5} />
          {[680, nivel - 40].map((yy, k) => <g key={k}><rect x={x - 15} y={yy - 9} width={30} height={18} rx={4} fill={C.metalS} stroke={C.linha} strokeWidth={3} /><Parafuso x={x} y={yy} r={4} /></g>)}
        </g>
      ))}
      {/* placa pendurada no andaime */}
      <g transform={`translate(1452 ${700}) rotate(${2 * Math.sin(a * 1.3)})`}>
        <path d="M-60 -38 L-40 -8 M60 -38 L40 -8" stroke={C.linha} strokeWidth={3} />
        <rect x={-78} y={-8} width={156} height={66} rx={8} fill={C.amarelo} stroke={C.linha} strokeWidth={4} />
        <rect x={-70} y={0} width={140} height={50} rx={5} fill="none" stroke={C.linha} strokeWidth={2.5} />
        <path d="M-50 40 L-38 14 L-26 40 Z" fill={C.linha} />
        <text x={-34} y={36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={20} fill={C.amarelo}>!</text>
        <text x={18} y={22} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={17} fill={C.linha}>CUIDADO</text>
        <text x={18} y={44} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={22} fill={C.linha}>ÁCIDO!</text>
      </g>
      {/* corrimão (atrás de quem fica no deck) */}
      {[1250, 1450, 1650].map((x) => <Tubo key={x} de={[x, 596]} ate={[x, 446]} r={8} cor={C.amarelo} sombra={C.amareloS} brilho={C.amareloB} />)}
      <Tubo de={[x0 + 6, 452]} ate={[x1 - 10, 452]} r={8} cor={C.amarelo} sombra={C.amareloS} brilho={C.amareloB} />
      <Tubo de={[x0 + 6, 524]} ate={[x1 - 10, 524]} r={6} cor={C.amarelo} sombra={C.amareloS} brilho={C.amareloB} />
      {/* escadinha descendo para o lago */}
      <g>
        <Tubo de={[1182, 470]} ate={[1170, nivel + 50]} r={6} />
        <Tubo de={[1226, 470]} ate={[1214, nivel + 50]} r={6} />
        <path d="M1182 470 Q1182 430 1204 430 Q1226 430 1226 470" fill="none" stroke={C.linha} strokeWidth={20} />
        <path d="M1182 470 Q1182 430 1204 430 Q1226 430 1226 470" fill="none" stroke={C.metal} strokeWidth={10} />
        {Array.from({ length: 7 }, (_, i) => { const y = 560 + i * 42; return y < nivel + 30 ? <Tubo key={i} de={[1178 - i * 1.4, y]} ate={[1222 - i * 1.4, y]} r={4.5} /> : null; })}
      </g>
      {/* tábuas (topo) e frente zebrada */}
      <Massa d={`M${x0} 588 L${x1} 588 L${x1} 624 L${x0} 624 Z`} cor="#d99c5c" sombra="#a86e3a" luz={7} brilho={null}>
        <rect x={x0} y={588} width={x1 - x0} height={8} fill="#f0c48c" opacity={0.7} />
        {tabuas.map((x, i) => (
          <g key={i}>
            <path d={`M${x + 68} 588 L${x + 68} 624`} stroke={C.linha} strokeWidth={2.6} opacity={0.7} />
            <path d={`M${x + 10} ${600 + (i % 3) * 5} q14 -4 30 0 t24 2`} stroke="#a86e3a" strokeWidth={2.2} fill="none" opacity={0.8} />
            <circle cx={x + 8} cy={596} r={2.6} fill={C.linha} />
            <circle cx={x + 8} cy={616} r={2.6} fill={C.linha} />
            <circle cx={x + 60} cy={606} r={2.6} fill={C.linha} />
          </g>
        ))}
      </Massa>
      <Zebra x={x0} y={624} w={x1 - x0} h={30} />
      <rect x={x0 + 10} y={654} width={x1 - x0 - 20} height={12} fill="#3a1020" opacity={0.35} />
      {/* cone e balde (antes do Bucho, no canto esquerdo) */}
      <g transform="translate(1268 606)">
        <path d="M-30 0 L30 0 L32 -6 L-32 -6 Z" fill="#e8601c" stroke={C.linha} strokeWidth={3.5} strokeLinejoin="round" />
        <Massa d="M-22 -6 L-6 -70 L6 -70 L22 -6 Z" cor={C.laranja} sombra="#d4601a" luz={6} brilho={null} sw={3.5}>
          <path d="M-16 -26 L16 -26 L13 -38 L-13 -38 Z M-10 -50 L10 -50 L8 -58 L-8 -58 Z" fill={C.branco} />
        </Massa>
      </g>
      {painel && <Painel a={a} alavanca={alavanca} />}
      {medidor && (
        <g>
          <Tubo de={[1742, 440]} ate={[1742, 340]} r={9} />
          <MedidorPH a={a} ph={ph} />
        </g>
      )}
    </g>
  );
};

/** PAINEL de controle com ALAVANCA (`alavanca` 0 = em cima/fechado … 1 = puxada/ácido liberado). Base no deck. */
export const Painel: React.FC<{ a: number; alavanca?: number; x?: number; y?: number }> = ({ a, alavanca = 0, x = EST.painel.x, y = EST.painel.y }) => {
  const al = c01(alavanca);
  const pv: Pt = [EST.painel.pivo[0] - x, EST.painel.pivo[1] - y];
  const g = (lerp(4, -32, al) * Math.PI) / 180;
  const pt: Pt = [pv[0] + Math.sin(g) * 200, pv[1] - Math.cos(g) * 200];
  const pisca = (f: number, ph: number) => (Math.sin(a * f + ph) > 0 ? 1 : 0.25);
  const onda = Array.from({ length: 16 }, (_, i) => `${-62 + i * 3.6},${-104 + Math.sin(i * 0.9 + a * (6 + al * 10)) * (6 + al * 8)}`).join(" ");
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* corpo */}
      <Massa d="M-86 0 L-86 -138 L-70 -172 L86 -172 L86 0 Z" cor="#7b93b5" sombra="#4f6688" luz={12} brilho={[-40, -150, 40, 8, 0]} corBrilho="#c6d6ee" opBrilho={0.6}>
        <path d="M-86 -138 L86 -138 L86 -172 L-70 -172 Z" fill="#9db2d0" />
        <rect x={-86} y={-20} width={172} height={20} fill="#3e5272" />
      </Massa>
      <Risco d="M-86 -138 L86 -138" sw={3.5} />
      {/* botões no tampo inclinado */}
      {[-44, -20, 4, 28, 52, 70].map((bx, i) => (
        <g key={i}>
          <ellipse cx={bx} cy={-156} rx={8} ry={5} fill={[C.verm, C.amarelo, C.azul, C.acido, C.verm, C.branco][i]} stroke={C.linha} strokeWidth={2.5} />
          <ellipse cx={bx - 2} cy={-158} rx={3} ry={1.6} fill="#fff" opacity={0.8} />
        </g>
      ))}
      {/* telinha com onda */}
      <rect x={-70} y={-128} width={70} height={46} rx={6} fill="#14202c" stroke={C.linha} strokeWidth={4} />
      <polyline points={onda} fill="none" stroke="#7dff6a" strokeWidth={4} opacity={0.5} filter="url(#glowP)" />
      <polyline points={onda} fill="none" stroke="#b6ff9e" strokeWidth={2.4} />
      <rect x={-66} y={-124} width={28} height={8} rx={3} fill="#fff" opacity={0.12} />
      {/* botão de cogumelo */}
      <circle cx={44} cy={-104} r={21} fill="#3a3d46" stroke={C.linha} strokeWidth={3.5} />
      <Massa d="M26 -106 A18 16 0 0 1 62 -106 L62 -102 L26 -102 Z" cor={C.verm} sombra="#b91f2a" luz={4} brilho={[38, -112, 6, 3, 0]} sw={3.5} />
      {/* LEDs piscando */}
      {[C.verm, C.amarelo, C.acido, C.azul].map((c, i) => {
        const on = pisca(3 + i * 1.7 + al * 6, i * 2);
        return (
          <g key={i}>
            {on > 0.5 && <circle cx={-62 + i * 20} cy={-64} r={11} fill={c} opacity={0.55} filter="url(#glowP)" />}
            <circle cx={-62 + i * 20} cy={-64} r={6.5} fill={c} opacity={on} stroke={C.linha} strokeWidth={2.5} />
            <circle cx={-64 + i * 20} cy={-66} r={2} fill="#fff" opacity={on} />
          </g>
        );
      })}
      {/* chaves de alavanquinha */}
      {[0, 1, 2].map((i) => {
        const up = (Math.floor(a * 0.7 + i * 0.5) + i) % 2 === 0;
        return (
          <g key={i} transform={`translate(${20 + i * 22} -64)`}>
            <rect x={-8} y={-10} width={16} height={20} rx={4} fill="#2f3440" stroke={C.linha} strokeWidth={2.5} />
            <path d={`M0 0 L${up ? 0 : 0} ${up ? -14 : 14}`} stroke={C.linha} strokeWidth={6} strokeLinecap="round" />
            <path d={`M0 0 L0 ${up ? -14 : 14}`} stroke={C.metalB} strokeWidth={3} strokeLinecap="round" />
          </g>
        );
      })}
      {/* plaquinha HCl */}
      <rect x={-74} y={-50} width={64} height={28} rx={5} fill={C.branco} stroke={C.linha} strokeWidth={3} />
      <text x={-42} y={-29} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={22} fill={C.linha}>HCl</text>
      {/* grade de ventilação */}
      {[0, 1, 2].map((i) => <rect key={i} x={30} y={-46 + i * 8} width={46} height={4} rx={2} fill="#3e5272" />)}
      <Zebra x={-86} y={-18} w={172} h={18} larg={10} sw={3.5} rx={0} />
      {[[-76, -128], [76, -128], [-76, -28], [76, -28]].map(([px, py], i) => <Parafuso key={i} x={px} y={py} r={5} ang={i * 50} />)}
      {/* ALAVANCA */}
      <g>
        <path d={`M${pv[0] - 40} ${pv[1] - 6} A44 44 0 0 1 ${pv[0] + 30} ${pv[1] - 34}`} fill="none" stroke={C.linha} strokeWidth={16} strokeLinecap="round" />
        <path d={`M${pv[0] - 40} ${pv[1] - 6} A44 44 0 0 1 ${pv[0] + 30} ${pv[1] - 34}`} fill="none" stroke="#2f3440" strokeWidth={9} strokeLinecap="round" />
        <text x={pv[0] + 36} y={pv[1] - 46} fontFamily={FONTE.legenda} fontWeight={800} fontSize={14} fill={C.branco} stroke={C.linha} strokeWidth={4} paintOrder="stroke">0</text>
        <text x={pv[0] - 86} y={pv[1] - 14} fontFamily={FONTE.legenda} fontWeight={800} fontSize={14} fill={C.verm} stroke={C.linha} strokeWidth={4} paintOrder="stroke">MAX</text>
        <Tubo de={pv} ate={pt} r={7} />
        <Massa d={`M${pv[0] - 26} ${pv[1] + 8} A26 26 0 0 1 ${pv[0] + 26} ${pv[1] + 8} Z`} cor={C.metal} sombra={C.metalS} luz={6} brilho={[pv[0] - 8, pv[1] - 8, 8, 4, 0]} sw={4} />
        <Parafuso x={pv[0]} y={pv[1]} r={6} />
        <g transform={`translate(${f1(pt[0])} ${f1(pt[1])})`}>
          <Massa d="M-24 0 A24 24 0 1 1 24 0 A24 24 0 1 1 -24 0 Z" cor={C.verm} sombra="#b91f2a" luz={8} brilho={[-8, -10, 8, 5, -30]} opBrilho={0.85} />
        </g>
      </g>
    </g>
  );
};

/** cor do pH (escala universal 0…14) */
export const corPH = (ph: number) => {
  const cs = ["#e8262b", "#ef4a23", "#f47a20", "#f9a51b", "#fcd116", "#d6dd2a", "#a5cf3a", "#5fbf4a", "#2fae6b", "#1aa39a", "#2a86c8", "#3d63b8", "#5747a6", "#6a3497", "#7b2685"];
  return cs[Math.max(0, Math.min(14, Math.round(ph)))];
};

/** MEDIDOR DE pH analógico: escala 0–14 colorida, ponteiro (`ph`, treme quando cai), visor digital e luz vermelha < 2.
 *  Padrão em EST.ph (centro), raio 110; `s` escala. Para close, use s grande num plano próprio. */
export const MedidorPH: React.FC<{ a: number; ph?: number; x?: number; y?: number; s?: number; treme?: number }> = ({ a, ph = 7, x = EST.ph.x, y = EST.ph.y, s = 1, treme }) => {
  const id = useUid("ph");
  const alarme = ph < 2;
  const tr = treme ?? (alarme ? 1 : 0.15);
  const phV = Math.max(0, Math.min(14, ph + tr * 0.18 * Math.sin(a * 37) + tr * 0.1 * Math.sin(a * 23 + 1)));
  const ang = (v: number) => ((-210 + (v / 14) * 240) * Math.PI) / 180;
  const arco = (v0: number, v1: number, r0: number, r1: number) => {
    const a0 = ang(v0), a1 = ang(v1);
    return `M${f1(Math.cos(a0) * r1)} ${f1(Math.sin(a0) * r1)} A${r1} ${r1} 0 0 1 ${f1(Math.cos(a1) * r1)} ${f1(Math.sin(a1) * r1)} L${f1(Math.cos(a1) * r0)} ${f1(Math.sin(a1) * r0)} A${r0} ${r0} 0 0 0 ${f1(Math.cos(a0) * r0)} ${f1(Math.sin(a0) * r0)} Z`;
  };
  const pisca = alarme ? (Math.sin(a * 14) > -0.2 ? 1 : 0.2) : 0;
  const na = ang(phV);
  const txt = ph.toFixed(1).replace(".", ",");
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* luz de alarme no topo */}
      <rect x={-14} y={-128} width={28} height={14} rx={3} fill={C.metalS} stroke={C.linha} strokeWidth={3.5} />
      {pisca > 0.5 && <circle cx={0} cy={-140} r={44} fill={C.verm} opacity={0.7} filter="url(#glow)" />}
      <Massa d="M-20 -126 A20 22 0 0 1 20 -126 Z" cor={pisca > 0.5 ? "#ff5a4a" : "#a2343c"} sombra={pisca > 0.5 ? "#e0302a" : "#7a2028"} luz={4} brilho={[-7, -138, 5, 3, 0]} sw={3.5} />
      {/* aro */}
      <Massa d="M-110 0 A110 110 0 1 1 110 0 A110 110 0 1 1 -110 0 Z" cor={C.metal} sombra={C.metalS} luz={14} brilho={[-52, -62, 30, 12, -40]} corBrilho={C.metalB} opBrilho={0.9} />
      {Array.from({ length: 6 }, (_, i) => { const g = (i / 6) * Math.PI * 2; return <Parafuso key={i} x={Math.cos(g) * 100} y={Math.sin(g) * 100} r={5} ang={i * 40} />; })}
      {/* mostrador */}
      <circle r={90} fill="#fff6e6" stroke={C.linha} strokeWidth={4} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={arco(i, i + 1, 62, 82)} fill={corPH(i + 0.5)} />)}
      <path d={arco(0, 14, 62, 82)} fill="none" stroke={C.linha} strokeWidth={3} />
      {Array.from({ length: 15 }, (_, i) => {
        const g = ang(i), r0 = i % 2 === 0 ? 50 : 55;
        return <path key={i} d={`M${f1(Math.cos(g) * r0)} ${f1(Math.sin(g) * r0)} L${f1(Math.cos(g) * 62)} ${f1(Math.sin(g) * 62)}`} stroke={C.linha} strokeWidth={i % 2 === 0 ? 3 : 2} />;
      })}
      {[0, 2, 4, 6, 8, 10, 12, 14].map((v) => { const g = ang(v); return <text key={v} x={f1(Math.cos(g) * 39)} y={f1(Math.sin(g) * 39 + 5)} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={13} fill={C.linha}>{v}</text>; })}
      <text x={-56} y={78} textAnchor="middle" fontFamily={FONTE.mao} fontSize={17} fill={C.verm}>ácido</text>
      <text x={56} y={78} textAnchor="middle" fontFamily={FONTE.mao} fontSize={17} fill="#5747a6">básico</text>
      <rect x={-30} y={92} width={60} height={24} rx={6} fill={C.amarelo} stroke={C.linha} strokeWidth={3} />
      <text x={0} y={111} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={20} fill={C.linha}>pH</text>
      {/* visor digital */}
      <rect x={-40} y={20} width={80} height={34} rx={6} fill="#141b26" stroke={C.linha} strokeWidth={3.5} />
      {alarme && <text x={0} y={46} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={25} fill="#ff5050" opacity={0.7} filter="url(#glowP)">{txt}</text>}
      <text x={0} y={46} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={25} fill={alarme ? "#ff6a5a" : "#7dff6a"}>{txt}</text>
      {/* ponteiro */}
      <g>
        <path d={`M${f1(Math.cos(na + 1.57) * 6)} ${f1(Math.sin(na + 1.57) * 6)} L${f1(Math.cos(na) * 84)} ${f1(Math.sin(na) * 84)} L${f1(Math.cos(na - 1.57) * 6)} ${f1(Math.sin(na - 1.57) * 6)} L${f1(-Math.cos(na) * 16)} ${f1(-Math.sin(na) * 16)} Z`} fill={C.verm} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
        <circle r={10} fill={C.metal} stroke={C.linha} strokeWidth={3} />
        <circle cx={-3} cy={-3} r={3} fill="#fff" />
      </g>
      {/* vidro */}
      <clipPath id={id}><circle r={90} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path d="M-90 -30 C-60 -80 -10 -92 40 -88 L-60 40 Z" fill="#fff" opacity={0.18} />
      </g>
    </g>
  );
};

/* ================================================================== FRENTE */
/** Pregas de carne perto da câmera (cantos), em contraluz verde e desfocadas. Use com paralaxe k≈1,35. */
export const EstomagoFrente: React.FC<{ a: number; desfoque?: boolean; cantos?: ("ie" | "id" | "sd" | "se")[] }> = ({ a, desfoque = true, cantos = ["ie", "id", "sd", "se"] }) => {
  const filt = desfoque ? "url(#desfoque)" : undefined;
  const pal = CARNE_PERTO;
  const sobe = 6 * Math.sin(a * 1.2);
  return (
    <g>
      {cantos.includes("ie") && (
        <g filter={filt}>
          <Massa d={curvaPor([[X0, Y1], [X0, 900], [-120, 880], [120, 930 + sobe], [330, 1010], [460, 1120], [520, Y1]])} cor={pal.cor} sombra={pal.sombra} luz={40} brilho={null} sw={pal.sw}>
            <path d={`M-200 ${905 + sobe} Q100 ${905 + sobe} 330 1020`} stroke={C.acidoBrilho} strokeWidth={22} fill="none" opacity={0.75} />
          </Massa>
          <Prega p={[[-300, 1060], [-50, 980], [180, 1010], [400, 1130]]} w={90} pal={pal} a={a} seed={91} rim={0.8} molhado={0.8} />
          <Gotejo x={160} y={965 + sobe} a={a} seed={13} comp={90} s={1.6} />
        </g>
      )}
      {cantos.includes("id") && (
        <g filter={filt}>
          <Massa d={curvaPor([[X1, Y1], [X1, 960], [2000, 940 - sobe], [1820, 1010], [1720, 1120], [1680, Y1]])} cor={pal.cor} sombra={pal.sombra} luz={40} brilho={null} sw={pal.sw}>
            <path d={`M2200 ${950 - sobe} Q1950 ${950 - sobe} 1800 1040`} stroke={C.acidoBrilho} strokeWidth={22} fill="none" opacity={0.7} />
          </Massa>
          <Prega p={[[1760, 1140], [1900, 1030], [2100, 1010], [X1, 1060]]} w={80} pal={pal} a={a} seed={92} rim={0.8} />
        </g>
      )}
      {cantos.includes("sd") && (
        <g filter={filt}>
          <Massa d={curvaPor([[1500, Y0], [1560, -60], [1720, 40 + sobe], [1900, 70], [2080, 20], [X1, -40], [X1, Y0]])} cor={pal.cor} sombra={pal.sombra} luz={30} brilho={null} sw={pal.sw}>
            <ellipse cx={1700} cy={-20} rx={140} ry={30} fill={pal.brilho} opacity={0.35} />
          </Massa>
          <Prega p={[[1540, -40], [1680, 60 + sobe], [1900, 100], [2150, 40]]} w={70} pal={pal} a={a} seed={93} pingos={[0.3, 0.55]} compPingo={160} />
        </g>
      )}
      {cantos.includes("se") && (
        <g filter={filt}>
          <Prega p={[[X0, -60], [-100, 40 + sobe], [60, 30], [180, -120]]} w={110} pal={pal} a={a} seed={94} pingos={[0.5]} compPingo={150} />
        </g>
      )}
      {/* partículas flutuando perto da lente */}
      <g filter={filt}>
        {Array.from({ length: 9 }, (_, i) => {
          const r = seededList(200 + i, 4);
          const x = ((r[0] * 2200 + a * (12 + r[1] * 20)) % 2200) - 140, y = 100 + r[2] * 880 + 30 * Math.sin(a * 0.7 + i);
          return <circle key={i} cx={f1(x)} cy={f1(y)} r={5 + r[3] * 9} fill={i % 3 ? "#ffc3cc" : C.acidoB} opacity={0.45} />;
        })}
      </g>
    </g>
  );
};

/* ================================================================== MONTAGEM */
/** Estômago montado com paralaxe (fundo 0,55 · meio/lago/plataforma 1 · frente 1,35).
 *  `noLago` = personagens entre o lago e a plataforma (Gotas, Glóbi); `naPlataforma` = Bucho (depois da plataforma). */
export const Estomago: React.FC<{
  a: number; cam?: Cam; nivel?: number; agitacao?: number; splash?: Splash[]; abre?: number; piloro?: number; jorro?: number | number[];
  alavanca?: number; ph?: number; noLago?: React.ReactNode; naPlataforma?: React.ReactNode; frente?: boolean; desfoque?: boolean;
}> = ({ a, cam = {}, nivel = EST.lago, agitacao, splash, abre, piloro, jorro, alavanca, ph, noLago, naPlataforma, frente = true, desfoque = true }) => (
  <g>
    <Camera cam={camCamada(cam, 0.55)}><EstomagoFundo a={a} nivel={nivel} /></Camera>
    <Camera cam={cam}>
      <EstomagoMeio a={a} abre={abre} piloro={piloro} jorro={jorro} nivel={nivel} />
      <LagoAcido a={a} nivel={nivel} agitacao={agitacao} splash={splash} />
      {noLago}
      <Plataforma a={a} nivel={nivel} alavanca={alavanca} ph={ph} />
      {naPlataforma}
    </Camera>
    {frente && <Camera cam={camCamada(cam, 1.35)}><EstomagoFrente a={a} desfoque={desfoque} /></Camera>}
  </g>
);

/* ================================================================== ESÔFAGO-TOBOGÃ (cena 4) */
/** Eixo do tobogã: de TOBOGA.de (alto-esq.) a TOBOGA.ate (baixo-dir.), meia-largura R. */
export const TOBOGA = { de: [-260, -60] as Pt, ate: [2180, 1240] as Pt, R: 250 };
const TB_ANG = Math.atan2(TOBOGA.ate[1] - TOBOGA.de[1], TOBOGA.ate[0] - TOBOGA.de[0]);
/** ângulo do tobogã em graus (para girar quem escorrega) */
export const TOBOGA_GRAUS = (TB_ANG * 180) / Math.PI;
/** ponto no tobogã: u 0 (topo) … 1 (fim); `lado` −1 (borda de cima) … 0 (centro) … 1 (borda de baixo/frente). Coloque a comida com pés aqui. */
export const tobogaPonto = (u: number, lado = 0): Pt => {
  const [x0, y0] = TOBOGA.de, [x1, y1] = TOBOGA.ate;
  const nx = -Math.sin(TB_ANG), ny = Math.cos(TB_ANG);
  return [lerp(x0, x1, u) + nx * lado * TOBOGA.R * 0.8, lerp(y0, y1, u) + ny * lado * TOBOGA.R * 0.8 - 30];
};
const tb = (u: number, l: number): Pt => {
  const [x0, y0] = TOBOGA.de, [x1, y1] = TOBOGA.ate;
  return [lerp(x0, x1, u) - Math.sin(TB_ANG) * l, lerp(y0, y1, u) + Math.cos(TB_ANG) * l];
};

/** meia-elipse de anel em volta do eixo no ponto u (frente = lado da descida) */
const anelMeio = (u: number, frente: boolean, aperta = 1): Pt[] => {
  const Rm = (TOBOGA.R + 46) * aperta, rm = Rm * 0.3, sg = frente ? 1 : -1;
  const tx = Math.cos(TB_ANG), ty = Math.sin(TB_ANG), nx = -Math.sin(TB_ANG), ny = Math.cos(TB_ANG);
  const [cx, cy] = tb(u, 0);
  return [
    [cx + nx * Rm, cy + ny * Rm], [cx + nx * Rm + tx * rm * 1.33 * sg, cy + ny * Rm + ty * rm * 1.33 * sg],
    [cx - nx * Rm + tx * rm * 1.33 * sg, cy - ny * Rm + ty * rm * 1.33 * sg], [cx - nx * Rm, cy - ny * Rm],
  ];
};
const ANEIS_U = (a: number, vel: number) => { const d = (a * 0.03 * vel) % 0.2; return Array.from({ length: 7 }, (_, i) => -0.1 + i * 0.2 + d); };
const apertoAnel = (a: number, vel: number, i: number) => 1 - 0.08 * Math.max(0, Math.sin(a * 3 * vel - i * 1.4));

/** Tobogã do esôfago (fundo + calha). `vel` = velocidade da peristalse (anéis descendo). */
export const EsofagoToboga: React.FC<{ a: number; vel?: number }> = ({ a, vel = 1 }) => {
  const R = TOBOGA.R;
  const desl = (a * 0.045 * vel) % (1 / 7);
  const calha = curvaPor([tb(-0.1, -R - 40), tb(0.5, -R - 50), tb(1.1, -R - 40), tb(1.1, R + 40), tb(0.5, R + 50), tb(-0.1, R + 40)], true, 0.3);
  // dobras longitudinais do fundo (paralelas ao eixo)
  const dobras = [-1080, -900, -720, -560, -420, 430, 580, 740, 900, 1080];
  return (
    <g>
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="#4a1426" />
      {dobras.map((l, i) => {
        const far = Math.abs(l) > 800;
        const pal = far ? CARNE_LONGE : CARNE_FUNDO;
        return <Prega key={i} p={[tb(-0.15, l), tb(0.3, l + (i % 2 ? 30 : -30)), tb(0.7, l + (i % 2 ? -20 : 25)), tb(1.15, l)]} w={far ? 150 : 120} pal={pal} a={a} seed={300 + i}
          manchas={5} vive={0.4} pingos={l < 0 ? [0.3, 0.65] : []} compPingo={110} />;
      })}
      {/* sombra em volta da calha */}
      <path d={curvaPor([tb(-0.1, -R - 70), tb(1.1, -R - 70), tb(1.1, R + 90), tb(-0.1, R + 90)], true, 0.2)} fill="#3a0d1f" opacity={0.55} />
      {/* calha */}
      <Massa d={calha} cor={C.carne} sombra={C.carneS} luz={30} brilho={null}>
        {/* sombreado cilíndrico do interior */}
        <path d={`M${tb(-0.1, -R - 50).join(" ")} L${tb(1.1, -R - 50).join(" ")} L${tb(1.1, -R + 60).join(" ")} L${tb(-0.1, -R + 60).join(" ")} Z`} fill={C.carneS} opacity={0.55} />
        <path d={`M${tb(-0.1, R - 50).join(" ")} L${tb(1.1, R - 50).join(" ")} L${tb(1.1, R + 50).join(" ")} L${tb(-0.1, R + 50).join(" ")} Z`} fill={C.carneS} opacity={0.3} />
        {/* faixa molhada no centro */}
        <path d={`M${tb(-0.1, -40).join(" ")} L${tb(1.1, -40).join(" ")} L${tb(1.1, 60).join(" ")} L${tb(-0.1, 60).join(" ")} Z`} fill={C.carneB} opacity={0.35} />
        <path d={`M${tb(-0.1, -10).join(" ")} L${tb(1.1, -10).join(" ")}`} stroke="#fff" strokeWidth={8} opacity={0.35} strokeDasharray="140 90" strokeDashoffset={-a * 600 * vel} />
        {/* cristas transversais (peristalse) */}
        {Array.from({ length: 9 }, (_, i) => {
          const u = -0.1 + i / 7 + desl;
          const inch = 1 + 0.25 * Math.max(0, Math.sin(a * 4 * vel - i * 1.3));
          const p: Pt[] = [tb(u, -R), tb(u + 0.018 * inch, -R * 0.35), tb(u + 0.018 * inch, R * 0.35), tb(u, R)];
          return <Prega key={i} p={p} w={30 * inch} a={a} seed={320 + i} manchas={1} vive={0} molhado={0.7} />;
        })}
      </Massa>
      {/* metade de trás dos anéis (a comida passa por dentro) */}
      {ANEIS_U(a, vel).map((u, i) => <Prega key={"at" + i} p={anelMeio(u, false, apertoAnel(a, vel, i))} w={64} pal={CARNE_FUNDO} a={a} seed={380 + i} manchas={2} vive={0} perfil={0.15} />)}
      {/* borda de cima da calha */}
      <Prega p={[tb(-0.15, -R - 30), tb(0.35, -R - 44), tb(0.7, -R - 24), tb(1.15, -R - 36)]} w={64} a={a} seed={340} pingos={[0.2, 0.42, 0.62, 0.84]} compPingo={70} />
    </g>
  );
};

/** Frente do tobogã: borda de baixo e a metade da frente dos anéis musculares (passam por cima da comida). */
export const EsofagoTobogaFrente: React.FC<{ a: number; vel?: number; desfoque?: boolean }> = ({ a, vel = 1, desfoque = false }) => {
  const R = TOBOGA.R;
  return (
    <g filter={desfoque ? "url(#borrao)" : undefined}>
      <Prega p={[tb(-0.15, R + 30), tb(0.35, R + 44), tb(0.7, R + 24), tb(1.15, R + 36)]} w={70} a={a} seed={350} pingos={[0.3, 0.5, 0.75]} compPingo={90} />
      {ANEIS_U(a, vel).map((u, i) => <Prega key={i} p={anelMeio(u, true, apertoAnel(a, vel, i))} w={88} a={a} seed={360 + i} manchas={3} vive={0} pingos={[0.5]} compPingo={120} perfil={0.15} />)}
    </g>
  );
};
/** alias com acento, como no storyboard */
export { EsofagoToboga as EsofagoTobogã };
