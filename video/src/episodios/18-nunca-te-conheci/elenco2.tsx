// Ep. 18 — peças da PARTE 2 (item 1 "CHAMAR DE SENHOR"): igreja por dentro (madeira + vitral, quente e contida),
// lenço das ovelhas da congregação, balão "SENHOR!", notas, coração com cadeado (raio-X de papel), controle remoto e coroa.
// Estilo Mascote v2: traço #3b2416, cor chapada, sombra mínima. `CoracaoCadeado18` é reaproveitado pela PARTE 3 (I2f).
import React from "react";
import { Fio, laPath, Somb } from "../../estilo/v2/base";
import { FONTE } from "../../estilo/tintaPapel";

const L = "#3b2416";
type Pt = [number, number];
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);

/** paleta do item 1: madeira e reboco quentes, vitral dessaturado (dourado vivo fica para o item 4) */
export const IGR = {
  reboco: "#ecd3a6", rebocoS: "#dcbd8a", madeira: "#a86d40", madeiraE: "#87532f", madeiraC: "#c08452", piso: "#9c6239",
  vitral: ["#c47a5a", "#d6aa5c", "#7e9ea3", "#9a7590", "#93a573", "#cf9a6a"], chumbo: "#4a3324", luz: "#fff0cc",
} as const;

// ------------------------------------------------------------------------------------------------ igreja
/** vitral em arco (centro da base em 0,0; w × h). `luz` 0..1 acende um pouco os vidros. */
const Vitral: React.FC<{ w: number; h: number; seed?: number; luz?: number }> = ({ w, h, seed = 0, luz = 0.5 }) => {
  const r = w / 2;
  const arco = `M${-w / 2} 0 L${-w / 2} ${-h + r} A${r} ${r} 0 0 1 ${w / 2} ${-h + r} L${w / 2} 0 Z`;
  const cols = 3, rows = 5;
  const id = `vt${seed}`;
  return (
    <g>
      <defs><clipPath id={id}><path d={arco} /></clipPath></defs>
      <path d={arco} fill={IGR.madeiraE} stroke={L} strokeWidth={8} transform="scale(1.12 1.04)" />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => {
          const cor = IGR.vitral[(i * 2 + j + seed) % IGR.vitral.length];
          const x0 = -w / 2 + (j * w) / cols, y0 = -((i + 1) * h) / rows;
          return <rect key={`${i}${j}`} x={x0} y={y0} width={w / cols} height={h / rows} fill={cor} />;
        }))}
        {/* losango no meio e cruzinha no alto */}
        <path d={`M0 ${-h * 0.62} L${w * 0.3} ${-h * 0.42} L0 ${-h * 0.22} L${-w * 0.3} ${-h * 0.42} Z`} fill="#e9cf8e" stroke={IGR.chumbo} strokeWidth={5} />
        <path d={`M0 ${-h * 0.5} L0 ${-h * 0.34} M-14 ${-h * 0.44} L14 ${-h * 0.44}`} stroke={IGR.chumbo} strokeWidth={6} strokeLinecap="round" />
        <rect x={-w / 2} y={-h} width={w} height={h} fill={IGR.luz} opacity={0.18 + 0.3 * luz} />
        {/* chumbo */}
        {Array.from({ length: cols - 1 }, (_, j) => <path key={`v${j}`} d={`M${-w / 2 + ((j + 1) * w) / cols} 0 L${-w / 2 + ((j + 1) * w) / cols} ${-h}`} stroke={IGR.chumbo} strokeWidth={5} />)}
        {Array.from({ length: rows - 1 }, (_, i) => <path key={`h${i}`} d={`M${-w / 2} ${-((i + 1) * h) / rows} L${w / 2} ${-((i + 1) * h) / rows}`} stroke={IGR.chumbo} strokeWidth={5} />)}
        <Fio d={`M${-w * 0.3} ${-h * 0.8} q${w * 0.2} ${-h * 0.08} ${w * 0.32} ${-h * 0.04}`} sw={6} op={0.45} cor="#fffaf0" />
      </g>
      <path d={arco} fill="none" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      {/* parapeito */}
      <path d={`M${-w / 2 - 24} 0 L${w / 2 + 24} 0 L${w / 2 + 16} 22 L${-w / 2 - 16} 22 Z`} fill={IGR.madeiraC} stroke={L} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

