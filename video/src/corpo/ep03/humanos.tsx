// EP. 03 — HUMANOS NOVOS (lote B): MÃE e FILHO. Mesmo sistema de rosto dos humanos do ep. 02 (RostoH), mas pessoas novas.
//
// ─── MÃE ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
// Mãe brasileira de meia-idade, baixinha e "pera" (quadril largo), bochechuda. LENÇO VERMELHO de bolinhas com nó de orelhinha no
// alto e 3 BOBES (rosa, azul, amarelo) aparecendo na testa; cabelo castanho-escuro cacheado nas laterais, brinco de ARGOLA dourada
// (balança com `a`), pinta na bochecha, sobrancelha GROSSA de "eu avisei". VESTIDO LILÁS de bolinhas com golinha branca, AVENTAL
// FLORIDO creme (babado embaixo, bolso com COLHER DE PAU), chinelo de dedo azul/branco no pé — e quando está com o chinelo NA MÃO
// (`chinelo` definido) o pé direito fica descalço (gag).
// MEDIDAS (escala 1): pés na origem, y negativo pra cima. Altura ≈ 376 (nó do lenço −376; topo do lenço −356; olhos −254;
// ombros −176; cintura do avental −124; barra do vestido −62). Tronco ±62, quadril ±92. ≈ 92% do FILHO.
// MÃOS: padrão maoE [−90,−80], maoD [90,−80] (braço com cotovelo de verdade, IK de 2 segmentos ombro→cotovelo→mão: `ikAuto`).
// PROPS: expr (ExprMae) · olhar · pisca · boca (fala) · vira −1…1 · incl (°, pivô no quadril) · passo · s · sombra · a
//   cruza 0…1     braços cruzados (as mãos vão pros cotovelos opostos; >0,5 = desenho cruzado)
//   cintura 0…1   mãos na cintura (punho no quadril, cotovelo pra fora): a pose de "tô esperando"
//   chinelo 0…1   chinelo NA MÃO DIREITA: 0 = pendurado do lado, 1 = braço erguido APONTANDO com o chinelo (pra cima/direita).
//                 `chineloAng` (°) sobrescreve o ângulo do chinelo (0 = sola apontando pra direita, 90 = pra baixo).
//   joinha 0…1    MÃO ESQUERDA sobe e vira joinha (polegar pra cima) a partir de 0,5.
//   veia 0…1      veia de raiva na testa (automática em expr "grita") · suor 0…1 · coracoes 0…1 (corações subindo, "carinho")
//   objE / objD   objeto na mão (desenhado na posição da mão, ANTES da mão). Com chinelo>… o objD é ignorado.
// EXPRESSÕES (ExprMae = ExprH + 5 próprias): "desconfiada" (olho meio fechado + sobrancelha erguida + boca torta — o "eu avisei"),
//   "grita" ("NÃO É BALA!": brava, boca escancarada, veia), "sermao" (determinada falando — use `boca` com tagarela),
//   "orgulho" (piscadinha + sorriso), "carinho" (olhos fechados felizes + bochecha + corações).
//
// ─── FILHO ───────────────────────────────────────────────────────────────────────────────────────────────────────────
// Adulto jovem (~25), magrelo, cabeça de OVO com cabelo preto BAGUNÇADO (tufos pontudos + 2 fios rebeldes que balançam),
// CAMISETA LISTRADA azul-royal/creme com bolsinho no peito (lenços de papel saindo quando gripado), CALÇA DE MOLETOM grafite com
// punho e cordão, PANTUFAS DE DINOSSAURO verdes (olhinhos, dentinhos e espinhos laranja). Gripado: nariz VERMELHO, coriza
// escorrendo (gota que desce e "funga" de volta com `a`), olheira, bochecha de febre.
// MEDIDAS (escala 1): pés na origem. Altura ≈ 405 (fios rebeldes −430; topo do cabelo −404; olhos −288; nariz −270; ombros −198;
// barra da camiseta −102; punho da calça −30). Tronco ±66 (≈ altura do ELE do ep. 02, mas magro).
// MÃOS: padrão maoE [−92,−84], maoD [92,−84]. Polegar/celular: ponha <CelularEnvio mao/> em objD com `objFrente` (o celular
// desenha o próprio polegar por cima da tela).
// PROPS: expr (ExprFilho) · olhar · pisca · boca · vira · incl · passo (−1…1; use cicloAndar) · s · sombra · a
//   gripe 0…1     nariz vermelho + coriza + olheira + febre · lencoBolso (padrão: gripe>0,3)
//   espirro 0…1   0→0,7 antecipação "aaa…" (cabeça vai pra trás, olho fecha, boca abre, narina abre) · 0,7→0,8 TCHIM (cabeça
//                 pra frente, olhos > <, borrifo) · 0,8→1 volta. Use espirroCurva(a, tTchim) pra gerar o valor a partir do tempo.
//   assoa 0…1     mão esquerda leva o LENÇO ao nariz (assoando) · termometro (termômetro no canto da boca)
//   congela 0…1   congelado de susto: tremedeira + risquinhos (use com expr "congelado") · suor · vergonha
//   objE / objD · objFrente (desenha os objetos DEPOIS das mãos — celular com polegar, pote na frente da mão)
// EXPRESSÕES (ExprFilho = ExprH + 5 próprias): "culpado" (sem graça + vergonha), "congelado" (pânico + olho tremendo),
//   "aaa" (pré-espirro), "tchim" (espirrando), "doente" (olho pesado de gripe).
import React from "react";
import { C, Em, Mao, Massa, Membro, Pt, Risco, SombraChao, SW, SWD, c01, lerp, useUid } from "../base";
import { ExprH, RostoH, SuorTesta } from "../personagens/humanos";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
const mix = (c1: string, c2: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * c01(t)).toString(16).padStart(2, "0")).join("");
};

/* ================================================================== UTILITÁRIOS DE ANIMAÇÃO */

/** IK de 2 segmentos: ombro S → mão H, com segmentos L1/L2. `dobra` +1/−1 escolhe o lado do cotovelo
 *  (braço ESQUERDO do personagem = +1, DIREITO = −1 → cotovelo pra fora/baixo). Mão fora de alcance: braço estica (cartoon). */
export const ikBraco = (S: Pt, H: Pt, L1: number, L2: number, dobra: number): Pt => {
  const dx = H[0] - S[0], dy = H[1] - S[1];
  const d0 = Math.hypot(dx, dy) || 1;
  if (d0 >= L1 + L2 - 0.5) return [S[0] + (dx * L1) / (L1 + L2), S[1] + (dy * L1) / (L1 + L2)];
  const d = Math.max(Math.abs(L1 - L2) + 1, d0);
  const aa = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, L1 * L1 - aa * aa));
  const ux = dx / d0, uy = dy / d0;
  return [S[0] + ux * aa - uy * h * dobra, S[1] + uy * aa + ux * h * dobra];
};
/** IK com cotovelo automático: escolhe o lado em que o cotovelo fica mais BAIXO e mais PRA FORA.
 *  `lado` = −1 braço esquerdo do personagem (x negativo), +1 braço direito. */
export const ikAuto = (S: Pt, H: Pt, L1: number, L2: number, lado: number): Pt => {
  const c1 = ikBraco(S, H, L1, L2, 1), c2 = ikBraco(S, H, L1, L2, -1);
  const sc = (c: Pt) => c[1] + 0.5 * lado * c[0];
  return sc(c1) >= sc(c2) ? c1 : c2;
};

/** espirro a partir do tempo: devolve 0…1 para a prop `espirro`, com o TCHIM em `t` (antecipação de 0,9 s, volta em 0,6 s) */
export const espirroCurva = (a: number, t: number, prep = 0.9, volta = 0.6) => {
  if (a < t - prep || a > t + 0.12 + volta) return 0;
  if (a < t) return 0.7 * Math.pow(c01((a - (t - prep)) / prep), 1.6);
  if (a < t + 0.12) return 0.7 + 0.1 * ((a - t) / 0.12);
  return 0.8 + 0.2 * ((a - t - 0.12) / volta);
};

/** ciclo de caminhada: passo (−1…1), sobe-desce do corpo (dy ≤ 0) e balanço dos braços (−1…1). `vel` = passos/s */
export const cicloAndar = (a: number, vel = 1.8) => {
  const f = a * vel * Math.PI;
  return { passo: Math.sin(f), dy: -Math.abs(Math.cos(f)) * 9, braco: -Math.sin(f) };
};

/* ================================================================== PEÇAS COMUNS */

