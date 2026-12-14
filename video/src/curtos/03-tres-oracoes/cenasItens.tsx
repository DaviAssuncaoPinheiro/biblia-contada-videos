// Curto 03 — cenas de Ana (oração sem som), do item 2 (homem ajoelhado preso por uma corrente), de Jó orando pelos amigos
// e da corrente que se parte no "solta". Tudo em coordenadas do quadro vertical (1080x1920); chão das cenas em y≈1450.
import { React, Easing, COR, FONTE, Etiqueta, amassa, Brilhos, Impacto, ir, q, PopIn, pk, Coracao, Quadro, Halo, M, T, VERM, TINTA, VERDE, L, HOMEM, JO, AMIGO, ANA2, Feixe, Cabec, Ps, w } from "./comum";
import type { Plano, Pt } from "./comum";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { manga } from "../../estilo/v2/base";
import { Ovelha2, Lamparina2, M as PAL } from "../../estilo/v2/ovelha2";
import { Tenda2, Flores2, Tufos, Palmeira2 } from "../../estilo/v2/cenario2";
import { acao, arco, balanco, congela, tremor, QuadroImpacto, Rastro, SS } from "../../estilo/dinamica";
import type { OpAcao } from "../../estilo/dinamica";
import { Em, pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";

// ------------------------------------------------------------------ marcas de tempo próprias (além de M)
const W2 = { orou: w("P1b", "orou"), boca: w("P1b", "boca"), deusJ: w("P2b", "Deus"), oracaoJ: w("P2b", "oração"), voce2: w("P2c", "você", 2) };

// ------------------------------------------------------------------ utilidades
const FPS = 30;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const mixP = (p: Pt, r: Pt, k: number): Pt => [mix(p[0], r[0], k), mix(p[1], r[1], k)];
/** pseudo-aleatório fixo por índice (0..1) */
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
type Chave = [number, Pt];
/** pose por chaves: cada troca usa `acao` (antecipa, dispara, passa do ponto, assenta) */
const pose = (a: number, p0: Pt, chaves: Chave[], o: OpAcao = {}): Pt => chaves.reduce<Pt>((p, [t, alvo]) => mixP(p, alvo, acao(a, t, 0, 1, o)), p0);
/** respiração: [sx, sy] com pivô nos pés */
const respira = (a: number, fase = 0, amp = 1): [number, number] => { const s = Math.sin(a * 2.3 + fase); return [1 - 0.004 * amp * s, 1 + 0.008 * amp * s]; };
const vezes = (p: [number, number], r: [number, number]): [number, number] => [p[0] * r[0], p[1] * r[1]];
/** abertura da boca de quem reza baixinho (0..1, irregular) */
const murmura = (a: number) => c01(Math.sin(a * 13.1) * (0.55 + 0.45 * Math.sin(a * 4.3 + 1)));

// ------------------------------------------------------------------ pessoa ajoelhada
const AFUNDA = 78; // canela no chão: a pessoa desce 78 (unidades locais) e o pano se acomoda no chão
/** barra da túnica acomodada no chão, com os joelhos marcados (k = quanto está ajoelhado) */
const Barra: React.FC<{ k: number; cor: string }> = ({ k, cor }) => {
  const w = 60 + 44 * k, t = -32 * k, wt = 56;
  const d = `M${-wt} ${t} C${-wt - 4} ${t * 0.4} ${-w + 10} ${-6 * k} ${-w} ${5} C${-w + 6} ${13} ${-w * 0.45} ${15} 0 ${14} C${w * 0.45} ${15} ${w - 6} ${13} ${w} ${5} C${w - 10} ${-6 * k} ${wt + 4} ${t * 0.4} ${wt} ${t}`;
  return (
    <g>
      <path d={`${d} Z`} fill={cor} />
      <path d={`M${-w + 6} 6 C${-w * 0.4} 12 ${w * 0.4} 12 ${w - 6} 6 L${w - 4} 12 C${w * 0.4} 18 ${-w * 0.4} 18 ${-w + 4} 12 Z`} fill={L} opacity={0.12} />
      <path d={d} fill="none" stroke={L} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M-54 ${2 - 2 * k} Q-31 ${-22 * k} -8 ${2 - 2 * k} M8 ${2 - 2 * k} Q31 ${-22 * k} 54 ${2 - 2 * k}`} fill="none" stroke={L} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
      <path d={`M-40 ${t + 6} Q-46 ${t * 0.4} -62 ${-2} M40 ${t + 6} Q46 ${t * 0.4} 62 ${-2} M0 ${t + 10} L0 ${-14 * k}`} fill="none" stroke={L} strokeWidth={2.6} strokeLinecap="round" opacity={0.35} />
    </g>
  );
};
type PP = Omit<Pessoa2Props, "id" | "piscar">;
/** Pessoa v2 de joelhos (frontal): o tronco desce AFUNDA, a barra da túnica se espalha no chão com os joelhos marcados.
 *  `j` 1 = ajoelhado, 0 = de pé (no meio, levantando; abaixo de 0 = pulinho). `frente` vem nas coordenadas locais da Pessoa2. */
const Ajoelhado: React.FC<PP & { id: string; a: number; x: number; y: number; s: number; j?: number; ss?: [number, number]; fecha?: boolean; frente?: React.ReactNode; k?: number }> = ({ id, a, x, y, s, j = 1, ss = [1, 1], fecha, frente, k = 3, ...p }) => {
  const J = AFUNDA * j, jj = c01(j);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {jj > 0.02 && <ellipse cx={0} cy={8} rx={mix(96, 116, jj)} ry={14} fill={L} opacity={0.16 * jj} />}
      <SS s={ss}>
        <clipPath id={`${id}cj`}><rect x={-600} y={-1400} width={1200} height={jj > 0.02 ? 1400 : 1480} /></clipPath>
        <g clipPath={`url(#${id}cj)`}><g transform={`translate(0 ${J})`}><Pessoa2 id={id} piscar={fecha || pisca(a, k)} {...p} /></g></g>
        {jj > 0.02 && <Barra k={jj} cor={p.tunica ?? "#fffaf0"} />}
        {frente && <g transform={`translate(0 ${J})`}>{frente}</g>}
      </SS>
    </g>
  );
};
/** lábios mexendo (oração em voz baixa), por cima da boca da Pessoa2 */
const Labios: React.FC<{ o: number; vira?: number; incl?: number; barba?: boolean }> = ({ o, vira = 0, incl = 0, barba }) => (o < 0.15 ? null : (
  <g transform={`rotate(${incl} 0 -246) translate(${vira * 14} 0)`}>
    <ellipse cx={0} cy={barba ? -263 : -268.5} rx={5.4} ry={1.6 + 5 * o} fill={PAL.boca} stroke={L} strokeWidth={2.6} />
  </g>
));

// ------------------------------------------------------------------ corrente
const ACO = "#a19db0", ACO_E = "#7f7a8f", ACO2 = "#e4e1ec";
const PASSO = 27;
type Elo = { x: number; y: number; ang: number };
/** elos ao longo de uma catenária de comprimento `comp` entre p0 e p1 (y para baixo); esticada quando comp ≤ distância */
function catenaria(p0: Pt, p1: Pt, comp: number, passo = PASSO, chao = Infinity): Elo[] {
  const n = Math.max(2, Math.round(comp / passo));
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], d = Math.hypot(dx, dy);
  const out: Elo[] = [];
  if (comp <= d * 1.002 || Math.abs(dx) < 2) {
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; out.push({ x: p0[0] + dx * t, y: Math.min(chao, p0[1] + dy * t), ang }); }
    return out;
  }
  const flip = dx < 0;
  const A = flip ? p1 : p0, B = flip ? p0 : p1;
  const h = B[0] - A[0], v = -(B[1] - A[1]);
  const alvo = Math.sqrt(comp * comp - v * v);
  const f = (a: number) => { const u = h / (2 * a); return u > 300 ? Infinity : 2 * a * Math.sinh(u) - alvo; };
  let lo = h / 2000, hi = h * 2000;
  for (let i = 0; i < 80; i++) { const m = Math.sqrt(lo * hi); if (f(m) > 0) lo = m; else hi = m; }
  const a = Math.sqrt(lo * hi);
  const x0 = (A[0] + B[0]) / 2 - a * Math.atanh(v / comp);
  const c = -A[1] - a * Math.cosh((A[0] - x0) / a);
  const s1 = Math.sinh((A[0] - x0) / a);
  for (let i = 0; i < n; i++) {
    const s = ((i + 0.5) / n) * comp, sA = flip ? comp - s : s;
    const u = Math.asinh(sA / a + s1);
    const x = x0 + a * u, y = -(a * Math.cosh(u) + c);
    const ang = (Math.atan2(-Math.sinh(u), 1) * 180) / Math.PI;
    out.push({ x, y: Math.min(chao, y), ang: y >= chao ? 0 : ang });
  }
  return out;
}
/** um elo: `face` = de frente (argola vazada) ou de lado (barrinha); `deit` achata (elo caído no chão) */
const EloD: React.FC<{ x: number; y: number; ang: number; face: boolean; p?: number; deit?: number; op?: number }> = ({ x, y, ang, face, p = PASSO, deit = 0, op = 1 }) => {
  const w = p * 0.36;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1 ${1 - 0.42 * deit}) rotate(${ang.toFixed(1)})`} opacity={op}>
      {face ? (
        <g fill="none">
          <ellipse rx={p * 0.8} ry={p * 0.5} stroke={L} strokeWidth={w + 8} />
          <ellipse rx={p * 0.8} ry={p * 0.5} stroke={ACO} strokeWidth={w} />
          <path d={`M${-p * 0.52} ${-p * 0.42} Q0 ${-p * 0.62} ${p * 0.52} ${-p * 0.42}`} stroke={ACO2} strokeWidth={w * 0.34} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <rect x={-p * 0.88} y={-w / 2 - 4} width={p * 1.76} height={w + 8} rx={(w + 8) / 2} fill={L} />
          <rect x={-p * 0.88 + 4} y={-w / 2} width={p * 1.76 - 8} height={w} rx={w / 2} fill={ACO_E} />
          <path d={`M${-p * 0.52} ${-w * 0.14} L${p * 0.52} ${-w * 0.14}`} stroke={ACO2} strokeWidth={w * 0.26} strokeLinecap="round" opacity={0.85} />
        </g>
      )}
    </g>
  );
};
const CorrenteD: React.FC<{ elos: Elo[] }> = ({ elos }) => (
  <g>
    {elos.map((e, i) => (i % 2 ? <EloD key={i} {...e} face={false} /> : null))}
    {elos.map((e, i) => (i % 2 ? null : <EloD key={i} {...e} face />))}
  </g>
);
/** argola chumbada no chão (origem = ponto no chão) */
const Argola: React.FC = () => (
  <g>
    <ellipse cx={0} cy={4} rx={62} ry={13} fill={L} opacity={0.18} />
    <path d="M-50 0 C-50 -14 50 -14 50 0 C50 12 -50 12 -50 0 Z" fill="#6c6779" stroke={L} strokeWidth={4.5} />
    {[-32, 32].map((x) => <circle key={x} cx={x} cy={-1} r={4.5} fill="#4e4a5a" stroke={L} strokeWidth={2.4} />)}
    <path d="M-16 -6 L-16 -18 C-16 -30 16 -30 16 -18 L16 -6" fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" />
    <path d="M-16 -6 L-16 -18 C-16 -30 16 -30 16 -18 L16 -6" fill="none" stroke={ACO_E} strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={0} cy={-40} rx={22} ry={27} fill="none" stroke={L} strokeWidth={19} />
    <ellipse cx={0} cy={-40} rx={22} ry={27} fill="none" stroke={ACO} strokeWidth={10} />
    <path d="M-12 -60 Q0 -68 12 -60" stroke={ACO2} strokeWidth={3.4} fill="none" strokeLinecap="round" />
  </g>
);
/** algema no pulso (local da mão, girada no sentido do braço); `aberta` 0..1 abre as duas metades */
const Algema: React.FC<{ aberta?: number }> = ({ aberta = 0 }) => (
  <g>
    {[-1, 1].map((l) => (
      <g key={l} transform={`rotate(${l * 38 * aberta} 0 ${l * -22})`}>
        <path d={`M-9 0 L-9 ${l * 20} Q-9 ${l * 25} -4 ${l * 25} L4 ${l * 25} Q9 ${l * 25} 9 ${l * 20} L9 0 Z`} fill={ACO} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
        <path d={`M-4 ${l * 4} L-4 ${l * 19}`} stroke={ACO2} strokeWidth={2.6} strokeLinecap="round" />
      </g>
    ))}
    <circle cx={0} cy={0} r={3.4} fill="#5c5868" stroke={L} strokeWidth={2} />
  </g>
);

/** voo de um elo solto: parábola com gravidade, um quique e descanso no chão. Devolve [x, y, ângulo, deitado] */
type Voo = { x: number; y: number; ang: number; vx: number; vy: number; w: number; chao: number };
const G = 2900;
function voa(v: Voo, t: number): [number, number, number, number] {
  if (t <= 0) return [v.x, v.y, v.ang, 0];
  const t1 = (-v.vy + Math.sqrt(v.vy * v.vy + 2 * G * Math.max(0, v.chao - v.y))) / G;
  if (t <= t1) return [v.x + v.vx * t, v.y + v.vy * t + (G * t * t) / 2, v.ang + v.w * t, 0];
  const x1 = v.x + v.vx * t1, vy1 = v.vy + G * t1, a1 = v.ang + v.w * t1;
  const vyb = -vy1 * 0.3, vxb = v.vx * 0.4, t2 = (-2 * vyb) / G;
  if (t <= t1 + t2) { const u = t - t1; return [x1 + vxb * u, v.chao + vyb * u + (G * u * u) / 2, a1 + v.w * 0.35 * u, c01(u / t2)]; }
  const u = t - t1 - t2, fr = 1 - Math.exp(-7 * u);
  const aR = a1 + v.w * 0.35 * t2, aF = Math.round(aR / 180) * 180;
  return [x1 + vxb * t2 + vxb * 0.1 * fr, v.chao, mix(aR, aF, fr), 1];
}

// ------------------------------------------------------------------ cômodo de pedra com janela de postigos
const JAN = { x: 540, y0: 600, y1: 960, r: 150 };
const arcoJan = (pad: number) => {
  const { x, y0, y1, r } = JAN, R = r + pad;
  return `M${x - R} ${y1 + pad * 0.3} L${x - R} ${y0 + r} A${R} ${R} 0 0 1 ${x + R} ${y0 + r} L${x + R} ${y1 + pad * 0.3} Z`;
};
/** postigo de madeira (metade da janela); `l` −1 esquerda, 1 direita; `abre` 0..1 gira na dobradiça até deitar na parede */
const Postigo: React.FC<{ l: number; abre: number }> = ({ l, abre }) => {
  const { x, y0, y1, r } = JAN, xh = x + l * r;
  const sx = 1 - 1.6 * abre, costas = sx < 0;
  const d = l < 0 ? `M${x - r} ${y1} L${x - r} ${y0 + r} A${r} ${r} 0 0 1 ${x} ${y0} L${x} ${y1} Z` : `M${x + r} ${y1} L${x + r} ${y0 + r} A${r} ${r} 0 0 0 ${x} ${y0} L${x} ${y1} Z`;
  return (
    <g transform={`translate(${xh} 0) scale(${sx} 1) translate(${-xh} 0)`}>
      <path d={d} fill={costas ? "#6f4426" : "#8f5c35"} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {[0.25, 0.5, 0.75].map((f) => <path key={f} d={`M${xh - l * r * f} ${y0 + (f > 0.6 ? 30 : 70)} L${xh - l * r * f} ${y1 - 6}`} stroke={L} strokeWidth={3} opacity={0.35} />)}
      <path d={`M${xh - l * 10} ${y0 + 190} L${x + l * 8} ${y0 + 190} M${xh - l * 10} ${y1 - 50} L${x + l * 8} ${y1 - 50} M${xh - l * 12} ${y1 - 52} L${x + l * 10} ${y0 + 192}`} stroke="#5e3a20" strokeWidth={9} strokeLinecap="round" />
      <circle cx={x + l * 22} cy={(y0 + y1) / 2 + 40} r={6} fill="#c99538" stroke={L} strokeWidth={2.4} />
    </g>
  );
};
/** sala: parede de pedra, nicho com lamparina, janela com postigos, piso; `abre` abre os postigos, `luz` enche a sala de sol, `frio` escurece a sala (não a pessoa) */
const Sala: React.FC<{ a: number; abre: number; luz: number; frio: number }> = ({ a, abre, luz, frio }) => {
  const { x, y0, y1, r } = JAN;
  const blocos: string[] = [];
  for (let row = 0, yy = 236; yy < 1330; row++, yy += 92) {
    blocos.push(`M-400 ${yy} L1480 ${yy}`);
    for (let xx = -400 + (row % 2) * 92; xx < 1480; xx += 184) blocos.push(`M${xx} ${yy} L${xx} ${yy + 92}`);
  }
  const fresta = (1 - c01(abre * 4)) * (0.75 + 0.25 * Math.sin(a * 5));
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={1740} fill="#dcc6a2" />
      <path d={blocos.join(" ")} stroke={L} strokeWidth={3} opacity={0.12} />
      <Halo x={x} y={(y0 + y1) / 2 + 80} r={460} cor="#fff1c2" op={0.75 * luz} />
      {/* janela */}
      <path d={arcoJan(28)} fill="#c7ad86" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d={arcoJan(0)} fill={luz > 0.01 ? "#d6ecf4" : "#cfe0e6"} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <clipPath id="salaJan"><path d={arcoJan(0)} /></clipPath>
      <g clipPath="url(#salaJan)">
        <circle cx={x + 30} cy={y0 + 150} r={58} fill="#fff3c4" stroke="#e2b85a" strokeWidth={4} />
        <circle cx={x + 30} cy={y0 + 150} r={150} fill="#fff6d0" opacity={0.8} filter="url(#bri2)" />
        <path d={`M${x - r} ${y1 - 70} C${x - 60} ${y1 - 120} ${x + 40} ${y1 - 60} ${x + r} ${y1 - 100} L${x + r} ${y1} L${x - r} ${y1} Z`} fill="#b7cf98" stroke={L} strokeWidth={3} />
      </g>
      <rect x={x - r - 40} y={y1 - 2} width={2 * r + 80} height={26} rx={6} fill="#bea27a" stroke={L} strokeWidth={4.5} />
      <Postigo l={-1} abre={abre} />
      <Postigo l={1} abre={abre} />
      {fresta > 0.01 && (
        <g opacity={fresta}>
          <path d={`M${x} ${y0 + 6} L${x} ${y1 - 4}`} stroke="#fff4c6" strokeWidth={7} strokeLinecap="round" />
          <Halo x={x} y={(y0 + y1) / 2} r={120} cor="#fff2c0" op={0.55} />
        </g>
      )}
      {/* nicho com lamparina (luz quente à esquerda, equilibra a argola da direita) */}
      <g transform="translate(205 1010)">
        <Halo x={0} y={-30} r={150} cor="#ffcf7a" op={0.45 + 0.08 * Math.sin(a * 9)} />
        <path d="M-62 40 L-62 -60 A62 62 0 0 1 62 -60 L62 40 Z" fill="#b49670" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
        <rect x={-74} y={36} width={148} height={18} rx={5} fill="#bea27a" stroke={L} strokeWidth={4} />
        <g transform={`translate(0 36) scale(1.7 ${1.7 + 0.05 * Math.sin(a * 11)})`}><Lamparina2 /></g>
      </g>
      {/* piso */}
      <rect x={-400} y={1330} width={1880} height={1100} fill="#b99470" />
      <path d={[1372, 1428, 1500, 1590, 1700].map((yy) => `M-400 ${yy} L1480 ${yy}`).join(" ") + " " + [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((k) => `M${540 + k * 130} 1330 L${540 + k * 130 * 2.6} 1900`).join(" ")} stroke={L} strokeWidth={3} opacity={0.16} />
      <rect x={-400} y={1316} width={1880} height={24} fill="#9a7652" stroke={L} strokeWidth={4} />
      {/* sol que entra pela janela */}
      {luz > 0.01 && (
        <g opacity={luz}>
          <path d={`M${x - r + 10} ${y0 + 120} L${x + r - 10} ${y0 + 120} L${x + 300} 1480 L${x - 300} 1480 Z`} fill="#fff1c0" opacity={0.42} filter="url(#bri2)" />
          <ellipse cx={x} cy={1462} rx={330} ry={64} fill="#fff3c8" opacity={0.5} filter="url(#bri2)" />
          {Array.from({ length: 12 }, (_, i) => {
            const g = (i / 12) * Math.PI * 2 + a * 0.12, R0 = r + 50, R1 = r + 170 + 30 * Math.sin(a * 2 + i);
            return <path key={i} d={`M${x + Math.cos(g) * R0} ${y0 + r + Math.sin(g) * R0} L${x + Math.cos(g) * R1} ${y0 + r + Math.sin(g) * R1}`} stroke="#f6d98a" strokeWidth={9} strokeLinecap="round" opacity={0.55} />;
          })}
        </g>
      )}
      {frio > 0.01 && <rect x={-400} y={-400} width={1880} height={2800} fill="#424b7c" opacity={0.24 * frio} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};
/** tapete de oração (centro no chão) */
const Tapete: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-196 -52 L196 -52 L236 58 L-236 58 Z" fill="#b8432e" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M-170 -38 L170 -38 L204 44 L-204 44 Z" fill="none" stroke="#f0c768" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-140 -24 L140 -24 L168 30 L-168 30 Z" fill="none" stroke="#f0c768" strokeWidth={2.6} opacity={0.7} />
    <path d={Array.from({ length: 24 }, (_, i) => { const xx = -226 + i * 19.6; return `M${xx} 60 L${xx - 2} 74`; }).join(" ")} stroke="#e6cf9a" strokeWidth={4} strokeLinecap="round" />
  </g>
);

// ------------------------------------------------------------------ cena da corrente (planos 10 e 12)
const XH = 520, YH = 1452, SH = 1.75;
const ANEL: Pt = [826, 1452], PRESO: Pt = [826, 1404]; // argola no chão; ponto onde o último elo engata
const COMP = 392;
const REZA_E: Pt = [-14, -206], REZA_D: Pt = [14, -206];
const ALTO_E: Pt = [-112, -334], ALTO_D: Pt = [112, -334];
const mundoH = (l: Pt, J: number, ss: [number, number]): Pt => [XH + SH * ss[0] * l[0], YH + SH * ss[1] * (l[1] + J)];
const localH = (w: Pt, J: number, ss: [number, number]): Pt => [(w[0] - XH) / (SH * ss[0]), (w[1] - YH) / (SH * ss[1]) - J];
/** ângulo do antebraço direito da Pessoa2 (o mesmo cálculo da manga) */
const angPunho = (mao: Pt) => { const omb: Pt = [46, -222]; return manga(omb, mao, mao[1] < omb[1] - 10 ? 0.16 : 0.1, 1, 15, 19).ang; };
const HIT = 5; // quadros de hit-stop

type EstadoCorrente = { maoE: Pt; maoD: Pt; ss: [number, number]; J: number; esticada: number; elos: Elo[]; punho: Pt };
/** estado do homem + corrente no instante `a` (tempo local, já com o hit-stop) */
function estadoCorrente(a: number, tS?: number, tMachuca?: number): EstadoCorrente {
  const quebrou = tS !== undefined && a > tS + 1e-6;
  // braços: rezando → (antes do "solta") puxando para cima → (no "solta") lá no alto, com sobra
  let kSobe = 0;
  if (tS !== undefined) {
    kSobe = a < tS ? 0.78 * ir(a, tS - 0.42, tS - 0.08, 0, 1, Easing.inOut(Easing.quad)) : acao(a, tS, 0.78, 1, { prep: 0, recuo: 0, dur: 0.1, sobra: 0.22, assenta: 0.55 });
  }
  const tranco = tMachuca !== undefined ? acao(a, tMachuca, 0, 1, { prep: 0.12, recuo: 0.3, dur: 0.08, sobra: 0, assenta: 0.3 }) * Math.exp(-3 * Math.max(0, a - tMachuca)) : 0;
  const sway = Math.sin(a * 1.7) * 3;
  let maoE = mixP(REZA_E, ALTO_E, kSobe);
  let maoD = mixP(REZA_D, ALTO_D, kSobe);
  if (kSobe > 0.5) { const bal = balanco(a, tS !== undefined ? [tS + 0.5] : [], 4, 0.7, 0.6); maoE = [maoE[0] - bal, maoE[1] + Math.abs(bal) * 0.4]; maoD = [maoD[0] + bal, maoD[1] + Math.abs(bal) * 0.4]; }
  maoD = [maoD[0], maoD[1] + 14 * tranco];
  // levantar (depois do "solta")
  const j = tS !== undefined ? acao(a, tS + 0.62, 1, 0, { prep: 0.2, recuo: 0.14, dur: 0.17, sobra: 0.1, assenta: 0.45 }) : 1;
  const J = AFUNDA * j;
  // corpo: respira; encolhe antes do golpe (antecipação) e estica no "solta"
  const enc = tS !== undefined ? (a < tS ? -0.035 * ir(a, tS - 0.5, tS - 0.05, 0, 1) : acao(a, tS, -0.035, 0, { prep: 0, recuo: 0, dur: 0.1, sobra: 0.9, assenta: 0.5 })) : 0;
  const ss = vezes(respira(a, 0.4, kSobe > 0.5 ? 1.6 : 1), [1 - enc * 0.6, 1 + enc]);
  // mão direita presa: a corrente não deixa passar do comprimento
  let punho = mundoH([maoD[0] + sway * 0.2, maoD[1]], J, ss);
  let esticada = 0;
  if (!quebrou) {
    const dd = Math.hypot(punho[0] - PRESO[0], punho[1] - PRESO[1]);
    if (dd > COMP) {
      esticada = 1;
      const tr = tS !== undefined ? Math.sin(a * 95) * 2.2 : 0; // tremida de força
      punho = [PRESO[0] + ((punho[0] - PRESO[0]) * COMP) / dd + tr, PRESO[1] + ((punho[1] - PRESO[1]) * COMP) / dd];
      maoD = localH(punho, J, ss);
    } else esticada = c01((dd - COMP * 0.86) / (COMP * 0.14));
  }
  const comp = COMP + (tMachuca !== undefined ? balanco(a, [tMachuca], 9, 1.1, 2.2) : 0) + Math.sin(a * 1.3) * 3 * (1 - esticada);
  const elos = catenaria(punho, PRESO, comp, PASSO, 1446);
  return { maoE, maoD, ss, J, esticada, elos, punho };
}

function CenaCorrente({ a: aReal, tS, tMachuca }: { a: number; tS?: number; tMachuca?: number }) {
  const a = tS !== undefined ? congela(aReal, [tS], HIT) : aReal; // tempo local com hit-stop
  const e = estadoCorrente(a, tS, tMachuca);
  const quebrou = tS !== undefined && a > tS + 1e-6;
  const pos = tS !== undefined ? a - tS : -1; // segundos depois do hit-stop
  const abre = tS !== undefined ? acao(a, tS + 0.02, 0, 1, { prep: 0, recuo: 0, dur: 0.16, sobra: 0.1, assenta: 0.5 }) : 0;
  const luz = tS !== undefined ? ir(a, tS, tS + 0.45, 0, 1, Easing.out(Easing.cubic)) : 0;
  const frio = 1 - luz;
  const j = e.J / AFUNDA;
  const forca = tS !== undefined && !quebrou && a > tS - 0.45;
  const expr = quebrou ? "sorri" : forca ? "clama" : tMachuca !== undefined && a > tMachuca - 0.05 && a < tMachuca + 0.7 ? "triste" : "olhos-fechados";
  const incl = quebrou ? 2 * Math.sin(a * 2.2) : -3 + 1.5 * Math.sin(a * 1.3);
  // estado na hora da quebra → voo de cada elo
  const voos = React.useMemo(() => {
    if (tS === undefined) return null;
    const e0 = estadoCorrente(tS - 1e-4, tS, tMachuca);
    const u: Pt = [PRESO[0] - e0.punho[0], PRESO[1] - e0.punho[1]], ul = Math.hypot(u[0], u[1]);
    const ux = u[0] / ul, uy = u[1] / ul, kb = 5;
    const elos: Voo[] = e0.elos.map((el, i) => {
      // chafariz de elos: todos saltam para cima, abrindo em leque a partir do ponto da quebra
      const n = e0.elos.length, leque = (i / (n - 1) - 0.5) * 2, perto = Math.exp(-Math.abs(i - kb) / 4);
      let vx = leque * 620 + (rnd(i + 20) - 0.5) * 420 + ux * 120, vy = -(1250 + 600 * rnd(i + 40)) * (0.75 + 0.25 * perto) + uy * 80;
      const tVoo = (-vy + Math.sqrt(vy * vy + 2 * G * Math.max(0, 1456 - el.y))) / G;
      const xf = el.x + vx * tVoo;
      if (xf < 110) vx = (110 - el.x) / tVoo; else if (xf > 980) vx = (980 - el.x) / tVoo;
      return { x: el.x, y: el.y, ang: el.ang, vx, vy, w: (rnd(i + 60) > 0.5 ? 1 : -1) * (600 + 900 * rnd(i + 80)), chao: 1440 + (i % 4) * 9 };
    });
    const ang = angPunho(e0.maoD);
    const algema: Voo = { x: e0.punho[0], y: e0.punho[1], ang, vx: 240, vy: -980, w: 640, chao: 1452 };
    return { elos, algema, pb: [e0.elos[kb].x, e0.elos[kb].y] as Pt };
  }, [tS, tMachuca]);
  const angA = angPunho(e.maoD);
  const algemaLocal = !quebrou ? <g transform={`translate(${e.maoD[0]} ${e.maoD[1]}) rotate(${angA})`}><Algema /></g> : null;
  return (
    <>
      <Sala a={a} abre={abre} luz={luz} frio={frio} />
      <Halo x={XH} y={1120} r={360} cor="#fff0c0" op={0.65 * luz} />
      <Tapete x={XH} y={1452} />
      <g transform={`translate(${ANEL[0]} ${ANEL[1]})`}><Argola /></g>
      <Ajoelhado id="hc" a={a} x={XH} y={YH} s={SH} j={j} ss={e.ss} {...HOMEM} expr={expr} fecha={!quebrou && expr !== "triste"} incl={incl}
        maoE={e.maoE} maoD={e.maoD}
        frente={<>
          {!quebrou && !forca && <Labios o={murmura(a)} incl={incl} barba />}
          {algemaLocal}
        </>} />
      {!quebrou && <CorrenteD elos={e.elos} />}
      {quebrou && voos && (
        <g>
          {pos < 0.25 && [3, 4, 5, 6].map((i) => <Rastro key={`r${i}`} a={aReal} n={5} larg={16} cor="#8d8896" min={40} pos={(t) => { const r = voa(voos.elos[i], congela(t, [tS!], HIT) - tS!); return [r[0], r[1]]; }} />)}
          {voos.elos.map((v, i) => { const [x, y, ang, deit] = voa(v, pos); return i % 2 ? <EloD key={i} x={x} y={y} ang={ang} face={false} deit={deit} /> : null; })}
          {voos.elos.map((v, i) => { const [x, y, ang, deit] = voa(v, pos); return i % 2 ? null : <EloD key={i} x={x} y={y} ang={ang} face deit={deit} />; })}
          {(() => { const [x, y, ang, deit] = voa(voos.algema, pos); return <g transform={`translate(${x} ${y}) scale(${SH * (1 - 0.3 * deit)}) rotate(${ang})`}><Algema aberta={c01(pos * 6)} /></g>; })()}
          <Impacto a={a} de={tS!} x={voos.pb[0]} y={voos.pb[1]} r={130} n={12} />
        </g>
      )}
      {tS !== undefined && voos && <QuadroImpacto a={aReal} t={tS} x={voos.pb[0]} y={voos.pb[1]} r={190} />}
      {quebrou && <Brilhos a={a} pts={[[250, 860, 20], [830, 840, 22], [540, 700, 16], [300, 1200, 14], [790, 1180, 16]].filter((_, i) => pos > 0.15 + i * 0.08) as [number, number, number][]} />}
      {quebrou && Array.from({ length: 10 }, (_, i) => {
        const yy = 1420 - ((a * (40 + 12 * rnd(i)) + i * 83) % 640), xx = XH - 250 + 500 * rnd(i + 3) + 18 * Math.sin(a + i);
        return <circle key={`p${i}`} cx={xx} cy={yy} r={3 + 3 * rnd(i + 5)} fill="#fff7d8" opacity={0.85 * luz} />;
      })}
      {quebrou && pos < 0.25 && <rect x={-400} y={-400} width={1880} height={2800} fill="#fffbe8" opacity={ir(pos, 0, 0.2, 0.3, 0)} />}
    </>
  );
}

// ------------------------------------------------------------------ Ana: balão sem som
const BalaoMudo: React.FC<{ a: number; risca: number; apaga: number }> = ({ a, risca, apaga }) => {
  const C = 2 * Math.PI * 50;
  return (
    <g>
      <path d="M-40 52 Q-90 104 -142 120 Q-74 104 -6 70 Z" fill={COR.papelClaro} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
      <ellipse rx={96} ry={76} fill={COR.papelClaro} stroke={TINTA} strokeWidth={6} />
      <path d="M-34 52 Q-20 62 -8 66" stroke={COR.papelClaro} strokeWidth={10} strokeLinecap="round" />
      <g opacity={1 - apaga}>
        <circle cx={-34} cy={0} r={9} fill={TINTA} />
        {[22, 40, 58].map((rr, i) => (
          <path key={rr} d={`M${-34 + rr * 0.7} ${-rr * 0.7} A${rr} ${rr} 0 0 1 ${-34 + rr * 0.7} ${rr * 0.7}`} fill="none" stroke={TINTA} strokeWidth={7} strokeLinecap="round"
            opacity={0.35 + 0.65 * c01(Math.sin(a * 6 - i * 0.9))} />
        ))}
        {risca > 0 && (
          <g fill="none" stroke={VERM} strokeWidth={10} strokeLinecap="round">
            <circle r={50} strokeDasharray={C} strokeDashoffset={C * (1 - c01(risca * 1.6))} transform="rotate(-135)" />
            <path d="M-35 35 L35 -35" strokeDasharray={100} strokeDashoffset={100 * (1 - c01((risca - 0.55) / 0.45))} />
          </g>
        )}
      </g>
    </g>
  );
};
/** lágrimas que nascem no olho, escorrem e pingam (coordenadas locais da Pessoa2, dentro da inclinação da cabeça) */
const Lagrimas: React.FC<{ a: number; k: number; incl: number }> = ({ a, k, incl }) => {
  if (k <= 0.01) return null;
  return (
    <g transform={`rotate(${incl} 0 -246)`} opacity={k}>
      {[-24, 24].map((x, i) => {
        const u = (a / 1.35 + i * 0.47) % 1;
        const cresce = c01(u / 0.16), desce = Easing.in(Easing.quad)(c01((u - 0.16) / 0.6)), cai = c01((u - 0.76) / 0.24);
        const y = -286 + 26 * desce + 70 * cai * cai, xx = x + (i ? 3 : -3) * desce;
        return <path key={i} transform={`translate(${xx} ${y}) scale(${cresce} ${cresce * (1 + 0.25 * desce)})`} d="M0 -8 q7 11 0 16 q-7 -5 0 -16 z" fill="#bfdcea" stroke={L} strokeWidth={2.2} strokeLinejoin="round" opacity={1 - cai} />;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ Jó
const Grito: React.FC<{ s?: number }> = ({ s = 1 }) => {
  const pts = Array.from({ length: 22 }, (_, i) => { const g = (i / 22) * Math.PI * 2; const r = i % 2 ? 42 : 60; return `${(Math.cos(g) * r * 1.22).toFixed(1)},${(Math.sin(g) * r).toFixed(1)}`; }).join(" ");
  return (
    <g transform={`scale(${s})`}>
      <polygon points={pts} fill={COR.papelClaro} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
      <text y={23} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={VERM}>!!</text>
    </g>
  );
};
/** leque de raios de luz (fica atrás de quem é restaurado) */
const Raios: React.FC<{ x: number; y: number; k: number; a: number; r?: number; n?: number; cor?: string }> = ({ x, y, k, a, r = 900, n = 18, cor = "#fbe3a0" }) => {
  if (k <= 0.01) return null;
  const R = r * k, dl = (Math.PI / n) * 0.48;
  return (
    <g opacity={0.5 * Math.min(1, k * 1.4)}>
      {Array.from({ length: n }, (_, i) => {
        const g = (i / n) * Math.PI * 2 + a * 0.1;
        return <path key={i} d={`M${x} ${y} L${x + Math.cos(g - dl) * R} ${y + Math.sin(g - dl) * R} L${x + Math.cos(g + dl) * R} ${y + Math.sin(g + dl) * R} Z`} fill={cor} />;
      })}
    </g>
  );
};
const XJ = 540, YJ = 1462, SJ = 1.85;
const AMIGO_E = AMIGO("#9fb681", "#f3e6c8"), AMIGO_D = AMIGO("#7fa3c4", "#e6c06a");

// ------------------------------------------------------------------ planos
export const PLANOS_ITENS: Plano[] = [
  // 4 · "Ana orou chorando no templo, sem sair som da boca, e Deus ouviu." (1 Samuel 1:13)
  {
    de: T.P1b - 0.12, fundo: "patio", cx: 550,
    cam: (a, de) => [ir(a, de, M.ouviu, 1.0, 1.12, Easing.inOut(Easing.cubic)), 540, 1000],
    hud: (a) => (
      <>
        {a > M.ana && <Etiqueta texto="ANA" de={q(M.ana)} x={196} y={760} tam={88} rot={-4} cor={COR.papelClaro} fundo={VERM} />}
        {a > M.sem - 0.1 && <Etiqueta texto="SEM SOM NENHUM" de={q(M.sem - 0.1)} x={540} y={380} tam={74} rot={-2} cor={TINTA} fundo={COR.papelClaro} />}
        {a > M.ouviu - 0.05 && <Etiqueta texto="1 SAMUEL 1:13" de={q(M.ouviu - 0.05)} x={540} y={492} tam={60} rot={2} cor={COR.papelClaro} fundo={VERDE} />}
      </>
    ),
    cena: (a) => {
      const luz = ir(a, M.deusP1 - 0.05, M.ouviu + 0.35, 0, 1, Easing.out(Easing.cubic));
      const ouviu = a >= M.ouviu + 0.05;
      const incl = ouviu ? acao(a, M.ouviu + 0.05, -6, 2, { prep: 0.15, recuo: 0.1, dur: 0.2, sobra: 0.4 }) + 0.8 * Math.sin(a * 1.4) : -6 + 1.6 * Math.sin(a * 1.25) - 2.2 * Math.exp(-5 * Math.max(0, a - M.chorando)) * (a > M.chorando ? 1 : 0);
      const ss = vezes(respira(a, 0, 1.2), amassa(a, [M.chorando, M.chorando + 0.55, M.templo + 0.3, W2.boca + 0.2], 0.03, 0.4));
      const choro = 1 - ir(a, M.ouviu, M.ouviu + 0.5, 0, 1);
      const boca = a > W2.orou - 0.1 && a < M.deusP1 ? murmura(a) : 0;
      // balão: aparece no "sem", é riscado no "som", sobe para a luz no "ouviu"
      const sobe = ir(a, M.ouviu - 0.05, M.ouviu + 0.85, 0, 1, Easing.inOut(Easing.cubic));
      const [bx, by] = arco(sobe, 0, 1, [838, 752], [548, 640], 60);
      const kb = pk(a, M.sem - 0.12, 0.4);
      return (
        <>
          <rect x={-400} y={-400} width={1880} height={2800} fill="#5b6290" opacity={0.2 * (1 - luz)} style={{ mixBlendMode: "multiply" }} />
          <Feixe x={540} k={luz} larg={300} />
          <Halo x={540} y={960} r={360} cor="#fff3c8" op={0.55 * luz} />
          <Ps id="an" a={a} x={540} y={1440} s={2.0} {...ANA2} expr={ouviu ? "sorri" : "chora"} piscar={!ouviu} lagrima={0} maoE={[-12, -210]} maoD={[12, -210]} vira={0} incl={incl} ss={ss}
            frente={<><Lagrimas a={a} k={choro} incl={incl} />{!ouviu && <Labios o={boca} incl={incl} />}</>} />
          {kb > 0.001 && sobe < 0.98 && (
            <g transform={`translate(${bx} ${by}) scale(${kb * (1 - 0.62 * sobe)}) rotate(${-4 + 3 * Math.sin(a * 2)})`} opacity={1 - c01((sobe - 0.7) / 0.28)}>
              <BalaoMudo a={a} risca={ir(a, M.som - 0.05, M.som + 0.45, 0, 1, (x) => x)} apaga={ir(a, M.ouviu - 0.05, M.ouviu + 0.3, 0, 1)} />
            </g>
          )}
          {sobe > 0.85 && <PopIn a={a} t={M.ouviu + 0.75} x={548} y={640} s={1} dur={0.5}><Brilhos a={a} pts={[[0, 0, 34]]} /></PopIn>}
          {luz > 0.01 && Array.from({ length: 9 }, (_, i) => {
            const yy = 1360 - ((a * (46 + 14 * rnd(i)) + i * 91) % 700), xx = 540 - 190 + 380 * rnd(i + 3) + 14 * Math.sin(a * 1.3 + i);
            return <circle key={i} cx={xx} cy={yy} r={3 + 3 * rnd(i + 7)} fill="#fff7d8" stroke={L} strokeWidth={1.2} opacity={0.9 * luz} />;
          })}
          {ouviu && <Brilhos a={a} pts={[[300, 880, 18], [790, 860, 20], [760, 1240, 14], [320, 1210, 13]].filter((_, i) => a > M.ouviu + 0.2 + i * 0.12) as [number, number, number][]} />}
        </>
      );
    },
  },
  // 10 · item 2: "Segunda: a oração por quem te machucou." — homem de joelhos no tapete, corrente do pulso até a argola do chão
  {
    de: T.P2a - 0.2, fundo: "nenhum",
    cam: (a, de, ate) => [ir(a, de, ate, 1.08, 1.17), 540, 1120],
    hud: (a) => <Cabec a={a} t={T.P2a - 0.15} n="2" l1="ORAR POR QUEM" l2="TE MACHUCOU" t2={M.machucou - 0.1} tam2={120} />,
    cena: (a) => <CenaCorrente a={a} tMachuca={M.machucou} />,
  },
  // 11 · "Jó orou pelos amigos que acusaram ele, e foi depois dessa oração que Deus restaurou tudo na vida dele." (Jó 42:10)
  {
    de: T.P2b - 0.12, fundo: "ep15/deserto", cx: 800,
    cam: (a, de) => [a < M.restaurou ? ir(a, de, M.restaurou, 1.0, 1.05) : ir(a, M.restaurou + 0.02, M.restaurou + 0.9, 1.05, 1.0, Easing.out(Easing.cubic)), 540, 1100],
    hud: (a) => (
      <>
        {a > M.jo && <Etiqueta texto="JÓ" de={q(M.jo)} x={540} y={652} tam={96} rot={-3} cor={COR.papelClaro} fundo={VERM} />}
        {a > M.restaurou && <Quadro x={540} y={380} rot={-2} k={pk(a, M.restaurou, 0.34)} linhas={[{ t: "RESTAUROU TUDO", tam: 104, cor: VERDE }]} />}
        {a > M.restaurou + 0.25 && <Etiqueta texto="JÓ 42:10" de={q(M.restaurou + 0.25)} x={540} y={522} tam={62} rot={2} cor={COR.papelClaro} fundo={VERDE} />}
      </>
    ),
    cena: (a) => {
      const tR = M.restaurou;
      const rest = ir(a, tR - 0.05, tR + 0.6, 0, 1, Easing.out(Easing.cubic));
      const restaurado = a >= tR;
      // Jó: mãos nos joelhos → reza ("orou") → mãos abertas para os amigos ("depois") → de pé, braços no alto ("restaurou")
      const maoE = pose(a, [-48, -116], [[M.orouJ, [-13, -208]], [M.depois, [-106, -236]], [tR, [-112, -334]]]);
      const maoD = pose(a, [48, -116], [[M.orouJ + 0.04, [13, -208]], [M.depois + 0.05, [106, -236]], [tR + 0.03, [112, -334]]]);
      const j = acao(a, tR, 1, 0, { prep: 0.2, recuo: 0.12, dur: 0.16, sobra: 0.1, assenta: 0.45 });
      const exprJ = restaurado ? "sorri" : a > M.depois ? "olhos-fechados" : a > M.orouJ ? "triste" : "triste";
      const fechaJ = !restaurado && a > M.orouJ;
      const inclJ = restaurado ? 2 * Math.sin(a * 2) : a > M.depois ? 0 : -5 + Math.sin(a * 1.2);
      const ssJ = vezes(respira(a, 1, 1.2), amassa(a, [tR + 0.33], 0.07));
      // amigos: apontam no "acusaram" (gritando), amolecem na "oração", sorriem no "tudo"
      const amigo = (l: number, atraso: number) => {
        const tA = M.acusaram + atraso;
        const aponta = acao(a, tA, 0, 1, { prep: 0.25, recuo: 0.35, dur: 0.1, sobra: 0.15 }) * (1 - acao(a, W2.oracaoJ + atraso, 0, 1, { prep: 0.1, recuo: 0, dur: 0.2, sobra: 0 }));
        const maoD2: Pt = mixP([60, -138], [132, -240], aponta);
        const maoE2: Pt = mixP([-62, -136], [-60, -176], c01(aponta * 1.2));
        const gritando = a > tA - 0.05 && a < W2.oracaoJ + atraso;
        const expr = a > M.tudo + atraso ? "sorri" : a > W2.oracaoJ + atraso ? "espanto" : gritando ? "clama" : "firme";
        const boca = gritando ? 0.3 + 0.7 * Math.abs(Math.sin((a - tA) * 13)) : undefined;
        const lean = acao(a, tA, 0, 1, { prep: 0.25, recuo: 0.35, dur: 0.1 }) * (1 - c01((a - W2.oracaoJ - atraso) / 0.4));
        const recua = acao(a, tR + atraso, 0, 1, { prep: 0.1, recuo: 0, dur: 0.15, sobra: 0.3 }) * (1 - c01((a - tR - 1) / 0.5));
        return { maoD: maoD2, maoE: maoE2, dedoD: aponta > 0.5, expr: expr as Pessoa2Props["expr"], boca, rot: (4 * lean - 3 * recua) * l };
      };
      const ae = amigo(1, 0), ad = amigo(-1, 0.12);
      const maoMundo = (m: Pt): Pt => [XJ + SJ * m[0], YJ + SJ * (m[1] + AFUNDA)];
      const coracoes: React.ReactNode[] = [];
      [0, 1, 2].forEach((i) => [-1, 1].forEach((l) => {
        const t0 = M.depois + 0.25 + i * 0.22 + (l > 0 ? 0.08 : 0), t1 = t0 + 0.75;
        if (a < t0 || a > t1 + 0.25) return;
        const p0 = maoMundo(l < 0 ? maoE : maoD), p1: Pt = [l < 0 ? 200 : 880, 1160 - i * 26];
        const [x, y] = arco(a, t0, t1, p0, p1, 130 + i * 30, Easing.inOut(Easing.quad));
        const k = pk(a, t0, 0.3) * (1 - c01((a - t1) / 0.25));
        coracoes.push(<g key={`${i}${l}`} transform={`translate(${x} ${y}) scale(${0.75 * k})`}><Coracao s={1} /></g>);
      }));
      const ovelha = (id: string, t: number, x: number, y: number, s: number, esp: boolean) => {
        if (a < t - 0.3) return null;
        const [ox, oy] = arco(a, t - 0.3, t, [x + (esp ? 60 : -60), y], [x, y], 60, (v) => v);
        const k = pk(a, t - 0.3, 0.3);
        return <Em key={id} x={ox} y={oy} s={s * k} espelho={esp}><SS s={amassa(a, [t], 0.25)}><Ovelha2 id={id} expr="feliz" piscar={pisca(a, id.length)} /></SS></Em>;
      };
      return (
        <>
          {/* mundo sem cor (cinza, empoeirado) → cor volta no "restaurou" */}
          <rect x={-400} y={-400} width={1880} height={2800} fill="#8a8580" opacity={0.92 * (1 - rest)} style={{ mixBlendMode: "saturation" }} />
          <rect x={-400} y={-400} width={1880} height={2800} fill="#6e6762" opacity={0.2 * (1 - rest)} style={{ mixBlendMode: "multiply" }} />
          <Feixe x={XJ} k={ir(a, W2.deusJ - 0.05, tR + 0.3, 0, 1)} larg={300} />
          <Raios x={XJ} y={940} k={ir(a, tR, tR + 0.8, 0, 1, Easing.out(Easing.cubic))} a={a} />
          <Halo x={XJ} y={960} r={400} cor="#fff1c0" op={0.7 * rest} />
          {/* o que volta: morros verdes sobem do horizonte com tendas, palmeiras e ovelhas; flores no chão */}
          {(() => {
            const k = acao(a, tR + 0.05, 0, 1, { prep: 0, recuo: 0, dur: 0.35, sobra: 0.08, assenta: 0.5 });
            if (k <= 0.001) return null;
            return (
              <g transform={`translate(0 1232) scale(1 ${k}) translate(0 -1232)`}>
                <path d="M-400 1232 L-400 1150 C-200 1090 40 1080 250 1104 C420 1124 520 1110 660 1090 C820 1068 1000 1080 1480 1140 L1480 1232 Z" fill="#c4d6a0" stroke={L} strokeWidth={3} strokeLinejoin="round" />
                <path d="M-400 1232 L-400 1190 C-100 1150 200 1160 540 1176 C820 1188 1100 1160 1480 1180 L1480 1232 Z" fill="#a9c584" stroke={L} strokeWidth={3} strokeLinejoin="round" />
              </g>
            );
          })()}
          <PopIn a={a} t={tR + 0.3} x={92} y={1150} s={0.44}><Palmeira2 x={0} y={0} /></PopIn>
          <PopIn a={a} t={tR + 0.4} x={988} y={1142} s={0.44}><Palmeira2 x={0} y={0} espelha /></PopIn>
          <PopIn a={a} t={tR + 0.2} x={350} y={1112} s={0.62}><Tenda2 x={0} y={0} /></PopIn>
          <PopIn a={a} t={tR + 0.32} x={735} y={1094} s={0.56}><Tenda2 x={0} y={0} cor="#efe0bd" cor2="#7f9c6c" /></PopIn>
          {[[310, 1424], [400, 1436], [680, 1432], [770, 1422], [250, 1440], [830, 1438]].map(([x, y], i) => (
            <PopIn key={i} a={a} t={M.tudo - 0.1 + i * 0.07} x={x} y={y} s={0.9}><Flores2 pts={[[0, 0, 1], [16, 6, 0.8], [-14, 8, 0.85]]} cor={i % 2 ? "#e48a6a" : "#d8604a"} /></PopIn>
          ))}
          {rest > 0.3 && <Tufos pts={[[290, 1446, 1], [790, 1442, 1], [450, 1452, 0.8], [640, 1450, 0.8]]} cor="#6f8f4f" op={rest} />}
                    {/* amigos */}
          <Ps id="am1" a={a} x={190} y={1446} s={1.42} rot={ae.rot} {...AMIGO_E} expr={ae.expr} boca={ae.boca} dedoD={ae.dedoD} maoD={ae.maoD} maoE={ae.maoE} vira={0.55} />
          <Ps id="am2" a={a + 0.4} x={890} y={1446} s={1.42} rot={-ad.rot} {...AMIGO_D} expr={ad.expr} boca={ad.boca} dedoD={ad.dedoD} maoD={ad.maoD} maoE={ad.maoE} vira={0.55} esp />
          {/* Jó */}
          <Ajoelhado id="jo" a={a} x={XJ} y={YJ} s={SJ} j={j} ss={ssJ} {...JO} expr={exprJ} fecha={fechaJ} incl={inclJ} maoE={maoE} maoD={maoD}
            frente={!restaurado && a > M.orouJ && a < W2.oracaoJ + 0.4 ? <Labios o={murmura(a)} incl={inclJ} barba /> : null} />
          {ovelha("ovj1", M.tudo, 360, 1456, 0.42, false)}
          {ovelha("ovj2", M.tudo + 0.14, 722, 1454, 0.4, true)}
          {coracoes}
          <PopIn a={a} t={M.acusaram + 0.02} x={330} y={852} s={0.95 * (1 - c01((a - W2.oracaoJ) / 0.25))} rot={-8}><Grito /></PopIn>
          <PopIn a={a} t={M.acusaram + 0.14} x={752} y={838} s={0.95 * (1 - c01((a - W2.oracaoJ - 0.12) / 0.25))} rot={8}><Grito /></PopIn>
          {[[330, 1060], [750, 1040], [400, 900], [680, 880], [250, 820]].map(([x, y], i) => {
            const t0 = M.tudo + i * 0.13, sob = Math.max(0, a - t0) * 70;
            return <PopIn key={i} a={a} t={t0} x={x + 12 * Math.sin(a * 2 + i)} y={y - sob} s={0.8 * (1 - c01((a - t0 - 0.9) / 0.4))}><Coracao s={1.1} /></PopIn>;
          })}
          {restaurado && <Brilhos a={a} pts={[[300, 760, 18], [790, 740, 20], [200, 1000, 15], [880, 990, 14], [540, 700, 13]].filter((_, i) => a > tR + 0.15 + i * 0.1) as [number, number, number][]} />}
        </>
      );
    },
  },
  // 12 · "Quando você ora por quem te feriu, você solta a corrente que prendia você." — a corrente parte no "solta"
  {
    de: T.P2c - 0.12, fundo: "nenhum",
    cam: (a, de) => {
      const tS = M.solta, h = tS + HIT / FPS;
      const z = a < h ? ir(a, de, tS, 1.1, 1.24, Easing.in(Easing.quad)) : ir(a, h, h + 0.8, 1.24, 1.05, Easing.out(Easing.cubic)) + ir(a, h + 0.8, h + 3, 0, 0.03);
      const cy = a < h ? 1130 : ir(a, h, h + 0.8, 1130, 1000, Easing.out(Easing.cubic));
      const [tx, ty] = tremor(a, [h], 24, 0.5);
      return [z, 540 + tx / z, cy + ty / z];
    },
    hud: (a) => (a > M.corrente - 0.1 ? <Quadro x={540} y={432} rot={-2} k={pk(a, M.corrente - 0.1, 0.32)} linhas={[{ t: "VOCÊ SOLTA", tam: 96 }, { t: "A CORRENTE", tam: 132, cor: VERM }]} /> : null),
    cena: (a) => <CenaCorrente a={a} tS={M.solta} />,
  },
];
