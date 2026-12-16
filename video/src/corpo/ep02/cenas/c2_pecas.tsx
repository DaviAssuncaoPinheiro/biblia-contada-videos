// EP. 02 · peças auxiliares das CENAS 2 e 4 (palco do Glóbi): cartola de mágico + varinha (acessório novo do Glóbi
// na cena 2), filtro e esqueleto de RAIO-X para as silhuetas dele e dela, e helpers de câmera (mundo → tela).
import React from "react";
import { C, Cam, Massa, Pt, SW, SWD, c01, lerp } from "../../base";
import { Globi, GlobiProps } from "../../personagens/globi";

/* ------------------------------------------------------------------ câmera */
/** ponto do mundo → ponto na tela (Camera sem rotação) */
export const naTela = (cam: Cam, p: Pt): Pt => {
  const z = cam.z ?? 1;
  return [960 + (p[0] - (cam.x ?? 960)) * z, 540 + (p[1] - (cam.y ?? 540)) * z];
};
/** zoom interpolado em escala logarítmica (movimento de zoom constante na percepção) */
export const zLog = (k: number, z0: number, z1: number) => Math.exp(lerp(Math.log(z0), Math.log(z1), c01(k)));

/* ------------------------------------------------------------------ CARTOLA */
/**
 * CARTOLA de mágico (vinil preto-ameixa, fita vinho com estrelinha dourada). Origem = centro da aba (onde apoia na
 * cabeça); copa até y ≈ −122, aba 176 × 32. `boca` 0…1 mostra o buraco escuro (quando está de cabeça pra baixo na mão).
 * `coelho` 0…1 desenha o coelhinho escondido dentro da copa (só aparece no raio-X).
 */
export const Cartola: React.FC<{ boca?: number; coelho?: number; a?: number }> = ({ boca = 0, coelho = 0, a = 0 }) => {
  const P = "#2e2834", PS = "#1a161e", PB = "#6d6278";
  return (
    <g>
      {/* copa */}
      <Massa d="M-50 -10 L-58 -114 Q0 -128 58 -114 L50 -10 Z" cor={P} sombra={PS} luz={12} brilho={[-30, -84, 9, 26, 4]} corBrilho={PB} opBrilho={0.7} />
      <path d="M-58 -114 Q0 -100 58 -114" fill="none" stroke={C.linha} strokeWidth={SWD} />
      <ellipse cx={0} cy={-116} rx={56} ry={11} fill="#3d3545" stroke={C.linha} strokeWidth={SWD} />
      {/* fita */}
      <Massa d="M-52 -40 L-51 -16 Q0 -8 51 -16 L52 -40 Q0 -32 -52 -40 Z" cor="#c2223f" sombra="#86142c" luz={5} brilho={null} sw={SWD} />
      <path d="M0 -36 l5 9 l10 1 l-7 7 l2 10 l-10 -5 l-10 5 l2 -10 l-7 -7 l10 -1 Z" transform="translate(28 4) scale(0.75)" fill={C.amarelo} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
      {coelho > 0.01 && (
        <g opacity={c01(coelho)} transform={`translate(0 ${-6 - 4 * Math.sin(a * 3)})`}>
          {/* coelhinho escondido: orelhas + cabeça + olhinhos (visto pelo raio-X) */}
          {[-1, 1].map((l) => (
            <path key={l} d={`M${l * 10} -66 C${l * 4} -100 ${l * 22} -118 ${l * 26} -100 C${l * 30} -86 ${l * 22} -72 ${l * 18} -62 Z`} fill="#f6f3ff" stroke={C.linha} strokeWidth={3.4} transform={`rotate(${l * (6 + 6 * Math.sin(a * 2 + l))} ${l * 14} -64)`} />
          ))}
          <ellipse cx={0} cy={-46} rx={28} ry={24} fill="#f6f3ff" stroke={C.linha} strokeWidth={3.4} />
          <circle cx={-10} cy={-48} r={4.5} fill={C.linha} />
          <circle cx={10} cy={-48} r={4.5} fill={C.linha} />
          <path d="M-4 -38 L4 -38 L0 -34 Z" fill={C.linha} />
        </g>
      )}
      {/* aba */}
      <Massa d="M-88 0 A88 16 0 1 1 88 0 A88 16 0 1 1 -88 0 Z" cor={P} sombra={PS} luz={6} brilho={[-46, -6, 26, 3, -3]} corBrilho={PB} opBrilho={0.7} />
      {boca > 0.01 && <ellipse cx={0} cy={0} rx={50 * c01(boca)} ry={9 * c01(boca)} fill="#0d0a10" />}
    </g>
  );
};

