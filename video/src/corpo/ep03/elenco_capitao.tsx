// CAPITÃO CÁPSULA — o antibiótico (ep. 03 "Antibiótico não sabe quem é o vilão"). Soldado de elite durão que NÃO ESCUTA:
// o corpo É a cápsula bicolor em pé (tampa BRANCA em cima com o rosto, base VERMELHA embaixo), capacete militar verde com
// redinha e raminhos, ABAFADOR de ouvido laranja por cima do capacete, óculos táticos (sobem no capacete / descem nos olhos),
// bandoleira diagonal com munição de mini-cápsulas, cinto com fivela, luvas coiote e coturno. Carrega a BAZUCA-BLÍSTER.
//
// Escala 1: pés na origem (0,0), y negativo pra cima. Cápsula de y −350 (topo) a y −46 (fundo); largura 146.
// Capacete até y −384; arco do abafador até y −398. Altura ≈ 385 (≈ 128% do Glóbi).
// ANCORAGEM (escala 1, vira 0, pose base) — ver CAPITAO abaixo:
//   rosto (entre os olhos) (0, −240) · boca (0, −208) · abafadores (±86, −246) · ombros (±66, −176) · emenda da cápsula y −188
//   empunhadura da bazuca nas poses "mira"/"disparo": BAZ_PEGA (70, −128) — use capitaoBazuca(angMira, recuo) p/ boca/laser.
// PROPS: padrão `expr olhar pisca boca vira incl maoE maoD fechaE fechaD dedoD dedoE passo s sombra objE objD` +
//   a         tempo (s): piscar automático, notinhas, corda, ciclo de andar, coçar
//   pose      "base" | "rapel" | "pouso" | "duvida" | "ombros" | "mira" | "disparo" | "anda" | "continencia"
//   abafador  0…1 — ele APERTA o abafador com as duas mãos (cupula amassa; >0,5 notinhas ♪ saem) — sobrepõe a pose dos braços
//   oculos    0…1 — 0 = óculos táticos no capacete · 1 = descidos nos olhos (interpole p/ "baixa os óculos")
//   angMira   graus (−: aponta pra cima) · recuo 0…1 (coice do disparo: corpo inclina pra trás, bazuca recua)
//   disparo   0…1 repassado à BazucaBlister (clarão/fumaça na boca) · municao 0…5 cápsulas nos domos
//   corda     desenha a corda de rapel (padrão: true na pose "rapel") · interroga 0…1 "?" da dúvida
//   costas    vista de COSTAS (andar indo embora) · medalha (herói com receita: medalha "✓" no peito) · bazuca (força/oculta a arma)
import React from "react";
import { C, Em, Expr, Mao, Massa, Membro, Pt, Rosto, SW, SWD, c01, curva, lerp, piscar, useUid } from "../base";
import { h01 } from "../fx";
import { CAPS, MunicaoCapsula, NotaMusical, f1, giraP, n3, rret } from "./elenco_comum";

export type PoseCapitao = "base" | "rapel" | "pouso" | "duvida" | "ombros" | "mira" | "disparo" | "anda" | "continencia";
export type CapitaoProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number;
  a?: number; pose?: PoseCapitao; abafador?: number; oculos?: number; angMira?: number; recuo?: number; disparo?: number; municao?: number;
  corda?: boolean; interroga?: number; costas?: boolean; medalha?: boolean; bazuca?: boolean;
  objD?: React.ReactNode; objE?: React.ReactNode; sombra?: boolean; s?: [number, number];
};

export const CAP_CORES = {
  capacete: "#6f8f3d", capaceteS: "#4b6626", capaceteB: "#b2cf72", rede: "#33421c",
  abaf: "#ff8a1f", abafS: "#d0600e", abafB: "#ffc98a", almofada: "#4a4450",
  luva: "#b8925c", luvaS: "#8a6a3c", bota: "#5a4636", botaS: "#37291f", botaB: "#8f7660",
  correia: "#6b5a3a", correiaS: "#4a3d26", fivela: "#f2c14e", lente: "#1c2830", reflexo: "#76e4cf",
  tubo: "#c6d0db", tuboS: "#8794a3", tuboB: "#f4f8fc",
} as const;
const K = CAP_CORES;

/** pontos de ancoragem (escala 1, vira 0) */
export const CAPITAO = { rosto: [0, -240] as Pt, boca: [0, -208] as Pt, abafE: [-86, -246] as Pt, abafD: [86, -246] as Pt, ombroE: [-66, -176] as Pt, ombroD: [66, -176] as Pt, topo: [0, -398] as Pt, altura: 385 };
export const BAZ_PEGA: Pt = [70, -128];
/** pontos da bazuca em coordenadas LOCAIS da arma (origem = empunhadura do gatilho) */
export const BAZUCA = { boca: [196, -38] as Pt, laser: [100, -80] as Pt, pegaFrente: [78, -4] as Pt, traseira: [-132, -38] as Pt };
/** boca da bazuca e origem do laser em coordenadas do CAPITÃO (pose mira/disparo, escala 1, sem incl) */
export const capitaoBazuca = (angMira = 0, recuo = 0) => {
  const o: Pt = [BAZ_PEGA[0] - recuo * 26 * Math.cos((angMira * Math.PI) / 180), BAZ_PEGA[1] - recuo * 26 * Math.sin((angMira * Math.PI) / 180)];
  const ang = angMira - recuo * 9;
  const p = (q: Pt): Pt => { const r = giraP(q, ang); return [o[0] + r[0], o[1] + r[1]]; };
  // a inclinação do corpo no coice gira tudo em volta de (0,−50)
  const inc = -recuo * 7;
  const fin = (q: Pt) => giraP(q, inc, [0, -50]);
  return { pega: fin(o), boca: fin(p(BAZUCA.boca)), laser: fin(p(BAZUCA.laser)), ang: ang + inc };
};

