// CENA 4 · QUEM FAZ FESTA (25,1–35,45) — paga o loop do gancho: no intestino vazio, a festa é do fungo, da diarreia e da superbactéria.
// Planos (todos ancorados com palavra()):
//  P1  25,1  "E no intestino vazio" — Vila vazia, bola de feno de muco quicando por cima do Glóbi (repórter na ponta do pé), anjinhos subindo.
//  P2  26,76 "quem faz festa?" — a luz APAGA; no escuro acendem pares de olhos (o loop da cena 1); em "festa?" o globo despenca, luz de balada,
//      título "QUEM FAZ FESTA?"; o Glóbi pego no holofote… e dança.
//  P3  28,53 "O fungo." — snap-zoom no broto: o Levedo BROTA e se multiplica em cascata, título "FUNGO", um broto nasce no capacete do Glóbi.
//  P4  29,41 "A diarreia." — alerta: placa "ALERTA: DIARREIA" + sirene despencam, canos tremem, a onda passa e todo mundo sai surfando.
//  P5  30,86 "E a bactéria mais forte" — pisadas fora de quadro (tremor), sombra gigante; em "forte" o BOMBADÃO cai de salto e PISA (hit-stop).
//  P6  32,38 "sobreviveu" — cápsula bate no peito: BOING; quica alto e cai na mão dele.
//  P7  33,70 "resistir" — joga na boca, NHAC, carimbo RESISTENTE, mastiga, faz bola de chiclete… que estoura na cara.
import React from "react";
import { C, Camera, Em, Pt, c01, lerp, ir, mola, suave, saida, entrada, piscar, respira, tagarela, amassa, arco, tremor } from "../../base";
import { Estrela, Flash, TituloImpacto, RotuloMao, Confete, Brilhinho, LinhasVelocidade, Ondulacao, Tontura } from "../../fx";
import { CENAS, palavra, fala } from "../roteiro";
import { VilaFlora, FeixeLuz, EstadoVila } from "../cenarios";
import { GlobiReporter, Levedo, LevedoCacho, Bombadao, Florinha, ProjetilCapsula, MunicaoCapsula, BombadaoProps, GlobiReporterProps } from "../elenco";
import { BolaFenoMuco, GloboDiscoteca, SireneAlerta, PlacaAlerta, CarimboTexto } from "../objetos";
import { AnelChao, BrotoLevedo, Boia, ChicleteCara, OlhosEscuro, Pingos, PoeiraChao, RachaChao, SombraGigante, TextoPop, boiando } from "./c4_pecas";

/* ------------------------------------------------------------------ TEMPOS (palavras) */
const T = {
  intestino: palavra("intestino"), vazio: palavra("vazio"), quem: palavra("quem", 2), faz: palavra("faz"), festa: palavra("festa"),
  fungo: palavra("fungo"), diarreia: palavra("diarreia"), bacteria: palavra("bacteria", 2), mais: palavra("mais"), forte: palavra("forte"),
  sobreviveu: palavra("sobreviveu"), aprendeu: palavra("aprendeu"), resistir: palavra("resistir"), remedio: palavra("remedio"),
};
const F7 = fala(7), F8 = fala(8), F9 = fala(9);
const fale = (a: number) => Math.max(tagarela(a, F7.de, F7.ate), tagarela(a, F8.de, F8.ate), tagarela(a, F9.de, F9.ate));
// cortes
const P2 = T.quem, P3 = T.fungo - 0.11, P4 = T.diarreia - 0.03, P5 = F9.de, P7 = T.resistir - 0.1;
const FENO_SUMIDO = -99999;

/* ------------------------------------------------------------------ util */
type Quadro = { cam: { x: number; y: number; z: number; rot?: number }; trem?: Pt; vila: Parameters<typeof VilaFlora>[0]; tela?: React.ReactNode; fundoTela?: React.ReactNode };
const Glo: React.FC<GlobiReporterProps & { x: number; y: number; esc?: number; seed?: number; rot?: number }> = ({ x, y, esc = 1, seed = 5, rot = 0, ...p }) => (
  <Em x={x} y={y} s={esc} rot={rot}>
    <GlobiReporter pisca={piscar(p.a ?? 0, seed)} lenco={Math.sin((p.a ?? 0) * 5) * 8} {...p} s={p.s ?? [1, respira(p.a ?? 0, seed)]} />
  </Em>
);
/** arco de quiques: contatos c[i] com alturas h[i] (entre c[i] e c[i+1]) */
const quica = (a: number, c: number[], h: number[], y0: number) => {
  for (let i = 0; i < c.length - 1; i++) if (a >= c[i] && a < c[i + 1]) { const p = (a - c[i]) / (c[i + 1] - c[i]); return y0 - 4 * h[i] * p * (1 - p); }
  return y0;
};
/** hit-stop sem atraso: segura a pose n quadros no impacto e depois segue no tempo certo (a narração não desanda) */
const pausa = (a: number, hits: number[], n = 4) => { for (const h of hits) if (a >= h && a < h + n / 30) return h; return a; };
const perto = (a: number, ts: number[], w = 0.07) => ts.reduce((m, t) => Math.max(m, c01(1 - Math.abs(a - t) / w)), 0);

