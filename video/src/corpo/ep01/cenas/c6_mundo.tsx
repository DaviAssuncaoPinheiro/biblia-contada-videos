// CENAS 6 e 7 — mundo compartilhado: close na PAREDE do estômago (tijolinhos) com o ressalto de carne onde a muralha de
// muco se apoia, o lago de ácido na frente, pregas desfocadas perto da lente e o Glóbi de boia no canto.
// Mesma parede (mesma semente, mesma grade, mesma escala 1:1 com o Tijolinho avulso) nas duas cenas.
//
// MAPA (mundo; câmera padrão 960,540 z=1):
//   parede: tijolos 124×128 (face 112×116 = face do Tijolinho em s=1), origem (−340, −260), 21 colunas × 8 fiadas → base y=764
//   ressalto de carne: topo y=782 (pés dos Gosmos / base da muralha) · lago: superfície y=830
//   tijolo(c, r) dá o centro do tijolo (fiadas ímpares deslocadas meio tijolo, coluna 0 = meio-tijolo cortado).
import React from "react";
import { C, Cam, Em, Expr, Massa, Pt, Risco, SW, Suor, c01, piscar, rng } from "../../base";
import { FaceTijolo, TIJ, ladrilho, EstrelasTontas } from "../../personagens/tijolinho";
import { Globi, GlobiProps } from "../../personagens/globi";
import { EstomagoFrente, LagoAcido, Splash, ondaEm } from "../../cenarios/estomago";
import { CARNE_MEIO, Gotejo, Prega } from "../../cenarios/comum";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

export const PW = { ox: -340, oy: -260, bw: 124, bh: 128, gap: 12, cols: 21, rows: 8 } as const;
export const BORDA_Y = 782;
export const LAGO_Y = 830;
export const PAREDE_BASE = PW.oy + PW.rows * PW.bh; // 764

/** centro do tijolo (coluna c, fiada r) */
export const tijolo = (c: number, r: number): Pt => [PW.ox + (r % 2 ? -PW.bw / 2 : 0) + c * PW.bw + PW.bw / 2, PW.oy + r * PW.bh + PW.bh / 2];

/** hit-stop SEM atraso acumulado: dentro de [h, h+n quadros) o tempo fica em h; depois volta ao tempo real (mantém a âncora nas falas) */
export const congelaLocal = (a: number, hits: number[], n = 4) => {
  for (const h of hits) if (a >= h && a < h + n / 30) return h;
  return a;
};
/** retângulo do mundo visível pela câmera (+ margem) para não desenhar o que está fora */
export const vista = (cam: Cam, m = 160): [number, number, number, number] => {
  const z = cam.z ?? 1, x = cam.x ?? 960, y = cam.y ?? 540;
  return [x - 960 / z - m, y - 540 / z - m, x + 960 / z + m, y + 540 / z + m];
};
/** mundo → tela (sem rotação) */
export const paraTela = (cam: Cam, p: Pt, tr: Pt = [0, 0]): Pt => {
  const z = cam.z ?? 1;
  return [960 + tr[0] + (p[0] - (cam.x ?? 960)) * z, 540 + tr[1] + (p[1] - (cam.y ?? 540)) * z];
};
/** crista da MuralhaMuco (mesma fórmula do componente, sem impactos): y local (negativo) em x local */
export const cristaLocal = (xl: number, a: number, h: number, seed: number) => -h + 9 * Math.sin(xl * 0.011 + a * 1.5 + seed) + 5 * Math.sin(xl * 0.027 - a * 2.1);

/* ------------------------------------------------------------------ PAREDE */
export type EstadoTij = {
  buraco?: boolean; oculto?: boolean; velho?: number; expr?: Expr; olhar?: Pt; boca?: number;
  dx?: number; dy?: number; rot?: number; sx?: number; sy?: number; op?: number; tonto?: boolean; suor?: boolean;
};

