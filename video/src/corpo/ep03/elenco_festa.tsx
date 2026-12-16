// Quem faz a festa no intestino vazio (ep. 03, cena 4): o FUNGO "LEVEDO" e a superbactéria BOMBADÃO.
//
// LEVEDO (levedura/cândida) — bolinha CREME que BROTA de outra bolinha (brotamento): marquinhas de broto (cicatriz em anel),
//   pintinhas, chapéu de festa listrado com pompom, LÍNGUA DE SOGRA na boca, confete. Festeiro e multiplicador.
//   Escala 1: pés na origem, bola R 64 com centro (0, −72) → altura c/ chapéu ≈ 196 (bola ≈ 140 ≈ 50% do Glóbi).
//   Sem pés (`pes={false}`): a bola encosta no chão, centro (0, −64). ANCORAGEM em LEVEDO.
//   PROPS: expr olhar pisca boca vira maoE maoD s sombra + a · seed (cores do chapéu, fase) · chapeu · sopra 0…1 (língua de sogra
//     enrolada → esticada; bochechas estufam) · confete (confete caindo em volta) · brota 0…1 (nasce: cresce com mola a partir do chão)
//     · pes · bracos · r (raio, padrão 64)
//   LevedoCacho: grupo que BROTA em cascata. Props a, seed, n (3–12), brota 0…1 (bola i nasce em brota ≈ i/n), sopra, escala.
//     Origem = pés da bola-mãe. A árvore cresce pra cima/lados (≈ 300–420 de altura com n=7).
//
// BOMBADÃO (superbactéria resistente) — bactéria laranja-escura MUSCULOSA em V: corpo = cabeça+tronco, topete flat-top de pili,
//   regata branca com o logo "comprimido proibido", correntinha de ouro com pingente "R", óculos escuros flat-top, shortinho de
//   academia, tênis cano alto. Exibido, confiante, ri do remédio.
//   Escala 1: pés na origem, topo do topete y −490 → altura ≈ 490 (≈ 160% do Glóbi). `cresce` 1 → ×1,33 (≈ 210%) + músculos maiores
//   + veias + regata rasgando. ANCORAGEM em BOMBADAO (escala 1, cresce 0): rosto (0,−372) · boca (0,−336) · peito (0,−240)
//   (onde o comprimido quica) · ombros (±150,−345).
//   PROPS: padrão + a · pose "base" | "pisada" | "flexiona" | "mastiga" | "halter" · cresce 0…1 · pisada 0…1 (perna D sobe e PISA em 1)
//     · boing 0…1 (reação do comprimido batendo no peito: peito amassa + onda) · bola 0…1 (bola de chiclete na pose mastiga)
//     · levanta 0…1 (halter do peito → acima da cabeça) · oculos 0…1 (1 = nos olhos) · cotovelos/mãos sobrescrevíveis (cotE cotD maoE maoD)
import React from "react";
import { C, Expr, Mao, Massa, Membro, Pt, Risco, Rosto, SW, SWD, c01, lerp, piscar, useUid } from "../base";
import { h01, mistura } from "../fx";
import { MunicaoCapsula, elipP, f1, lerpP, n3 } from "./elenco_comum";

/* ================================================================== LEVEDO */
export const CORES_LEVEDO = { cor: "#f6e6bf", sombra: "#d6b97f", brilho: "#fffaf0", pinta: "#e3c991", cicatriz: "#c3a064" };
export const CHAPEUS_FESTA: [string, string][] = [["#ff5fa2", "#4ad0ff"], ["#7c5cff", "#ffd24a"], ["#2fd08a", "#ff7a3c"], ["#ff4d5e", "#fff1a8"], ["#36b3ff", "#ff9de0"]];
export const LEVEDO = { rosto: [0, -74] as Pt, boca: [0, -50] as Pt, centro: [0, -72] as Pt, chapeu: [14, -130] as Pt, raio: 64, altura: 196 };
const KL = CORES_LEVEDO;
const backOut = (k: number) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2));

export type LevedoProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; maoE?: Pt; maoD?: Pt;
  a?: number; seed?: number; chapeu?: boolean; sopra?: number; confete?: boolean; brota?: number; pes?: boolean; bracos?: boolean; r?: number;
  sombra?: boolean; s?: [number, number];
};