/* ================================================================== P1 · VILA VAZIA (25,1 → 26,76) */
const p1 = (a: number): Quadro => {
  const k = c01((a - 24.9) / (P2 - 24.9));
  const camX = lerp(1110, 1390, suave(k)), z = lerp(1.0, 1.07, k), camY = lerp(560, 540, k);
  const px = camX - 960;
  // feno quicando: passa por cima do Glóbi e dá o pulo grande em "vazio"
  const fx = 1300 + (a - T.vazio) * 1500;
  const cont = [24.95, 25.33, 25.78, T.vazio + 0.33, 26.95], alt = [70, 300, 340, 80];
  const fy = quica(a, cont, alt, 1040);
  const feno = <Em x={fx} y={fy} s={1.9}><BolaFenoMuco rot={(fx / 60) * 57.3} quica={perto(a, cont)} poeira={0.8} a={a} /></Em>;
  // Glóbi na ponta do pé acompanhando a câmera; abaixa quando o feno passa por cima
  const gx = camX - 740 + Math.sin(a * 1.3) * 10;
  const abaixa = c01(1 - Math.abs(a - 25.53) / 0.22);
  const passo = Math.sin(a * 7.5) * 0.55 * (1 - abaixa);
  const olhaX = c01((fx - gx + 300) / 600) * 2 - 1;
  const glo = (
    <Glo a={a} x={gx} y={1030 - Math.abs(Math.sin(a * 7.5)) * 10 * (1 - abaixa)} esc={0.98} seed={5}
      expr={abaixa > 0.3 ? "panico" : "medo"} boca={fale(a) * 0.55} olhar={[olhaX, abaixa > 0.2 ? -0.8 : -0.1]} passo={passo} agacha={abaixa}
      vira={0.25} incl={abaixa * -6 + Math.sin(a * 7.5) * 2} maoD={[58, -84]} angMic={-24} maoE={abaixa > 0.2 ? [-60, -300] : [-118, -150 + Math.sin(a * 7.5) * 8]} fechaE={0.2}
      lenco={30 + Math.sin(a * 9) * 14} />
  );
  // anjinhos que sobraram da cena 3 ainda subindo
  const anjos = [[1720, 760, 0], [2050, 700, 1], [1530, 640, 2]].map(([x, y, i]) => (
    <Em key={i} x={x} y={y} s={0.62}><Florinha a={a} seed={20 + i} tipo={i === 1 ? "coco" : "bacilo"} estado="anjo" sobe={c01((a - 24.2 - i * 0.35) / 2.8)} /></Em>
  ));
  return {
    cam: { x: camX, y: camY, z },
    vila: { a, estado: "vazio", px, bandeiras: 1, feno: FENO_SUMIDO, populacao: "0", naRua: <g>{anjos}</g>, naFrente: <g>{glo}{feno}</g> },
    tela: <LinhasVelocidade a={a} tipo="paralelas" x={960} y={560} larg={2200} alt={900} n={14} op={0.35} cor="#fff6ea" vel={1300} seed={21} esp={0.6} />,
  };
};

/* ================================================================== P2 · QUEM FAZ FESTA? (26,76 → 28,42) — e P3 FUNGO (28,42 → 29,38) */
const CENTRO = 1485, CHAO_C = 880; // pista de dança (mundo)
const GLOBO_X = 1790;
const GLOBI_P = { x: 2190, y: 1022 };
const yGlobo = (a: number) => {
  const t0 = T.festa - 0.16;
  if (a < t0) return -320;
  if (a < T.festa) return lerp(-320, 330, entrada((a - t0) / 0.16));
  const s = a - T.festa;
  return 330 + 46 * Math.exp(-5 * s) * Math.sin(s * 17);
};
// levedos (mundo): cachos e avulsos — usados em P3 e P4 (a onda arrasta)
const CACHOS = [
  { x: CENTRO, y: CHAO_C, s: 1, t: T.fungo, seed: 3, lag: 300 },
  { x: 1130, y: 862, s: 0.8, t: T.fungo + 0.24, seed: 7, lag: 140 },
  { x: 1850, y: 862, s: 0.8, t: T.fungo + 0.38, seed: 11, lag: 480 },
];
const AVULSOS = [
  { x: 990, y: 858, s: 0.72, t: T.fungo + 0.3, seed: 2, lag: 90 },
  { x: 1300, y: 845, s: 0.6, t: T.fungo + 0.45, seed: 4, lag: 380 },
  { x: 1690, y: 845, s: 0.62, t: T.fungo + 0.52, seed: 6, lag: 600 },
  { x: 2010, y: 858, s: 0.72, t: T.fungo + 0.6, seed: 8, lag: 720 },
];
const BROTO_CAPACETE = T.fungo + 0.58;

const Holofote: React.FC<{ x: number; y: number; cor: string; op: number; larg?: number }> = ({ x, y, cor, op, larg = 190 }) => (
  <g>
    <FeixeLuz x={x} y={-160} ang={90} L={y + 160} larg={larg} cor={cor} op={op} base={30} />
    <ellipse cx={x} cy={y} rx={larg * 1.05} ry={larg * 0.2} fill={cor} opacity={op * 0.8} style={{ mixBlendMode: "screen" }} />
  </g>
);