/** sombra de volume por cima de estampa (listras, flores): crescente embaixo/direita recortado na forma `d` */
const SombraSobre: React.FC<{ d: string; luz: number; cor: string; op?: number }> = ({ d, luz, cor, op = 0.28 }) => {
  const id = useUid("ss");
  return (
    <g>
      <mask id={id} maskUnits="userSpaceOnUse" x={-600} y={-900} width={1200} height={1200}>
        <path d={d} fill="#fff" />
        <path d={d} fill="#000" transform={`translate(${-luz * 0.75} ${-luz})`} />
      </mask>
      <path d={d} fill={cor} opacity={op} mask={`url(#${id})`} />
    </g>
  );
};

/** mão em JOINHA (polegar pra cima), punho de frente. Origem = centro do punho. r ≈ 16. `lado` espelha. */
export const MaoJoinha: React.FC<{ r?: number; cor?: string; sombra?: string; lado?: number; rot?: number }> = ({ r = 16, cor = C.pele, sombra = C.peleS, lado = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${lado} 1)`}>
    {/* polegar pra cima */}
    <Massa d={`M${-r * 0.55} ${-r * 0.5} C${-r * 0.62} ${-r * 1.6} ${-r * 0.45} ${-r * 2.05} ${-r * 0.05} ${-r * 2.05} C${r * 0.35} ${-r * 2.05} ${r * 0.42} ${-r * 1.6} ${r * 0.3} ${-r * 0.55} Z`}
      cor={cor} sombra={sombra} luz={3} brilho={[-r * 0.2, -r * 1.6, r * 0.12, r * 0.3, 0]} corBrilho="#fff" sw={SW * 0.85} />
    {/* punho */}
    <Massa d={`M${-r} ${-r * 0.6} C${-r} ${-r * 0.95} ${r * 0.9} ${-r * 0.95} ${r} ${-r * 0.5} C${r * 1.15} ${r * 0.2} ${r} ${r * 0.95} ${0} ${r * 0.98} C${-r * 1.05} ${r * 0.95} ${-r * 1.12} ${r * 0.2} ${-r} ${-r * 0.6} Z`}
      cor={cor} sombra={sombra} luz={r * 0.35} brilho={[-r * 0.35, -r * 0.3, r * 0.3, r * 0.2]} corBrilho="#fff" sw={SW * 0.9} />
    {/* dedos dobrados */}
    {[-0.15, 0.25, 0.62].map((y, i) => <Risco key={i} d={`M${r * 0.05} ${r * y} L${r * 0.85} ${r * (y - 0.05)}`} sw={2.4} cor={sombra} />)}
  </g>
);

/** lenço de papel (amassadinho). Origem = centro. ~ 46 × 40. `usado` 0…1 amassa mais. */
export const LencoPapel: React.FC<{ usado?: number; rot?: number }> = ({ usado = 0, rot = 0 }) => {
  const k = c01(usado);
  return (
    <g transform={`rotate(${rot})`}>
      <Massa d={`M-22 ${-6 + k * 6} C-26 -20 -10 -24 -2 ${-18 + k * 4} C6 -26 24 -22 22 -8 C28 2 24 16 12 18 C2 ${24 - k * 6} -14 22 -18 12 C-28 8 -26 ${-2 + k * 4} -22 ${-6 + k * 6} Z`}
        cor="#ffffff" sombra="#d9e4ee" luz={5} brilho={[-8, -12, 6, 3]} sw={SW * 0.8}>
        <Risco d="M-10 -6 L2 2 M6 -10 L10 4 M-6 8 L6 12" sw={2} cor="#c4d2df" />
      </Massa>
    </g>
  );
};

/* ================================================================== MÃE */

export type ExprMae = ExprH | "desconfiada" | "grita" | "sermao" | "orgulho" | "carinho";

export const COR_MAE = {
  vestido: "#a888e0", vestidoS: "#7a5bb8", vestidoB: "#d9c9fa", bolinha: "#f3ecff",
  avental: "#fff4d6", aventalS: "#ead3a2", aventalB: "#ffffff", babado: "#ff9fb8", babadoS: "#e0708f",
  flor: "#ff6f91", flor2: "#ffb13b", folha: "#5fbf6a", miolo: "#ffd84a",
  lenco: "#e8384f", lencoS: "#ad1f38", lencoB: "#ff8c96",
  cabelo: "#3b2420", cabeloS: "#1f110f", cabeloB: "#6e4a40",
  bobe1: "#ff8fc0", bobe2: "#6cc6ff", bobe3: "#ffd23f",
  ouro: "#f5c242", ouroS: "#b88620",
  chinelo: "#2f6fd6", chineloS: "#1f4c9c", chineloTop: "#f6f7fb", tira: "#2f6fd6",
  colher: "#d39a5a", colherS: "#9a6431",
} as const;
const KM = COR_MAE;
const HY_M = -258, HRX_M = 86, HRY_M = 79;

/** contorno da cabeça da mãe: redonda e bochechuda (mais larga embaixo) */
const cabecaMae = (cx: number) => {
  const N = 56;
  let d = "";
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const larg = s > 0 ? 1 + 0.06 * s - 0.1 * s * s * s * s : 1 - 0.06 * s * s;
    d += (i ? " L" : "M") + f1(cx + c * HRX_M * larg) + " " + f1(HY_M + s * HRY_M * (s > 0 ? 0.96 : 1));
  }
  return d + " Z";
};

/** chinelo de dedo azul/branco (vista de cima/3-4). Origem = centro da sola; aponta para +x. ~ 92 × 38 */
export const ChineloMae: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    {/* sola: base azul + face branca */}
    <Massa d="M-46 0 C-46 -16 -30 -19 -10 -17 C12 -21 46 -20 47 0 C46 20 12 21 -10 17 C-30 19 -46 16 -46 0 Z" cor={KM.chinelo} sombra={KM.chineloS} luz={5} brilho={null} sw={SW * 0.9} />
    <Massa d="M-40 -2 C-40 -13 -28 -14 -10 -12 C10 -16 40 -15 41 -2 C40 12 10 13 -10 11 C-28 13 -40 10 -40 -2 Z" cor={KM.chineloTop} sombra="#d5dcea" luz={3} brilho={[-20, -6, 12, 3, 0]} sw={SW * 0.6}>
      {/* textura de arroz da palmilha */}
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-30 + (i % 7) * 10} cy={i < 7 ? -4 : 4} r={1.4} fill="#c9d1e2" />)}
    </Massa>
    {/* tira em V */}
    <path d="M26 0 L-6 -13 M26 0 L-6 13" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
    <path d="M26 0 L-6 -13 M26 0 L-6 13" stroke={KM.tira} strokeWidth={4.6} strokeLinecap="round" />
    <circle cx={26} cy={0} r={4} fill={KM.chineloS} stroke={C.linha} strokeWidth={2} />
  </g>
);

/** pé da mãe (de lado, 3/4), com ou sem chinelo. lado 1 = direito */
const PeMae: React.FC<{ x: number; y: number; lado: number; descalco?: boolean }> = ({ x, y, lado, descalco }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${lado} 1)`}>
    {!descalco && (
      <g>
        <Massa d="M-20 0 C-24 -7 -16 -10 -4 -10 L30 -10 C44 -10 46 6 32 7 L-14 7 C-22 7 -24 4 -20 0 Z" cor={KM.chinelo} sombra={KM.chineloS} luz={3} brilho={null} sw={SW * 0.85} />
        <path d="M-18 -4 L40 -4" stroke={KM.chineloTop} strokeWidth={4} strokeLinecap="round" />
      </g>
    )}
    <Massa d="M-16 -8 C-18 -26 -2 -32 10 -26 C22 -24 34 -20 37 -12 C39 -6 35 -4 29 -4 L-10 -4 C-16 -4 -17 -5 -16 -8 Z" cor={C.pele} sombra={C.peleS} luz={4} brilho={[0, -21, 7, 3]} corBrilho={C.peleB} sw={SW * 0.85} />
    {[[23, -7, 4.2], [29, -7.5, 4.4], [34.5, -8.5, 4.8]].map(([cx, cy, r], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r={r} fill={C.pele} stroke={C.linha} strokeWidth={2.3} />
        {/* esmalte vermelho */}
        <circle cx={cx + 0.6} cy={cy - 0.8} r={r * 0.45} fill="#e8384f" />
      </g>
    ))}
    {!descalco && (
      <g>
        <path d="M27 -10 L6 -24 M27 -10 L10 -6" stroke={C.linha} strokeWidth={8.5} strokeLinecap="round" />
        <path d="M27 -10 L6 -24 M27 -10 L10 -6" stroke={KM.tira} strokeWidth={4.2} strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** florzinha da estampa do avental */
const Florzinha: React.FC<{ x: number; y: number; r: number; cor: string; rot?: number }> = ({ x, y, r, cor, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse cx={r * 1.1} cy={r * 0.5} rx={r * 0.75} ry={r * 0.35} fill={KM.folha} transform={`rotate(30 ${r * 1.1} ${r * 0.5})`} />
    {[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={Math.cos((g * Math.PI) / 180) * r * 0.62} cy={Math.sin((g * Math.PI) / 180) * r * 0.62} r={r * 0.5} fill={cor} />)}
    <circle r={r * 0.36} fill={KM.miolo} />
  </g>
);

/** bobe (rolinho de cabelo) visto de frente: cilindro deitado com furinhos. Origem = centro. */
const Bobe: React.FC<{ x: number; y: number; w: number; h: number; cor: string; rot?: number }> = ({ x, y, w, h, cor, rot = 0 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot})`}>
    <Massa d={`M${-w / 2 + h * 0.3} ${-h / 2} L${w / 2 - h * 0.3} ${-h / 2} A${h * 0.3} ${h / 2} 0 0 1 ${w / 2 - h * 0.3} ${h / 2} L${-w / 2 + h * 0.3} ${h / 2} A${h * 0.3} ${h / 2} 0 0 1 ${-w / 2 + h * 0.3} ${-h / 2} Z`}
      cor={cor} sombra={mix(cor, C.linha, 0.3)} luz={4} brilho={[-w * 0.18, -h * 0.22, w * 0.2, h * 0.1, 0]} sw={SW * 0.8}>
      {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={-w / 2 + h * 0.6 + (i * (w - h * 1.2)) / 3} cy={h * 0.08} r={h * 0.1} fill={mix(cor, C.linha, 0.45)} />)}
    </Massa>
    <ellipse cx={w / 2 - h * 0.3} cy={0} rx={h * 0.22} ry={h * 0.42} fill={mix(cor, C.linha, 0.25)} stroke={C.linha} strokeWidth={2.4} />
  </g>
);

export type MaeProps = {
  expr?: ExprMae; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoE?: boolean; dedoD?: boolean; passo?: number;
  s?: [number, number]; sombra?: boolean; a?: number;
  cruza?: number; cintura?: number; chinelo?: number; chineloAng?: number; joinha?: number;
  veia?: number; suor?: number; coracoes?: number; vergonha?: number;
  objE?: React.ReactNode; objD?: React.ReactNode;
};

/** altura e pontos úteis da Mãe (escala 1, em pé) */
export const MAE = { altura: 376, olhos: -254, ombroE: [-56, -176] as Pt, ombroD: [56, -176] as Pt, maoE: [-90, -80] as Pt, maoD: [90, -80] as Pt, cabeca: [0, -258] as Pt };

export const Mae: React.FC<MaeProps> = ({
  expr = "neutro", olhar = [0, 0], pisca = 0, boca = 0, vira = 0, incl = 0, maoE, maoD, fechaE = 0.5, fechaD = 0.5, dedoE, dedoD,
  passo = 0, s = [1, 1], sombra = true, a = 0, cruza = 0, cintura = 0, chinelo, chineloAng, joinha = 0, veia, suor = 0, coracoes, vergonha = 0, objE, objD,
}) => {
  const temChinelo = chinelo !== undefined;
  const ch = temChinelo ? c01(chinelo!) : 0;
  const cz = c01(cruza), jn = c01(joinha);
  const bx = vira * 8, fx = vira * 46;
  // expressão → RostoH
  let eBase: ExprH = expr as ExprH, bocaR = boca, piscaR = pisca, semBoca = false;
  if (expr === "desconfiada") { eBase = "maroto"; semBoca = true; }
  if (expr === "grita") { eBase = "bravo"; semBoca = true; }
  if (expr === "sermao") { eBase = "determinado"; bocaR = boca; }
  if (expr === "orgulho") eBase = "piscadinha";
  if (expr === "carinho") { eBase = "feliz"; piscaR = 1; }
  const vv = veia ?? (expr === "grita" ? 1 : 0);
  const cor = coracoes ?? (expr === "carinho" ? 1 : 0);
  const verg = Math.max(vergonha, expr === "carinho" ? 0.45 : 0);
  const gritaTreme = expr === "grita" ? Math.sin(a * 60) * 1.6 : 0;

  // ombros e mãos
  const oE: Pt = [-56 + bx, -176], oD: Pt = [56 + bx, -176];
  const ci = c01(cintura);
  let mE: Pt = maoE ?? [lerp(-90, -64, ci), lerp(-80, -122, ci)];
  let mD: Pt = maoD ?? [lerp(90, 64, ci), lerp(-80, -122, ci)];
  if (temChinelo && !maoD) mD = [lerp(90, 150, ch), lerp(-80, -268, ch)];
  if (jn > 0) mE = [lerp(mE[0], -104, jn), lerp(mE[1], -196, jn)];
  const cruzE: Pt = [42 + bx, -152], cruzD: Pt = [-46 + bx, -146];
  if (cz > 0) { mE = [lerp(mE[0], cruzE[0], cz), lerp(mE[1], cruzE[1], cz)]; if (!temChinelo || ch < 0.01) mD = [lerp(mD[0], cruzD[0], cz), lerp(mD[1], cruzD[1], cz)]; }
  const L1 = 56, L2 = 58;
  const cE = cz > 0.5 ? ([-70 + bx, -128] as Pt) : ci > 0.5 && !maoE && jn < 0.01 ? ([-104, -150] as Pt) : ikAuto(oE, mE, L1, L2, -1);
  const cD = cz > 0.5 && ch < 0.01 ? ([72 + bx, -124] as Pt) : ci > 0.5 && !maoD && !temChinelo ? ([104, -150] as Pt) : ikAuto(oD, mD, L1, L2, 1);
  const angE = (Math.atan2(mE[1] - cE[1], mE[0] - cE[0]) * 180) / Math.PI;
  const angD = (Math.atan2(mD[1] - cD[1], mD[0] - cD[0]) * 180) / Math.PI;

  const braco = (o: Pt, c: Pt, m: Pt, lado: number) => {
    const ang = (Math.atan2(c[1] - o[1], c[0] - o[0]) * 180) / Math.PI;
    return (
      <g>
        <Membro de={o} ate={c} larg={21} cor={C.pele} k={0.04} lado={lado} />
        <Membro de={c} ate={m} larg={20} cor={C.pele} k={0.04} lado={lado} />
        {/* manguinha do vestido */}
        <g transform={`translate(${f1(o[0])} ${f1(o[1])}) rotate(${f1(ang)})`}>
          <Massa d="M-8 -20 C8 -22 26 -21 32 -18 C37 -8 37 8 32 18 C26 21 8 22 -8 20 C-15 9 -15 -9 -8 -20 Z" cor={KM.vestido} sombra={KM.vestidoS} luz={6} brilho={[4, -12, 8, 3, 0]} corBrilho={KM.vestidoB} sw={SW * 0.9}>
            <path d="M28 -20 L28 20" stroke={KM.bolinha} strokeWidth={4} />
          </Massa>
        </g>
      </g>
    );
  };

  /* ---------- corpo: vestido + avental */
  const dVest = "M-26 -192 C-42 -188 -56 -186 -62 -174 C-68 -152 -62 -132 -60 -120 C-74 -100 -88 -82 -92 -62 C-60 -53 60 -53 92 -62 C88 -82 74 -100 60 -120 C62 -132 68 -152 62 -174 C56 -186 42 -188 26 -192 C14 -182 -14 -182 -26 -192 Z";
  const dAvental = "M-34 -168 C-12 -172 12 -172 34 -168 L38 -126 C54 -110 62 -92 66 -70 Q33 -62 0 -64 Q-33 -62 -66 -70 C-62 -92 -54 -110 -38 -126 Z";
  const flores: [number, number, number, string, number][] = [[-18, -154, 6, KM.flor, 10], [16, -146, 5, KM.flor2, -20], [-2, -134, 4.5, KM.flor, 40], [-40, -104, 6.5, KM.flor2, 0], [-6, -96, 7, KM.flor, 25], [36, -106, 5, KM.flor, -15], [-28, -80, 5.5, KM.flor, 60], [10, -78, 6, KM.flor2, -40], [48, -82, 5, KM.flor2, 15], [-54, -80, 4, KM.flor, 0]];
  const corpo = (
    <g transform={`translate(${bx} 0)`}>
      <Massa d={dVest} cor={KM.vestido} sombra={KM.vestidoS} luz={14} brilho={[-40, -160, 12, 22, 14]} corBrilho={KM.vestidoB}>
        {Array.from({ length: 30 }, (_, i) => { const x = -84 + (i % 6) * 34 + (Math.floor(i / 6) % 2) * 17, y = -184 + Math.floor(i / 6) * 26; return <circle key={i} cx={x} cy={y} r={4} fill={KM.bolinha} opacity={0.85} />; })}
      </Massa>
      {/* golinha branca */}
      <g transform={`translate(${vira * 10} 0)`}>
        {[-1, 1].map((l) => <Massa key={l} d={`M0 -186 C${l * 10} -186 ${l * 26} -192 ${l * 30} -190 C${l * 34} -180 ${l * 24} -170 ${l * 8} -172 C${l * 3} -174 0 -180 0 -186 Z`} cor={C.branco} sombra="#e2dcef" luz={3} brilho={null} sw={SW * 0.75} />)}
      </g>
      {/* alças do avental (por trás do pescoço) */}
      <Risco d="M-30 -168 L-20 -190 M30 -168 L20 -190" sw={7} />
      <Risco d="M-30 -168 L-20 -190 M30 -168 L20 -190" sw={3} cor={KM.babado} />
      {/* avental florido */}
      <Massa d={dAvental} cor={KM.avental} sombra={KM.aventalS} luz={9} brilho={[-18, -150, 8, 12, 10]} corBrilho={KM.aventalB}>
        {flores.map(([x, y, r, c, rot], i) => <Florzinha key={i} x={x} y={y} r={r} cor={c} rot={rot} />)}
      </Massa>
      {/* babado (ondinhas) na barra do avental */}
      <path d={Array.from({ length: 9 }, (_, i) => { const x0 = -66 + i * 14.7, x1 = x0 + 14.7; const y0 = -70 + Math.abs(x0) * 0.012 * 8 * 0 + 6 * Math.pow(Math.abs(x0) / 66, 2) * -1, y1 = -70 + 6 * Math.pow(Math.abs(x1) / 66, 2) * -1; return `${i ? "" : `M${f1(x0)} ${f1(y0 + 8)}`} Q${f1((x0 + x1) / 2)} ${f1((y0 + y1) / 2 + 22)} ${f1(x1)} ${f1(y1 + 8)}`; }).join(" ")}
        fill={KM.babado} stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
      {/* cós do avental + laço do lado */}
      <Massa d="M-40 -132 C-14 -128 14 -128 40 -132 L42 -120 C14 -116 -14 -116 -42 -120 Z" cor={KM.babado} sombra={KM.babadoS} luz={3} brilho={null} sw={SW * 0.8} />
      <g transform="translate(46 -124)">
        <Massa d="M0 0 C10 -16 26 -14 24 -2 C26 10 10 12 0 0 Z" cor={KM.babado} sombra={KM.babadoS} luz={3} brilho={null} sw={SW * 0.75} />
        <path d="M2 2 Q10 20 6 30 M2 2 Q18 18 22 26" fill="none" stroke={C.linha} strokeWidth={7} strokeLinecap="round" />
        <path d="M2 2 Q10 20 6 30 M2 2 Q18 18 22 26" fill="none" stroke={KM.babado} strokeWidth={3} strokeLinecap="round" />
        <circle cx={1} cy={0} r={5} fill={KM.babadoS} stroke={C.linha} strokeWidth={2.4} />
      </g>
      {/* bolso com colher de pau */}
      <g transform="translate(-30 -100)">
        <g transform="rotate(-14)">
          <path d="M0 4 L2 -46" stroke={C.linha} strokeWidth={11} strokeLinecap="round" />
          <path d="M0 4 L2 -46" stroke={KM.colher} strokeWidth={5.5} strokeLinecap="round" />
          <Massa d="M2 -44 C-10 -48 -10 -70 2 -72 C14 -70 14 -48 2 -44 Z" cor={KM.colher} sombra={KM.colherS} luz={3} brilho={[-1, -62, 3, 5, 0]} sw={SW * 0.8} />
        </g>
        <Massa d="M-20 -12 L20 -12 L18 14 C10 20 -10 20 -18 14 Z" cor={KM.avental} sombra={KM.aventalS} luz={3} brilho={null} sw={SW * 0.85}>
          <Florzinha x={4} y={2} r={5} cor={KM.flor} />
        </Massa>
        <path d="M-18 -6 L18 -6" stroke={KM.babado} strokeWidth={3} strokeDasharray="4 4" />
      </g>
    </g>
  );

  /* ---------- cabeça */
  const brinco = (l: number) => {
    const ang = Math.sin(a * 3.1 + l) * 10 + (expr === "grita" ? Math.sin(a * 25) * 12 : 0);
    return (
      <g transform={`translate(${l * (HRX_M - 4) + vira * 12} ${HY_M + 32}) rotate(${ang})`}>
        <circle cx={0} cy={15} r={13} fill="none" stroke={C.linha} strokeWidth={8} />
        <circle cx={0} cy={15} r={13} fill="none" stroke={KM.ouro} strokeWidth={4} />
        <path d="M-9 8 A11 11 0 0 1 4 3" fill="none" stroke="#fff6c8" strokeWidth={2} strokeLinecap="round" />
      </g>
    );
  };
  const cabeca = (
    <g transform={`translate(${gritaTreme} 0)`}>
      {/* cabelo de trás: volume cacheado nas laterais */}
      <g transform={`translate(${vira * 10} 0)`}>
        {[-1, 1].map((l) => (
          <Massa key={l} d={`M${l * 60} ${HY_M - 64} C${l * 104} ${HY_M - 70} ${l * 118} ${HY_M - 30} ${l * 108} ${HY_M - 2} C${l * 120} ${HY_M + 16} ${l * 108} ${HY_M + 40} ${l * 90} ${HY_M + 34} C${l * 80} ${HY_M + 10} ${l * 74} ${HY_M - 30} ${l * 60} ${HY_M - 64} Z`}
            cor={KM.cabelo} sombra={KM.cabeloS} luz={6} brilho={[l * 96, HY_M - 34, 6, 9, 0]} corBrilho={KM.cabeloB} />
        ))}
      </g>
      {/* orelhas */}
      {[-1, 1].map((l) => (l * vira < 0.55 ? (
        <g key={l} transform={`translate(${l * (HRX_M - 6) + vira * 12} ${HY_M + 8}) scale(${-l} 1)`}>
          <Massa d="M0 -18 A17 19 0 1 0 0 18 Z" cor={C.pele} sombra={C.peleS} luz={3} brilho={null} sw={SW * 0.9} />
          <Risco d="M-7 -8 Q-11 0 -5 8" sw={2.8} cor={C.peleS} />
        </g>
      ) : null))}
      {[-1, 1].map((l) => (l * vira < 0.55 ? <g key={"b" + l}>{brinco(l)}</g> : null))}
      <Massa d={cabecaMae(vira * 5)} cor={C.pele} sombra={C.peleS} luz={14} brilho={[-46, HY_M - 30, 16, 9, -30]} corBrilho={C.peleB} opBrilho={0.8} />
      {/* rosto */}
      <g transform={`translate(${fx} ${HY_M + 4})`}>
        <RostoH expr={eBase} olhar={olhar} pisca={piscaR} boca={bocaR} tam={13.5} dist={3.1} vira={vira * 0.8} pele={C.pele}
          corSobr={KM.cabeloS} swSobr={0.78} arcoSobr={0.25} cilios vergonha={verg} a={a} semBoca={semBoca} />
        {/* boca torta do "eu avisei" (bico de lado) */}
        {expr === "desconfiada" && (
          <g transform={`translate(${vira * 16} 0)`}>
            <Risco d="M-18 34 Q-2 30 14 26 Q20 25 22 22" sw={4.4} />
            <Risco d="M22 22 l4 -4" sw={3} />
          </g>
        )}
        {/* boca do grito: escancarada, dentes de cima, língua e úvula */}
        {expr === "grita" && (
          <g transform={`translate(${vira * 16} 0) scale(${1 + 0.04 * Math.sin(a * 30)})`}>
            <path d="M-30 24 Q0 14 30 24 Q32 60 0 66 Q-32 60 -30 24 Z" fill={C.bocaDentro} stroke={C.linha} strokeWidth={4.4} strokeLinejoin="round" />
            <path d="M-26 24 Q0 16 26 24 L24 31 Q0 25 -24 31 Z" fill="#fff" />
            <ellipse cx={0} cy={56} rx={15} ry={7} fill={C.lingua} />
            <path d="M0 26 q-3 6 0 9 q3 -3 0 -9" fill={C.lingua} />
          </g>
        )}
        {/* nariz de bolinha */}
        <g transform={`translate(${vira * 14} 16)`}>
          <Massa d="M-9 0 A9 7 0 1 1 9 0 A9 7 0 1 1 -9 0 Z" cor={C.pele} sombra={C.peleS} luz={3} brilho={[-3, -3, 3, 2]} corBrilho={C.peleB} sw={2.6} />
        </g>
        {/* pinta */}
        <circle cx={36 + vira * 10} cy={44} r={2.8} fill={KM.cabeloS} />
      </g>
      {/* LENÇO + BOBES */}
      <g transform={`translate(${vira * 16} 0)`}>
        {/* bobes na testa (por baixo da borda do lenço) */}
        <Bobe x={-44} y={HY_M - 58} w={46} h={24} cor={KM.bobe1} rot={-12} />
        <Bobe x={2} y={HY_M - 64} w={48} h={25} cor={KM.bobe2} rot={0} />
        <Bobe x={46} y={HY_M - 56} w={44} h={24} cor={KM.bobe3} rot={12} />
        {/* lenço */}
        <Massa d={`M-92 ${HY_M - 30} C-100 ${HY_M - 84} -60 ${HY_M - 104} 0 ${HY_M - 100} C60 ${HY_M - 104} 100 ${HY_M - 84} 92 ${HY_M - 30} C84 ${HY_M - 56} 50 ${HY_M - 74} 0 ${HY_M - 76} C-50 ${HY_M - 74} -84 ${HY_M - 56} -92 ${HY_M - 30} Z`}
          cor={KM.lenco} sombra={KM.lencoS} luz={9} brilho={[-40, HY_M - 88, 22, 6, -12]} corBrilho={KM.lencoB}>
          {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={-84 + (i % 8) * 24 + (i >= 8 ? 12 : 0)} cy={HY_M - 92 + (i >= 8 ? 18 : 0) + Math.abs(-84 + (i % 8) * 24) * 0.12} r={4.2} fill="#fff" opacity={0.92} />)}
        </Massa>
        {/* nó com duas orelhinhas, no alto (puxado pra direita) */}
        <g transform={`translate(26 ${HY_M - 98}) rotate(${8 + Math.sin(a * 2.3) * 3})`}>
          <Massa d="M0 0 C-14 -10 -34 -26 -30 -10 C-28 2 -14 6 0 0 Z" cor={KM.lenco} sombra={KM.lencoS} luz={4} brilho={null} sw={SW * 0.85} />
          <Massa d="M0 0 C8 -18 22 -24 26 -16 C30 -6 14 2 0 0 Z" cor={KM.lenco} sombra={KM.lencoS} luz={4} brilho={null} sw={SW * 0.85} />
          <circle cx={0} cy={-1} r={8} fill={KM.lencoS} stroke={C.linha} strokeWidth={SW * 0.8} />
          <circle cx={-18} cy={-10} r={3} fill="#fff" /><circle cx={14} cy={-12} r={3} fill="#fff" />
        </g>
      </g>
      {/* veia de raiva */}
      {vv > 0.01 && (
        <g transform={`translate(${-48 + fx * 0.6} ${HY_M - 28}) scale(${0.6 + 0.4 * vv + 0.08 * Math.sin(a * 18)})`} opacity={c01(vv * 2)}>
          {[0, 90, 180, 270].map((g) => <path key={g} transform={`rotate(${g + 45})`} d="M3 -3 Q10 -4 12 -12 M-3 -3 Q-4 -10 -12 -12" fill="none" stroke="#e8384f" strokeWidth={4.5} strokeLinecap="round" />)}
        </g>
      )}
      <SuorTesta int={suor} a={a} pts={[[-56 + fx, HY_M - 20, -14], [62 + fx, HY_M - 12, 14], [74 + fx, HY_M + 24, 22]]} s={0.9} />
      {/* corações (carinho) */}
      {cor > 0.01 && [0, 1, 2].map((i) => {
        const p = (a * 0.5 + i / 3) % 1;
        const x = 96 + i * 18 + Math.sin(p * 6 + i) * 10, y = HY_M - 40 - p * 120;
        const sc = (0.6 + 0.5 * Math.sin(p * Math.PI)) * cor;
        return <path key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(sc)})`} d="M0 8 C-14 -2 -12 -14 -4 -14 C-1 -14 0 -11 0 -10 C0 -11 1 -14 4 -14 C12 -14 14 -2 0 8 Z" fill="#ff5c7a" stroke={C.linha} strokeWidth={3} opacity={Math.sin(p * Math.PI) * 1.4} />;
      })}
    </g>
  );

  /* ---------- pernas e pés */
  const pE: Pt = [-32 - passo * 22, -2 + Math.max(0, passo) * -12], pD: Pt = [32 + passo * 22, -2 + Math.max(0, -passo) * -12];
  const pernas = (
    <g>
      <Membro de={[-32, -66]} ate={[pE[0], pE[1] - 10]} larg={23} cor={C.pele} k={0.03} lado={1} />
      <Membro de={[32, -66]} ate={[pD[0], pD[1] - 10]} larg={23} cor={C.pele} k={0.03} lado={-1} />
      <PeMae x={pE[0] - 6} y={pE[1]} lado={-1} />
      <PeMae x={pD[0] + 6} y={pD[1]} lado={1} descalco={temChinelo} />
    </g>
  );

  /* ---------- chinelo na mão */
  const angCh = chineloAng ?? lerp(96, -58, ch);
  const chineloMao = temChinelo ? (
    <g transform={`translate(${f1(mD[0])} ${f1(mD[1])}) rotate(${f1(angCh)}) translate(40 0)`}>
      <ChineloMae s={0.92} />
      {ch > 0.6 && <g opacity={(ch - 0.6) / 0.4}>{[-1, 0, 1].map((i) => <Risco key={i} d={`M${62} ${i * 16} l${16} ${i * 7}`} sw={4.5} />)}</g>}
    </g>
  ) : null;

  const maoEsq = jn > 0.5
    ? <g transform={`translate(${f1(mE[0])} ${f1(mE[1])})`}><MaoJoinha r={17} lado={-1} /></g>
    : <Mao x={mE[0]} y={mE[1]} ang={cz > 0.5 ? -10 : angE} r={16} cor={C.pele} sombra={C.peleS} lado={-1} fecha={cz > 0.5 ? 1 : fechaE} dedo={dedoE} />;
  const maoDir = <Mao x={mD[0]} y={mD[1]} ang={cz > 0.5 && !temChinelo ? 190 : angD} r={16} cor={C.pele} sombra={C.peleS} lado={1} fecha={temChinelo ? 0.95 : cz > 0.5 ? 0.9 : fechaD} dedo={dedoD && !temChinelo} />;

  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {sombra && <SombraChao rx={104} />}
      {pernas}
      <g transform={`rotate(${incl} 0 -90)`}>
        {corpo}
        {cabeca}
        {cz > 0.5 ? (
          <g>
            {braco(oE, cE, mE, 1)}
            {objE && <Em x={mE[0]} y={mE[1]}>{objE}</Em>}
            {maoEsq}
            {braco(oD, cD, mD, -1)}
            {chineloMao}
            {!temChinelo && objD && <Em x={mD[0]} y={mD[1]}>{objD}</Em>}
            {maoDir}
          </g>
        ) : (
          <g>
            {braco(oE, cE, mE, 1)}
            {braco(oD, cD, mD, -1)}
            {objE && <Em x={mE[0]} y={mE[1]}>{objE}</Em>}
            {chineloMao}
            {!temChinelo && objD && <Em x={mD[0]} y={mD[1]}>{objD}</Em>}
            {maoEsq}
            {maoDir}
          </g>
        )}
      </g>
    </g>
  );
};

