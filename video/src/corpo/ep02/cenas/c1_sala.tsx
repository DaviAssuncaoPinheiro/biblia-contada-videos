// EP. 02 · CENAS 1 e 7 — peças compartilhadas da SALA DE JANTAR (o gancho PLANTA, o fim PAGA).
// Mesma mesa, mesmos pratos, mesmas cadeiras e escalas nas duas cenas. Estado dos pratos no fim da cena 1 = início da cena 7:
//   P1 (raspado) empurrado pra esquerda (P1_FIM) · P2 puxado pra frente DELE (P2_FIM) · prato pequeno DELA intocado.
// Também: braços "por cima da mesa" (overlay — redesenha o braço igual ao do personagem quando a mão pousa no tampo),
// o BALÃO do marido ("é só comer igual a mim" + carinha 😋 desenhada), o Glóbi espiando pela borda e a câmera → tela.
import React from "react";
import { C, Cam, Em, FONTE, Mao, Massa, Membro, Pt, Risco, SW, c01, curva, lerp, mola } from "../../base";
import { caminho, mistura } from "../../fx";
import { Ele, EleProps, COR_ELE } from "../../personagens/ele";
import { Ela, ElaProps, COR_ELA } from "../../personagens/ela";
import { Garfo } from "../../personagens/humanos";
import { Globi, GlobiProps } from "../../personagens/globi";
import { JANTAR, JantarFundo, JantarMesa } from "../../cenarios/salaJantar";
import { PratoCheio } from "../../props2";

/* ================================================================== MAPA DA CENA (igual nas cenas 1 e 7) */
export const S = JANTAR.escala; // 1,15
export const ELE_XY: Pt = [JANTAR.ele.x, JANTAR.ele.y]; // sentado (640, 945)
export const ELA_PE_XY: Pt = [JANTAR.elaEmPe.x, JANTAR.elaEmPe.y]; // de pé ao lado da mesa (1610, 1035)
export const ELA_SENT_XY: Pt = [JANTAR.elaSentada.x, JANTAR.elaSentada.y]; // sentada (1280, 945)
export const PRATO_S = 0.62; // PratoCheio Ø330 → ~205 (cabe no jogo americano)
export const P1_0: Pt = JANTAR.pratoEle1; // (548, 862)
export const P2_0: Pt = JANTAR.pratoEle2; // (778, 866)
export const P1_FIM: Pt = [420, 862];
export const P2_FIM: Pt = [640, 866];
export const P_ELA: Pt = JANTAR.pratoEla; // (1262, 862)
export const CEL_S = 0.58; // escala do celular na sala

/** ponto do mundo → local do personagem (pés na origem, escala S) */
export const local = (base: Pt, w: Pt): Pt => [(w[0] - base[0]) / S, (w[1] - base[1]) / S];
export const mundo = (base: Pt, l: Pt): Pt => [base[0] + l[0] * S, base[1] + l[1] * S];

/** ponto do mundo → tela para uma câmera (mesma conta do <Camera>) */
export const paraTela = (cam: Cam, p: Pt, tr: Pt = [0, 0]): Pt => {
  const { z = 1, x = 960, y = 540, rot = 0 } = cam;
  const dx = (p[0] - x) * z, dy = (p[1] - y) * z, g = (rot * Math.PI) / 180;
  return [960 + tr[0] + dx * Math.cos(g) - dy * Math.sin(g), 540 + tr[1] + dx * Math.sin(g) + dy * Math.cos(g)];
};

/** interpola câmera com zoom em escala log (zoom grande fica natural) */
export const camLog = (k: number, c0: Cam, c1: Cam): Cam => {
  const z0 = c0.z ?? 1, z1 = c1.z ?? 1;
  return { z: Math.exp(lerp(Math.log(z0), Math.log(z1), k)), x: lerp(c0.x ?? 960, c1.x ?? 960, k), y: lerp(c0.y ?? 540, c1.y ?? 540, k), rot: lerp(c0.rot ?? 0, c1.rot ?? 0, k) };
};