/** Buraco de tijolo (carne escura) centrado na origem */
export const BuracoTij: React.FC<{ massa?: number }> = ({ massa = 0 }) => {
  const w = PW.bw - PW.gap, h = PW.bh - PW.gap;
  return (
    <g>
      <path d={ladrilho(w, h, 18, 0)} fill={C.carneFundo} stroke={C.linha} strokeWidth={SW * 0.8} />
      <path d={`M${-w / 2 + 6} ${-h / 2 + 14} Q0 ${-h / 2 + 2} ${w / 2 - 6} ${-h / 2 + 14}`} fill="none" stroke="#4a0f1f" strokeWidth={14} opacity={0.7} />
      {massa > 0 && (
        <g>
          <clipPath id="c7massaClip"><path d={ladrilho(w, h, 18, 0)} /></clipPath>
          <g clipPath="url(#c7massaClip)">
            <path d={`M${-w / 2 - 4} ${h / 2 + 4} L${-w / 2 - 4} ${h / 2 - h * massa} Q${-w * 0.2} ${h / 2 - h * massa - 14} 0 ${h / 2 - h * massa - 4} T${w / 2 + 4} ${h / 2 - h * massa} L${w / 2 + 4} ${h / 2 + 4} Z`} fill={TIJ.massa} stroke={C.linha} strokeWidth={3.5} />
            {[-30, 4, 30].map((x, i) => <circle key={i} cx={x} cy={h / 2 - h * massa * 0.5 + i * 6} r={3} fill={TIJ.massaS} />)}
          </g>
        </g>
      )}
    </g>
  );
};

/** Face de tijolo da grade com o mesmo sorteio (cor, expressão, núcleo) que a parede usa — para tirar um da parede e animar à parte. */
export const FaceDaParede: React.FC<{ c: number; r: number; a: number; e?: EstadoTij; seed?: number }> = ({ c, r, a, e = {}, seed = 1 }) => {
  const k = r * 31 + c * 7 + seed * 13;
  const R = rng(k);
  const EXPRS: Expr[] = ["feliz", "neutro", "feliz", "sono", "feliz", "neutro", "maroto", "feliz"];
  const tint = R() * 0.35, ex = EXPRS[Math.floor(R() * EXPRS.length)], nu: Pt = [(R() > 0.5 ? 1 : -1) * 0.6, 0.5 + R() * 0.1];
  const ol: Pt = e.olhar ?? [Math.sin(a * 0.7 + k) * 0.6, Math.cos(a * 0.5 + k) * 0.3];
  return (
    <FaceTijolo w={PW.bw - PW.gap} h={PW.bh - PW.gap} expr={e.expr ?? ex} olhar={ol} pisca={e.expr === "tonto" ? 0 : piscar(a, k)} boca={e.boca ?? 0}
      seed={k} tint={tint} nucleo={nu} velho={e.velho ?? 0} />
  );
};

/**
 * Parede de tijolinhos (grade fixa PW). `estado(c, r)` muda um tijolo (buraco, velho, expressão, deslocamento…).
 * `vis` = retângulo visível (culling). `luzLago` = faixa verde do ácido iluminando a base.
 */