/* ================================================================== FILHO */

export type ExprFilho = ExprH | "culpado" | "congelado" | "aaa" | "tchim" | "doente";

export const COR_FILHO = {
  listra: "#3d6fd6", listraS: "#284fa3", camisa: "#fff1d2", camisaS: "#e6cf9e", camisaB: "#ffffff", gola: "#284fa3",
  calca: "#4b4757", calcaS: "#302d3a", calcaB: "#7d788c", cordao: "#f6f2ea",
  cabelo: "#2a2130", cabeloS: "#140f18", cabeloB: "#5f4f6e",
  dino: "#79cf55", dinoS: "#4a9a35", dinoB: "#c3f2a4", dinoBarriga: "#e9f7b8", espinho: "#ff9a3c", espinhoS: "#d96a16",
  nariz: "#ff6b6b", coriza: "#c8efff", olheira: "#b48ab8",
} as const;
const KF = COR_FILHO;
const HY_F = -290, HRX_F = 92, HRY_F = 96;

/** cabeça de ovo (queixo mais estreito) */
const cabecaFilho = (cx: number) => {
  const N = 56, n = 2.25;
  let d = "";
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const ex = Math.sign(c) * Math.pow(Math.abs(c), 2 / n), ey = Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
    const larg = s > 0 ? 1 - 0.16 * s * s : 1 - 0.02 * s;
    d += (i ? " L" : "M") + f1(cx + ex * HRX_F * larg) + " " + f1(HY_F + ey * HRY_F * (s > 0 ? 0.93 : 1));
  }
  return d + " Z";
};

