// Curto 19 — personagens novos: jumentinha fofa (cabeçuda, vira o rosto, ganha galos), espada, anjo grande, lobo disfarçado. Traço único marrom, cor chapada.
import { React, FONTE, J, L, OURO, VERM, c01, mix, pk, s_ } from "./comum";
import type { Pt } from "./comum";
import { Balaao, CajadoB } from "../21-anjo-da-guarda/elenco_item2";
import { ANJO2, Pessoa2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
const f = (n: number) => n.toFixed(1);
export const CJ = { cor: "#b7a9a3", s: "#998a85", claro: "#f9ecd9", crina: "#6a4a3c", rosa: "#f4b9ab", casco: "#5d4438", manta: "#2f8f98", mantaS: "#f0c040" } as const;
export type OlhoJ = "normal" | "pavor" | "dor" | "tedio" | "ri" | "bravo" | "triste";

// ------------------------------------------------------------------ JUMENTINHA (pés na origem, virada pra direita, altura ≈ 420 com orelha)
export type JProps = {
  a: number; id: string; olho?: OlhoJ; olhar?: Pt; boca?: number; sorri?: boolean; /** 1 = em pé, 0 = caída, -1 = pra trás (vento/medo) */ orelha?: number;
  /** 1 = 3/4 pra direita, 0 = de frente, -1 = olha pra trás */ vira?: number; cab?: Pt; rotCab?: number; anda?: number; deita?: number; freia?: number; galos?: number; treme?: number; manta?: boolean; perna?: boolean;
  cavaleiro?: React.ReactNode; frente?: React.ReactNode; /** desenhado por cima da cabeça (a vara) */ topo?: React.ReactNode; sombra?: boolean; suor?: number; brilhoOlho?: number;
};
const Galo: React.FC<{ k: number; x: number; y: number; r?: number }> = ({ k, x, y, r = 0 }) => k > 0.01 ? <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k.toFixed(3)})`}><path d="M-25 12 C-27 -26 -12 -42 0 -42 C12 -42 27 -26 25 12 Z" fill="#ef8f80" {...J} strokeWidth={5} /><path d="M-8 -30 q6 -6 12 -2" fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" opacity={0.8} /><g transform="translate(0 -12) rotate(-24)"><rect x={-19} y={-6.5} width={38} height={13} rx={6} fill="#fbe3bd" {...J} strokeWidth={3.4} /></g></g> : null;
export const galoK = (n: number, i: number) => { const k = c01(n - i); return k <= 0 ? 0 : k >= 1 ? 1 : 1 + 0.45 * s_(Math.PI * k) - (1 - k); };
export const Jumentinha: React.FC<JProps> = ({ a, id, olho = "normal", olhar = [0, 0], boca = 0, sorri, orelha = 1, vira = 1, cab = [0, 0], rotCab = 0, anda = 0, deita = 0, freia = 0, galos = 0, treme = 0, manta = true, perna: comPerna, cavaleiro, frente, topo, sombra = true, suor = 0, brilhoOlho = 0 }) => {
  const d = 74 * c01(deita), ph = a * 9 * (anda ? 1 : 0), bob = anda ? -7 * Math.abs(s_(ph)) * anda : 0, tr = treme * 3.4 * s_(a * 62);
  const V = Math.max(-1, Math.min(1, vira)), esc = Math.abs(V);
  const leg = (x: number, fase: number, longe: boolean, tras: boolean) => {
    const g = anda ? 24 * s_(ph + fase) * anda : freia * (tras ? 16 : -26), h = mix(100, 34, c01(deita));
    return <g transform={`translate(${x} ${-h - 4}) rotate(${f(g)})`} opacity={deita > 0.75 ? 0 : 1}><path d={`M-23 -26 L23 -26 L21 ${h - 14} L-21 ${h - 14} Z`} fill={longe ? CJ.s : CJ.cor} /><path d={`M${longe ? -23 : -22.4} ${longe ? -20 : 8} L-21 ${h - 14} L21 ${h - 14} L${longe ? 23 : 22.4} ${longe ? -20 : 8}`} fill="none" {...J} strokeWidth={6} /><path d={`M-24 ${h - 18} L24 ${h - 18} L27 ${h + 4} L-27 ${h + 4} Z`} fill={CJ.casco} {...J} strokeWidth={6} /></g>;
  };
  const px = 118 + cab[0] - (1 - V) * 10, py = -302 + d + cab[1];
  const ear = (l: number) => { const o = orelha, cai = o < 0 ? mix(-14, -96, -o) : mix(l < 0 ? -112 : 112, l < 0 ? -15 : 13, c01(o)), an = cai + 3 * s_(a * 5 + l) + treme * 4 * s_(a * 55 + l), escurece = l < 0 && V > 0.3; return <g transform={`translate(${l * 34 - 6 * V} -62) rotate(${f(an)})`}><path d="M-25 12 C-46 -46 -36 -128 0 -160 C36 -128 46 -46 25 12 Z" fill={escurece ? CJ.s : CJ.cor} {...J} strokeWidth={6} /><path d="M-11 2 C-23 -42 -18 -98 0 -128 C18 -98 23 -42 11 2 Z" fill={CJ.rosa} /></g>; };
  const oX = (l: number) => l * mix(38, 33, esc) + 12 * V, oY = -14;
  const Olho = (l: number) => {
    const x = oX(l), ox = c01(0) + olhar[0], oy = olhar[1];
    if (olho === "dor") return <path key={l} d={l < 0 ? `M${x - 17} ${oY - 15} L${x + 13} ${oY} L${x - 17} ${oY + 15}` : `M${x + 17} ${oY - 15} L${x - 13} ${oY} L${x + 17} ${oY + 15}`} fill="none" {...J} strokeWidth={7} />;
    if (olho === "ri") return <path key={l} d={`M${x - 17} ${oY + 7} Q${x} ${oY - 21} ${x + 17} ${oY + 7}`} fill="none" {...J} strokeWidth={7} />;
    if (olho === "pavor") return <g key={l}><circle cx={x} cy={oY - 4} r={29} fill="#fffdf6" {...J} strokeWidth={6} /><circle cx={x + ox} cy={oY - 4 + oy} r={11} fill={L} /><circle cx={x + ox - 4} cy={oY - 9 + oy} r={4} fill="#fff" />{brilhoOlho > 0 && <path transform={`translate(${x + ox - 3} ${oY - 8 + oy}) rotate(18) scale(${(0.4 * brilhoOlho * (1 + 0.22 * s_(a * 20))).toFixed(3)})`} d="M0 -30 Q3 -3 30 0 Q3 3 0 30 Q-3 3 -30 0 Q-3 -3 0 -30 Z" fill="#f4fbff" stroke="#6fb4d6" strokeWidth={2.4} />}</g>;
    const tris = olho === "triste", bravo = olho === "bravo", ted = olho === "tedio";
    return <g key={l}><ellipse cx={x + ox * 0.4} cy={oY} rx={16.5} ry={19.5} fill={L} /><circle cx={x + ox * 0.4 - 5} cy={oY - 7} r={6.6} fill="#fff" /><circle cx={x + ox * 0.4 + 6} cy={oY + 7} r={3} fill="#fff" />{brilhoOlho > 0 && <path transform={`translate(${x + 2} ${oY - 2}) scale(${brilhoOlho})`} d="M0 -30 Q3 -3 30 0 Q3 3 0 30 Q-3 3 -30 0 Q-3 -3 0 -30 Z" fill="#eaf7ff" stroke="#6fb4d6" strokeWidth={2.5} />}
      {ted && <path d={`M${x - 24} ${oY - 26} L${x + 24} ${oY - 26} L${x + 23} ${oY - 3} L${x - 23} ${oY - 3} Z`} fill={CJ.cor} />}{ted && <path d={`M${x - 23} ${oY - 3} L${x + 23} ${oY - 3}`} {...J} strokeWidth={6} />}
      {!ted && !bravo && !tris && <path d={`M${x + l * 13} ${oY - 15} l${l * 11} -9 M${x + l * 16} ${oY - 6} l${l * 12} -4`} {...J} strokeWidth={5} />}
      {(bravo || tris) && <path d={bravo ? `M${x - l * 24} ${oY - 20} L${x + l * 20} ${oY - 36}` : `M${x - l * 20} ${oY - 40} L${x + l * 22} ${oY - 26}`} fill="none" {...J} strokeWidth={8} />}{tris && <path d={`M${x + l * 6} ${oY + 20} q-5 16 3 22 q9 -4 4 -20 Z`} fill="#9fd4ee" {...J} strokeWidth={3} />}</g>;
  };
  const mx = 40 * V, b = c01(boca);
  const cabeca = <g transform={`translate(${f(px + tr)} ${f(py)}) rotate(${f(rotCab)})`}>
    {ear(-1)}{ear(1)}
    <path d="M-88 4 C-94 -58 -46 -90 2 -88 C52 -86 92 -56 88 4 C85 54 46 78 0 76 C-48 76 -84 54 -88 4 Z" fill={CJ.cor} {...J} />
    <path d={`M-30 -84 C-44 -118 -10 -128 -2 -108 C6 -134 40 -120 26 -92 C40 -84 30 -60 16 -66 C10 -50 -8 -52 -10 -66 C-26 -58 -40 -70 -30 -84 Z`} transform={`translate(${6 * V} 0)`} fill={CJ.crina} {...J} strokeWidth={5.5} />
    {Olho(-1)}{Olho(1)}
    <ellipse cx={-58 + 12 * V} cy={24} rx={15} ry={9} fill={CJ.rosa} opacity={V < -0.4 ? 0 : 0.9} /><ellipse cx={58 + 12 * V} cy={24} rx={15} ry={9} fill={CJ.rosa} opacity={V > 0.4 ? 0 : 0.9} />
    {b > 0.05 && <g><path d={`M${mx - 44} 48 C${mx - 46} ${62 + 62 * b} ${mx - 20} ${74 + 66 * b} ${mx} ${74 + 66 * b} C${mx + 20} ${74 + 66 * b} ${mx + 46} ${62 + 62 * b} ${mx + 44} 48 Z`} fill={CJ.claro} {...J} /><path d={`M${mx - 33} 54 C${mx - 32} ${58 + 46 * b} ${mx - 14} ${64 + 50 * b} ${mx} ${64 + 50 * b} C${mx + 14} ${64 + 50 * b} ${mx + 32} ${58 + 46 * b} ${mx + 33} 54 Z`} fill="#7a3327" {...J} strokeWidth={5} /><ellipse cx={mx} cy={58 + 44 * b} rx={17} ry={10 * b + 2} fill="#ee9b92" /></g>}
    <path d={`M${mx - 62} 34 C${mx - 64} 4 ${mx - 34} -4 ${mx} -4 C${mx + 34} -4 ${mx + 64} 4 ${mx + 62} 34 C${mx + 60} 66 ${mx + 30} 76 ${mx} 76 C${mx - 30} 76 ${mx - 60} 66 ${mx - 62} 34 Z`} fill={CJ.claro} {...J} />
    <ellipse cx={mx - 22 + 4 * V} cy={16} rx={7.5} ry={9} fill={L} /><ellipse cx={mx + 22 + 4 * V} cy={16} rx={7.5} ry={9} fill={L} />
    {b > 0.05 ? <g>{[-15, 1].map((x) => <rect key={x} x={mx + x} y={62} width={15} height={21 + 5 * b} rx={4} fill="#fffdf6" {...J} strokeWidth={4} />)}<path d={`M${mx - 34} 58 Q${mx} 74 ${mx + 34} 58`} fill="none" {...J} strokeWidth={5.5} /></g>
      : sorri || olho === "ri" ? <path d={`M${mx - 28} 42 Q${mx} 68 ${mx + 28} 42`} fill="none" {...J} strokeWidth={6} /> : olho === "pavor" ? <path d={`M${mx - 30} 52 q8 -12 15 0 q8 12 15 0 q8 -12 15 0 q7 10 14 0`} fill="none" {...J} strokeWidth={5.5} /> : olho === "dor" || olho === "triste" || olho === "bravo" ? <path d={`M${mx - 24} 58 Q${mx} 38 ${mx + 24} 58`} fill="none" {...J} strokeWidth={6} /> : <path d={`M${mx - 20} 48 Q${mx} 58 ${mx + 20} 48`} fill="none" {...J} strokeWidth={6} />}
    <Galo k={galoK(galos, 0)} x={-64} y={-56} r={-42} /><Galo k={galoK(galos, 1)} x={62} y={-58} r={42} /><Galo k={galoK(galos, 2)} x={0} y={-86} />
    {suor > 0 && [0, 1].map((i) => { const t = (a * 1.7 + i * 0.5) % 1; return <path key={i} transform={`translate(${-96 - i * 14 - 26 * t} ${-40 + i * 34 + 40 * t * t}) scale(${suor})`} d="M0 -14 q11 15 0 22 q-11 -7 0 -22 Z" fill="#9fd4ee" {...J} strokeWidth={4} opacity={1 - t * 0.6} />; })}
  </g>;
  return <g>
    {sombra && <ellipse cx={-6} cy={2} rx={164} ry={17} fill={L} opacity={0.16} />}
    <g transform={`translate(${f(tr * 0.4)} ${f(bob)}) rotate(${f(-9 * freia)} -80 0)`}>
      <path d={`M-118 ${-176 + d} C${-160} ${-160 + d} -156 ${-128 + d + 8 * s_(a * 5)} -150 ${-98 + d + 8 * s_(a * 5)}`} fill="none" stroke={L} strokeWidth={17} strokeLinecap="round" /><path d={`M-118 ${-176 + d} C${-160} ${-160 + d} -156 ${-128 + d + 8 * s_(a * 5)} -150 ${-98 + d + 8 * s_(a * 5)}`} fill="none" stroke={CJ.cor} strokeWidth={6} strokeLinecap="round" /><path transform={`translate(-149 ${-92 + d + 8 * s_(a * 5)})`} d="M-14 -6 C-22 22 -8 36 0 40 C10 34 22 20 13 -8 Z" fill={CJ.crina} {...J} strokeWidth={5} />
      {leg(-56, Math.PI, true, true)}{leg(74, 0, true, false)}
      {cavaleiro && <g transform={`translate(-44 ${-122 + d}) scale(0.94)`}>{cavaleiro}</g>}
      <path d={`M40 ${-160 + d} L${px - 14} ${py + 20}`} stroke={L} strokeWidth={118} strokeLinecap="round" /><path d={`M40 ${-160 + d} L${px - 14} ${py + 20}`} stroke={CJ.cor} strokeWidth={105} strokeLinecap="round" />
      <path d={`M-10 ${-206 + d} Q${mix(-10, px, 0.5) - 34} ${mix(-206 + d, py, 0.5) - 26} ${px - 62} ${py - 40}`} fill="none" stroke={L} strokeWidth={28} strokeLinecap="round" /><path d={`M-10 ${-206 + d} Q${mix(-10, px, 0.5) - 34} ${mix(-206 + d, py, 0.5) - 26} ${px - 62} ${py - 40}`} fill="none" stroke={CJ.crina} strokeWidth={17} strokeLinecap="round" strokeDasharray="15 13" />
      <path d={`M-134 ${-148 + d} C-140 ${-214 + d} -76 ${-226 + d} -16 ${-222 + d} C50 ${-222 + d} 104 ${-212 + d} 106 ${-156 + d} C108 ${-98 + d} 66 ${-80 + d} -6 ${-78 + d} C-78 ${-78 + d} -128 ${-90 + d} -134 ${-148 + d} Z`} fill={CJ.cor} {...J} />
      <path d={`M-96 ${-98 + d} C-50 ${-82 + d} 40 ${-82 + d} 78 ${-104 + d} C56 ${-124 + d} -66 ${-124 + d} -96 ${-98 + d} Z`} fill={CJ.claro} opacity={0.9} />
      {leg(-94, 0, false, true)}{leg(46, Math.PI, false, false)}
      {deita > 0.4 && <g opacity={c01((deita - 0.4) * 4)}><path d="M20 -44 C70 -52 122 -44 138 -26 L136 -2 L30 -2 C6 -6 4 -36 20 -44 Z" fill={CJ.cor} {...J} strokeWidth={6} /><path d="M126 -34 q28 6 26 32 l-28 0 Z" fill={CJ.casco} {...J} strokeWidth={6} /><path d="M-140 -46 C-100 -58 -44 -48 -34 -26 L-36 -2 L-134 -2 C-154 -8 -156 -38 -140 -46 Z" fill={CJ.cor} {...J} strokeWidth={6} /><path d="M-46 -32 q26 6 24 30 l-26 0 Z" fill={CJ.casco} {...J} strokeWidth={6} /></g>}
      {manta && <g transform={`translate(-14 ${d})`}><path d="M-66 -226 C-24 -236 34 -236 72 -224 L78 -134 C36 -122 -34 -122 -76 -134 Z" fill={CJ.manta} {...J} strokeWidth={6} /><path d="M-73 -150 C-34 -140 36 -140 76 -150" stroke={CJ.mantaS} strokeWidth={9} fill="none" /><path d="M-69 -202 C-30 -192 34 -192 73 -200" stroke="#fffaf0" strokeWidth={5} fill="none" strokeDasharray="14 11" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-66 + i * 19.5} ${-128 + (i % 7 ? 3 : 0)} l0 14`} {...J} strokeWidth={5} />)}</g>}
      {comPerna && <g transform={`translate(-16 ${d})`}><path d="M-46 -236 C-8 -252 44 -242 52 -208 C58 -176 46 -146 42 -122 L-4 -122 C-2 -156 -14 -178 -46 -192 Z" fill="#c0623f" {...J} strokeWidth={6} /><path d="M10 -218 C22 -190 20 -160 18 -130" fill="none" stroke={L} strokeWidth={4} opacity={0.4} strokeLinecap="round" /><path d="M-4 -124 L42 -124 C52 -112 70 -110 68 -98 C66 -90 6 -90 -4 -96 Z" fill="#ecbd96" {...J} strokeWidth={6} /><path d="M-6 -96 L70 -96" {...J} strokeWidth={9} /><path d="M20 -122 L30 -98" {...J} strokeWidth={6} /></g>}
      {frente}
      {cabeca}
      {topo && <g transform={`translate(-44 ${-122 + d}) scale(0.94)`}>{topo}</g>}
    </g>
  </g>;
};
/** golpe da vara: sobe, desce em `t`, volta. devolve mão, ângulo e força do impacto 0..1 */
export const golpe = (a: number, t: number, rest: Pt = [96, -206], ra = 8): { mao: Pt; ang: number; imp: number; sobe: number } => {
  const u = c01((a - t + 0.42) / 0.28), v = c01((a - t + 0.09) / 0.09), z = c01((a - t - 0.3) / 0.35), up: Pt = [112, -350], dn: Pt = [96, -330];
  const e = 1 - Math.pow(1 - u, 3), m = (p: number, q: number, r: number) => mix(mix(mix(rest[0], up[0], e), dn[0], v * v), rest[0], z) * p + mix(mix(mix(rest[1], up[1], e), dn[1], v * v), rest[1], z) * q + r;
  return { mao: [m(1, 0, 0), m(0, 1, 0)], ang: mix(mix(mix(ra, -46, e), 112, v * v), ra, z), imp: a >= t && a < t + 0.34 ? 1 - (a - t) / 0.34 : 0, sobe: e * (1 - v) };
};
type BP = Omit<React.ComponentProps<typeof Balaao>, "id" | "a">;
/** a dupla: jumentinha + Balaão montado, com a vara por cima. `hit` = instante da varada (some o galo novo nela) */
export const Dupla: React.FC<{ a: number; id: string; x: number; y: number; s?: number; esp?: boolean; rot?: number; j?: Partial<JProps>; b?: BP; hit?: number; galos?: number; vara?: { mao: Pt; ang: number } | null; ss?: Pt }> = ({ a, id, x, y, s = 1.5, esp, rot = 0, j = {}, b = {}, hit, galos = 0, vara, ss = [1, 1] }) => {
  const g = hit !== undefined ? golpe(a, hit) : null, st = g ?? vara ?? (vara === null ? null : { mao: [96, -206] as Pt, ang: 8 }), imp = g ? g.imp : 0, foi = hit !== undefined && a >= hit;
  return <g transform={`translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${(esp ? -s : s) * ss[0]} ${s * ss[1]})`}>
    <Jumentinha a={a} id={id + "j"} perna {...j} galos={galos + (foi ? c01((a - hit!) / 0.3) : 0)} olho={foi && a < hit! + 0.75 ? "dor" : j.olho} cab={[(j.cab?.[0] ?? 0), (j.cab?.[1] ?? 0) + 34 * imp]} orelha={foi && a < hit! + 0.75 ? 0.1 : j.orelha}
      cavaleiro={<Balaao id={id + "b"} a={a} brava={b.bravo ? -1.5 : 0} maoD={st ? st.mao : b.maoD ?? [70, -190]} {...b} />} topo={st ? <><g transform={`translate(${f(st.mao[0])} ${f(st.mao[1])})`}><CajadoB ang={st.ang} /></g>{imp > 0 && <g transform={`translate(196 -300) scale(${(0.7 + 0.7 * (1 - imp)).toFixed(3)})`} opacity={Math.min(1, imp * 2)}><path d="M0 -92 L20 -34 L78 -62 L44 -8 L98 22 L34 24 L38 86 L0 38 L-38 86 L-34 24 L-98 22 L-44 -8 L-78 -62 L-20 -34 Z" fill="#ffe27a" {...J} /><path d="M0 -46 L10 -14 L40 -26 L20 2 L46 14 L14 14 L14 42 L0 20 L-14 42 L-14 14 L-46 14 L-20 2 L-40 -26 L-10 -14 Z" fill="#fffaf0" /></g>}</> : null} />
  </g>;
};