/** chapéu de festa (base no centro da origem, ponta pra cima) */
export const ChapeuFesta: React.FC<{ cores?: [string, string]; a?: number; tam?: number }> = ({ cores = CHAPEUS_FESTA[0], a = 0, tam = 1 }) => {
  const id = useUid("chf");
  const d = "M-25 0 Q0 6 25 0 L3 -64 Q0 -68 -3 -64 Z";
  return (
    <g transform={`scale(${n3(tam)})`}>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={cores[0]} />
      <g clipPath={`url(#${id})`}>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-40 ${-8 - i * 18} L40 ${-26 - i * 18} L40 ${-18 - i * 18} L-40 ${0 - i * 18} Z`} fill={cores[1]} />)}
        <path d="M8 0 L-1 -64 L4 -64 L22 0 Z" fill="#000" opacity={0.14} />
        {[[-10, -14], [6, -30], [-3, -44]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.2} fill="#fff" opacity={0.9} />)}
      </g>
      <path d={d} fill="none" stroke={C.linha} strokeWidth={SW * 0.85} strokeLinejoin="round" />
      <g transform={`translate(0 -66) rotate(${f1(Math.sin(a * 6) * 14)})`}>
        {Array.from({ length: 8 }, (_, i) => { const g = (i / 8) * Math.PI * 2; return <circle key={i} cx={f1(Math.cos(g) * 7)} cy={f1(Math.sin(g) * 7)} r={7} fill={C.linha} />; })}
        {Array.from({ length: 8 }, (_, i) => { const g = (i / 8) * Math.PI * 2; return <circle key={"c" + i} cx={f1(Math.cos(g) * 7)} cy={f1(Math.sin(g) * 7)} r={4.6} fill={cores[1]} />; })}
        <circle r={6} fill={cores[1]} />
        <circle cx={-3} cy={-3} r={2.4} fill="#fff" opacity={0.8} />
      </g>
    </g>
  );
};

/** língua de sogra (bocal na origem, sopra pra +x). `sopra` 0 enrolada … 1 esticada */
export const LinguaDeSogra: React.FC<{ sopra?: number; a?: number; cores?: [string, string] }> = ({ sopra = 0, a = 0, cores = CHAPEUS_FESTA[0] }) => {
  const k = c01(sopra);
  const L = 10 + 108 * k;
  const ang = -10 + Math.sin(a * 9) * 4 * k;
  const pts: Pt[] = [];
  for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push([10 + L * t, Math.sin(t * 5 + a * 12) * 3 * k * t]); }
  // cachinho na ponta: espiral que desenrola
  const rc = 4 + 15 * (1 - k);
  const fim = pts[pts.length - 1];
  const voltas = 1.6 * (1 - k) + 0.15;
  for (let i = 1; i <= 18; i++) {
    const t = i / 18, g = -Math.PI / 2 + t * voltas * Math.PI * 2, r = rc * (1 - t * 0.7);
    pts.push([fim[0] + Math.cos(g) * r, fim[1] - rc + Math.sin(g) * r + rc * 0]);
  }
  const d = pts.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join(" ");
  return (
    <g transform={`rotate(${f1(ang)})`}>
      <path d={d} fill="none" stroke={C.linha} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={cores[0]} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={cores[1]} strokeWidth={11} strokeLinecap="butt" strokeDasharray="7 9" />
      {k > 0.85 && [0, 1, 2].map((i) => <path key={i} d={`M${f1(fim[0] + 6)} ${f1(fim[1])} l${12 + i * 2} ${f1((i - 1) * 9 + Math.sin(a * 20 + i) * 3)}`} stroke={C.linha} strokeWidth={3} strokeLinecap="round" />)}
      <rect x={-4} y={-7} width={16} height={14} rx={4} fill="#fff" stroke={C.linha} strokeWidth={SWD} />
    </g>
  );
};

export const Levedo: React.FC<LevedoProps> = (p) => {
  const { a = 0, seed = 1, chapeu = true, confete = false, pes = true, bracos = true, olhar = [0, 0], sombra = true, s = [1, 1] } = p;
  const R = p.r ?? 64;
  const k = R / 64;
  const sopra = c01(p.sopra ?? 0);
  const br = p.brota === undefined ? 1 : backOut(c01(p.brota));
  if (br <= 0.001) return null;
  const cy = pes ? -72 * k : -R;
  const vira = p.vira ?? 0, sh = vira * 14 * k;
  const pisca = p.pisca ?? piscar(a, 41 + seed * 3);
  const expr: Expr = p.expr ?? (sopra > 0.05 ? "feliz" : "ri");
  const cores = CHAPEUS_FESTA[seed % CHAPEUS_FESTA.length];
  const corpo = elipP(0, cy, R * (1 + 0.02 * Math.sin(a * 5 + seed)), R * (1 - 0.02 * Math.sin(a * 5 + seed)));
  const yRosto = cy - 2 * k;
  const maoE: Pt = p.maoE ?? [-R - 18 * k, cy + 26 * k + Math.sin(a * 6 + seed) * 6], maoD: Pt = p.maoD ?? [R + 18 * k, cy + 22 * k - Math.sin(a * 6 + seed) * 6];
  const oE: Pt = [-R * 0.86, cy + R * 0.3], oD: Pt = [R * 0.86, cy + R * 0.3];
  const bocaY = yRosto + 11 * k * 2.1;
  return (
    <g transform={`scale(${n3(s[0] * br)} ${n3(s[1] * br)})`}>
      {sombra && <ellipse cx={0} cy={3} rx={R * 0.95} ry={R * 0.16} fill="#3a0d1f" opacity={0.2} />}
      {pes && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${f1(l * 22 * k)} ${f1(-4 * k)}) scale(${n3(l * k)} ${n3(k)})`}>
          <Membro de={[0, -16]} ate={[2, -2]} larg={10} cor={KL.sombra} k={0} />
          <Massa d="M-9 -4 C-9 -12 6 -12 9 -6 C15 -5 18 -2 18 1 C18 4 15 4 12 4 L-7 4 C-11 4 -11 0 -9 -4 Z" cor={cores[0]} sombra={mistura(cores[0], C.linha, 0.3)} luz={3} brilho={null} sw={SW * 0.75} />
        </g>
      ))}
      <Massa d={corpo} cor={KL.cor} sombra={KL.sombra} luz={14 * k} brilho={[-R * 0.42, cy - R * 0.5, R * 0.24, R * 0.13, -35]} corBrilho={KL.brilho} opBrilho={0.95}>
        {[[-0.55, 0.35, 0.09], [0.5, -0.45, 0.07], [0.62, 0.3, 0.1], [-0.2, 0.62, 0.07], [0.15, -0.72, 0.06]].map(([x, y, r], i) => <circle key={i} cx={f1(sh * 0.4 + x * R)} cy={f1(cy + y * R)} r={f1(r * R)} fill={KL.pinta} />)}
        {/* cicatrizes de broto (anéis) */}
        <ellipse cx={f1(R * 0.62 + sh * 0.3)} cy={f1(cy - R * 0.18)} rx={R * 0.13} ry={R * 0.1} fill="none" stroke={KL.cicatriz} strokeWidth={3.2 * k} />
        <ellipse cx={f1(-R * 0.66 + sh * 0.3)} cy={f1(cy - R * 0.36)} rx={R * 0.1} ry={R * 0.08} fill="none" stroke={KL.cicatriz} strokeWidth={2.8 * k} />
      </Massa>
      <g transform={`translate(${f1(sh)} ${f1(yRosto)}) scale(${n3(k)})`}>
        <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={p.boca ?? 0} tam={11} dist={2.9} vira={vira * 0.6} pele={KL.cor} semBoca={sopra > 0.05} />
        {sopra > 0.05 && [-1, 1].map((l) => <ellipse key={l} cx={l * 26} cy={22} rx={12 + 4 * sopra} ry={9 + 3 * sopra} fill={C.rosaBochecha} opacity={0.75} />)}
      </g>
      {sopra > 0.05 && <g transform={`translate(${f1(sh + 2 * k)} ${f1(bocaY)}) scale(${n3(k)})`}><LinguaDeSogra sopra={sopra} a={a} cores={cores} /></g>}
      {chapeu && <g transform={`translate(${f1(14 * k + sh * 0.5)} ${f1(cy - R * 0.9)}) rotate(${f1(18 + Math.sin(a * 3 + seed) * 4)})`}><ChapeuFesta cores={cores} a={a} tam={k * 0.95} /></g>}
      {bracos && (
        <g>
          <Membro de={oE} ate={maoE} larg={9 * k} cor={KL.sombra} k={0.2} lado={1} />
          <Membro de={oD} ate={maoD} larg={9 * k} cor={KL.sombra} k={0.2} lado={-1} />
          <Mao x={maoE[0]} y={maoE[1]} ang={200} r={10 * k} cor={KL.cor} sombra={KL.sombra} lado={-1} fecha={0.3} />
          <Mao x={maoD[0]} y={maoD[1]} ang={-20} r={10 * k} cor={KL.cor} sombra={KL.sombra} lado={1} fecha={0.3} />
        </g>
      )}
      {confete && Array.from({ length: 7 }, (_, i) => {
        const pp = (a * 0.45 + h01(i, seed)) % 1;
        const x = (h01(i, seed + 2) - 0.5) * R * 3.2 + Math.sin(pp * 9 + i) * 10, y = cy - R * 1.9 + pp * R * 2.6;
        const cc = [cores[0], cores[1], C.amarelo, C.acido, C.azul][i % 5];
        return <rect key={i} x={-6} y={-3.5} width={12} height={7} rx={1.5} fill={cc} stroke={C.linha} strokeWidth={1.8} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(pp * 500 + i * 40)}) scale(1 ${n3(Math.cos(pp * 14 + i))})`} opacity={f1(Math.sin(pp * Math.PI))} />;
      })}
    </g>
  );
};

/** layout do cacho (centros e raios), origem = pés da mãe */
export const cachoLevedo = (n: number, seed: number) => {
  const nos: { c: Pt; r: number; pai: number; dir: Pt }[] = [{ c: [0, -72], r: 64, pai: -1, dir: [0, -1] }];
  for (let i = 1; i < n; i++) {
    const pai = Math.floor((i - 1) / 2);
    const P = nos[pai];
    const lado = i % 2 ? -1 : 1;
    let g = (-90 + lado * (38 + 40 * h01(i, seed))) * (Math.PI / 180);
    const r = Math.max(34, P.r * (0.8 + 0.14 * h01(i, seed + 1)));
    let dir: Pt = [Math.cos(g), Math.sin(g)];
    let c: Pt = [P.c[0] + dir[0] * (P.r + r * 0.8), P.c[1] + dir[1] * (P.r + r * 0.8)];
    if (c[1] + r > -4) { g = -Math.PI / 2 + lado * 0.6; dir = [Math.cos(g), Math.sin(g)]; c = [P.c[0] + dir[0] * (P.r + r * 0.8), P.c[1] + dir[1] * (P.r + r * 0.8)]; }
    nos.push({ c, r, pai, dir });
  }
  return nos;
};

/** Cacho de leveduras brotando em cascata. `brota` 0…1: a bola i (i ≥ 1) nasce entre (i−1)/(n−1)·0,85 e +0,25. */
export const LevedoCacho: React.FC<{ a?: number; seed?: number; n?: number; brota?: number; sopra?: number; confete?: boolean; s?: [number, number] }> = ({ a = 0, seed = 1, n = 7, brota = 1, sopra = 0, confete = false, s = [1, 1] }) => {
  const nos = cachoLevedo(n, seed);
  const kk = nos.map((_, i) => (i === 0 ? 1 : backOut(c01((brota - ((i - 1) / Math.max(1, n - 1)) * 0.82) / 0.18))));
  // posição atual: nasce da borda do pai
  const pos: Pt[] = [];
  nos.forEach((no, i) => {
    if (i === 0) { pos.push(no.c); return; }
    const P = pos[no.pai], pr = nos[no.pai].r * kk[no.pai];
    const d = pr + no.r * 0.8 * kk[i];
    pos.push([P[0] + no.dir[0] * d, P[1] + no.dir[1] * d]);
  });
  const exprs: Expr[] = ["ri", "feliz", "piscadinha", "maroto", "ri", "feliz", "ri"];
  const ordem = nos.map((_, i) => i).reverse(); // filhos atrás
  return (
    <g transform={`scale(${n3(s[0])} ${n3(s[1])})`}>
      <ellipse cx={0} cy={3} rx={80 + n * 6} ry={14} fill="#3a0d1f" opacity={0.2} />
      {ordem.map((i) => {
        if (kk[i] <= 0.001) return null;
        const no = nos[i], c = pos[i];
        return (
          <g key={i}>
            <g transform={`translate(${f1(c[0])} ${f1(c[1] + (i === 0 ? 72 : no.r))})`}>
              <Levedo a={a + i * 0.37} seed={seed + i} r={no.r} pes={i === 0} bracos={i === 0 || i % 3 === 1} sombra={false} brota={i === 0 ? 1 : c01((brota - ((i - 1) / Math.max(1, n - 1)) * 0.82) / 0.18)}
                expr={exprs[i % exprs.length]} sopra={i % 3 === 0 && i > 0 ? sopra : i === 0 ? sopra : 0} confete={confete && i === 0} vira={i === 0 ? 0 : no.dir[0] * 0.5} chapeu={i % 2 === 0 || i === 1} />
            </g>
          </g>
        );
      })}
      {/* pescocinhos do broto por cima: fundem mãe e filha (lê como brotamento) */}
      {nos.map((no, i) => {
        if (i === 0 || kk[i] <= 0.05) return null;
        const P = pos[no.pai], c = pos[i];
        const pr = nos[no.pai].r * kk[no.pai];
        const q = lerpP(P, c, pr / (pr + no.r * 0.8 * kk[i]));
        const rr = no.r * 0.3 * Math.min(1, kk[i]);
        const ang = (Math.atan2(c[1] - P[1], c[0] - P[0]) * 180) / Math.PI;
        return (
          <g key={"p" + i} transform={`translate(${f1(q[0])} ${f1(q[1])}) rotate(${f1(ang)})`}>
            <ellipse rx={f1(rr * 0.7)} ry={f1(rr)} fill={KL.cor} />
            <path d={`M${f1(-rr * 0.7)} ${f1(-rr)} Q0 ${f1(-rr * 0.55)} ${f1(rr * 0.7)} ${f1(-rr)} M${f1(-rr * 0.7)} ${f1(rr)} Q0 ${f1(rr * 0.55)} ${f1(rr * 0.7)} ${f1(rr)}`} fill="none" stroke={C.linha} strokeWidth={SWD} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

/* ================================================================== HALTER-COMPRIMIDO */
/** Barra com 2 cápsulas gigantes de peso. Origem = centro da barra; `comp` = largura total; `verga` 0…1 (pontas caem). */
export const HalterComprimido: React.FC<{ comp?: number; verga?: number; a?: number; texto?: string }> = ({ comp = 470, verga = 0, a = 0, texto = "500mg" }) => {
  const L = comp / 2, dv = verga * 26 + Math.sin(a * 14) * 2 * verga;
  const ang = (Math.atan2(dv, L) * 180) / Math.PI;
  const bar = `M${-L + 20} ${f1(dv)} Q0 ${f1(-dv)} ${L - 20} ${f1(dv)}`;
  return (
    <g>
      <path d={bar} fill="none" stroke={C.linha} strokeWidth={20} strokeLinecap="round" />
      <path d={bar} fill="none" stroke={C.metal} strokeWidth={10} strokeLinecap="round" />
      <path d={`M${-L * 0.3} ${f1(-dv * 0.6 - 2)} L${L * 0.3} ${f1(-dv * 0.6 - 2)}`} stroke={C.metalB} strokeWidth={3} strokeLinecap="round" />
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * (L - 46)} ${f1(dv * 0.85)}) rotate(${f1(90 + l * ang)})`}>
          <MunicaoCapsula comp={150} larg={72} sw={SW} texto={l > 0 ? texto : undefined} />
        </g>
      ))}
      {[-1, 1].map((l) => <rect key={"t" + l} x={l * (L - 96) - 7} y={f1(dv * 0.6 - 18)} width={14} height={36} rx={4} fill={C.metalS} stroke={C.linha} strokeWidth={SWD} />)}
    </g>
  );
};