/** VARINHA de mágico (preta com pontas brancas). Origem = pegada; aponta para +x, 150 de comprimento. */
export const Varinha: React.FC<{ brilho?: number }> = ({ brilho = 0 }) => (
  <g>
    {brilho > 0.01 && <circle cx={150} cy={0} r={26 * brilho} fill="#fff7c2" opacity={0.8} filter="url(#glowP)" />}
    <path d="M-20 0 L150 0" stroke={C.linha} strokeWidth={17} strokeLinecap="round" />
    <path d="M-20 0 L150 0" stroke="#2e2834" strokeWidth={9} strokeLinecap="round" />
    <path d="M120 0 L150 0" stroke={C.branco} strokeWidth={9} strokeLinecap="round" />
    <path d="M-20 0 L4 0" stroke={C.branco} strokeWidth={9} strokeLinecap="round" />
    <path d="M30 -2.5 L110 -2.5" stroke="#6d6278" strokeWidth={2.5} strokeLinecap="round" />
  </g>
);

/* ------------------------------------------------------------------ GLÓBI COM CARTOLA */
const CY = -178, R = 105;
/**
 * Glóbi + cartola. `chapeu` 0 = na cabeça (inclinada `incCh`), 1 = de cabeça pra baixo na mão ESQUERDA (`maoE`).
 * `pulaCh` px: a cartola pula da cabeça (overlap). `varinha` na mão direita (ângulo `angVar`). `coelho` (raio-X).
 */
