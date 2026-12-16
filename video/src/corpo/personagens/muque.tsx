// MUQUE — fibra de músculo (ep. 02 "Metabolismo dele x dela"). O "motor" do corpo: folgado, forte, gasta energia até parado.
// Corpo em FUSO (largo no meio, afinando em cima e embaixo, como um feixe muscular) vermelho-carne com ESTRIAS claras
// curvas no comprimento, faixa de suor branca na testa, munhequeiras brancas, braços de macarrão fortes (bíceps aparece na
// pose de força), tênis branco de listra vermelha. MARCA REGISTRADA: CHAMA-PILOTO na ponta da cabeça, saindo de um
// bico de queimador de metal (base azul de gás + chama laranja/amarela emissiva) = "motor ligado".
//
// Escala 1: pés na origem (0,0), y negativo pra cima. Fuso de y −292 (ponta) a y −46; largura máx. ≈ 160 (y ≈ −162).
// Altura ≈ 300 até o bico, ≈ 380 até a ponta da chama acesa (chama=1). Glóbi ≈ 300.
//
// PONTOS DE ANCORAGEM (escala 1, pose em pé, vira 0) — ver MUQUE abaixo:
//   bico da chama  (0, −306)   · rosto (entre os olhos) (0, −200)   · ombros (±72, −157)   · peito/centro (0, −162)
// REDE (`rede`): o corpo deita de barriga pra cima (cabeça à ESQUERDA, um pouco erguida, pernas cruzadas à direita,
//   mãos atrás da cabeça). A ORIGEM passa a ser o ponto mais baixo das costas = onde a rede afunda (pôr no fundo da curva
//   da rede do lote D). Comprimento ≈ 330 (cabeça à esquerda, x ≈ −190; pés x ≈ +140), altura ≈ 160 acima da origem; a chama continua subindo (vertical).
//
// PROPS: padrão `expr olhar pisca boca vira incl maoE maoD fechaE fechaD dedoD dedoE passo s sombra objE objD` +
//   a        tempo (s): tremular da chama, fumacinha, Zzz, corrida, pisca automático (se `pisca` não vier)
//   chama    0…1.6 — 0 = apagada (brasinha cinza + fumacinha) · 1 = acesa · >1 até 1,6 = chama forte (faíscas)
//   oculos   óculos esportivos de lente única espelhada (viseira envolvente)
//   rede     pose deitada (ver acima) · dorme  Zzz saindo da cabeça (use com expr "sono")
//   forca    0…1 pose de fortão (bíceps duplo; o bíceps incha com o valor)
//   corre    ciclo de corrida (usa `a`; corre pra DIREITA, 2,4 passadas/s). `vel` muda a cadência.
//   joinha   mão direita em joinha · suor  gotinhas de suor
//   seed     variação para grupo de 8–10: tom de vermelho, tamanho (±6%), fase da chama e da piscada (seed 0 = padrão)
import React from "react";
import { C, Em, Expr, Mao, Massa, Pt, Rosto, SW, SWD, Suor, c01, curva, lerp, piscar, useUid } from "../base";
import { caminho, h01, mistura } from "../fx";

export type MuqueProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number;
  a?: number; chama?: number; oculos?: boolean; rede?: boolean; dorme?: boolean; forca?: number; corre?: boolean; vel?: number;
  joinha?: boolean; suor?: boolean; seed?: number;
  objD?: React.ReactNode; objE?: React.ReactNode; sombra?: boolean; s?: [number, number];
};

/** cores do Muque: [base, sombra, brilho, estria]. Índice 0 = padrão; 1–4 = variações de grupo */
export const CORES_MUQUE: [string, string, string, string][] = [
  ["#d94f58", "#a02c40", "#ff9d9a", "#f8b3ae"],
  ["#c94456", "#8f2438", "#f58f98", "#f2a6ad"],
  ["#e25f55", "#ad3640", "#ffab9c", "#ffc0b2"],
  ["#cf4a4a", "#962a36", "#ff9a92", "#f6aaa2"],
  ["#dd5a68", "#a5304a", "#ffa6b0", "#fbbcc2"],
];
const TENIS = "#fbf7f2", TENIS_S = "#d7cfd6";
const OCULOS = "#1f3346", OCULOS_B = "#ff9d3c", OCULOS_B2 = "#ff5f8a";
const METAL = C.metal, METAL_S = C.metalS, METAL_B = C.metalB;