/** os levedos da pista (P3/P4). `onda` = 0 fora do alerta. Devolve [naRua, naFrente]. */
const levedosPista = (a: number, px: number, onda: number, medo: number): [React.ReactNode[], React.ReactNode[]] => {
  const rua: React.ReactNode[] = [], frente: React.ReactNode[] = [];
  CACHOS.forEach((c, i) => {
    if (a < c.t) return;
    const m = mola(a, c.t, 13, 6);
    const b = boiando(a, px, onda, c.x, c.y, c.lag, 40);
    const pulo = medo > 0 ? 0 : Math.abs(Math.sin((a - c.t) * 6 + i)) * 10 * c01((a - c.t - 0.8) * 2);
    const el = (
      <Em key={"c" + i} x={b.x} y={b.y - pulo} s={c.s} rot={b.rot}>
        <LevedoCacho a={a} seed={c.seed} n={7} brota={c01((a - c.t - 0.08) / 0.7)} sopra={i === 0 ? ir(a, T.fungo + 0.5, T.fungo + 0.62, 0, 1) * (1 - ir(a, T.diarreia, T.diarreia + 0.1, 0, 1)) : 0}
          confete={a > c.t + 0.4} s={[m * (1 + 0.04 * Math.sin(a * 9 + i)), m * (1 - 0.04 * Math.sin(a * 9 + i))]} />
        {b.molhado && <g transform="translate(0 -40)"><Pingos a={a} larg={220} n={5} alt={120} seed={i} /></g>}
      </Em>
    );
    (b.molhado ? frente : rua).push(el);
  });
  AVULSOS.forEach((v, i) => {
    if (a < v.t) return;
    const b = boiando(a, px, onda, v.x, v.y, v.lag, 26);
    const pulo = b.molhado ? 0 : Math.abs(Math.sin((a - v.t) * 7 + i * 1.3)) * 26 * c01((a - v.t - 0.35) * 3);
    const el = (
      <Em key={"v" + i} x={b.x} y={b.y - pulo} s={v.s} rot={b.rot}>
        <Levedo a={a} seed={v.seed} brota={c01((a - v.t) / 0.32)} expr={b.molhado ? "ri" : medo > 0.5 ? "medo" : i % 2 ? "ri" : "feliz"} olhar={medo > 0.5 ? [-1, -0.4] : [0, 0]}
          sopra={!b.molhado && medo < 0.5 && i % 2 === 0 ? c01(Math.sin(a * 3 + i) * 2) : 0} confete={i === 1 && a > v.t + 0.3}
          maoE={b.molhado ? [-90, -210] : undefined} maoD={b.molhado ? [90, -210] : undefined} />
      </Em>
    );
    (b.molhado ? frente : rua).push(el);
  });
  return [rua, frente];
};

