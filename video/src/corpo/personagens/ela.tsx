// ELA — a esposa do ep. 02 ("Metabolismo dele x dela"). Esperta, indignada/sarcástica: a heroína.
// Adulta fofa de cabeça grande, ~10% menor que ELE. Cabeça oval com queixo mais fino, olhos com 2 cílios, sobrancelha arqueada
// castanha, brinco de bolinha dourada. Cabelo CASTANHO-AVERMELHADO com franjinha recortada, mechinhas soltas nas têmporas e
// RABO DE CAVALO ALTO preso com xuxinha menta (balança com overlap). BLUSA CORAL de manga bufante com decote redondo e
// pingente; CALÇA JEANS de cintura alta com CÓS e BOTÃO dourado bem visível (passantes, pesponto, bolsos); TÊNIS branco/menta.
//
// MEDIDAS (escala 1): pés na origem (0,0), y negativo pra cima. Altura ≈ 360 (topo do cabelo −346; rabo/xuxinha até ≈ −372;
// olhos −252; ombros −172; botão do jeans (0, −108); cós −118…−100). Largura do tronco ±62 (ELE: ±86).
//
// POSES (`pose`):
//  • "pe"      — em pé. `passo` −1…1 abre as pernas; `agacha` 0…1 dobra os joelhos (antecipação do halter).
//  • "sentado" — sentada; pés no chão (0,0), tampo do assento em y = −54 (ASSENTO_ELA); o corpo desce 20. `cadeira` desenha a
//                cadeira de jantar atrás. No SOFÁ: ponha Ela com os pés em (x, y_assento + 54) e sem cadeira (o sofá do cenário fica
//                atrás; o encosto aparece em volta dela). Com `almofada`, a almofada fica no colo, abraçada.
//
// PROPS ESPECÍFICAS
//  aperta 0…1   — puxando o cós pra fechar: mãos na cintura, linhas de tensão no jeans, botão tremendo, blusa estufa por cima do cós.
//  botao 0…1    — 0 = fechado; >0 = o botão SUMIU do jeans (o botão voando é do lote D, solte-o em BOTAO_ELA), o cós abre em V.
//  rabo (°)     — ângulo extra do rabo de cavalo (passe `balanco(a, eventos)`); `raboPonta` (°) = atraso extra só da ponta (overlap).
//                 Com `a`, o rabo já balança sozinho de leve.
//  bracosCruzados · almofada (abraçando) · halter 0…1 (halter com as duas mãos: 0 = na frente do quadril, 1 = acima da cabeça;
//  desenho próprio `HalterH` — os braços passam por trás da cabeça no alto) · faixa (faixa de suor na testa) · janela (raio-X,
//  raio útil 40, centro (0,−142)) · suor 0…1 · olhoTreme 0…1 (tique no olho direito) · vergonha 0…1.
//  expr aceita também "fulminante" (indignação calada), "esforco" ( > <, dentes trincados) e "semgraca".
import React from "react";
import { C, Em, Mao, Massa, Membro, Pt, Risco, SombraChao, SW, curva } from "../base";
import { fita } from "../fx";
import { Almofada, CadeiraJantar, ExprH, HalterH, JanelaRX, RostoH, SuorTesta } from "./humanos";

export type ElaProps = {
  expr?: ExprH; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number;
  s?: [number, number]; sombra?: boolean; a?: number;
  pose?: "pe" | "sentado"; cadeira?: boolean; agacha?: number;
  aperta?: number; botao?: number; rabo?: number; raboPonta?: number; bracosCruzados?: boolean;
  halter?: number; faixa?: boolean; almofada?: boolean; janela?: React.ReactNode; janelaAbre?: number;
  suor?: number; olhoTreme?: number; vergonha?: number;
  objE?: React.ReactNode; objD?: React.ReactNode;
};

export const ASSENTO_ELA = 54;
export const JANELA_ELA = { x: 0, y: -142, r: 40 };
/** onde fica o botão do jeans (em pé, sem agachar) — ponto de partida do botão voando */
export const BOTAO_ELA: Pt = [0, -108];

