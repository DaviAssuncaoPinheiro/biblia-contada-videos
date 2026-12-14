// Curto 04 — PÁGINA: N3 (a Bíblia abre no Sl 91:11, anjinhos na margem, grifo palavra por palavra), N4 (a garra corta e arranca
// a tira; fica o buraco; carimbo CORTADO), N5 (a tira solta "TEM DONO", o v1, as asas sobre a casinha na fenda da rocha) e
// F1b (a tira volta, a página fica inteira e as asas abraçam a página).
// Coordenadas: quadro vertical 1080x1920. Na Bíblia (N3/N4) a página direita é a PaginaSalmo em escala SB, centro em pgG(0,0).
import { React, Easing, FONTE, Etiqueta, Quadro, Brilhos, Ov, ir, pk, q, tremor, balanco, amassa, M, T, TF, w, VERM, TINTA, L, OURO } from "./comum";
import type { Plano, Cam } from "./comum";
import { PaginaSalmo, Tira, TIRA, PAG, grifoX, marcaNaFala, pontoCorte } from "./pagina";
import { Garra } from "./elenco";
import { Nuvem2 } from "../../estilo/v2/cenario2";
import { congela, arco } from "../../estilo/dinamica";

// ------------------------------------------------------------------ utilidades
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const suave = Easing.bezier(0.45, 0, 0.55, 1);
const saiE = Easing.out(Easing.cubic);
const f1 = (n: number) => n.toFixed(1);
type K = [number, number, number, number]; // instante, zoom, x, y
/** câmera por chaves, com ease in-out entre elas */
const camK = (a: number, ks: K[]): Cam => {
  if (a <= ks[0][0]) return [ks[0][1], ks[0][2], ks[0][3]];
  for (let i = 0; i < ks.length - 1; i++) {
    const [t0, z0, x0, y0] = ks[i], [t1, z1, x1, y1] = ks[i + 1];
    if (a <= t1) { const k = suave(c01((a - t0) / (t1 - t0))); return [mix(z0, z1, k), mix(x0, x1, k), mix(y0, y1, k)]; }
  }
  const l = ks[ks.length - 1];
  return [l[1], l[2], l[3]];
};
const comTremor = (c: Cam, t: [number, number]): Cam => [c[0], c[1] - t[0] / c[0], c[2] - t[1] / c[0]];
/** traço que se desenha (0..1) */
const tracoK = (k: number) => ({ pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - c01(k) });

// tempos próprios
const W3 = { os2: w("N3", "os", 2), teus: w("N3", "teus") };
const W5 = { salmo: w("N5", "salmo"), dizendo: w("N5", "dizendo") };
const WF = { os: w("F1", "os"), teus: w("F1", "teus") };

// ------------------------------------------------------------------ Bíblia na mesa
const BX = 540, BY = 960, SB = 0.6;
/** ponto local da página direita (PaginaSalmo) → coordenadas do quadro */
const pgG = (lx: number, ly: number): [number, number] => [BX + SB * (380 + lx), BY + SB * ly];
const camPg = (t: number, z: number, lx: number, ly: number): K => { const [x, y] = pgG(lx, ly); return [t, z, x, y]; };
const CAPA = "#7b2f24", CAPA2 = "#58201a";

const Mesa: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="pgMesa" cx="50%" cy="48%" r="60%">
        <stop offset="0" stopColor="#c48b58" /><stop offset="0.6" stopColor="#93603a" /><stop offset="1" stopColor="#4d2d1c" />
      </radialGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#pgMesa)" />
    {Array.from({ length: 10 }, (_, i) => {
      const y = -120 + i * 250;
      return (
        <g key={i} fill="none" stroke={L}>
          <path d={`M-300 ${y} L1380 ${y}`} strokeWidth={5} opacity={0.4} />
          <path d={`M-300 ${y + 80 + rnd(i) * 30} C200 ${y + 50} 520 ${y + 140} 1380 ${y + 96}`} strokeWidth={2.6} opacity={0.16} />
          <path d={`M-300 ${y + 170} C300 ${y + 200} 700 ${y + 150} 1380 ${y + 184}`} strokeWidth={2} opacity={0.13} />
          <ellipse cx={120 + rnd(i + 3) * 840} cy={y + 128} rx={28} ry={10} strokeWidth={2.4} opacity={0.2} />
        </g>
      );
    })}
    {/* luz da lamparina */}
    <ellipse cx={540} cy={930} rx={620} ry={760} fill="#ffd9a0" opacity={0.22} filter="url(#nev2)" />
  </g>
);

/** página comum da Bíblia (texto ilegível em barras), centro na origem, 760x1000 */
const PaginaGen: React.FC<{ titulo?: string; seed?: number }> = ({ titulo, seed = 1 }) => (
  <g>
    <rect x={-380} y={-500} width={760} height={1000} rx={14} fill="#f7eed6" stroke={L} strokeWidth={6} />
    <rect x={-354} y={-474} width={708} height={948} rx={8} fill="none" stroke={VERM} strokeWidth={2.4} opacity={0.35} />
    {titulo && <text x={-326} y={-396} fontFamily={FONTE.titulo} fontSize={58} fill={TINTA} opacity={0.85} letterSpacing={3}>{titulo}</text>}
    <path d="M-328 -350 L328 -350" stroke={L} strokeWidth={3} opacity={0.25} />
    {Array.from({ length: 13 }, (_, i) => {
      const y = -300 + i * 58, ini = i % 4 === 0 ? -300 : -240;
      const wd = 470 + rnd(seed * 31 + i) * 120 - (i % 4 === 3 ? 230 : 0);
      return <rect key={i} x={ini} y={y - 7} width={wd} height={14} rx={7} fill="#3a281d" opacity={0.18} />;
    })}
  </g>
);
const CapaFrente: React.FC = () => (
  <g>
    <rect x={-404} y={-524} width={808} height={1048} rx={24} fill={CAPA} stroke={L} strokeWidth={6} />
    <rect x={-370} y={-490} width={740} height={980} rx={14} fill="none" stroke={OURO} strokeWidth={5} opacity={0.75} />
    <rect x={-354} y={-474} width={708} height={948} rx={10} fill="none" stroke={OURO} strokeWidth={2} opacity={0.5} />
    <path d="M0 -300 L0 60 M-120 -180 L120 -180" stroke={L} strokeWidth={46} strokeLinecap="round" />
    <path d="M0 -300 L0 60 M-120 -180 L120 -180" stroke={OURO} strokeWidth={34} strokeLinecap="round" />
    <path d="M-8 -290 L-8 40 M-110 -188 L100 -188" stroke="#fff0b8" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
    <text y={250} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={110} fill={OURO} stroke={L} strokeWidth={4} paintOrder="stroke" letterSpacing={10}>BÍBLIA</text>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => (
      <path key={i} d={`M${sx * 404} ${sy * 524 - sy * 110} L${sx * 404} ${sy * 524 - sy * 20} Q${sx * 404} ${sy * 524} ${sx * 384} ${sy * 524} L${sx * 294} ${sy * 524} Z`} fill={OURO} stroke={L} strokeWidth={5} strokeLinejoin="round" />
    ))}
    <path d="M-404 -400 L-404 400" stroke="#3a120d" strokeWidth={14} opacity={0.35} />
  </g>
);
/** pilha de folhas (lateral do miolo) */
const Pilha: React.FC = () => (
  <g>
    {[3, 2, 1].map((i) => <rect key={i} x={-380 + i * 3} y={-500 + i * 5} width={760} height={1000} rx={14} fill={i % 2 ? "#efe2c2" : "#f6ecd3"} stroke={L} strokeWidth={4} />)}
  </g>
);
/** folha que vira em torno da lombada (x=0). `p` 0..1. `frente`: desenhada à direita (centro x=+380); `verso`: à esquerda (centro x=−380) */
const Folha: React.FC<{ p: number; frente: React.ReactNode; verso: React.ReactNode }> = ({ p, frente, verso }) => {
  const pp = c01(p), c = Math.cos(Math.PI * pp), sm = Math.sin(Math.PI * pp);
  return (
    <g transform={`scale(${c.toFixed(4)} ${1 + 0.05 * sm})`}>
      {c >= 0 ? (
        <g>{frente}{sm > 0.02 && <rect x={0} y={-524} width={808} height={1048} fill="#2b1d17" opacity={0.28 * sm} />}</g>
      ) : (
        <g transform="scale(-1 1)">{verso}{sm > 0.02 && <rect x={-808} y={-524} width={808} height={1048} fill="#fff" opacity={0.12 * sm} />}</g>
      )}
    </g>
  );
};
/** a Bíblia: `abre` 0..1 (capa), `folhas` (progresso de cada folha virando), `pagina` = conteúdo da página direita (coordenadas locais
 *  da PaginaSalmo), `sobre` = desenhado por cima de tudo, também nas coordenadas da página direita */