const p2p3 = (a: number): Quadro => {
  const fung = a >= P3;
  // câmera: P2 parada com soco em "festa"; P3 snap-zoom no broto e abre conforme multiplica
  let cam: Quadro["cam"];
  if (!fung) {
    const s = a - T.festa;
    const soco = s > 0 ? 0.06 * Math.exp(-5 * s) * Math.cos(s * 13) : 0;
    const sobe = a < T.festa ? 0 : ir(a, T.festa, T.festa + 0.25, 0, 1) - 0.8 * ir(a, T.festa + 0.35, T.festa + 0.9, 0, 1);
    cam = { x: CENTRO + 20 + (a - P2) * 25, y: 660 - 60 * sobe, z: 1.04 + soco + 0.05 * c01((a - T.festa) / 1.1) };
  } else {
    const snap = saida(c01((a - P3) / 0.08)), abre = saida(c01((a - (T.fungo + 0.1)) / 0.75));
    const zz = lerp(lerp(1.15, 1.75, snap), 1.0, abre);
    cam = { x: lerp(CENTRO, CENTRO + 25, abre), y: lerp(lerp(690, 790, snap), 610, abre), z: zz };
  }
  const px = cam.x - 960;
  const escuro = a < T.festa;
  const estado: EstadoVila = escuro ? "vazio" : "festa";
  const festa = !escuro;
  // broto do fungo no centro da pista (antes de brotar)
  const broto = a < T.fungo && (
    <Em x={CENTRO} y={CHAO_C} s={1}><BrotoLevedo a={a} s={0.62} expr={a > T.festa ? "ri" : "maroto"} sobe={ir(a, T.festa + 0.3, T.festa + 0.6, 0, 0.5)} /></Em>
  );
  const [levRua, levFrente] = fung ? levedosPista(a, px, 0, 0) : [[], []];
  // Glóbi: no escuro (só olhos), pego pelo holofote, depois dança; em P3 aponta o microfone pro fungo
  const tD = a - (T.festa + 0.32);
  const danca = festa && tD > 0 && !fung;
  const bat = danca ? Math.abs(Math.sin(tD * Math.PI * 2.6)) : 0;
  const braco = danca ? Math.sin(tD * Math.PI * 1.3) : 0;
  const susto = festa && !fung ? mola(a, T.festa, 14, 6) * (1 - c01(tD * 4)) : 0;
  const temBrotoCap = a > BROTO_CAPACETE;
  const gloProps: GlobiReporterProps = fung
    ? { expr: temBrotoCap ? "nojo" : "surpresa", maoD: [170, -170], angMic: 58, maoE: [-110, -120], olhar: [-1, temBrotoCap ? -0.9 : 0], vira: -0.35, incl: -4 }
    : danca
      ? { expr: "ri", maoE: braco > 0 ? [-150, -300] : [-120, -50], fechaE: 0.3, dedoE: braco > 0, maoD: [62, -84], angMic: -22, incl: braco * 9, passo: Math.sin(tD * Math.PI * 1.3) * 0.6, olhar: [-0.4, 0] }
      : { expr: escuro ? "medo" : "surpresa", maoE: [-130, -200 - susto * 40], maoD: [62, -84], angMic: -22, olhar: escuro ? [Math.sin(a * 5), 0] : [0, 0] };
  const gy = GLOBI_P.y - bat * 26;
  const brotoCap = temBrotoCap && (
    <Em x={GLOBI_P.x + (gloProps.incl ?? 0) * 3} y={gy - 312} s={0.34}><Levedo a={a} seed={9} brota={c01((a - BROTO_CAPACETE) / 0.3)} expr="ri" sopra={c01((a - BROTO_CAPACETE - 0.3) * 4)} /></Em>
  );
  const glo = <g>{<Glo a={a} x={GLOBI_P.x} y={gy} esc={1} seed={6} boca={fale(a)} s={[1 + bat * 0.04, respira(a, 6) - bat * 0.05]} {...gloProps} />}{brotoCap}</g>;
  // globo de discoteca
  const globo = <Em x={GLOBO_X} y={yGlobo(a)} s={1.05}><GloboDiscoteca a={a} vel={0.35} reflexos={festa ? 1 : 0} corda={yGlobo(a) + 400} raioReflexo={900} /></Em>;
  const holofotes = festa && (
    <g>
      <Holofote x={GLOBI_P.x} y={GLOBI_P.y} cor="#fff1c4" op={0.32 * c01((a - T.festa) * 8)} larg={170} />
      <Holofote x={CENTRO + Math.sin(a * 1.4) * (fung ? 260 : 30)} y={CHAO_C} cor="#ff7ad0" op={0.3} larg={210} />
    </g>
  );
  const naRua = <g>{holofotes}{broto}{levRua}{globo}{glo}</g>;
  // tela: escuridão + olhos; títulos
  const blk = a < T.festa ? (a < P2 + 0.04 ? 0.88 : a < P2 + 0.09 ? 0.62 : a < P2 + 0.13 ? 0.92 : 0.94) : 0;
  const toTela = (wx: number, wy: number): Pt => [960 + (wx - cam.x) * cam.z, 540 + (wy - cam.y) * cam.z];
  const olhos: [number, number, number, number, boolean?][] = [
    [380, 560, T.quem + 0.12, 1.0], [1520, 640, T.quem + 0.18, 0.9], [690, 700, T.faz, 1.1, true], [1250, 500, T.faz + 0.04, 0.8],
    [230, 780, T.faz + 0.08, 1.2], [1700, 470, T.faz + 0.1, 0.7, true], [880, 430, T.faz + 0.14, 0.75], [1360, 760, T.faz + 0.06, 1.0],
  ];
  const bt = toTela(CENTRO, CHAO_C - 22);
  const go = toTela(GLOBI_P.x - 4, GLOBI_P.y - 188);
  const tela = (
    <g>
      {blk > 0 && <rect x={-60} y={-60} width={2040} height={1200} fill="#0d0308" opacity={blk} />}
      {blk > 0.5 && olhos.map(([x, y, t, s, fel], i) => <OlhosEscuro key={i} a={a} x={x} y={y} abre={c01((a - t) / 0.07)} seed={i + 1} s={s * 1.7} feliz={fel && Math.sin(a * 4 + i) > 0.3} />)}
      {blk > 0.5 && <OlhosEscuro a={a} x={bt[0]} y={bt[1]} abre={c01((a - T.faz - 0.12) / 0.06)} seed={30} s={1.0 * cam.z} feliz={a > T.faz + 0.3} />}
      {blk > 0.5 && <OlhosEscuro a={a} x={go[0]} y={go[1]} abre={1} seed={31} s={1.1 * cam.z} olhar={[Math.sin(a * 7) > 0 ? 1 : -1, 0]} />}
      <Flash a={a} t={T.festa} quadros={3} cor="#fff3fb" op={0.65} />
      <TituloImpacto a={a} t={T.festa} texto="QUEM FAZ FESTA?" destaque="FESTA?" cor="#ff5fa2" x={690} y={170} tam={92} rot={-4} sai={P3 - 0.02} />
      <TituloImpacto a={a} t={T.fungo} texto="FUNGO" destaque="FUNGO" cor="#fff1a8" x={960} y={165} tam={150} rot={-3} sai={P4 - 0.02} />
      {fung && a < T.fungo + 0.2 && <LinhasVelocidade a={a} x={960} y={600} r={360} n={40} op={0.5} de={P3} ate={T.fungo + 0.2} cor="#fff6ea" />}
    </g>
  );
  const trem = tremor(a, [T.fungo], 14, 0.35);
  return {
    cam, trem,
    vila: { a, estado, px, bandeiras: escuro ? 1 : 0, feno: FENO_SUMIDO, globo: festa ? 1 : 0, globoX: FENO_SUMIDO, populacao: escuro ? "0" : "SOB NOVA DIREÇÃO", naRua, naFrente: <g>{levFrente}</g> },
    tela,
  };
};