export const ParedeC6: React.FC<{ a: number; vis?: [number, number, number, number]; estado?: (c: number, r: number) => EstadoTij | null; seed?: number; luzLago?: number; brilhoNovo?: number }> = ({
  a, vis = [-9999, -9999, 9999, 9999], estado, seed = 1, luzLago = 1, brilhoNovo = 0,
}) => {
  const { ox, oy, bw, bh, cols, rows } = PW;
  const W = cols * bw, H = rows * bh;
  const x0 = Math.max(ox, vis[0]), x1 = Math.min(ox + W, vis[2]), y0 = Math.max(oy, vis[1]), y1 = Math.min(oy + H, vis[3]);
  const tijs: React.ReactNode[] = [];
  const extras: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const n = r % 2 ? cols + 1 : cols;
    for (let c = 0; c < n; c++) {
      const [cx, cy] = tijolo(c, r);
      if (cx + bw < vis[0] || cx - bw > vis[2] || cy + bh < vis[1] || cy - bh > vis[3]) continue;
      const e = estado?.(c, r) ?? {};
      if (e.oculto) continue;
      if (e.buraco) { tijs.push(<g key={`${r}-${c}`} transform={`translate(${cx} ${cy})`}><BuracoTij /></g>); continue; }
      const resp = 1 + 0.012 * Math.sin(a * 2.2 + r * 31 + c * 7);
      const sx = e.sx ?? 1, sy = (e.sy ?? 1) * resp;
      tijs.push(
        <g key={`${r}-${c}`} transform={`translate(${f1(cx + (e.dx ?? 0))} ${f1(cy + (e.dy ?? 0))}) rotate(${f1(e.rot ?? 0)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`} opacity={e.op ?? 1}>
          <FaceDaParede c={c} r={r} a={a} e={e} seed={seed} />
        </g>,
      );
      if (e.tonto) extras.push(<g key={`t${r}-${c}`} transform={`translate(${cx + (e.dx ?? 0)} ${cy + (e.dy ?? 0) - 62})`}><EstrelasTontas a={a} rx={50} ry={12} /></g>);
      if (e.suor) extras.push(<g key={`s${r}-${c}`}><Suor x={cx + 46} y={cy - 40 + ((a * 60) % 30)} s={1.1} /><Suor x={cx - 50} y={cy - 30 + ((a * 50 + 12) % 26)} s={0.8} rot={-20} /></g>);
    }
  }
  const nPontos = Math.round(((x1 - x0) * (y1 - y0)) / 9000);
  return (
    <g>
      {/* argamassa */}
      <rect x={x0} y={y0} width={Math.max(0, x1 - x0)} height={Math.max(0, y1 - y0)} fill={TIJ.massa} />
      {Array.from({ length: Math.max(0, nPontos) }, (_, i) => { const R = rng(i + seed * 3); return <circle key={i} cx={f1(x0 + R() * (x1 - x0))} cy={f1(y0 + R() * (y1 - y0))} r={1.5 + R() * 2.5} fill={TIJ.massaS} opacity={0.6} />; })}
      {tijs}
      {/* brilho úmido passando na parede */}
      <path d={`M${ox - 40} ${oy + H * 0.3} Q${ox + W * 0.3} ${oy + H * 0.18} ${ox + W + 40} ${oy + H * 0.26}`} fill="none" stroke="#fff" strokeWidth={12} opacity={0.16} />
      <path d={`M${ox - 40} ${oy + H * 0.62} Q${ox + W * 0.6} ${oy + H * 0.5} ${ox + W + 40} ${oy + H * 0.6}`} fill="none" stroke="#fff" strokeWidth={7} opacity={0.12} />
      {/* luz verde do lago subindo pela base da parede (o ácido é emissivo) */}
      {luzLago > 0 && <rect x={x0} y={PAREDE_BASE - 190} width={Math.max(0, x1 - x0)} height={190} fill={C.acidoBrilho} opacity={0.1 * luzLago} />}
      {luzLago > 0 && <rect x={x0} y={PAREDE_BASE - 90} width={Math.max(0, x1 - x0)} height={90} fill={C.acidoBrilho} opacity={0.1 * luzLago} />}
      {/* parede nova: lâmina de brilho atravessando */}
      {brilhoNovo > 0 && brilhoNovo < 1 && (
        <g opacity={Math.sin(brilhoNovo * Math.PI)}>
          <path d={`M${ox + (W + 900) * brilhoNovo - 600} ${oy} l220 0 l-420 ${H} l-220 0 Z`} fill="#fff" opacity={0.28} />
          <path d={`M${ox + (W + 900) * brilhoNovo - 300} ${oy} l70 0 l-420 ${H} l-70 0 Z`} fill="#fff" opacity={0.3} />
        </g>
      )}
      {/* topo da parede mais fundo/escuro (camadas chapadas, sem degradê) */}
      <rect x={x0} y={oy} width={Math.max(0, x1 - x0)} height={420} fill={C.carneFundo} opacity={0.22} />
      <rect x={x0} y={oy} width={Math.max(0, x1 - x0)} height={250} fill={C.carneFundo} opacity={0.22} />
      {/* gotas escorrendo pela argamassa */}
      {[[-30, 1], [410, 3], [820, 0], [1150, 2], [1520, 5], [1910, 4]].map(([x, r], i) => {
        const y = PW.oy + (r + 1) * PW.bh - 6;
        return x > vis[0] - 50 && x < vis[2] + 50 ? <Gotejo key={i} x={x} y={y} a={a} seed={31 + i * 5} comp={110} cor="#ffd6de" s={1.1} /> : null;
      })}
      {extras}
    </g>
  );
};