/* ================================================================== BOMBADÃO */
export type PoseBombadao = "base" | "pisada" | "flexiona" | "mastiga" | "halter";
export type BombadaoProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number; passo?: number;
  maoE?: Pt; maoD?: Pt; cotE?: Pt; cotD?: Pt; fechaE?: number; fechaD?: number;
  a?: number; pose?: PoseBombadao; cresce?: number; pisada?: number; boing?: number; bola?: number; levanta?: number; oculos?: number;
  sombra?: boolean; s?: [number, number];
};
export const CORES_BOMBADAO = { cor: "#e0651e", sombra: "#a8430f", brilho: "#ffb070", pili: "#7d300b", regata: "#f8f4ee", regataS: "#d8cfc6", short: "#2c2f6b", shortS: "#1b1d47", ouro: "#ffc93c", ouroS: "#d48f12", tenis: "#f4f1ec", chiclete: "#ff7ea4" };
const KB = CORES_BOMBADAO;
export const BOMBADAO = { rosto: [0, -372] as Pt, boca: [0, -336] as Pt, peito: [0, -240] as Pt, ombroE: [-142, -350] as Pt, ombroD: [142, -350] as Pt, altura: 490 };

const TORSO = "M-72 -112 C-96 -200 -166 -272 -156 -352 C-150 -424 -84 -456 0 -456 C84 -456 150 -424 156 -352 C166 -272 96 -200 72 -112 Q0 -94 -72 -112 Z";
const REGATA = "M-132 -286 C-128 -330 -122 -372 -118 -412 L-92 -418 C-88 -350 -66 -290 0 -276 C66 -290 88 -350 92 -418 L118 -412 C122 -372 128 -330 132 -286 C118 -222 96 -168 84 -96 L-84 -96 C-96 -168 -118 -222 -132 -286 Z";