/* ================================================================== P4 · A DIARREIA (29,38 → 30,66) */
const p4 = (a: number): Quadro => {
  const s = a - P4;
  const z = lerp(0.92, 0.98, c01(s / 1.3));
  const cam = { x: CENTRO + 10 - s * 30, y: 600, z };
  const px = cam.x - 960;
  const kAl = c01((a - T.diarreia) / 0.12);
  const onda = ir(a, T.diarreia + 0.32, T.diarreia + 1.32, 0, 1, (x) => x);
  const treme = ir(a, T.diarreia + 0.04, T.diarreia + 0.2, 0, 1);
  const medo = c01((a - T.diarreia) * 6);
  const [levRua, levFrente] = levedosPista(a, px, onda, medo);
  // Glóbi: vê a placa, vê a onda, a boia infla e ele sai surfando de microfone pra cima
  const tBoia = T.diarreia + 0.42;
  const b = boiando(a, px, onda, GLOBI_P.x, GLOBI_P.y, 330, 70);
  const infla = mola(a, tBoia, 14, 6);
  const nado = b.molhado;
  const gloP: GlobiReporterProps = nado
    ? { expr: "ri", maoD: [70, -300], angMic: -8, maoE: [-150, -230], fechaE: 0.2, olhar: [0.6, -0.3] }
    : a < T.diarreia + 0.22
      ? { expr: "surpresa", olhar: [0, -1], maoD: [62, -84], angMic: -22, maoE: [-100, -230] }
      : { expr: "panico", olhar: [-1, 0], maoD: [62, -84], angMic: -22, maoE: [-150, -170], vira: -0.3 };
  const gTrem = nado ? 0 : Math.sin(a * 60) * 3 * c01((a - T.diarreia - 0.2) * 3);
  const glo = (
    <g>
      <Em x={b.x} y={b.y - 120} s={1}><Boia lado="tras" infla={infla} /></Em>
      <Glo a={a} x={b.x + gTrem} y={b.y} esc={1} seed={6} rot={b.rot * 0.5} boca={fale(a)} {...gloP} />
      <Em x={b.x + gTrem} y={b.y - 312} s={0.34} rot={b.rot * 0.5}><Levedo a={a} seed={9} expr={nado ? "ri" : "medo"} sopra={nado ? 1 : 0} /></Em>
      <Em x={b.x} y={b.y - 120} s={1}><Boia lado="frente" infla={infla} /></Em>
      {infla > 0.05 && a < tBoia + 0.35 && <Em x={b.x - 120} y={b.y - 150} s={1}><TextoPop a={a} t={tBoia} texto="FUUU!" tam={48} cor="#ff9ab4" dur={0.4} /></Em>}
    </g>
  );
  const naRua = <g>{levRua}{!nado && glo}</g>;
  const naFrente = <g>{levFrente}{nado && glo}</g>;
  // placa + sirene despencando do teto (tela)
  const tq = T.diarreia;
  const yPl = a < tq ? -400 : a < tq + 0.14 ? lerp(-400, 230, entrada((a - tq) / 0.14)) : 230 + 34 * Math.exp(-6 * (a - tq - 0.14)) * Math.cos((a - tq - 0.14) * 16);
  const bal = a < tq + 0.14 ? 0 : 10 * Math.exp(-2 * (a - tq - 0.14)) * Math.sin((a - tq - 0.14) * 7) + Math.sin(a * 2.4) * 2;
  const sobeSai = ir(a, T.diarreia + 1.05, T.diarreia + 1.25, 0, 1);
  const tela = (
    <g>
      <Flash a={a} t={T.diarreia} quadros={3} cor="#ff2a3c" op={0.5} />
      <g transform={`translate(960 ${(yPl + 70 - sobeSai * 0).toFixed(1)})`}>
        <g transform={`rotate(${bal.toFixed(2)} 0 -260)`}>
          <PlacaAlerta a={a} pisca={1} corda={190} s={1.15} />
          <g transform={`translate(0 ${-121 * 1.15 - 4}) scale(${(0.95 * mola(a, tq + 0.12, 16, 7)).toFixed(3)})`}><SireneAlerta a={a} vel={1.4} lig={kAl} raio={900} s={1} /></g>
        </g>
      </g>
    </g>
  );
  const trem = tremor(a, [T.diarreia + 0.14, T.diarreia + 0.5], 12, 0.5);
  return {
    cam, trem,
    vila: { a, de: "festa", para: "alerta", k: kAl, px, feno: FENO_SUMIDO, globo: 1 - kAl, globoX: FENO_SUMIDO, treme: treme * (1 - c01((a - T.diarreia - 1.1) * 3)), onda, placaAlerta: false, populacao: "EVACUAR!", naRua, naFrente },
    tela,
  };
};

/* ================================================================== P5–P7 · BOMBADÃO (30,66 → 35,45) */
const BX = 2300, BY = 960; // pés do Bombadão no mundo
const CAM5 = { x: 2200, y: 600, z: 0.92 };
const LEV5 = [
  { x: 1660, y: 870, s: 0.66, seed: 12, alvo: null as Pt | null, h: 170 },
  { x: 1830, y: 885, s: 0.7, seed: 13, alvo: [BX + 4, BY - 488] as Pt, h: 520 }, // cai na cabeça
  { x: 1990, y: 870, s: 0.64, seed: 14, alvo: null, h: 230 },
  { x: 2100, y: 890, s: 0.7, seed: 15, alvo: [BX + 150, BY - 384] as Pt, h: 420 }, // cai no ombro direito
  { x: 1560, y: 900, s: 0.6, seed: 16, alvo: null, h: 140 },
];
const GLOBI5 = { x: 1395, y: 1024 };
const tPisa = T.forte, tSalto = T.forte - 0.38;
const tPill = T.sobreviveu, tPega = T.aprendeu - 0.08, tJoga = T.resistir - 0.28, tNhac = T.resistir;
const tBola = T.remedio - 0.1, tPop = 35.0;

/** posição do Bombadão no mundo (pés) */
const posBomb = (a: number): { x: number; y: number; voo: boolean; ang: number } => {
  if (a < tSalto) return { x: 3500, y: 300, voo: true, ang: 0 };
  if (a < tPisa) { const [x, y, ang] = arco(a, tSalto, tPisa, [3420, 420], [BX, BY], 110, (k) => k * (0.6 + 0.4 * k)); return { x, y, voo: true, ang }; }
  return { x: BX, y: BY, voo: false, ang: 0 };
};