/* ------------------------------------------------------------------ BAZUCA-BLÍSTER */
/**
 * Bazuca feita de cartela de BLÍSTER: tubo de alumínio prateado com domos transparentes cheios de cápsulas (a munição à mostra),
 * boca larga listrada vermelho/branco, escape traseiro, mira com emissor do laser. ORIGEM = empunhadura do gatilho (mão).
 * Aponta para +x. `recuo` 0…1 (coice: tubo encolhe/escape cospe fumaça) · `disparo` 0…1 (0,0–0,2 clarão, depois fumaça subindo)
 * `municao` 0…5 domos cheios · `a` tempo (fumaça).
 */
export const BazucaBlister: React.FC<{ recuo?: number; disparo?: number; municao?: number; a?: number; laser?: boolean }> = ({ recuo = 0, disparo = 0, municao = 5, a = 0, laser = true }) => {
  const id = useUid("bz");
  const sq = 1 - 0.06 * recuo;
  const tubo = rret(18, -38, 300, 50, 25);
  const d = c01(disparo);
  const clarao = d > 0 && d < 0.28 ? Math.sin((d / 0.28) * Math.PI) : 0;
  return (
    <g>
      {/* escape traseiro + sopro */}
      <Massa d="M-118 -54 L-146 -66 Q-152 -38 -146 -10 L-118 -22 Z" cor={K.tuboS} sombra="#5f6b78" luz={5} brilho={null} sw={SW * 0.9} />
      {d > 0 && d < 1 && [0, 1, 2].map((i) => {
        const p = c01(d * 1.4 - i * 0.12);
        return p > 0 && p < 1 ? <circle key={i} cx={f1(-160 - p * 120 - i * 26)} cy={f1(-38 + Math.sin(p * 5 + i) * 10 - p * 30)} r={f1(14 + p * 30)} fill="#efe8f0" stroke={C.linhaLonge} strokeWidth={2.5} opacity={f1(1 - p)} /> : null;
      })}
      {/* empunhaduras */}
      <Massa d="M-12 -18 L14 -18 L10 28 Q0 34 -10 28 Z" cor="#3e3a44" sombra="#26232b" luz={4} brilho={null} sw={SW * 0.85} />
      <Massa d="M64 -18 L90 -18 L86 18 Q77 24 68 18 Z" cor="#3e3a44" sombra="#26232b" luz={4} brilho={null} sw={SW * 0.85} />
      <path d="M16 -14 Q24 4 14 10" fill="none" stroke={C.linha} strokeWidth={SWD} strokeLinecap="round" />
      {/* tubo de alumínio (cartela) */}
      <g transform={`scale(${n3(sq)} 1)`}>
        <Massa d={tubo} cor={K.tubo} sombra={K.tuboS} luz={10} brilho={[-40, -56, 120, 5, 0]} corBrilho={K.tuboB} opBrilho={0.95}>
          {/* textura de alumínio da cartela: risquinhos */}
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-118 + i * 34} -18 l14 0`} stroke={K.tuboS} strokeWidth={2} opacity={0.6} />)}
        </Massa>
        {/* domos do blíster com munição */}
        {[-86, -44, -2, 40].map((x, i) => (
          <g key={i} transform={`translate(${x} -40)`}>
            <ellipse cx={0} cy={0} rx={17} ry={17} fill="#e6f4ff" opacity={0.55} stroke={C.linha} strokeWidth={SWD} />
            {i < municao && <MunicaoCapsula comp={26} larg={13} rot={-30} sw={2.4} />}
            <path d="M-10 -6 Q-8 -12 -2 -13" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
          </g>
        ))}
        {/* etiqueta */}
        <rect x={64} y={-56} width={56} height={22} rx={5} fill="#fff" stroke={C.linha} strokeWidth={2.6} />
        <text x={92} y={-40} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={13} fill={CAPS.vermS}>500mg</text>
        {/* boca listrada */}
        <clipPath id={id}><path d={rret(186, -38, 34, 66, 10)} /></clipPath>
        <path d={rret(186, -38, 34, 66, 10)} fill={CAPS.verm} />
        <g clipPath={`url(#${id})`}>{[0, 1, 2].map((i) => <path key={i} d={`M${172 + i * 22} -80 l9 0 l-24 90 l-9 0 Z`} fill={CAPS.branco} />)}</g>
        <path d={rret(186, -38, 34, 66, 10)} fill="none" stroke={C.linha} strokeWidth={SW} />
        <ellipse cx={203} cy={-38} rx={6} ry={24} fill="#2a1a22" stroke={C.linha} strokeWidth={SWD} />
      </g>
      {/* mira (emissor do laser) */}
      <Massa d="M42 -74 L94 -74 Q102 -74 102 -66 L102 -60 L42 -60 Z" cor="#3e3a44" sombra="#26232b" luz={3} brilho={[56, -70, 10, 2, 0]} corBrilho="#8a8494" sw={SW * 0.8} />
      <path d="M56 -60 L56 -64 M86 -60 L86 -64" stroke={C.linha} strokeWidth={4} />
      {laser && <circle cx={BAZUCA.laser[0]} cy={BAZUCA.laser[1] + 13} r={4.5} fill="#ff3b3b" stroke={C.linha} strokeWidth={2} />}
      {/* clarão do disparo (emissivo) */}
      {clarao > 0 && (
        <g transform={`translate(${BAZUCA.boca[0] + 14} ${BAZUCA.boca[1]}) scale(${n3(0.4 + clarao)})`}>
          <g filter="url(#glow)" opacity={0.85}><circle r={70} fill="#ffd36b" /></g>
          <path d="M0 -58 L16 -18 L70 -26 L26 4 L58 48 L8 22 L-10 64 L-14 18 L-50 30 L-26 -2 L-46 -40 L-6 -20 Z" fill="#ffe27a" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M0 -30 L8 -10 L34 -12 L12 4 L26 26 L2 12 L-6 32 L-8 10 L-26 14 L-12 -2 L-22 -20 L-2 -10 Z" fill="#fff8d8" />
        </g>
      )}
      {d >= 0.2 && d < 1 && [0, 1, 2].map((i) => {
        const p = c01((d - 0.2) / 0.8 - i * 0.1);
        return p > 0 && p < 1 ? <circle key={"f" + i} cx={f1(BAZUCA.boca[0] + 20 + p * 40 + i * 18)} cy={f1(BAZUCA.boca[1] - p * 90 - i * 14 + Math.sin(a * 3 + i) * 6)} r={f1(12 + p * 24 - i * 2)} fill="#ece4ee" stroke={C.linhaLonge} strokeWidth={2.5} opacity={f1((1 - p) * 0.95)} /> : null;
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ MIRA LASER */
/**
 * Mira laser: feixe vermelho de `de` até `ate` (coordenadas de tela/mundo) + ponto vermelho pulsando no alvo e colchetes de trava.
 * `liga` 0…1 = o feixe cresce de `de` até `ate` · `trava` 0…1 = colchetes fecham no alvo (travou) · `a` = pulso.
 * Só o ponto (sem feixe): `feixe={false}`.
 */
export const MiraLaser: React.FC<{ de?: Pt; ate: Pt; a?: number; liga?: number; trava?: number; feixe?: boolean; tam?: number }> = ({ de, ate, a = 0, liga = 1, trava = 0, feixe = true, tam = 1 }) => {
  const k = c01(liga);
  if (k <= 0) return null;
  const fim: Pt = de ? [lerp(de[0], ate[0], k), lerp(de[1], ate[1], k)] : ate;
  const pulso = 1 + 0.18 * Math.sin(a * 18);
  const tr = c01(trava), rb = lerp(64, 26, tr) * tam;
  return (
    <g>
      {feixe && de && (
        <g>
          <path d={`M${f1(de[0])} ${f1(de[1])} L${f1(fim[0])} ${f1(fim[1])}`} stroke="#ff2a2a" strokeWidth={14} strokeLinecap="round" opacity={0.5} filter="url(#glowP)" />
          <path d={`M${f1(de[0])} ${f1(de[1])} L${f1(fim[0])} ${f1(fim[1])}`} stroke="#ff4a4a" strokeWidth={4.5} strokeLinecap="round" opacity={0.95} />
          <path d={`M${f1(de[0])} ${f1(de[1])} L${f1(fim[0])} ${f1(fim[1])}`} stroke="#fff" strokeWidth={1.2} strokeLinecap="round" opacity={0.8} />
        </g>
      )}
      {k >= 0.98 && (
        <g transform={`translate(${f1(ate[0])} ${f1(ate[1])})`}>
          <g filter="url(#glowP)" opacity={0.9}><circle r={22 * tam * pulso} fill="#ff2a2a" /></g>
          <circle r={9 * tam * pulso} fill="#ff3b3b" stroke="#fff" strokeWidth={2.5} />
          <circle r={3.5 * tam} fill="#fff" />
          <circle r={f1(18 * tam + ((a * 40) % 30) * tam)} fill="none" stroke="#ff4a4a" strokeWidth={2.5} opacity={f1(1 - ((a * 40) % 30) / 30)} />
          {tr > 0 && [0, 1, 2, 3].map((i) => (
            <g key={i} transform={`rotate(${i * 90 + (1 - tr) * 45})`} opacity={f1(tr)}>
              <path d={`M${f1(rb)} ${f1(-rb * 0.45)} L${f1(rb)} ${f1(-rb)} L${f1(rb * 0.45)} ${f1(-rb)}`} fill="none" stroke={C.linha} strokeWidth={9 * tam} strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M${f1(rb)} ${f1(-rb * 0.45)} L${f1(rb)} ${f1(-rb)} L${f1(rb * 0.45)} ${f1(-rb)}`} fill="none" stroke="#ff4a4a" strokeWidth={4.5 * tam} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ peças do Capitão */
const Coturno: React.FC<{ x: number; y: number; lado: number; rot?: number }> = ({ x, y, lado, rot = 0 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${lado} 1)`}>
    <Massa d="M-17 -34 L-17 -12 C-22 -6 -21 6 -14 6 L32 6 C41 6 42 -4 35 -10 C28 -14 14 -14 9 -17 L9 -34 Z" cor={K.bota} sombra={K.botaS} luz={6} brilho={[-6, -28, 5, 7, 0]} corBrilho={K.botaB} opBrilho={0.7} sw={SW * 0.9} />
    <path d="M-20 4 L40 4" stroke={C.linha} strokeWidth={5} strokeLinecap="round" />
    <path d="M-12 -28 L4 -24 M-12 -20 L4 -24 M-12 -20 L4 -16 M-12 -12 L4 -16" stroke="#e9dcc8" strokeWidth={2.2} strokeLinecap="round" />
    <rect x={-19} y={-38} width={30} height={7} rx={3} fill={K.botaS} stroke={C.linha} strokeWidth={2.6} />
  </g>
);

/** óculos táticos (centro entre as lentes na origem) */
const OculosTaticos: React.FC<{ vira?: number; hastes?: number }> = ({ vira = 0, hastes = 78 }) => {
  const id = useUid("ot");
  const sh = vira * 8;
  const lenteE = `M-66 -16 L-8 -18 Q-3 -2 -10 10 Q-34 20 -57 12 Q-68 3 -66 -16 Z`;
  const lenteD = `M66 -16 L8 -18 Q3 -2 10 10 Q34 20 57 12 Q68 3 66 -16 Z`;
  return (
    <g transform={`translate(${f1(sh)} 0)`}>
      <path d={`M-64 -10 L${-hastes} -4 M64 -10 L${hastes} -4`} stroke={C.linha} strokeWidth={7} strokeLinecap="round" />
      {[lenteE, lenteD].map((d, i) => (
        <g key={i}>
          <clipPath id={id + i}><path d={d} /></clipPath>
          <path d={d} fill={K.lente} />
          <g clipPath={`url(#${id + i})`}>
            <path d={`M${i ? 4 : -70} 14 L${i ? 30 : -44} -22 L${i ? 44 : -30} -22 L${i ? 18 : -56} 14 Z`} fill={K.reflexo} opacity={0.75} />
            <path d={`M${i ? 40 : -34} 14 L${i ? 58 : -16} -22 L${i ? 64 : -10} -22 L${i ? 46 : -28} 14 Z`} fill="#fff" opacity={0.45} />
          </g>
          <path d={d} fill="none" stroke={C.linha} strokeWidth={SW * 0.9} strokeLinejoin="round" />
        </g>
      ))}
      <path d="M-70 -20 Q0 -28 70 -20" fill="none" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
      <path d="M-66 -21 Q0 -28 66 -21" fill="none" stroke="#4d5560" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M-9 -10 Q0 -16 9 -10" fill="none" stroke={C.linha} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

const CORPO_V = `M-68 -210 L-68 -114 A68 68 0 0 0 68 -114 L68 -210 Z`;
const CORPO_B = `M-73 -192 L-73 -277 A73 73 0 0 1 73 -277 L73 -192 Q0 -178 -73 -192 Z`;
const CAPACETE = `M-94 -290 C-98 -352 -60 -384 0 -384 C60 -384 98 -352 94 -290 Q0 -274 -94 -290 Z`;

export const CapitaoCapsula: React.FC<CapitaoProps> = (p) => {
  const { a = 0, pose = "base", olhar = [0, 0], boca = 0, dedoD, dedoE, objD, objE, sombra = true, s = [1, 1], costas = false, medalha = false } = p;
  const abaf = c01(p.abafador ?? 0), ocu = c01(p.oculos ?? 0), recuo = c01(p.recuo ?? 0), interroga = c01(p.interroga ?? (pose === "duvida" ? 1 : 0));
  const angMira = p.angMira ?? 0;
  const pisca = p.pisca ?? piscar(a, 17);
  const vira = costas ? 0 : p.vira ?? 0;
  let incl = p.incl ?? 0;
  let expr: Expr = p.expr ?? "determinado";
  let maoE: Pt = [-112, -96], maoD: Pt = [112, -96];
  let fE = 0.55, fD = 0.55, angME: number | null = null, angMD: number | null = null;
  let by = 0; // corpo abaixa (pouso)
  let passo = p.passo ?? 0;
  let pE: Pt | null = null, pD: Pt | null = null; // pés em coordenadas do mundo
  let ombroY = -176;
  const temBaz = p.bazuca ?? (pose === "mira" || pose === "disparo");
  const corda = p.corda ?? pose === "rapel";
  let baz: { o: Pt; ang: number } | null = null;

  switch (pose) {
    case "rapel": {
      const bal = Math.sin(a * 2.4) * 3;
      maoD = [12, -424]; maoE = [10, -116]; fE = 0.95; fD = 0.95; incl = (p.incl ?? 0) + bal;
      pE = [-14 + Math.sin(a * 3) * 4, -6]; pD = [26 + Math.sin(a * 3 + 1) * 4, 4];
      expr = p.expr ?? "determinado";
      break;
    }
    case "pouso":
      by = 62; maoD = [96, -14]; fD = 1; maoE = [-158, -238]; fE = 0.1; incl = p.incl ?? 7;
      pE = [-78, 0]; pD = [58, 0]; expr = p.expr ?? "bravo";
      break;
    case "duvida": {
      const coca = Math.sin(a * 16) * 7;
      maoD = [80 + coca * 0.4, -352 + coca]; fD = 0.35; maoE = [-82, -112]; fE = 0.9; incl = p.incl ?? -3;
      expr = p.expr ?? "neutro";
      break;
    }
    case "ombros":
      maoE = [-168, -176]; maoD = [168, -176]; fE = 0; fD = 0; ombroY = -186; angME = 200; angMD = -20;
      expr = p.expr ?? "maroto";
      break;
    case "mira":
    case "disparo": {
      const o: Pt = [BAZ_PEGA[0] - recuo * 26 * Math.cos((angMira * Math.PI) / 180), BAZ_PEGA[1] - recuo * 26 * Math.sin((angMira * Math.PI) / 180)];
      const ang = angMira - recuo * 9;
      baz = { o, ang };
      const gf = giraP(BAZUCA.pegaFrente, ang);
      maoD = o; maoE = [o[0] + gf[0], o[1] + gf[1]]; fE = 0.85; fD = 0.85;
      incl = (p.incl ?? 0) - recuo * 7;
      expr = p.expr ?? (recuo > 0.3 ? "bravo" : "determinado");
      break;
    }
    case "anda": {
      const f = a * Math.PI * 2 * 1.05;
      passo = Math.sin(f);
      maoE = [-110 - passo * 16, -98 - Math.abs(passo) * 6]; maoD = [110 - passo * 16, -98 - Math.abs(passo) * 6];
      if (temBaz) { baz = { o: [88, -116], ang: -72 }; maoD = [88, -116]; fD = 0.9; }
      expr = p.expr ?? "determinado";
      break;
    }
    case "continencia":
      maoD = [52, -300]; fD = 0; angMD = -160; maoE = [-104, -100]; expr = p.expr ?? "determinado";
      break;
    default:
      break;
  }
  if (temBaz && !baz) { baz = { o: BAZ_PEGA, ang: angMira }; maoD = BAZ_PEGA; const gf = giraP(BAZUCA.pegaFrente, angMira); maoE = [BAZ_PEGA[0] + gf[0], BAZ_PEGA[1] + gf[1]]; fE = 0.85; fD = 0.85; }
  // abafador: aperta com as duas mãos (sobrepõe)
  if (abaf > 0) {
    const kE: Pt = [-104 + vira * 30, -244], kD: Pt = [104 + vira * 30, -244];
    if (!baz) maoE = [lerp(maoE[0], kE[0], abaf), lerp(maoE[1], kE[1], abaf)];
    maoD = baz ? maoD : [lerp(maoD[0], kD[0], abaf), lerp(maoD[1], kD[1], abaf)];
    if (baz) maoE = [lerp(maoE[0], kE[0], abaf), lerp(maoE[1], kE[1], abaf)];
    fE = lerp(fE, 0.2, abaf); fD = baz ? fD : lerp(fD, 0.2, abaf);
  }
  if (p.maoE) maoE = p.maoE;
  if (p.maoD) maoD = p.maoD;
  if (p.fechaE !== undefined) fE = p.fechaE;
  if (p.fechaD !== undefined) fD = p.fechaD;

  // andar: quique
  const quique = pose === "anda" ? -Math.abs(Math.sin(a * Math.PI * 2 * 1.05)) * 8 : 0;
  const oy = by + quique; // deslocamento vertical do corpo
  const fx = vira * 28, hx = vira * 10;
  const quadris: [Pt, Pt] = [[-30, -54 + oy], [30, -54 + oy]];
  const pesE: Pt = pE ?? [-32 - passo * 22, -4 + Math.max(0, passo) * -14];
  const pesD: Pt = pD ?? [32 + passo * 22, -4 + Math.max(0, -passo) * -14];
  const oE: Pt = [-66 + vira * 6, ombroY + oy], oD: Pt = [66 + vira * 6, ombroY + oy];
  const ladoE = maoE[1] < oE[1] - 30 ? -1 : 1, ladoD = maoD[1] < oD[1] - 30 ? 1 : -1;
  const bE = curva(oE, maoE, 0.14, ladoE), bD = curva(oD, maoD, 0.14, ladoD);
  // abafadores: o do lado que gira some atrás
  const mxE = -86 + Math.max(0, vira) * 26 + Math.min(0, vira) * 10, mxD = 86 + Math.min(0, vira) * 26 + Math.max(0, vira) * 10;
  const sqAbaf = 1 - 0.16 * abaf;
  const muff = (x: number, lado: number) => (
    <g transform={`translate(${f1(x)} ${-246 + oy}) scale(${n3(sqAbaf)} 1)`}>
      <ellipse cx={-lado * 9} cy={0} rx={10} ry={26} fill={K.almofada} stroke={C.linha} strokeWidth={SWD} />
      <Massa d={rret(lado * 4, 0, 36, 62, 17)} cor={K.abaf} sombra={K.abafS} luz={6} brilho={[lado * 4 - 8, -16, 6, 11, 0]} corBrilho={K.abafB} opBrilho={0.9} sw={SW * 0.9} />
      <circle cx={lado * 5} cy={4} r={6} fill={K.abafS} stroke={C.linha} strokeWidth={2.4} />
    </g>
  );
  const notas = abaf > 0.5 ? [0, 1, 2].map((i) => {
    const pp = (a * 0.7 + i / 3) % 1, lado = i % 2 ? 1 : -1;
    return <g key={i} transform={`translate(${f1(lado * (120 + pp * 50))} ${f1(-280 + oy - pp * 120)}) rotate(${f1(Math.sin(pp * 8 + i) * 18)})`} opacity={f1(Math.sin(pp * Math.PI) * c01((abaf - 0.5) * 3))}><NotaMusical tam={0.9 + (i % 2) * 0.2} dupla={i === 1} /></g>;
  }) : null;
  // bandoleira
  const bd0: Pt = [-70, -178 + oy], bd1: Pt = [70, -102 + oy];
  const bdAng = (Math.atan2(bd1[1] - bd0[1], bd1[0] - bd0[0]) * 180) / Math.PI;
  const fitaB = costas ? [[70, -178 + oy], [-70, -102 + oy]] as Pt[] : [bd0, bd1];
  const oculosY = lerp(-322, -243, ocu) + oy, oculosX = lerp(hx * 0.8, fx, ocu), oculosSy = lerp(0.62, 1, ocu);

  const bazucaNo = baz ? (
    <g transform={`translate(${f1(baz.o[0])} ${f1(baz.o[1] + (pose === "anda" ? oy : 0))}) rotate(${f1(baz.ang)})`}>
      <BazucaBlister recuo={recuo} disparo={p.disparo ?? 0} municao={p.municao ?? 5} a={a} laser={pose !== "anda"} />
    </g>
  ) : null;

  return (
    <g transform={`scale(${n3(s[0])} ${n3(s[1])})`}>
      {sombra && <ellipse cx={0} cy={4} rx={pose === "pouso" ? 130 : 96} ry={16} fill="#3a0d1f" opacity={0.22} />}
      {corda && (
        <g>
          <path d={`M${f1(maoD[0] + 2)} -1400 L${f1(maoD[0])} ${f1(maoD[1])} Q${f1(maoE[0] + 30)} ${f1((maoD[1] + maoE[1]) / 2)} ${f1(maoE[0])} ${f1(maoE[1])} Q${f1(maoE[0] - 10 + Math.sin(a * 3) * 16)} 40 ${f1(maoE[0] + 40 + Math.sin(a * 2.2) * 26)} 140`} fill="none" stroke={C.linha} strokeWidth={14} strokeLinecap="round" />
          <path d={`M${f1(maoD[0] + 2)} -1400 L${f1(maoD[0])} ${f1(maoD[1])} Q${f1(maoE[0] + 30)} ${f1((maoD[1] + maoE[1]) / 2)} ${f1(maoE[0])} ${f1(maoE[1])} Q${f1(maoE[0] - 10 + Math.sin(a * 3) * 16)} 40 ${f1(maoE[0] + 40 + Math.sin(a * 2.2) * 26)} 140`} fill="none" stroke="#d9b77a" strokeWidth={6} strokeLinecap="round" strokeDasharray="7 5" />
        </g>
      )}
      <g transform={`rotate(${f1(incl)} 0 -50)`}>
        {/* pernas + coturnos */}
        <Membro de={quadris[0]} ate={[pesE[0] + 2, pesE[1] - 26]} larg={17} cor={CAPS.vermS} k={pose === "pouso" ? 0.35 : 0.08} lado={1} />
        <Membro de={quadris[1]} ate={[pesD[0] - 2, pesD[1] - 26]} larg={17} cor={CAPS.vermS} k={pose === "pouso" ? 0.35 : 0.08} lado={-1} />
        <Coturno x={pesE[0] - 2} y={pesE[1] + 2} lado={costas ? 1 : -1} rot={pose === "rapel" ? -14 : 0} />
        <Coturno x={pesD[0] + 2} y={pesD[1] + 2} lado={costas ? -1 : 1} rot={pose === "rapel" ? 10 : 0} />
        <g transform={`translate(0 ${f1(oy)})`}>
          {/* abafador de trás (some atrás do corpo no 3/4) */}
          {vira > 0.05 && muff(mxD, 1)}
          {vira < -0.05 && muff(mxE, -1)}
          {/* CORPO = cápsula */}
          <Massa d={CORPO_V} cor={CAPS.verm} sombra={CAPS.vermS} luz={18} brilho={[-40 + fx * 0.3, -150, 9, 34, 0]} corBrilho={CAPS.vermB} opBrilho={0.8}>
            <path d="M-68 -196 Q0 -184 68 -196" fill="none" stroke={CAPS.vermS} strokeWidth={8} opacity={0.6} />
          </Massa>
          <Massa d={CORPO_B} cor={CAPS.branco} sombra={CAPS.brancoS} luz={18} brilho={[-44 + fx * 0.3, -300, 11, 30, 0]} corBrilho={CAPS.brancoB} opBrilho={1} />
          <path d="M-70 -198 Q0 -186 70 -198" fill="none" stroke={CAPS.brancoS} strokeWidth={4} opacity={0.8} />
          {/* bandoleira com mini-cápsulas */}
          <path d={`M${f1(fitaB[0][0])} ${f1(fitaB[0][1] - oy)} L${f1(fitaB[1][0])} ${f1(fitaB[1][1] - oy)}`} stroke={C.linha} strokeWidth={30} strokeLinecap="butt" />
          <path d={`M${f1(fitaB[0][0])} ${f1(fitaB[0][1] - oy)} L${f1(fitaB[1][0])} ${f1(fitaB[1][1] - oy)}`} stroke={K.correia} strokeWidth={22} strokeLinecap="butt" />
          {!costas && [0.12, 0.27, 0.42, 0.57, 0.72, 0.87].map((t, i) => {
            const x = lerp(bd0[0], bd1[0], t), y = lerp(bd0[1], bd1[1], t) - oy;
            return <g key={i} transform={`translate(${f1(x)} ${f1(y - 4)})`}><MunicaoCapsula comp={30} larg={13} rot={bdAng - 90} sw={2.6} /></g>;
          })}
          {!costas && [0.2, 0.5, 0.8].map((t, i) => <path key={"l" + i} d={`M${f1(lerp(bd0[0], bd1[0], t + 0.07))} ${f1(lerp(bd0[1], bd1[1], t + 0.07) - oy - 10)} l0 20`} stroke={K.correiaS} strokeWidth={3} />)}
          {/* cinto + fivela */}
          <path d="M-68 -104 Q0 -90 68 -104 L68 -82 Q0 -68 -68 -82 Z" fill={K.correia} stroke={C.linha} strokeWidth={SWD} />
          {!costas ? (
            <g transform={`translate(${f1(fx * 0.5)} -88)`}>
              <rect x={-18} y={-13} width={36} height={26} rx={5} fill={K.fivela} stroke={C.linha} strokeWidth={SWD} />
              <rect x={-9} y={-6} width={18} height={12} rx={2} fill="none" stroke="#b78a1e" strokeWidth={3} />
              <circle cx={-12} cy={-8} r={2.4} fill="#fff" opacity={0.8} />
            </g>
          ) : (
            <g>
              <rect x={-28} y={-112} width={56} height={40} rx={8} fill={K.correia} stroke={C.linha} strokeWidth={SWD} />
              <path d="M-28 -98 L28 -98" stroke={K.correiaS} strokeWidth={3} />
              <circle cx={0} cy={-104} r={4} fill={K.fivela} stroke={C.linha} strokeWidth={2} />
            </g>
          )}
          {medalha && !costas && (
            <g transform="translate(-34 -150)">
              <path d="M-9 -22 L-3 -4 L3 -4 L9 -22 Z" fill="#4aa3ff" stroke={C.linha} strokeWidth={2.6} strokeLinejoin="round" />
              <circle cx={0} cy={6} r={14} fill={K.fivela} stroke={C.linha} strokeWidth={SWD} />
              <path d="M-6 6 L-1 11 L7 0" fill="none" stroke={C.linha} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
          {/* ROSTO (frente) */}
          {!costas && (
            <g transform={`translate(${f1(fx)} -240)`}>
              <Rosto expr={expr} olhar={olhar} pisca={ocu > 0.6 ? 0 : pisca} boca={boca} tam={15} dist={2.7} vira={vira * 0.6} pele={CAPS.branco} />
            </g>
          )}
          {/* óculos DESCIDOS ficam sob o capacete */}
          {ocu > 0.5 && !costas && <g transform={`translate(${f1(oculosX)} ${f1(oculosY - oy)}) scale(1 ${n3(oculosSy)})`}><OculosTaticos vira={vira} hastes={80} /></g>}
          {/* CAPACETE com redinha */}
          <g transform={`translate(${f1(hx)} 0)`}>
            <Massa d={CAPACETE} cor={K.capacete} sombra={K.capaceteS} luz={14} brilho={[-46, -352, 22, 10, -25]} corBrilho={K.capaceteB} opBrilho={0.75}>
              {Array.from({ length: 14 }, (_, i) => <path key={"a" + i} d={`M${-120 + i * 18} -270 L${-40 + i * 18} -400`} stroke={K.rede} strokeWidth={2.4} opacity={0.55} />)}
              {Array.from({ length: 14 }, (_, i) => <path key={"b" + i} d={`M${-120 + i * 18} -400 L${-40 + i * 18} -270`} stroke={K.rede} strokeWidth={2.4} opacity={0.55} />)}
              <path d="M-96 -300 Q0 -284 96 -300 L96 -280 Q0 -264 -96 -280 Z" fill={K.capaceteS} />
            </Massa>
            {/* raminhos presos na rede */}
            {!costas && [[-52, -360, -30], [40, -372, 25], [66, -334, 60]].map(([x, y, r], i) => (
              <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
                <path d="M0 0 Q-6 -14 0 -26 Q6 -14 0 0 Z" fill="#8fc24a" stroke={C.linha} strokeWidth={2.6} />
                <path d="M2 -2 Q12 -10 18 -6 Q12 2 2 -2 Z" fill="#6aa035" stroke={C.linha} strokeWidth={2.4} />
              </g>
            ))}
            <path d="M-90 -292 Q0 -276 90 -292" fill="none" stroke={C.linha} strokeWidth={SWD} opacity={0.7} />
          </g>
          {/* óculos NO CAPACETE */}
          {ocu <= 0.5 && !costas && <g transform={`translate(${f1(oculosX)} ${f1(oculosY - oy)}) scale(1 ${n3(oculosSy)})`}><OculosTaticos vira={vira} hastes={88} /></g>}
          {/* arco do abafador por cima do capacete + abafadores da frente */}
          <path d={`M${f1(mxE)} -262 C${f1(mxE - 18)} -360 ${f1(-58 + hx)} -398 ${f1(hx)} -398 C${f1(58 + hx)} -398 ${f1(mxD + 18)} -360 ${f1(mxD)} -262`} fill="none" stroke={C.linha} strokeWidth={20} strokeLinecap="round" />
          <path d={`M${f1(mxE)} -262 C${f1(mxE - 18)} -360 ${f1(-58 + hx)} -398 ${f1(hx)} -398 C${f1(58 + hx)} -398 ${f1(mxD + 18)} -360 ${f1(mxD)} -262`} fill="none" stroke={K.abaf} strokeWidth={10} strokeLinecap="round" />
          <path d={`M${f1(-50 + hx)} -388 Q${f1(hx)} -396 ${f1(30 + hx)} -392`} fill="none" stroke={K.abafB} strokeWidth={3} strokeLinecap="round" />
          {vira >= -0.05 && muff(mxE, -1)}
          {vira <= 0.05 && muff(mxD, 1)}
          {pose === "duvida" && interroga > 0 && (
            <g transform={`translate(${f1(-120 + Math.sin(a * 5) * 4)} -380) rotate(-12) scale(${n3(interroga)})`}>
              <text x={0} y={0} textAnchor="middle" fontFamily="Lon" fontSize={96} fill={C.amarelo} stroke={C.linha} strokeWidth={10} paintOrder="stroke">?</text>
            </g>
          )}
          {notas}
        </g>
        {bazucaNo}
        {/* braços + luvas */}
        <Membro de={oE} ate={maoE} larg={15} cor={CAPS.vermS} k={0.14} lado={ladoE} />
        <Membro de={oD} ate={maoD} larg={15} cor={CAPS.vermS} k={0.14} lado={ladoD} />
        {objE && <Em x={maoE[0]} y={maoE[1]}>{objE}</Em>}
        {objD && <Em x={maoD[0]} y={maoD[1]}>{objD}</Em>}
        <Mao x={maoE[0]} y={maoE[1]} ang={angME ?? bE.ang} r={18} cor={K.luva} sombra={K.luvaS} lado={-1} fecha={fE} dedo={dedoE} />
        <Mao x={maoD[0]} y={maoD[1]} ang={angMD ?? bD.ang} r={18} cor={K.luva} sombra={K.luvaS} lado={1} fecha={fD} dedo={dedoD} />
      </g>
    </g>
  );
};

/** fumaça de rastro do rapel / explosão atrás (efeito simples de "filme"): nuvem laranja que cresce. Centro na base. */
export const ExplosaoCapitao: React.FC<{ a: number; t: number; tam?: number; seed?: number }> = ({ a, t, tam = 1, seed = 3 }) => {
  const s = a - t;
  if (s < 0) return null;
  const k = 1 - Math.exp(-4 * s);
  const bolas = Array.from({ length: 9 }, (_, i) => {
    const g = -Math.PI * (0.1 + 0.8 * h01(i, seed)), d = (60 + 140 * h01(i, seed + 1)) * k;
    return [Math.cos(g) * d * 1.2, Math.sin(g) * d - 40 * k - s * 30, (50 + 50 * h01(i, seed + 2)) * (0.4 + 0.6 * k)] as [number, number, number];
  });
  return (
    <g transform={`scale(${n3(tam)})`}>
      <g filter="url(#glowG)" opacity={0.7 * (1 - c01((s - 1) / 2))}><circle cx={0} cy={-120} r={200 * k} fill="#ffb347" /></g>
      {bolas.map(([x, y, r], i) => <circle key={"l" + i} cx={f1(x)} cy={f1(y)} r={f1(r + SW)} fill={C.linha} />)}
      {bolas.map(([x, y, r], i) => <circle key={"c" + i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill={i % 3 === 0 ? "#ff7a1f" : i % 3 === 1 ? "#ffc533" : "#ff9a2e"} />)}
      {bolas.map(([x, y, r], i) => <circle key={"m" + i} cx={f1(x - r * 0.2)} cy={f1(y - r * 0.25)} r={f1(r * 0.55)} fill={i % 2 ? "#fff1b0" : "#ffd36b"} />)}
    </g>
  );
};