/** rosácea redonda (centro na origem) */
const Rosacea: React.FC<{ r: number; luz?: number }> = ({ r, luz = 0.5 }) => (
  <g>
    <circle r={r + 16} fill={IGR.madeiraE} stroke={L} strokeWidth={7} />
    {Array.from({ length: 8 }, (_, i) => {
      const a0 = (i * Math.PI) / 4, a1 = ((i + 1) * Math.PI) / 4;
      return <path key={i} d={`M0 0 L${f1(Math.cos(a0) * r)} ${f1(Math.sin(a0) * r)} A${r} ${r} 0 0 1 ${f1(Math.cos(a1) * r)} ${f1(Math.sin(a1) * r)} Z`} fill={IGR.vitral[i % IGR.vitral.length]} stroke={IGR.chumbo} strokeWidth={5} />;
    })}
    <circle r={r} fill={IGR.luz} opacity={0.18 + 0.3 * luz} />
    <circle r={r * 0.32} fill="#e9cf8e" stroke={IGR.chumbo} strokeWidth={5} />
    <circle r={r} fill="none" stroke={L} strokeWidth={5} />
  </g>
);

/** cruz de madeira lisa (base na origem) */
export const CruzMadeira: React.FC<{ h?: number }> = ({ h = 300 }) => (
  <g strokeLinejoin="round">
    <rect x={-17} y={-h} width={34} height={h} rx={4} fill={IGR.madeiraC} stroke={L} strokeWidth={5} />
    <rect x={-h * 0.33} y={-h * 0.76} width={h * 0.66} height={32} rx={4} fill={IGR.madeiraC} stroke={L} strokeWidth={5} />
    <Somb d={`M5 ${-h} L17 ${-h} L17 0 L5 0 Z`} op={0.16} />
  </g>
);

/**
 * Igreja por dentro (tela 1920×1080): reboco quente em cima, lambri de madeira embaixo, pilares, viga do teto,
 * 2 vitrais em arco + rosácea com a cruz, feixes de luz suaves e piso de tábuas.
 * `lavado` 0..1 clareia (fundo de close); `luz` 0..1 = força dos feixes do vitral; `porta` (0..1) desenha a porta lateral à direita
 * (x 1720) abrindo, com `portaDentro` (quem está no vão) entre a luz e a folha.
 */