const Biblia: React.FC<{ abre: number; folhas: number[]; pagina: React.ReactNode; sobre?: React.ReactNode; cai?: number }> = ({ abre, folhas, pagina, sobre, cai = 0 }) => {
  const off = -240 * (1 - suave(c01(abre)));
  const capa = { p: abre, frente: <g transform="translate(400 0)"><CapaFrente /></g>, verso: <g transform="translate(-400 0)"><rect x={-404} y={-524} width={808} height={1048} rx={24} fill={CAPA2} stroke={L} strokeWidth={6} /><g transform="translate(20 0)"><Pilha /><PaginaGen titulo="SALMO 90" seed={7} /></g></g> };
  const pags = folhas.map((p, i) => ({ p, frente: <g transform="translate(380 0)"><PaginaGen titulo={`SALMO ${88 + i}`} seed={i + 2} /></g>, verso: <g transform="translate(-380 0)"><PaginaGen titulo="SALMO 90" seed={i + 5} /></g> }));
  const todas = [capa, ...pags];
  const aberta = c01((abre - 0.5) * 2);
  return (
    <g transform={`translate(${BX + off} ${BY}) scale(${SB * (1 + 0.1 * cai)})`}>
      {/* sombra do livro na mesa */}
      <rect x={aberta > 0 ? -820 * aberta : 0} y={-520} width={aberta > 0 ? 808 + 820 * aberta : 808} height={1060} rx={30} fill="#2b1708" opacity={0.45} transform="translate(26 36)" filter="url(#bri2)" />
      {/* contracapa e miolo do lado direito */}
      <rect x={-4} y={-524} width={808} height={1048} rx={24} fill={CAPA2} stroke={L} strokeWidth={6} />
      <g transform="translate(386 4)"><Pilha /></g>
      <g transform="translate(380 0)"><PaginaGen seed={11} /></g>
      <g transform="translate(380 0)">{pagina}</g>
      {/* folhas ainda do lado direito: a de cima por último */}
      {[...todas].reverse().map((f, i) => (Math.cos(Math.PI * c01(f.p)) >= 0 && f.p < 1 ? <Folha key={`d${i}`} {...f} /> : null))}
      {/* folhas já do lado esquerdo: a última virada fica por cima */}
      {todas.map((f, i) => (Math.cos(Math.PI * c01(f.p)) < 0 ? <Folha key={`e${i}`} {...f} /> : null))}
      {/* vinco da lombada */}
      {aberta > 0 && (
        <g opacity={aberta}>
          <defs>
            <linearGradient id="pgVinco" x1="0" x2="1">
              <stop offset="0" stopColor="#2b1d17" stopOpacity={0} /><stop offset="0.5" stopColor="#2b1d17" stopOpacity={0.4} /><stop offset="1" stopColor="#2b1d17" stopOpacity={0} />
            </linearGradient>
          </defs>
          <rect x={-46} y={-500} width={92} height={1000} fill="url(#pgVinco)" />
          {/* fita marcadora */}
          <path d="M-6 -520 L-6 560 L8 530 L22 562 L22 -520 Z" fill="#b8432e" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
      {sobre && <g transform="translate(380 0)">{sobre}</g>}
    </g>
  );
};

// ------------------------------------------------------------------ peças desenhadas na página (coordenadas locais da PaginaSalmo)
/** anjinho rabiscado na margem, centro na origem (≈ 80 de altura); `k` 0..1 = desenhando; `bate` = bater de asas */
const Anjinho: React.FC<{ k: number; bate: number; olha?: number }> = ({ k, bate, olha = 0 }) => {
  if (k <= 0.001) return null;
  const tr = tracoK(k), enche = c01((k - 0.55) / 0.45);
  const asa = (l: number) => `M${l * 10} -8 C${l * 34} -40 ${l * 52} -22 ${l * 46} -6 C${l * 54} 2 ${l * 40} 14 ${l * 14} 6`;
  return (
    <g fill="none" stroke={L} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((l) => (
        <g key={l} transform={`rotate(${l * -bate * 22} ${l * 10} -4)`}>
          <path d={asa(l)} fill="#fffaf0" fillOpacity={enche} {...tr} />
          <path d={`M${l * 22} -14 q${l * 8} 4 ${l * 14} 0 M${l * 24} -4 q${l * 8} 3 ${l * 14} 0`} strokeWidth={2} opacity={0.5 * enche} />
        </g>
      ))}
      <path d="M-16 34 C-14 14 -10 4 0 2 C10 4 14 14 16 34 Q0 40 -16 34 Z" fill="#fbf3df" fillOpacity={enche} {...tr} />
      <circle cx={0} cy={-14} r={13} fill="#fde7d4" fillOpacity={enche} {...tr} />
      <ellipse cx={0} cy={-34} rx={13} ry={4.5} stroke={OURO} strokeWidth={3.6} {...tr} />
      <g opacity={enche}>
        <circle cx={-4 + olha * 3} cy={-14} r={1.8} fill={L} stroke="none" />
        <circle cx={5 + olha * 3} cy={-14} r={1.8} fill={L} stroke="none" />
        <path d={`M${-3 + olha * 3} -8 q3 3 6 0`} strokeWidth={2} />
        <circle cx={-8} cy={-9} r={2.6} fill="#eda79c" stroke="none" opacity={0.8} />
        <circle cx={9} cy={-9} r={2.6} fill="#eda79c" stroke="none" opacity={0.8} />
      </g>
    </g>
  );
};
/** selo vermelho redondo "11" */
const Selo11: React.FC<{ k: number }> = ({ k }) => (k <= 0.001 ? null : (
  <g transform={`scale(${k}) rotate(${-14 + 14 * Math.min(1, k)})`}>
    <circle r={50} fill="rgba(43,29,23,0.22)" transform="translate(5 7)" />
    <circle r={50} fill={VERM} stroke={L} strokeWidth={5} />
    <circle r={41} fill="none" stroke="#f6d9a8" strokeWidth={2.6} strokeDasharray="5 5" opacity={0.8} />
    <text y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={62} fill="#fff6e0">11</text>
  </g>
));
/** caneta marca-texto: ponta (feltro chanfrado) na origem, corpo subindo inclinado */
const CanetaMarca: React.FC = () => (
  <g transform="rotate(32)" strokeLinejoin="round">
    <path d="M-12 -2 L12 -12 L14 -34 L-14 -34 Z" fill="#f2c21f" stroke={L} strokeWidth={4} />
    <rect x={-22} y={-70} width={44} height={38} rx={6} fill="#cfc6b6" stroke={L} strokeWidth={4} />
    <rect x={-27} y={-280} width={54} height={214} rx={14} fill="#ffd93d" stroke={L} strokeWidth={4} />
    <rect x={-16} y={-268} width={10} height={180} rx={5} fill="#fff3a8" opacity={0.8} />
    <rect x={-27} y={-300} width={54} height={40} rx={12} fill="#e2a91f" stroke={L} strokeWidth={4} />
    <text x={4} y={-150} transform="rotate(-90 4 -150)" textAnchor="middle" fontFamily={FONTE.titulo} fontSize={22} fill={L} opacity={0.55} letterSpacing={2}>MARCA</text>
  </g>
);
/** farelos de papel: cada estouro (t, x, y, n, força) solta `n` pedacinhos que caem girando */
type Estouro = [number, number, number, number, number];
const Farelos: React.FC<{ a: number; ev: Estouro[]; g?: number }> = ({ a, ev, g = 1400 }) => (
  <g>
    {ev.flatMap(([t, x, y, n, f], j) => Array.from({ length: n }, (_, i) => {
      const u = a - t;
      if (u < 0 || u > 1.3) return null;
      const s = j * 17 + i;
      const vx = (rnd(s) - 0.5) * 520 * f, vy = -(120 + rnd(s + 9) * 380) * f;
      const px = x + vx * u, py = y + vy * u + (g * u * u) / 2;
      const tam = 7 + rnd(s + 4) * 9, rot = (rnd(s + 2) - 0.5) * 900 * u;
      return (
        <g key={`${j}-${i}`} transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)}) scale(1 ${f1(0.5 + 0.5 * Math.abs(Math.cos(u * 9 + s)))})`} opacity={c01((1.3 - u) / 0.4)}>
          <path d={`M${-tam} ${-tam * 0.5} L${tam * 0.9} ${-tam * 0.7} L${tam * 0.4} ${tam * 0.6} Z`} fill={i % 3 ? "#fcf5e2" : "#f3e5c3"} stroke={L} strokeWidth={2.2} strokeLinejoin="round" />
        </g>
      );
    }))}
  </g>
);
/** brilho que corre por cima do grifo pronto (coordenadas locais da página) */
const Reflexo: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0 || k >= 1) return null;
  const x = mix(-300, 300, k);
  return (
    <g>
      <clipPath id="pgReflexo"><rect x={-240} y={TIRA.y - 24} width={480} height={50} rx={8} /></clipPath>
      <g clipPath="url(#pgReflexo)">
        <path d={`M${x - 30} ${TIRA.y + 40} L${x + 10} ${TIRA.y - 40} L${x + 44} ${TIRA.y - 40} L${x + 4} ${TIRA.y + 40} Z`} fill="#fff" opacity={0.55} />
        <path d={`M${x + 22} ${TIRA.y + 40} L${x + 62} ${TIRA.y - 40} L${x + 72} ${TIRA.y - 40} L${x + 32} ${TIRA.y + 40} Z`} fill="#fff" opacity={0.6} />
      </g>
    </g>
  );
};
/** carimbo vermelho (centro na origem) */
const Carimbo: React.FC<{ texto: string; tam?: number }> = ({ texto, tam = 104 }) => {
  const wd = texto.length * tam * 0.56 + tam * 0.8, h = tam * 1.38;
  return (
    <g filter="url(#tintaFixa)">
      <rect x={-wd / 2} y={-h / 2} width={wd} height={h} rx={14} fill="none" stroke={VERM} strokeWidth={10} />
      <rect x={-wd / 2 + 14} y={-h / 2 + 14} width={wd - 28} height={h - 28} rx={8} fill="none" stroke={VERM} strokeWidth={4} />
      <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={VERM} letterSpacing={6}>{texto}</text>
      {/* falhas de tinta */}
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={(rnd(i + 40) - 0.5) * wd} cy={(rnd(i + 60) - 0.5) * h} r={3 + rnd(i) * 6} fill="#f6ecd5" opacity={0.85} />)}
    </g>
  );
};

// ------------------------------------------------------------------ asa dourada (Sl 91:4)
/** asa direita: raiz na origem, braço subindo pra direita, penas caindo pra baixo/fora (≈ 760 de envergadura).
 *  `flap` −1..1 abre/fecha o leque das penas. Espelhar com scale(-1 1) pra esquerda. */
const Asa: React.FC<{ flap?: number }> = ({ flap = 0 }) => {
  const P = (t: number): [number, number] => { const u = 1 - t; return [2 * u * t * 170 + t * t * 430, 2 * u * t * -210 + t * t * -150]; };
  const pena = (key: string, t: number, ang: number, len: number, wd: number, cor: string) => {
    const [x, y] = P(t);
    return (
      <g key={key} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})`}>
        <path d={`M0 ${-wd / 2} Q${len * 0.55} ${-wd * 0.78} ${len} 0 Q${len * 0.55} ${wd * 0.78} 0 ${wd / 2} Z`} fill={cor} stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
        <path d={`M6 ${-wd * 0.1} Q${len * 0.5} ${-wd * 0.2} ${len * 0.86} 0`} fill="none" stroke="#b9842a" strokeWidth={3} opacity={0.7} strokeLinecap="round" />
        <path d={`M${len * 0.2} ${-wd * 0.32} Q${len * 0.5} ${-wd * 0.45} ${len * 0.75} ${-wd * 0.22}`} fill="none" stroke="#fff3c4" strokeWidth={4} opacity={0.7} strokeLinecap="round" />
      </g>
    );
  };
  const prim = Array.from({ length: 7 }, (_, i) => pena(`p${i}`, 0.55 + i * 0.075, 78 - i * 11 + flap * (4 + i * 2), 230 + i * 20, 66, i % 2 ? "#f0bd4e" : "#f4c95d")).reverse();
  const sec = Array.from({ length: 6 }, (_, i) => pena(`s${i}`, 0.06 + i * 0.09, 98 - i * 4 + flap * 3, 175 + i * 9, 74, i % 2 ? "#f6d374" : "#f8da86")).reverse();
  const n = 9, B = (t: number): [number, number] => { const [x, y] = P(t); return [x, y + 58 - 22 * t]; };
  let cov = `M0 0 Q170 -210 430 -150 L${f1(B(1)[0])} ${f1(B(1)[1])}`;
  for (let i = n; i > 0; i--) {
    const [x0, y0] = B(i / n), [x1, y1] = B((i - 1) / n);
    cov += ` Q${f1((x0 + x1) / 2 + 4)} ${f1((y0 + y1) / 2 + 22)} ${f1(x1)} ${f1(y1)}`;
  }
  cov += " Z";
  return (
    <g>
      {prim}
      {sec}
      <path d={cov} fill="#f9d987" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M14 -10 Q170 -196 420 -142" fill="none" stroke="#fff6d6" strokeWidth={9} strokeLinecap="round" opacity={0.85} />
    </g>
  );
};
/** par de asas: raízes em (±dx, 0); `rot` gira cada asa (graus, positivo = desce/fecha) */
const Asas: React.FC<{ rot: number; flap?: number; dx?: number; s?: number; brilho?: number }> = ({ rot, flap = 0, dx = 30, s = 1, brilho = 0 }) => (
  <g transform={`scale(${s})`}>
    {brilho > 0.01 && <ellipse cx={0} cy={60} rx={620} ry={300} fill="#ffe7a0" opacity={0.6 * brilho} filter="url(#nev2)" />}
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${l * dx} 0) scale(${l} 1) rotate(${rot})`}><Asa flap={flap} /></g>
    ))}
  </g>
);

// ------------------------------------------------------------------ N3 · N4 — a Bíblia
const T_ABRE = M.abre - 0.03;
const capaK = (a: number) => ir(a, T_ABRE, T_ABRE + 0.42, 0, 1, Easing.inOut(Easing.quad));
const folhasK = (a: number) => [0, 1, 2].map((i) => ir(a, T_ABRE + 0.36 + i * 0.11, T_ABRE + 0.62 + i * 0.11, 0, 1, Easing.inOut(Easing.quad)));
const marcaN3 = (a: number) => marcaNaFala(a, [M.emTodos, M.todos, W3.os2, W3.teus, M.caminhos], 0.3);
const T_GRIFO_FIM = M.caminhos + 0.3;

// N4: tesoura (6 tesouradas entre 35,3 e 36,9), puxão no "tirou"
const C0 = M.foi + 0.3, C1 = M.tirou - 0.05, NSNIP = 6, DS = (C1 - C0) / NSNIP;
const snip = (a: number) => {
  if (a < C0) return { corte: 0, abre: 1 };
  if (a >= C1) return { corte: 1, abre: 0.15 };
  const i = Math.floor((a - C0) / DS), u = (a - C0) / DS - i;
  if (u < 0.55) { const k = Easing.in(Easing.quad)(u / 0.55); return { corte: (i + k) / NSNIP, abre: 1 - k }; }
  return { corte: (i + 1) / NSNIP, abre: saiE((u - 0.55) / 0.45) };
};
const snipsT = Array.from({ length: NSNIP }, (_, i) => C0 + (i + 0.55) * DS);
const HIT = M.tirou, NH = 4, T_SOLTA = HIT + NH / 30;
const T_CARIMBO = HIT + 0.3;

/** anjinhos da margem: aparecem no "anjos", fogem quando a garra entra */
const Anjos: React.FC<{ a: number }> = ({ a }) => {
  const k = ir(a, M.anjosN3 - 0.05, M.anjosN3 + 0.45, 0, 1, Easing.out(Easing.quad));
  const foge = ir(a, M.foi + 0.05, M.foi + 0.45, 0, 1, Easing.in(Easing.quad));
  if (k <= 0 || foge >= 1) return null;
  const vibra = a > M.caminhos && a < M.caminhos + 0.5 ? Math.abs(Math.sin((a - M.caminhos) * 22)) * 10 * (1 - (a - M.caminhos) / 0.5) : 0;
  return (
    <g opacity={1 - foge}>
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 292 + l * foge * 160} ${104 + Math.sin(a * 3.1 + l) * 5 - vibra - foge * 260}) scale(${1.15})`}>
          <Anjinho k={k} bate={Math.sin(a * 17 + l) * (0.6 + 0.4 * foge)} olha={-l * 0.8} />
        </g>
      ))}
    </g>
  );
};