// ------------------------------------------------------------------ ESPADA: ponta na origem, lâmina pra direita (+x)
export const Espada: React.FC<{ a: number; id: string; comp?: number; larg?: number; cabo?: boolean; brilho?: number; luz?: number; mao?: boolean }> = ({ a, id, comp = 900, larg = 62, cabo = true, brilho, luz = 1, mao }) => {
  const d = `M0 0 L${larg * 2.1} ${-larg} L${comp} ${-larg * 1.06} L${comp} ${larg * 1.06} L${larg * 2.1} ${larg} Z`, bx = brilho === undefined ? ((a * 0.62) % 1) * (comp + 500) - 250 : brilho * (comp + 500) - 250;
  return <g>
    {luz > 0 && <path d={d} fill="#ffe9a0" stroke="#ffe08a" strokeWidth={70} strokeLinejoin="round" opacity={0.55 * luz} filter="url(#bri2)" />}
    <path d={d} fill="#dfeaf0" {...J} strokeWidth={9} /><path d={`M${larg * 0.6} -4 L${larg * 2.15} ${-larg + 9} L${comp} ${-larg * 1.06 + 9} L${comp} -4 Z`} fill="#fbfeff" /><path d={`M${larg * 1.5} 0 L${comp} 0`} stroke="#8fb0c4" strokeWidth={6} strokeLinecap="round" />
    <path d={`M${larg * 3} ${larg * 0.42} L${comp - 60} ${larg * 0.46}`} stroke={OURO} strokeWidth={6} strokeDasharray="30 16 6 16" strokeLinecap="round" />
    <clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}><path d={`M${bx} ${-larg * 2} l70 0 l-90 ${larg * 4} l-70 0 Z M${bx + 100} ${-larg * 2} l22 0 l-90 ${larg * 4} l-22 0 Z`} fill="#fff" opacity={0.95} /></g><path d={d} fill="none" {...J} strokeWidth={9} />
    {cabo && <g transform={`translate(${comp} 0)`}><path d={`M-12 ${-larg * 2.5} C30 ${-larg * 2.2} 44 ${-larg} 44 0 C44 ${larg} 30 ${larg * 2.2} -12 ${larg * 2.5} C4 ${larg} 4 ${-larg} -12 ${-larg * 2.5} Z`} fill={OURO} {...J} strokeWidth={9} /><rect x={40} y={-24} width={150} height={48} rx={12} fill="#8a5631" {...J} strokeWidth={8} />{[70, 104, 138].map((x) => <path key={x} d={`M${x} -22 l16 44`} stroke={OURO} strokeWidth={7} />)}<circle cx={206} r={32} fill={OURO} {...J} strokeWidth={8} /><circle cx={206} r={12} fill={VERM} />{mao && <g><path d="M72 -52 C66 -78 160 -78 162 -48 L160 40 C158 62 76 62 72 40 Z" fill="#f8d3b4" {...J} strokeWidth={9} /><path d="M76 -22 L132 -22 M76 6 L132 6 M78 32 L130 32" {...J} strokeWidth={6} /></g>}</g>}
  </g>;
};

