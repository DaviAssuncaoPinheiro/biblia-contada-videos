// CENÁRIOS DO EP. 03 — "ANTIBIÓTICO NÃO SABE QUEM É O VILÃO" (lote C). Tudo SVG em código, função do tempo `a` (s).
//
// ┌─ VILA FLORA (o intestino por dentro como um bairro) ────────────────────────────────────────────────────────────────
// │ MUNDO LARGO p/ TRAVELLING: x −240…4080 (largura útil 3840 = 2 telas), y −160…1240. Câmera: centro x de 960 a 2880.
// │ PARALAXE: passe `px` = quanto a câmera andou (cam.x − 960). As camadas de trás andam junto com a câmera
// │   (parecem mais lentas): céu ×1 (preso à tela) · dedos longe ×0,78 · dedos meio ×0,55 · colinas c/ casinhas ×0,3 ·
// │   rua (teto, casas, postes, estrada) ×0 · primeiro plano (pontas de vilosidade) ×−0,4 (passa mais rápido).
// │   Ex.: <Camera cam={{x: 960 + px, y: 540}}><VilaFlora a={a} px={px} naRua={…}/></Camera>
// │ MAPA (rua = mundo): calçada (base das casas e postes) y=805 · meio-fio y=846 · pés na estrada:
// │   faixa FUNDO y=860 escala 0,6 · MEIO y=920 escala 0,85 · FRENTE y=1020 escala 1,1  (VILA.faixas)
// │   ESCOTILHA no teto (960,100) — o Capitão desce de rapel; `corda` = y da ponta da corda; pouso (960,920).
// │   ACADEMIA (fachada c/ porta de aço) x=3380, porta (3380,805), frente da porta (3380,900).
// │   Casas: VILA.casas (x, tipo, porta) · postes VILA.postes · varais VILA.varais.
// │ ESTADOS: estado "vida" | "vazio" | "festa" | "alerta"; transição: de="vida" para="vazio" k=0…1 (mistura cores e luzes).
// │   vida  = janelas acesas c/ moradores, fumaça, varal com roupinha, bolhas no céu
// │   vazio = janelas apagadas, portas abertas batendo, poeira + vento, bola de feno de muco (`feno` = x no mundo),
// │           bandeirinhas brancas fincadas na rua (`bandeiras` 0…1 = quantas já fincaram)
// │   festa = tudo escuro roxo, janelas piscando colorido, holofotes varrendo, faixas "FESTA", globo (`globo` 0…1 desce)
// │   alerta= luz vermelha pulsando, giroflex girando nos postes, placas SAÍDA DE EMERGÊNCIA / ALERTA: DIARREIA,
// │           tubulação tremendo (`treme` 0…1), onda azul passando (`onda` 0…1: 0 = antes de entrar, 1 = já saiu)
// │ SLOTS: `naRua` (personagens, por cima da rua, por baixo da onda e do primeiro plano) · `naFrente` (último).
// └──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// ACADEMIA FLORA (cena 5 "treina o inimigo"), COZINHA DA MÃE (cena 5), FUNDO TÍTULO e FUNDO RECEITA: mapas em ACAD,
// COZ_MAE, RECEITA (abaixo). Todos 1920x1080, desenhados com sobra x −240…2160, y −160…1240.
import React from "react";
import { C, FONTE, Massa, Pt, Risco, SWD, c01, lerp, useUid } from "../base";
import { h01, hE, mistura } from "../fx";
import { Halo, f1 } from "../cenarios/ep02kit";
import { curvaPor } from "../cenarios/comum";

/* ====================================================================== CORES / ESTADOS */
export type EstadoVila = "vida" | "vazio" | "festa" | "alerta";
export type TomVila = Record<EstadoVila, number>;
/** pesos de cada estado (somam 1). Com de/para usa k (0 = de, 1 = para). */
export const pesosVila = (estado: EstadoVila = "vida", de?: EstadoVila, para?: EstadoVila, k = 0): TomVila => {
  const t: TomVila = { vida: 0, vazio: 0, festa: 0, alerta: 0 };
  if (de && para) { const q = c01(k); t[de] += 1 - q; t[para] += q; } else t[estado] = 1;
  return t;
};
const TomCtx = React.createContext<TomVila>({ vida: 1, vazio: 0, festa: 0, alerta: 0 });
const useTom = () => React.useContext(TomCtx);

const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const hex = (v: number[]) => "#" + v.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("");
/** média ponderada de cores */
export const mediaCor = (cs: [string, number][]) => {
  let s = 0; const acc = [0, 0, 0];
  for (const [c, w] of cs) { if (w <= 0) continue; const p = rgb(c); acc[0] += p[0] * w; acc[1] += p[1] * w; acc[2] += p[2] * w; s += w; }
  return s > 0 ? hex(acc.map((v) => v / s)) : cs[0][0];
};
const cinzaQuente = (c: string) => { const [r, g, b] = rgb(c); const l = 0.3 * r + 0.59 * g + 0.11 * b; return hex([l * 1.0 + 8, l * 0.95, l * 0.93]); };
/** tinge uma cor de cenário pelo estado: vazio = desbotado/poeira, festa = noite roxa, alerta = puxado p/ vermelho escuro */
export const tingir = (c: string, t: TomVila) => {
  if (t.vida >= 0.999) return c;
  return mediaCor([[c, t.vida], [mistura(cinzaQuente(c), "#6f5f63", 0.16), t.vazio], [mistura(c, "#26104a", 0.6), t.festa], [mistura(c, "#6d1020", 0.3), t.alerta]]);
};
const FESTA_CORES = ["#ff4fd8", "#4ff0ff", "#ffe94f", "#7dff6a", "#ff8a3c", "#b06bff"];
/** cor e intensidade de uma janela/luz pelo estado */
const corJanela = (t: TomVila, a: number, seed: number): [string, number] => {
  const fc = FESTA_CORES[Math.abs(Math.floor(a * 2.5 + seed * 1.37)) % FESTA_CORES.length];
  const pa = 0.5 + 0.5 * Math.sin(a * 8 + seed);
  const cor = mediaCor([["#ffe27a", t.vida], ["#3b4562", t.vazio], [fc, t.festa], [mistura("#ff4a3a", "#ffb08a", pa), t.alerta]]);
  return [cor, t.vida * 0.6 + t.festa * 0.85 + t.alerta * (0.25 + 0.4 * pa)];
};

/* ====================================================================== utilitários de desenho */
const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${f1(x + r)} ${f1(y)} L${f1(x + w - r)} ${f1(y)} Q${f1(x + w)} ${f1(y)} ${f1(x + w)} ${f1(y + r)} L${f1(x + w)} ${f1(y + h - r)} Q${f1(x + w)} ${f1(y + h)} ${f1(x + w - r)} ${f1(y + h)} L${f1(x + r)} ${f1(y + h)} Q${f1(x)} ${f1(y + h)} ${f1(x)} ${f1(y + h - r)} L${f1(x)} ${f1(y + r)} Q${f1(x)} ${f1(y)} ${f1(x + r)} ${f1(y)} Z`;
const arco = (x: number, w: number, h: number) => `M${f1(x - w / 2)} 0 L${f1(x - w / 2)} ${f1(-(h - w / 2))} A${f1(w / 2)} ${f1(w / 2)} 0 0 1 ${f1(x + w / 2)} ${f1(-(h - w / 2))} L${f1(x + w / 2)} 0 Z`;
/** dedo (vilosidade): base larga embaixo, ponta redonda */
const dedo = (x: number, w: number, topo: number, base: number) =>
  `M${f1(x - w / 2)} ${f1(base)} C${f1(x - w * 0.48)} ${f1(base - (base - topo) * 0.55)} ${f1(x - w * 0.5)} ${f1(topo + w * 0.5)} ${f1(x - w * 0.34)} ${f1(topo + w * 0.2)} Q${f1(x)} ${f1(topo - w * 0.14)} ${f1(x + w * 0.34)} ${f1(topo + w * 0.2)} C${f1(x + w * 0.5)} ${f1(topo + w * 0.5)} ${f1(x + w * 0.48)} ${f1(base - (base - topo) * 0.55)} ${f1(x + w / 2)} ${f1(base)} Z`;
/** bulbo (casa coco): base reta em y=0 */
const bulbo = (cx: number, w: number, h: number) =>
  `M${f1(cx - w * 0.46)} 0 C${f1(cx - w * 0.66)} ${f1(-h * 0.14)} ${f1(cx - w * 0.6)} ${f1(-h)} ${f1(cx)} ${f1(-h)} C${f1(cx + w * 0.6)} ${f1(-h)} ${f1(cx + w * 0.66)} ${f1(-h * 0.14)} ${f1(cx + w * 0.46)} 0 Z`;

/** feixe de luz (cone) com gradiente; ang em graus (−90 = para cima). Emissivo de cenário. */
export const FeixeLuz: React.FC<{ x: number; y: number; ang: number; L: number; larg: number; cor: string; op?: number; base?: number; tela?: boolean }> = ({ x, y, ang, L, larg, cor, op = 0.4, base = 10, tela = true }) => {
  const id = useUid("fx");
  if (op <= 0.003) return null;
  const r = (ang * Math.PI) / 180, cx = Math.cos(r), sy = Math.sin(r), nx = -sy, ny = cx;
  const ex = x + cx * L, ey = y + sy * L;
  const d = `M${f1(x + nx * base)} ${f1(y + ny * base)} L${f1(ex + nx * larg)} ${f1(ey + ny * larg)} L${f1(ex - nx * larg)} ${f1(ey - ny * larg)} L${f1(x - nx * base)} ${f1(y - ny * base)} Z`;
  return (
    <g style={tela ? { mixBlendMode: "screen" } : undefined}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={f1(x)} y1={f1(y)} x2={f1(ex)} y2={f1(ey)}>
          <stop offset="0" stopColor={cor} stopOpacity={Math.min(1, op)} />
          <stop offset="0.55" stopColor={cor} stopOpacity={Math.min(1, op) * 0.45} />
          <stop offset="1" stopColor={cor} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${id})`} />
    </g>
  );
};

/** ícone de privada (origem ≈ centro; altura ~76) */
export const IconePrivada: React.FC<{ s?: number; cor?: string; linha?: string; sw?: number }> = ({ s = 1, cor = "#fff", linha = C.linha, sw = 4 }) => (
  <g transform={`scale(${s})`}>
    <path d="M8 -46 L32 -46 Q36 -46 36 -42 L36 -18 L8 -18 Z" fill={cor} stroke={linha} strokeWidth={sw} strokeLinejoin="round" />
    <path d="M-32 -16 L38 -16 Q38 8 14 16 L18 32 L-14 32 L-10 16 Q-32 8 -32 -16 Z" fill={cor} stroke={linha} strokeWidth={sw} strokeLinejoin="round" />
    <path d="M-36 -18 L42 -18" stroke={linha} strokeWidth={sw * 1.3} strokeLinecap="round" />
  </g>
);
/** bonequinho correndo (pictograma de saída), traço branco */
const Correndo: React.FC<{ cor?: string; s?: number }> = ({ cor = "#fff", s = 1 }) => (
  <g transform={`scale(${s})`} stroke={cor} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none">
    <circle cx={6} cy={-38} r={9} fill={cor} stroke="none" />
    <path d="M2 -24 L-6 2" />
    <path d="M0 -20 L16 -10 L26 -16 M0 -20 L-14 -12 L-22 -20" />
    <path d="M-6 2 L10 14 L10 28 M-6 2 L-18 16 L-30 14" />
  </g>
);

/* ====================================================================== VILA — MAPA */
export type TipoCasa = "coco" | "bacilo" | "duplo";
/** ganchos do varal e medidas de cada tipo de casinha (origem = meio da base) */
export const CASA_TIPO: Record<TipoCasa, { e: Pt; d: Pt; larg: number; alt: number; porta: number }> = {
  coco: { e: [-92, -140], d: [92, -140], larg: 220, alt: 250, porta: 42 },
  bacilo: { e: [-128, -95], d: [128, -95], larg: 265, alt: 175, porta: 0 },
  duplo: { e: [-150, -120], d: [168, -130], larg: 330, alt: 265, porta: -48 },
};
const CASAS_VILA: { x: number; tipo: TipoCasa; cor: number }[] = [
  { x: -40, tipo: "coco", cor: 1 }, { x: 330, tipo: "bacilo", cor: 0 }, { x: 720, tipo: "duplo", cor: 2 }, { x: 1230, tipo: "coco", cor: 3 },
  { x: 1620, tipo: "bacilo", cor: 1 }, { x: 2050, tipo: "coco", cor: 0 }, { x: 2440, tipo: "duplo", cor: 3 }, { x: 2880, tipo: "bacilo", cor: 2 },
  { x: 3860, tipo: "coco", cor: 1 },
];
const POSTES_VILA = [515, 1405, 2216, 3078, 3690];
const VARAIS_VILA: [number, number][] = [[0, 1], [4, 5], [6, 7]];
const CALCADA = 805, MEIO_FIO = 846;
export const VILA = {
  largura: 3840,
  area: { x0: -240, x1: 4080, y0: -160, y1: 1240 },
  calcada: CALCADA,
  meioFio: MEIO_FIO,
  chao: 920,
  faixas: { fundo: { y: 860, s: 0.6 }, meio: { y: 920, s: 0.85 }, frente: { y: 1020, s: 1.1 } },
  escotilha: [960, 104] as Pt,
  pouso: [960, 920] as Pt,
  academia: { x: 3380, porta: [3380, CALCADA] as Pt, frente: [3380, 900] as Pt },
  casas: CASAS_VILA.map((c) => ({ ...c, porta: [c.x + CASA_TIPO[c.tipo].porta, CALCADA] as Pt })),
  postes: POSTES_VILA,
  /** cabeça (lâmpada) de cada poste no mundo */
  lampadas: POSTES_VILA.map((x) => [x + 52, CALCADA - 290] as Pt),
  varais: VARAIS_VILA,
  paralaxe: { ceu: 1, longe: 0.78, meio: 0.55, colinas: 0.3, rua: 0, frente: -0.4 },
  camera: { x0: 960, x1: 2880 },
};

/* ====================================================================== VILA — CÉU E FUNDO */
const CeuVila: React.FC<{ a: number; largo?: boolean }> = ({ a, largo }) => {
  const t = useTom();
  const id = useUid("cv"), idn = useUid("nv");
  const bolhas = t.vida + t.festa * 0.5;
  return (
    <g>
      <defs>
        <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={960} cy={470} r={1250}>
          <stop offset="0" stopColor={tingir("#ffe6df", t)} />
          <stop offset="0.42" stopColor={tingir("#f8adba", t)} />
          <stop offset="1" stopColor={tingir("#c9587a", t)} />
        </radialGradient>
        <linearGradient id={idn} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tingir("#ffd3da", t)} stopOpacity={0} />
          <stop offset="1" stopColor={tingir("#ffd3da", t)} stopOpacity={0.55} />
        </linearGradient>
      </defs>
      <rect x={largo ? -600 : -300} y={-200} width={largo ? 5200 : 2520} height={1500} fill={`url(#${id})`} />
      {bolhas > 0.03 && Array.from({ length: 16 }, (_, i) => {
        const per = hE(i, 3, 9, 15), u = (a / per + h01(i, 4)) % 1;
        const x = hE(i, 5, -100, 2020) + Math.sin(a * 0.8 + i) * 20, y = lerp(760, 160, u), r = hE(i, 6, 5, 12);
        return (
          <g key={i} opacity={bolhas * Math.sin(u * Math.PI) * 0.8}>
            <circle cx={f1(x)} cy={f1(y)} r={r} fill="#fff" fillOpacity={0.15} stroke="#fff" strokeWidth={2} />
            <circle cx={f1(x - r * 0.35)} cy={f1(y - r * 0.35)} r={r * 0.25} fill="#fff" />
          </g>
        );
      })}
      {/* névoa da distância (separa camadas) — mantida no espaço da tela */}
      <rect x={largo ? -600 : -300} y={420} width={largo ? 5200 : 2520} height={420} fill={`url(#${idn})`} />
    </g>
  );
};