export const IgrejaFundo18: React.FC<{ a: number; lavado?: number; luz?: number; porta?: number; portaDentro?: React.ReactNode; semCruz?: boolean }> = ({ a, lavado = 0, luz = 0.6, porta, portaDentro, semCruz }) => (
  <g>
    {/* reboco */}
    <rect x={-100} y={-100} width={2120} height={900} fill={IGR.reboco} />
    <rect x={-100} y={-100} width={2120} height={210} fill={IGR.rebocoS} opacity={0.5} />
    {/* viga do teto + caibros */}
    <rect x={-100} y={-40} width={2120} height={96} fill={IGR.madeiraE} stroke={L} strokeWidth={6} />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => <path key={i} d={`M${-60 + i * 200} 56 L${-60 + i * 200} -40`} stroke={L} strokeWidth={3} opacity={0.5} />)}
    {/* vitrais e rosácea */}
    <g transform="translate(430 560)"><Vitral w={210} h={400} seed={0} luz={luz} /></g>
    <g transform="translate(1490 560)"><Vitral w={210} h={400} seed={3} luz={luz} /></g>
    <g transform="translate(960 230)"><Rosacea r={104} luz={luz} /></g>
    {!semCruz && <g transform="translate(960 640)"><CruzMadeira h={290} /></g>}
    {/* pilares */}
    {[150, 720, 1200, 1770].map((x) => (
      <g key={x}>
        <rect x={x - 34} y={50} width={68} height={760} fill={IGR.madeira} stroke={L} strokeWidth={6} />
        <rect x={x - 46} y={50} width={92} height={34} fill={IGR.madeiraE} stroke={L} strokeWidth={5} />
        <Somb d={`M${x + 10} 84 L${x + 34} 84 L${x + 34} 810 L${x + 10} 810 Z`} op={0.16} />
      </g>
    ))}
    {/* lambri */}
    <rect x={-100} y={600} width={2120} height={220} fill={IGR.madeira} stroke={L} strokeWidth={6} />
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-40 + i * 92} 612 L${-40 + i * 92} 810`} stroke={L} strokeWidth={2.6} opacity={0.4} />)}
    <rect x={-100} y={596} width={2120} height={22} fill={IGR.madeiraC} stroke={L} strokeWidth={5} />
    {/* porta lateral (à direita): `porta` 0 = fechada, 1 = aberta com a luz de fora */}
    {porta !== undefined && (
      <g transform="translate(1720 800)">
        <path d="M-160 0 L-160 -440 Q0 -540 160 -440 L160 0 Z" fill={IGR.madeiraE} stroke={L} strokeWidth={7} />
        <path d="M-128 0 L-128 -420 Q0 -506 128 -420 L128 0 Z" fill={porta > 0.02 ? "#fff3d6" : "#5c3a22"} />
        {porta > 0.02 && <ellipse cx={0} cy={-230} rx={150} ry={240} fill="#fffaf0" opacity={0.6 * c01(porta)} filter="url(#bri2)" />}
        {portaDentro}
        {/* folha (dobradiça à direita) */}
        <g transform={`translate(128 0) scale(${f1(Math.max(0.18, 1 - 0.82 * c01(porta)))} 1) translate(-128 0)`}>
          <path d="M-128 0 L-128 -420 Q0 -506 128 -420 L128 0 Z" fill={IGR.madeiraC} stroke={L} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-96 -40 L-96 -380 L-12 -400 L-12 -40 Z M12 -40 L12 -400 L96 -380 L96 -40 Z" fill="none" stroke={L} strokeWidth={3.4} opacity={0.5} />
          <circle cx={-100} cy={-210} r={9} fill={L} />
        </g>
      </g>
    )}
    {/* piso */}
    <rect x={-100} y={810} width={2120} height={400} fill={IGR.piso} stroke={L} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-100 ${850 + i * 46} L2020 ${850 + i * 46}`} stroke={L} strokeWidth={2.4} opacity={0.3} />)}
    {/* feixes de luz dos vitrais (suaves) */}
    <g opacity={0.2 + 0.22 * luz + 0.04 * Math.sin(a * 1.3)}>
      <path d="M330 170 L530 170 L900 1080 L560 1080 Z" fill={IGR.luz} filter="url(#bri2)" />
      <path d="M1390 170 L1590 170 L1760 1080 L1380 1080 Z" fill={IGR.luz} filter="url(#bri2)" />
    </g>
    {/* poeira de luz */}
    {Array.from({ length: 10 }, (_, i) => {
      const t = (a * 0.06 + i * 0.137) % 1;
      const x = 480 + (i % 2 ? 1060 : 0) + Math.sin(a * 0.7 + i) * 40 + t * 180, y = 900 - t * 700;
      return <circle key={i} cx={f1(x)} cy={f1(y)} r={3 + (i % 3)} fill="#fffaf0" opacity={0.55 * Math.sin(Math.PI * t)} />;
    })}
    {lavado > 0 && <rect x={-100} y={-100} width={2120} height={1300} fill="#f4e6c8" opacity={0.5 * lavado} />}
  </g>
);