/* ================================================================== BRAÇOS POR CIMA DA MESA */
// Réplica exata do braço do Ele/Ela (mesma curva, manga, mão). Desenhado DEPOIS da mesa/pratos quando a mão pousa no tampo.
const f1 = (n: number) => Math.round(n * 10) / 10;

export type BracosEleP = { maoE: Pt; maoD: Pt; vira?: number; lados?: "E" | "D" | "ED"; garfo?: number | false; garfoAng?: number; fechaE?: number; fechaD?: number; dedoE?: boolean; dedoD?: boolean; a: number };
export const BracosEle: React.FC<BracosEleP> = ({ maoE, maoD, vira = 0, lados = "ED", garfo = false, garfoAng = -12, fechaE = 0.5, fechaD = 0.5, dedoE, dedoD, a }) => {
  const K = COR_ELE, bx = vira * 9, dy = 18, kArm = 0.16;
  const oE: Pt = [-60 + bx, -194 + dy], oD: Pt = [60 + bx, -194 + dy];
  const bE = curva(oE, maoE, kArm, 1), bD = curva(oD, maoD, kArm, -1);
  const braco = (o: Pt, mao: Pt, lado: number, b: ReturnType<typeof curva>) => {
    const tg = Math.atan2(b.c[1] - o[1], b.c[0] - o[0]) * (180 / Math.PI);
    return (
      <g>
        <Membro de={o} ate={mao} larg={21} cor={C.pele} k={kArm} lado={lado} />
        <g transform={`translate(${f1(o[0])} ${f1(o[1])}) rotate(${f1(tg)})`}>
          <Massa d="M-6 -21 C10 -23 30 -22 38 -20 C42 -10 42 10 38 20 C30 22 10 23 -6 21 C-14 10 -14 -10 -6 -21 Z" cor={K.camisa} sombra={K.camisaS} luz={6} brilho={null} sw={SW * 0.95}>
            <path d="M32 -22 L32 22" stroke={K.camisaS} strokeWidth={5} />
          </Massa>
        </g>
      </g>
    );
  };
  const temE = lados.includes("E"), temD = lados.includes("D");
  return (
    <g>
      {temE && braco(oE, maoE, 1, bE)}
      {temD && braco(oD, maoD, -1, bD)}
      {temD && garfo !== false && <Em x={maoD[0]} y={maoD[1]}><g transform={`rotate(${garfoAng})`}><Garfo comida={garfo} a={a} /></g></Em>}
      {temE && <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={17} cor={C.pele} sombra={C.peleS} lado={-1} fecha={fechaE} dedo={dedoE} />}
      {temD && <Mao x={maoD[0]} y={maoD[1]} ang={bD.ang} r={17} cor={C.pele} sombra={C.peleS} lado={1} fecha={garfo !== false ? 0.9 : fechaD} dedo={dedoD} />}
    </g>
  );
};

export type BracosElaP = { maoE: Pt; maoD: Pt; vira?: number; lados?: "E" | "D" | "ED"; sentada?: boolean; fechaE?: number; fechaD?: number; dedoE?: boolean; dedoD?: boolean };
export const BracosEla: React.FC<BracosElaP> = ({ maoE, maoD, vira = 0, lados = "ED", sentada = true, fechaE = 0.5, fechaD = 0.5, dedoE, dedoD }) => {
  const K = COR_ELA, bx = vira * 7, dy = sentada ? 20 : 0, kE = 0.16;
  const oE: Pt = [-48 + bx, -172 + dy], oD: Pt = [48 + bx, -172 + dy];
  const bE = curva(oE, maoE, kE, 1), bD = curva(oD, maoD, kE, -1);
  const braco = (o: Pt, mao: Pt, l: number, b: ReturnType<typeof curva>) => {
    const tg = Math.atan2(b.c[1] - o[1], b.c[0] - o[0]) * (180 / Math.PI);
    return (
      <g>
        <Membro de={o} ate={mao} larg={16} cor={C.pele} k={kE} lado={l} />
        <g transform={`translate(${f1(o[0])} ${f1(o[1])}) rotate(${f1(tg)})`}>
          <Massa d="M-8 -18 C6 -26 24 -24 30 -14 C34 -6 34 6 30 14 C24 24 6 26 -8 18 C-14 8 -14 -8 -8 -18 Z" cor={K.blusa} sombra={K.blusaS} luz={6} brilho={[6, -12, 7, 3, 0]} corBrilho={K.blusaB} sw={SW * 0.9}>
            <path d="M24 -20 L24 20" stroke={K.blusaS} strokeWidth={4} />
          </Massa>
        </g>
      </g>
    );
  };
  const temE = lados.includes("E"), temD = lados.includes("D");
  return (
    <g>
      {temE && braco(oE, maoE, 1, bE)}
      {temD && braco(oD, maoD, -1, bD)}
      {temE && <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={15} cor={C.pele} sombra={C.peleS} lado={-1} fecha={fechaE} dedo={dedoE} />}
      {temD && <Mao x={maoD[0]} y={maoD[1]} ang={bD.ang} r={15} cor={C.pele} sombra={C.peleS} lado={1} fecha={fechaD} dedo={dedoD} />}
    </g>
  );
};