/** pregas grossas de carne penduradas no alto da parede (moldura do close; aparecem nos planos abertos) */
export const PregasTopo: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <Prega p={[[-420, -40], [80, 40], [520, -10], [900, -90]]} w={150} pal={CARNE_MEIO} a={a} seed={61} pingos={[0.35, 0.62]} compPingo={150} rim={0.25} />
    <Prega p={[[1050, -110], [1450, 10], [1900, 30], [2360, -60]]} w={160} pal={CARNE_MEIO} a={a} seed={62} pingos={[0.3, 0.7]} compPingo={170} rim={0.25} />
    <Prega p={[[700, -170], [880, -70], [1060, -60], [1240, -150]]} w={110} pal={CARNE_MEIO} a={a} seed={63} pingos={[0.5]} compPingo={130} />
  </g>
);

/* ------------------------------------------------------------------ RESSALTO DE CARNE (onde a muralha apoia) */
export const Ressalto: React.FC<{ a: number }> = ({ a }) => {
  const xs = Array.from({ length: 23 }, (_, i) => -420 + i * 125);
  const topo = xs.map((x, i) => [x, BORDA_Y - 4 + 6 * Math.sin(i * 1.7) + 2 * Math.sin(a * 1.2 + i)] as Pt);
  let d = `M${topo[0][0]} ${topo[0][1]}`;
  for (let i = 1; i < topo.length; i++) { const p = topo[i - 1], q = topo[i]; d += ` Q${f1(p[0] + 62)} ${f1(p[1] - 10)} ${f1(q[0])} ${f1(q[1])}`; }
  d += ` L2360 ${LAGO_Y + 80} L-420 ${LAGO_Y + 80} Z`;
  return (
    <g>
      {/* sombra da parede sobre o ressalto */}
      <rect x={-420} y={PAREDE_BASE - 6} width={2780} height={30} fill={C.carneFundo} />
      <Massa d={d} cor={C.carne} sombra={C.carneS} luz={14} brilho={null}>
        <path d={`M-420 ${BORDA_Y + 10} Q960 ${BORDA_Y - 4} 2360 ${BORDA_Y + 10}`} stroke={C.carneB} strokeWidth={10} fill="none" opacity={0.6} />
        {[-200, 140, 520, 900, 1240, 1600, 1980].map((x, i) => <ellipse key={i} cx={x} cy={BORDA_Y + 8 + (i % 2) * 4} rx={26} ry={6} fill="#fff" opacity={0.55} />)}
        {[-60, 380, 760, 1110, 1450, 1820, 2150].map((x, i) => <ellipse key={i} cx={x} cy={BORDA_Y + 30} rx={50} ry={9} fill="#c9506a" opacity={0.5} />)}
        <path d={`M-420 ${LAGO_Y - 6} L2360 ${LAGO_Y - 6}`} stroke={C.acidoBrilho} strokeWidth={22} opacity={0.6} />
      </Massa>
    </g>
  );
};