const TOP = -292, BOT = -46, W = 80; // fuso
const YC = -162; // centro do corpo (largura máxima)
const Y_ROSTO = -200, Y_OMBRO = -157, Y_FAIXA = -248;
const RED_Y = 78, RED_ROT = -80; // rede: centro do corpo fica em (0, −RED_Y), corpo girado (cabeça à esquerda)

/** pontos de ancoragem (escala 1, em pé, vira 0) */
export const MUQUE = { bico: [0, TOP - 14] as Pt, rosto: [0, Y_ROSTO] as Pt, ombroE: [-72, Y_OMBRO] as Pt, ombroD: [72, Y_OMBRO] as Pt, centro: [0, YC] as Pt, alturaCorpo: 306, redeCentro: [0, -RED_Y] as Pt };

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
/** meia-largura do fuso no parâmetro t (0 = ponta de cima, 1 = ponta de baixo) */
const hw = (t: number, w: number) => w * Math.pow(Math.max(0, Math.sin(Math.PI * c01(t))), 0.62) * (1 - 0.1 * t);
const yDe = (t: number) => TOP + (BOT - TOP) * t;
const tDe = (y: number) => (y - TOP) / (BOT - TOP);
/** linha central levemente em S (fibra viva) */
const cxDe = (t: number, vira: number) => 4 * Math.sin(Math.PI * 2 * t) + vira * 6 * Math.sin(Math.PI * t);
const qPt = (o: Pt, c: Pt, m: Pt, t: number): Pt => [(1 - t) * (1 - t) * o[0] + 2 * (1 - t) * t * c[0] + t * t * m[0], (1 - t) * (1 - t) * o[1] + 2 * (1 - t) * t * c[1] + t * t * m[1]];
const gira = (p: Pt, ang: number, c: Pt = [0, 0]): Pt => {
  const g = (ang * Math.PI) / 180, x = p[0] - c[0], y = p[1] - c[1];
  return [c[0] + x * Math.cos(g) - y * Math.sin(g), c[1] + x * Math.sin(g) + y * Math.cos(g)];
};