/* ================================================================== PERSONAGENS NA SALA */
/** transformação comum (personagem + overlay de braços): posição, escala S, squash [sx, sy] com pivô nos pés, pulo dy (mundo) */
export type Lugar = { xy: Pt; sq?: [number, number]; pulo?: number };
export const NoLugar: React.FC<Lugar & { children: React.ReactNode }> = ({ xy, sq = [1, 1], pulo = 0, children }) => (
  <g transform={`translate(${f1(xy[0])} ${f1(xy[1] - pulo)}) scale(${S}) scale(${sq[0]} ${sq[1]})`}>{children}</g>
);

export type EstadoEle = Omit<EleProps, "pose" | "cadeira" | "maoE" | "maoD"> & { maoE: Pt; maoD: Pt; sq?: [number, number]; overlay?: "E" | "D" | "ED" | null };
export type EstadoEla = Omit<ElaProps, "pose" | "cadeira" | "maoE" | "maoD"> & { maoE: Pt; maoD: Pt; sentada: boolean; sq?: [number, number]; pulo?: number; overlay?: "E" | "D" | "ED" | null };

export type PratoEst = { xy: Pt; come: number; pequeno?: boolean; jig?: number; seed?: number; vapor?: number };
/** prato sobre a mesa (centro da aba no ponto), com "trepidação" `jig` (0…1, decai por fora) */
export const PratoMesa: React.FC<PratoEst & { a: number }> = ({ xy, come, pequeno, jig = 0, seed = 1, vapor = 0.5, a }) => (
  <g transform={`translate(${f1(xy[0] + jig * 5 * Math.sin(a * 70))} ${f1(xy[1] - jig * 3 * Math.abs(Math.sin(a * 55)))}) rotate(${f1(jig * 2.5 * Math.sin(a * 63))}) scale(${PRATO_S})`}>
    <PratoCheio come={come} pequeno={pequeno} vapor={vapor} a={a} seed={seed} />
  </g>
);

/**
 * SALA montada em camadas: fundo → Ele (e Ela sentada) atrás da mesa → mesa → pratos → `sobreMesa` (celular, botão…)
 * → braços por cima (overlay) → `naFrente` (Ela de pé ao lado da mesa, mãos segurando coisas) → `fx`.
 */