/** lago na frente da parede (mesmo componente do estômago, com reflexos rosados do ressalto) */
export const LagoParede: React.FC<{ a: number; splash?: Splash[]; agitacao?: number }> = ({ a, splash = [], agitacao = 0.32 }) => (
  <LagoAcido a={a} nivel={LAGO_Y} agitacao={agitacao} splash={splash}
    reflexos={[{ x0: -200, x1: 120, cor: "#d9707f" }, { x0: 430, x1: 700, cor: "#d9707f" }, { x0: 1080, x1: 1300, cor: "#d9707f" }, { x0: 1660, x1: 1980, cor: "#d9707f" }]} />
);

/** pregas perto da lente (paralaxe 1,35) — sem o canto inferior direito, que é do Glóbi */
export const FrenteParede: React.FC<{ a: number }> = ({ a }) => <EstomagoFrente a={a} cantos={["ie", "se", "sd"]} />;

/* ------------------------------------------------------------------ GOTA DE COSTAS (pulando para a parede, vista da câmera) */
export const GotaCostas: React.FC<{ a: number; seed?: number; s?: [number, number]; maoE?: Pt; maoD?: Pt; ponta?: number; brilho?: number }> = ({
  a, seed = 1, s = [1, 1], maoE = [-78, -84], maoD = [78, -84], ponta = 0, brilho = 1,
}) => {
  const pt = 4 * Math.sin(a * 6 + seed) + ponta;
  const tx = Math.sin((pt * Math.PI) / 180) * 120;
  const d = `M${tx} -150 C${18 + tx * 0.4} -112 54 -86 54 -52 A54 52 0 0 1 -54 -52 C-54 -86 ${-18 + tx * 0.4} -112 ${tx} -150 Z`;
  const bolhas = Array.from({ length: 4 }, (_, i) => {
    const ph = ((a * (0.6 + (i % 3) * 0.25) + i * 0.37 + seed * 0.11) % 1);
    return { x: -26 + ((i * 23 + seed * 7) % 52), y: -14 - ph * 90, r: 3 + (i % 3) * 2.2, op: Math.sin(ph * Math.PI) };
  });
  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {brilho > 0 && <path d={d} fill={C.acidoBrilho} opacity={0.7 * brilho} filter="url(#glow)" transform="scale(1.12) translate(0 4)" />}
      {[[maoE, 1, -46], [maoD, -1, 46]].map(([m, l, ox], i) => {
        const M = m as Pt, L = l as number, O = ox as number;
        return (
          <g key={i}>
            <path d={`M${O} -46 Q${(O + M[0]) / 2 - L * 14} ${(M[1] - 46) / 2 - 10} ${M[0]} ${M[1]}`} fill="none" stroke={C.linha} strokeWidth={10 + SW * 1.6} strokeLinecap="round" />
            <path d={`M${O} -46 Q${(O + M[0]) / 2 - L * 14} ${(M[1] - 46) / 2 - 10} ${M[0]} ${M[1]}`} fill="none" stroke={C.acidoS} strokeWidth={10} strokeLinecap="round" />
            <circle cx={M[0]} cy={M[1]} r={11} fill={C.acido} stroke={C.linha} strokeWidth={SW * 0.9} />
          </g>
        );
      })}
      <Massa d={d} cor={C.acido} sombra={C.acidoS} luz={12} brilho={[-24 + tx * 0.2, -96, 11, 20, 20]} corBrilho={C.acidoB} opBrilho={0.85}>
        {bolhas.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="none" stroke={C.acidoB} strokeWidth={2} opacity={0.8 * b.op} />)}
        {/* "nuca": curvinha de costas */}
        <path d={`M-30 -40 Q0 -28 30 -40`} fill="none" stroke={C.acidoS} strokeWidth={4} opacity={0.7} />
      </Massa>
    </g>
  );
};