/* ------------------------------------------------------------------ CHAMA-PILOTO (exportada: ícones, HUD, fornalha) */
/** Chama-piloto com base na origem, subindo (−y). `k` 0…1.6 (0 = brasa + fumacinha), `inc` = inclinação da ponta (graus, vento/corrida). */
export const ChamaPiloto: React.FC<{ k?: number; a?: number; inc?: number; seed?: number; tam?: number; fumaca?: boolean }> = ({ k = 1, a = 0, inc = 0, seed = 0, tam = 1, fumaca = true }) => {
  const ph = seed * 1.7;
  const acesa = c01(k / 0.18); // 0 → 0,18: a chama nasce
  const brasa = 1 - c01(k / 0.12);
  const kk = Math.max(k, 0.18 * acesa);
  const h = (34 + 52 * kk) * (1 + 0.09 * Math.sin(a * 23 + ph) + 0.05 * Math.sin(a * 37 + 1 + ph)) * acesa;
  const w = (11 + 9 * kk) * (1 + 0.05 * Math.sin(a * 19 + 2 + ph)) * Math.sqrt(acesa);
  const tipX = Math.sin(a * 9 + ph) * 5 * kk + Math.tan((inc * Math.PI) / 180) * h * 0.8;
  const gota = (sx: number, sy: number, dx = 0) => {
    const ww = w * sx, hh = h * sy, tx = tipX * sy + dx;
    return `M${f1(-ww)} 0 C${f1(-ww)} ${f1(-hh * 0.42)} ${f1(tx - ww * 0.35)} ${f1(-hh * 0.66)} ${f1(tx)} ${f1(-hh)} C${f1(tx + ww * 0.35)} ${f1(-hh * 0.66)} ${f1(ww)} ${f1(-hh * 0.42)} ${f1(ww)} 0 A${f1(ww)} ${f1(ww * 0.85)} 0 0 1 ${f1(-ww)} 0 Z`;
  };
  const faiscas = k > 1.05 ? [0, 1, 2, 3].map((i) => {
    const p = (a * 1.6 + h01(i, seed + 4)) % 1, dx = (h01(i, seed + 5) - 0.5) * 50 + tipX * p;
    return <circle key={i} cx={f1(dx + Math.sin(a * 7 + i) * 6)} cy={f1(-h * (0.6 + p * 0.9))} r={f1((3.8 - p * 2.6) * Math.min(1, (k - 1.05) * 3))} fill="#ffe27a" stroke={C.linha} strokeWidth={1.6} opacity={1 - p} />;
  }) : null;
  return (
    <g transform={`scale(${tam})`}>
      {/* brasinha apagada */}
      {brasa > 0.01 && (
        <g opacity={brasa}>
          <ellipse cx={0} cy={-6} rx={11} ry={8} fill="#7d7480" stroke={C.linha} strokeWidth={SWD} />
          <ellipse cx={-3} cy={-9} rx={4} ry={2.4} fill="#b5adb8" />
          <circle cx={3} cy={-4} r={2.6} fill="#ff8a3c" opacity={0.55 + 0.35 * Math.sin(a * 3 + ph)} />
          {fumaca && [0, 1, 2].map((i) => {
            const p = (a * 0.55 + i / 3 + h01(i, seed)) % 1;
            return <circle key={i} cx={f1(Math.sin(p * 6 + i * 2 + ph) * 8 * (0.3 + p))} cy={f1(-16 - p * 70)} r={f1(4 + p * 11)} fill="#d9d2dc" stroke={C.linhaLonge} strokeWidth={2} opacity={f1(Math.sin(p * Math.PI) * 0.8)} />;
          })}
        </g>
      )}
      {acesa > 0.01 && (
        <g>
          <g filter="url(#glowP)" opacity={0.75}><path d={gota(1.5, 1.12)} fill="#ff9a2e" /></g>
          {k > 1.1 && <g filter="url(#glow)" opacity={0.45 * c01((k - 1.1) * 2)}><circle cx={tipX * 0.4} cy={-h * 0.45} r={h * 0.6} fill="#ffb347" /></g>}
          <path d={gota(1, 1)} fill="#ff7a1f" stroke={C.linha} strokeWidth={SW * 0.85} strokeLinejoin="round" />
          <path d={gota(0.68, 0.74, -1)} fill="#ffc533" />
          <path d={gota(0.38, 0.44, -1)} fill="#fff4c2" />
          {/* base azul de gás (é chama-piloto!) */}
          <path d={`M${f1(-w * 0.82)} -2 Q0 ${f1(-w * 0.9)} ${f1(w * 0.82)} -2 A${f1(w * 0.82)} ${f1(w * 0.5)} 0 0 1 ${f1(-w * 0.82)} -2 Z`} fill="#5fb6ff" opacity={0.9} />
          {faiscas}
        </g>
      )}
    </g>
  );
};

/** bico de queimador (metal) onde a chama nasce; topo na origem */
const Bico: React.FC = () => (
  <g>
    <Massa d="M-13 16 L-10 2 Q-10 -2 -6 -2 L6 -2 Q10 -2 10 2 L13 16 Z" cor={METAL} sombra={METAL_S} luz={4} brilho={[-5, 4, 2.5, 5, 0]} corBrilho={METAL_B} opBrilho={0.9} sw={SW * 0.8} />
    <rect x={-15} y={8} width={30} height={7} rx={3.5} fill={METAL_S} stroke={C.linha} strokeWidth={SWD} />
    {[-5, 0, 5].map((x) => <circle key={x} cx={x} cy={2.5} r={1.6} fill={C.linha} />)}
  </g>
);