export const Sala: React.FC<{
  a: number; ele: EstadoEle; ela: EstadoEla; pratos: PratoEst[]; sobreMesa?: React.ReactNode; maoEle?: React.ReactNode; maoEla?: React.ReactNode; fx?: React.ReactNode;
  /** redesenha ELA (sentada) por cima da borda de trás do tampo até esta altura do mundo — braços cruzados apoiados na mesa */
  elaSobreTampo?: number;
}> = ({ a, ele, ela, pratos, sobreMesa, maoEle, maoEla, fx, elaSobreTampo }) => {
  const { sq: sqEle = [1, 1], overlay: ovEle, maoE, maoD, ...pEle } = ele;
  const { sq: sqEla = [1, 1], pulo: puloEla = 0, overlay: ovEla, sentada, maoE: eE, maoD: eD, ...pEla } = ela;
  const elaXY = sentada ? ELA_SENT_XY : ELA_PE_XY;
  const corpoEla = (
    <NoLugar xy={elaXY} sq={sqEla} pulo={puloEla}>
      <Ela {...pEla} maoE={eE} maoD={eD} pose={sentada ? "sentado" : "pe"} cadeira={false} sombra={!sentada} a={a} />
    </NoLugar>
  );
  return (
    <g>
      <JantarFundo a={a} cadeiras={{ ele: true, ela: true }} />
      <NoLugar xy={ELE_XY} sq={sqEle}>
        <Ele {...pEle} maoE={maoE} maoD={maoD} pose="sentado" cadeira={false} sombra={false} a={a} />
      </NoLugar>
      {sentada && corpoEla}
      <JantarMesa a={a} />
      {sentada && elaSobreTampo !== undefined && (
        <g>
          <defs><clipPath id="c1ElaTampo"><rect x={elaXY[0] - 260} y={0} width={520} height={elaSobreTampo} /></clipPath></defs>
          <g clipPath="url(#c1ElaTampo)">{corpoEla}</g>
        </g>
      )}
      {pratos.map((p, i) => <PratoMesa key={i} {...p} a={a} />)}
      {sobreMesa}
      {maoEle}
      {ovEle && (
        <NoLugar xy={ELE_XY} sq={sqEle}>
          <BracosEle maoE={maoE} maoD={maoD} vira={pEle.vira} lados={ovEle} garfo={pEle.garfo === undefined || pEle.garfo === false ? false : pEle.garfo === true ? 1 : pEle.garfo}
            garfoAng={pEle.garfoAng} fechaE={pEle.fechaE} fechaD={pEle.fechaD} dedoE={pEle.dedoE} dedoD={pEle.dedoD} a={a} />
        </NoLugar>
      )}
      {maoEla}
      {ovEla && sentada && (
        <NoLugar xy={elaXY} sq={sqEla} pulo={puloEla}>
          <BracosEla maoE={eE} maoD={eD} vira={pEla.vira} lados={ovEla} sentada fechaE={pEla.fechaE} fechaD={pEla.fechaD} dedoE={pEla.dedoE} dedoD={pEla.dedoD} />
        </NoLugar>
      )}
      {!sentada && corpoEla}
      {fx}
    </g>
  );
};

/* ================================================================== CARINHA 😋 (desenhada, sem fonte de emoji) */
export const CarinhaNham: React.FC<{ r?: number; a?: number }> = ({ r = 26, a = 0 }) => {
  const lin = Math.sin(a * 9) * 0.12;
  return (
    <g>
      <Massa d={`M${-r} 0 A${r} ${r} 0 1 1 ${r} 0 A${r} ${r} 0 1 1 ${-r} 0 Z`} cor="#ffd23f" sombra="#f0a91c" luz={r * 0.25} brilho={[-r * 0.35, -r * 0.45, r * 0.3, r * 0.18, -30]} sw={SW * 0.8} />
      {/* olhos ^ ^ felizes */}
      {[-1, 1].map((l) => <Risco key={l} d={`M${l * r * 0.42 - r * 0.2} ${-r * 0.12} Q${l * r * 0.42} ${-r * 0.42} ${l * r * 0.42 + r * 0.2} ${-r * 0.12}`} sw={r * 0.13} />)}
      {/* sorriso + linguinha no canto */}
      <path d={`M${-r * 0.48} ${r * 0.22} Q0 ${r * 0.72} ${r * 0.5} ${r * 0.18}`} fill="#8c1f33" stroke={C.linha} strokeWidth={r * 0.11} strokeLinejoin="round" />
      <g transform={`translate(${r * 0.36} ${r * 0.34}) rotate(${-25 + lin * 60})`}>
        <path d={`M${-r * 0.16} 0 Q${-r * 0.2} ${r * 0.42} ${r * 0.06} ${r * 0.44} Q${r * 0.3} ${r * 0.4} ${r * 0.22} 0 Z`} fill={C.lingua} stroke={C.linha} strokeWidth={r * 0.09} strokeLinejoin="round" />
      </g>
      <ellipse cx={-r * 0.62} cy={r * 0.25} rx={r * 0.17} ry={r * 0.1} fill={C.rosaBochecha} opacity={0.8} />
      <ellipse cx={r * 0.66} cy={r * 0.12} rx={r * 0.15} ry={r * 0.09} fill={C.rosaBochecha} opacity={0.8} />
    </g>
  );
};