/** braço musculoso: ombro (deltoide) → cotovelo (bíceps) → punho */
const BracoForte: React.FC<{ o: Pt; cot: Pt; mao: Pt; lado: number; m: number; flex: number; veia: number; fecha: number }> = ({ o, cot, mao, lado, m, flex, veia, fecha }) => {
  const mid: Pt = lerpP(o, cot, 0.5);
  const dx = cot[0] - o[0], dy = cot[1] - o[1], L = Math.hypot(dx, dy) || 1;
  // bíceps empurra para o lado "de cima" do braço
  let nx = -dy / L, ny = dx / L; if (ny > 0) { nx = -nx; ny = -ny; }
  const rb = (24 + 16 * flex) * m;
  const bc: Pt = [mid[0] + nx * rb * 0.45, mid[1] + ny * rb * 0.45];
  const angAnte = (Math.atan2(mao[1] - cot[1], mao[0] - cot[0]) * 180) / Math.PI;
  return (
    <g>
      <path d={`M${f1(o[0])} ${f1(o[1])} L${f1(cot[0])} ${f1(cot[1])}`} stroke={C.linha} strokeWidth={46 * m + SW * 2} strokeLinecap="round" />
      <circle cx={bc[0]} cy={bc[1]} r={rb + SW} fill={C.linha} />
      <path d={`M${f1(cot[0])} ${f1(cot[1])} L${f1(mao[0])} ${f1(mao[1])}`} stroke={C.linha} strokeWidth={40 * m + SW * 2} strokeLinecap="round" />
      <path d={`M${f1(o[0])} ${f1(o[1])} L${f1(cot[0])} ${f1(cot[1])}`} stroke={KB.cor} strokeWidth={46 * m} strokeLinecap="round" />
      <path d={`M${f1(cot[0])} ${f1(cot[1])} L${f1(mao[0])} ${f1(mao[1])}`} stroke={KB.cor} strokeWidth={40 * m} strokeLinecap="round" />
      <path d={`M${f1(cot[0] + 6)} ${f1(cot[1] + 8)} L${f1(mao[0] + 6)} ${f1(mao[1] + 6)}`} stroke={KB.sombra} strokeWidth={14 * m} strokeLinecap="round" opacity={0.5} />
      <circle cx={bc[0]} cy={bc[1]} r={rb} fill={KB.cor} />
      <path d={`M${f1(bc[0] - rb * 0.6)} ${f1(bc[1] + rb * 0.55)} Q${f1(bc[0])} ${f1(bc[1] + rb * 0.95)} ${f1(bc[0] + rb * 0.7)} ${f1(bc[1] + rb * 0.45)}`} fill="none" stroke={KB.sombra} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={bc[0] - rb * 0.32} cy={bc[1] - rb * 0.38} rx={rb * 0.36} ry={rb * 0.2} fill={KB.brilho} opacity={0.75} transform={`rotate(-25 ${f1(bc[0] - rb * 0.32)} ${f1(bc[1] - rb * 0.38)})`} />
      {veia > 0 && <path d={`M${f1(bc[0] - rb * 0.2)} ${f1(bc[1] - rb * 0.1)} q${f1(8 * lado)} ${f1(-10)} ${f1(2 * lado)} ${f1(-20)} q${f1(-6 * lado)} -8 ${f1(4 * lado)} -16`} fill="none" stroke={KB.sombra} strokeWidth={4 * veia} strokeLinecap="round" opacity={veia} />}
      <Mao x={mao[0]} y={mao[1]} ang={angAnte} r={30 * m} cor={KB.cor} sombra={KB.sombra} lado={lado} fecha={fecha} />
      {/* munhequeira dourada */}
      <path d={`M${f1(lerp(cot[0], mao[0], 0.72))} ${f1(lerp(cot[1], mao[1], 0.72))} L${f1(lerp(cot[0], mao[0], 0.84))} ${f1(lerp(cot[1], mao[1], 0.84))}`} stroke={C.linha} strokeWidth={46 * m + SW * 2} strokeLinecap="butt" />
      <path d={`M${f1(lerp(cot[0], mao[0], 0.72))} ${f1(lerp(cot[1], mao[1], 0.72))} L${f1(lerp(cot[0], mao[0], 0.84))} ${f1(lerp(cot[1], mao[1], 0.84))}`} stroke={KB.ouro} strokeWidth={46 * m} strokeLinecap="butt" />
    </g>
  );
};