// ------------------------------------------------------------------ ANJO grande (pés na origem, altura ≈ 372). abre 0..1 = asas
const pena = (n: number, r0: number, r1: number, larg: number, a0: number, a1: number, cor: string, k: string) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), g = mix(a0, a1, t), R = mix(r0, r1, s_(Math.PI * (0.25 + 0.6 * t))); return <path key={k + i} transform={`rotate(${f(g)})`} d={`M-10 0 C${-larg} ${-R * 0.4} ${-larg * 0.9} ${-R * 0.92} 0 ${-R} C${larg * 0.9} ${-R * 0.92} ${larg} ${-R * 0.4} 10 0 Z`} fill={cor} {...J} strokeWidth={4.5} />; });
export const AsaG: React.FC<{ abre?: number; bate?: number }> = ({ abre = 1, bate = 0 }) => <g transform={`rotate(${f(mix(66, 0, abre) + bate)}) scale(${f(mix(0.7, 1, abre))})`}>{pena(7, 215, 330, 38, 118, 24, "#fff4d8", "g")}{pena(6, 150, 226, 34, 112, 22, "#fffaf0", "m")}{pena(5, 92, 134, 28, 104, 24, "#ffe6a8", "p")}</g>;
const ANJOG: Partial<Pessoa2Props> = { ...ANJO2, asas: false, aureola: true, cabeloTipo: "cacheado", cabelo: "#f0c768", faixa: "#d8564a", larg: 1.12, estampa: <g><path d="M-70 -232 L70 -232 L62 -140 Q0 -112 -62 -140 Z" fill={OURO} {...J} strokeWidth={4} /><path d="M0 -226 L0 -128 M-52 -196 Q0 -176 52 -196" fill="none" stroke={L} strokeWidth={4} opacity={0.55} strokeLinecap="round" /><path d="M0 -210 l9 16 l-9 16 l-9 -16 Z" fill="#fffaf0" {...J} strokeWidth={3} /></g> };
export const AnjoG: React.FC<{ a: number; id: string; abre?: number; esp?: boolean; expr?: Pessoa2Props["expr"]; maoD?: Pt; maoE?: Pt; objD?: React.ReactNode; objE?: React.ReactNode; vira?: number; luz?: number }> = ({ a, id, abre = 1, expr = "firme", maoD = [66, -128], maoE = [-66, -128], objD, objE, vira = 0, luz = 1 }) => <g>
  {luz > 0 && <ellipse cx={0} cy={-230} rx={330} ry={330} fill="#ffe9a0" opacity={0.75 * luz} filter="url(#bri2)" />}
  <g transform="translate(-26 -214) scale(-1 1)"><AsaG abre={abre} bate={3 * s_(a * 2.4)} /></g><g transform="translate(26 -214)"><AsaG abre={abre} bate={3 * s_(a * 2.4)} /></g>
  <Pessoa2 id={id} {...ANJOG} expr={expr} vira={vira} maoD={maoD} maoE={maoE} objD={objD} objE={objE} />