/** cabelo bagunçado: calota com tufos pontudos + franja em pontas (caminho fechado) */
const cabeloFilho = (cx: number) => {
  // contorno de fora (de orelha esq. por cima até orelha dir.), tufos alternando raio
  const pts: string[] = [];
  const N = 15;
  for (let i = 0; i <= N; i++) {
    const t = Math.PI * 1.03 + (i / N) * Math.PI * 0.94;
    const tip = i % 2 === 1;
    const r = tip ? 1.2 + (i === 7 ? 0.1 : i === 5 ? 0.06 : 0) : 1.04;
    const tt = tip ? t + 0.09 : t;
    const x = cx + Math.cos(tt) * HRX_F * r * 1.02, y = HY_F - 6 + Math.sin(tt) * HRY_F * r;
    pts.push(`${i ? (tip ? "Q" + f1(cx + Math.cos(t - 0.03) * HRX_F * 1.12) + " " + f1(HY_F - 6 + Math.sin(t - 0.03) * HRY_F * 1.12) + " " : "L") : "M"}${f1(x)} ${f1(y)}`);
  }
  // franja: da têmpora direita até a esquerda, em pontas pra baixo/esquerda
  const fr: [number, number, number, number][] = [[86, -14, 70, -34], [62, -6, 46, -40], [36, 4, 16, -44], [8, 0, -14, -46], [-22, 8, -42, -40], [-50, -2, -66, -30], [-78, 6, -96, -10]];
  const fx = fr.map(([tx, ty, vx, vy]) => `Q${f1(cx + tx + 6)} ${f1(HY_F - 50 + ty * 0.5)} ${f1(cx + tx - 6)} ${f1(HY_F - 30 + ty)} Q${f1(cx + (tx + vx) / 2)} ${f1(HY_F - 40 + ty)} ${f1(cx + vx)} ${f1(HY_F + vy - 18)}`).join(" ");
  return pts.join(" ") + ` L${f1(cx + 92)} ${f1(HY_F - 30)} ` + fx + " Z";
};