const N3: Plano = {
  de: T.N3 - 0.2, fundo: "nenhum", flash: true,
  cam: (a) => camK(a, [
    [T.N3 - 0.2, 1.34, 540, 960], [T_ABRE, 1.3, 540, 960], [T_ABRE + 0.5, 1.12, 540, 960], [M.versiculo - 0.05, 1.14, 560, 980],
    camPg(M.onze + 0.1, 2.35, 0, 100), camPg(M.anjosN3 + 0.5, 2.45, 0, 100), camPg(M.emTodos - 0.05, 2.95, 0, 165), camPg(TF.N3 + 0.25, 3.1, 0, 170),
  ]),
  cena: (a) => {
    const m = marcaN3(a);
    const canetaK = ir(a, M.emTodos - 0.32, M.emTodos - 0.02, 0, 1, saiE) * (1 - ir(a, T_GRIFO_FIM + 0.05, T_GRIFO_FIM + 0.4, 0, 1, Easing.in(Easing.quad)));
    const tip: [number, number] = [grifoX(m) + 8, TIRA.y + 20];
    const caneta: [number, number] = [mix(tip[0] + 260, tip[0], canetaK) + (a > T_GRIFO_FIM ? 120 * (1 - canetaK) : 0), mix(tip[1] + 320, tip[1], canetaK) - 6 * Math.abs(Math.sin(a * 26)) * (m > 0 && m < 1 ? 1 : 0)];
    const brTip: [number, number, number][] = m > 0.02 && a < T_GRIFO_FIM + 0.25 ? [[tip[0] + 6, tip[1] - 54, 14], [tip[0] - 30, tip[1] - 70, 9], [tip[0] - 60, tip[1] + 12, 8]] : [];
    const fim = a - T_GRIFO_FIM;
    return (
      <g>
        <Mesa />
        <Biblia
          abre={capaK(a)} folhas={folhasK(a)} cai={ir(a, T.N3 - 0.2, T.N3 + 0.02, 1, 0, Easing.in(Easing.quad)) + balanco(a, [T.N3 + 0.02], 0.02, 3, 6)}
          pagina={<PaginaSalmo marca={m} />}
          sobre={
            <g>
              {/* selo 11 + círculo no número do versículo */}
              <g transform="translate(312 -20) scale(0.85)"><Selo11 k={pk(a, M.onze - 0.05, 0.4)} /></g>
              <ellipse cx={-324} cy={44} rx={34} ry={28} fill="none" stroke={VERM} strokeWidth={4.5} strokeLinecap="round" transform="rotate(-8 -324 44)" {...tracoK(ir(a, M.onze + 0.1, M.onze + 0.45, 0, 1))} />
              <Anjos a={a} />
              {/* luz atrás do grifo pronto */}
              {fim > 0 && <ellipse cx={0} cy={TIRA.y} rx={330} ry={70} fill="#fff1a8" opacity={0.55 * Math.exp(-2.2 * fim) * c01(fim / 0.08)} filter="url(#bri2)" />}
              <Reflexo k={ir(a, T_GRIFO_FIM - 0.05, T_GRIFO_FIM + 0.4, 0, 1, Easing.inOut(Easing.quad))} />
              <Brilhos a={a} pts={brTip} cor="#fff3b0" />
              {fim > 0 && fim < 1.4 && <Brilhos a={a} pts={[[-250, TIRA.y - 50, 16 * c01(fim / 0.15)], [255, TIRA.y - 44, 18 * c01(fim / 0.15)], [40, TIRA.y - 62, 12 * c01(fim / 0.2)], [-120, TIRA.y + 52, 10 * c01(fim / 0.2)], [170, TIRA.y + 56, 11 * c01(fim / 0.2)]]} cor="#fff3b0" />}
              {canetaK > 0.01 && <g transform={`translate(${f1(caneta[0])} ${f1(caneta[1])})`}><CanetaMarca /></g>}
            </g>
          }
        />
      </g>
    );
  },
  hud: () => <Etiqueta texto="SALMO 91:11" de={q(M.eleDiz)} x={540} y={1624} tam={50} rot={-2} />,
};