/** banco de igreja (encosto) visto de frente; origem = centro do topo do encosto; w de largura */
export const Banco18: React.FC<{ w: number; cor?: string }> = ({ w, cor = IGR.madeiraC }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2} 70 L${-w / 2} 70 Z`} fill={cor} stroke={L} strokeWidth={6} />
    <path d={`M${-w / 2 - 12} -10 L${w / 2 + 12} -10 L${w / 2 + 12} 10 L${-w / 2 - 12} 10 Z`} fill={IGR.madeira} stroke={L} strokeWidth={5} />
    <Fio d={`M${-w / 2 + 20} 40 L${w / 2 - 20} 40`} sw={2.6} op={0.4} cor={L} />
    {[-1, 1].map((l) => <path key={l} d={`M${l * (w / 2 - 6)} 0 L${l * (w / 2 - 6)} 160`} stroke={L} strokeWidth={12} />)}
  </g>
);

/** lenço colorido no pescoço (vai em objPeito da Ovelha2): identifica cada ovelha da congregação */
export const Lenco: React.FC<{ cor: string }> = ({ cor }) => (
  <g strokeLinejoin="round">
    <path d="M-40 -140 Q0 -120 40 -140 L30 -118 Q0 -104 -30 -118 Z" fill={cor} stroke={L} strokeWidth={3.6} />
    <path d="M-6 -116 L6 -116 L10 -92 L0 -86 L-10 -92 Z" fill={cor} stroke={L} strokeWidth={3.2} />
  </g>
);

// ------------------------------------------------------------------------------------------------ balão e notas
/**
 * Balão de fala "SENHOR!" (centro na origem). `k` 0..1 = pop de entrada; `cauda` = ponta do rabicho (relativa);
 * `murcha` 0..1 = esvazia (encolhe torto e cai). `forte` desenha os risquinhos de grito.
 */
export const BalaoSenhor18: React.FC<{ texto?: string; k?: number; tam?: number; cauda?: Pt; murcha?: number; forte?: boolean; fundo?: string; cor?: string }> = ({
  texto = "SENHOR!", k = 1, tam = 70, cauda = [-60, 110], murcha = 0, forte, fundo = "#fffaf0", cor = L,
}) => {
  if (k <= 0.01) return null;
  const pop = k < 1 ? 0.55 + 0.45 * k + 0.12 * Math.sin(Math.PI * k) : 1;
  const m = c01(murcha);
  const w = texto.length * tam * 0.52 + tam * 1.1, h = tam * 1.7;
  const sx = pop * (1 - 0.55 * m), sy = pop * (1 - 0.7 * m);
  const ct: Pt = [cauda[0] * 0.35, h / 2 - 4];
  return (
    <g transform={`rotate(${f1(m * -28)}) scale(${f1(sx)} ${f1(sy)})`} opacity={1 - c01((m - 0.75) / 0.25)}>
      <path d={`M${ct[0] - 22} ${ct[1]} L${cauda[0]} ${cauda[1]} L${ct[0] + 26} ${ct[1]} Z`} fill={fundo} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <ellipse rx={w / 2} ry={h / 2} fill={fundo} stroke={L} strokeWidth={5.5} />
      <path d={`M${ct[0] - 18} ${ct[1] - 3} L${ct[0] + 22} ${ct[1] - 3}`} stroke={fundo} strokeWidth={9} />
      <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} letterSpacing={1}>{texto}</text>
      {forte && k > 0.5 && <g opacity={c01((1.6 - k) * 2) || 1}>
        <Fio d={`M${-w / 2 - 18} ${-h / 2 + 4} l-26 -22 M${-w / 2 - 30} 0 l-34 0 M${w / 2 + 18} ${-h / 2 + 4} l26 -22 M${w / 2 + 30} 0 l34 0`} sw={5} op={1} cor={L} />
      </g>}
    </g>
  );
};

/** nota musical (v2) */
export const Nota18: React.FC<{ s?: number; cor?: string; dupla?: boolean }> = ({ s = 1, cor = L, dupla }) => (
  <g transform={`scale(${s})`} fill={cor} stroke="none">
    {dupla ? (
      <g>
        <ellipse cx={-22} cy={24} rx={14} ry={10} transform="rotate(-18 -22 24)" />
        <ellipse cx={16} cy={16} rx={14} ry={10} transform="rotate(-18 16 16)" />
        <rect x={-11} y={-34} width={6} height={58} /><rect x={27} y={-42} width={6} height={58} />
        <path d="M-11 -34 L33 -42 L33 -30 L-11 -22 Z" />
      </g>
    ) : (
      <g><ellipse cx={-10} cy={22} rx={15} ry={11} transform="rotate(-18 -10 22)" /><rect x={1} y={-36} width={6} height={58} /><path d="M1 -36 C22 -32 30 -16 24 2 C22 -12 14 -18 7 -20 Z" /></g>
    )}
  </g>
);

/** notas saindo de um ponto (boca), subindo em S e sumindo; `ritmo` notas por segundo */
export const NotasSaindo: React.FC<{ a: number; x: number; y: number; de?: number; ritmo?: number; s?: number; lado?: number; cor?: string; seed?: number; ate?: number }> = ({
  a, x, y, de = -99, ritmo = 1.6, s = 1, lado = 1, cor = L, seed = 0, ate = 1e9,
}) => {
  const vida = 1.6;
  const n = Math.ceil(vida * ritmo) + 1;
  const base = Math.floor(a * ritmo);
  return (
    <g>
      {Array.from({ length: n }, (_, j) => {
        const i = base - j, t0 = i / ritmo;
        if (t0 < de || t0 > ate) return null;
        const t = (a - t0) / vida;
        if (t < 0 || t > 1) return null;
        const px = x + lado * (30 + t * 150 * s) + Math.sin(t * 7 + i + seed) * 18 * s, py = y - t * 230 * s;
        return <g key={i} transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(lado * 12 + Math.sin(t * 5 + i) * 14)})`} opacity={Math.sin(Math.PI * Math.min(1, t * 1.2))}><Nota18 s={s * (0.8 + 0.3 * t)} cor={cor} dupla={(i + seed) % 3 === 0} /></g>;
      })}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------ coração com cadeado