/* ================================================================== BALÃO DO MARIDO */
/**
 * Balão de fala do ELE em coordenadas de TELA (tamanho fixo em qualquer zoom). Centro (x,y), ponta da cauda em `cauda`.
 * `t` entra (mola a partir da cauda) · `incha` 0…1 estufa (a frase "pesa") · `treme` 0…1 tremelica · `estoura` instante do POF
 * (depois disso o balão some — desenhe Fumacinha por fora).
 */
export const BalaoMarido: React.FC<{ a: number; t: number; x: number; y: number; cauda: Pt; incha?: number; treme?: number; estoura?: number; tam?: number }> = ({
  a, t, x, y, cauda, incha = 0, treme = 0, estoura, tam = 1,
}) => {
  if (a < t) return null;
  if (estoura !== undefined && a >= estoura) return null;
  const m = mola(a, t, 13, 6.5);
  const s = a - t;
  const sq = Math.exp(-6 * s) * Math.sin(s * 20) * 0.12;
  const inc = 1 + 0.22 * incha + (estoura !== undefined ? 0.1 * c01(1 - (estoura - a) / 0.15) : 0);
  const tr: Pt = [Math.sin(a * 83) * 6 * treme, Math.cos(a * 71) * 4 * treme];
  const texto = "é só comer igual a mim";
  const fs = 46 * tam, W = 560 * tam, H = 138 * tam;
  const pts: Pt[] = Array.from({ length: 22 }, (_, i) => {
    const g = (i / 22) * Math.PI * 2, c = Math.cos(g), sn = Math.sin(g);
    const k = 1 + (i % 2 ? 0.035 : -0.015) + 0.02 * treme * Math.sin(a * 40 + i);
    return [Math.sign(c) * Math.pow(Math.abs(c), 0.7) * (W / 2) * k, Math.sign(sn) * Math.pow(Math.abs(sn), 0.7) * (H / 2) * k];
  });
  const corpo = caminho(pts, true, 1);
  // cauda: do corpo até a ponta (coordenadas relativas ao centro)
  const rc: Pt = [cauda[0] - x, cauda[1] - y];
  const ga = Math.atan2(rc[1], rc[0]);
  const bx = Math.cos(ga) * W * 0.22, by = Math.sin(ga) * H * 0.3, perp: Pt = [-Math.sin(ga), Math.cos(ga)], bw = H * 0.17;
  const ponta: Pt = [rc[0] / inc, rc[1] / inc];
  const caudaD = `M${f1(bx + perp[0] * bw)} ${f1(by + perp[1] * bw)} Q${f1(bx + ponta[0] * 0.4 + perp[0] * bw * 0.25)} ${f1(by + ponta[1] * 0.4 + perp[1] * bw * 0.25)} ${f1(ponta[0])} ${f1(ponta[1])} Q${f1(bx + ponta[0] * 0.5 - perp[0] * bw * 0.6)} ${f1(by + ponta[1] * 0.5 - perp[1] * bw * 0.6)} ${f1(bx - perp[0] * bw)} ${f1(by - perp[1] * bw)} Z`;
  const ox = rc[0] * (1 - m), oy = rc[1] * (1 - m);
  return (
    <g transform={`translate(${f1(x + ox + tr[0])} ${f1(y + oy + tr[1])}) scale(${f1(m * inc * (1 + sq) * 1000) / 1000} ${f1(m * inc * (1 - sq) * 1000) / 1000})`}>
      <path d={caudaD} fill={C.linha} stroke={C.linha} strokeWidth={SW * 2} strokeLinejoin="round" />
      <Massa d={corpo} cor={C.branco} sombra={mistura(C.branco, C.linha, 0.12)} luz={10} brilho={[-W * 0.32, -H * 0.22, W * 0.08, H * 0.07, -25]} />
      <path d={caudaD} fill={mistura(C.branco, C.linha, 0.05)} />
      <text x={-W * 0.06} y={fs * 0.34} textAnchor="middle" fontFamily={FONTE.mao} fontSize={fs} fill={C.linha}>{texto}</text>
      <g transform={`translate(${f1(W * 0.39)} ${f1(-2)}) rotate(${f1(Math.sin(a * 5) * 8)})`}><CarinhaNham r={30 * tam} a={a} /></g>
    </g>
  );
};