export const COR_ELA = {
  cabelo: "#a8452a", cabeloS: "#6e2716", cabeloB: "#e07b4f",
  blusa: "#ff7a5c", blusaS: "#d94f3a", blusaB: "#ffb7a0",
  jeans: "#3f6fb5", jeansS: "#294d86", jeansB: "#8fb4e6", costura: "#f2b544",
  menta: "#6fd6bf", mentaS: "#3aa58c", ouro: "#f2c14e", ouroS: "#b8862a",
  tenis: "#fffaf3", tenisS: "#d8d2e6",
} as const;
const K = COR_ELA;

const HY = -258, HRX = 86, HRY = 80;
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

const cabeca = (cx: number) => {
  const N = 52;
  let d = "";
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const larg = s > 0 ? 1 - 0.13 * s * s : 1 - 0.03 * s * s;
    d += (i ? " L" : "M") + f1(cx + c * HRX * larg) + " " + f1(HY + s * HRY * (s > 0 ? 0.98 : 1));
  }
  return d + " Z";
};

const Tenis: React.FC<{ x: number; y: number; lado: number }> = ({ x, y, lado }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${lado} 1)`}>
    <Massa d="M-20 -4 L36 -4 C42 -4 42 8 36 8 L-18 8 C-24 8 -24 -4 -20 -4 Z" cor={K.tenis} sombra={K.tenisS} luz={3} brilho={null} sw={SW * 0.85} />
    <path d="M-20 3 L38 3" stroke={K.blusa} strokeWidth={3} strokeLinecap="round" />
    <Massa d="M-18 -4 C-20 -22 -2 -30 10 -22 C24 -20 34 -14 36 -4 Z" cor={K.menta} sombra={K.mentaS} luz={4} brilho={[-4, -18, 7, 3]} sw={SW * 0.85} />
    <path d="M14 -20 C24 -18 32 -12 35 -5 L20 -5 Z" fill={K.tenis} stroke={C.linha} strokeWidth={2.4} strokeLinejoin="round" />
    <path d="M0 -20 L8 -14 M5 -23 L12 -17" stroke={C.branco} strokeWidth={3} strokeLinecap="round" />
  </g>
);

export const Ela: React.FC<ElaProps> = ({
  expr = "neutro", olhar = [0, 0], pisca = 0, boca = 0, vira = 0, incl = 0, maoE, maoD, fechaE = 0.5, fechaD = 0.5, dedoD, dedoE,
  passo = 0, s = [1, 1], sombra = true, a = 0, pose = "pe", cadeira = true, agacha = 0,
  aperta = 0, botao = 0, rabo = 0, raboPonta, bracosCruzados = false, halter, faixa = false, almofada = false,
  janela, janelaAbre = 1, suor = 0, olhoTreme = 0, vergonha = 0, objE, objD,
}) => {
  const sentado = pose === "sentado";
  const ag = sentado ? 0 : Math.max(0, Math.min(1, agacha));
  const dy = sentado ? 20 : ag * 30;
  const ap = Math.max(0, Math.min(1, aperta));
  const bt = Math.max(0, Math.min(1, botao));
  const temHalter = halter !== undefined;
  const hl = temHalter ? Math.max(0, Math.min(1, halter!)) : 0;
  const bx = vira * 7;
  const oE: Pt = [-48 + bx, -172 + dy], oD: Pt = [48 + bx, -172 + dy];
  // mãos
  let mE: Pt = maoE ?? (almofada ? [-50, -112 + dy] : sentado ? [-70, -100 + dy] : [-72, -98 + dy]);
  let mD: Pt = maoD ?? (almofada ? [46, -146 + dy] : sentado ? [70, -100 + dy] : [72, -98 + dy]);
  if (ap > 0) {
    mE = [mE[0] + (-52 - mE[0]) * ap, mE[1] + (-112 + dy - mE[1]) * ap];
    mD = [mD[0] + (52 - mD[0]) * ap, mD[1] + (-112 + dy - mD[1]) * ap];
  }
  // halter: quadril → peito → acima da cabeça
  const hy = hl < 0.5 ? -100 + (-196 + 100) * (hl / 0.5) : -196 + (-392 + 196) * ((hl - 0.5) / 0.5);
  const hX = 22 + 10 * Math.sin(hl * Math.PI);
  const halterY = hy + dy * (1 - hl);
  if (temHalter) { mE = [-hX, halterY]; mD = [hX, halterY]; }
  const bracoAtras = temHalter && hl > 0.62;
  const kE = temHalter ? (hl > 0.5 ? 0.05 : 0.22) : 0.16;
  const bE = curva(oE, mE, kE, 1), bD = curva(oD, mD, kE, -1);
  const fx = vira * 44;
  const quadril = -96 + dy;
  // pernas (quadril → joelho → pé)
  const pE: Pt = sentado ? [-30, -4] : [-28 - passo * 22 - ag * 18, -4 + Math.max(0, passo) * -12];
  const pD: Pt = sentado ? [30, -4] : [28 + passo * 22 + ag * 18, -4 + Math.max(0, -passo) * -12];
  const hE: Pt = [-30, -80 + dy], hD: Pt = [30, -80 + dy];
  const joelho = (h: Pt, p: Pt, l: number): Pt => [(h[0] + p[0]) / 2 + l * ag * 26, (h[1] + p[1]) / 2 - ag * 4];
  const jE = joelho(hE, pE, -1), jD = joelho(hD, pD, 1);

  /* ---------- rabo de cavalo */
  const lado = Math.tanh((0.2 - vira) * 5);
  const B: Pt = [8 - vira * 52, HY - 80];
  const idle = Math.sin(a * 2.1) * 4, idleP = Math.sin(a * 2.1 - 0.9) * 6;
  const rp = raboPonta ?? rabo * 0.5;
  const base: Pt[] = [[0, 0], [24, -18], [66, -10], [96, 30], [104, 90], [92, 138]];
  const ptsRabo = base.map(([x, y], i) => {
    const u = i / (base.length - 1);
    const ang = (((rabo + idle) * u + (rp + idleP) * u * u) * Math.PI) / 180;
    const xx = x * lado, cs = Math.cos(ang * lado), sn = Math.sin(ang * lado);
    return [B[0] + xx * cs - y * sn, B[1] + xx * sn + y * cs] as Pt;
  });
  const dRabo = fita(ptsRabo, (u) => Math.pow(1 - u, 0.55) * (28 + 34 * Math.sin(u * Math.PI)) + 5);

  /* ---------- braço com manga bufante */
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

  /* ---------- pernas */
  const pernas = sentado ? (
    <g>{[-1, 1].map((l) => <Membro key={l} de={[l * 30, -58]} ate={[l * 31, -10]} larg={28} cor={K.jeans} k={0} />)}</g>
  ) : (
    <g>
      {([[hE, jE, pE, 1], [hD, jD, pD, -1]] as [Pt, Pt, Pt, number][]).map(([h, j, p, l], i) => (
        <g key={i}>
          <Membro de={h} ate={j} larg={29} cor={K.jeans} k={0} lado={l} />
          <Membro de={j} ate={p} larg={27} cor={K.jeans} k={0} lado={l} />
          <path d={`M${f1(j[0])} ${f1(j[1])} L${f1(h[0])} ${f1(h[1])}`} stroke={K.jeans} strokeWidth={29} strokeLinecap="round" />
          <Risco d={`M${f1(p[0] - 12)} ${f1(p[1] - 16)} L${f1(p[0] + 12)} ${f1(p[1] - 16)}`} sw={2.4} cor={K.jeansS} />
        </g>
      ))}
    </g>
  );
  /** em pé: esconde o contorno de baixo do quadril por dentro de cada perna (a perna "sai" do quadril sem costura) */
  const cobre = !sentado && (
    <g>
      {([[hE, jE], [hD, jD]] as [Pt, Pt][]).map(([h, j], i) => {
        const L = Math.hypot(j[0] - h[0], j[1] - h[1]) || 1, ux = (j[0] - h[0]) / L, uy = (j[1] - h[1]) / L;
        return <path key={i} d={`M${f1(h[0] + bx * 0.6)} ${f1(h[1])} L${f1(h[0] + ux * 18)} ${f1(h[1] + uy * 18)}`} stroke={K.jeans} strokeWidth={28} strokeLinecap="butt" />;
      })}
    </g>
  );
  /** sentada: coxas em escorço por cima do quadril */
  const coxas = sentado && (
    <g>
      {[-1, 1].map((l) => (
        <Massa key={"c" + l} d={`M${l * 30 - 27} -78 C${l * 30 - 30} -52 ${l * 30 + 30} -52 ${l * 30 + 27} -78 C${l * 30 + 24} -90 ${l * 30 - 24} -90 ${l * 30 - 27} -78 Z`} cor={K.jeans} sombra={K.jeansS} luz={5} brilho={[l * 30 - 10, -80, 8, 3]} corBrilho={K.jeansB} />
      ))}
      {[-1, 1].map((l) => <Risco key={"b" + l} d={`M${l * 30 - 22} -64 Q${l * 30} -58 ${l * 30 + 22} -64`} sw={2.4} cor={K.jeansS} />)}
    </g>
  );

  /* ---------- jeans (quadril + cós + botão) */
  const g0 = 10 * bt; // abertura do cós
  const jeans = (
    <g transform={`translate(${bx * 0.6} ${dy})`}>
      <Massa d="M-60 -120 L60 -120 C63 -104 63 -88 58 -74 Q30 -64 6 -72 L0 -80 L-6 -72 Q-30 -64 -58 -74 C-63 -88 -63 -104 -60 -120 Z"
        cor={K.jeans} sombra={K.jeansS} luz={8} brilho={[-38, -96, 10, 6, 0]} corBrilho={K.jeansB}>
        {/* bolsos e pesponto */}
        <path d="M-56 -100 Q-36 -96 -30 -78 M56 -100 Q36 -96 30 -78" fill="none" stroke={K.costura} strokeWidth={2.2} strokeDasharray="4 4" />
        <path d="M6 -98 L6 -84 Q6 -78 0 -76" fill="none" stroke={K.costura} strokeWidth={2.2} strokeDasharray="4 4" />
        {/* tensão do aperto */}
        {ap > 0.05 && [-1, 1].map((l) => [0, 1, 2].map((i) => (
          <path key={l + "" + i} d={`M${l * (10 + i * 9)} ${-94 + i * 4} q${l * 8} ${4 + i * 2} ${l * 16} ${10 + i * 3}`} fill="none" stroke={K.jeansS} strokeWidth={3} strokeLinecap="round" opacity={ap} />
        )))}
      </Massa>
      {/* V aberto quando o botão foi embora */}
      {bt > 0.01 && (
        <g>
          <path d={`M${-g0 - 5} -121 L${g0 + 5} -121 L0 -84 Z`} fill={C.pele} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M0 -112 L0 -90`} stroke={K.jeansS} strokeWidth={3} strokeDasharray="2 3" />
        </g>
      )}
      {/* cós */}
      <g>
        <Massa d={`M-61 -121 L${-g0 - 2} -121 L${-g0 * 0.6 - 2} -101 L-61 -101 Z`} cor={K.jeans} sombra={K.jeansS} luz={3} brilho={null} sw={SW * 0.85}>
          <path d="M-58 -117 L-4 -117 M-58 -105 L-4 -105" stroke={K.costura} strokeWidth={2} strokeDasharray="4 4" />
        </Massa>
        <Massa d={`M${g0 + 2} -121 L61 -121 L61 -101 L${g0 * 0.6 + 2} -101 Z`} cor={K.jeans} sombra={K.jeansS} luz={3} brilho={null} sw={SW * 0.85}>
          <path d="M4 -117 L58 -117 M4 -105 L58 -105" stroke={K.costura} strokeWidth={2} strokeDasharray="4 4" />
        </Massa>
        {/* passantes */}
        {[-40, 40].map((x) => <rect key={x} x={x - 4} y={-124} width={8} height={24} rx={3} fill={K.jeans} stroke={C.linha} strokeWidth={2.6} />)}
        {/* casa vazia do botão (quando sumiu) */}
        {bt > 0.01 && <path d={`M${-g0 - 14} -111 L${-g0 - 6} -111`} stroke={C.linha} strokeWidth={3.4} strokeLinecap="round" />}
        {bt > 0.01 && [0, 1, 2].map((i) => <path key={i} d={`M${g0 + 8 + i * 3} -114 q2 ${-5 - i * 2} ${5 + i} ${-7 - i}`} fill="none" stroke={C.linha} strokeWidth={2} />)}
      </g>
    </g>
  );

  /* ---------- botão (por cima da barra da blusa: sempre visível) */
  const botaoEl = (
    <g transform={`translate(${bx * 0.6} ${dy})`}>
        {/* BOTÃO */}
        {bt <= 0.01 && (
          <g transform={`translate(${f1(BOTAO_ELA[0] + Math.sin(a * 37) * 1.6 * ap)} ${f1(BOTAO_ELA[1] - 1 + Math.cos(a * 29) * 1.2 * ap)})`}>
            <circle r={10.5} fill={K.ouro} stroke={C.linha} strokeWidth={3.4} />
            <circle r={6} fill="none" stroke={K.ouroS} strokeWidth={2} />
            <circle cx={-3} cy={-3} r={2.2} fill="#fff6c8" />
            {ap > 0.3 && Math.sin(a * 19) > -0.2 && [-1, 1].map((l) => <Risco key={l} d={`M${l * 14} -10 l${l * 7} -5 M${l * 15} 2 l${l * 8} 0`} sw={2.4} op={ap} />)}
          </g>
        )}
    </g>
  );

  /* ---------- tronco (blusa) */
  const estufa = ap * 5;
  const tronco = (
    <g transform={`translate(${bx} ${dy})`}>
      <Massa d={`M-26 -186 C-40 -184 -52 -180 -56 -170 C-62 -150 ${-62 - estufa} -132 ${-60 - estufa * 1.4} -118 C-40 -114 40 -114 ${60 + estufa * 1.4} -118 C${62 + estufa} -132 62 -150 56 -170 C52 -180 40 -184 26 -186 C16 -168 -16 -168 -26 -186 Z`}
        cor={K.blusa} sombra={K.blusaS} luz={12} brilho={[-34, -160, 9, 18, 12]} corBrilho={K.blusaB}>
        {/* pregas da blusa */}
        <path d="M-30 -140 Q-24 -128 -28 -116 M32 -146 Q26 -132 30 -118" fill="none" stroke={K.blusaS} strokeWidth={3} strokeLinecap="round" />
        {ap > 0.05 && <path d={`M-54 -126 Q0 -118 54 -126`} fill="none" stroke={K.blusaS} strokeWidth={3} opacity={ap} />}
      </Massa>
      {/* pescoço/decote + pingente */}
      <g transform={`translate(${vira * 10} 0)`}>
      <path d="M-24 -184 C-14 -170 14 -170 24 -184 Z" fill={C.pele} />
      <path d="M-26 -186 C-16 -168 16 -168 26 -186" fill="none" stroke={C.linha} strokeWidth={SW * 0.8} strokeLinecap="round" />
      <path d="M-14 -182 Q0 -172 14 -182" fill="none" stroke={K.ouroS} strokeWidth={1.6} />
      <circle cx={0} cy={-175} r={3.6} fill={K.ouro} stroke={C.linha} strokeWidth={1.8} />
      </g>
      {janela && (
        <g transform={`translate(${JANELA_ELA.x + vira * 8} ${JANELA_ELA.y})`}>
          <JanelaRX r={JANELA_ELA.r} a={a}  abre={janelaAbre}>{janela}</JanelaRX>
        </g>
      )}
    </g>
  );

  /* ---------- cabeça */
  const cabecaEl = (
    <g transform={`translate(0 ${dy})`}>
      {/* rabo de cavalo (atrás) */}
      <Massa d={dRabo} cor={K.cabelo} sombra={K.cabeloS} luz={8} brilho={null}>
        <path d={`M${f1(ptsRabo[1][0])} ${f1(ptsRabo[1][1])} Q${f1(ptsRabo[2][0])} ${f1(ptsRabo[2][1] - 4)} ${f1(ptsRabo[3][0] - 6 * lado)} ${f1(ptsRabo[3][1])} T${f1(ptsRabo[5][0] - 6 * lado)} ${f1(ptsRabo[5][1] - 10)}`} fill="none" stroke={K.cabeloB} strokeWidth={6} strokeLinecap="round" opacity={0.75} />
        <path d={`M${f1(ptsRabo[2][0])} ${f1(ptsRabo[2][1] + 10)} Q${f1(ptsRabo[3][0])} ${f1(ptsRabo[3][1] + 4)} ${f1(ptsRabo[4][0] + 6 * lado)} ${f1(ptsRabo[4][1])}`} fill="none" stroke={K.cabeloS} strokeWidth={3} strokeLinecap="round" />
      </Massa>
      {/* orelhas + brinco */}
      {[-1, 1].map((l) => (l * vira < 0.55 ? (
        <g key={l} transform={`translate(${l * (HRX - 4) + vira * 12} ${HY + 12})`}>
          <g transform={`scale(${-l} 1)`}>
            <Massa d="M0 -15 A14 16 0 1 0 0 15 Z" cor={C.pele} sombra={C.peleS} luz={3} brilho={null} sw={SW * 0.85} />
            <Risco d="M-5 -6 Q-9 0 -4 6" sw={2.4} cor={C.peleS} />
          </g>
          <circle cx={l * 6} cy={15} r={4.6} fill={K.ouro} stroke={C.linha} strokeWidth={2.2} />
        </g>
      ) : null))}
      <Massa d={cabeca(vira * 5)} cor={C.pele} sombra={C.peleS} luz={13} brilho={[-42, HY - 30, 15, 9, -30]} corBrilho={C.peleB} opBrilho={0.8} />
      {/* rosto */}
      <g transform={`translate(${fx} ${HY + 6})`}>
        <RostoH expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={13.5} dist={2.75} vira={vira * 0.8} pele={C.pele}
          corSobr={K.cabeloS} swSobr={0.36} arcoSobr={0.2} cilios olhoTreme={olhoTreme} vergonha={vergonha} a={a} />
        {/* narizinho */}
        <path d={`M${vira * 13 - 4} 15 Q${vira * 13} 19 ${vira * 13 + 4} 15`} fill="none" stroke={C.peleS} strokeWidth={3.2} strokeLinecap="round" />
      </g>
      {/* CABELO: calota com franjinha recortada */}
      <g transform={`translate(${vira * 12} 0)`}>
        <Massa d={`M-92 ${HY + 6} C-100 ${HY - 52} -64 ${HY - 90} 0 ${HY - 90} C64 ${HY - 90} 100 ${HY - 52} 92 ${HY + 6} L84 ${HY + 6} C84 ${HY - 14} 80 ${HY - 26} 72 ${HY - 34}
          Q${58 + vira * 4} ${HY - 18} ${46 + vira * 6} ${HY - 38} Q${30 + vira * 8} ${HY - 20} ${14 + vira * 8} ${HY - 40} Q${-4 + vira * 8} ${HY - 20} ${-20 + vira * 8} ${HY - 40} Q${-38 + vira * 6} ${HY - 22} ${-52 + vira * 4} ${HY - 38} Q-66 ${HY - 24} -74 ${HY - 34} C-82 ${HY - 24} -84 ${HY - 12} -84 ${HY + 6} Z`}
          cor={K.cabelo} sombra={K.cabeloS} luz={10} brilho={null}>
          <path d={`M-60 ${HY - 66} Q-20 ${HY - 86} 30 ${HY - 80}`} fill="none" stroke={K.cabeloB} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
          {/* fios puxados pra trás, até a xuxinha */}
          {[-60, -30, 30, 60].map((x) => <path key={x} d={`M${x} ${HY - 50} Q${x * 0.6} ${HY - 74} ${B[0] - vira * 12} ${HY - 80}`} fill="none" stroke={K.cabeloS} strokeWidth={2.6} strokeLinecap="round" opacity={0.8} />)}
        </Massa>
        {/* mechinhas soltas nas têmporas */}
        {[-1, 1].map((l) => (
          <Massa key={l} d={`M${l * 78} ${HY - 30} C${l * 94} ${HY - 8} ${l * 86} ${HY + 16} ${l * 96} ${HY + 34} C${l * 80} ${HY + 20} ${l * 74} ${HY - 4} ${l * 70} ${HY - 24} Z`} cor={K.cabelo} sombra={K.cabeloS} luz={3} brilho={null} sw={SW * 0.8} />
        ))}
      </g>
      {/* xuxinha (menta) na raiz do rabo */}
      <g transform={`translate(${f1(B[0])} ${f1(B[1] + 2)})`}>
        <Massa d="M-17 0 C-17 -12 17 -12 17 0 C17 12 -17 12 -17 0 Z" cor={K.menta} sombra={K.mentaS} luz={4} brilho={[-6, -5, 5, 2.5]} sw={SW * 0.85}>
          {[-9, 0, 9].map((x) => <path key={x} d={`M${x} -9 Q${x + 3} 0 ${x} 9`} fill="none" stroke={K.mentaS} strokeWidth={2.2} />)}
        </Massa>
      </g>
      {/* faixa de suor */}
      {faixa && (
        <g transform={`translate(${vira * 12} 0)`}>
          <Massa d={`M-94 ${HY - 30} C-70 ${HY - 66} 70 ${HY - 66} 94 ${HY - 30} L92 ${HY - 8} C70 ${HY - 42} -70 ${HY - 42} -92 ${HY - 8} Z`} cor={K.menta} sombra={K.mentaS} luz={5} brilho={null} sw={SW * 0.9}>
            {Array.from({ length: 17 }, (_, i) => { const x = -80 + i * 10; return <path key={i} d={`M${x} ${HY - 52 + Math.abs(x) * 0.18} l0 14`} stroke={K.mentaS} strokeWidth={1.8} opacity={0.7} />; })}
            <path d={`M-92 ${HY - 19} C-70 ${HY - 54} 70 ${HY - 54} 92 ${HY - 19}`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.85} />
          </Massa>
        </g>
      )}
      <SuorTesta int={suor} a={a} pts={[[-58 + fx, HY - 18, -14], [62 + fx, HY - 10, 14], [76 + fx, HY + 24, 22]]} s={0.9} />
    </g>
  );

  /* ---------- braços cruzados */
  const cruzados = (
    <g transform={`translate(${bx} ${dy})`}>
      <Membro de={[-48, -172]} ate={[-60, -128]} larg={16} cor={C.pele} k={0.1} lado={1} />
      <Membro de={[48, -172]} ate={[60, -128]} larg={16} cor={C.pele} k={0.1} lado={-1} />
      {/* antebraço esquerdo (de baixo) */}
      <Membro de={[-60, -128]} ate={[34, -150]} larg={17} cor={C.pele} k={0.06} lado={1} />
      <Mao x={38} y={-152} ang={-12} r={13} cor={C.pele} sombra={C.peleS} lado={-1} fecha={1} />
      {/* antebraço direito (por cima) */}
      <Membro de={[60, -128]} ate={[-36, -140]} larg={17} cor={C.pele} k={-0.06} lado={-1} />
      <Mao x={-40} y={-140} ang={186} r={14} cor={C.pele} sombra={C.peleS} lado={1} fecha={0.9} />
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 48} -172) rotate(${l < 0 ? 104 : 76})`}>
          <Massa d="M-8 -18 C6 -26 24 -24 30 -14 C34 -6 34 6 30 14 C24 24 6 26 -8 18 C-14 8 -14 -8 -8 -18 Z" cor={K.blusa} sombra={K.blusaS} luz={6} brilho={[6, -12, 7, 3, 0]} corBrilho={K.blusaB} sw={SW * 0.9}>
            <path d="M24 -20 L24 20" stroke={K.blusaS} strokeWidth={4} />
          </Massa>
        </g>
      ))}
    </g>
  );

  const corpo = (
    <g>
      {pernas}
      {sentado ? (
        <g><Tenis x={-36} y={-4} lado={-1} /><Tenis x={36} y={-4} lado={1} /></g>
      ) : (
        <g><Tenis x={pE[0] - 6} y={pE[1]} lado={-1} /><Tenis x={pD[0] + 6} y={pD[1]} lado={1} /></g>
      )}
      <g transform={`rotate(${incl} 0 ${quadril})`}>
        {bracoAtras && braco(oE, mE, 1, bE)}
        {bracoAtras && braco(oD, mD, -1, bD)}
        {jeans}
        {cobre}
        {coxas}
        {tronco}
        {botaoEl}
        {bracoAtras && [[oE, -1], [oD, 1]].map(([o, l]) => (
          <g key={l as number} transform={`translate(${f1((o as Pt)[0])} ${f1((o as Pt)[1])}) rotate(${(l as number) < 0 ? -112 : -68})`}>
            <Massa d="M-8 -18 C6 -26 24 -24 30 -14 C34 -6 34 6 30 14 C24 24 6 26 -8 18 C-14 8 -14 -8 -8 -18 Z" cor={K.blusa} sombra={K.blusaS} luz={6} brilho={[6, -12, 7, 3, 0]} corBrilho={K.blusaB} sw={SW * 0.9}>
              <path d="M24 -20 L24 20" stroke={K.blusaS} strokeWidth={4} />
            </Massa>
          </g>
        ))}
        {cabecaEl}
        {almofada && <Em x={bx} y={-128 + dy}><Almofada /></Em>}
      </g>
      {bracosCruzados ? cruzados : (
        <g>
          {!bracoAtras && braco(oE, mE, 1, bE)}
          {!bracoAtras && braco(oD, mD, -1, bD)}
          {temHalter && <Em x={(mE[0] + mD[0]) / 2} y={(mE[1] + mD[1]) / 2}><HalterH s={0.95} /></Em>}
          {objE && <Em x={mE[0]} y={mE[1]}>{objE}</Em>}
          {objD && <Em x={mD[0]} y={mD[1]}>{objD}</Em>}
          <Mao x={mE[0]} y={mE[1]} ang={temHalter ? (hl > 0.5 ? -90 : 90) : ap > 0.3 ? 20 : bE.ang} r={15} cor={C.pele} sombra={C.peleS} lado={-1} fecha={temHalter || ap > 0.3 ? 1 : fechaE} dedo={dedoE} />
          <Mao x={mD[0]} y={mD[1]} ang={temHalter ? (hl > 0.5 ? -90 : 90) : ap > 0.3 ? 160 : bD.ang} r={15} cor={C.pele} sombra={C.peleS} lado={1} fecha={temHalter || ap > 0.3 ? 1 : fechaD} dedo={dedoD} />
        </g>
      )}
    </g>
  );

  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {sombra && <SombraChao rx={sentado ? 110 : 90} />}
      {sentado && cadeira && <CadeiraJantar assento={ASSENTO_ELA} larg={164} encosto={176} />}
      {corpo}
    </g>
  );
};