/** elo de corrente (centro na origem, deitado no eixo x) */
const Elo: React.FC<{ rot: number; cor: string }> = ({ rot, cor }) => (
  <g transform={`rotate(${f1(rot)})`}><rect x={-17} y={-9} width={34} height={18} rx={9} fill="none" stroke={L} strokeWidth={10} /><rect x={-17} y={-9} width={34} height={18} rx={9} fill="none" stroke={cor} strokeWidth={5} /></g>
);
/** corrente reta de p0 a p1 */
const Corrente: React.FC<{ p0: Pt; p1: Pt; cor?: string }> = ({ p0, p1, cor = "#a7a2a8" }) => {
  const d = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), ang = (Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180) / Math.PI;
  const n = Math.max(2, Math.round(d / 27));
  return (
    <g>
      {Array.from({ length: n + 1 }, (_, i) => {
        const t = i / n;
        return <g key={i} transform={`translate(${f1(p0[0] + (p1[0] - p0[0]) * t)} ${f1(p0[1] + (p1[1] - p0[1]) * t)})`}><Elo rot={ang + (i % 2 ? 0 : 0)} cor={cor} />{i % 2 === 1 && <rect x={-4} y={-11} width={8} height={22} rx={4} fill={cor} stroke={L} strokeWidth={3} transform={`rotate(${f1(ang)})`} />}</g>;
      })}
    </g>
  );
};

/** cadeado de ferro (origem = centro do corpo); `aberto` 0..1 sobe e gira a alça */
export const CadeadoFerro: React.FC<{ aberto?: number; s?: number }> = ({ aberto = 0, s = 1 }) => {
  const ab = c01(aberto);
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`translate(${f1(ab * 14)} ${f1(-ab * 30)}) rotate(${f1(ab * 24)} 30 -30)`}>
        <path d="M-30 -20 L-30 -52 A30 30 0 0 1 30 -52 L30 -20" fill="none" stroke={L} strokeWidth={22} />
        <path d="M-30 -20 L-30 -52 A30 30 0 0 1 30 -52 L30 -20" fill="none" stroke="#b3aeb4" strokeWidth={11} />
      </g>
      <path d="M-50 -26 L50 -26 Q56 -26 56 -20 L56 46 Q56 54 48 54 L-48 54 Q-56 54 -56 46 L-56 -20 Q-56 -26 -50 -26 Z" fill="#8f8a93" stroke={L} strokeWidth={6} />
      <Somb d="M20 -26 L56 -26 L56 54 L20 54 Z" op={0.18} />
      <path d="M-40 -14 L-40 38" stroke="#c9c5cc" strokeWidth={6} opacity={0.7} />
      <circle cx={0} cy={8} r={11} fill={L} />
      <path d="M-4 12 L-7 36 L7 36 L4 12 Z" fill={L} />
    </g>
  );
};

/**
 * CORAÇÃO COM CADEADO (centro na origem, ≈ 260 × 230 com s = 1). Duas correntes em X por cima e o cadeado no cruzamento.
 * `aberto` 0..1: o cadeado abre e as correntes caem (para a parte 3 / final, se precisar). `pulso` 0..1 = batida (escala);
 * `treme` px (alguém bateu); `apagado` 0..1 escurece o vermelho (coração fechado, frio).
 */