/** dedos de vilosidade bem longe: torres finas com luzinhas (parece cidade ao longe) */
const DedosLonge: React.FC<{ a: number }> = ({ a }) => {
  const t = useTom();
  return (
    <g>
      {Array.from({ length: 40 }, (_, i) => {
        const x = -520 + i * 100 + hE(i, 21, -25, 25), w = hE(i, 22, 78, 118), topo = hE(i, 23, 300, 430);
        return (
          <g key={i}>
            <path d={dedo(x, w, topo, 790)} fill={tingir(i % 2 ? "#f3bcc6" : "#eeb0bd", t)} stroke={tingir("#d08d9f", t)} strokeWidth={2.5} />
            <ellipse cx={f1(x - w * 0.18)} cy={f1(topo + w * 0.45)} rx={w * 0.1} ry={w * 0.32} fill="#fff" opacity={0.32} />
            {[0, 1, 2].map((k) => {
              if (h01(i * 3 + k, 24) < 0.4) return null;
              const [cj, luz] = corJanela(t, a, i * 3 + k);
              return <circle key={k} cx={f1(x + hE(i * 3 + k, 25, -w * 0.22, w * 0.22))} cy={f1(topo + 70 + k * 95 + hE(i * 3 + k, 26, 0, 30))} r={5} fill={cj} opacity={0.3 + 0.7 * luz} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

/** dedos do meio: maiores, com volume e muco escorrendo (brilho que desce) */
const DedosMeio: React.FC<{ a: number }> = ({ a }) => {
  const t = useTom();
  return (
    <g>
      {Array.from({ length: 27 }, (_, i) => {
        const x = -520 + i * 150 + hE(i, 31, -30, 30), w = hE(i, 32, 140, 190), topo = hE(i, 33, 250, 380), base = 820;
        const d = dedo(x, w, topo, base);
        return (
          <g key={i}>
            <Massa d={d} cor={tingir("#ea93a7", t)} sombra={tingir("#cd7290", t)} luz={12} brilho={[x - w * 0.2, topo + w * 0.5, w * 0.1, w * 0.4, -6]} corBrilho="#ffe0e6" opBrilho={0.5} sw={3} linha={tingir("#9c4e68", t)}>
              {Array.from({ length: 7 }, (_, k) => <circle key={k} cx={f1(x + hE(i * 7 + k, 34, -w * 0.3, w * 0.3))} cy={f1(topo + 50 + k * 70)} r={hE(i * 7 + k, 35, 5, 10)} fill={tingir("#d97c96", t)} opacity={0.55} />)}
            </Massa>
            {i % 2 === 0 && (
              <g>
                <path d={`M${f1(x + w * 0.2)} ${f1(topo + 30)} Q${f1(x + w * 0.3)} ${f1(topo + 200)} ${f1(x + w * 0.24)} ${base}`} fill="none" stroke={C.mucoB} strokeWidth={7} opacity={0.55} strokeLinecap="round" />
                <path d={`M${f1(x + w * 0.2)} ${f1(topo + 30)} Q${f1(x + w * 0.3)} ${f1(topo + 200)} ${f1(x + w * 0.24)} ${base}`} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="26 170" strokeDashoffset={f1(-a * 70 - i * 40)} strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/** colinas macias (vilosidades largas) com casinhas pequenas no alto e trilha */
/** dirigível-bacilo com faixa (o texto muda com o estado) */
const Dirigivel: React.FC<{ a: number; populacao: string }> = ({ a, populacao }) => {
  const t = useTom();
  const x = 660 + Math.sin(a * 0.15) * 50, y = 262 + Math.sin(a * 1.1) * 6, inc = Math.sin(a * 0.9) * 2;
  const textos: [string, number][] = [[`POP.: ${populacao}`, t.vida], ["POP.: 0", t.vazio], ["SOB NOVA DIREÇÃO", t.festa], ["EVACUAR!", t.alerta]];
  const corpo = "M-80 -44 L80 -44 A44 44 0 0 1 80 44 L-80 44 A44 44 0 0 1 -80 -44 Z";
  const helice = Math.sin(a * 30);
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(inc)})`}>
      {/* faixa puxada atrás */}
      <path d="M-124 -6 L-210 -26 M-124 6 L-210 26" stroke={C.linha} strokeWidth={2.5} />
      <g transform={`translate(-410 0) rotate(${f1(Math.sin(a * 2) * 1.5)})`}>
        <path d={`M0 -30 L200 -30 L200 30 L0 30 Q-14 ${f1(15 + Math.sin(a * 4) * 6)} 0 0 Q-14 ${f1(-15 + Math.sin(a * 4) * 6)} 0 -30 Z`} fill={tingir("#fffaf0", t)} stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
        {textos.map(([s, w], i) => w > 0.02 && <text key={i} x={100} y={11} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={s.length > 14 ? 20 : 26} fill={i === 3 ? "#e8221a" : "#d9456a"} opacity={w}>{s}</text>)}
      </g>
      <path d="M-120 0 L-150 -40 L-150 40 Z" fill={tingir("#ff8a7a", t)} stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx={-156} cy={0} rx={5} ry={f1(Math.abs(helice) * 24 + 3)} fill={tingir("#ffd45c", t)} stroke={C.linha} strokeWidth={3} />
      {[-70, -40, -10, 20, 50, 80].map((xx, k) => <path key={k} d={`M${xx} -42 q${f1(3 + Math.sin(a * 2 + k) * 3)} -10 ${f1(-1 + Math.sin(a * 2 + k) * 3)} -20`} stroke={C.linha} strokeWidth={3.5} fill="none" strokeLinecap="round" />)}
      <Massa d={corpo} cor={tingir("#a6ecc8", t)} sombra={tingir("#5fbf93", t)} luz={12} brilho={[-40, -24, 46, 10, -4]} corBrilho="#eafff4">
        <path d="M-30 -44 L-30 44 M30 -44 L30 44" stroke={tingir("#7fd3ab", t)} strokeWidth={5} />
      </Massa>
      <path d={rr(-34, 40, 68, 26, 10)} fill={tingir("#ffc4a3", t)} stroke={C.linha} strokeWidth={4} />
      {[-16, 0, 16].map((xx) => <circle key={xx} cx={xx} cy={52} r={5} fill={corJanela(t, a, xx)[0]} stroke={C.linha} strokeWidth={2} />)}
      <circle cx={88} cy={-6} r={9} fill={C.linha} /><circle cx={85} cy={-9} r={3} fill="#fff" />
      <path d="M96 18 Q106 24 114 16" stroke={C.linha} strokeWidth={4} fill="none" strokeLinecap="round" />
      <ellipse cx={96} cy={10} rx={9} ry={5} fill={C.rosaBochecha} opacity={0.7} />
    </g>
  );
};

const ColinasVila: React.FC<{ a: number; populacao: string }> = ({ a, populacao }) => {
  const t = useTom();
  const tipos: TipoCasa[] = ["coco", "bacilo", "duplo"];
  return (
    <g>
      <Dirigivel a={a} populacao={populacao} />
      {Array.from({ length: 8 }, (_, i) => {
        const x = -220 + i * 620 + hE(i, 51, -40, 40), w = hE(i, 52, 600, 740), pico = hE(i, 53, 455, 520), base = 830;
        const d = `M${f1(x - w / 2)} ${base} C${f1(x - w * 0.42)} ${f1(pico + 24)} ${f1(x - w * 0.22)} ${f1(pico)} ${f1(x)} ${f1(pico)} C${f1(x + w * 0.22)} ${f1(pico)} ${f1(x + w * 0.42)} ${f1(pico + 24)} ${f1(x + w / 2)} ${base} Z`;
        const dx2 = (i % 2 ? -1 : 1) * w * 0.27, y2 = pico + (base - pico) * 0.17;
        return (
          <g key={i}>
            <Massa d={d} cor={tingir("#f2a3b4", t)} sombra={tingir("#d77f97", t)} luz={16} brilho={[x - w * 0.2, pico + 50, w * 0.16, 26, -8]} corBrilho="#ffe3e8" opBrilho={0.5} sw={3.5} linha={tingir("#8e4660", t)}>
              {Array.from({ length: 10 }, (_, k) => <circle key={k} cx={f1(x + hE(i * 10 + k, 54, -w * 0.4, w * 0.4))} cy={f1(pico + hE(i * 10 + k, 55, 60, 300))} r={hE(i * 10 + k, 56, 6, 12)} fill={tingir("#e48aa2", t)} opacity={0.6} />)}
            </Massa>
            {/* tufinhos de vilosidade no lombo */}
            {Array.from({ length: 7 }, (_, k) => {
              const u = (k + 0.5) / 7, xx = x - w * 0.42 + u * w * 0.84, yy = pico + (base - pico) * Math.pow(Math.abs(u - 0.5) * 2, 2.2) * 0.75 + 6;
              const bal = Math.sin(a * 1.5 + k + i) * 3;
              return <path key={k} d={dedo(xx + bal, 16, yy - 34, yy + 4)} fill={tingir("#f7b8c5", t)} stroke={tingir("#8e4660", t)} strokeWidth={2.4} />;
            })}
            {/* letreiro de morro "VILA FLORA" */}
            {i === 1 && "VILA FLORA".split("").map((ch, k) => {
              if (ch === " ") return null;
              const u = 0.1 + (k / 9) * 0.68, xx = x - w / 2 + u * w, q = (u - 0.44) * 2.2;
              const yy = pico + 40 + (base - pico) * q * q * 0.22, rot = q * 10;
              return (
                <g key={"l" + k} transform={`translate(${f1(xx)} ${f1(yy)}) rotate(${f1(rot)})`}>
                  <path d="M-10 0 L-10 34 M10 0 L10 34" stroke={tingir("#8e4660", t)} strokeWidth={4} />
                  <text x={0} y={4} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={tingir("#fffaf3", t)} stroke={C.linha} strokeWidth={5} paintOrder="stroke">{ch}</text>
                </g>
              );
            })}
            {/* trilha */}
            {i !== 1 && <path d={`M${f1(x + 10)} ${f1(pico + 8)} Q${f1(x + dx2 * 0.2)} ${f1(pico + 80)} ${f1(x - dx2 * 0.3)} ${f1(pico + 140)} T${f1(x + dx2 * 0.4)} ${f1(base - 10)}`} fill="none" stroke={tingir("#fff0e6", t)} strokeWidth={8} strokeDasharray="14 12" strokeLinecap="round" opacity={0.85} />}
            {i !== 1 && <g transform={`translate(${f1(x)} ${f1(pico + 6)}) scale(0.42)`}><CasinhaFlora tipo={tipos[i % 3]} cor={(i + 2) % 4} a={a} seed={i * 5 + 1} /></g>}
            {i % 3 !== 1 && <g transform={`translate(${f1(x + dx2)} ${f1(y2 + 6)}) scale(0.34)`}><CasinhaFlora tipo={tipos[(i + 1) % 3]} cor={(i + 3) % 4} a={a} seed={i * 5 + 3} /></g>}
          </g>
        );
      })}
    </g>
  );
};

/* ====================================================================== VILA — CASINHA-BACTÉRIA */
const CORES_CASA = [
  { c: "#a6ecc8", s: "#5fbf93", b: "#eafff4" }, // menta
  { c: "#ffe89a", s: "#e6b64c", b: "#fffbe0" }, // amarelo-claro
  { c: "#ffc4a3", s: "#e88f6a", b: "#fff0e6" }, // pêssego
  { c: "#b9e3ff", s: "#73b2e0", b: "#eef8ff" }, // céu
];

const Janela: React.FC<{ x: number; y: number; r: number; a: number; seed: number; morador?: boolean }> = ({ x, y, r, a, seed, morador = true }) => {
  const t = useTom();
  const id = useUid("jn");
  const [vidro, luz] = corJanela(t, a, seed);
  const mx = x + r * 0.25 * Math.sin(a * 0.6 + seed * 2), my = y + r * 0.3;
  const moldura = tingir("#fff4e6", t), cortina = tingir("#ff9fb3", t);
  return (
    <g>
      {luz > 0.03 && <Halo x={x} y={y} r={r * 1.3} cor={vidro} op={luz * 0.55} />}
      <circle cx={x} cy={y} r={r * 1.22} fill={moldura} stroke={C.linha} strokeWidth={SWD} />
      <clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath>
      <circle cx={x} cy={y} r={r} fill={vidro} />
      <g clipPath={`url(#${id})`}>
        {morador && t.vida > 0.02 && seed % 3 !== 0 && (
          <g opacity={t.vida * 0.55} fill={mistura(vidro, "#7a3a20", 0.55)}>
            <circle cx={f1(mx)} cy={f1(my - r * 0.15)} r={r * 0.36} />
            <ellipse cx={f1(mx)} cy={f1(my + r * 0.75)} rx={r * 0.55} ry={r * 0.5} />
          </g>
        )}
        <path d={`M${f1(x - r)} ${f1(y - r)} L${f1(x - r * 0.22)} ${f1(y - r)} Q${f1(x - r * 0.45)} ${f1(y - r * 0.1)} ${f1(x - r)} ${f1(y + r * 0.2)} Z`} fill={cortina} stroke={C.linha} strokeWidth={2} />
        <path d={`M${f1(x + r)} ${f1(y - r)} L${f1(x + r * 0.22)} ${f1(y - r)} Q${f1(x + r * 0.45)} ${f1(y - r * 0.1)} ${f1(x + r)} ${f1(y + r * 0.2)} Z`} fill={cortina} stroke={C.linha} strokeWidth={2} />
        <path d={`M${f1(x - r * 0.6)} ${f1(y + r * 0.5)} L${f1(x + r * 0.15)} ${f1(y - r * 0.7)}`} stroke="#fff" strokeWidth={r * 0.14} strokeLinecap="round" opacity={0.5} />
      </g>
      <path d={`M${f1(x)} ${f1(y - r)} L${f1(x)} ${f1(y + r)} M${f1(x - r)} ${f1(y)} L${f1(x + r)} ${f1(y)}`} stroke={moldura} strokeWidth={r * 0.17} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={C.linha} strokeWidth={SWD} />
    </g>
  );
};

const Porta: React.FC<{ x: number; w: number; h: number; cor: string; a: number; seed: number }> = ({ x, w, h, cor, a, seed }) => {
  const t = useTom();
  const abre = c01(t.vazio * (0.72 + 0.2 * Math.sin(a * 2.1 + seed)) + t.festa * 0.35);
  const d = arco(x, w, h), hx = x - w / 2;
  const dentro = mediaCor([["#3a1626", 1 - t.festa], ["#ff4fd8", t.festa * 0.7]]);
  return (
    <g>
      <ellipse cx={x} cy={4} rx={w * 0.72} ry={8} fill={tingir("#e07a66", t)} stroke={C.linha} strokeWidth={2.5} />
      <path d={d} fill={dentro} stroke={C.linha} strokeWidth={SWD} />
      <g transform={`translate(${f1(hx)} 0) scale(${f1(1 - abre * 0.78)} 1) translate(${f1(-hx)} 0)`}>
        <Massa d={d} cor={tingir(cor, t)} sombra={tingir(mistura(cor, C.linha, 0.3), t)} luz={7} brilho={[x - w * 0.2, -h * 0.62, w * 0.1, h * 0.2, 0]} sw={SWD}>
          <path d={`M${f1(x - w * 0.32)} ${f1(-h * 0.2)} L${f1(x + w * 0.32)} ${f1(-h * 0.2)} M${f1(x - w * 0.32)} ${f1(-h * 0.46)} L${f1(x + w * 0.32)} ${f1(-h * 0.46)}`} stroke={tingir(mistura(cor, C.linha, 0.25), t)} strokeWidth={3} />
        </Massa>
        <circle cx={f1(x + w * 0.27)} cy={f1(-h * 0.36)} r={4.5} fill={tingir(C.amarelo, t)} stroke={C.linha} strokeWidth={2} />
        <circle cx={x} cy={f1(-h + w * 0.45)} r={w * 0.13} fill={corJanela(t, a, seed + 9)[0]} stroke={C.linha} strokeWidth={2.5} />
      </g>
    </g>
  );
};

/** fumacinha de chaminé (bolinhas de vinil subindo) */
const Fumaca: React.FC<{ x: number; y: number; a: number; op: number; seed?: number }> = ({ x, y, a, op, seed = 0 }) => {
  if (op < 0.02) return null;
  return (
    <g>
      {[0, 1, 2].map((k) => {
        const u = (a * 0.45 + k / 3 + seed * 0.13) % 1;
        const xx = x + Math.sin(u * 6 + seed) * 7 + u * 26, yy = y - u * 95, r = 8 + u * 13;
        return <circle key={k} cx={f1(xx)} cy={f1(yy)} r={f1(r)} fill="#fff" stroke={C.linha} strokeWidth={2.2} opacity={op * (1 - u) * 0.9} />;
      })}
    </g>
  );
};

/** CASINHA-BACTÉRIA (origem = meio da base). tipo coco (bolinha c/ gorro), bacilo (cápsula c/ pelinhos e flagelo-cata-vento),
 *  duplo (diplococo geminado). Reage ao estado da Vila (janelas, porta, fumaça). Usável solta dentro de <VilaFlora> ou com `estado`. */
export const CasinhaFlora: React.FC<{ tipo?: TipoCasa; cor?: number; a?: number; seed?: number; estado?: EstadoVila }> = ({ tipo = "coco", cor = 0, a = 0, seed = 1, estado }) => {
  const ctx = useTom();
  const t = estado ? pesosVila(estado) : ctx;
  const P = CORES_CASA[((cor % 4) + 4) % 4];
  const tc = (c: string) => tingir(c, t);
  const pintas = (cx: number, cy: number, w: number, h: number, n = 7) =>
    Array.from({ length: n }, (_, k) => <circle key={k} cx={f1(cx + hE(k + seed * 7, 61, -w / 2, w / 2))} cy={f1(cy + hE(k + seed * 7, 62, -h / 2, h / 2))} r={hE(k, 63, 4, 9)} fill={tc(P.s)} opacity={0.3} />);
  const fum = t.vida + t.festa * 0.6;
  let corpo: React.ReactNode = null;
  if (tipo === "coco") {
    corpo = (
      <g>
        <Fumaca x={56} y={-250} a={a} op={fum} seed={seed} />
        <Massa d={rr(42, -252, 28, 50, 6)} cor={tc("#c9a2ff")} sombra={tc("#9070d0")} luz={5} brilho={null} sw={4} />
        <Massa d={bulbo(0, 200, 205)} cor={tc(P.c)} sombra={tc(P.s)} luz={16} brilho={[-45, -150, 26, 44, -20]} corBrilho={P.b}>{pintas(0, -100, 150, 150)}</Massa>
        {/* gorro de tricô (telhado) com pompom */}
        <Massa d="M-84 -150 C-82 -240 82 -240 84 -150 Q0 -126 -84 -150 Z" cor={tc("#ff8a7a")} sombra={tc("#d9584d")} luz={8} brilho={[-40, -200, 18, 10, -20]} sw={4.5}>
          {[-60, -36, -12, 12, 36, 60].map((xx) => <path key={xx} d={`M${xx} -142 Q${xx * 1.05} -190 ${xx * 0.6} -228`} stroke={tc("#d9584d")} strokeWidth={4} fill="none" />)}
        </Massa>
        <path d="M-86 -150 Q0 -124 86 -150" stroke={C.linha} strokeWidth={4} fill="none" />
        <circle cx={0} cy={-236} r={16} fill={tc("#fff6ea")} stroke={C.linha} strokeWidth={4} />
        <Janela x={-36} y={-98} r={30} a={a} seed={seed} />
        <path d={rr(-70, -60, 66, 15, 5)} fill={tc("#b8764e")} stroke={C.linha} strokeWidth={3} />
        {[-58, -38, -18].map((xx, k) => <circle key={k} cx={xx} cy={-64} r={6} fill={tc(["#ff6f91", "#ffd45c", "#ff8fd0"][k])} stroke={C.linha} strokeWidth={2} />)}
        <Porta x={42} w={54} h={96} cor="#ff7d6b" a={a} seed={seed} />
      </g>
    );
  } else if (tipo === "bacilo") {
    const caps = "M-55 -155 L55 -155 A77.5 77.5 0 0 1 55 0 L-55 0 A77.5 77.5 0 0 1 -55 -155 Z";
    const flag = Array.from({ length: 13 }, (_, i) => { const s = i / 12; return [128 + s * 92, -100 - s * 70 + Math.sin(s * 9 - a * 4 + seed) * 10] as Pt; });
    const fd = flag.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join(" ");
    const pf = flag[12];
    return (
      <g>
        <path d={fd} fill="none" stroke={C.linha} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <path d={fd} fill="none" stroke={tc(P.s)} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${f1(pf[0])} ${f1(pf[1])} l26 ${f1(8 + Math.sin(a * 5 + seed) * 4)} l-24 ${f1(12 + Math.sin(a * 5 + seed + 1) * 3)} Z`} fill={tc("#ff8a7a")} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
        {[-60, -36, -12, 12, 36, 60].map((xx, k) => (
          <path key={k} d={`M${xx} -152 q${f1(4 + Math.sin(a * 2 + k) * 3)} -14 ${f1(-2 + Math.sin(a * 2 + k) * 4)} -26`} stroke={C.linha} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        ))}
        <Massa d={caps} cor={tc(P.c)} sombra={tc(P.s)} luz={14} brilho={[-70, -118, 40, 14, -8]} corBrilho={P.b}>{pintas(0, -78, 220, 120, 9)}</Massa>
        <Janela x={-74} y={-84} r={24} a={a} seed={seed} />
        <Janela x={74} y={-84} r={24} a={a} seed={seed + 1} />
        <Porta x={0} w={56} h={100} cor="#7c8cff" a={a} seed={seed} />
        <path d="M-46 -110 L46 -110 L46 -98 Q34 -88 23 -98 Q11 -88 0 -98 Q-11 -88 -23 -98 Q-34 -88 -46 -98 Z" fill={tc("#ff8a7a")} stroke={C.linha} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M-23 -110 L-23 -98 M23 -110 L23 -98" stroke={tc("#fff6ea")} strokeWidth={8} />
        <path d="M-46 -110 L46 -110" stroke={C.linha} strokeWidth={3.5} />
      </g>
    );
  } else {
    corpo = (
      <g>
        <path d="M72 -214 L72 -262 M58 -248 L86 -248 M62 -236 L82 -236" stroke={C.linha} strokeWidth={4.5} strokeLinecap="round" />
        <circle cx={72} cy={-266} r={7} fill={tc("#ff6f91")} stroke={C.linha} strokeWidth={3} />
        <Massa d={bulbo(72, 190, 215)} cor={tc(P.c)} sombra={tc(P.s)} luz={14} brilho={[40, -170, 20, 34, -20]} corBrilho={P.b}>{pintas(72, -110, 140, 150)}</Massa>
        <Janela x={88} y={-128} r={27} a={a} seed={seed + 2} />
        <Massa d={bulbo(-70, 180, 182)} cor={tc(mistura(P.c, "#ffffff", 0.12))} sombra={tc(P.s)} luz={14} brilho={[-110, -130, 20, 34, -20]} corBrilho={P.b}>{pintas(-70, -90, 130, 130)}</Massa>
        <Janela x={-100} y={-96} r={22} a={a} seed={seed + 3} />
        <Porta x={-48} w={50} h={88} cor="#ff9f43" a={a} seed={seed} />
        <path d={rr(30, -66, 100, 12, 5)} fill={tc("#b8764e")} stroke={C.linha} strokeWidth={3} />
        <path d="M38 -66 L38 -40 M122 -66 L122 -40 M38 -40 L122 -40 M58 -66 L58 -40 M80 -66 L80 -40 M102 -66 L102 -40" stroke={C.linha} strokeWidth={3} />
      </g>
    );
  }
  return <g>{corpo}</g>;
};

/* ====================================================================== VILA — RUA */
const ROUPA_CORES = ["#ff8fa3", "#7fd0ff", "#ffd45c", "#9be38a", "#c9a2ff"];
const ROUPA_D = [
  "M-16 0 L-27 8 L-20 17 L-13 13 L-13 38 L13 38 L13 13 L20 17 L27 8 L16 0 Q0 8 -16 0 Z",
  "M-7 0 L7 0 L7 26 Q7 33 14 33 L18 33 Q25 33 25 40 Q25 47 17 47 L1 47 Q-7 47 -7 39 Z",
  "M-17 0 L17 0 L19 30 L4 30 L0 15 L-4 30 L-19 30 Z",
  "M-15 0 L15 0 L15 36 L-15 36 Z",
];
const Roupa: React.FC<{ tipo: number; cor: string }> = ({ tipo, cor }) => {
  const t = useTom();
  const c = tingir(cor, t);
  return (
    <g>
      <path d={ROUPA_D[tipo % 4]} fill={c} stroke={C.linha} strokeWidth={2.6} strokeLinejoin="round" />
      {tipo % 4 === 0 && <circle cx={0} cy={22} r={5} fill="#fff" opacity={0.75} />}
      {tipo % 4 === 3 && <path d="M-15 10 L15 10 M-15 26 L15 26" stroke="#fff" strokeWidth={4} opacity={0.8} />}
      <rect x={-4} y={-6} width={8} height={11} rx={2} fill={tingir("#ffd45c", t)} stroke={C.linha} strokeWidth={2} />
    </g>
  );
};
const Varal: React.FC<{ de: Pt; ate: Pt; a: number; seed: number }> = ({ de, ate, a, seed }) => {
  const t = useTom();
  const sag = 34 - t.vazio * 10;
  const pt = (u: number): Pt => [lerp(de[0], ate[0], u), lerp(de[1], ate[1], u) + Math.sin(u * Math.PI) * sag];
  const d = Array.from({ length: 13 }, (_, i) => { const p = pt(i / 12); return `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`; }).join(" ");
  const vento = 1 + t.alerta * 2 + t.vazio;
  return (
    <g>
      <path d={d} fill="none" stroke={C.linha} strokeWidth={3} />
      {t.vida + t.alerta > 0.02 && (
        <g opacity={t.vida + t.alerta}>
          {[0.18, 0.36, 0.54, 0.72, 0.88].map((u, i) => {
            const [x, y] = pt(u);
            const ang = Math.sin(a * 2.2 * vento + i + seed) * 6 * vento;
            return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})`}><Roupa tipo={(i + seed) % 4} cor={ROUPA_CORES[(i * 2 + seed) % 5]} /></g>;
          })}
        </g>
      )}
      {t.vazio > 0.02 && (() => {
        const [x, y] = pt(0.62);
        return <g opacity={t.vazio} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(-62 + Math.sin(a * 9 + seed) * 16)})`}><Roupa tipo={1} cor="#e8e0d8" /></g>;
      })()}
      {t.festa > 0.02 && (
        <g opacity={t.festa}>
          {Array.from({ length: 9 }, (_, i) => {
            const [x, y] = pt((i + 0.5) / 9);
            return <path key={i} d="M-14 0 L14 0 L0 26 Z" transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(Math.sin(a * 3 + i) * 6)})`} fill={FESTA_CORES[i % 6]} stroke={C.linha} strokeWidth={2.5} strokeLinejoin="round" />;
          })}
        </g>
      )}
    </g>
  );
};

/** cor da lâmpada do poste por estado (um deles pisca no vazio) */
const corPoste = (t: TomVila, a: number, seed: number): [string, number] => {
  const fc = FESTA_CORES[Math.abs(Math.floor(a * 2 + seed)) % 6];
  const pisca = seed === 2 && h01(Math.floor(a * 9), 7) > 0.55 ? 0.7 : 0;
  const pa = 0.5 + 0.5 * Math.sin(a * 10 + seed);
  const cor = mediaCor([["#fff0a0", t.vida], [mistura("#8f8c99", "#fff0a0", pisca), t.vazio], [fc, t.festa], [mistura("#ff2a2a", "#ff9a8a", pa), t.alerta]]);
  return [cor, t.vida * 0.9 + t.vazio * pisca * 0.6 + t.festa * 0.9 + t.alerta * (0.5 + 0.4 * pa)];
};
const Poste: React.FC<{ x: number; a: number; seed: number }> = ({ x, a, seed }) => {
  const t = useTom();
  const [cj, luz] = corPoste(t, a, seed);
  const caule = "M0 0 C-10 -90 12 -200 0 -300 C-4 -330 30 -342 52 -326";
  return (
    <g transform={`translate(${x} ${CALCADA})`}>
      <ellipse cx={0} cy={2} rx={28} ry={9} fill={tingir("#d77c92", t)} stroke={C.linha} strokeWidth={3} />
      <path d={caule} fill="none" stroke={C.linha} strokeWidth={21} strokeLinecap="round" />
      <path d={caule} fill="none" stroke={tingir("#ee9aae", t)} strokeWidth={12} strokeLinecap="round" />
      <path d="M-4 -24 C-12 -100 6 -200 -5 -288" fill="none" stroke="#fff" strokeWidth={3} opacity={0.45} strokeLinecap="round" />
      <g transform={`translate(52 -326) rotate(${f1(Math.sin(a * 1.3 + seed) * 4)})`}>
        <path d="M0 0 L0 14" stroke={C.linha} strokeWidth={3} />
        {luz > 0.03 && <Halo x={0} y={40} r={36} cor={cj} op={luz * 0.85} />}
        <path d="M0 14 C12 24 22 40 18 52 A18 18 0 0 1 -18 52 C-22 40 -12 24 0 14 Z" fill={cj} stroke={C.linha} strokeWidth={3.5} />
        <ellipse cx={-7} cy={40} rx={4} ry={8} fill="#fff" opacity={0.7} />
        <path d="M-17 22 Q0 4 17 22 Z" fill={tingir("#ff8a7a", t)} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
      </g>
    </g>
  );
};

/** calçada + meio-fio + estrada de paralelepípedos macios (só desenha o trecho visível `vis`) */
const EstradaVila: React.FC<{ vis: [number, number] }> = ({ vis }) => {
  const t = useTom();
  const [xa, xb] = vis;
  const ys = [MEIO_FIO + 16, 866, 890, 919, 954, 996, 1046, 1106, 1178, 1264];
  const pedras: React.ReactNode[] = [];
  const tons = [tingir("#f6c2cb", t), tingir("#f1b4bf", t), tingir("#f9cdd4", t)];
  const linhaP = tingir("#c27a8e", t);
  for (let r = 0; r < ys.length - 1; r++) {
    const y = ys[r], h = ys[r + 1] - y, w = h * 2.3, off = (r % 2) * w * 0.5;
    const i0 = Math.floor((xa - off) / w) - 1, i1 = Math.ceil((xb - off) / w) + 1;
    for (let i = i0; i <= i1; i++) {
      const x = off + i * w;
      pedras.push(<path key={`${r}_${i}`} d={rr(x + 2, y + 2, w - 4, h - 4, h * 0.38)} fill={tons[Math.floor(h01(i * 13 + r, 71) * 3)]} stroke={linhaP} strokeWidth={1.4 + h * 0.035} />);
      pedras.push(<ellipse key={`b${r}_${i}`} cx={f1(x + w * 0.3)} cy={f1(y + h * 0.33)} rx={w * 0.16} ry={h * 0.12} fill="#fff" opacity={0.35} />);
    }
  }
  return (
    <g>
      <rect x={xa - 50} y={CALCADA - 22} width={xb - xa + 100} height={MEIO_FIO - CALCADA + 22} fill={tingir("#fbd7dc", t)} />
      {Array.from({ length: Math.ceil((xb - xa) / 90) + 2 }, (_, i) => { const x = Math.floor(xa / 90) * 90 + i * 90; return <path key={i} d={`M${x} ${CALCADA - 20} L${x - 14} ${MEIO_FIO}`} stroke={tingir("#eab3be", t)} strokeWidth={2.5} />; })}
      <path d={`M${xa - 50} ${CALCADA - 22} L${xb + 50} ${CALCADA - 22}`} stroke={tingir("#c98597", t)} strokeWidth={3} />
      <rect x={xa - 50} y={MEIO_FIO - 2} width={xb - xa + 100} height={1300 - MEIO_FIO} fill={tingir("#e9a3b2", t)} />
      <rect x={xa - 50} y={MEIO_FIO} width={xb - xa + 100} height={16} fill={tingir("#f4bcc8", t)} />
      <path d={`M${xa - 50} ${MEIO_FIO} L${xb + 50} ${MEIO_FIO} M${xa - 50} ${MEIO_FIO + 16} L${xb + 50} ${MEIO_FIO + 16}`} stroke={C.linha} strokeWidth={4} />
      {pedras}
    </g>
  );
};

/** poças de muco brilhante na estrada (refletem a festa) */
const PocasVila: React.FC<{ a: number }> = ({ a }) => {
  const t = useTom();
  const pos: [number, number, number][] = [[420, 1000, 120], [1520, 950, 90], [2600, 1040, 140], [3520, 960, 100]];
  const reflexo = mediaCor([[C.mucoB, t.vida + t.vazio], [FESTA_CORES[Math.floor(a * 2) % 6], t.festa], ["#ff6a6a", t.alerta]]);
  return (
    <g>
      {pos.map(([x, y, r], i) => (
        <g key={i}>
          <path d={`M${x - r} ${y} C${x - r} ${y - r * 0.22} ${x - r * 0.3} ${y - r * 0.3} ${x + r * 0.1} ${y - r * 0.24} C${x + r * 0.9} ${y - r * 0.28} ${x + r * 1.05} ${y + r * 0.05} ${x + r * 0.7} ${y + r * 0.16} C${x + r * 0.2} ${y + r * 0.3} ${x - r} ${y + r * 0.2} ${x - r} ${y} Z`} fill={tingir(C.muco, t)} fillOpacity={0.75} stroke={tingir(C.mucoS, t)} strokeWidth={3} />
          <ellipse cx={x - r * 0.35} cy={y - r * 0.07} rx={r * 0.32} ry={r * 0.06} fill={reflexo} opacity={0.85} />
          <ellipse cx={f1(x + r * 0.3 + Math.sin(a * 2 + i) * 6)} cy={y + r * 0.04} rx={r * 0.12} ry={r * 0.035} fill="#fff" opacity={0.8} />
        </g>
      ))}
    </g>
  );
};

/* ====================================================================== VILA — TETO, ESCOTILHA, TUBULAÇÃO */
const lobo = (x: number, w: number, yb: number) =>
  `M${f1(x - w / 2)} -420 L${f1(x - w / 2)} ${f1(yb - w * 0.42)} C${f1(x - w / 2)} ${f1(yb - w * 0.08)} ${f1(x - w * 0.24)} ${f1(yb)} ${f1(x)} ${f1(yb)} C${f1(x + w * 0.24)} ${f1(yb)} ${f1(x + w / 2)} ${f1(yb - w * 0.08)} ${f1(x + w / 2)} ${f1(yb - w * 0.42)} L${f1(x + w / 2)} -420 Z`;
const GotaTeto: React.FC<{ x: number; y: number; a: number; seed: number }> = ({ x, y, a, seed }) => {
  const t = useTom();
  const u = (a / 2.8 + h01(seed, 81)) % 1;
  const cor = tingir(C.muco, t);
  if (u < 0.78) {
    const L = 8 + 34 * (u / 0.78);
    return (
      <g>
        <path d={`M${x - 10} ${y - 4} Q${x - 8} ${y + L * 0.6} ${x - 12} ${y + L} A12 12 0 0 0 ${x + 12} ${y + L} Q${x + 8} ${y + L * 0.6} ${x + 10} ${y - 4} Z`} fill={cor} stroke={C.linha} strokeWidth={3} />
        <ellipse cx={x - 4} cy={y + L} rx={3} ry={5} fill="#fff" opacity={0.85} />
      </g>
    );
  }
  const q = (u - 0.78) / 0.22, yy = y + 46 + q * q * 760;
  return (
    <g opacity={1 - q * 0.5}>
      <path d={`M${x} ${yy - 22} C${x + 8} ${yy - 8} ${x + 11} ${yy} ${x + 10} ${yy + 4} A10 10 0 0 1 ${x - 10} ${yy + 4} C${x - 11} ${yy} ${x - 8} ${yy - 8} ${x} ${yy - 22} Z`} fill={cor} stroke={C.linha} strokeWidth={3} />
    </g>
  );
};
const TetoVila: React.FC<{ a: number; escotilha: number }> = ({ a, escotilha }) => {
  const t = useTom();
  const tras = Array.from({ length: 17 }, (_, i) => ({ x: -260 + i * 320, yb: hE(i, 41, 188, 218), w: 400 }));
  const frente = Array.from({ length: 17 }, (_, i) => ({ x: -420 + i * 320, yb: hE(i, 42, 112, 150), w: 360 }));
  return (
    <g>
      <rect x={-500} y={-460} width={5200} height={380} fill={tingir("#6b1f3c", t)} />
      {tras.map((l, i) => (
        <Massa key={"t" + i} d={lobo(l.x, l.w, l.yb)} cor={tingir("#b14c69", t)} sombra={tingir("#86304e", t)} luz={16} brilho={[l.x - l.w * 0.2, l.yb - 60, 42, 16, -10]} corBrilho="#f3a3b6" opBrilho={0.35} sw={4} />
      ))}
      {frente.map((l, i) => (
        <g key={"f" + i}>
          <Massa d={lobo(l.x, l.w, l.yb)} cor={tingir("#d06d89", t)} sombra={tingir("#9c3e5c", t)} luz={18} brilho={[l.x - l.w * 0.22, l.yb - 52, 52, 18, -12]} corBrilho="#ffc0cf" opBrilho={0.45}>
            <path d={`M${f1(l.x - l.w * 0.32)} ${f1(l.yb - 70)} Q${f1(l.x)} ${f1(l.yb - 30)} ${f1(l.x + l.w * 0.3)} ${f1(l.yb - 76)}`} stroke={tingir("#a8496a", t)} strokeWidth={4} fill="none" opacity={0.7} />
            {[0, 1, 2, 3].map((k) => <circle key={k} cx={f1(l.x + hE(i * 4 + k, 43, -120, 120))} cy={f1(l.yb - hE(i * 4 + k, 44, 30, 150))} r={hE(k, 45, 6, 11)} fill={tingir("#e48aa2", t)} opacity={0.5} />)}
          </Massa>
          {i % 3 === 1 && <GotaTeto x={l.x + 40} y={l.yb - 6} a={a} seed={i} />}
        </g>
      ))}
      <Escotilha a={a} abre={escotilha} />
    </g>
  );
};
/** escotilha redonda no teto (960,104): gola com rebites; a tampa abre girando na dobradiça esquerda */
const Escotilha: React.FC<{ a: number; abre: number }> = ({ abre }) => {
  const t = useTom();
  const [x, y] = VILA.escotilha;
  const ab = c01(abre);
  return (
    <g>
      <Massa d={`M${x - 120} -10 L${x - 120} ${y} A120 34 0 0 0 ${x + 120} ${y} L${x + 120} -10 Z`} cor={tingir("#e7b3c0", t)} sombra={tingir("#b77b8e", t)} luz={10} brilho={[x - 70, y - 50, 20, 30, 0]} sw={5}>
        <path d={`M${x - 120} ${y - 40} A120 34 0 0 0 ${x + 120} ${y - 40}`} stroke={tingir("#b77b8e", t)} strokeWidth={6} fill="none" />
      </Massa>
      {[-96, -60, -20, 20, 60, 96].map((dx, i) => <circle key={i} cx={x + dx} cy={f1(y - 36 + Math.sqrt(Math.max(0, 1 - (dx / 120) ** 2)) * 30)} r={5} fill={tingir("#fff0f3", t)} stroke={C.linha} strokeWidth={2} />)}
      <ellipse cx={x} cy={y} rx={104} ry={28} fill="#2a0c18" stroke={C.linha} strokeWidth={4} />
      {ab > 0.01 && <ellipse cx={x} cy={y - 4} rx={90} ry={20} fill="#fff6d0" opacity={ab * 0.9} />}
      <g transform={`rotate(${f1(ab * 96)} ${x - 104} ${y})`}>
        <ellipse cx={x} cy={y} rx={104} ry={28} fill={tingir("#c98a9d", t)} stroke={C.linha} strokeWidth={4} />
        <ellipse cx={x} cy={y + 2} rx={34} ry={10} fill="none" stroke={tingir("#fff0f3", t)} strokeWidth={5} />
        <path d={`M${x - 34} ${y + 2} L${x + 34} ${y + 2} M${x} ${y - 8} L${x} ${y + 12}`} stroke={tingir("#fff0f3", t)} strokeWidth={4} />
        <ellipse cx={x} cy={y} rx={104} ry={28} fill="none" stroke={C.linha} strokeWidth={4} />
      </g>
    </g>
  );
};
/** luz que entra pela escotilha aberta (emissivo de cenário) */
const LuzEscotilha: React.FC<{ abre: number }> = ({ abre }) => {
  const [x, y] = VILA.escotilha;
  return (
    <g>
      <FeixeLuz x={x} y={y} ang={90} L={820} larg={260} base={92} cor="#fff3c4" op={0.5 * c01(abre)} />
      <ellipse cx={x} cy={VILA.pouso[1] + 6} rx={190} ry={30} fill="#fff3c4" opacity={0.3 * c01(abre)} />
    </g>
  );
};
/** corda de rapel saindo da escotilha até y=`ate` */
const Corda: React.FC<{ a: number; ate: number }> = ({ a, ate }) => {
  const [x, y] = VILA.escotilha;
  const bal = Math.sin(a * 2.1) * 8;
  const d = `M${x} ${y} Q${f1(x + bal * 0.5)} ${f1((y + ate) / 2)} ${f1(x + bal)} ${f1(ate)}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={C.linha} strokeWidth={11} />
      <path d={d} stroke="#ffcf6a" strokeWidth={6} />
      <path d={d} stroke="#c9852a" strokeWidth={6} strokeDasharray="5 9" />
    </g>
  );
};
/** tubulação (canos verticais que somem atrás das casas) — `treme` 0…1 sacode, incha e espirra gotinhas */
const TubosVila: React.FC<{ a: number; treme: number }> = ({ a, treme }) => {
  const t = useTom();
  const cor = tingir("#d9b6e0", t), corS = tingir("#a985b8", t), corB = tingir("#f7eafc", t);
  return (
    <g>
      {[1090, 1880, 3290].map((x0, i) => {
        const dx = treme * 8 * Math.sin(a * 53 + i * 2), x = x0 + dx;
        const inc = treme * (8 + 10 * Math.abs(Math.sin(a * 13 + i)));
        const flanges = [190, 430, 650];
        return (
          <g key={i}>
            <path d={`M${f1(x)} -200 L${f1(x)} ${CALCADA}`} stroke={C.linha} strokeWidth={44} />
            <path d={`M${f1(x)} -200 L${f1(x)} ${CALCADA}`} stroke={corS} strokeWidth={35} />
            <path d={`M${f1(x - 5)} -200 L${f1(x - 5)} ${CALCADA}`} stroke={cor} strokeWidth={22} />
            <path d={`M${f1(x - 10)} -200 L${f1(x - 10)} ${CALCADA}`} stroke={corB} strokeWidth={5} opacity={0.9} />
            <ellipse cx={f1(x)} cy={310} rx={f1(24 + inc)} ry={f1(38 + inc * 0.6)} fill={cor} stroke={C.linha} strokeWidth={4.5} />
            <ellipse cx={f1(x - 10)} cy={296} rx={6} ry={14} fill={corB} opacity={0.8} />
            {flanges.map((yy) => <rect key={yy} x={f1(x - 29)} y={yy - 9} width={58} height={18} rx={6} fill={corS} stroke={C.linha} strokeWidth={4} />)}
            <g transform={`translate(${f1(x + 40)} 540) rotate(${f1(a * treme * 260)})`}>
              <path d="M-26 0 L26 0 M0 -26 L0 26" stroke={C.linha} strokeWidth={6} />
              <circle r={26} fill="none" stroke={C.linha} strokeWidth={11} />
              <circle r={26} fill="none" stroke={tingir("#ff6a5a", t)} strokeWidth={6} />
              <circle r={7} fill={tingir("#ff6a5a", t)} stroke={C.linha} strokeWidth={3} />
            </g>
            <path d={`M${f1(x + 18)} 540 L${f1(x + 40)} 540`} stroke={C.linha} strokeWidth={8} />
            {treme > 0.2 && flanges.map((yy, j) => [0, 1, 2, 3].map((k) => {
              const u = (a * 1.9 + k / 4 + j * 0.3) % 1, lado = k % 2 ? 1 : -1;
              return <circle key={`${j}_${k}`} cx={f1(x + lado * (38 + u * 80))} cy={f1(yy + u * u * 130 - u * 34)} r={6 * (1 - u * 0.4)} fill={C.muco} stroke={C.linha} strokeWidth={2} opacity={c01(treme) * (1 - u)} />;
            }))}
          </g>
        );
      })}
    </g>
  );
};

/* ====================================================================== VILA — ACADEMIA (fachada) */
const AcademiaFachada: React.FC<{ a: number; aberta: number }> = ({ a, aberta }) => {
  const t = useTom();
  const ab = c01(aberta);
  const { x } = VILA.academia;
  const neon = ab * (h01(Math.floor(a * 14), 3) > 0.07 ? 1 : 0.35);
  const hFecha = 170 * (1 - ab);
  return (
    <g transform={`translate(${x} ${CALCADA})`}>
      {/* halter gigante no telhado (anilhas = comprimidos) */}
      <path d="M-120 -290 L-120 -330 M120 -290 L120 -330" stroke={C.linha} strokeWidth={10} />
      <path d="M-200 -332 L200 -332" stroke={C.linha} strokeWidth={20} strokeLinecap="round" />
      <path d="M-200 -332 L200 -332" stroke={tingir(C.metal, t)} strokeWidth={11} strokeLinecap="round" />
      {[-1, 1].map((l) => (
        <g key={l}>
          <circle cx={l * 160} cy={-332} r={56} fill={tingir("#fff6ee", t)} stroke={C.linha} strokeWidth={5} />
          <path d={`M${l * 160 - 40} -332 L${l * 160 + 40} -332`} stroke={tingir("#d9c9c0", t)} strokeWidth={6} />
          <ellipse cx={l * 160 - 18} cy={-352} rx={16} ry={9} fill="#fff" opacity={0.8} />
          <circle cx={l * 104} cy={-332} r={40} fill={tingir("#ff5a4a", t)} stroke={C.linha} strokeWidth={5} />
          <ellipse cx={l * 104 - 12} cy={-346} rx={11} ry={6} fill="#fff" opacity={0.6} />
        </g>
      ))}
      <Massa d={rr(-235, -290, 470, 290, 70)} cor={tingir("#ea8a4f", t)} sombra={tingir("#b8582a", t)} luz={16} brilho={[-160, -230, 40, 20, -10]} corBrilho="#ffd0a8">
        {Array.from({ length: 6 }, (_, r) => Array.from({ length: 8 }, (_, c) => <path key={`${r}_${c}`} d={rr(-232 + c * 60 + (r % 2) * 30, -286 + r * 48, 54, 42, 14)} fill="none" stroke={tingir("#c96a36", t)} strokeWidth={2.5} opacity={0.6} />))}
      </Massa>
      {/* letreiro neon */}
      <path d={rr(-172, -272, 344, 74, 18)} fill={tingir("#2a1430", t)} stroke={C.linha} strokeWidth={5} />
      {neon > 0.05 && <text x={0} y={-218} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={56} fill="none" stroke="#ff7a3c" strokeWidth={12} opacity={neon * 0.8} filter="url(#glowP)">ACADEMIA</text>}
      <text x={0} y={-218} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={56} fill={mistura("#7a5a6a", "#fff6d0", neon)} stroke={mistura("#4a2a3a", "#ff7a3c", neon)} strokeWidth={3} letterSpacing={3}>ACADEMIA</text>
      {/* porta de aço de enrolar */}
      <path d={rr(-112, -176, 224, 176, 10)} fill={mistura("#2a1424", "#ffd88a", ab * 0.9)} stroke={C.linha} strokeWidth={5} />
      {ab > 0.05 && (
        <g opacity={ab}>
          <path d="M-80 -20 L-80 -110 M-30 -20 L-30 -110 M-80 -80 L-30 -80" stroke={C.linha} strokeWidth={6} />
          {[-80, -30].map((xx) => <circle key={xx} cx={xx} cy={-80} r={14} fill="#ff5a4a" stroke={C.linha} strokeWidth={3} />)}
          <path d="M30 -30 L90 -30" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
          <circle cx={30} cy={-30} r={14} fill="#fff6ee" stroke={C.linha} strokeWidth={3} />
          <circle cx={90} cy={-30} r={14} fill="#fff6ee" stroke={C.linha} strokeWidth={3} />
        </g>
      )}
      {hFecha > 1 && (
        <g>
          <path d={rr(-108, -172, 216, hFecha, 4)} fill={tingir("#c3ccd6", t)} stroke={C.linha} strokeWidth={4} />
          {Array.from({ length: Math.floor(hFecha / 14) }, (_, i) => <path key={i} d={`M-104 ${-172 + 14 * (i + 1)} L104 ${-172 + 14 * (i + 1)}`} stroke={tingir("#8b97a6", t)} strokeWidth={3} />)}
          <rect x={-26} y={-172 + hFecha - 14} width={52} height={10} rx={4} fill={tingir("#6b7686", t)} stroke={C.linha} strokeWidth={2.5} />
          {ab < 0.5 && (
            <g transform="translate(-6 -110) rotate(-4)" opacity={1 - ab * 2}>
              <rect x={-56} y={-20} width={112} height={40} fill={tingir("#fffbe8", t)} stroke={C.linha} strokeWidth={3} />
              <path d="M-62 -24 L-40 -14 M62 -24 L40 -14" stroke={tingir("#f0d890", t)} strokeWidth={9} />
              <text x={0} y={9} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill={tingir("#e2332f", t)}>FECHADO</text>
            </g>
          )}
        </g>
      )}
      <path d={rr(-120, -184, 240, 14, 5)} fill={tingir("#6b7686", t)} stroke={C.linha} strokeWidth={4} />
      {[-1, 1].map((l) => {
        const [cj, luz] = corJanela(t, a, 30 + l);
        return (
          <g key={l}>
            {luz > 0.05 && <Halo x={l * 175} y={-120} r={44} cor={cj} op={luz * 0.5} />}
            <path d={rr(l * 175 - 34, -156, 68, 72, 12)} fill={cj} stroke={C.linha} strokeWidth={4} />
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M${l * 175 - 30} ${-142 + k * 16} L${l * 175 + 30} ${-142 + k * 16}`} stroke={C.linha} strokeWidth={2.5} opacity={0.6} />)}
          </g>
        );
      })}
    </g>
  );
};