/** óculos escuros flat-top (centro entre lentes) */
const OculosFlat: React.FC<{ vira: number }> = ({ vira }) => {
  const sh = vira * 10;
  return (
    <g transform={`translate(${f1(sh)} 0)`}>
      <path d="M-82 -10 L-96 -2 M82 -10 L96 -2" stroke={C.linha} strokeWidth={6} strokeLinecap="round" />
      {[-1, 1].map((l) => (
        <g key={l}>
          <path d={`M${l * 8} -16 L${l * 80} -16 L${l * 74} 8 Q${l * 62} 20 ${l * 40} 18 Q${l * 14} 16 ${l * 10} 4 Z`} fill="#16121c" stroke={C.linha} strokeWidth={SW * 0.9} strokeLinejoin="round" />
          <path d={`M${l * 30} 14 L${l * 52} -14 L${l * 62} -14 L${l * 40} 16 Z`} fill="#ff7a3c" opacity={0.55} />
          <path d={`M${l * 50} 16 L${l * 68} -14 L${l * 72} -14 L${l * 56} 16 Z`} fill="#fff" opacity={0.4} />
        </g>
      ))}
      <rect x={-84} y={-22} width={168} height={9} rx={4} fill={KB.ouro} stroke={C.linha} strokeWidth={SWD} />
      <path d="M-70 -19 L70 -19" stroke="#fff3c0" strokeWidth={2} strokeLinecap="round" />
    </g>
  );
};