export const GlobiMago: React.FC<GlobiProps & { chapeu?: number; pulaCh?: number; incCh?: number; varinha?: boolean; angVar?: number; brilhoVar?: number; coelho?: number; a?: number; shh?: number }> = (p) => {
  const { chapeu = 0, pulaCh = 0, incCh = -8, varinha = false, angVar = -30, brilhoVar = 0, coelho = 0, a = 0, shh = 0, ...g } = p;
  const s = g.s ?? [1, 1], vira = g.vira ?? 0, incl = g.incl ?? 0, ag = g.agacha ?? 0;
  const cy = CY + ag * 30;
  const maoE = g.maoE ?? [-128, -120], maoD = g.maoD ?? [128, -120];
  const k = c01(chapeu);
  // cartola na cabeça (no referencial girado por `incl` em volta de (0, cy+R))
  const cab: Pt = [vira * 14 + 6, cy - R + 18 - pulaCh];
  const rad = (incl * Math.PI) / 180, px = 0, py = cy + R;
  const rot = (q: Pt): Pt => [px + (q[0] - px) * Math.cos(rad) - (q[1] - py) * Math.sin(rad), py + (q[0] - px) * Math.sin(rad) + (q[1] - py) * Math.cos(rad)];
  const pc = rot(cab);
  const pm: Pt = [maoE[0] + 4, maoE[1] - 10];
  const kk = k * k * (3 - 2 * k);
  const arcoY = -60 * Math.sin(Math.PI * k);
  const hx = lerp(pc[0], pm[0], kk), hy = lerp(pc[1], pm[1], kk) + arcoY;
  const hr = lerp(incCh + incl, 180 + 12, kk);
  const hs = lerp(0.82, 0.78, kk);
  const chapeuEl = (
    <g transform={`translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${hr.toFixed(1)}) scale(${hs})`}>
      <Cartola boca={c01((k - 0.6) / 0.4)} coelho={coelho} a={a} />
    </g>
  );
  // "shhh": dedo em pé na frente da boca
  const dedo = shh > 0.01 && (
    <g transform={`translate(${vira * 18 + 4} ${cy + 28 + (1 - shh) * 40})`} opacity={c01(shh * 3)}>
      <path d="M0 26 L0 -26" stroke={C.linha} strokeWidth={22 + SW} strokeLinecap="round" />
      <path d="M0 26 L0 -26" stroke={C.branco} strokeWidth={22} strokeLinecap="round" />
      <path d="M-5 -20 L-5 -6" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    </g>
  );
  return (
    <g>
      {k > 0.5 && <g transform={`scale(${s[0]} ${s[1]})`}>{chapeuEl}</g>}
      <Globi {...g} maoE={maoE} maoD={maoD}
        objD={varinha ? <g transform={`rotate(${angVar})`}><Varinha brilho={brilhoVar} /></g> : g.objD} />
      <g transform={`scale(${s[0]} ${s[1]})`}>
        {k <= 0.5 && chapeuEl}
        {dedo}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ RAIO-X */
/** filtro de negativo ciano (põe uma vez no <defs> da cena): claro → petróleo, linha escura → ciano brilhante */
export const FiltroRaiox: React.FC<{ id: string }> = ({ id }) => {
  const k = 0.45, kg = 0.75, kb = 0.73;
  const row = (m: number, o: number) => `${(-0.3 * m).toFixed(3)} ${(-0.59 * m).toFixed(3)} ${(-0.11 * m).toFixed(3)} 0 ${(o + m).toFixed(3)}`;
  return (
    <filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values={`${row(k, 0.06)} ${row(kg, 0.2)} ${row(kb, 0.27)} 0 0 0 1 0`} />
    </filter>
  );
};

const Osso: React.FC<{ de: Pt; ate: Pt; w: number }> = ({ de, ate, w }) => (
  <g>
    <path d={`M${de[0]} ${de[1]} L${ate[0]} ${ate[1]}`} stroke="#eaffff" strokeWidth={w} strokeLinecap="round" />
    <circle cx={de[0]} cy={de[1]} r={w * 0.85} fill="#eaffff" />
    <circle cx={ate[0]} cy={ate[1]} r={w * 0.85} fill="#eaffff" />
  </g>
);

type GeoEsq = { cab: [number, number, number, number]; col: [number, number]; costelas: [number, number][]; ombro: [number, number]; pelve: [number, number, number]; maos: [Pt, Pt]; cotov: [Pt, Pt]; quadril: number; joelho: number; pe: number; pernaX: number };
const GEO: Record<"ele" | "ela", GeoEsq> = {
  ele: { cab: [0, -300, 62, 64], col: [-222, -84], costelas: [[-188, 64], [-168, 66], [-148, 62], [-128, 52]], ombro: [-198, 62], pelve: [-92, 54, 30], maos: [[-90, -108], [90, -108]], cotov: [[-82, -148], [82, -148]], quadril: -82, joelho: -44, pe: -12, pernaX: 30 },
  ela: { cab: [0, -262, 54, 56], col: [-196, -98], costelas: [[-162, 48], [-145, 50], [-128, 44]], ombro: [-174, 48], pelve: [-94, 50, 28], maos: [[-72, -100], [72, -100]], cotov: [[-62, -134], [62, -134]], quadril: -84, joelho: -44, pe: -12, pernaX: 22 },
};
/** esqueleto fofo (ossos brancos arredondados) no referencial do personagem em pé (pés na origem) */
export const Esqueleto: React.FC<{ tipo: "ele" | "ela"; op?: number }> = ({ tipo, op = 0.85 }) => {
  const G = GEO[tipo], w = tipo === "ele" ? 11 : 9.5;
  const [cx, cy, rx, ry] = G.cab;
  return (
    <g opacity={op}>
      {/* crânio */}
      <path opacity={0.7} d={`M${cx - rx} ${cy} A${rx} ${ry} 0 1 1 ${cx + rx} ${cy} Q${cx + rx * 0.9} ${cy + ry * 0.7} ${cx + rx * 0.5} ${cy + ry * 0.85} L${cx - rx * 0.5} ${cy + ry * 0.85} Q${cx - rx * 0.9} ${cy + ry * 0.7} ${cx - rx} ${cy} Z`} fill="none" stroke="#eaffff" strokeWidth={w * 0.8} strokeLinejoin="round" />
      {[-1, 1].map((l) => <ellipse key={l} cx={cx + l * rx * 0.4} cy={cy + ry * 0.05} rx={rx * 0.24} ry={ry * 0.26} fill="#eaffff" opacity={0.55} />)}
      <path d={`M${cx - rx * 0.45} ${cy + ry * 0.62} L${cx + rx * 0.45} ${cy + ry * 0.62}`} stroke="#eaffff" strokeWidth={w * 0.5} strokeDasharray="4 5" />
      {/* coluna (vértebras) */}
      {Array.from({ length: 9 }, (_, i) => {
        const y = lerp(G.col[0], G.col[1], i / 8);
        return <rect key={i} x={-w * 0.9} y={y - w * 0.45} width={w * 1.8} height={w * 0.9} rx={w * 0.4} fill="#eaffff" />;
      })}
      {/* clavículas + costelas */}
      <path d={`M${-G.ombro[1]} ${G.ombro[0] + 4} Q0 ${G.ombro[0] - 10} ${G.ombro[1]} ${G.ombro[0] + 4}`} fill="none" stroke="#eaffff" strokeWidth={w * 0.8} strokeLinecap="round" />
      {G.costelas.map(([y, lg], i) => (
        <path key={i} d={`M${-lg} ${y + 14} Q${-lg * 0.9} ${y - 12} 0 ${y - 4} Q${lg * 0.9} ${y - 12} ${lg} ${y + 14}`} fill="none" stroke="#eaffff" strokeWidth={w * 0.65} strokeLinecap="round" />
      ))}
      {/* pelve */}
      <path d={`M${-G.pelve[1]} ${G.pelve[0] - 12} Q${-G.pelve[1] * 0.9} ${G.pelve[0] + G.pelve[2]} 0 ${G.pelve[0] + G.pelve[2] * 0.6} Q${G.pelve[1] * 0.9} ${G.pelve[0] + G.pelve[2]} ${G.pelve[1]} ${G.pelve[0] - 12} Q0 ${G.pelve[0] + 4} ${-G.pelve[1]} ${G.pelve[0] - 12} Z`} fill="#eaffff" opacity={0.75} />
      {/* braços */}
      {[0, 1].map((i) => {
        const l = i ? 1 : -1;
        return (
          <g key={i}>
            <Osso de={[l * G.ombro[1], G.ombro[0] + 6]} ate={G.cotov[i]} w={w * 0.75} />
            <Osso de={G.cotov[i]} ate={G.maos[i]} w={w * 0.6} />
            <Osso de={[l * G.pernaX, G.quadril]} ate={[l * (G.pernaX + 2), G.joelho]} w={w * 0.85} />
            <Osso de={[l * (G.pernaX + 2), G.joelho]} ate={[l * (G.pernaX + 4), G.pe]} w={w * 0.7} />
          </g>
        );
      })}
    </g>
  );
};