/* ================================================================== GLÓBI ESPIANDO (tela) */
/**
 * Glóbi pequeno espiando por baixo da borda da tela, num canto. `sobe` 0 (escondido) … 1 (cabeça + mãos de fora).
 * Pés em (x, yBase) quando sobe = 1. Demais props vão direto pro Globi.
 */
export const GlobiEspia: React.FC<{ x: number; sobe: number; esc?: number; yBase?: number; sq?: [number, number] } & Omit<GlobiProps, "s">> = ({ x, sobe, esc: s = 0.8, yBase = 1180, sq = [1, 1], ...g }) => {
  if (sobe <= 0.001) return null;
  const y = lerp(1080 + 320 * s, yBase, sobe);
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s}) scale(${sq[0]} ${sq[1]})`}>
      <Globi sombra={false} {...g} />
    </g>
  );
};

/** agulha de costura com linha vermelha (acessório do Glóbi na cena 7). Origem = pega; ponta pra cima. */
export const Agulha: React.FC<{ a: number }> = ({ a }) => (
  <g transform="rotate(18)">
    <path d={`M2 -96 C40 -120 ${60 + Math.sin(a * 3) * 8} -60 30 -30 C10 -10 ${-26 + Math.sin(a * 3 + 1) * 6} 8 -10 30`} fill="none" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
    <path d={`M2 -96 C40 -120 ${60 + Math.sin(a * 3) * 8} -60 30 -30 C10 -10 ${-26 + Math.sin(a * 3 + 1) * 6} 8 -10 30`} fill="none" stroke={C.verm} strokeWidth={4.5} strokeLinecap="round" />
    <path d="M-5 20 L-3 -100 Q0 -112 3 -100 L5 20 Q0 30 -5 20 Z" fill={C.metal} stroke={C.linha} strokeWidth={3.5} strokeLinejoin="round" />
    <ellipse cx={0} cy={-90} rx={1.8} ry={6} fill={C.linha} />
    <path d="M-1.5 10 L-1 -80" stroke={C.metalB} strokeWidth={2} strokeLinecap="round" />
  </g>
);

/** logo pequeno da série */
export const LogoSerie: React.FC<{ a: number; t: number; x: number; y: number; tam?: number }> = ({ a, t, x, y, tam = 1 }) => {
  if (a < t) return null;
  const m = mola(a, t, 14, 7);
  const txt = "CORPO EM GUERRA";
  const fs = 40 * tam, w = 370 * tam, h = 64 * tam;
  return (
    <g transform={`translate(${x} ${y}) scale(${f1(m * 1000) / 1000}) rotate(-2)`}>
      <rect x={-w / 2 + 6 * tam} y={-h / 2 + 7 * tam} width={w} height={h} rx={h / 2} fill={C.linha} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={C.globi} stroke={C.linha} strokeWidth={SW * tam} />
      <rect x={-w / 2 + 12 * tam} y={-h / 2 + 8 * tam} width={w * 0.5} height={8 * tam} rx={4 * tam} fill={C.globiB} opacity={0.6} />
      {/* hemácia mini */}
      <g transform={`translate(${-w / 2 + h / 2 + 2 * tam} 0)`}>
        <circle r={h * 0.34} fill={C.globiB} stroke={C.linha} strokeWidth={3.5 * tam} />
        <ellipse cx={0} cy={0} rx={h * 0.16} ry={h * 0.13} fill={C.globiS} />
      </g>
      <text x={h * 0.36} y={fs * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} fill={C.branco} stroke={C.linha} strokeWidth={fs * 0.16} paintOrder="stroke" letterSpacing={1.5 * tam}>{txt}</text>
    </g>
  );
};