const N4: Plano = {
  de: T.N4, fundo: "nenhum", flash: false,
  cam: (a) => {
    const { corte } = snip(congela(a, [HIT], NH));
    let c = camK(a, [camPg(T.N4, 2.75, -150, 168), camPg(C0, 2.8, -170, 170), camPg(T_SOLTA, 2.9, 170, 172), camPg(T_SOLTA + 0.55, 1.74, 0, 0), camPg(T.C1, 1.77, 0, 0)]);
    if (a >= C0 && a < T_SOLTA) c = [c[0], pgG(mix(-170, 170, corte), 0)[0], c[2]];
    const t1 = tremor(a, [HIT], 26, 0.45), t2 = tremor(a, [T_CARIMBO], 10, 0.3);
    return comTremor(c, [t1[0] + t2[0], t1[1] + t2[1]]);
  },
  cena: (a) => {
    const ah = congela(a, [HIT], NH);
    const { corte, abre } = snip(ah);
    const solto = a >= HIT;
    // garra: entra pela esquerda, tesoura na linha da tira; no "tirou" belisca a ponta e arranca a tira pra cima/direita
    const ent = ir(a, T.N4, C0 - 0.02, 0, 1, Easing.out(Easing.back(1.4)));
    const [cx, cy] = pontoCorte(corte);
    const puxa = ir(ah, HIT, HIT + 0.42, 0, 1, Easing.in(Easing.cubic));
    const prep = ir(a, HIT - 0.12, HIT, 0, 1, saiE);
    let gx = mix(-820, cx, ent) + (a < C1 ? Math.sin(a * 40) * 2 : 0), gy = mix(380, cy, ent) + 5 * prep;
    gx += puxa * 1100; gy += -puxa * 1250;
    const grot = mix(-30, -16, ent) + (a < C1 ? Math.sin((a - C0) / DS * Math.PI * 2) * 3 : 0) - 32 * puxa;
    // tira solta pendurada na garra (ponta direita na garra)
    const pend = solto ? -38 * Easing.out(Easing.quad)(c01((ah - HIT) / 0.3)) + balanco(ah, [HIT + 0.3], 7, 2.2, 3) : 0;
    const ev: Estouro[] = [
      ...snipsT.map((t, i): Estouro => [t, pontoCorte((i + 1) / NSNIP)[0], TIRA.y + (i % 2 ? 40 : -40), 3, 0.7]),
      [T_SOLTA, -TIRA.w / 2, TIRA.y, 9, 1.4], [T_SOLTA, TIRA.w / 2, TIRA.y, 7, 1.2],
    ];
    const ck = ir(a, T_CARIMBO, T_CARIMBO + 0.12, 0, 1, Easing.in(Easing.quad));
    return (
      <g>
        <Mesa />
        <Biblia
          abre={1} folhas={[1, 1, 1]}
          pagina={<PaginaSalmo marca={1} corte={solto ? 1 : Math.min(corte, 0.995)} semTira={solto} />}
          sobre={
            <g>
              <Anjos a={a} />
              {/* sombra da garra na página */}
              {!solto && <g transform={`translate(${gx + 26} ${gy + 34}) rotate(${grot}) scale(0.95)`} opacity={0.22}><g filter="url(#bri2)"><Garra abre={abre} /></g></g>}
              {solto && (
                <g transform={`translate(${gx} ${gy}) rotate(${pend})`}>
                  <g transform={`translate(${-TIRA.w / 2 - 4} 0)`}><Tira marca={1} /></g>
                </g>
              )}
              <g transform={`translate(${gx} ${gy}) rotate(${grot}) scale(0.95)`}><Garra abre={solto ? 0 : abre} /></g>
              <Farelos a={a} ev={ev} />
              {/* estouro no puxão */}
              {a >= HIT && a < HIT + 0.2 && (
                <g stroke={L} strokeWidth={6} strokeLinecap="round">
                  {Array.from({ length: 10 }, (_, i) => { const an = (i / 10) * Math.PI * 2, r0 = 360 + 80 * c01((a - HIT) / 0.2); return <path key={i} d={`M${f1(Math.cos(an) * r0)} ${f1(TIRA.y + Math.sin(an) * r0 * 0.35)} L${f1(Math.cos(an) * (r0 + 70))} ${f1(TIRA.y + Math.sin(an) * (r0 + 70) * 0.35)}`} />; })}
                </g>
              )}
              {ck > 0 && <g transform={`translate(120 330) rotate(-13) scale(${mix(2.3, 1, ck)})`} opacity={c01(ck * 2.5)}><Carimbo texto="CORTADO" /></g>}
            </g>
          }
        />
      </g>
    );
  },
  hud: (a) => (
    <g>
      <defs>
        <linearGradient id="pgSombraT" x1="0" x2="1"><stop offset="0" stopColor="#2f2140" stopOpacity={0.75} /><stop offset="0.6" stopColor="#2f2140" stopOpacity={0} /></linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill="url(#pgSombraT)" opacity={ir(a, T.N4, C0, 0, 0.8) * (1 - ir(a, HIT + 0.2, HIT + 0.6, 0, 0.6))} />
      {a >= HIT && <rect width={1080} height={1920} fill="#fffaf0" opacity={ir(a, HIT, HIT + 0.16, 0.75, 0)} />}
    </g>
  ),
};