</g>;

// ------------------------------------------------------------------ carta de papel com texto (placa de porta, bilhete)
export const Cartaz: React.FC<{ x: number; y: number; linhas: string[]; tam?: number; rot?: number; fundo?: string; cor?: string; k?: number }> = ({ x, y, linhas, tam = 60, rot = -3, fundo = "#fffaf0", cor = "#2a1b15", k = 1 }) => { if (k <= 0.001) return null; const wd = Math.max(...linhas.map((l) => l.length)) * tam * 0.5 + 54, h = linhas.length * tam * 0.98 + 40; return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k.toFixed(3)})`}><path d={`M${-wd / 2} ${-h / 2 + 4} L${wd / 2 - 3} ${-h / 2} L${wd / 2} ${h / 2 - 3} L${-wd / 2 + 4} ${h / 2} Z`} fill={fundo} {...J} strokeWidth={6} />{linhas.map((l, i) => <text key={i} y={(i - (linhas.length - 1) / 2) * tam * 0.98 + tam * 0.34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor}>{l}</text>)}</g>; };
/** "!" vermelho */
export const Excl: React.FC<{ a: number; de: number; x: number; y: number; s?: number; ate?: number }> = ({ a, de, x, y, s = 1, ate = 1e9 }) => { const k = pk(a, de, 0.22) * (a > ate ? 0 : 1) * s; return k > 0.01 ? <g transform={`translate(${x} ${y}) rotate(6) scale(${k.toFixed(3)})`}><path d="M-20 -130 L20 -130 L11 -38 L-11 -38 Z" fill={VERM} {...J} /><circle cy={-10} r={15} fill={VERM} {...J} /></g> : null; };