export const CoracaoCadeado18: React.FC<{ s?: number; aberto?: number; pulso?: number; treme?: number; apagado?: number }> = ({ s = 1, aberto = 0, pulso = 0, treme = 0, apagado = 0 }) => {
  const ab = c01(aberto);
  const cai = c01((ab - 0.35) / 0.65);
  const cor = apagado > 0 ? mixCor("#c9544a", "#8a5a5a", c01(apagado)) : "#c9544a";
  const sp = 1 + 0.07 * pulso;
  return (
    <g transform={`translate(${f1(treme)} 0) scale(${f1(s * sp)})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 108 C-80 60 -140 6 -128 -56 C-116 -122 -36 -128 0 -66 C36 -128 116 -122 128 -56 C140 6 80 60 0 108 Z" fill={cor} stroke={L} strokeWidth={7} />
      <Somb d="M40 -100 C90 -110 140 -60 120 0 C100 50 50 80 0 108 C60 50 90 0 80 -50 C76 -76 60 -94 40 -100 Z" op={0.2} />
      <path d="M-84 -86 C-100 -74 -106 -54 -100 -36" stroke="#f0a99e" strokeWidth={11} fill="none" />
      {/* correntes em X */}
      <g opacity={1 - cai} transform={`translate(0 ${f1(cai * 140)})`}>
        <Corrente p0={[-150, -60]} p1={[140, 70]} />
        <Corrente p0={[150, -60]} p1={[-140, 70]} />
      </g>
      <g transform={`translate(0 ${f1(16 + cai * 160)}) rotate(${f1(cai * 30)})`} opacity={1 - c01((cai - 0.7) / 0.3)}><CadeadoFerro aberto={ab * 1.6} s={0.95} /></g>
    </g>
  );
};
const mixCor = (c1: string, c2: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [a, b] = [p(c1), p(c2)];
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

/**
 * Raio-X de papel (tela 1920×1080): filme azul-escuro com grade fraca e vinheta; o torso da Ovelha de terno em giz
 * (lã em lóbulos, gola em V, gravata, crachá) contornando a tela. `k` 0..1 = quanto o giz já foi "desenhado".
 */
export const RaioX18: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => {
  const giz = "#cfe3ea";
  const corpo = laPath(960, 980, 820, 640, 22, 5, 0.12);
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1300} fill="#25304a" />
      {Array.from({ length: 13 }, (_, i) => <path key={`g${i}`} d={`M${-40 + i * 160} -100 L${-40 + i * 160} 1200`} stroke="#33415f" strokeWidth={2} />)}
      {Array.from({ length: 8 }, (_, i) => <path key={`h${i}`} d={`M-100 ${40 + i * 150} L2020 ${40 + i * 150}`} stroke="#33415f" strokeWidth={2} />)}
      <g opacity={k}>
        {/* torso (lã) em giz */}
        <path d={corpo} fill={giz} opacity={0.06} />
        <path d={corpo} fill="none" stroke={giz} strokeWidth={7} opacity={0.75} strokeDasharray="34 10" strokeDashoffset={f1(-a * 12)} />
        {/* costelas */}
        {[-1, 1].map((l) => [0, 1, 2].map((i) => <path key={`${l}${i}`} d={`M${960 + l * 150} ${560 + i * 110} Q${960 + l * 420} ${520 + i * 120} ${960 + l * 620} ${640 + i * 120}`} stroke={giz} strokeWidth={6} fill="none" opacity={0.28} />))}
        {/* gola em V + gravata (é ela) */}
        <path d="M640 340 L960 600 L1280 340" stroke={giz} strokeWidth={8} fill="none" opacity={0.6} strokeLinejoin="round" />
        <path d="M930 360 L990 360 L1010 560 L960 610 L910 560 Z" stroke={giz} strokeWidth={6} fill="none" opacity={0.4} strokeLinejoin="round" />
      </g>
      {/* vinheta */}
      <rect x={-100} y={-100} width={2120} height={1300} fill="none" stroke="#141a2a" strokeWidth={260} opacity={0.55} filter="url(#nev2)" />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------ controle remoto e coroa
/**
 * Controle remoto (origem = onde o casco segura, na parte de baixo). Aponta para cima (≈ 70 × 210).
 * `aperta` 0..1 afunda o botão vermelho; `luz` 0..1 acende o LED e solta as ondinhas.
 */
export const ControleRemoto18: React.FC<{ aperta?: number; luz?: number; s?: number }> = ({ aperta = 0, luz = 0, s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {luz > 0.01 && [0, 1, 2].map((i) => (
      <path key={i} d={`M${-20 - i * 14} ${-196 - i * 16} Q0 ${-212 - i * 22} ${20 + i * 14} ${-196 - i * 16}`} stroke="#c8392b" strokeWidth={5} fill="none" opacity={luz * (1 - i * 0.25)} />
    ))}
    <path d="M-34 -168 Q-36 -186 -20 -188 L20 -188 Q36 -186 34 -168 L38 10 Q38 26 22 26 L-22 26 Q-38 26 -38 10 Z" fill="#4b4552" stroke={L} strokeWidth={6} />
    <Somb d="M10 -188 L34 -168 L38 10 L22 26 L10 26 Z" op={0.22} />
    <circle cx={0} cy={-182} r={6} fill={luz > 0.3 ? "#ff6a4a" : "#7b3a34"} stroke={L} strokeWidth={2.4} />
    {/* botão vermelho grande */}
    <g transform={`translate(0 ${f1(-138 + 4 * aperta)})`}>
      <circle r={17} fill={L} transform="translate(0 4)" />
      <circle r={17} fill="#d0402f" stroke={L} strokeWidth={4} transform={`translate(0 ${f1(4 * aperta)})`} />
      <circle r={6} cx={-5} cy={-5 + 4 * aperta} fill="#f08a78" opacity={0.8} />
    </g>
    {/* teclinhas */}
    {[0, 1, 2].map((r) => [-1, 0, 1].map((c) => <rect key={`${r}${c}`} x={c * 20 - 7} y={-96 + r * 24} width={14} height={12} rx={4} fill="#e9dccb" stroke={L} strokeWidth={2.4} />))}
    <rect x={-16} y={-18} width={32} height={10} rx={5} fill="#e9dccb" stroke={L} strokeWidth={2.4} />
  </g>
);

/** coroa ocre (sem brilho; base no centro da origem, w ≈ 120) */
export const Coroa18: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M-60 0 L-66 -70 L-34 -36 L0 -84 L34 -36 L66 -70 L60 0 Z" fill="#cf9f4a" stroke={L} strokeWidth={5} />
    <path d="M-62 -16 L62 -16 L60 0 L-60 0 Z" fill="#b98a38" stroke={L} strokeWidth={4} />
    {[[-66, -70], [0, -84], [66, -70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="#e8c77a" stroke={L} strokeWidth={3.4} />)}
    <circle cx={0} cy={-40} r={9} fill="#b4452f" stroke={L} strokeWidth={3} />
    <Fio d="M-44 -30 l8 -14" sw={4} op={0.5} cor="#f3dfa6" />
  </g>
);

/** "CLIC!" curtinho do botão (centro na origem); k 0..1 entra e some */
export const Clic: React.FC<{ k: number; texto?: string; tam?: number }> = ({ k, texto = "CLIC!", tam = 56 }) =>
  k > 0.01 && k < 0.99 ? (
    <g transform={`scale(${f1(0.7 + 0.5 * Math.sin(Math.PI * Math.min(1, k * 1.5)))}) rotate(-8)`} opacity={Math.sin(Math.PI * k) * 1.2 > 1 ? 1 : Math.sin(Math.PI * k) * 1.2}>
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill="#c8392b" stroke="#fffaf0" strokeWidth={10} paintOrder="stroke">{texto}</text>
    </g>
  ) : null;

/** "TOC TOC" das batidas (centro na origem); k 0..1 entra e some */
export const TocToc18: React.FC<{ k: number; tam?: number; cor?: string }> = ({ k, tam = 64, cor = "#fffaf0" }) =>
  k > 0.01 && k < 0.99 ? (
    <g transform={`rotate(-8) scale(${f1(0.75 + 0.4 * Math.sin(Math.PI * k))})`} opacity={Math.min(1, Math.sin(Math.PI * k) * 1.6)}>
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke="#25304a" strokeWidth={10} paintOrder="stroke" letterSpacing={2}>TOC TOC</text>
    </g>
  ) : null;