/** pantufa de dinossauro (de lado/3-4). lado 1 = direito; aponta pra fora. ~ 84 × 44 */
const PantufaDino: React.FC<{ x: number; y: number; lado: number; a?: number }> = ({ x, y, lado, a = 0 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${lado} 1)`}>
    {/* espinhos atrás */}
    {[[-20, -30, -8], [-6, -38, 0], [10, -36, 10]].map(([sx, sy, r], i) => (
      <Massa key={i} d={`M${sx - 8} ${sy + 8} L${sx} ${sy - 6} L${sx + 8} ${sy + 8} Z`} cor={KF.espinho} sombra={KF.espinhoS} luz={2} brilho={null} sw={SW * 0.7} />
    ))}
    <Massa d="M-30 0 C-34 -18 -24 -34 -2 -34 C14 -34 26 -30 36 -22 C48 -14 50 -2 44 2 C30 6 -10 6 -26 4 C-30 4 -31 2 -30 0 Z" cor={KF.dino} sombra={KF.dinoS} luz={6} brilho={[-12, -26, 10, 4, -10]} corBrilho={KF.dinoB} sw={SW * 0.9}>
      <path d="M-28 -2 C0 -8 30 -8 46 -2" fill="none" stroke={KF.dinoBarriga} strokeWidth={7} />
      {[-14, 2, 18].map((px) => <circle key={px} cx={px} cy={-20} r={2.6} fill={KF.dinoS} opacity={0.6} />)}
    </Massa>
    {/* dentinhos */}
    {[30, 37, 43].map((tx) => <path key={tx} d={`M${tx - 3} -5 L${tx} 1 L${tx + 3} -5 Z`} fill="#fff" stroke={C.linha} strokeWidth={1.6} strokeLinejoin="round" />)}
    <Risco d="M26 -6 Q38 -2 47 -4" sw={2.6} />
    {/* olhinho */}
    <circle cx={30} cy={-22} r={6.5} fill="#fff" stroke={C.linha} strokeWidth={2.6} />
    <circle cx={31.5 + Math.sin(a * 1.7) * 1} cy={-21.5} r={3.4} fill={C.linha} />
    <circle cx={30.4} cy={-23} r={1.2} fill="#fff" />
    <circle cx={42} cy={-12} r={1.6} fill={KF.dinoS} />
  </g>
);

export type FilhoProps = {
  expr?: ExprFilho; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoE?: boolean; dedoD?: boolean; passo?: number;
  s?: [number, number]; sombra?: boolean; a?: number;
  gripe?: number; espirro?: number; assoa?: number; termometro?: boolean; lencoBolso?: boolean;
  congela?: number; suor?: number; vergonha?: number;
  objE?: React.ReactNode; objD?: React.ReactNode; objFrente?: boolean;
};

/** pontos úteis do Filho (escala 1, em pé) */
export const FILHO = { altura: 405, olhos: -288, nariz: [0, -270] as Pt, boca: [0, -253] as Pt, ombroE: [-62, -198] as Pt, ombroD: [62, -198] as Pt, maoE: [-92, -84] as Pt, maoD: [92, -84] as Pt, bolso: [30, -168] as Pt };

export const Filho: React.FC<FilhoProps> = ({
  expr = "feliz", olhar = [0, 0], pisca = 0, boca = 0, vira = 0, incl = 0, maoE, maoD, fechaE = 0.5, fechaD = 0.5, dedoE, dedoD,
  passo = 0, s = [1, 1], sombra = true, a = 0, gripe = 0, espirro = 0, assoa = 0, termometro = false, lencoBolso,
  congela, suor = 0, vergonha = 0, objE, objD, objFrente = false,
}) => {
  const gp = c01(gripe), ep = c01(espirro), as = c01(assoa);
  const cg = congela ?? (expr === "congelado" ? 1 : 0);
  // fases do espirro
  const ant = ep < 0.7 ? ep / 0.7 : ep < 0.8 ? 1 : 1 - (ep - 0.8) / 0.2;
  const tchim = ep >= 0.7 && ep < 0.86;
  const pos = ep >= 0.8 ? (ep - 0.8) / 0.2 : 0;
  const e: ExprFilho = tchim ? "tchim" : ep > 0.05 && ep < 0.7 ? "aaa" : expr;
  const rotCab = tchim ? 9 : ep > 0.01 ? -10 * Math.pow(ant, 1.3) * (ep < 0.7 ? 1 : 0) + (ep >= 0.86 ? 9 * (1 - pos) : 0) : 0;
  const trem: Pt = cg > 0.01 ? [Math.sin(a * 71) * 2.4 * cg, Math.cos(a * 53) * 1.4 * cg] : [0, 0];
  const bx = vira * 8, fx = vira * 48;

  // expressão → RostoH
  let eBase: ExprH = e as ExprH, bocaR = boca, piscaR = pisca, semBoca = false, olhoTreme = 0, verg = vergonha, suorR = suor;
  if (e === "culpado") { eBase = "semgraca"; verg = Math.max(verg, 0.8); suorR = Math.max(suorR, 0.4); }
  if (e === "congelado") { eBase = "panico"; olhoTreme = 1; suorR = Math.max(suorR, 1); }
  if (e === "aaa") { eBase = "triste"; piscaR = Math.max(pisca, 0.25 + 0.5 * ant); bocaR = Math.max(boca, 0.15 + 0.45 * ant); }
  if (e === "tchim") { eBase = "esforco"; semBoca = true; }
  if (e === "doente") { eBase = "triste"; piscaR = Math.max(pisca, 0.5); }
  if (termometro) semBoca = semBoca || (e !== "tchim" && bocaR < 0.05 && e !== "culpado");

  // ombros e mãos
  const oE: Pt = [-62 + bx, -198], oD: Pt = [62 + bx, -198];
  let mE: Pt = maoE ?? [-92, -84];
  const mD: Pt = maoD ?? [92, -84];
  if (as > 0) mE = [lerp(mE[0], -30 + fx * 0.9, as), lerp(mE[1], -262, as)];
  const L1 = 60, L2 = 62;
  const cE = ikAuto(oE, mE, L1, L2, -1), cD = ikAuto(oD, mD, L1, L2, 1);
  const angE = (Math.atan2(mE[1] - cE[1], mE[0] - cE[0]) * 180) / Math.PI;
  const angD = (Math.atan2(mD[1] - cD[1], mD[0] - cD[0]) * 180) / Math.PI;
  const braco = (o: Pt, c: Pt, m: Pt, lado: number) => {
    const ang = (Math.atan2(c[1] - o[1], c[0] - o[0]) * 180) / Math.PI;
    const dM = "M-8 -20 C8 -23 28 -22 36 -19 C41 -9 41 9 36 19 C28 22 8 23 -8 20 C-15 9 -15 -9 -8 -20 Z";
    return (
      <g>
        <Membro de={o} ate={c} larg={18} cor={C.pele} k={0.04} lado={lado} />
        <Membro de={c} ate={m} larg={17} cor={C.pele} k={0.04} lado={lado} />
        <g transform={`translate(${f1(o[0])} ${f1(o[1])}) rotate(${f1(ang)})`}>
          <Massa d={dM} cor={KF.camisa} sombra={KF.camisaS} luz={5} brilho={null} sw={SW * 0.9}>
            {[-12, 4].map((y) => <rect key={y} x={-16} y={y} width={60} height={8} fill={KF.listra} />)}
            <path d="M31 -22 L31 22" stroke={KF.listraS} strokeWidth={5} />
          </Massa>
        </g>
      </g>
    );
  };

  /* ---------- pernas (moletom) + pantufas */
  const pE: Pt = [-36 - passo * 24, -2 + Math.max(0, passo) * -14], pD: Pt = [36 + passo * 24, -2 + Math.max(0, -passo) * -14];
  const pernas = (
    <g>
      {[[[-34, -84], pE], [[34, -84], pD]].map(([h, p], i) => (
        <g key={i}>
          <Membro de={h as Pt} ate={[(p as Pt)[0], (p as Pt)[1] - 30]} larg={34} cor={KF.calca} k={0.02} lado={i ? -1 : 1} />
          {/* punho canelado */}
          <g transform={`translate(${f1((p as Pt)[0])} ${f1((p as Pt)[1] - 26)})`}>
            <Massa d="M-21 -9 C-21 -14 21 -14 21 -9 L20 8 C20 12 -20 12 -20 8 Z" cor={KF.calca} sombra={KF.calcaS} luz={3} brilho={null} sw={SW * 0.85}>
              {[-12, -4, 4, 12].map((x) => <path key={x} d={`M${x} -10 L${x} 10`} stroke={KF.calcaS} strokeWidth={2.4} />)}
            </Massa>
          </g>
        </g>
      ))}
      <PantufaDino x={pE[0] - 4} y={pE[1]} lado={-1} a={a} />
      <PantufaDino x={pD[0] + 4} y={pD[1]} lado={1} a={a + 1} />
    </g>
  );
  const quadril = (
    <Massa d="M-66 -110 L66 -110 C70 -96 70 -84 66 -74 C40 -68 10 -70 2 -76 L-2 -76 C-10 -70 -40 -68 -66 -74 C-70 -84 -70 -96 -66 -110 Z" cor={KF.calca} sombra={KF.calcaS} luz={7} brilho={[-40, -98, 12, 5, 0]} corBrilho={KF.calcaB}>
      <path d="M0 -104 L0 -80" stroke={KF.calcaS} strokeWidth={3} />
    </Massa>
  );

  /* ---------- tronco (camiseta listrada) */
  const dTronco = "M-30 -214 C-48 -212 -60 -206 -66 -196 C-72 -176 -72 -150 -70 -128 C-70 -114 -68 -106 -64 -100 L64 -100 C68 -106 70 -114 70 -128 C72 -150 72 -176 66 -196 C60 -206 48 -212 30 -214 C16 -204 -16 -204 -30 -214 Z";
  const bolsoV = lencoBolso ?? gp > 0.3;
  const tronco = (
    <g transform={`translate(${bx} 0)`}>
      <Massa d={dTronco} cor={KF.camisa} sombra={KF.camisa} luz={0} brilho={null}>
        {Array.from({ length: 6 }, (_, i) => { const y = -206 + i * 20; return <path key={i} d={`M-80 ${y} Q0 ${y + 6} 80 ${y} L80 ${y + 10} Q0 ${y + 16} -80 ${y + 10} Z`} fill={KF.listra} />; })}
        <SombraSobre d={dTronco} luz={14} cor="#1c2350" op={0.3} />
        <ellipse cx={-38} cy={-180} rx={11} ry={22} transform="rotate(14 -38 -180)" fill="#fff" opacity={0.4} />
      </Massa>
      {/* gola */}
      <g transform={`translate(${vira * 12} 0)`}>
        <path d="M-30 -214 C-16 -202 16 -202 30 -214" fill="none" stroke={C.linha} strokeWidth={13} strokeLinecap="round" />
        <path d="M-30 -214 C-16 -202 16 -202 30 -214" fill="none" stroke={KF.gola} strokeWidth={6} strokeLinecap="round" />
      </g>
      {/* cordão da calça */}
      {[-1, 1].map((l) => <path key={l} d={`M${l * 6 + vira * 14} -104 q${l * 3} 12 ${l * 1 + Math.sin(a * 3 + l) * 1.5} 22`} stroke={C.linha} strokeWidth={6} strokeLinecap="round" fill="none" />)}
      {[-1, 1].map((l) => <path key={"c" + l} d={`M${l * 6 + vira * 14} -104 q${l * 3} 12 ${l * 1 + Math.sin(a * 3 + l) * 1.5} 22`} stroke={KF.cordao} strokeWidth={3} strokeLinecap="round" fill="none" />)}
      {/* bolsinho no peito (+ lenços) */}
      <g transform={`translate(${30 + vira * 18} -164)`}>
        {bolsoV && (
          <g>
            <path d="M-12 -6 C-16 -22 -4 -26 0 -18 C4 -28 16 -24 12 -6 Z" fill="#fff" stroke={C.linha} strokeWidth={2.8} strokeLinejoin="round" />
            <path d="M-6 -6 C-8 -16 0 -18 2 -12" fill="none" stroke="#c4d2df" strokeWidth={1.8} />
          </g>
        )}
        <Massa d="M-16 -8 L16 -8 L15 12 C8 16 -8 16 -15 12 Z" cor={KF.camisa} sombra={KF.camisaS} luz={3} brilho={null} sw={SW * 0.75}>
          <rect x={-20} y={-2} width={40} height={6} fill={KF.listra} />
        </Massa>
      </g>
    </g>
  );

  /* ---------- cabeça */
  const narizCor = mix(C.pele, KF.nariz, gp);
  const sniff = 0.5 + 0.5 * Math.sin(a * 1.4);
  const cor = gp * (0.35 + 0.65 * sniff) * (1 - as);
  const abreNariz = e === "aaa" ? ant : 0;
  const cabeca = (
    <g transform={`rotate(${rotCab} 0 ${HY_F + 90})`}>
      {/* orelhas */}
      {[-1, 1].map((l) => (l * vira < 0.55 ? (
        <g key={l} transform={`translate(${l * (HRX_F - 6) + vira * 12} ${HY_F + 14}) scale(${-l} 1)`}>
          <Massa d="M0 -19 A18 21 0 1 0 0 19 Z" cor={gp > 0 ? mix(C.pele, "#ffb3a7", gp * 0.6) : C.pele} sombra={C.peleS} luz={4} brilho={null} sw={SW * 0.9} />
          <Risco d="M-8 -8 Q-12 0 -6 9" sw={3} cor={C.peleS} />
        </g>
      ) : null))}
      <Massa d={cabecaFilho(vira * 6)} cor={C.pele} sombra={C.peleS} luz={15} brilho={[-48, HY_F - 30, 16, 10, -30]} corBrilho={C.peleB} opBrilho={0.8} />
      {/* rosto */}
      <g transform={`translate(${fx} ${HY_F + 2})`}>
        {/* febre: bochecha mais vermelha */}
        {gp > 0.01 && [-1, 1].map((l) => <ellipse key={l} cx={l * 46 + vira * 8} cy={24} rx={22} ry={12} fill="#ff5a6e" opacity={0.35 * gp} />)}
        <RostoH expr={eBase} olhar={olhar} pisca={piscaR} boca={bocaR} tam={14.5} dist={2.95} vira={vira * 0.8} pele={C.pele}
          corSobr={KF.cabeloS} swSobr={0.5} arcoSobr={0.1} vergonha={verg} a={a} olhoTreme={olhoTreme} semBoca={semBoca} />
        {/* olheiras de gripe */}
        {gp > 0.2 && [-1, 1].map((l) => <Risco key={l} d={`M${l * 20 + vira * 11 - 12} 22 Q${l * 20 + vira * 11} 28 ${l * 20 + vira * 11 + 12} 22`} sw={2.6} cor={KF.olheira} op={gp} />)}
        {/* boca do TCHIM: escancarada */}
        {e === "tchim" && (
          <g transform={`translate(${vira * 16} 0)`}>
            <path d="M-26 26 Q0 18 26 26 Q28 52 0 56 Q-28 52 -26 26 Z" fill={C.bocaDentro} stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={0} cy={48} rx={12} ry={6} fill={C.lingua} />
            <rect x={-18} y={24} width={36} height={7} rx={3} fill="#fff" />
          </g>
        )}
        {/* termômetro no canto da boca */}
        {termometro && e !== "tchim" && (
          <g transform={`translate(${8 + vira * 18} 34) rotate(24)`}>
            <path d="M0 0 L46 0" stroke={C.linha} strokeWidth={10} strokeLinecap="round" />
            <path d="M0 0 L46 0" stroke="#eef6ff" strokeWidth={5} strokeLinecap="round" />
            <path d="M28 0 L46 0" stroke="#ff3b3b" strokeWidth={2.6} strokeLinecap="round" />
            <circle cx={47} cy={0} r={6} fill="#ff3b3b" stroke={C.linha} strokeWidth={2.6} />
            <Risco d="M-4 -4 Q2 2 -2 7" sw={3.4} />
          </g>
        )}
        {/* nariz (vermelho de gripe) */}
        <g transform={`translate(${vira * 17} 13)`}>
          <Massa d={`M${-11 - abreNariz * 2} 0 A${11 + abreNariz * 2} 9 0 1 1 ${11 + abreNariz * 2} 0 A${11 + abreNariz * 2} 9 0 1 1 ${-11 - abreNariz * 2} 0 Z`} cor={narizCor} sombra={mix(narizCor, C.linha, 0.22)} luz={3} brilho={[-4, -4, 3.5, 2.2]} corBrilho="#fff" sw={2.8} />
          {(abreNariz > 0.2 || gp > 0.5) && [-1, 1].map((l) => <ellipse key={l} cx={l * 5} cy={4} rx={1.6 + abreNariz * 1.6} ry={1.2 + abreNariz * 1.4} fill={C.linha} />)}
          {/* coriza: gota que desce e funga de volta */}
          {cor > 0.05 && (
            <g transform="translate(5 6)">
              <path d={`M-2 0 L-2 ${f1(cor * 14)}`} stroke={C.linha} strokeWidth={6.2} strokeLinecap="round" />
              <path d={`M-2 0 L-2 ${f1(cor * 14)}`} stroke={KF.coriza} strokeWidth={3} strokeLinecap="round" />
              <path transform={`translate(-2 ${f1(cor * 14 + 4)}) scale(${f1(0.5 + cor * 0.6)})`} d="M0 -8 C4 -3 6 0 6 3 A6 6 0 0 1 -6 3 C-6 0 -4 -3 0 -8 Z" fill={KF.coriza} stroke={C.linha} strokeWidth={2.4} />
              <circle cx={-3.5} cy={f1(cor * 14 + 5)} r={1.3} fill="#fff" />
            </g>
          )}
        </g>
      </g>
      {/* cabelo */}
      <g transform={`translate(${vira * 20} 0)`}>
        {/* 2 fios rebeldes (balançam) */}
        {[[8, 1], [-10, -1]].map(([x, l], i) => {
          const sw = Math.sin(a * 2.6 + i * 1.3) * 6 + (tchim ? 10 : 0);
          const d = `M${x} ${HY_F - 98} C${x + l * 4} ${HY_F - 122} ${x + 18 + sw} ${HY_F - 132} ${x + 26 + sw} ${HY_F - 124 + i * 8}`;
          return <g key={i}><path d={d} fill="none" stroke={C.linha} strokeWidth={13} strokeLinecap="round" /><path d={d} fill="none" stroke={KF.cabelo} strokeWidth={6} strokeLinecap="round" /></g>;
        })}
        <Massa d={cabeloFilho(0)} cor={KF.cabelo} sombra={KF.cabeloS} luz={10} brilho={null}>
          <path d={`M-62 ${HY_F - 76} Q-24 ${HY_F - 100} 24 ${HY_F - 92}`} fill="none" stroke={KF.cabeloB} strokeWidth={8} strokeLinecap="round" opacity={0.75} />
          <path d={`M-40 ${HY_F - 58} L-30 ${HY_F - 42} M10 ${HY_F - 62} L4 ${HY_F - 46} M52 ${HY_F - 54} L44 ${HY_F - 40}`} stroke={KF.cabeloS} strokeWidth={3} strokeLinecap="round" />
        </Massa>
      </g>
      {/* reações */}
      <SuorTesta int={suorR} a={a} pts={[[-60 + fx, HY_F - 30, -14], [66 + fx, HY_F - 22, 12], [82 + fx, HY_F + 16, 20]]} />
      {cg > 0.3 && [-1, 1].map((l) => (
        <g key={l} opacity={cg}>
          {[-1, 0, 1].map((i) => <Risco key={i} d={`M${l * (HRX_F + 24)} ${HY_F + i * 26 - 10} l${l * 18} ${i * 6}`} sw={4.5} />)}
        </g>
      ))}
      {/* borrifo do espirro */}
      {ep > 0.68 && ep < 0.97 && (() => {
        const p = c01((ep - 0.7) / 0.27);
        return (
          <g transform={`translate(${fx + vira * 16} ${HY_F + 46})`} opacity={1 - p * 0.8}>
            {Array.from({ length: 16 }, (_, i) => {
              const g = (-170 + (i * 160) / 15 + (i % 3) * 7) * (Math.PI / 180);
              const rr = 40 + p * (120 + (i % 4) * 30);
              return <circle key={i} cx={f1(Math.cos(g) * rr * 1.3)} cy={f1(Math.sin(g) * rr * 0.55 + 30 + p * 26)} r={f1((3 + (i % 3) * 2.2) * (1 - p * 0.5))} fill="#dff5ff" stroke={C.linha} strokeWidth={1.8} />;
            })}
            {[-1, 1].map((l) => [0, 1, 2].map((i) => {
              const g = (l < 0 ? 180 + 25 - i * 25 : -25 + i * 25) * (Math.PI / 180);
              const r0 = 50 + p * 30;
              return <Risco key={l + "" + i} d={`M${f1(Math.cos(g) * r0 * 1.3)} ${f1(Math.sin(g) * r0 * 0.6 + 26)} L${f1(Math.cos(g) * (r0 + 30) * 1.3)} ${f1(Math.sin(g) * (r0 + 30) * 0.6 + 26)}`} sw={5} />;
            }))}
          </g>
        );
      })()}
    </g>
  );

  const lencoNaMao = as > 0.01 ? <g transform={`translate(${f1(mE[0] + 18 * as)} ${f1(mE[1] - 8 * as)})`}><LencoPapel usado={as} rot={-20} /></g> : null;
  const objetos = (
    <g>
      {objE && <Em x={mE[0]} y={mE[1]}>{objE}</Em>}
      {objD && <Em x={mD[0]} y={mD[1]}>{objD}</Em>}
    </g>
  );
  const maos = (
    <g>
      <Mao x={mE[0]} y={mE[1]} ang={as > 0.5 ? -20 : angE} r={16} cor={C.pele} sombra={C.peleS} lado={-1} fecha={as > 0.3 ? 0.9 : fechaE} dedo={dedoE} />
      <Mao x={mD[0]} y={mD[1]} ang={angD} r={16} cor={C.pele} sombra={C.peleS} lado={1} fecha={fechaD} dedo={dedoD} />
    </g>
  );
  const sqT = tchim ? 0.97 : 1;
  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {sombra && <SombraChao rx={100} />}
      <g transform={`translate(${f1(trem[0])} ${f1(trem[1])})`}>
        {pernas}
        <g transform={`rotate(${incl} 0 -100) translate(0 ${(1 - sqT) * 120}) scale(1 ${sqT})`}>
          {quadril}
          {tronco}
          {cabeca}
          {braco(oE, cE, mE, 1)}
          {braco(oD, cD, mD, -1)}
          {!objFrente && objetos}
          {maos}
          {lencoNaMao}
          {objFrente && objetos}
        </g>
      </g>
    </g>
  );
};