/* ------------------------------------------------------------------ JOINHA */
export const Polegar: React.FC<{ cor: string; sombra: string; r?: number }> = ({ cor, sombra, r = 20 }) => (
  <Massa d={`M${-r * 0.36} ${-r * 0.3} L${-r * 0.36} ${-r * 2.05} A${r * 0.36} ${r * 0.36} 0 0 1 ${r * 0.36} ${-r * 2.05} L${r * 0.36} ${-r * 0.3} Z`} cor={cor} sombra={sombra} luz={3} brilho={null} sw={SW * 0.85} />
);

/* ------------------------------------------------------------------ GLÓBI DE BOIA */
/** Glóbi boiando no ácido numa boia listrada. (x, y) = ponto na superfície (centro da boia). `s` escala. Pernas escondidas na água. */
export const GlobiBoia: React.FC<{ a: number; x: number; y: number; s?: number; rot?: number; g: GlobiProps; afunda?: number; zzz?: boolean }> = ({ a, x, y, s = 0.8, rot = 0, g, afunda = 0, zzz = false }) => {
  const rx = 132, ry = 34;
  const arco = (sup: boolean) => `M${-rx} 0 A${rx} ${ry} 0 0 ${sup ? 1 : 0} ${rx} 0`;
  const anel = (sup: boolean) => (
    <g fill="none" strokeLinecap="butt">
      <path d={arco(sup)} stroke={C.linha} strokeWidth={42} />
      <path d={arco(sup)} stroke={C.branco} strokeWidth={32} />
      <path d={arco(sup)} stroke={C.verm} strokeWidth={32} strokeDasharray="46 46" strokeDashoffset={sup ? 0 : 46} />
      {!sup && <path d={`M${-rx * 0.7} ${ry * 0.55} A${rx} ${ry} 0 0 0 ${rx * 0.2} ${ry * 1.02}`} stroke="#fff" strokeWidth={7} opacity={0.65} />}
    </g>
  );
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})`}>
      {/* ondinhas em volta */}
      {[0, 1].map((i) => { const p = ((a * 0.7 + i * 0.5) % 1); return <ellipse key={i} cx={0} cy={6} rx={150 + p * 90} ry={(150 + p * 90) * 0.18} fill="none" stroke={C.acidoB} strokeWidth={5 * (1 - p)} opacity={1 - p} />; })}
      {anel(true)}
      <clipPath id="c6globiAgua"><rect x={-400} y={-700} width={800} height={706} /></clipPath>
      <g clipPath="url(#c6globiAgua)">
        <g transform={`translate(0 ${118 + afunda})`}><Globi {...g} sombra={false} /></g>
      </g>
      {anel(false)}
      {zzz && [0, 1, 2].map((i) => {
        const ph = (a * 0.5 + i / 3) % 1;
        return <text key={i} x={80 + ph * 70} y={-260 - ph * 80} fontFamily="Lon" fontSize={34 + ph * 30} fill={C.branco} stroke={C.linha} strokeWidth={6} paintOrder="stroke" opacity={Math.sin(ph * Math.PI)}>z</text>;
      })}
    </g>
  );
};

/** posição padrão do Glóbi no canto inferior direito da tela, convertida para o mundo (boia na superfície do lago) */
export const globiNoCanto = (cam: Cam, a: number, telaX = 1735): Pt => {
  const z = cam.z ?? 1;
  const x = (cam.x ?? 960) + (telaX - 960) / z;
  return [x, ondaEm(x, a, LAGO_Y, 0.32) + 4];
};

/** emitir um ruído de sobe-e-desce para coisas boiando */
export const boia = (a: number, seed: number) => 4 * Math.sin(a * 2.1 + seed) + 2 * Math.sin(a * 3.3 + seed * 2);

export { c01, Em, Risco };