/* ====================================================================== VILA — ESTADOS */
const BANDEIRAS_POS: Pt[] = [[180, 862], [420, 930], [700, 880], [1090, 1000], [1310, 872], [1560, 962], [1830, 882], [2100, 1020], [2330, 900], [2620, 965], [2900, 872], [3180, 1002], [3480, 892], [3760, 962]];
/** bandeirinhas brancas fincadas na estrada; prog 0…1 = quantas já foram fincadas (em ordem de x) */
const BandeirasBrancas: React.FC<{ a: number; prog: number }> = ({ a, prog }) => {
  if (prog <= 0) return null;
  const n = BANDEIRAS_POS.length;
  return (
    <g>
      {BANDEIRAS_POS.map(([x, y], i) => {
        const q = c01(prog * n - i);
        if (q <= 0) return null;
        const s = (0.55 + ((y - 860) / 160) * 0.55) * (q < 1 ? Math.min(1, q * 2) * (1 + 0.3 * Math.sin(q * Math.PI)) : 1);
        const pts = Array.from({ length: 7 }, (_, k) => { const u = k / 6; return [u * 70, Math.sin(u * 4 - a * 7 + i) * 6 * u] as Pt; });
        const topo = pts.map((p) => `${f1(p[0])} ${f1(p[1] - 130)}`), baixo = pts.slice().reverse().map((p) => `${f1(p[0])} ${f1(p[1] - 82)}`);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${Math.round(s * 100) / 100})`}>
            <ellipse cx={0} cy={3} rx={18} ry={5} fill="#3a0d1f" opacity={0.25} />
            <path d="M0 0 L0 -136" stroke={C.linha} strokeWidth={10} strokeLinecap="round" />
            <path d="M0 0 L0 -136" stroke="#c98a52" strokeWidth={5} strokeLinecap="round" />
            <path d={`M${topo.join(" L")} L${baixo.join(" L")} Z`} fill="#fffdf8" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
            <circle cx={0} cy={-138} r={6} fill="#ffd45c" stroke={C.linha} strokeWidth={2.5} />
          </g>
        );
      })}
    </g>
  );
};

/** VAZIO: poeira e vento + bola de feno de muco rolando */
const VazioVila: React.FC<{ a: number; px: number; feno?: number }> = ({ a, px, feno }) => {
  const t = useTom();
  const v = t.vazio;
  if (v < 0.01) return null;
  const fx = feno ?? px - 300 + ((a * 320) % 2700);
  const pulo = Math.abs(Math.sin(a * 5)) * 34;
  return (
    <g opacity={v}>
      {Array.from({ length: 22 }, (_, i) => {
        const u = (h01(i, 91) + a * hE(i, 92, 0.25, 0.5)) % 1;
        const x = px - 200 + u * 2400, y = hE(i, 93, 250, 1050) + Math.sin(a * 2 + i) * 20;
        return <path key={i} d={`M${f1(x)} ${f1(y)} q40 -10 80 0 q30 8 54 -4`} stroke="#fff6ea" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45 * Math.sin(u * Math.PI)} />;
      })}
      {Array.from({ length: 40 }, (_, i) => {
        const u = (h01(i, 94) + a * hE(i, 95, 0.3, 0.7)) % 1;
        return <circle key={"p" + i} cx={f1(px - 200 + u * 2400)} cy={f1(hE(i, 96, 300, 1060) + Math.sin(a * 3 + i) * 14)} r={hE(i, 97, 2.5, 6)} fill="#f1dfd6" opacity={0.75 * Math.sin(u * Math.PI)} />;
      })}
      <g transform={`translate(${f1(fx)} ${f1(948 - pulo)}) rotate(${f1(a * 320)})`}>
        <ellipse cx={0} cy={44 + pulo} rx={40} ry={8} fill="#3a0d1f" opacity={0.2} />
        <circle r={44} fill="#cfe3d8" fillOpacity={0.3} />
        {Array.from({ length: 7 }, (_, i) => {
          const pts = Array.from({ length: 9 }, (_, k) => { const g = k * 1.7 + i * 2.3, r = hE(i * 9 + k, 98, 14, 46); return [Math.cos(g) * r, Math.sin(g) * r] as Pt; });
          const d = curvaPor(pts, true, 1.2);
          return <g key={i}><path d={d} fill="none" stroke={C.linha} strokeWidth={4.5} strokeLinejoin="round" /><path d={d} fill="none" stroke={i % 2 ? "#b9d9c8" : "#e8f2c0"} strokeWidth={2} strokeLinejoin="round" /></g>;
        })}
        <circle cx={-14} cy={-16} r={7} fill="#fff" opacity={0.6} />
      </g>
    </g>
  );
};

/** FESTA: holofotes varrendo, faixas "FESTA", globo de discoteca, manchas de luz no chão */
const GloboDisco: React.FC<{ a: number; x: number; desce: number }> = ({ a, x, desce }) => {
  const id = useUid("gd");
  const k = c01(desce), y = lerp(-200, 330, 1 - Math.pow(1 - k, 3)) + Math.sin(a * 2) * 4 * k, r = 80;
  const azulejos: React.ReactNode[] = [];
  for (let j = -4; j <= 4; j++) {
    const fi = (j / 4.6) * (Math.PI / 2), yy = y + Math.sin(fi) * r, w = Math.cos(fi) * r;
    for (let q = 0; q < 12; q++) {
      const th = (q / 12) * Math.PI * 2 + a * 1.3, c = Math.cos(th);
      if (c < 0.05) continue;
      const xx = x + Math.sin(th) * w, br = h01(q * 17 + j * 5 + Math.floor(a * 6), 99);
      const cor = br > 0.86 ? "#ffffff" : br > 0.7 ? FESTA_CORES[(q + j + 6) % 6] : mistura("#8a98b8", "#e8eef8", br);
      azulejos.push(<rect key={`${j}_${q}`} x={f1(xx - 7 * c)} y={f1(yy - 6)} width={f1(14 * c)} height={12} fill={cor} stroke="#55607a" strokeWidth={1.2} />);
    }
  }
  return (
    <g>
      <path d={`M${x} -220 L${x} ${f1(y - r)}`} stroke={C.linha} strokeWidth={7} />
      <path d={`M${x} -220 L${x} ${f1(y - r)}`} stroke="#c9d3de" strokeWidth={3} />
      <Halo x={x} y={y} r={r * 1.4} cor="#e6d0ff" op={0.5} />
      <clipPath id={id}><circle cx={x} cy={f1(y)} r={r} /></clipPath>
      <circle cx={x} cy={f1(y)} r={r} fill="#6a7694" />
      <g clipPath={`url(#${id})`}>
        {azulejos}
        <circle cx={x + 30} cy={f1(y + 30)} r={r} fill="#1a0a30" opacity={0.35} transform={`translate(${r * 0.35} ${r * 0.35})`} />
        <ellipse cx={x - 30} cy={f1(y - 34)} rx={24} ry={14} fill="#fff" opacity={0.6} transform={`rotate(-30 ${x - 30} ${f1(y - 34)})`} />
      </g>
      <circle cx={x} cy={f1(y)} r={r} fill="none" stroke={C.linha} strokeWidth={5} />
      <rect x={x - 14} y={f1(y - r - 14)} width={28} height={18} rx={4} fill="#c9d3de" stroke={C.linha} strokeWidth={3.5} />
      {[0, 1, 2, 3].map((i) => {
        const u = (a * 1.7 + i * 0.27) % 1, g = i * 1.9 + 0.4, R = r * 1.35;
        const sx = x + Math.cos(g) * R, sy = y + Math.sin(g) * R, sc = Math.sin(u * Math.PI) * 16;
        return <path key={i} d={`M${f1(sx)} ${f1(sy - sc)} Q${f1(sx)} ${f1(sy)} ${f1(sx + sc)} ${f1(sy)} Q${f1(sx)} ${f1(sy)} ${f1(sx)} ${f1(sy + sc)} Q${f1(sx)} ${f1(sy)} ${f1(sx - sc)} ${f1(sy)} Q${f1(sx)} ${f1(sy)} ${f1(sx)} ${f1(sy - sc)} Z`} fill="#fff" stroke={C.linha} strokeWidth={2} />;
      })}
    </g>
  );
};
const FestaVila: React.FC<{ a: number; px: number; globo: number; globoX?: number }> = ({ a, px, globo, globoX }) => {
  const t = useTom();
  const f = t.festa;
  if (f < 0.01) return null;
  const gx = globoX ?? px + 960;
  return (
    <g opacity={f}>
      {/* manchas de luz andando no chão */}
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={"m" + i} cx={f1(px + 960 + Math.sin(a * 0.8 + i * 1.3) * 900)} cy={900 + (i % 3) * 55} rx={170} ry={32} fill={FESTA_CORES[i]} opacity={0.3} style={{ mixBlendMode: "screen" }} />
      ))}
      {/* reflexos do globo espalhados */}
      {globo > 0.05 && Array.from({ length: 34 }, (_, i) => {
        const x = px - 200 + ((h01(i, 101) * 2400 + a * 140 * (i % 2 ? 1 : -1)) % 2400 + 2400) % 2400, y = hE(i, 102, 160, 1000) + Math.sin(a + i) * 16;
        return <ellipse key={"r" + i} cx={f1(x)} cy={f1(y)} rx={8} ry={5} fill={FESTA_CORES[i % 6]} opacity={0.85 * c01(globo)} />;
      })}
      {/* holofotes */}
      {[260, 1000, 1800, 2600, 3400].map((x, i) => {
        const ang = -90 + Math.sin(a * 1.1 + i * 1.7) * 34;
        return (
          <g key={"h" + i}>
            <FeixeLuz x={x} y={850} ang={ang} L={1050} larg={170} cor={FESTA_CORES[i % 6]} op={0.45} />
            <g transform={`translate(${x} 858) rotate(${f1(ang + 90)})`}>
              <path d={rr(-22, -24, 44, 36, 8)} fill="#2a2234" stroke={C.linha} strokeWidth={4} />
              <ellipse cx={0} cy={-24} rx={18} ry={6} fill={FESTA_CORES[i % 6]} stroke={C.linha} strokeWidth={3} />
            </g>
          </g>
        );
      })}
      {/* faixas FESTA entre os postes */}
      {POSTES_VILA.slice(0, -1).map((x1, i) => {
        const x2 = POSTES_VILA[i + 1];
        const A: Pt = [x1 + 52, CALCADA - 326], B: Pt = [x2 + 52, CALCADA - 326];
        const pt = (u: number): Pt => [lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(u * Math.PI) * 70];
        const d = Array.from({ length: 15 }, (_, k) => { const p = pt(k / 14); return `${k ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`; }).join(" ");
        const [mx, my] = pt(0.5);
        const rosa = i % 2 === 0;
        return (
          <g key={"f" + i}>
            <path d={d} fill="none" stroke={C.linha} strokeWidth={3} />
            {Array.from({ length: 16 }, (_, k) => {
              const u = (k + 0.5) / 16;
              if (Math.abs(u - 0.5) < 0.13) return null;
              const [x, y] = pt(u);
              return <path key={k} d="M-15 0 L15 0 L0 28 Z" transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(Math.sin(a * 3 + k) * 6)})`} fill={FESTA_CORES[(k + i) % 6]} stroke={C.linha} strokeWidth={2.5} strokeLinejoin="round" />;
            })}
            <g transform={`translate(${f1(mx)} ${f1(my)}) rotate(${f1(Math.sin(a * 1.6 + i) * 3)})`}>
              <path d="M-150 0 L150 0 L150 84 L125 74 L100 84 L75 74 L50 84 L25 74 L0 84 L-25 74 L-50 84 L-75 74 L-100 84 L-125 74 L-150 84 Z" fill={rosa ? "#ff4fa3" : "#ffd84f"} stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
              <path d="M-150 10 L150 10" stroke="#fff" strokeWidth={4} opacity={0.5} />
              <text x={0} y={60} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={54} fill={rosa ? "#ffe94f" : "#ff3d8b"} stroke={C.linha} strokeWidth={6} paintOrder="stroke" letterSpacing={4}>FESTA</text>
            </g>
          </g>
        );
      })}
      {globo > 0.001 && <GloboDisco a={a} x={gx} desce={globo} />}
    </g>
  );
};

/** ALERTA: luz vermelha pulsando, giroflex nos postes, placas penduradas */
const PlacaSaida: React.FC<{ x: number; y: number; a: number; seed: number }> = ({ x, y, a, seed }) => (
  <g transform={`translate(${x} ${f1(y)}) rotate(${f1(Math.sin(a * 2.5 + seed) * 3)})`}>
    <path d="M-150 -150 L-150 -62 M150 -150 L150 -62" stroke={C.linha} strokeWidth={6} strokeDasharray="10 6" />
    <Halo x={0} y={0} r={190} cor="#3dff8a" op={0.35} />
    <path d={rr(-240, -62, 480, 124, 18)} fill="#16b35a" stroke={C.linha} strokeWidth={6} />
    <path d={rr(-226, -48, 140, 96, 10)} fill="#fff" stroke={C.linha} strokeWidth={3} />
    <g transform="translate(-188 10) scale(0.8)"><Correndo cor="#16b35a" /></g>
    <path d="M-148 0 L-128 0 M-136 -8 L-128 0 L-136 8" stroke="#16b35a" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(-108 6) scale(0.42)"><IconePrivada cor="#16b35a" linha="#16b35a" sw={6} /></g>
    <text x={70} y={-6} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={34} fill="#fff">SAÍDA DE</text>
    <text x={70} y={34} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={34} fill="#fff">EMERGÊNCIA</text>
    <ellipse cx={-180} cy={-40} rx={30} ry={6} fill="#fff" opacity={0.3} />
  </g>
);
const PlacaDiarreia: React.FC<{ x: number; y: number; a: number; seed: number }> = ({ x, y, a, seed }) => {
  const id = useUid("pd");
  const on = Math.sin(a * 10) > 0;
  return (
    <g transform={`translate(${x} ${f1(y)}) rotate(${f1(Math.sin(a * 2.2 + seed) * 4)})`}>
      <path d="M-140 -170 L-140 -96 M140 -170 L140 -96" stroke={C.linha} strokeWidth={6} strokeDasharray="10 6" />
      <defs>
        <pattern id={id} width={40} height={40} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={40} height={40} fill="#ffd21f" /><rect width={20} height={40} fill="#2a1420" />
        </pattern>
      </defs>
      <path d={rr(-200, -100, 400, 200, 22)} fill={`url(#${id})`} stroke={C.linha} strokeWidth={6} />
      <path d={rr(-182, -82, 364, 164, 14)} fill="#ffd21f" stroke={C.linha} strokeWidth={4} />
      <text x={-50} y={-22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={C.linha}>ALERTA:</text>
      <text x={-50} y={46} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={56} fill="#e8221a" stroke={C.linha} strokeWidth={3} paintOrder="stroke">DIARREIA</text>
      <g transform="translate(118 10) scale(0.9)"><IconePrivada cor="#fff" /></g>
      <path d="M156 -40 q10 -12 0 -24 M168 -30 q14 -16 0 -34" stroke={C.linha} strokeWidth={4} fill="none" strokeLinecap="round" />
      {[-1, 1].map((l) => (
        <g key={l}>
          {(l > 0 ? on : !on) && <Halo x={l * 186} y={-104} r={30} cor="#ff2a2a" op={0.9} />}
          <circle cx={l * 186} cy={-104} r={15} fill={(l > 0 ? on : !on) ? "#ff3a3a" : "#7a1a1a"} stroke={C.linha} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};
const AlertaVila: React.FC<{ a: number; px: number; placa: boolean }> = ({ a, px, placa }) => {
  const t = useTom();
  const v = t.alerta;
  if (v < 0.01) return null;
  const pulso = 0.5 + 0.5 * Math.sin(a * 8);
  const cai = (1 - v) * -280;
  return (
    <g>
      <rect x={px - 400} y={-300} width={2720} height={1700} fill="#ff1e3c" opacity={(0.08 + 0.14 * pulso) * v} />
      <g opacity={v}>
        {POSTES_VILA.map((x, i) => {
          const gx = x + 6, gy = CALCADA - 346, th = a * 400 + i * 50;
          return (
            <g key={i}>
              <FeixeLuz x={gx} y={gy} ang={th} L={640} larg={95} base={8} cor="#ff2a2a" op={0.55} />
              <FeixeLuz x={gx} y={gy} ang={th + 180} L={640} larg={95} base={8} cor="#ff2a2a" op={0.55} />
              <Halo x={gx} y={gy} r={34} cor="#ff3030" op={0.6 + 0.4 * pulso} />
              <path d={`M${gx - 18} ${gy + 8} L${gx - 18} ${gy - 4} A18 18 0 0 1 ${gx + 18} ${gy - 4} L${gx + 18} ${gy + 8} Z`} fill={mistura("#ff3a3a", "#ffb0a0", pulso)} stroke={C.linha} strokeWidth={4} />
              <rect x={gx - 22} y={gy + 6} width={44} height={9} rx={3} fill="#3a3640" stroke={C.linha} strokeWidth={3} />
            </g>
          );
        })}
        <PlacaSaida x={1450} y={330 + cai} a={a} seed={1} />
        <PlacaSaida x={3020} y={330 + cai} a={a} seed={2} />
        {placa && <PlacaDiarreia x={640} y={350 + cai} a={a} seed={3} />}
        {placa && <PlacaDiarreia x={2330} y={350 + cai} a={a} seed={4} />}
      </g>
    </g>
  );
};

/** ALERTA: onda azul atravessando a rua (gag, sem nojeira) com patinho de borracha surfando */
const OndaVila: React.FC<{ a: number; px: number; onda: number }> = ({ a, px, onda }) => {
  if (onda <= 0 || onda >= 1) return null;
  const fr = lerp(px - 150, px + 1920 + 1900, onda), L = 1500, tras = fr - L;
  const nivel = (x: number) => {
    const rampa = c01((x - (tras - 300)) / 500), crista = Math.exp(-(((fr - x) / 220) ** 2));
    return lerp(1260, 868, rampa) + Math.sin(x * 0.012 + a * 5) * 12 * rampa + Math.sin(x * 0.031 - a * 3) * 5 - crista * 110;
  };
  const pts: Pt[] = [];
  for (let x = tras - 320; x <= fr; x += 28) pts.push([x, nivel(x)]);
  const top = pts.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join(" ");
  const yc = nivel(fr);
  const d = `${top} C${f1(fr + 70)} ${f1(yc - 20)} ${f1(fr + 120)} ${f1(yc + 50)} ${f1(fr + 60)} ${f1(yc + 70)} C${f1(fr + 40)} ${f1(yc + 60)} ${f1(fr + 30)} ${f1(yc + 40)} ${f1(fr + 50)} ${f1(yc + 34)} L${f1(fr + 150)} 1300 L${f1(tras - 320)} 1300 Z`;
  const pato = fr - 180, py = nivel(pato) - 4 + Math.sin(a * 6) * 4;
  return (
    <g>
      <path d={d} fill="#79c4ee" stroke={C.linha} strokeWidth={6} strokeLinejoin="round" />
      <path d={pts.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1] + 26)}`).join(" ")} stroke="#b8e6ff" strokeWidth={16} fill="none" opacity={0.8} />
      {pts.filter((_, i) => i % 3 === 0).map((p, i) => <circle key={i} cx={f1(p[0])} cy={f1(p[1] + 2)} r={hE(i, 111, 8, 15)} fill="#fff" stroke={C.linha} strokeWidth={2.5} />)}
      {Array.from({ length: 14 }, (_, i) => {
        const u = (a * 0.8 + h01(i, 112)) % 1, x = tras + h01(i, 113) * L, y = lerp(1220, nivel(x) + 40, u);
        return <circle key={"b" + i} cx={f1(x)} cy={f1(y)} r={hE(i, 114, 4, 9)} fill="none" stroke="#fff" strokeWidth={2.5} opacity={1 - u} />;
      })}
      {Array.from({ length: 8 }, (_, i) => {
        const u = (a * 1.6 + i / 8) % 1;
        return <circle key={"g" + i} cx={f1(fr + 60 + u * 140 + i * 6)} cy={f1(yc + 10 - Math.sin(u * Math.PI) * 90 + u * 40)} r={7} fill="#bfe8ff" stroke={C.linha} strokeWidth={2} opacity={1 - u} />;
      })}
      <g transform={`translate(${f1(pato)} ${f1(py)}) rotate(${f1(Math.sin(a * 5) * 10)})`}>
        <path d="M-34 -6 C-34 -34 30 -34 34 -12 C44 -16 46 -4 38 2 C30 18 -30 18 -34 -6 Z" fill="#ffd21f" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={14} cy={-34} r={18} fill="#ffd21f" stroke={C.linha} strokeWidth={4} />
        <path d="M30 -34 L46 -30 L30 -26 Z" fill="#ff8a2a" stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={20} cy={-38} r={3.5} fill={C.linha} />
        <ellipse cx={-14} cy={-10} rx={12} ry={6} fill="#fff" opacity={0.5} />
      </g>
    </g>
  );
};

/** primeiro plano: pontas de vilosidade escuras perto da lente (camada ×−0,4) */
const FrenteVila: React.FC<{ a: number }> = ({ a }) => {
  const t = useTom();
  const pos = [{ x: -90, w: 280, h: 150 }, { x: 2000, w: 300, h: 120 }, { x: 2950, w: 240, h: 95 }, { x: 4150, w: 300, h: 140 }, { x: 5050, w: 280, h: 110 }];
  return (
    <g>
      {pos.map((p, i) => {
        const bal = Math.sin(a * 0.9 + i) * 6;
        return (
          <g key={i}>
            <Massa d={dedo(p.x + bal, p.w, 1080 - p.h, 1420)} cor={tingir("#93304e", t)} sombra={tingir("#651832", t)} luz={22} brilho={[p.x - p.w * 0.2, 1080 - p.h + 70, 26, 60, -10]} corBrilho="#e88aa3" opBrilho={0.4} sw={7}>
              {[0, 1, 2].map((k) => <circle key={k} cx={f1(p.x + hE(i * 3 + k, 121, -p.w * 0.3, p.w * 0.3))} cy={f1(1080 - p.h + 90 + k * 60)} r={14} fill={tingir("#7a2440", t)} />)}
            </Massa>
            <path d={`M${f1(p.x + p.w * 0.12)} ${f1(1080 - p.h + 30)} Q${f1(p.x + p.w * 0.3)} ${f1(1080 - p.h + 90)} ${f1(p.x + p.w * 0.22)} ${f1(1080 - p.h + 170)}`} stroke={C.mucoB} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

/* ====================================================================== VILA FLORA — componente */
export type VilaProps = {
  a: number;
  estado?: EstadoVila; de?: EstadoVila; para?: EstadoVila; k?: number;
  /** quanto a câmera andou em x (cam.x − 960) — move as camadas de fundo para a paralaxe */
  px?: number;
  /** vazio: bandeirinhas brancas fincadas 0…1 (true = todas) */
  bandeiras?: number | boolean;
  /** vazio: x (mundo) da bola de feno de muco; padrão = rola sozinha pela tela */
  feno?: number;
  /** festa: globo de discoteca descendo 0…1; globoX padrão = centro da tela */
  globo?: number; globoX?: number;
  /** alerta: tubulação treme 0…1; onda passa 0…1 */
  treme?: number; onda?: number; placaAlerta?: boolean;
  /** escotilha do teto abrindo 0…1 e ponta da corda de rapel (y no mundo; 0 = sem corda) */
  escotilha?: number; corda?: number;
  /** academia aberta/acesa 0…1 (padrão = acende na festa e no alerta) */
  academia?: number;
  /** primeiro plano de vilosidades (padrão true) */
  frente?: boolean;
  /** texto da faixa do dirigível no estado vida ("POP.: …"); vazio mostra "POP.: 0" */
  populacao?: string;
  /** desenha o mundo inteiro (sem recorte pela câmera) — só para folhas/panorama */
  tudo?: boolean;
  naRua?: React.ReactNode; naFrente?: React.ReactNode;
};
export const VilaFlora: React.FC<VilaProps> = ({
  a, estado = "vida", de, para, k = 0, px = 0, bandeiras = 0, feno, globo = 1, globoX, treme = 0, onda = 0, placaAlerta = true,
  escotilha = 0, corda = 0, academia, frente = true, populacao = "38 TRILHÕES", tudo = false, naRua, naFrente,
}) => {
  const t = pesosVila(estado, de, para, k);
  const vis: [number, number] = tudo ? [-400, 4400] : [px - 340, px + 2260];
  const band = typeof bandeiras === "boolean" ? (bandeiras ? 1 : 0) : bandeiras;
  const acad = academia ?? Math.max(t.festa, t.alerta);
  const PX = VILA.paralaxe;
  return (
    <TomCtx.Provider value={t}>
      <g>
        <g transform={`translate(${f1(px * PX.ceu)} 0)`}><CeuVila a={a} largo={tudo} /></g>
        <g transform={`translate(${f1(px * PX.longe)} 0)`}><DedosLonge a={a} /></g>
        <g transform={`translate(${f1(px * PX.meio)} 0)`}><DedosMeio a={a} /></g>
        <g transform={`translate(${f1(px * PX.colinas)} 0)`}><ColinasVila a={a} populacao={populacao} /></g>
        <TubosVila a={a} treme={treme} />
        <TetoVila a={a} escotilha={escotilha} />
        <EstradaVila vis={vis} />
        {CASAS_VILA.map((c, i) => <g key={i} transform={`translate(${c.x} ${CALCADA})`}><CasinhaFlora tipo={c.tipo} cor={c.cor} a={a} seed={i * 3 + 2} /></g>)}
        <AcademiaFachada a={a} aberta={acad} />
        {VARAIS_VILA.map(([i, j], n) => {
          const A = CASAS_VILA[i], B = CASAS_VILA[j];
          const ga = CASA_TIPO[A.tipo].d, gb = CASA_TIPO[B.tipo].e;
          return <Varal key={n} de={[A.x + ga[0], CALCADA + ga[1]]} ate={[B.x + gb[0], CALCADA + gb[1]]} a={a} seed={n * 2 + 1} />;
        })}
        {POSTES_VILA.map((x, i) => <Poste key={i} x={x} a={a} seed={i} />)}
        <PocasVila a={a} />
        <BandeirasBrancas a={a} prog={band} />
        <FestaVila a={a} px={px} globo={globo} globoX={globoX} />
        <AlertaVila a={a} px={px} placa={placaAlerta} />
        <VazioVila a={a} px={px} feno={feno} />
        {escotilha > 0.01 && <LuzEscotilha abre={escotilha} />}
        {corda > VILA.escotilha[1] && <Corda a={a} ate={corda} />}
        {naRua}
        <OndaVila a={a} px={px} onda={onda} />
        {frente && <g transform={`translate(${f1(px * PX.frente)} 0)`}><FrenteVila a={a} /></g>}
        {naFrente}
      </g>
    </TomCtx.Provider>
  );
};

/* ====================================================================== ACADEMIA FLORA (interior) */
export const ACAD = {
  area: { x0: -240, x1: 2160, y0: -160, y1: 1240 },
  /** parede encontra o piso */
  chao: 800,
  /** tablado de levantamento (onde o Bombadão treina) */
  tablado: { yFundo: 852, yFrente: 1062, x0Fundo: 590, x1Fundo: 1130, x0Frente: 470, x1Frente: 1250 },
  bombadao: { x: 860, y: 960, s: 1.1 },
  /** banco de supino: assento (topo do estofado) e pés de quem senta; barra no suporte */
  banco: { x: 1565, assento: 738, pes: [1565, 900] as Pt },
  barra: { y: 548, x0: 1280, x1: 1850 },
  espelho: { x0: 260, x1: 1040, y0: 236, y1: 776 },
  neon: { x: 650, y: 150 },
  /** lugar extra (treinador/apito) */
  lado: { x: 1300, y: 1000, s: 1 },
};
const Comprimido: React.FC<{ x: number; y: number; r: number; cor?: string; texto?: string }> = ({ x, y, r, cor = "#fff6ee", texto }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={mistura(cor, "#b8a8b0", 0.35)} stroke={C.linha} strokeWidth={5} />
    <circle cx={x - r * 0.06} cy={y - r * 0.06} r={r * 0.86} fill={cor} />
    <path d={`M${x - r * 0.62} ${y} L${x + r * 0.62} ${y}`} stroke={mistura(cor, "#8a7a80", 0.4)} strokeWidth={r * 0.1} strokeLinecap="round" />
    {texto && <text x={x} y={y + r * 0.45} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={r * 0.3} fill={mistura(cor, "#6a5a60", 0.6)}>{texto}</text>}
    <ellipse cx={x - r * 0.38} cy={y - r * 0.42} rx={r * 0.24} ry={r * 0.12} fill="#fff" opacity={0.8} transform={`rotate(-30 ${x - r * 0.38} ${y - r * 0.42})`} />
  </g>
);
/** halter em forma de cápsula (vermelho/branco) — origem no centro */
const HalterCapsula: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#ff5a4a" }) => (
  <g transform={`scale(${s})`}>
    <path d="M-30 0 L30 0" stroke={C.linha} strokeWidth={14} strokeLinecap="round" />
    <path d="M-30 0 L30 0" stroke={C.metal} strokeWidth={7} strokeLinecap="round" />
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${l * 44} 0)`}>
        <Massa d="M-17 -16 A17 17 0 0 1 17 -16 L17 16 A17 17 0 0 1 -17 16 Z" cor={l < 0 ? cor : "#fff6ee"} sombra={l < 0 ? mistura(cor, C.linha, 0.3) : "#d9c9c0"} luz={5} brilho={[-6, -18, 5, 9, 0]} sw={4} />
      </g>
    ))}
  </g>
);
export const AcademiaFlora: React.FC<{ a: number; neon?: number; pulso?: number; noEspelho?: React.ReactNode; naCena?: React.ReactNode; naFrente?: React.ReactNode }> = ({ a, neon = 1, pulso = 0, noEspelho, naCena, naFrente }) => {
  const idE = useUid("esp"), idP = useUid("pis");
  const E = ACAD.espelho, T = ACAD.tablado;
  const flick = (s: number) => neon * (h01(Math.floor(a * 13), s) > 0.08 ? 1 : 0.3);
  const n1 = flick(3), n2 = flick(9);
  const vp: Pt = [900, 330];
  const xAt = (xb: number, y: number) => vp[0] + (xb - vp[0]) * ((y - vp[1]) / (1240 - vp[1]));
  return (
    <g>
      {/* parede: vilosidades-colunas em ameixa escura */}
      <rect x={-260} y={-200} width={2440} height={1100} fill="#4a1a3c" />
      {Array.from({ length: 11 }, (_, i) => {
        const x = -200 + i * 240;
        return (
          <Massa key={i} d={`M${x - 70} 820 L${x - 70} 40 Q${x - 70} -30 ${x} -30 Q${x + 70} -30 ${x + 70} 40 L${x + 70} 820 Z`} cor="#7a2c5a" sombra="#5a1e44" luz={14} brilho={[x - 34, 120, 12, 120, 0]} corBrilho="#c06a98" opBrilho={0.35} sw={4}>
            {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={x + hE(i * 6 + k, 131, -40, 40)} cy={120 + k * 110} r={9} fill="#6a2450" />)}
          </Massa>
        );
      })}
      <rect x={-260} y={-200} width={2440} height={260} fill="#2e0f28" />
      <path d="M-260 60 L2180 60" stroke={C.linha} strokeWidth={6} />
      {/* trilho de luminárias */}
      {[420, 960, 1560].map((x, i) => (
        <g key={i}>
          <path d={`M${x} 60 L${x} 120`} stroke={C.linha} strokeWidth={5} />
          <FeixeLuz x={x} y={150} ang={90} L={760} larg={260} base={50} cor="#ffd9a0" op={0.22 + 0.2 * pulso} />
          <path d={`M${x - 56} 156 L${x - 36} 116 L${x + 36} 116 L${x + 56} 156 Z`} fill="#3a3640" stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
          <Halo x={x} y={156} r={40} cor="#ffe2a8" op={0.8} />
          <ellipse cx={x} cy={156} rx={50} ry={10} fill="#fff4d0" stroke={C.linha} strokeWidth={3} />
        </g>
      ))}
      {/* neon NO PAIN NO GAIN */}
      <path d={rr(290, 86, 720, 128, 22)} fill="#1e0a1c" stroke={C.linha} strokeWidth={6} />
      {[310, 990].map((x) => [106, 194].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#8a8a9a" stroke={C.linha} strokeWidth={2} />))}
      <g fontFamily={FONTE.titulo} fontSize={78} textAnchor="middle" letterSpacing={3}>
        <text x={490} y={178} fill="none" stroke="#ff4fd8" strokeWidth={16} opacity={0.8 * n1} filter="url(#glowP)">NO PAIN</text>
        <text x={490} y={178} fill={mistura("#5a3050", "#ffe6fb", n1)} stroke={mistura("#5a3050", "#ff4fd8", n1)} strokeWidth={4}>NO PAIN</text>
        <text x={820} y={178} fill="none" stroke="#ffe94f" strokeWidth={16} opacity={0.8 * n2} filter="url(#glowP)">NO GAIN</text>
        <text x={820} y={178} fill={mistura("#5a5030", "#fffbe0", n2)} stroke={mistura("#5a5030", "#ffd21f", n2)} strokeWidth={4}>NO GAIN</text>
      </g>
      {/* espelho */}
      <path d={rr(E.x0 - 22, E.y0 - 22, E.x1 - E.x0 + 44, E.y1 - E.y0 + 44, 20)} fill="#c9d3de" stroke={C.linha} strokeWidth={6} />
      <path d={rr(E.x0 - 22, E.y0 - 22, E.x1 - E.x0 + 44, E.y1 - E.y0 + 44, 20)} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} transform="translate(-3 -3)" />
      <clipPath id={idE}><rect x={E.x0} y={E.y0} width={E.x1 - E.x0} height={E.y1 - E.y0} rx={8} /></clipPath>
      <rect x={E.x0} y={E.y0} width={E.x1 - E.x0} height={E.y1 - E.y0} rx={8} fill="#a9cfe0" stroke={C.linha} strokeWidth={4} />
      <g clipPath={`url(#${idE})`}>
        <rect x={E.x0} y={E.y0} width={E.x1 - E.x0} height={90} fill="#ff4fd8" opacity={0.18 * n1} />
        <rect x={E.x0} y={E.y1 - 160} width={E.x1 - E.x0} height={160} fill="#7f9fb4" opacity={0.6} />
        {noEspelho && <g opacity={0.8}>{noEspelho}</g>}
        {[[E.x0 + 80, 220], [E.x0 + 180, 70], [E.x0 + 520, 160]].map(([x, w], i) => <path key={i} d={`M${x} ${E.y1} L${x + 300} ${E.y0} L${x + 300 + w} ${E.y0} L${x + w} ${E.y1} Z`} fill="#fff" opacity={0.18} />)}
      </g>
      <rect x={E.x0} y={E.y0} width={E.x1 - E.x0} height={E.y1 - E.y0} rx={8} fill="none" stroke={C.linha} strokeWidth={4} />
      {/* saco de pancada em forma de cápsula (balança) */}
      <g transform={`translate(110 60) rotate(${f1(Math.sin(a * 1.4) * 3)})`}>
        <path d="M0 0 L0 170 M-20 170 L0 150 L20 170" stroke={C.linha} strokeWidth={6} fill="none" />
        <Massa d="M-62 230 A62 62 0 0 1 62 230 L62 360 L-62 360 Z" cor="#ff5a4a" sombra="#b8302a" luz={14} brilho={[-26, 220, 14, 34, -10]} sw={6} />
        <Massa d="M-62 360 L62 360 L62 490 A62 62 0 0 1 -62 490 Z" cor="#fff6ee" sombra="#d9c9c0" luz={14} brilho={[-30, 400, 12, 40, 0]} sw={6} />
        <path d="M-60 360 L60 360" stroke={C.linha} strokeWidth={6} />
        <path d="M-56 205 L56 205" stroke={C.linha} strokeWidth={0} />
        <path d="M-62 210 Q0 170 62 210" stroke={C.linha} strokeWidth={5} fill="none" />
        <path d="M-16 430 q8 -10 16 0 q8 -10 16 0" stroke="#d9c9c0" strokeWidth={4} fill="none" />
      </g>
      {/* quadro de treino */}
      <g transform="translate(1100 250) rotate(2)">
        <path d={rr(0, 0, 230, 250, 10)} fill="#fbfbff" stroke={C.linha} strokeWidth={6} />
        <path d={rr(6, 6, 218, 238, 6)} fill="none" stroke="#c9d3de" strokeWidth={6} />
        <text x={115} y={44} textAnchor="middle" fontFamily={FONTE.mao} fontSize={30} fill="#e2332f">TREINO DE HOJE</text>
        <path d="M30 54 L200 52" stroke="#e2332f" strokeWidth={3} />
        {["supino: amoxi 4x12", "rosca: azitro 3x10", "agacha: cefa 5x5", "descanso: NUNCA"].map((s, i) => (
          <text key={i} x={20} y={96 + i * 40} fontFamily={FONTE.mao} fontSize={26} fill={i === 3 ? "#e2332f" : "#2a4fb8"}>{s}</text>
        ))}
      </g>
      {/* placa PROIBIDO BACTÉRIA FRACA */}
      <g transform="translate(1420 160) rotate(-2)">
        <path d={rr(0, 0, 330, 170, 14)} fill="#fffbe8" stroke={C.linha} strokeWidth={6} />
        <circle cx={70} cy={85} r={52} fill="#fff" stroke="#e2332f" strokeWidth={12} />
        <circle cx={70} cy={88} r={26} fill="#a6ecc8" stroke={C.linha} strokeWidth={3.5} />
        <circle cx={62} cy={84} r={3.5} fill={C.linha} /><circle cx={78} cy={84} r={3.5} fill={C.linha} />
        <path d="M62 98 Q70 92 78 98" stroke={C.linha} strokeWidth={3} fill="none" />
        <path d="M58 92 L56 100" stroke="#7fd8f5" strokeWidth={3} strokeLinecap="round" />
        <path d="M33 48 L107 122" stroke="#e2332f" strokeWidth={12} strokeLinecap="round" />
        <text x={230} y={74} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={C.linha}>PROIBIDO</text>
        <text x={230} y={118} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill="#e2332f">BACTÉRIA FRACA</text>
      </g>
      {/* piso de borracha em perspectiva */}
      <defs>
        <pattern id={idP} width={60} height={60} patternUnits="userSpaceOnUse">
          <rect width={60} height={60} fill="#352f3e" />
          {[[8, 12, "#ff4fd8"], [40, 30, "#4ff0ff"], [22, 48, "#ffe94f"], [50, 8, "#fff"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={2} fill={c as string} opacity={0.5} />)}
        </pattern>
      </defs>
      <rect x={-260} y={ACAD.chao} width={2440} height={460} fill={`url(#${idP})`} />
      {Array.from({ length: 23 }, (_, i) => { const xb = -1300 + i * 200; return <path key={i} d={`M${f1(xAt(xb, ACAD.chao))} ${ACAD.chao} L${f1(xAt(xb, 1240))} 1240`} stroke="#1d1922" strokeWidth={3} />; })}
      {[826, 862, 910, 975, 1062, 1180].map((y) => <path key={y} d={`M-260 ${y} L2180 ${y}`} stroke="#1d1922" strokeWidth={3} />)}
      <rect x={-260} y={ACAD.chao - 18} width={2440} height={20} fill="#2a2234" />
      <path d={`M-260 ${ACAD.chao} L2180 ${ACAD.chao}`} stroke={C.linha} strokeWidth={6} />
      {/* tablado: madeira no meio, borracha dos lados */}
      <path d={`M${T.x0Fundo} ${T.yFundo} L${T.x1Fundo} ${T.yFundo} L${T.x1Frente} ${T.yFrente} L${T.x0Frente} ${T.yFrente} Z`} fill="#26212c" stroke={C.linha} strokeWidth={5} />
      <path d={`M${T.x0Frente} ${T.yFrente} L${T.x1Frente} ${T.yFrente} L${T.x1Frente} ${T.yFrente + 16} L${T.x0Frente} ${T.yFrente + 16} Z`} fill="#1a161e" stroke={C.linha} strokeWidth={4} />
      {(() => {
        const a0 = lerp(T.x0Fundo, T.x1Fundo, 0.25), a1 = lerp(T.x0Fundo, T.x1Fundo, 0.75), b0 = lerp(T.x0Frente, T.x1Frente, 0.25), b1 = lerp(T.x0Frente, T.x1Frente, 0.75);
        return (
          <g>
            <path d={`M${a0} ${T.yFundo} L${a1} ${T.yFundo} L${b1} ${T.yFrente} L${b0} ${T.yFrente} Z`} fill="#e0a96a" stroke={C.linha} strokeWidth={4} />
            {[0.2, 0.4, 0.6, 0.8].map((u) => <path key={u} d={`M${f1(lerp(a0, a1, u))} ${T.yFundo} L${f1(lerp(b0, b1, u))} ${T.yFrente}`} stroke="#b97f44" strokeWidth={3} />)}
            <path d={`M${f1(lerp(a0, a1, 0.1))} ${T.yFundo + 20} L${f1(lerp(b0, b1, 0.05))} ${T.yFrente - 10}`} stroke="#fff" strokeWidth={6} opacity={0.3} />
          </g>
        );
      })()}
      <ellipse cx={ACAD.bombadao.x} cy={ACAD.bombadao.y + 4} rx={260} ry={30} fill="#ffd9a0" opacity={0.1 + 0.15 * pulso} />
      {/* suporte + banco de supino */}
      {[1350, 1780].map((x) => (
        <g key={x}>
          <path d={`M${x} 420 L${x} 900`} stroke={C.linha} strokeWidth={26} strokeLinecap="round" />
          <path d={`M${x} 420 L${x} 900`} stroke="#3e3a48" strokeWidth={16} strokeLinecap="round" />
          <path d={`M${x - 5} 430 L${x - 5} 890`} stroke="#6d6878" strokeWidth={4} />
          {[480, 520, 560, 600, 640].map((y) => <circle key={y} cx={x} cy={y} r={3} fill="#1a161e" />)}
          <path d={`M${x - 40} 905 L${x + 40} 905`} stroke={C.linha} strokeWidth={16} strokeLinecap="round" />
          <path d={`M${x} 560 L${x + (x < 1500 ? 26 : -26)} 560 L${x + (x < 1500 ? 26 : -26)} 540`} stroke={C.linha} strokeWidth={9} fill="none" strokeLinejoin="round" />
        </g>
      ))}
      <path d={`M${ACAD.barra.x0} ${ACAD.barra.y} L${ACAD.barra.x1} ${ACAD.barra.y}`} stroke={C.linha} strokeWidth={16} strokeLinecap="round" />
      <path d={`M${ACAD.barra.x0} ${ACAD.barra.y} L${ACAD.barra.x1} ${ACAD.barra.y}`} stroke={C.metal} strokeWidth={8} strokeLinecap="round" />
      <path d={`M${ACAD.barra.x0 + 10} ${ACAD.barra.y - 2} L${ACAD.barra.x1 - 10} ${ACAD.barra.y - 2}`} stroke="#fff" strokeWidth={2} opacity={0.7} />
      <Comprimido x={1300} y={ACAD.barra.y} r={70} texto="500" />
      <Comprimido x={1830} y={ACAD.barra.y} r={70} texto="500" />
      <path d="M1440 900 L1440 770 M1690 900 L1690 770 M1565 770 L1565 900" stroke={C.linha} strokeWidth={14} strokeLinecap="round" />
      <path d="M1440 900 L1440 770 M1690 900 L1690 770 M1565 770 L1565 900" stroke="#3e3a48" strokeWidth={7} strokeLinecap="round" />
      <Massa d={rr(1420, ACAD.banco.assento, 290, 40, 18)} cor="#d9452f" sombra="#a32a1c" luz={8} brilho={[1480, 748, 40, 6, 0]} corBrilho="#ff9a8a" sw={5}>
        <path d={`M1430 ${ACAD.banco.assento + 8} L1700 ${ACAD.banco.assento + 8}`} stroke="#ffb0a0" strokeWidth={2} strokeDasharray="6 6" />
      </Massa>
      {/* toalha listrada pendurada no banco */}
      <path d="M1646 736 L1704 736 L1712 812 L1652 818 Z" fill="#fff6ee" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
      <path d="M1648 752 L1706 752 M1650 772 L1708 770 M1651 792 L1710 790" stroke="#ff8a2a" strokeWidth={7} />
      <path d="M1646 736 Q1676 726 1704 736" stroke={C.linha} strokeWidth={4} fill="none" />
      {/* squeeze + giz + kettlebell-cápsula */}
      <g transform="translate(1850 960)">
        <path d={rr(-20, -84, 40, 84, 12)} fill="#4ff0ff" fillOpacity={0.85} stroke={C.linha} strokeWidth={4} />
        <path d={rr(-14, -104, 28, 22, 6)} fill="#ff4fd8" stroke={C.linha} strokeWidth={3.5} />
        <path d="M-12 -70 L-12 -14" stroke="#fff" strokeWidth={4} opacity={0.7} strokeLinecap="round" />
      </g>
      <g transform="translate(1250 990)">
        <path d="M-50 0 L-40 -50 L40 -50 L50 0 Z" fill="#c9d3de" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={0} cy={-50} rx={40} ry={9} fill="#fff" stroke={C.linha} strokeWidth={3.5} />
        <text x={0} y={-16} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={18} fill={C.linha}>GIZ</text>
      </g>
      <g transform="translate(1690 1010)">
        <path d="M-26 -86 Q-26 -116 0 -116 Q26 -116 26 -86" stroke={C.linha} strokeWidth={14} fill="none" />
        <Massa d="M-52 -40 A52 52 0 0 1 52 -40 L52 -10 A52 18 0 0 1 -52 -10 Z" cor="#ff5a4a" sombra="#b8302a" luz={8} brilho={[-24, -60, 12, 8, -20]} sw={5} />
        <Massa d="M-52 -40 L52 -40 L52 -10 A52 18 0 0 1 -52 -10 Z" cor="#fff6ee" sombra="#d9c9c0" luz={6} brilho={null} sw={5} />
      </g>
      {pulso > 0.01 && <rect x={-260} y={-200} width={2440} height={1460} fill="#ffcf8a" opacity={0.1 * pulso} />}
      {naCena}
      {/* suporte de halteres no primeiro plano (esquerda) */}
      <g transform="translate(70 930)">
        <path d="M-140 0 L-150 150 M200 0 L210 150" stroke={C.linha} strokeWidth={14} strokeLinecap="round" />
        <path d={rr(-170, -16, 390, 24, 8)} fill="#3e3a48" stroke={C.linha} strokeWidth={5} />
        <path d={rr(-180, 60, 410, 24, 8)} fill="#3e3a48" stroke={C.linha} strokeWidth={5} />
        {[-110, -10, 90, 180].map((x, i) => <g key={i} transform={`translate(${x} ${-36})`}><HalterCapsula s={0.9 + i * 0.12} cor={["#ff5a4a", "#4f8cff", "#ffb02a", "#7dd35a"][i]} /></g>)}
        {[-90, 30, 150].map((x, i) => <g key={"b" + i} transform={`translate(${x} ${40})`}><HalterCapsula s={1.25} cor={["#b06bff", "#ff4fa3", "#4fd8c8"][i]} /></g>)}
      </g>
      {naFrente}
    </g>
  );
};

/* ====================================================================== COZINHA DA MÃE */
export const COZ_MAE = {
  area: { x0: -240, x1: 2160, y0: -160, y1: 1240 },
  /** rodapé: parede encontra o chão */
  chao: 862,
  /** porta da esquerda (vão) — a mãe fica emoldurada; pés em `pes`, escala sugerida `s` */
  porta: { x0: 110, x1: 390, topo: 318, pes: [250, 866] as Pt, s: 1.0 },
  /** mesa: tampo (fundo/frente), toalha cai até `barra`; pés da mesa no chão em y=1010 */
  mesa: { x0: 1000, x1: 1720, tampoFundo: 712, tampoFrente: 772, barra: 952 },
  /** pote de balas: base em cima do tampo */
  pote: [1480, 756] as Pt,
  /** filho atrás da mesa (pernas escondidas pela toalha) */
  filho: { x: 1330, y: 905, s: 1.1 },
  /** alguém em pé no chão, na frente (perto da câmera) */
  frente: { x: 720, y: 1020, s: 1.25 },
  janela: { x0: 520, x1: 860, y0: 196, y1: 520 },
  armario: { x: 1250, y: 176, w: 220, h: 214 },
  calendario: { x: 1010, y: 214, w: 168, h: 214 },
  relogio: [1578, 160] as Pt,
  geladeira: { x0: 1700, x1: 1960, topo: 236 },
  pia: { x0: 440, x1: 950, tampo: 640 },
  filtro: [890, 640] as Pt,
  fogao: { x0: 962, x1: 1230, topo: 646 },
};
export const CozinhaMae: React.FC<{
  a: number; pote?: boolean; armario?: number; hora?: number; marcaDias?: number;
  naPorta?: React.ReactNode; naCena?: React.ReactNode; naMesa?: React.ReactNode; naFrente?: React.ReactNode;
}> = ({ a, pote = true, armario = 1, hora = 10.1, marcaDias = 0, naPorta, naCena, naMesa, naFrente }) => {
  const K = COZ_MAE, M = K.mesa, P = K.porta, J = K.janela;
  const idAz = useUid("az"), idXa = useUid("xa"), idCe = useUid("ce"), idJa = useUid("ja"), idGr = useUid("gr");
  const ab = c01(armario);
  return (
    <g>
      <defs>
        <pattern id={idAz} width={128} height={64} patternUnits="userSpaceOnUse">
          <rect width={128} height={64} fill="#f6fbff" />
          <rect x={0.75} y={0.75} width={62.5} height={62.5} fill="none" stroke="#b6cde3" strokeWidth={1.5} />
          <rect x={64.75} y={0.75} width={62.5} height={62.5} fill="none" stroke="#b6cde3" strokeWidth={1.5} />
          {[[32, 20], [44, 32], [32, 44], [20, 32]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#4f86c9" />)}
          <circle cx={32} cy={32} r={5} fill="#ffcf4a" />
          {[[64, 0], [128, 0], [64, 64], [128, 64]].map(([x, y], i) => <circle key={"c" + i} cx={x} cy={y} r={9} fill="#9fc0e6" />)}
        </pattern>
        <pattern id={idXa} width={40} height={40} patternUnits="userSpaceOnUse">
          <rect width={40} height={40} fill="#fffaf3" />
          <rect width={20} height={40} fill="#e8463c" opacity={0.55} />
          <rect width={40} height={20} fill="#e8463c" opacity={0.55} />
        </pattern>
        <linearGradient id={idCe} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" /><stop offset="1" stopColor="#d6f0ff" />
        </linearGradient>
        <pattern id={idGr} width={8} height={8} patternUnits="userSpaceOnUse"><circle cx={4} cy={4} r={2} fill="#3a3640" /></pattern>
      </defs>
      {/* parede de cima (pêssego) + faixa de azulejo português */}
      <rect x={-260} y={-200} width={2440} height={700} fill="#ffd3bf" />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-240 + i * 84} -200 L${-240 + i * 84} 470`} stroke="#ffc6ae" strokeWidth={22} />)}
      <rect x={-260} y={470} width={2440} height={K.chao - 470} fill={`url(#${idAz})`} />
      <rect x={-260} y={452} width={2440} height={26} fill="#2f5fa8" />
      {Array.from({ length: 62 }, (_, i) => <circle key={i} cx={-250 + i * 40} cy={465} r={7} fill="#ffcf4a" stroke="#1d3f7a" strokeWidth={2} />)}
      <path d="M-260 452 L2180 452 M-260 478 L2180 478" stroke={C.linha} strokeWidth={4} />
      {/* janela com cortininha */}
      <clipPath id={idJa}><rect x={J.x0} y={J.y0} width={J.x1 - J.x0} height={J.y1 - J.y0} /></clipPath>
      <rect x={J.x0 - 24} y={J.y0 - 24} width={J.x1 - J.x0 + 48} height={J.y1 - J.y0 + 48} rx={8} fill="#fffaf3" stroke={C.linha} strokeWidth={6} />
      <g clipPath={`url(#${idJa})`}>
        <rect x={J.x0} y={J.y0} width={J.x1 - J.x0} height={J.y1 - J.y0} fill={`url(#${idCe})`} />
        <circle cx={J.x1 - 60} cy={J.y0 + 60} r={34} fill="#fff3a0" stroke={C.linha} strokeWidth={4} />
        <g transform={`translate(${f1(J.x0 + 90 + Math.sin(a * 0.2) * 20)} ${J.y0 + 80})`}>
          <path d="M-40 10 A22 22 0 0 1 -6 -14 A28 28 0 0 1 44 -6 A18 18 0 0 1 50 22 L-40 22 A16 16 0 0 1 -40 10 Z" fill="#fff" stroke={C.linha} strokeWidth={4} />
        </g>
        <Massa d={`M${J.x0 + 150} ${J.y1} C${J.x0 + 110} ${J.y1 - 130} ${J.x0 + 190} ${J.y1 - 190} ${J.x0 + 250} ${J.y1 - 160} C${J.x0 + 330} ${J.y1 - 200} ${J.x0 + 380} ${J.y1 - 110} ${J.x0 + 350} ${J.y1} Z`} cor="#5fbf6a" sombra="#3c9048" luz={12} brilho={[J.x0 + 200, J.y1 - 150, 26, 14, -20]} sw={4} />
        <path d={`M${J.x0 - 20} ${J.y1 - 60} L${J.x0 + 140} ${J.y1 - 110} L${J.x0 + 300} ${J.y1 - 60} Z`} fill="#e3743d" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${J.x0 + i * 50 - 10} ${J.y1 - 60 - (i < 3 ? i : 5 - i) * 16} l0 60`} stroke="#b8532a" strokeWidth={4} />)}
        <rect x={J.x0 - 20} y={J.y1 - 60} width={340} height={80} fill="#fff0d0" stroke={C.linha} strokeWidth={4} />
        <path d={`M${f1(J.x0 + 230 + ((a * 60) % 260))} ${J.y0 + 150} q8 -8 16 0 q8 -8 16 0`} stroke={C.linha} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      </g>
      <path d={`M${(J.x0 + J.x1) / 2} ${J.y0} L${(J.x0 + J.x1) / 2} ${J.y1} M${J.x0} ${(J.y0 + J.y1) / 2 - 30} L${J.x1} ${(J.y0 + J.y1) / 2 - 30}`} stroke="#fffaf3" strokeWidth={14} />
      <rect x={J.x0} y={J.y0} width={J.x1 - J.x0} height={J.y1 - J.y0} fill="none" stroke={C.linha} strokeWidth={4} />
      {/* bandô xadrez + cortininha de renda */}
      <path d={`M${J.x0 - 40} ${J.y0 - 34} L${J.x1 + 40} ${J.y0 - 34} L${J.x1 + 40} ${J.y0 + 26} ${Array.from({ length: 8 }, (_, i) => { const x1 = J.x1 + 40 - (i + 0.5) * ((J.x1 - J.x0 + 80) / 8), x2 = J.x1 + 40 - (i + 1) * ((J.x1 - J.x0 + 80) / 8); return `Q${f1(x1)} ${J.y0 + 48} ${f1(x2)} ${J.y0 + 26}`; }).join(" ")} Z`} fill={`url(#${idXa})`} stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${J.x0 - 30} ${J.y0 + 166} L${J.x1 + 30} ${J.y0 + 166}`} stroke="#c98a52" strokeWidth={8} strokeLinecap="round" />
      {[-1, 1].map((l) => {
        const xa = l < 0 ? J.x0 - 16 : (J.x0 + J.x1) / 2 + 6, xb = l < 0 ? (J.x0 + J.x1) / 2 - 6 : J.x1 + 16;
        const bal = Math.sin(a * 1.4 + l) * 5;
        return (
          <g key={l}>
            <path d={`M${xa} ${J.y0 + 166} L${xb} ${J.y0 + 166} L${f1(xb + bal)} ${J.y1 - 8} ${Array.from({ length: 6 }, (_, i) => { const w = (xb - xa) / 6; return `Q${f1(xb + bal - (i + 0.5) * w)} ${J.y1 + 14} ${f1(xb + bal - (i + 1) * w)} ${J.y1 - 8}`; }).join(" ")} Z`} fill="#fffdf8" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
            {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${f1(xa + (i + 1) * (xb - xa) / 5)} ${J.y0 + 172} L${f1(xa + (i + 1) * (xb - xa) / 5 + bal)} ${J.y1 - 14}`} stroke="#f0d8d0" strokeWidth={3} />)}
            {Array.from({ length: 5 }, (_, i) => <circle key={"p" + i} cx={f1(xa + (i + 0.5) * (xb - xa) / 5 + bal * 0.5)} cy={J.y0 + 250} r={5} fill="#ff6f6f" />)}
          </g>
        );
      })}
      <path d={rr(J.x0 - 40, J.y1 + 20, J.x1 - J.x0 + 80, 20, 6)} fill="#fffaf3" stroke={C.linha} strokeWidth={5} />
      <g transform={`translate(${J.x0 + 40} ${J.y1 + 22})`}>
        <path d="M-22 0 L-16 -36 L16 -36 L22 0 Z" fill="#d9734a" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
        {[-10, 0, 10].map((dx, i) => <path key={i} d={`M${dx} -34 Q${dx * 2.4} -80 ${dx * 1.4} -112 Q${dx * 0.2 + 6} -76 ${dx + 5} -34 Z`} fill="#3c9a4a" stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />)}
      </g>
      {/* calendário de parede */}
      <g transform={`translate(${K.calendario.x} ${K.calendario.y}) rotate(1.5)`}>
        <path d="M84 -18 L84 0" stroke={C.linha} strokeWidth={3} /><circle cx={84} cy={-20} r={5} fill={C.linha} />
        <path d={rr(0, 0, 168, 214, 6)} fill="#fffdf6" stroke={C.linha} strokeWidth={5} />
        <rect x={10} y={10} width={148} height={70} fill="#7fd0ff" stroke={C.linha} strokeWidth={3} />
        <path d="M10 58 Q60 46 100 60 T158 56 L158 80 L10 80 Z" fill="#3fa6d6" />
        <path d="M118 80 Q122 40 112 26" stroke="#8a5a2a" strokeWidth={5} fill="none" />
        <path d="M112 28 q-24 -4 -30 6 M112 28 q20 -14 30 -6 M112 28 q-6 -18 4 -22" stroke="#3c9a4a" strokeWidth={6} fill="none" strokeLinecap="round" />
        <text x={84} y={100} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={13} fill="#e8463c">MERCADINHO BOA VIZINHA</text>
        <text x={84} y={118} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={18} fill={C.linha}>DEZEMBRO 2026</text>
        {Array.from({ length: 35 }, (_, i) => {
          const c = i % 7, r = Math.floor(i / 7), x = 14 + c * 20.5, y = 128 + r * 16;
          return (
            <g key={i}>
              <rect x={x} y={y} width={18} height={14} fill={c === 0 ? "#ffe0dc" : "#fff"} stroke="#d8c8c0" strokeWidth={1} />
              {i < marcaDias && <path d={`M${x + 2} ${y + 2} L${x + 16} ${y + 12} M${x + 16} ${y + 2} L${x + 2} ${y + 12}`} stroke="#e8221a" strokeWidth={2.5} strokeLinecap="round" />}
            </g>
          );
        })}
      </g>
      {/* armário de remédios (porta aberta com espelhinho) */}
      {(() => {
        const { x, y, w, h } = K.armario;
        return (
          <g>
            <Massa d={rr(x, y, w, h, 10)} cor="#fbfbf4" sombra="#d9d6c8" luz={8} brilho={null} sw={5} />
            <path d={rr(x + 12, y + 12, w - 24, h - 24, 4)} fill="#f2e8da" stroke={C.linha} strokeWidth={3.5} />
            <path d={`M${x + 12} ${y + 82} L${x + w - 12} ${y + 82} M${x + 12} ${y + 148} L${x + w - 12} ${y + 148}`} stroke={C.linha} strokeWidth={5} />
            <path d={rr(x + 22, y + 34, 44, 46, 4)} fill="#ffb02a" stroke={C.linha} strokeWidth={3} />
            <text x={x + 44} y={y + 62} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={11} fill={C.linha}>VIT C</text>
            <path d={`M${x + 84} ${y + 80} L${x + 84} ${y + 44} Q${x + 84} ${y + 36} ${x + 92} ${y + 34} L${x + 92} ${y + 24} L${x + 108} ${y + 24} L${x + 108} ${y + 34} Q${x + 116} ${y + 36} ${x + 116} ${y + 44} L${x + 116} ${y + 80} Z`} fill="#a0522d" stroke={C.linha} strokeWidth={3} />
            <rect x={x + 88} y={y + 50} width={24} height={16} fill="#fff6e0" />
            <path d={rr(x + 128, y + 44, 72, 36, 4)} fill="#fff" stroke={C.linha} strokeWidth={3} />
            <rect x={x + 128} y={y + 44} width={20} height={36} fill="#e8221a" />
            <text x={x + 174} y={y + 67} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={8.5} fill="#e8221a">ANTIBIÓT.</text>
            <path d={rr(x + 24, y + 104, 64, 42, 4)} fill="#7fd0ff" stroke={C.linha} strokeWidth={3} />
            <text x={x + 56} y={y + 130} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={10} fill={C.linha}>XAROPE</text>
            <path d={rr(x + 100, y + 116, 96, 30, 6)} fill="#ffd5c0" stroke={C.linha} strokeWidth={3} />
            <path d={`M${x + 112} ${y + 131} L${x + 184} ${y + 131}`} stroke="#e89a7a" strokeWidth={4} strokeDasharray="6 4" />
            <path d={`M${x + 30} ${y + 186} L${x + 120} ${y + 176}`} stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
            <path d={`M${x + 30} ${y + 186} L${x + 120} ${y + 176}`} stroke="#e8f6ff" strokeWidth={5} strokeLinecap="round" />
            <circle cx={x + 32} cy={y + 186} r={5} fill="#e8221a" stroke={C.linha} strokeWidth={2} />
            <path d={rr(x + 140, y + 160, 50, 34, 6)} fill="#ff8fa3" stroke={C.linha} strokeWidth={3} />
            {/* porta aberta (dobradiça à direita) */}
            <g transform={`translate(${x + w} ${y}) scale(${f1(1 - ab * 0.68)} 1) skewY(${f1(-ab * 8)})`}>
              <path d={rr(ab > 0.5 ? 0 : -w, 0, w, h, 10)} fill={ab > 0.5 ? "#f6f2e6" : "#fbfbf4"} stroke={C.linha} strokeWidth={5} />
              {ab > 0.5 ? (
                <g>
                  <path d={rr(24, 24, w - 48, h - 48, 8)} fill="#bfe0ec" stroke={C.linha} strokeWidth={3.5} />
                  <path d={`M40 ${h - 40} L${w - 80} 40`} stroke="#fff" strokeWidth={10} opacity={0.6} />
                </g>
              ) : (
                <g>
                  <path d={`M${-w / 2 - 14} ${h / 2 - 40} h28 v28 h28 v28 h-28 v28 h-28 v-28 h-28 v-28 h28 Z`} fill="#e8221a" stroke={C.linha} strokeWidth={3} />
                  <circle cx={-w + 18} cy={h / 2} r={6} fill={C.metal} stroke={C.linha} strokeWidth={2} />
                </g>
              )}
            </g>
          </g>
        );
      })()}
      {/* relógio de parede */}
      <g transform={`translate(${K.relogio[0]} ${K.relogio[1]})`}>
        <circle r={62} fill="#e8463c" stroke={C.linha} strokeWidth={5} />
        <circle r={50} fill="#fffdf6" stroke={C.linha} strokeWidth={3} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <path key={i} d={`M0 -44 L0 ${i % 3 ? -40 : -36}`} transform={`rotate(${i * 30})`} stroke={C.linha} strokeWidth={i % 3 ? 2 : 4} />)}
        <path d="M0 6 L0 -26" transform={`rotate(${f1((hora % 12) * 30)})`} stroke={C.linha} strokeWidth={6} strokeLinecap="round" />
        <path d="M0 8 L0 -38" transform={`rotate(${f1((hora % 1) * 360)})`} stroke={C.linha} strokeWidth={4} strokeLinecap="round" />
        <path d="M0 10 L0 -40" transform={`rotate(${f1((a * 6) % 360)})`} stroke="#e8221a" strokeWidth={2} strokeLinecap="round" />
        <circle r={5} fill={C.linha} />
        <ellipse cx={-22} cy={-26} rx={14} ry={7} fill="#fff" opacity={0.7} transform="rotate(-40 -22 -26)" />
      </g>
      {/* pia com armário + escorredor + pano de prato */}
      {(() => {
        const Q = K.pia;
        return (
          <g>
            <path d={rr(Q.x0 + 10, Q.tampo + 22, Q.x1 - Q.x0 - 20, K.chao - Q.tampo - 22, 6)} fill="#8fc8e0" stroke={C.linha} strokeWidth={5} />
            {[0, 1, 2].map((i) => {
              const w = (Q.x1 - Q.x0 - 40) / 3, x = Q.x0 + 20 + i * w;
              return (
                <g key={i}>
                  <path d={rr(x + 4, Q.tampo + 36, w - 8, K.chao - Q.tampo - 60, 6)} fill="#a6d8ec" stroke={C.linha} strokeWidth={3.5} />
                  <path d={rr(x + 16, Q.tampo + 48, w - 32, K.chao - Q.tampo - 84, 4)} fill="none" stroke="#6aa8c4" strokeWidth={3} />
                  <rect x={x + w / 2 - 16} y={Q.tampo + 52} width={32} height={8} rx={4} fill={C.metal} stroke={C.linha} strokeWidth={2.5} />
                </g>
              );
            })}
            {/* pano de prato bordado pendurado no puxador do meio */}
            <g transform={`translate(${(Q.x0 + Q.x1) / 2} ${Q.tampo + 56}) rotate(${f1(Math.sin(a * 1.3) * 2)})`}>
              <path d="M-40 0 L40 0 L44 120 L30 128 L18 120 L6 128 L-6 120 L-18 128 L-30 120 L-44 128 Z" fill="#fffdf8" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
              <path d="M-40 14 L40 14" stroke="#e8463c" strokeWidth={5} />
              <text x={0} y={60} textAnchor="middle" fontFamily={FONTE.mao} fontSize={26} fill="#4f86c9">Seg</text>
              <path d="M-14 82 q6 -10 14 0 q8 -10 14 0 q-14 18 -14 18 q0 0 -14 -18 Z" fill="#ff6f91" stroke={C.linha} strokeWidth={2.5} />
            </g>
            <path d={rr(Q.x0, Q.tampo, Q.x1 - Q.x0, 24, 6)} fill="#dcd4cc" stroke={C.linha} strokeWidth={5} />
            {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={Q.x0 + 20 + h01(i, 141) * (Q.x1 - Q.x0 - 40)} cy={Q.tampo + 8 + h01(i, 142) * 10} r={2} fill="#9a8f88" />)}
            <path d={`M560 ${Q.tampo + 2} L760 ${Q.tampo + 2}`} stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
            <path d={`M640 ${Q.tampo} L640 ${Q.tampo - 70} Q640 ${Q.tampo - 98} 668 ${Q.tampo - 98} Q696 ${Q.tampo - 98} 696 ${Q.tampo - 70} L696 ${Q.tampo - 58}`} stroke={C.linha} strokeWidth={14} fill="none" strokeLinecap="round" />
            <path d={`M640 ${Q.tampo} L640 ${Q.tampo - 70} Q640 ${Q.tampo - 98} 668 ${Q.tampo - 98} Q696 ${Q.tampo - 98} 696 ${Q.tampo - 70} L696 ${Q.tampo - 58}`} stroke={C.metal} strokeWidth={7} fill="none" strokeLinecap="round" />
            {/* escorredor com pratos */}
            <g transform={`translate(${Q.x1 - 170} ${Q.tampo})`}>
              {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={-10 + i * 18} cy={-44} rx={8} ry={42} fill={["#fffdf6", "#ffe0a0", "#fffdf6", "#bfe6ff"][i]} stroke={C.linha} strokeWidth={3.5} />)}
              <path d={rr(-40, -26, 120, 26, 6)} fill={C.metal} stroke={C.linha} strokeWidth={4} />
              {[-28, -8, 12, 32, 52, 68].map((x) => <path key={x} d={`M${x} -26 L${x} 0`} stroke={C.metalS} strokeWidth={2.5} />)}
            </g>
          </g>
        );
      })()}
      {/* filtro de barro */}
      <g transform={`translate(${K.filtro[0]} ${K.filtro[1]})`}>
        <path d="M-50 0 L-46 -150 L46 -150 L50 0 Z" fill="#c8734a" stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-46 -78 L46 -78" stroke={C.linha} strokeWidth={4} />
        <path d="M-46 -84 L46 -84" stroke="#a85a36" strokeWidth={5} />
        <path d="M-34 -16 L-32 -140" stroke="#e8a07a" strokeWidth={8} opacity={0.7} strokeLinecap="round" />
        <path d="M-40 -150 Q0 -186 40 -150 Z" fill="#c8734a" stroke={C.linha} strokeWidth={5} />
        <circle cx={0} cy={-176} r={9} fill="#a85a36" stroke={C.linha} strokeWidth={3} />
        {[-24, 0, 24].map((dx) => <path key={dx} d={`M${dx - 8} -112 q8 -8 16 0`} stroke="#8a4426" strokeWidth={3} fill="none" />)}
        <path d="M30 -30 L56 -30 L56 -20" stroke={C.linha} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M30 -30 L56 -30 L56 -20" stroke={C.metal} strokeWidth={4} fill="none" strokeLinecap="round" />
        <rect x={42} y={-58} width={18} height={14} rx={3} fill="#4f86c9" stroke={C.linha} strokeWidth={3} />
      </g>
      {/* fogão 4 bocas + chaleira + pano no puxador do forno */}
      {(() => {
        const F = K.fogao;
        return (
          <g>
            <path d={rr(F.x0, F.topo, F.x1 - F.x0, K.chao - F.topo + 4, 8)} fill="#fffdf6" stroke={C.linha} strokeWidth={5} />
            <path d={rr(F.x0 - 6, F.topo - 14, F.x1 - F.x0 + 12, 20, 5)} fill="#3a3640" stroke={C.linha} strokeWidth={4} />
            {[F.x0 + 60, F.x0 + 140, F.x0 + 205].map((x, i) => <circle key={i} cx={x} cy={F.topo + 30} r={11} fill="#3a3640" stroke={C.linha} strokeWidth={3} />)}
            <path d={rr(F.x0 + 24, F.topo + 60, F.x1 - F.x0 - 48, 150, 10)} fill="#3a3640" stroke={C.linha} strokeWidth={4} />
            <path d={rr(F.x0 + 44, F.topo + 80, F.x1 - F.x0 - 88, 110, 8)} fill="#5a5664" opacity={0.9} />
            <path d={`M${F.x0 + 60} ${F.topo + 90} L${F.x0 + 110} ${F.topo + 180}`} stroke="#fff" strokeWidth={6} opacity={0.25} />
            <path d={`M${F.x0 + 30} ${F.topo + 52} L${F.x1 - 30} ${F.topo + 52}`} stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
            <path d={`M${F.x0 + 30} ${F.topo + 52} L${F.x1 - 30} ${F.topo + 52}`} stroke={C.metal} strokeWidth={4} strokeLinecap="round" />
            <g transform={`translate(${F.x0 + 80} ${F.topo + 54}) rotate(${f1(Math.sin(a * 1.1 + 1) * 2)})`}>
              <path d="M-26 0 L26 0 L30 84 L-30 84 Z" fill="#7fd0ff" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
              {[10, 30, 50, 70].map((y) => <path key={y} d={`M-28 ${y} L28 ${y}`} stroke="#fffdf8" strokeWidth={6} />)}
            </g>
            <g transform={`translate(${F.x0 + 190} ${F.topo - 12})`}>
              <path d="M-40 0 Q-46 -50 0 -54 Q46 -50 40 0 Z" fill="#e8463c" stroke={C.linha} strokeWidth={5} />
              {[[-20, -24], [4, -36], [20, -14], [-6, -10]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#fff" />)}
              <path d="M-26 -50 Q0 -86 26 -50" stroke={C.linha} strokeWidth={6} fill="none" />
              <path d="M36 -26 Q58 -34 66 -52" stroke={C.linha} strokeWidth={11} fill="none" strokeLinecap="round" />
              <path d="M36 -26 Q58 -34 66 -52" stroke="#e8463c" strokeWidth={5} fill="none" strokeLinecap="round" />
              <circle cx={0} cy={-56} r={7} fill={C.linha} />
              <path d={`M68 ${-62} q-8 -16 4 -30 q12 -14 0 -30`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6 + 0.3 * Math.sin(a * 3)} />
            </g>
          </g>
        );
      })()}
      {/* geladeira retrô com ímãs e bilhetes */}
      {(() => {
        const G = K.geladeira, w = G.x1 - G.x0;
        return (
          <g>
            <Massa d={rr(G.x0, G.topo, w, K.chao - G.topo + 6, 50)} cor="#bfe9df" sombra="#86c9b9" luz={16} brilho={[G.x0 + 50, G.topo + 160, 16, 110, 0]} corBrilho="#f2fffb" sw={6} />
            <path d={`M${G.x0} ${G.topo + 210} L${G.x1} ${G.topo + 210}`} stroke={C.linha} strokeWidth={5} />
            <path d={`M${G.x0 + 26} ${G.topo + 90} L${G.x0 + 26} ${G.topo + 170} M${G.x0 + 26} ${G.topo + 250} L${G.x0 + 26} ${G.topo + 360}`} stroke={C.linha} strokeWidth={14} strokeLinecap="round" />
            <path d={`M${G.x0 + 26} ${G.topo + 90} L${G.x0 + 26} ${G.topo + 170} M${G.x0 + 26} ${G.topo + 250} L${G.x0 + 26} ${G.topo + 360}`} stroke={C.metalB} strokeWidth={7} strokeLinecap="round" />
            <text x={G.x0 + w / 2 + 10} y={G.topo + 192} textAnchor="middle" fontFamily={FONTE.mao} fontSize={30} fill="#4a8a7a">Gela Bem</text>
            <g transform={`translate(${G.x0 + 70} ${G.topo + 260}) rotate(-4)`}>
              <rect width={110} height={130} fill="#fffbe0" stroke={C.linha} strokeWidth={3} />
              <text x={10} y={26} fontFamily={FONTE.mao} fontSize={22} fill="#e8463c">LISTA:</text>
              {["arroz", "feijão", "café", "NÃO é bala!"].map((s, i) => <text key={i} x={10} y={52 + i * 22} fontFamily={FONTE.mao} fontSize={i === 3 ? 18 : 20} fill={i === 3 ? "#e8221a" : "#2a4fb8"}>{s}</text>)}
              <circle cx={55} cy={2} r={9} fill="#ff6f91" stroke={C.linha} strokeWidth={2.5} />
            </g>
            <g transform={`translate(${G.x0 + 190} ${G.topo + 300}) rotate(5)`}>
              <rect width={58} height={74} fill="#fff" stroke={C.linha} strokeWidth={3} />
              <circle cx={20} cy={30} r={8} fill="none" stroke="#e8463c" strokeWidth={3} />
              <path d="M20 38 L20 58 M10 46 L30 46 M20 58 L12 70 M20 58 L28 70" stroke="#e8463c" strokeWidth={3} strokeLinecap="round" />
              <circle cx={42} cy={36} r={6} fill="none" stroke="#2a4fb8" strokeWidth={3} />
              <path d="M42 42 L42 56 M42 56 L36 66 M42 56 L48 66" stroke="#2a4fb8" strokeWidth={3} strokeLinecap="round" />
            </g>
            <g transform={`translate(${G.x0 + 150} ${G.topo + 60})`}>
              <path d="M-20 0 Q0 -20 22 -4 Q6 4 -20 0 Z" fill="#ffd21f" stroke={C.linha} strokeWidth={3} />
              <path d={rr(40, -24, 60, 46, 8)} fill="#e8463c" stroke={C.linha} strokeWidth={3} />
              <text x={70} y={-4} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={11} fill="#fff">DISK</text>
              <text x={70} y={12} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={11} fill="#fff">PIZZA</text>
              <path d="M10 60 q-10 -14 0 -20 q10 -6 14 6 q4 -12 14 -6 q10 6 0 20 l-14 14 Z" fill="#ff6f91" stroke={C.linha} strokeWidth={3} />
            </g>
            {/* radinho de pilha em cima */}
            <g transform={`translate(${G.x0 + 110} ${G.topo + 4})`}>
              <path d="M-40 -8 Q0 -4 40 -8 L46 0 L-46 0 Z" fill="#fffdf6" stroke={C.linha} strokeWidth={3} />
              <path d={rr(-56, -62, 112, 56, 12)} fill="#e8463c" stroke={C.linha} strokeWidth={4} />
              <rect x={-44} y={-52} width={52} height={36} rx={6} fill={`url(#${idGr})`} stroke={C.linha} strokeWidth={3} />
              <circle cx={30} cy={-34} r={12} fill="#fffdf6" stroke={C.linha} strokeWidth={3} />
              <path d="M40 -62 L70 -120" stroke={C.linha} strokeWidth={4} strokeLinecap="round" />
              <path d={`M-70 -90 q6 -10 12 0 M-88 -110 q8 -14 16 0`} stroke={C.linha} strokeWidth={3} fill="none" opacity={0.5 + 0.5 * Math.sin(a * 4)} />
            </g>
          </g>
        );
      })()}
      {/* chão de cimento queimado vermelho */}
      <rect x={-260} y={K.chao} width={2440} height={460} fill="#c4473b" />
      {[[300, 960, 260], [980, 1080, 420], [1600, 990, 300], [120, 1160, 360]].map(([x, y, w], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={18} fill="#e0705f" opacity={0.45} />)}
      <rect x={-260} y={K.chao - 12} width={2440} height={16} fill="#9e3329" />
      <path d={`M-260 ${K.chao + 4} L2180 ${K.chao + 4}`} stroke={C.linha} strokeWidth={5} />
      <ellipse cx={1830} cy={K.chao + 30} rx={140} ry={14} fill="#7a2a22" opacity={0.35} />
      {/* PORTA: corredor → slot naPorta → batente (emoldura) */}
      <rect x={P.x0} y={P.topo} width={P.x1 - P.x0} height={K.chao - P.topo + 4} fill="#e9b394" />
      <path d={`M${P.x0} ${K.chao - 40} L${P.x1} ${K.chao - 40} L${P.x1} ${K.chao + 4} L${P.x0} ${K.chao + 4} Z`} fill="#b53e33" />
      <rect x={P.x0 + 140} y={P.topo + 60} width={90} height={70} fill="#fffaf0" stroke={C.linha} strokeWidth={4} />
      <text x={P.x0 + 185} y={P.topo + 92} textAnchor="middle" fontFamily={FONTE.mao} fontSize={18} fill="#e8463c">Lar doce</text>
      <text x={P.x0 + 185} y={P.topo + 114} textAnchor="middle" fontFamily={FONTE.mao} fontSize={18} fill="#e8463c">lar</text>
      <rect x={P.x0} y={P.topo} width={P.x1 - P.x0} height={K.chao - P.topo + 4} fill="#7a3a2a" opacity={0.18} />
      <path d={`M${P.x0} ${P.topo} L${P.x0 + 44} ${P.topo + 22} L${P.x0 + 44} ${K.chao - 14} L${P.x0} ${K.chao + 4} Z`} fill="#c98a52" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={P.x0 + 34} cy={(P.topo + K.chao) / 2 + 20} r={6} fill={C.amarelo} stroke={C.linha} strokeWidth={2.5} />
      {naPorta}
      <path d={`M${P.x0 - 30} ${K.chao + 6} L${P.x0 - 30} ${P.topo - 30} L${P.x1 + 30} ${P.topo - 30} L${P.x1 + 30} ${K.chao + 6} L${P.x1} ${K.chao + 6} L${P.x1} ${P.topo} L${P.x0} ${P.topo} L${P.x0} ${K.chao + 6} Z`} fill="#fffaf3" stroke={C.linha} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${P.x0 - 14} ${K.chao} L${P.x0 - 14} ${P.topo - 14} L${P.x1 + 14} ${P.topo - 14} L${P.x1 + 14} ${K.chao}`} stroke="#e8dccb" strokeWidth={4} fill="none" />
      {/* luz do sol entrando pela janela (no chão e no ar) */}
      <path d={`M${J.x0 + 60} ${K.chao + 30} L${J.x1 + 40} ${K.chao + 30} L${J.x1 + 300} 1180 L${J.x0 + 200} 1180 Z`} fill="#fff1b8" opacity={0.3} />
      <FeixeLuz x={(J.x0 + J.x1) / 2} y={(J.y0 + J.y1) / 2} ang={62} L={700} larg={200} base={150} cor="#fff6cc" op={0.18} />
      {naCena}
      {/* MESA com toalha xadrez */}
      {[M.x0 + 40, M.x1 - 40].map((x) => <path key={x} d={`M${x} ${M.barra - 10} L${x} 1012`} stroke={C.linha} strokeWidth={26} strokeLinecap="round" />)}
      {[M.x0 + 40, M.x1 - 40].map((x) => <path key={"p" + x} d={`M${x} ${M.barra - 10} L${x} 1012`} stroke="#a0643a" strokeWidth={16} strokeLinecap="round" />)}
      <ellipse cx={(M.x0 + M.x1) / 2} cy={1016} rx={420} ry={20} fill="#7a2a22" opacity={0.35} />
      <path d={`M${M.x0 + 40} ${M.tampoFundo} L${M.x1 - 40} ${M.tampoFundo} L${M.x1} ${M.tampoFrente} L${M.x0} ${M.tampoFrente} Z`} fill={`url(#${idXa})`} stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${M.x0} ${M.tampoFrente} L${M.x1} ${M.tampoFrente} L${M.x1 + 6} ${M.barra} ${Array.from({ length: 12 }, (_, i) => { const w = (M.x1 - M.x0 + 12) / 12, xa = M.x1 + 6 - (i + 0.5) * w, xb = M.x1 + 6 - (i + 1) * w; return `Q${f1(xa)} ${M.barra + 18} ${f1(xb)} ${M.barra}`; }).join(" ")} Z`} fill={`url(#${idXa})`} stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${M.x0} ${M.tampoFrente} L${M.x1} ${M.tampoFrente} L${M.x1 + 6} ${M.barra} L${M.x0 - 6} ${M.barra} Z`} fill="#7a2a22" opacity={0.12} />
      {[0.15, 0.4, 0.62, 0.85].map((u) => <path key={u} d={`M${f1(lerp(M.x0, M.x1, u))} ${M.tampoFrente + 6} Q${f1(lerp(M.x0, M.x1, u) + 8)} ${(M.tampoFrente + M.barra) / 2} ${f1(lerp(M.x0, M.x1, u) - 4)} ${M.barra - 8}`} stroke="#a33a30" strokeWidth={3} fill="none" opacity={0.4} />)}
      {/* garrafa térmica + xícaras */}
      <g transform={`translate(${M.x1 - 70} ${M.tampoFundo + 40})`}>
        <ellipse cx={0} cy={4} rx={44} ry={9} fill="#7a2a22" opacity={0.25} />
        <path d="M-30 0 L-34 -120 Q-34 -150 0 -152 Q34 -150 34 -120 L30 0 Z" fill="#e8463c" stroke={C.linha} strokeWidth={5} />
        <path d="M-34 -100 L34 -100 M-32 -36 L32 -36" stroke="#fffdf8" strokeWidth={8} />
        <path d={rr(-18, -176, 36, 26, 8)} fill="#fffdf8" stroke={C.linha} strokeWidth={4} />
        <path d="M34 -120 Q62 -110 56 -70 Q52 -50 32 -50" stroke={C.linha} strokeWidth={9} fill="none" />
        <path d="M-22 -130 L-24 -16" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
      </g>
      {[[M.x0 + 110, M.tampoFundo + 40], [M.x0 + 210, M.tampoFundo + 30]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx={0} cy={0} rx={40} ry={9} fill="#fffdf8" stroke={C.linha} strokeWidth={3.5} />
          <path d="M-24 -2 L-20 -40 L20 -40 L24 -2 Z" fill={i ? "#7fd0ff" : "#ffd21f"} stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
          <path d="M22 -32 q16 2 10 18" stroke={C.linha} strokeWidth={5} fill="none" />
        </g>
      ))}
      {pote && <PoteBalas x={K.pote[0]} y={K.pote[1]} a={a} />}
      {naMesa}
      {/* poeirinha no raio de sol */}
      {Array.from({ length: 16 }, (_, i) => {
        const u = (a * 0.05 + h01(i, 151)) % 1;
        return <circle key={i} cx={f1(lerp(J.x0 + 80, J.x1 + 260, h01(i, 152)) + Math.sin(a * 0.7 + i) * 20)} cy={f1(lerp(J.y1, 1000, u))} r={hE(i, 153, 2, 4.5)} fill="#fffbe0" opacity={0.7 * Math.sin(u * Math.PI)} />;
      })}
      {naFrente}
    </g>
  );
};

/** POTE DE BALAS (origem = base no tampo). Vidro com balas embrulhadas, tampa com paninho xadrez; `pilulas` = cápsulas no meio das balas. */
export const PoteBalas: React.FC<{ x?: number; y?: number; a?: number; s?: number; pilulas?: boolean; rotulo?: string }> = ({ x = 0, y = 0, a = 0, s = 1, pilulas = true, rotulo = "BALAS" }) => {
  const id = useUid("pb");
  const corpo = "M-62 0 Q-72 0 -72 -14 L-72 -120 Q-72 -140 -56 -146 L56 -146 Q72 -140 72 -120 L72 -14 Q72 0 62 0 Z";
  const cores = ["#ff4f7a", "#ffd21f", "#4fd8a0", "#4f8cff", "#ff8a2a", "#c56bff"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={80} ry={10} fill="#7a2a22" opacity={0.25} />
      <clipPath id={id}><path d={corpo} /></clipPath>
      <path d={corpo} fill="#dff4ff" fillOpacity={0.6} />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 22 }, (_, i) => {
          const bx = -54 + (i % 6) * 21 + (Math.floor(i / 6) % 2) * 10, by = -14 - Math.floor(i / 6) * 22 + hE(i, 161, -3, 3), g = hE(i, 162, -40, 40);
          const pil = pilulas && (i === 8 || i === 15);
          return pil ? (
            <g key={i} transform={`translate(${bx} ${by}) rotate(${f1(g)})`}>
              <path d="M-14 -7 L0 -7 L0 7 L-14 7 A7 7 0 0 1 -14 -7 Z" fill="#e8221a" stroke={C.linha} strokeWidth={2.2} />
              <path d="M0 -7 L14 -7 A7 7 0 0 1 14 7 L0 7 Z" fill="#fffdf8" stroke={C.linha} strokeWidth={2.2} />
            </g>
          ) : (
            <g key={i} transform={`translate(${bx} ${by}) rotate(${f1(g)})`}>
              <path d="M-18 -6 L-11 0 L-18 6 Z M18 -6 L11 0 L18 6 Z" fill={cores[i % 6]} stroke={C.linha} strokeWidth={2} strokeLinejoin="round" />
              <ellipse rx={11} ry={8} fill={cores[i % 6]} stroke={C.linha} strokeWidth={2.2} />
              <path d="M-5 -3 L5 3" stroke="#fff" strokeWidth={2.5} opacity={0.7} strokeLinecap="round" />
            </g>
          );
        })}
      </g>
      <path d={corpo} fill="none" stroke={C.linha} strokeWidth={5} />
      <path d="M-58 -128 L-58 -20" stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
      <path d={rr(-48, -96, 96, 40, 8)} fill="#fffdf6" stroke={C.linha} strokeWidth={3.5} />
      <text x={0} y={-68} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={26} fill="#e8463c">{rotulo}</text>
      <path d={rr(-66, -168, 132, 26, 8)} fill="#e8463c" stroke={C.linha} strokeWidth={4} />
      <path d={`M-74 -158 Q-78 -132 -64 -128 L-40 -150 L0 -148 L40 -150 L64 -128 Q78 -132 74 -158 Q60 -186 0 -184 Q-60 -186 -74 -158 Z`} fill="#fffaf3" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
      {[-48, -16, 16, 48].map((dx) => <rect key={dx} x={dx - 8} y={-178} width={16} height={34} fill="#e8463c" opacity={0.5} />)}
      <path d="M-62 -152 L62 -152" stroke="#e8463c" strokeWidth={4} />
      <path d={`M-10 -150 q-18 ${f1(16 + Math.sin(a * 2) * 3)} -24 28 M10 -150 q18 ${f1(16 + Math.sin(a * 2 + 1) * 3)} 24 28`} stroke="#e8463c" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ====================================================================== FUNDO TÍTULO (cartões de impacto) */
/** presets de cor por assunto: [cor clara dos raios, cor de fundo] */
export const CORES_TITULO = {
  perigo: ["#ff4a5c", "#a8102e"], fungo: ["#ffe6a8", "#e0a23a"], festa: ["#ff4fd8", "#3a0f6a"], forte: ["#ff9a3c", "#8a2a10"],
  bom: ["#8af0c0", "#1f8a6a"], mae: ["#ffd0a8", "#d2604a"], receita: ["#bff3ff", "#2a8ab8"], alerta: ["#ffe14f", "#c43a10"],
} as const;
export type CorTitulo = keyof typeof CORES_TITULO;
/** fundo de impacto 1920x1080: "raios" (sunburst girando), "aneis" (ondas saindo do centro), "listras" (diagonais correndo).
 *  `cor`/`cor2` ou `preset`; `pulso` 0…1 dá um soco de escala; `centro` move o foco. */
export const FundoTitulo: React.FC<{ a: number; tipo?: "raios" | "aneis" | "listras"; preset?: CorTitulo; cor?: string; cor2?: string; vel?: number; n?: number; pulso?: number; centro?: Pt; pontos?: boolean }> = ({
  a, tipo = "raios", preset = "perigo", cor, cor2, vel = 1, n = 20, pulso = 0, centro = [960, 540], pontos = true,
}) => {
  const id = useUid("ft"), idv = useUid("fv");
  const c1 = cor ?? CORES_TITULO[preset][0], c2 = cor2 ?? CORES_TITULO[preset][1];
  const [cx, cy] = centro;
  const esc = 1 + 0.05 * c01(pulso);
  let corpo: React.ReactNode = null;
  if (tipo === "raios") {
    const rot = a * vel * 12, R = 2400;
    corpo = (
      <g transform={`translate(${cx} ${cy}) rotate(${f1(rot)}) scale(${esc})`}>
        {Array.from({ length: n }, (_, i) => {
          const g0 = (i / n) * Math.PI * 2, g1 = ((i + 0.5) / n) * Math.PI * 2;
          return <path key={i} d={`M0 0 L${f1(Math.cos(g0) * R)} ${f1(Math.sin(g0) * R)} L${f1(Math.cos(g1) * R)} ${f1(Math.sin(g1) * R)} Z`} fill={c1} />;
        })}
      </g>
    );
  } else if (tipo === "aneis") {
    const passo = 150, fase = (a * vel * 160) % (passo * 2);
    const aneis = Array.from({ length: 16 }, (_, i) => 2400 - i * passo + fase - passo * 2).filter((r) => r > 0);
    corpo = (
      <g transform={`translate(${cx} ${cy}) scale(${esc})`}>
        {aneis.map((r, i) => <circle key={i} r={f1(r)} fill={Math.round((r - fase) / passo) % 2 ? c1 : c2} />)}
      </g>
    );
  } else {
    const off = (a * vel * 120) % 160;
    corpo = (
      <g transform={`rotate(-24 ${cx} ${cy})`}>
        {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-1400 + i * 160 + off} y={-1200} width={80} height={3600} fill={c1} />)}
      </g>
    );
  }
  return (
    <g>
      <defs>
        <pattern id={id} width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx={13} cy={13} r={4} fill={C.linha} /></pattern>
        <radialGradient id={idv} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={1250}>
          <stop offset="0" stopColor="#fff" stopOpacity={0.5} />
          <stop offset="0.25" stopColor="#fff" stopOpacity={0} />
          <stop offset="0.7" stopColor={C.linha} stopOpacity={0} />
          <stop offset="1" stopColor={C.linha} stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <rect x={-300} y={-300} width={2520} height={1680} fill={c2} />
      {corpo}
      {pontos && <rect x={-300} y={-300} width={2520} height={1680} fill={`url(#${id})`} opacity={0.1} />}
      {Array.from({ length: 9 }, (_, i) => {
        const u = (a * 0.06 * vel + h01(i, 171)) % 1, r = hE(i, 172, 30, 90);
        return <circle key={i} cx={f1(hE(i, 173, 0, 1920) + Math.sin(a + i) * 30)} cy={f1(lerp(1180, -120, u))} r={r} fill="#fff" opacity={0.12} />;
      })}
      <rect x={-300} y={-300} width={2520} height={1680} fill={`url(#${idv})`} />
    </g>
  );
};

/* ====================================================================== FUNDO RECEITA (consultório, luz limpa) */
export const RECEITA = {
  /** centro da prancheta (girada −2°) */
  papel: [960, 540] as Pt,
  /** onde bate o carimbo (centro) */
  carimbo: [1170, 850] as Pt,
  /** linhas manuscritas: y de cada uma (no papel) */
  linhas: [500, 600, 700],
  /** cantos livres p/ personagens: esquerda e direita (pés) */
  esquerda: { x: 300, y: 1040, s: 1 }, direita: { x: 1640, y: 1040, s: 1 },
};
/** prancheta com receita. `escreve` 0…1 escreve as 3 linhas; `carimbo` 0…1 bate o carimbo azul; `linhas` troca o texto. */
export const FundoReceita: React.FC<{ a: number; escreve?: number; carimbo?: number; linhas?: string[]; naCena?: React.ReactNode }> = ({
  a, escreve = 1, carimbo = 0, linhas = ["Antibiótico ....... 1 cápsula", "de 8 em 8 horas, por 7 dias", "tomar ATÉ O FIM"], naCena,
}) => {
  const idc = useUid("rc");
  const cb = c01(carimbo);
  const bate = cb > 0 ? (cb < 0.35 ? 1.8 - (cb / 0.35) * 0.8 : 1 + 0.06 * Math.sin((cb - 0.35) * 20) * (1 - cb)) : 0;
  return (
    <g>
      <rect x={-300} y={-300} width={2520} height={1700} fill="#e6f6f2" />
      {Array.from({ length: 34 }, (_, i) => <rect key={i} x={-280 + i * 80} y={-300} width={40} height={1100} fill="#dcf0eb" />)}
      <Halo x={260} y={60} r={520} cor="#ffffff" op={0.6} />
      <path d="M-300 -300 L500 -300 L1300 900 L200 900 Z" fill="#fff" opacity={0.2} />
      {/* diploma + plantinha */}
      <g transform="translate(110 120) rotate(-2)">
        <path d={rr(0, 0, 300, 220, 8)} fill="#c98a52" stroke={C.linha} strokeWidth={6} />
        <rect x={18} y={18} width={264} height={184} fill="#fffdf2" stroke={C.linha} strokeWidth={3} />
        <text x={150} y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={34} fill="#2a8ab8">DIPLOMA</text>
        <path d="M60 104 L240 104 M60 128 L240 128 M60 152 L200 152" stroke="#c9c0b0" strokeWidth={4} />
        <circle cx={232} cy={168} r={20} fill="#e8463c" stroke={C.linha} strokeWidth={3} />
      </g>
      <rect x={-300} y={860} width={2520} height={500} fill="#ead2ac" />
      <path d="M-300 860 L2220 860" stroke={C.linha} strokeWidth={6} />
      <rect x={-300} y={866} width={2520} height={16} fill="#f6e2c2" />
      <g transform="translate(1660 860)">
        <path d="M-60 0 L-50 -90 L50 -90 L60 0 Z" fill="#fffdf6" stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
        {[-30, -8, 14, 34].map((dx, i) => <path key={i} d={`M${dx * 0.4} -90 Q${dx * 2} ${-170 - i * 12} ${dx * 1.6 + 10} ${-260 + i * 10}`} stroke={C.linha} strokeWidth={12} fill="none" strokeLinecap="round" />)}
        {[-30, -8, 14, 34].map((dx, i) => <path key={"f" + i} d={`M${dx * 0.4} -90 Q${dx * 2} ${-170 - i * 12} ${dx * 1.6 + 10} ${-260 + i * 10}`} stroke="#5fbf6a" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      </g>
      {/* prancheta */}
      <g transform="rotate(-2 960 540)">
        <Massa d={rr(560, 50, 800, 980, 30)} cor="#c98d55" sombra="#9a6232" luz={14} brilho={[620, 160, 16, 80, 0]} corBrilho="#f2c48f" sw={6} />
        <path d={rr(600, 130, 720, 870, 8)} fill="#fffdf7" stroke={C.linha} strokeWidth={4} />
        <path d={rr(840, 30, 240, 100, 20)} fill="#c9d3de" stroke={C.linha} strokeWidth={6} />
        <path d={rr(880, 50, 160, 40, 14)} fill="#eef2f6" stroke={C.linha} strokeWidth={3.5} />
        <circle cx={880} cy={110} r={7} fill={C.metalS} stroke={C.linha} strokeWidth={2.5} /><circle cx={1040} cy={110} r={7} fill={C.metalS} stroke={C.linha} strokeWidth={2.5} />
        {/* cabeçalho */}
        <path d="M640 190 h22 v-22 h24 v22 h22 v24 h-22 v22 h-24 v-22 h-22 Z" fill="#2bb3a0" stroke={C.linha} strokeWidth={3.5} />
        <text x={730} y={226} fontFamily={FONTE.titulo} fontSize={66} fill="#1f8f80">RECEITUÁRIO</text>
        <path d="M640 260 L1280 260" stroke="#2bb3a0" strokeWidth={5} />
        <text x={640} y={316} fontFamily={FONTE.legenda} fontWeight={800} fontSize={26} fill="#8a8a8a">PACIENTE:</text>
        <text x={810} y={322} fontFamily={FONTE.mao} fontSize={60} fill="#1f4fa8">Você</text>
        <text x={640} y={400} fontFamily={FONTE.legenda} fontWeight={800} fontSize={26} fill="#8a8a8a">USO ORAL</text>
        {[440, 540, 640, 740].map((y) => <path key={y} d={`M630 ${y + 76} L1290 ${y + 76}`} stroke="#d8e6f2" strokeWidth={2.5} />)}
        {linhas.map((s, i) => {
          const pr = c01(escreve * linhas.length - i);
          if (pr <= 0) return null;
          return (
            <g key={i}>
              <clipPath id={`${idc}${i}`}><rect x={630} y={RECEITA.linhas[i] - 60} width={f1(660 * pr)} height={90} /></clipPath>
              <text x={640} y={RECEITA.linhas[i]} fontFamily={FONTE.mao} fontSize={62} fill={i === 2 ? "#e2332f" : "#1f4fa8"} clipPath={`url(#${idc}${i})`}>{s}</text>
            </g>
          );
        })}
        {escreve >= 0.999 && <path d="M700 806 q30 -60 50 -10 q20 50 50 -20 q20 -40 40 10 q30 40 60 -30 q10 -20 40 0" stroke="#1f4fa8" strokeWidth={5} fill="none" strokeLinecap="round" />}
        <path d="M680 850 L1000 850" stroke={C.linha} strokeWidth={2.5} />
        <text x={840} y={884} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={18} fill="#8a8a8a">Dra. Saúde · CRM 00000</text>
        {bate > 0 && (
          <g transform={`translate(${RECEITA.carimbo[0]} ${RECEITA.carimbo[1]}) rotate(-14) scale(${Math.round(bate * 130) / 100})`} opacity={Math.min(1, cb * 3)}>
            <circle r={96} fill="none" stroke="#2a6fd1" strokeWidth={8} opacity={0.85} />
            <circle r={78} fill="none" stroke="#2a6fd1" strokeWidth={3} opacity={0.85} />
            <path d="M-38 4 L-10 32 L44 -28" stroke="#2a6fd1" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
            <text x={0} y={-46} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill="#2a6fd1">COM RECEITA</text>
            <text x={0} y={66} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={18} fill="#2a6fd1">CRM 00000</text>
          </g>
        )}
      </g>
      {/* estetoscópio na mesa + caneta */}
      <g>
        <path d="M1380 960 Q1420 880 1500 900 Q1600 930 1580 1000 Q1560 1060 1480 1040" stroke={C.linha} strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d="M1380 960 Q1420 880 1500 900 Q1600 930 1580 1000 Q1560 1060 1480 1040" stroke="#2bb3a0" strokeWidth={10} fill="none" strokeLinecap="round" />
        <circle cx={1466} cy={1042} r={30} fill={C.metal} stroke={C.linha} strokeWidth={5} />
        <circle cx={1466} cy={1042} r={18} fill={C.metalB} stroke={C.linha} strokeWidth={3} />
        <path d="M1380 960 L1340 930 M1380 960 L1350 990" stroke={C.linha} strokeWidth={8} strokeLinecap="round" />
        <g transform={`translate(420 960) rotate(${f1(-18 + Math.sin(a * 0.5) * 1)})`}>
          <path d={rr(-120, -10, 220, 20, 10)} fill="#2a6fd1" stroke={C.linha} strokeWidth={4} />
          <path d="M100 -10 L136 0 L100 10 Z" fill="#fffdf6" stroke={C.linha} strokeWidth={3.5} strokeLinejoin="round" />
          <rect x={-80} y={-16} width={60} height={8} rx={3} fill={C.metal} stroke={C.linha} strokeWidth={2.5} />
        </g>
      </g>
      {naCena}
    </g>
  );
};

void Risco;