const p5p7 = (a: number): Quadro => {
  const ah = pausa(a, [tPisa], 4); // hit-stop da pisada (todos)
  const ab = pausa(ah, [tPill], 3); // hit-stop do BOING (Bombadão + cápsula)
  const an = pausa(ab, [tNhac], 3); // hit-stop do NHAC
  const close = a >= P7;
  // ---------------- câmera
  let cam: Quadro["cam"];
  if (!close) {
    const pre = c01((a - P5) / 1.2);
    const segue = ir(a, tPill + 0.05, tPill + 0.35, 0, 1) - ir(a, tPega - 0.2, tPega + 0.1, 0, 1);
    const push = ir(a, tPega - 0.05, P7, 0, 1);
    cam = { x: lerp(CAM5.x + 60 * (1 - pre), BX - 10, push), y: lerp(CAM5.y, 560, push) - 90 * segue, z: lerp(CAM5.z + 0.03 * pre, 1.16, push) };
  } else {
    const k = c01((a - P7) / 1.8);
    const soco = a > tNhac ? 0.07 * Math.exp(-6 * (a - tNhac)) * Math.cos((a - tNhac) * 14) : 0;
    cam = { x: BX + 5, y: lerp(585, 590, k), z: lerp(1.5, 1.62, k) + soco };
  }
  const px = cam.x - 960;
  // ---------------- tremores: pisadas fora de quadro + pousos
  const hits = [T.bacteria, T.mais];
  const trem = tremor(a, hits, 12, 0.45);
  const t2 = tremor(a, [tPisa], 30, 0.6), t3 = tremor(a, [tPill], 8, 0.25), t4 = tremor(a, [tNhac], 10, 0.3), t5 = tremor(a, [tPop], 9, 0.3);
  const tt: Pt = [trem[0] + t2[0] + t3[0] + t4[0] + t5[0], trem[1] + t2[1] + t3[1] + t4[1] + t5[1]];
  // ---------------- Bombadão
  const pb = posBomb(ah);
  const vis = ah > tSalto;
  const sq = amassa(ah, [tPisa], 0.26, 0.5);
  const sVoo: [number, number] = pb.voo ? [0.93, 1.09] : sq;
  const oculos = ah < tPisa + 0.12 ? 0 : saida(c01((ah - tPisa - 0.12) / 0.12));
  // braço esquerdo sobe pra pegar a cápsula; joga na boca
  const sobeMao = ir(ab, tPill + 0.36, tPega - 0.02, 0, 1) * (1 - ir(ab, tJoga - 0.02, tJoga + 0.1, 0, 1));
  const maoE: Pt = [lerp(-196, -170, sobeMao), lerp(-150, -436, sobeMao)];
  const cotE: Pt = [lerp(-212, -268, sobeMao), lerp(-250, -330, sobeMao)];
  const jogando = ab > tJoga - 0.04 && ab < tJoga + 0.16;
  const pegou = ab >= tPega && ab < tJoga;
  const mastig = an > tNhac + 0.04 && an < tBola;
  const abre = an > tJoga && an < tNhac ? 1 : 0;
  const bola = an < tBola ? 0 : an < tPop ? saida(c01((an - tBola) / (tPop - tBola))) * (1 + 0.04 * Math.sin(an * 22)) : 0;
  const estourou = an >= tPop;
  let expr: BombadaoProps["expr"] = "maroto";
  if (pb.voo) expr = "determinado";
  else if (ah < tPisa + 0.25) expr = "determinado";
  else if (pegou) expr = "maroto";
  else if (abre) expr = "ri";
  else if (estourou) expr = "ri";
  const boca = abre ? 1 : mastig ? 0.1 + 0.3 * Math.abs(Math.sin(an * 11)) : bola > 0 ? 0 : 0;
  const olharB: Pt = pegou ? [-0.8, -0.6] : ab > tPill - 0.25 && ab < tPill + 0.2 ? [-1, 0.1] : ab > tPill + 0.2 && ab < tPega ? [-0.5, -1] : [0.15, 0];
  const mastigaSq: [number, number] = mastig ? [1 + 0.012 * Math.sin(an * 22), 1 - 0.018 * Math.sin(an * 22)] : [1, 1];
  const resp = respira(a, 4, 0.012, 2.6);
  const bomb = vis && (
    <Em x={pb.x} y={pb.y} s={1} rot={pb.voo ? -10 : 0}>
      <g transform={`scale(${sVoo[0] * mastigaSq[0]} ${sVoo[1] * mastigaSq[1] * resp})`}>
        <Bombadao a={an} pose={pb.voo ? "pisada" : "base"} pisada={pb.voo ? lerp(0.5, 1, c01((ah - tSalto) / (tPisa - tSalto)) ** 2) : 1}
          boing={ab > tPill && ab < tPill + 1 ? ab - tPill : 0} oculos={oculos} expr={expr} boca={boca} olhar={olharB} bola={bola}
          maoE={maoE} cotE={cotE} fechaE={pegou ? 0.35 : 0.9} incl={pb.voo ? -6 : Math.sin(a * 2) * 1.5} />
      </g>
    </Em>
  );
  // sombra que chega + rachadura + poeira + anel + brilho dos óculos
  const sombraK = c01((a - T.bacteria + 0.1) / (tSalto - T.bacteria + 0.3));
  const fxChao = (
    <g>
      {a < tPisa + 0.05 && <SombraGigante k={sombraK} x0={3300} x1={BX + 40} y={BY + 4} />}
      <Em x={BX + 50} y={BY + 2} s={1}><RachaChao k={c01((ah - tPisa) / 0.16)} tam={1.15} /></Em>
      <Em x={BX + 50} y={BY} s={1}><AnelChao a={ah} t={tPisa} r={900} /></Em>
      <Em x={BX + 50} y={BY} s={1.2}><PoeiraChao a={ah} t={tPisa} n={14} /></Em>
      {[T.bacteria, T.mais].map((h, i) => <g key={i}>{LEV5.map((l, j) => <Ondulacao key={j} a={a} t={h + j * 0.02} x={l.x} y={l.y + 4} tam={0.35 + i * 0.15} n={1} cor={C.mucoB} />)}</g>)}
    </g>
  );
  const fxSobre = (
    <g>
      <Estrela a={ah} t={tPisa} x={BX + 60} y={BY - 30} r={240} seed={5} quadros={3} />
      <Estrela a={ab} t={tPill} x={BX - 70} y={BY - 250} r={120} cor="#fff6ea" seed={3} quadros={2} />
      <Brilhinho a={a} t={tPisa + 0.24} x={BX + 44} y={BY - 380} tam={1.5} n={2} />
    </g>
  );
  // ---------------- cápsula: entra, BOING, quica alto, cai na mão, vai pra boca
  const peito: Pt = [BX - 60, BY - 242];
  const mao = (aa: number): Pt => [BX + lerp(-196, -170, 1) + 0, BY - 436 + (aa < tPega ? 0 : 0)];
  const boca0: Pt = [BX + 2, BY - 336];
  let capsula: React.ReactNode = null;
  if (ab > tPill - 0.22 && ab < tPill) {
    const k = (ab - (tPill - 0.22)) / 0.22;
    const x = lerp(1180, peito[0], k), y = lerp(peito[1] + 30, peito[1], k);
    capsula = <g><LinhasVelocidade a={a} tipo="paralelas" x={x - 300} y={y} larg={500} alt={70} n={8} op={0.6} cor="#fff6ea" /><Em x={x} y={y} s={1.6}><ProjetilCapsula a={a} rot={0} vel={1} /></Em></g>;
  } else if (ab >= tPill && ab < tPega) {
    const [x, y, ang] = arco(ab, tPill, tPega, peito, mao(ab), 360);
    capsula = <Em x={x} y={y} s={1.3} rot={(ab - tPill) * 1100}><MunicaoCapsula comp={60} larg={26} /></Em>;
    void ang;
  } else if (pegou) {
    const mp = mao(ab);
    capsula = <Em x={mp[0] + 6} y={mp[1] - 26} s={1.3} rot={-60 + Math.sin(a * 6) * 8}><MunicaoCapsula comp={60} larg={26} /></Em>;
  } else if (ab >= tJoga && ab < tNhac) {
    const mp = mao(tJoga);
    const [x, y] = arco(ab, tJoga, tNhac - 0.02, [mp[0] + 6, mp[1] - 26], boca0, 120);
    capsula = <Em x={x} y={y} s={1.25} rot={(ab - tJoga) * 1400}><MunicaoCapsula comp={60} larg={26} /></Em>;
  }
  void jogando;
  // ---------------- levedos: tremem com as pisadas, voam na pisada; dois caem em cima dele
  const levs = LEV5.map((l, i) => {
    const tS = tPisa + 0.13 + i * 0.03, tC = tS + 0.42 + (l.alvo ? 0.1 : i * 0.04);
    const hop = [T.bacteria, T.mais].reduce((m, h, k) => { const ss = ah - h - i * 0.02; return ss > 0 && ss < 0.3 ? Math.max(m, Math.sin((ss / 0.3) * Math.PI) * (28 + k * 22)) : m; }, 0);
    let x = l.x, y = l.y - hop, rot = 0;
    if (ah >= tS && ah < tC) { const [ax, ay] = arco(ah, tS, tC, [l.x, l.y], l.alvo ?? [l.x + (i % 2 ? 40 : -30), l.y], l.h); x = ax; y = ay; rot = (ah - tS) * (i % 2 ? 700 : -700); }
    else if (ah >= tC && l.alvo) { x = l.alvo[0]; y = l.alvo[1]; }
    else if (ah >= tC) { x = l.x + (i % 2 ? 40 : -30); }
    const sqL = amassa(ah, [tC], 0.3, 0.35);
    const noBomb = l.alvo && ah >= tC;
    const festa = ah > tC + 0.1;
    const assusta = ah > T.bacteria - 0.05 && ah < tPisa;
    const sopraBolha = i === 3 ? ir(an, tPop - 0.14, tPop - 0.02, 0, 1) * (1 - ir(an, tPop + 0.25, tPop + 0.4, 0, 1)) : 0;
    const e = (
      <Em key={i} x={x} y={y} s={l.s} sx={i === 3 && noBomb ? -1 : 1} rot={rot}>
        <g transform={`scale(${sqL[0]} ${sqL[1]})`}>
          <Levedo a={a + i} seed={l.seed} expr={assusta ? "surpresa" : ah >= tS && ah < tC ? "ri" : festa ? (estourou && i === 3 ? "piscadinha" : "ri") : "feliz"}
            olhar={assusta ? [1, -0.3] : noBomb ? [i === 3 ? 1 : 0, 0.6] : [1, -0.2]} confete={festa && i === 1}
            sopra={i === 3 ? sopraBolha : festa && i !== 1 ? c01(Math.sin(a * 3.3 + i * 2) * 2.2) : 0}
            maoE={festa ? [-84, -170 - Math.abs(Math.sin(a * 6 + i)) * 30] : undefined} maoD={festa ? [84, -170 - Math.abs(Math.sin(a * 6 + i + 1)) * 30] : undefined} />
          {ah < tPisa && <Pingos a={a} larg={110} n={2} alt={150} seed={i + 4} />}
        </g>
      </Em>
    );
    return { e, cima: !!noBomb };
  });
  // ---------------- Glóbi (P5/P6 no canto; P7 entra pela tela)
  const abaixa = c01(1 - Math.abs(ab - (tPill - 0.12)) / 0.28);
  const sopro = ah > tPisa && ah < tPisa + 0.5 ? Math.exp(-5 * (ah - tPisa)) : 0;
  const tremeG = ah > T.bacteria && ah < tPisa ? Math.sin(a * 70) * 2.5 : 0;
  const gloP: GlobiReporterProps = abaixa > 0.25
    ? { expr: "panico", agacha: abaixa, maoE: [-70, -290], maoD: [60, -290], angMic: 10, fechaE: 0.1, fechaD: 0.6, olhar: [0, -1] }
    : ah > tPisa + 0.4
      ? { expr: ab > tPill + 0.2 ? "surpresa" : "medo", maoD: [168, -168], angMic: 58, maoE: [-110, -140], olhar: [1, -0.6], vira: 0.35 }
      : { expr: ah > T.bacteria - 0.05 ? "medo" : "fala", maoD: [62, -84], angMic: -22, maoE: [-120, -150], olhar: ah > T.bacteria ? [1, 0] : [0, 0], incl: -sopro * 14 };
  const glo = !close && (
    <g>
      <Glo a={a} x={GLOBI5.x + tremeG - sopro * 30} y={GLOBI5.y} esc={1} seed={7} boca={abaixa > 0.25 ? 0 : fale(a)} lenco={-40 * sopro + Math.sin(a * 5) * 8} {...gloP} />
      {ah < tPisa + 0.3 && <Em x={GLOBI5.x} y={GLOBI5.y - 320} s={1}><Pingos a={a} larg={170} n={3} alt={240} seed={9} /></Em>}
    </g>
  );
  const naRua = <g>{fxChao}{levs.filter((l) => !l.cima).map((l) => l.e)}{bomb}{levs.filter((l) => l.cima).map((l) => l.e)}{capsula}{estourou && <Em x={BX + 4} y={BY - 372} s={1}><ChicleteCara a={an} t={tPop} /></Em>}{fxSobre}</g>;
  // ---------------- tela: textos, carimbo, Glóbi do close
  const toTela = (wx: number, wy: number): Pt => [960 + (wx - cam.x) * cam.z, 540 + (wy - cam.y) * cam.z];
  const cabeca = toTela(BX, BY - 440);
  const pe = toTela(peito[0], peito[1]);
  const kCar = c01((a - (tNhac - 0.42 * 0.6)) / 0.6);
  const gIn = close ? mola(a, P7 + 0.45, 10, 6) : 0;
  const popB = toTela(BX + 4, BY - 306);
  const tela = (
    <g>
      <RotuloMao a={a} t={tPisa + 0.18} texto="superbactéria" x={1560} y={200} alvo={[cabeca[0] + 130, cabeca[1] + 10]} cor="#ffb070" tam={60} sai={tPill - 0.05} />
      {!close && <Em x={pe[0] - 300} y={pe[1] - 40} s={1}><TextoPop a={ab} t={tPill} texto="BOING!" tam={96} cor={C.amarelo} rot={-12} dur={0.6} /></Em>}
      {close && <Em x={popB[0] - 250} y={popB[1] - 40} s={1}><TextoPop a={an} t={tNhac} texto="NHAC!" tam={84} cor="#ff9ab4" rot={-8} dur={0.55} /></Em>}
      {close && <Em x={popB[0] + 230} y={popB[1] - 150} s={1}><TextoPop a={an} t={tPop} texto="POF!" tam={90} cor="#ff7ea4" rot={10} dur={0.45} /></Em>}
      {close && <Estrela a={an} t={tPop} x={popB[0]} y={popB[1] + 30} r={190} cor="#ff9ab4" seed={8} quadros={3} />}
      {close && <Confete a={a} t={tNhac + 0.05} n={46} dur={1.6} seed={14} cores={["#ff5fa2", "#4ad0ff", "#ffd24a", "#7c5cff", "#2fd08a", "#fffaf3"]} />}
      {a > tNhac - 0.3 && <Em x={500} y={225} s={1.3}><CarimboTexto k={kCar} texto="RESISTENTE" cor="#e8384f" icone="alerta" rot={-8} seed={9} /></Em>}
      {close && (
        <Glo a={a} x={lerp(-260, 190, gIn)} y={1112} esc={1.02} seed={8} boca={estourou ? 0 : fale(a)}
          expr={estourou ? "surpresa" : "fala"} maoD={[170, -172]} angMic={60} maoE={estourou ? [-60, -300] : [-120, -130]} vira={0.3} incl={estourou ? 7 : 0} agacha={estourou ? 0.3 : 0} />
      )}
      {estourou && close && <Tontura a={a} x={lerp(-260, 190, gIn)} y={760} r={60} op={c01((a - tPop) * 4)} />}
    </g>
  );
  // estado da vila: sai do alerta e volta pra festa (a luz de balada fica nele)
  const kF = ir(a, P5, P5 + 0.5, 0.35, 1);
  return {
    cam, trem: tt,
    vila: { a, de: "alerta", para: "festa", k: kF, px, feno: FENO_SUMIDO, globo: 1, globoX: FENO_SUMIDO, placaAlerta: false, populacao: "SOB NOVA DIREÇÃO", naRua, naFrente: <g>{glo}</g> },
    tela,
  };
};

/* ================================================================== CENA */
export const Cena4: React.FC<{ a: number }> = ({ a: a0 }) => {
  const a = Math.min(Math.max(a0, CENAS.c4[0] - 0.6), CENAS.c4[1] + 0.6);
  const q = a < P2 ? p1(a) : a < P4 ? p2p3(a) : a < P5 ? p4(a) : p5p7(a);
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#2a0f22" />
      <Camera cam={q.cam} tremor={q.trem}>
        <VilaFlora {...q.vila} />
      </Camera>
      {q.tela}
    </g>
  );
};