// ------------------------------------------------------------------ N5 — a tira solta, "TEM DONO", v1, as asas
const T5 = T.N5 - 0.2;
const T5B = W5.salmo - 0.18; // "O salmo começa…"
const T5C = M.aquele - 0.06;  // ilustração
const FundoNoite: React.FC<{ a: number; quente?: number }> = ({ a, quente = 0 }) => (
  <g>
    <defs>
      <radialGradient id="pgNoite" cx="50%" cy="45%" r="70%"><stop offset="0" stopColor="#56405e" /><stop offset="0.6" stopColor="#33263f" /><stop offset="1" stopColor="#1d1626" /></radialGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#pgNoite)" />
    {quente > 0.01 && <ellipse cx={540} cy={930} rx={520} ry={420} fill="#ffcf73" opacity={0.45 * quente} filter="url(#nev2)" />}
    {Array.from({ length: 26 }, (_, i) => {
      const x = (rnd(i) * 1200 + a * (10 + rnd(i + 3) * 18)) % 1180 - 50, y = (rnd(i + 7) * 2000 - a * (14 + rnd(i + 2) * 24) % 2000 + 2000) % 2000;
      return <circle key={i} cx={x} cy={y} r={2 + rnd(i + 5) * 3.5} fill="#fff1c9" opacity={0.25 + 0.35 * Math.abs(Math.sin(a * 1.3 + i))} />;
    })}
  </g>
);
/** etiqueta de bagagem pendurada (furo no topo, na origem) */
const EtiquetaMala: React.FC = () => (
  <g>
    <path d="M-150 40 L-110 0 L110 0 L150 40 L150 210 L-150 210 Z" fill="rgba(43,29,23,0.25)" transform="translate(10 14)" />
    <path d="M-150 40 L-110 0 L110 0 L150 40 L150 210 L-150 210 Z" fill="#dcb072" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-132 48 L-100 18 L100 18 L132 48 L132 192 L-132 192 Z" fill="none" stroke="#a9773d" strokeWidth={2.6} strokeDasharray="10 8" />
    <circle cx={0} cy={30} r={15} fill="#f3e2bd" stroke={L} strokeWidth={4} />
    <circle cx={0} cy={30} r={6} fill="#2b1d17" />
    <text x={0} y={108} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill={L} letterSpacing={4}>TEM</text>
    <text x={0} y={180} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={78} fill={VERM} letterSpacing={3}>DONO</text>
  </g>
);
/** raios de luz girando devagar (centro na origem) */
const Raios: React.FC<{ a: number; r: number; op: number; n?: number; cor?: string }> = ({ a, r, op, n = 14, cor = "#ffe39a" }) => (op <= 0.01 ? null : (
  <g transform={`rotate(${a * 9})`} opacity={op}>
    {Array.from({ length: n }, (_, i) => {
      const g0 = (i / n) * Math.PI * 2, g1 = g0 + Math.PI / n * 0.55;
      return <path key={i} d={`M0 0 L${f1(Math.cos(g0) * r)} ${f1(Math.sin(g0) * r)} L${f1(Math.cos(g1) * r)} ${f1(Math.sin(g1) * r)} Z`} fill={cor} />;
    })}
  </g>
));