/** óculos esportivos: viseira envolvente de lente única espelhada (centro entre os olhos na origem) */
const Viseira: React.FC<{ larg: number; vira: number }> = ({ larg, vira }) => {
  const id = useUid("mv");
  const L = larg, sh = vira * 10;
  const d = `M${-L} -12 Q${sh} -22 ${L} -12 L${L - 4} 8 Q${L * 0.55 + sh} 20 ${8 + sh} 11 Q${sh} 5 ${-8 + sh} 11 Q${-L * 0.55 + sh} 20 ${-L + 4} 8 Z`;
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={OCULOS} />
      <g clipPath={`url(#${id})`}>
        <path d={`M${-L} 10 L${-L * 0.35} -26 L${-L * 0.05} -26 L${-L * 0.7} 14 Z`} fill={OCULOS_B} opacity={0.85} />
        <path d={`M${-L * 0.55} 14 L${0} -26 L${L * 0.12} -26 L${-L * 0.42} 14 Z`} fill={OCULOS_B2} opacity={0.7} />
        <path d={`M${L * 0.2} 16 L${L * 0.75} -26 L${L * 0.85} -26 L${L * 0.3} 16 Z`} fill="#fff" opacity={0.35} />
      </g>
      <path d={d} fill="none" stroke={C.linha} strokeWidth={SW * 0.9} strokeLinejoin="round" />
      <path d={`M${-L * 0.8} -13 Q${sh} -20 ${L * 0.8} -13`} fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

/** braço de macarrão forte, com munhequeira e bíceps opcional (desenhado como peça única) */
const Braco: React.FC<{ de: Pt; ate: Pt; lado: number; cor: string; sombra: string; brilho: string; biceps: number; k?: number; larg?: number }> = ({ de, ate, lado, cor, sombra, brilho, biceps, k = 0.18, larg = 17 }) => {
  const cv = curva(de, ate, k, lado);
  const bc = qPt(de, cv.c, ate, 0.42);
  // bíceps empurrado pra "fora" da curva
  const nx = cv.c[0] - (de[0] + ate[0]) / 2, ny = cv.c[1] - (de[1] + ate[1]) / 2, nl = Math.hypot(nx, ny) || 1;
  const rb = biceps * 17;
  const bp: Pt = [bc[0] + (nx / nl) * rb * 0.55, bc[1] + (ny / nl) * rb * 0.55];
  const w1 = qPt(de, cv.c, ate, 0.8), w2 = qPt(de, cv.c, ate, 0.92);
  return (
    <g fill="none" strokeLinecap="round">
      <path d={cv.d} stroke={C.linha} strokeWidth={larg + SW * 2} />
      {rb > 0.5 && <circle cx={bp[0]} cy={bp[1]} r={rb + SW} fill={C.linha} />}
      <path d={cv.d} stroke={cor} strokeWidth={larg} />
      {rb > 0.5 && <circle cx={bp[0]} cy={bp[1]} r={rb} fill={cor} />}
      {rb > 0.5 && <ellipse cx={bp[0] - rb * 0.3} cy={bp[1] - rb * 0.35} rx={rb * 0.42} ry={rb * 0.26} fill={brilho} opacity={0.7} />}
      {rb > 0.5 && <path d={`M${bp[0] - rb * 0.2} ${bp[1] + rb * 0.75} q${rb * 0.5} ${rb * 0.2} ${rb * 0.9} ${-rb * 0.25}`} stroke={sombra} strokeWidth={3} />}
      {/* munhequeira */}
      <path d={`M${f1(w1[0])} ${f1(w1[1])} L${f1(w2[0])} ${f1(w2[1])}`} stroke={C.linha} strokeWidth={larg + SW * 2 + 6} strokeLinecap="butt" />
      <path d={`M${f1(w1[0])} ${f1(w1[1])} L${f1(w2[0])} ${f1(w2[1])}`} stroke={TENIS} strokeWidth={larg + 6} strokeLinecap="butt" />
    </g>
  );
};

/** tênis (lado 1 = direito) */
const Tenis: React.FC<{ x: number; y: number; lado: number; rot?: number; listra: string }> = ({ x, y, lado, rot = 0, listra }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${lado} 1)`}>
    <Massa d="M-15 -12 C-15 -24 6 -26 13 -16 C23 -14 31 -8 31 -1 C31 5 27 6 21 6 L-13 6 C-19 6 -19 -4 -15 -12 Z" cor={TENIS} sombra={TENIS_S} luz={5} brilho={[-2, -16, 7, 3.5]} sw={SW * 0.9} />
    <path d="M-4 -18 L8 -4 M3 -21 L15 -8" stroke={listra} strokeWidth={4} strokeLinecap="round" />
    <path d="M-16 1 L31 1" stroke={C.linha} strokeWidth={2.6} />
  </g>
);

const Zzz: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => (
  <g transform={`translate(${f1(x)} ${f1(y)})`}>
    {[0, 1, 2].map((i) => {
      const p = (a * 0.45 + i / 3) % 1, tam = 16 + p * 22;
      return (
        <text key={i} x={f1(16 + p * 60 + Math.sin(p * 7) * 8)} y={f1(-p * 110)} fontFamily="Lon" fontSize={f1(tam)} fill={C.branco} stroke={C.linha} strokeWidth={4} paintOrder="stroke" opacity={f1(Math.sin(p * Math.PI) * 1.2 > 1 ? 1 : Math.sin(p * Math.PI) * 1.2)} transform={`rotate(${f1(-12 + p * 10)} ${f1(16 + p * 60)} ${f1(-p * 110)})`}>Z</text>
      );
    })}
  </g>
);

export const Muque: React.FC<MuqueProps> = (p) => {
  const { a = 0, seed = 0, chama = 1, oculos = false, rede = false, dorme = false, forca = 0, corre = false, vel = 1, joinha = false, suor = false,
    expr: exprP, olhar = [0, 0], boca = 0, fechaE = 0.5, fechaD = 0.5, dedoD, dedoE, objD, objE, sombra = true, s = [1, 1] } = p;
  const [cor, corS, corB, corE] = CORES_MUQUE[seed > 0 ? 1 + Math.floor(h01(seed, 3) * 4) : 0];
  const tamV = seed > 0 ? 0.95 + h01(seed, 5) * 0.11 : 1;
  const pisca = p.pisca ?? (rede && dorme ? 0 : piscar(a, 5 + seed * 3));
  const forcaK = c01(forca);
  let vira = p.vira ?? (corre ? 0.35 : 0);
  let incl = p.incl ?? 0;
  let passo = p.passo ?? 0;
  let bob = 0;
  let maoE: Pt = p.maoE ?? [-100, -92];
  let maoD: Pt = p.maoD ?? [100, -92];
  let fE = fechaE, fD = fechaD;
  let kBraco = 0.18;
  // pose de força (bíceps duplo)
  if (forcaK > 0) {
    maoE = [lerp(maoE[0], -132, forcaK), lerp(maoE[1], -250, forcaK)];
    maoD = [lerp(maoD[0], 132, forcaK), lerp(maoD[1], -250, forcaK)];
    fE = lerp(fE, 1, forcaK); fD = lerp(fD, 1, forcaK);
    kBraco = 0.18 + 0.3 * forcaK;
  }
  // corrida
  let incChama = 0;
  if (corre) {
    const ph = a * Math.PI * 2 * 1.2 * vel; // 1,2 ciclo/s = 2,4 passadas/s
    passo = Math.sin(ph);
    bob = -Math.abs(Math.cos(ph)) * 14;
    incl = p.incl ?? 9;
    maoE = [-70 - passo * 34, -128 + passo * 26];
    maoD = [74 + passo * 34, -128 - passo * 26];
    fE = 0.9; fD = 0.9;
    incChama = -28;
  }
  if (joinha) { maoD = p.maoD ?? [104, -210]; fD = 1; }
  const expr: Expr = exprP ?? (rede ? (dorme ? "sono" : "feliz") : forcaK > 0.5 ? "determinado" : corre ? "determinado" : dorme ? "sono" : "feliz");
  // mãos atrás da cabeça na rede
  if (rede) { maoE = [-50, -262]; maoD = [54, -264]; fE = 0.7; fD = 0.7; kBraco = 0.5; }

  const w = W * (1 - Math.abs(vira) * 0.1);
  // contorno do fuso
  const N = 18;
  const dir: Pt[] = [], esq: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, y = yDe(t), x = cxDe(t, vira), r = hw(t, w);
    dir.push([x + r, y]);
    esq.push([x - r, y]);
  }
  const fuso = caminho([...dir.slice(0, N), ...esq.reverse().slice(0, N)], true, 0.95);
  // estrias (fibras) no comprimento — giram com `vira` como num cilindro
  const estrias = [-0.86, -0.62, 0.62, 0.86].map((u, k) => {
    const g = Math.asin(u) + vira * 1.05;
    if (Math.abs(g) > 1.45) return null;
    const t0 = 0.1 + 0.04 * (k % 2), t1 = 0.93 - 0.05 * ((k + 1) % 2);
    const pts: Pt[] = [];
    for (let i = 0; i <= 10; i++) { const t = lerp(t0, t1, i / 10); pts.push([cxDe(t, vira) + hw(t, w) * Math.sin(g), yDe(t)]); }
    return pts;
  }).filter(Boolean) as Pt[][];
  // estrias curtas transversais (bandas da fibra) embaixo do rosto
  const bandas = [0.64, 0.72, 0.8].map((t) => {
    const y = yDe(t), r = hw(t, w) * 0.5, x = cxDe(t, vira) + vira * r * 0.5;
    return `M${f1(x - r)} ${f1(y - 3)} Q${f1(x)} ${f1(y + 6)} ${f1(x + r)} ${f1(y - 3)}`;
  });
  const fx = cxDe(tDe(Y_ROSTO), vira) + vira * w * 0.78;
  const topX = cxDe(0, vira);
  // faixa de suor: arco na testa (envolve o cilindro)
  const tF = tDe(Y_FAIXA), rF = hw(tF, w) + 8, xF = cxDe(tF, vira);
  const faixa = (dy: number) => `M${f1(xF - rF)} ${f1(Y_FAIXA + dy - 4)} Q${f1(xF + vira * 20)} ${f1(Y_FAIXA + dy + 14)} ${f1(xF + rF)} ${f1(Y_FAIXA + dy - 4)}`;
  // ombros/pernas
  const tO = tDe(Y_OMBRO), rO = hw(tO, w) * 0.9;
  const oE: Pt = [cxDe(tO, vira) - rO + vira * 22, Y_OMBRO], oD: Pt = [cxDe(tO, vira) + rO + vira * 22, Y_OMBRO];
  const qy = BOT + 8;
  let pE: Pt = [-24 - passo * 26, -5 + Math.max(0, passo) * -16], pD: Pt = [24 - passo * -26, -5 + Math.max(0, -passo) * -16];
  if (rede) { pE = [-16, -8]; pD = [34, -2]; }
  // o cotovelo sempre abre pra FORA: braço pra cima inverte o lado da curva
  const ladoE = maoE[1] < oE[1] - 25 ? -1 : 1, ladoD = maoD[1] < oD[1] - 25 ? 1 : -1;
  const bE = curva(oE, maoE, kBraco, ladoE), bD = curva(oD, maoD, kBraco, ladoD);
  const cabecaChao = rede ? RED_Y : 0;

  const bracoE = <Braco de={oE} ate={maoE} lado={ladoE} cor={corS} sombra={mistura(corS, C.linha, 0.3)} brilho={corB} biceps={forcaK} k={kBraco} />;
  const bracoD = <Braco de={oD} ate={maoD} lado={ladoD} cor={corS} sombra={mistura(corS, C.linha, 0.3)} brilho={corB} biceps={forcaK} k={kBraco} />;
  const maoEl = (lado: number) => {
    const m = lado < 0 ? maoE : maoD, b = lado < 0 ? bE : bD;
    const isJ = joinha && lado > 0;
    return (
      <g>
        <Mao x={m[0]} y={m[1]} ang={isJ ? -8 : b.ang} r={16} cor={cor} sombra={corS} lado={lado} fecha={lado < 0 ? fE : fD} dedo={lado < 0 ? dedoE : dedoD} />
        {isJ && <g transform={`translate(${m[0] + 2} ${m[1] - 14}) rotate(-6)`}><Massa d="M-7 6 L-7 -14 A7 7 0 0 1 7 -14 L7 6 Z" cor={cor} sombra={corS} luz={3} brilho={null} sw={SW * 0.8} /></g>}
      </g>
    );
  };

  // ângulo do corpo em pé (corrida inclina) ou deitado (rede)
  const rotCorpo = rede ? RED_ROT : incl;
  const chamaInc = (rede ? -RED_ROT : 0) - rotCorpo * (rede ? 0 : 1) + incChama;
  const corpo = (
    <g>
      {/* pernas */}
      {[[-1, pE], [1, pD]].map(([l, pp]) => {
        const lado = l as number, pt = pp as Pt;
        return <g key={lado}><path d={curva([lado * 15, qy], pt, 0.1, -lado).d} fill="none" stroke={C.linha} strokeWidth={15 + SW * 2} strokeLinecap="round" /><path d={curva([lado * 15, qy], pt, 0.1, -lado).d} fill="none" stroke={corS} strokeWidth={15} strokeLinecap="round" /></g>;
      })}
      <Tenis x={pE[0] - 4} y={pE[1] + 3} lado={-1} rot={corre ? Math.max(0, passo) * -18 : rede ? -20 : 0} listra={cor} />
      <Tenis x={pD[0] + 4} y={pD[1] + 3} lado={1} rot={corre ? Math.max(0, -passo) * 18 : rede ? 10 : 0} listra={cor} />
      {/* braço de trás na rede (mãos atrás da cabeça) */}
      {rede && bracoE}{rede && bracoD}
      {rede && maoEl(-1)}{rede && maoEl(1)}
      {/* bico + chama */}
      <g transform={`translate(${f1(topX)} ${TOP + 2})`}>
        <g transform="translate(0 -14)">
          <g transform={`rotate(${f1(chamaInc)})`}><ChamaPiloto k={chama} a={a} seed={seed} inc={corre ? -10 : 0} /></g>
        </g>
        <Bico />
      </g>
      {/* FUSO */}
      <Massa d={fuso} cor={cor} sombra={corS} luz={18} brilho={[topX - w * 0.42, -228, 12, 34, 14]} corBrilho={corB} opBrilho={0.7}>
        {estrias.map((pts, k) => (
          <g key={k}>
            <path d={caminho(pts, false)} fill="none" stroke={corS} strokeWidth={3} transform="translate(2.5 1)" opacity={0.6} />
            <path d={caminho(pts, false)} fill="none" stroke={corE} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
          </g>
        ))}
        {bandas.map((d, k) => <path key={k} d={d} fill="none" stroke={corE} strokeWidth={4} strokeLinecap="round" opacity={0.55} />)}
        {/* faixa de suor */}
        <path d={faixa(0)} fill="none" stroke={C.linha} strokeWidth={28} />
        <path d={faixa(0)} fill="none" stroke={TENIS} strokeWidth={21} />
        <path d={faixa(6)} fill="none" stroke={TENIS_S} strokeWidth={6} opacity={0.8} />
        <path d={faixa(0)} fill="none" stroke={cor} strokeWidth={3.5} strokeDasharray="0" opacity={0.9} />
      </Massa>
      {/* rosto */}
      <g transform={`translate(${f1(fx)} ${Y_ROSTO}) rotate(${rede ? 60 : 0})`}>
        <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={13.5} dist={2.75} vira={vira * 0.8} pele={cor} />
        {oculos && <g transform={`translate(${f1(vira * 12)} 1) scale(${1 - Math.abs(vira) * 0.15} 1)`}><Viseira larg={52} vira={vira} /></g>}
      </g>
      {/* braços na frente */}
      {!rede && bracoE}{!rede && bracoD}
      {!rede && objE && <Em x={maoE[0]} y={maoE[1]}>{objE}</Em>}
      {!rede && objD && <Em x={maoD[0]} y={maoD[1]}>{objD}</Em>}
      {!rede && maoEl(-1)}{!rede && maoEl(1)}
      {suor && <Suor x={fx + w * 0.78} y={Y_FAIXA + 32 + Math.sin(a * 3) * 3} s={0.9} rot={15} />}
      {(suor || forcaK > 0.6) && <Suor x={fx - w * 0.8} y={Y_FAIXA + 40} s={0.7} rot={-15} />}
    </g>
  );
  // posição da cabeça no mundo (para o Zzz)
  const cab: Pt = rede ? gira([topX, TOP + 20], RED_ROT, [0, YC]) : [topX, TOP + 30];
  const cabMundo: Pt = rede ? [cab[0], cab[1] - YC - RED_Y] : [cab[0], cab[1] + bob];
  return (
    <g transform={`scale(${Math.round(s[0] * tamV * 1000) / 1000} ${Math.round(s[1] * tamV * 1000) / 1000})`}>
      {sombra && !rede && <ellipse cx={0} cy={4} rx={88} ry={14} fill="#3a0d1f" opacity={corre ? 0.16 : 0.22} />}
      {rede ? (
        <g transform={`translate(0 ${-cabecaChao}) rotate(${RED_ROT}) translate(0 ${-YC})`}>{corpo}</g>
      ) : (
        <g transform={`translate(0 ${f1(bob)}) rotate(${f1(incl)} 0 ${BOT})`}>{corpo}</g>
      )}
      {dorme && <Zzz a={a} x={cabMundo[0] + (rede ? 10 : 30)} y={cabMundo[1] - (rede ? 40 : 60)} />}
    </g>
  );
};