export const Bombadao: React.FC<BombadaoProps> = (p) => {
  const id = useUid("bom");
  const { a = 0, pose = "base", olhar = [0, 0], s = [1, 1], sombra = true } = p;
  const cr = c01(p.cresce ?? 0), m = 1 + 0.25 * cr, esc = 1 + 0.33 * cr;
  const ocu = c01(p.oculos ?? 1), boing = c01(p.boing ?? 0), bola = c01(p.bola ?? 0), lev = c01(p.levanta ?? 0), pis = c01(p.pisada ?? 0);
  const vira = p.vira ?? 0, sh = vira * 22;
  let incl = p.incl ?? 0;
  let expr: Expr = p.expr ?? "maroto";
  const pisca = p.pisca ?? piscar(a, 53);
  let boca = p.boca ?? 0;
  let cotE: Pt = [-212, -250], cotD: Pt = [212, -250], maoE: Pt = [-196, -150], maoD: Pt = [196, -150];
  let fE = 1, fD = 1, flex = 0.2;
  let passo = p.passo ?? 0;
  let pD: Pt = [54, -4], pE: Pt = [-54, -4];
  let halter: React.ReactNode = null;
  if (pose === "pisada") {
    const h = pis < 0.72 ? Math.sin((pis / 0.72) * Math.PI * 0.5) : 1 - Math.pow((pis - 0.72) / 0.28, 2);
    pD = [62 + h * 62, -4 - h * 112]; incl = (p.incl ?? 0) - h * 5;
    cotE = [-220, -262 + h * 20]; maoE = [-176, -170 + h * 10]; cotD = [214, -250 - h * 30]; maoD = [226, -160 - h * 50];
    expr = p.expr ?? (h > 0.5 ? "determinado" : "maroto");
  } else if (pose === "flexiona") {
    flex = 1; cotE = [-262, -372]; maoE = [-214, -482]; cotD = [262, -372]; maoD = [214, -482];
    expr = p.expr ?? "ri";
  } else if (pose === "mastiga") {
    const mast = Math.abs(Math.sin(a * 9));
    cotD = [200, -270]; maoD = [92, -330]; fD = 0.7; cotE = [-216, -250]; maoE = [-150, -140];
    boca = p.boca ?? (bola > 0.05 ? 0 : 0.12 + 0.3 * mast);
    expr = p.expr ?? "maroto";
    if (bola > 0.05) { maoD = [196, -210]; cotD = [214, -260]; }
  } else if (pose === "halter") {
    const yH = lerp(-236, -560, lev);
    maoE = [-150, yH]; maoD = [150, yH]; cotE = [lerp(-214, -226, lev), lerp(-190, -450, lev)]; cotD = [lerp(214, 226, lev), lerp(-190, -450, lev)];
    fE = 1; fD = 1; flex = 0.4 + 0.6 * lev; expr = p.expr ?? (lev > 0.5 ? "determinado" : "maroto");
    halter = <g transform={`translate(0 ${f1(yH)})`}><HalterComprimido verga={0.3 + 0.7 * lev} a={a} /></g>;
  }
  if (p.cotE) cotE = p.cotE;
  if (p.cotD) cotD = p.cotD;
  if (p.maoE) maoE = p.maoE;
  if (p.maoD) maoD = p.maoD;
  if (p.fechaE !== undefined) fE = p.fechaE;
  if (p.fechaD !== undefined) fD = p.fechaD;
  if (passo) { pE = [-54 - passo * 26, -4 + Math.max(0, passo) * -18]; pD = [54 + passo * 26, -4 + Math.max(0, -passo) * -18]; }
  // boing: peito amassa (squash local)
  const bq = boing > 0 && boing < 1 ? Math.sin(boing * Math.PI) * Math.exp(-2 * boing) : 0;
  const peitoSq: [number, number] = [1 + 0.06 * bq, 1 - 0.05 * bq];
  const oE: Pt = [-142 * (1 + 0.06 * cr) + sh * 0.3, -350], oD: Pt = [142 * (1 + 0.06 * cr) + sh * 0.3, -350];
  const rasga = c01((cr - 0.75) / 0.25);
  const yOc = lerp(-452, -376, ocu);
  return (
    <g transform={`scale(${n3(s[0] * esc)} ${n3(s[1] * esc)})`}>
      {sombra && <ellipse cx={0} cy={4} rx={150} ry={20} fill="#3a0d1f" opacity={0.24} />}
      <g transform={`rotate(${f1(incl)} 0 -100)`}>
        {/* pernas + tênis cano alto */}
        {[[-1, pE], [1, pD]].map(([l, pt]) => {
          const lado = l as number, q = pt as Pt;
          return (
            <g key={lado}>
              <Membro de={[lado * 44, -110]} ate={[q[0], q[1] - 30]} larg={30} cor={KB.sombra} k={0.06} lado={-lado} />
              <g transform={`translate(${f1(q[0] + lado * 4)} ${f1(q[1] + 4)}) scale(${lado * 1.25} 1.25)`}>
                <Massa d="M-17 -38 L-17 -12 C-22 -6 -21 6 -14 6 L30 6 C40 6 41 -4 34 -10 C27 -14 14 -14 10 -18 L10 -38 Z" cor={KB.tenis} sombra="#d4ccd2" luz={5} brilho={[-6, -30, 5, 6, 0]} sw={SW * 0.85} />
                <path d="M-18 2 L38 2" stroke={C.linha} strokeWidth={3} />
                <path d="M-14 -24 L8 -24" stroke={KB.cor} strokeWidth={5} strokeLinecap="round" />
                <path d="M-6 -16 L16 -4" stroke={KB.short} strokeWidth={4} strokeLinecap="round" />
              </g>
            </g>
          );
        })}
        {/* shortinho */}
        <Massa d="M-82 -132 L82 -132 L92 -72 Q60 -64 34 -72 L0 -98 L-34 -72 Q-60 -64 -92 -72 Z" cor={KB.short} sombra={KB.shortS} luz={8} brilho={null} sw={SW} />
        <path d="M-88 -84 L-80 -126 M88 -84 L80 -126" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
        {/* braço de trás? (os dois na frente — pose aberta) */}
        <g transform={`translate(0 -240) scale(${n3(peitoSq[0])} ${n3(peitoSq[1])}) translate(0 240)`}>
          {/* TORSO (= cabeça) */}
          <clipPath id={id}><path d={TORSO} /></clipPath>
          <Massa d={TORSO} cor={KB.cor} sombra={KB.sombra} luz={22} brilho={[-92 + sh * 0.2, -400, 26, 13, -30]} corBrilho={KB.brilho} opBrilho={0.8}>
            {[[-120, -330, 9], [112, -300, 11], [-96, -410, 6], [126, -398, 7]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={KB.sombra} opacity={0.45} />)}
          </Massa>
          {/* parede celular grossa (linha interna) */}
          <path d="M-138 -300 C-152 -380 -104 -442 0 -444 C104 -442 152 -380 138 -300" fill="none" stroke={KB.brilho} strokeWidth={4} opacity={0.45} strokeLinecap="round" />
          {/* regata */}
          <g clipPath={`url(#${id})`}>
            <Massa d={REGATA} cor={KB.regata} sombra={KB.regataS} luz={14} brilho={[-70, -250, 10, 34, -10]} opBrilho={0.8}>
              <path d="M-74 -262 Q-36 -238 -4 -262 M4 -262 Q36 -238 74 -262" fill="none" stroke={KB.regataS} strokeWidth={5} strokeLinecap="round" />
              {/* logo: comprimido proibido */}
              <g transform="translate(0 -190)">
                <circle r={34} fill="#fff" stroke="#e5343f" strokeWidth={8} />
                <g transform="rotate(-35)"><MunicaoCapsula comp={50} larg={20} sw={3} /></g>
                <path d="M-24 -24 L24 24" stroke="#e5343f" strokeWidth={8} strokeLinecap="round" />
              </g>
              {rasga > 0 && <g opacity={rasga}>
                <path d="M-112 -250 l18 6 -12 10 20 4 -10 12" fill="none" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
                <path d="M110 -222 l-18 4 12 12 -20 2 10 12" fill="none" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
                <path d="M-60 -120 l10 -14 8 10 8 -12" fill="none" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
              </g>}
            </Massa>
          </g>
          {/* corrente de ouro + pingente R */}
          {Array.from({ length: 15 }, (_, i) => {
            const t = i / 14, x = lerp(-70, 70, t), y = -318 + Math.sin(t * Math.PI) * 44;
            return <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={6} ry={4.5} fill={i % 2 ? KB.ouro : KB.ouroS} stroke={C.linha} strokeWidth={2.2} transform={`rotate(${f1((t - 0.5) * -120)} ${f1(x)} ${f1(y)})`} />;
          })}
          <g transform={`translate(0 -258) rotate(${f1(Math.sin(a * 3) * 6)})`}>
            <circle cx={0} cy={0} r={17} fill={KB.ouro} stroke={C.linha} strokeWidth={SWD} />
            <text x={0} y={8} textAnchor="middle" fontFamily="Lon" fontSize={24} fill={KB.ouroS}>R</text>
            <circle cx={-6} cy={-7} r={3} fill="#fff" opacity={0.8} />
          </g>
          {/* rosto */}
          <g transform={`translate(${f1(sh)} -372)`}>
            <Rosto expr={expr} olhar={olhar} pisca={ocu > 0.6 ? 0 : pisca} boca={boca} tam={17} dist={2.7} vira={vira * 0.6} pele={KB.cor} />
          </g>
          {/* topete flat-top de pili */}
          <Massa d="M-80 -444 L-82 -480 Q0 -496 82 -480 L80 -444 Q0 -462 -80 -444 Z" cor={KB.pili} sombra="#5a2006" luz={5} brilho={[-40, -482, 26, 4, 0]} corBrilho="#c0622a" opBrilho={0.8} sw={SW}>
            {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-74 + i * 9.8} -486 l0 28`} stroke="#5a2006" strokeWidth={2.4} opacity={0.8} />)}
          </Massa>
          {/* óculos */}
          <g transform={`translate(${f1(sh * (0.5 + 0.5 * ocu))} ${f1(yOc)}) scale(1 ${n3(lerp(0.7, 1, ocu))})`}><OculosFlat vira={vira} /></g>
          {/* bola de chiclete */}
          {bola > 0.05 && (
            <g transform={`translate(${f1(sh * 1.1)} -332)`}>
              <circle cx={0} cy={bola * 26} r={f1(10 + bola * 62)} fill={KB.chiclete} stroke={C.linha} strokeWidth={SW} opacity={0.95} />
              <ellipse cx={-bola * 22} cy={bola * 26 - bola * 30} rx={bola * 16} ry={bola * 9} fill="#fff" opacity={0.75} transform={`rotate(-30 ${f1(-bola * 22)} ${f1(bola * 26 - bola * 30)})`} />
              <path d={`M${f1(bola * 18)} ${f1(bola * 52)} q8 -4 12 4`} fill="none" stroke="#c94b72" strokeWidth={3} strokeLinecap="round" />
            </g>
          )}
          {/* onda do BOING no peito */}
          {boing > 0 && boing < 0.6 && <g opacity={f1(1 - boing / 0.6)}>
            <ellipse cx={0} cy={-240} rx={30 + boing * 200} ry={14 + boing * 70} fill="none" stroke="#fff" strokeWidth={8} />
            {[-1, 1].map((l) => <Risco key={l} d={`M${l * 60} -300 l${l * 22} -22 M${l * 70} -240 l${l * 30} 0 M${l * 60} -180 l${l * 22} 22`} sw={5} />)}
          </g>}
        </g>
        {halter && lev < 0.5 && halter}
        <BracoForte o={oE} cot={cotE} mao={maoE} lado={-1} m={m} flex={flex} veia={c01((cr - 0.4) * 2.5)} fecha={fE} />
        <BracoForte o={oD} cot={cotD} mao={maoD} lado={1} m={m} flex={flex} veia={c01((cr - 0.4) * 2.5)} fecha={fD} />
        {/* deltoides por cima */}
        {[oE, oD].map((o, i) => <Massa key={i} d={elipP(o[0], o[1], 40 * m, 36 * m)} cor={KB.cor} sombra={KB.sombra} luz={8} brilho={[o[0] - 12, o[1] - 14, 12, 7, -30]} corBrilho={KB.brilho} opBrilho={0.8} />)}
        {halter && lev >= 0.5 && halter}
        {pose === "mastiga" && bola <= 0.05 && <g transform={`translate(${f1(maoD[0] - 18)} ${f1(maoD[1] - 6)}) rotate(-30)`}><MunicaoCapsula comp={40} larg={17} sw={3} /></g>}
      </g>
    </g>
  );
};