const TIRA5 = { x: 540, y: 930, s: 1.42 };
const N5a: Plano = {
  de: T5, fundo: "nenhum",
  cam: (a) => camK(a, [[T5, 1.0, 540, 960], [M.isso, 1.04, 540, 940], [M.dono, 1.06, 540, 960], [T5B, 1.09, 540, 960]]),
  cena: (a) => {
    // a tira sobe de dentro do buraco da página (continuidade do CTA) e fica flutuando, legível
    const sobe = ir(a, T5, T5 + 0.6, 0, 1, Easing.out(Easing.back(1.2)));
    const pgx = 540, pgy = 1080, pgs = 1.0;
    const bob = Math.sin(a * 2.1) * 12, rot = Math.sin(a * 1.3) * 2.2 - 1.5;
    const tx = mix(pgx, TIRA5.x, sobe), ty = mix(pgy + TIRA.y * pgs, TIRA5.y, sobe) + bob * sobe;
    const ts = mix(pgs, TIRA5.s, sobe), vira = (1 - sobe) * 0.9 * Math.cos(sobe * 3);
    const brilho = ir(a, M.promessa - 0.05, M.promessa + 0.3, 0, 1);
    // etiqueta TEM DONO: cai presa por um barbante e balança
    const td = M.dono - 0.08;
    const cai = ir(a, td, td + 0.32, 0, 1, Easing.out(Easing.back(1.7)));
    const ang = a < td ? 0 : 6 - 26 * Math.exp(-2.4 * (a - td)) * Math.cos((a - td) * 7.5);
    const furoL: [number, number] = [190, TIRA.h / 2 - 4]; // ponto da tira onde amarra o barbante
    const fio = 120;
    return (
      <g>
        <FundoNoite a={a} quente={brilho} />
        {/* a página com o buraco, escura e desfocada no fundo */}
        <g opacity={1 - 0.6 * sobe}>
          <filter id="pgDesf"><feGaussianBlur stdDeviation={5} /></filter>
          <g transform={`translate(${pgx} ${pgy}) scale(${pgs}) rotate(-3)`} filter="url(#pgDesf)"><PaginaSalmo corte={1} semTira /></g>
          <rect x={-300} y={-300} width={1680} height={2520} fill="#1d1626" opacity={0.5} />
        </g>
        <g transform={`translate(${TIRA5.x} ${TIRA5.y})`}><Raios a={a} r={760} op={0.16 * brilho} cor="#ffd77a" /></g>
        <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot * sobe)})`}>
          {/* barbante + etiqueta */}
          {cai > 0 && (
            <g transform={`scale(${ts})`}>
              <g transform={`translate(${furoL[0]} ${furoL[1]}) rotate(${f1(ang)})`}>
                <g>
                  <path d={`M0 0 C-14 ${f1(fio * cai * 0.4)} 12 ${f1(fio * cai * 0.6)} 0 ${f1(fio * cai + 30)}`} fill="none" stroke="#b8432e" strokeWidth={5} strokeLinecap="round" />
                  <g transform={`translate(0 ${f1(fio * cai)}) scale(${f1(mix(0.25, 0.92, c01(cai * 1.4)))})`}><EtiquetaMala /></g>
                </g>
                <circle r={7} fill="#b8432e" stroke={L} strokeWidth={3} />
              </g>
            </g>
          )}
          <Tira marca={1} s={ts} vira={vira} brilho={brilho * (0.75 + 0.25 * Math.sin(a * 6))} />
        </g>
        {brilho > 0 && <Brilhos a={a} pts={[[160, 830, 20 * brilho], [930, 870, 24 * brilho], [300, 1050, 14 * brilho], [820, 760, 16 * brilho], [560, 770, 12 * brilho]]} cor="#fff3b0" />}
      </g>
    );
  },
  hud: (a) => {
    const k = pk(a, M.porque1 - 0.08, 0.4), sai = ir(a, M.promessa - 0.35, M.promessa - 0.1, 1, 0);
    const bate = 1 + 0.18 * Math.exp(-6 * Math.max(0, a - M.isso)) * (a > M.isso ? 1 : 0) + 0.04 * Math.sin(a * 7);
    if (k <= 0.001 || sai <= 0.001) return null;
    return (
      <g opacity={sai}>
        <g transform={`translate(540 600) scale(${k * bate * sai}) rotate(${-6 + Math.sin(a * 2.4) * 4})`}>
          <text y={120} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={340} fill={VERM} stroke={TINTA} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">?</text>
        </g>
        {[[-1, 0.12], [1, 0.25]].map(([l, d]) => {
          const kk = pk(a, M.tirar + d, 0.35);
          return kk > 0 ? <g key={l} transform={`translate(${540 + l * 300} ${520 + l * 40}) scale(${kk * 0.9}) rotate(${l * 14 + Math.sin(a * 3 + l) * 6})`}><text y={50} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={150} fill="#fff6e0" stroke={TINTA} strokeWidth={10} paintOrder="stroke" opacity={0.85}>?</text></g> : null;
        })}
      </g>
    );
  },
};

const N5b: Plano = {
  de: T5B, fundo: "nenhum",
  cam: (a) => camK(a, [[T5B, 1.0, 540, 1000], [M.comeca + 0.1, 1.0, 540, 1000], [W5.dizendo + 0.35, 1.72, 540, 1000 - 196], [T5C, 1.8, 540, 1000 - 200]]),
  cena: (a) => {
    // a tira (com a etiqueta) sobe e sai; a página com o buraco sobe de baixo; a câmera vai ao v1
    const sobePg = ir(a, T5B, T5B + 0.55, 0, 1, Easing.out(Easing.cubic));
    const saiT = ir(a, T5B, T5B + 0.45, 0, 1, Easing.in(Easing.cubic));
    const foco = ir(a, M.comeca + 0.1, M.comeca + 0.45, 0, 1);
    const circ = ir(a, M.quem - 0.05, M.quem + 0.4, 0, 1, Easing.inOut(Easing.quad));
    const pgy = mix(2500, 1000, sobePg);
    return (
      <g>
        <defs>
          <radialGradient id="pgQuente" cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#f6dfae" /><stop offset="0.65" stopColor="#d9a466" /><stop offset="1" stopColor="#8e5a35" /></radialGradient>
        </defs>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#pgQuente)" />
        <g transform={`translate(540 ${pgy})`}>
          <PaginaSalmo corte={1} semTira foco={foco > 0.5 ? "1" : null} />
          {foco > 0.01 && foco < 0.99 && <g opacity={foco > 0.5 ? 1 - foco : foco}><PaginaSalmo corte={1} semTira foco={foco > 0.5 ? null : "1"} /></g>}
          {/* círculo vermelho à mão em "Aquele que habita" */}
          <path d="M-290 -230 C-336 -268 -250 -310 -140 -308 C-20 -306 44 -288 32 -258 C22 -226 -80 -216 -170 -218 C-262 -220 -324 -240 -302 -274 C-290 -290 -262 -298 -228 -302" fill="none" stroke={VERM} strokeWidth={7} strokeLinecap="round" {...tracoK(circ)} />
        </g>
        {saiT < 1 && (
          <g transform={`translate(${TIRA5.x} ${TIRA5.y - saiT * 1300}) rotate(${-1.5 - saiT * 10})`}>
            <Tira marca={1} s={TIRA5.s} brilho={0.6} />
            <g transform={`scale(${TIRA5.s}) translate(190 35) rotate(8)`}>
              <path d="M0 0 C-14 48 12 72 0 150" fill="none" stroke="#b8432e" strokeWidth={5} />
              <g transform="translate(0 120) scale(0.92)"><EtiquetaMala /></g>
            </g>
          </g>
        )}
      </g>
    );
  },
  hud: (a) => <Etiqueta texto="SALMO 91:1" de={q(M.comeca)} x={540} y={318} tam={58} rot={-2} />,
};

// ilustração Sl 91:1,4 — a casinha na fenda da rocha, debaixo das asas, na tempestade
const ROCHA = "#8f7c6c", ROCHA2 = "#77665a", ROCHA3 = "#9e8976";
const Chuva: React.FC<{ a: number; op?: number }> = ({ a, op = 1 }) => (
  <g stroke="#d5ddf0" strokeWidth={3.4} strokeLinecap="round" opacity={0.55 * op}>
    {Array.from({ length: 70 }, (_, i) => {
      const x0 = rnd(i) * 1400 - 160, sp = 1500 + rnd(i + 1) * 700;
      const y = ((rnd(i + 2) * 2100 + a * sp) % 2100) - 100, x = x0 - (y * 0.22);
      return <path key={i} d={`M${f1(x)} ${f1(y)} l-12 52`} />;
    })}
  </g>
);
const Casinha: React.FC<{ a: number; olha: number; espia: number }> = ({ a, olha, espia }) => {
  const luz = 0.85 + 0.15 * Math.sin(a * 9) * Math.sin(a * 5.3);
  return (
    <g>
      <ellipse cx={0} cy={4} rx={150} ry={16} fill="#2b1d17" opacity={0.3} />
      <ellipse cx={20} cy={-90} rx={220} ry={170} fill="#ffcf73" opacity={0.35 * luz} filter="url(#nev2)" />
      {/* corpo */}
      <path d="M-110 0 L-110 -150 L110 -150 L110 0 Z" fill="#efdcb4" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-110 -100 L110 -100 M-110 -50 L110 -50" stroke={L} strokeWidth={2.4} opacity={0.18} />
      {/* telhado */}
      <path d="M-134 -140 L0 -250 L134 -140 Z" fill="#b4573b" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-100 -160 L0 -236 L100 -160" fill="none" stroke="#8f3f2a" strokeWidth={3} opacity={0.6} />
      {/* porta */}
      <path d="M-82 0 L-82 -88 Q-56 -116 -30 -88 L-30 0 Z" fill="#8a5631" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
      <circle cx={-40} cy={-44} r={4} fill="#e3b150" stroke={L} strokeWidth={2} />
      {/* janela com luz e a ovelha espiando */}
      <clipPath id="pgJanela"><rect x={4} y={-122} width={84} height={74} rx={8} /></clipPath>
      <rect x={4} y={-122} width={84} height={74} rx={8} fill="#ffd773" opacity={luz} />
      <g clipPath="url(#pgJanela)">
        <ellipse cx={46} cy={-84} rx={50} ry={40} fill="#fff3c0" opacity={0.6 * luz} />
        <Ov a={a} x={46} y={mix(40, -6, espia)} s={0.36} expr={espia > 0.9 ? "feliz" : "doce"} olho={[olha * 20, -6]} maoE={[-30, -150]} maoD={[30, -150]} />
      </g>
      <rect x={4} y={-122} width={84} height={74} rx={8} fill="none" stroke={L} strokeWidth={4.5} />
      <path d="M46 -122 L46 -48" stroke={L} strokeWidth={4} opacity={espia > 0.5 ? 0 : 1} />
      <path d="M-2 -46 L94 -46" stroke={L} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};
const N5c: Plano = {
  de: T5C, fundo: "nenhum",
  cam: (a) => camK(a, [[T5C, 1.08, 540, 1010], [M.esconderijo, 1.1, 540, 1030], [M.altissimo, 1.16, 540, 1060], [T.N6 - 0.2, 1.3, 540, 1120]]),
  cena: (a) => {
    // asas: entram abertas lá em cima e, no "esconderijo", descem e cobrem a fenda
    const entra = ir(a, T5C, T5C + 0.5, 0, 1, Easing.out(Easing.back(1.3)));
    const fecha = ir(a, M.esconderijo - 0.12, M.esconderijo + 0.35, 0, 1, Easing.out(Easing.back(1.5)));
    const rot = mix(-34, 36, fecha) + Math.sin(a * 4.2) * (1 - fecha) * 5;
    const flap = Math.sin(a * 4.2) * (1 - fecha) * 0.6 + fecha * 0.4;
    const gloria = ir(a, M.altissimo - 0.1, M.altissimo + 0.5, 0, 1);
    const espia = ir(a, T5C + 0.35, T5C + 0.75, 0, 1, Easing.out(Easing.back(1.6)));
    return (
      <g>
        <defs>
          <linearGradient id="pgTemp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#363a57" /><stop offset="0.55" stopColor="#5d5d78" /><stop offset="1" stopColor="#867c8f" /></linearGradient>
          <mask id="pgSemChuva" maskUnits="userSpaceOnUse" x={-300} y={-300} width={1680} height={2520}>
            <rect x={-300} y={-300} width={1680} height={2520} fill="#fff" />
            <path d={`M${540 - 520 * fecha} 1400 L${540 - 420 * fecha} ${mix(1400, 900, fecha)} L540 ${mix(1400, 700, fecha)} L${540 + 420 * fecha} ${mix(1400, 900, fecha)} L${540 + 520 * fecha} 1400 Z`} fill="#000" />
          </mask>
        </defs>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#pgTemp)" />
        <ellipse cx={540} cy={420} rx={500} ry={300} fill="#fff4cf" opacity={0.5 * gloria} filter="url(#nev2)" />
        <g transform="translate(540 380)"><Raios a={a} r={1100} op={0.25 * gloria} n={18} cor="#ffe9a8" /></g>
        <Nuvem2 x={170} y={330} s={2.6} cor="#6f6d86" linha="#2e2a3a" op={0.95} />
        <Nuvem2 x={900} y={300} s={2.3} cor="#77738b" linha="#2e2a3a" op={0.95} espelha />
        <Nuvem2 x={560} y={240} s={1.8} cor="#5f5d76" linha="#2e2a3a" op={0.9} />
        <g mask="url(#pgSemChuva)"><Chuva a={a} /></g>
        {/* rochas e a fenda */}
        <path d="M384 760 Q540 930 742 742 L694 820 L682 900 L678 1336 L406 1336 L402 860 Z" fill="#41352f" />
        <path d="M384 760 Q540 930 742 742" fill="none" stroke={L} strokeWidth={5} />
        <ellipse cx={540} cy={1200} rx={170} ry={200} fill="#ffcf73" opacity={0.3} filter="url(#nev2)" />
        <path d="M-120 1920 L-120 700 L40 640 L150 596 L262 618 L334 680 L384 760 L402 860 L406 1336 L420 1920 Z" fill={ROCHA} stroke={L} strokeWidth={6} strokeLinejoin="round" />
        <path d="M1200 1920 L1200 760 L1060 690 L940 656 L822 690 L742 742 L694 820 L682 900 L678 1336 L664 1920 Z" fill={ROCHA2} stroke={L} strokeWidth={6} strokeLinejoin="round" />
        <path d="M40 640 L150 596 L262 618 L334 680 L250 700 L150 680 Z M940 656 L1060 690 L1200 760 L1200 800 L1050 740 L940 700 L822 690 Z" fill="#a8968a" opacity={0.75} />
        <path d="M150 596 L190 760 L110 900 L160 1060 M334 680 L300 820 L350 960 M262 618 L250 700 M940 656 L900 800 L980 940 L930 1100 M742 742 L780 880 M1060 690 L1100 860" fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.4} />
        <path d="M384 760 L402 860 L406 1336" fill="none" stroke="#2b1d17" strokeWidth={14} opacity={0.25} />
        <path d="M-120 1920 L-120 1430 L200 1366 L405 1336 L678 1336 L900 1372 L1200 1446 L1200 1920 Z" fill={ROCHA3} stroke={L} strokeWidth={6} strokeLinejoin="round" />
        <path d="M60 1470 L240 1420 L330 1450 M760 1400 L900 1420 L1000 1470 M200 1700 L320 1660 M700 1720 L860 1690" fill="none" stroke={L} strokeWidth={3.4} opacity={0.3} strokeLinecap="round" />
        <g transform="translate(540 1336)"><Casinha a={a} olha={Math.sin(a * 0.9) * 0.5} espia={espia} /></g>
        {/* as asas */}
        <g transform={`translate(540 ${mix(520, 720, entra * 0.5 + fecha * 0.5)}) scale(${0.95 * entra})`} opacity={c01(entra * 3)}>
          <Asas rot={rot} flap={flap} dx={26} s={0.98} brilho={0.25 + 0.4 * gloria} />
        </g>
        {gloria > 0 && <Brilhos a={a} pts={[[300, 760, 16 * gloria], [790, 740, 18 * gloria], [540, 960, 12 * gloria], [190, 1000, 10 * gloria], [900, 1020, 12 * gloria]]} cor="#fff3b0" />}
      </g>
    );
  },
  hud: (a) => (
    <g>
      <Etiqueta texto="SALMO 91:1,4" de={q(T5C + 0.15)} x={540} y={300} tam={54} rot={2} />
      <Quadro x={540} y={470} linhas={[{ t: "HABITA", tam: 128, cor: VERM }]} rot={-3} k={pk(a, M.habita - 0.08, 0.38)} />
    </g>
  ),
};

// ------------------------------------------------------------------ F1b — a tira volta e as asas abraçam a página
const TF0 = M.emF - 0.25;
const T_ENCAIXA = WF.teus - 0.02;
const PGF = { x: 540, y: 940, s: 0.8 };
const AS_ROT = 88, AS_DX = 200, AS_S = 1.3;
const F1b: Plano = {
  de: TF0, fundo: "gloria",
  cam: (a) => comTremor(camK(a, [[TF0, 1.0, 540, 960], [T_ENCAIXA, 1.04, 540, 960], [M.eleF, 1.06, 540, 960], [T.F2 - 0.2, 1.1, 540, 960]]), tremor(a, [T_ENCAIXA], 12, 0.35)),
  cena: (a) => {
    const encaixou = a >= T_ENCAIXA;
    // voo da tira em arco, girando e virando, até o buraco (coordenadas locais da página)
    const [vx, vy, ang] = arco(a, TF0, T_ENCAIXA, [820, -980], [0, TIRA.y], 160, Easing.out(Easing.quad));
    const p = c01((a - TF0) / (T_ENCAIXA - TF0));
    const giro = mix(-200, 0, Easing.out(Easing.cubic)(p)), vira = Math.sin(p * Math.PI * 2.5) * (1 - p) * 0.9;
    const sq = amassa(a, [T_ENCAIXA], 0.07, 0.4);
    const brilho = encaixou ? Math.max(ir(a, T_ENCAIXA, T_ENCAIXA + 0.25, 0, 1) * (1 - 0.4 * ir(a, M.caminhosF + 0.3, M.eleF, 0, 1)), 0.6 + 0.4 * ir(a, M.eleF, M.guarda + 0.2, 0, 1)) : 0;
    const abraca = ir(a, M.eleF - 0.1, M.eleF + 0.42, 0, 1, Easing.out(Easing.back(1.4)));
    const asas = c01((a - M.eleF + 0.1) / 0.15);
    const anel = a - T_ENCAIXA;
    const bob = Math.sin(a * 1.8) * 6;
    // rastro de brilhos atrás da tira
    const rastro: [number, number, number][] = !encaixou ? [1, 2, 3, 4].map((i) => { const [x, y] = arco(a - i * 0.05, TF0, T_ENCAIXA, [820, -980], [0, TIRA.y], 160, Easing.out(Easing.quad)); return [x + (i % 2 ? 30 : -30), y, 18 - i * 3]; }) : [];
    return (
      <g>
        <ellipse cx={540} cy={940} rx={520} ry={640} fill="#fff4cf" opacity={0.6 * brilho} filter="url(#nev2)" />
        <g transform="translate(540 900)"><Raios a={a} r={1200} op={0.3 * brilho} n={18} /></g>
        <g transform={`translate(${PGF.x} ${PGF.y + bob}) scale(${PGF.s * sq[0]} ${PGF.s * sq[1]})`}>
          {/* asas atrás da página (as penas de dentro aparecem pelas bordas) */}
          {asas > 0 && (
            <g transform={`translate(0 ${mix(-250, -330, abraca)})`} opacity={asas}>
              <Asas rot={mix(-60, AS_ROT, abraca)} flap={abraca * 0.5} dx={AS_DX} s={AS_S} brilho={abraca} />
            </g>
          )}
          <PaginaSalmo corte={1} semTira={!encaixou} volta={encaixou ? 1 : 0} brilho={brilho} />
          {!encaixou && (
            <g transform={`translate(${f1(vx)} ${f1(vy)}) rotate(${f1(giro + ang * 0.15 * (1 - p))})`}>
              <Tira marca={1} vira={vira} s={mix(1.25, 1, p)} brilho={0.35} />
            </g>
          )}
          {!encaixou && <Brilhos a={a} pts={rastro} cor="#fff3b0" />}
          {/* anel de luz no encaixe */}
          {anel > 0 && anel < 0.6 && <ellipse cx={0} cy={TIRA.y} rx={340 + anel * 500} ry={60 + anel * 160} fill="none" stroke="#fff1b0" strokeWidth={14 * (1 - anel / 0.6)} opacity={1 - anel / 0.6} />}
          {encaixou && <Farelos a={a} ev={[[T_ENCAIXA, -300, TIRA.y, 6, 0.9], [T_ENCAIXA, 300, TIRA.y, 6, 0.9]]} />}
          {encaixou && <Brilhos a={a} pts={[[-300, TIRA.y - 70, 22 * c01(anel / 0.2)], [310, TIRA.y - 60, 24 * c01(anel / 0.2)], [0, TIRA.y - 90, 16 * c01(anel / 0.25)], [-150, -260, 14 * brilho], [180, 380, 14 * brilho], [-260, 420, 12 * brilho]]} cor="#fff3b0" />}
        </g>
      </g>
    );
  },
  hud: () => <Etiqueta texto="SALMO 91:11" de={q(TF0 + 0.1)} x={540} y={318} tam={58} rot={-2} />,
};

export const PLANOS_PAGINA: Plano[] = [N3, N4, N5a, N5b, N5c, F1b];
void PAG;
