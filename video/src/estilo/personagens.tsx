// Personagens do estilo "Tinta e Papel": Ovelha ("você"), Pessoa (Jesus, Moisés, João, Elias, discípulos…), Lobo.
// Pés na origem (0,0), de frente. Braços paramétricos: passe a posição da mão (maoE/maoD) em coordenadas locais.
import React from "react";
import { COR } from "./tintaPapel";
import { Hach } from "./pecas";

export type Pt = [number, number];
const T = COR.tinta;

/** Braço como curva grossa do ombro à mão (contorno de tinta + preenchimento). */
const Braco: React.FC<{ de: Pt; ate: Pt; larg: number; cor: string; curva?: number }> = ({ de, ate, larg, cor, curva = 0.25 }) => {
  const mx = (de[0] + ate[0]) / 2, my = (de[1] + ate[1]) / 2;
  let px = -(ate[1] - de[1]), py = ate[0] - de[0];
  if (Math.sign(px) !== Math.sign(de[0]) && px !== 0) { px = -px; py = -py; }
  const cx = mx + px * curva, cy = my + py * curva;
  const d = `M${de[0]} ${de[1]} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ate[0]} ${ate[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={T} strokeWidth={larg + 9} />
      <path d={d} stroke={cor} strokeWidth={larg} />
    </g>
  );
};

export type ExprO = "feliz" | "surpresa" | "tedio" | "nervosa" | "chora" | "ri" | "boquiaberta" | "triste" | "fala" | "doce" | "sem-graca";

export type OvelhaProps = {
  maoE?: Pt; maoD?: Pt; expr?: ExprO; olho?: Pt; piscar?: boolean; boca?: number;
  roupa?: "pastor" | "tunica"; cajado?: boolean; objD?: React.ReactNode; objE?: React.ReactNode;
  velha?: boolean; suor?: boolean; lagrima?: number; reacao?: boolean; brilho?: boolean; id?: string; pulo?: number;
};

/** Ovelha — o avatar do espectador. Altura ~ 290 (cabeça no topo em y≈-285). */
export const Ovelha: React.FC<OvelhaProps> = ({
  maoE = [-86, -66], maoD = [86, -66], expr = "feliz", olho = [0, 0], piscar, boca, roupa = "pastor", cajado = false,
  objD, objE, velha, suor, lagrima = 0, reacao, brilho, id = "ov", pulo = 0,
}) => {
  const la = velha ? "#ece6da" : COR.la;
  const corpo = "M-70 -42 a26 26 0 0 1 4 -46 a28 28 0 0 1 30 -40 a30 30 0 0 1 72 0 a28 28 0 0 1 30 40 a26 26 0 0 1 4 46 a26 26 0 0 1 -34 22 a40 16 0 0 1 -72 0 a26 26 0 0 1 -34 -22 z";
  const tunica = roupa === "tunica";
  const [ox, oy] = olho;
  const abre = boca ?? ({ surpresa: 1, boquiaberta: 1.2, fala: 0.6, ri: 0.8, chora: 0.5, nervosa: 0.15, feliz: 0.35, tedio: 0, triste: 0, doce: 0.25, "sem-graca": 0.1 } as Record<ExprO, number>)[expr];
  return (
    <g transform={`translate(0 ${-pulo})`}>
      {brilho && <circle cx={0} cy={-150} r={190} fill={COR.ouro} opacity={0.35} />}
      <ellipse cx={4} cy={6 + pulo} rx={84 - pulo * 0.2} ry={12} fill={T} opacity={0.18} />
      {cajado && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M80 2 L98 -250 C100 -300 152 -302 152 -262 C152 -240 134 -236 128 -248" stroke={T} strokeWidth={15} />
          <path d="M80 2 L98 -250 C100 -300 152 -302 152 -262 C152 -240 134 -236 128 -248" stroke="#a8743f" strokeWidth={7} />
        </g>
      )}
      <clipPath id={`${id}c`}><path d={corpo} /></clipPath>
      {/* corpo */}
      <path d={corpo} fill={tunica ? "#fbf8f1" : la} stroke={T} strokeWidth={4.6} strokeLinejoin="round" />
      {tunica ? (
        <path d="M-30 -120 L-36 -10 M0 -124 L0 -8 M30 -120 L36 -10" stroke={T} strokeWidth={2} fill="none" opacity={0.7} />
      ) : (
        <path d="M-60 -82 a8 7 0 1 1 10 6 M-28 -102 a8 7 0 1 1 10 6 M10 -94 a8 7 0 1 1 10 6 M40 -74 a8 7 0 1 1 10 6 M-48 -48 a8 7 0 1 1 10 6 M-8 -58 a8 7 0 1 1 10 6 M26 -42 a8 7 0 1 1 10 6"
          stroke={T} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.85} />
      )}
      <Hach id={`${id}h`} clip={`${id}c`} x0={-100} y0={-40} x1={100} y1={10} ang={-30} gap={8} sw={1.5} op={0.5} seed={2} />
      {/* cascos */}
      <path d="M-50 -10 q0 -16 20 -16 q20 0 20 16 q0 8 -20 8 q-20 0 -20 -8 z" fill={COR.casco} stroke={T} strokeWidth={4.6} />
      <path d="M10 -10 q0 -16 20 -16 q20 0 20 16 q0 8 -20 8 q-20 0 -20 -8 z" fill={COR.casco} stroke={T} strokeWidth={4.6} />
      {/* cinto */}
      {!tunica && <path d="M-64 -80 q64 26 128 0 l3 18 q-67 28 -134 0 z" fill={COR.couro} stroke={T} strokeWidth={4.6} strokeLinejoin="round" />}
      {!tunica && <path d="M38 -68 l8 40 l14 -4 l-6 -38 z" fill="#7a4c2c" stroke={T} strokeWidth={4} strokeLinejoin="round" />}
      {tunica && <path d="M-64 -80 q64 22 128 0" stroke={COR.ouro} strokeWidth={6} fill="none" />}
      {/* braços */}
      <Braco de={[-50, -126]} ate={maoE} larg={21} cor={tunica ? "#fbf8f1" : la} />
      <Braco de={[50, -126]} ate={maoD} larg={21} cor={tunica ? "#fbf8f1" : la} />
      <circle cx={maoE[0]} cy={maoE[1]} r={12.5} fill={COR.casco} stroke={T} strokeWidth={4} />
      <circle cx={maoD[0]} cy={maoD[1]} r={12.5} fill={COR.casco} stroke={T} strokeWidth={4} />
      {objE && <g transform={`translate(${maoE[0]} ${maoE[1]})`}>{objE}</g>}
      {objD && <g transform={`translate(${maoD[0]} ${maoD[1]})`}>{objD}</g>}
      {/* pano atrás + orelhas */}
      {!tunica && <path d="M-74 -206 C-88 -170 -82 -132 -62 -114 L62 -114 C82 -132 88 -170 74 -206 Z" fill="#e6d2ac" stroke={T} strokeWidth={4.6} strokeLinejoin="round" />}
      <path d="M-60 -214 C-106 -214 -114 -182 -98 -168 C-86 -160 -66 -174 -54 -192 Z" fill={la} stroke={T} strokeWidth={4.6} strokeLinejoin="round" />
      <path d="M60 -214 C106 -214 114 -182 98 -168 C86 -160 66 -174 54 -192 Z" fill={la} stroke={T} strokeWidth={4.6} strokeLinejoin="round" />
      <path d="M-64 -204 C-92 -204 -100 -188 -92 -180 C-84 -176 -72 -186 -64 -196 Z" fill={COR.rosa} />
      <path d="M64 -204 C92 -204 100 -188 92 -180 C84 -176 72 -186 64 -196 Z" fill={COR.rosa} />
      {/* cabeça */}
      <ellipse cx={0} cy={-196} rx={60} ry={54} fill="#fbf6ec" stroke={T} strokeWidth={4.6} />
      <path d="M-46 -226 a14 14 0 0 1 22 -12 a15 15 0 0 1 26 -2 a15 15 0 0 1 26 2 a14 14 0 0 1 22 12 q-48 14 -96 0 z" fill={la} stroke={T} strokeWidth={4.2} strokeLinejoin="round" />
      {tunica ? (
        <path d="M-50 -238 C-30 -252 30 -252 50 -238" stroke={COR.ouro} strokeWidth={7} fill="none" strokeLinecap="round" />
      ) : (
        <g stroke={T} strokeWidth={4.6} strokeLinejoin="round">
          <path d="M-66 -232 C-62 -292 62 -292 66 -232 C40 -246 -40 -246 -66 -232 Z" fill="#eedcb6" />
          <path d="M-68 -236 C-40 -252 40 -252 68 -236 L66 -220 C40 -234 -40 -234 -66 -220 Z" fill={COR.couro} />
          <path d="M-66 -226 C-80 -200 -82 -160 -72 -128 L-58 -132 C-64 -164 -62 -196 -54 -220 Z" fill="#eedcb6" />
          <path d="M66 -226 C80 -200 82 -160 72 -128 L58 -132 C64 -164 62 -196 54 -220 Z" fill="#eedcb6" />
          <path d="M-50 -258 C-20 -270 20 -270 50 -258" fill="none" strokeWidth={1.6} opacity={0.7} />
        </g>
      )}
      {/* rosto */}
      <OlhosOvelha expr={expr} piscar={piscar} ox={ox} oy={oy} />
      <path d={`M${-7 + ox * 0.5} -179 q7 -4 14 0 q-2 6 -7 7 q-5 -1 -7 -7 z`} fill="#5a3a28" />
      <BocaOvelha abre={abre} expr={expr} ox={ox * 0.5} />
      {expr !== "tedio" && <g opacity={expr === "sem-graca" || expr === "nervosa" ? 0.85 : 0.55}><ellipse cx={-40} cy={-176} rx={10} ry={6} fill="#e58f86" /><ellipse cx={40} cy={-176} rx={10} ry={6} fill="#e58f86" /></g>}
      {velha && <g fill="none" stroke={T} strokeWidth={3}><circle cx={-22 + ox} cy={-196} r={17} /><circle cx={22 + ox} cy={-196} r={17} /><path d={`M${-5 + ox} -198 L${5 + ox} -198`} /></g>}
      {suor && <path d="M70 -236 q8 14 0 20 q-8 -6 0 -20 z M84 -206 q6 10 0 15 q-6 -5 0 -15 z" fill="#bcd6e6" stroke={T} strokeWidth={2.4} />}
      {lagrima > 0 && <path d={`M-30 ${-186 + lagrima * 30} q6 12 0 18 q-6 -6 0 -18 z`} fill="#bcd6e6" stroke={T} strokeWidth={2.2} />}
      {reacao && <path d="M96 -258 l16 -14 M80 -278 l6 -20 M108 -232 l20 -4" stroke={T} strokeWidth={3.2} strokeLinecap="round" />}
    </g>
  );
};

const OlhosOvelha: React.FC<{ expr: ExprO; piscar?: boolean; ox: number; oy: number }> = ({ expr, piscar, ox, oy }) => {
  const fechado = piscar || expr === "ri";
  const tedio = expr === "tedio";
  const grande = expr === "surpresa" || expr === "boquiaberta";
  const ry = grande ? 13 : 11, rx = grande ? 10.5 : 9;
  const sob: Record<string, string> = {
    surpresa: "M-33 -222 q8 -7 16 -3 M17 -225 q8 -4 16 3",
    boquiaberta: "M-33 -224 q8 -7 16 -3 M17 -227 q8 -4 16 3",
    triste: "M-32 -210 q8 -6 15 -9 M17 -219 q8 3 15 9",
    chora: "M-32 -210 q8 -6 15 -9 M17 -219 q8 3 15 9",
    nervosa: "M-32 -210 q8 -6 15 -9 M17 -219 q8 3 15 9",
    tedio: "M-31 -208 l15 0 M16 -208 l15 0",
  };
  return (
    <g>
      {fechado ? (
        <path d={expr === "ri" ? "M-31 -194 q9 -10 18 0 M13 -194 q9 -10 18 0" : "M-31 -196 q9 6 18 0 M13 -196 q9 6 18 0"} stroke={T} strokeWidth={3.6} fill="none" strokeLinecap="round" />
      ) : tedio ? (
        <g>
          <ellipse cx={-22 + ox} cy={-194 + oy} rx={9} ry={8} fill={T} />
          <ellipse cx={22 + ox} cy={-194 + oy} rx={9} ry={8} fill={T} />
          <path d="M-33 -199 l22 0 M11 -199 l22 0" stroke="#fbf6ec" strokeWidth={7} />
          <path d="M-33 -197 l22 0 M11 -197 l22 0" stroke={T} strokeWidth={3} />
        </g>
      ) : (
        <g>
          <ellipse cx={-22 + ox} cy={-196 + oy} rx={rx} ry={ry} fill={T} />
          <ellipse cx={22 + ox} cy={-196 + oy} rx={rx} ry={ry} fill={T} />
          <circle cx={-18.5 + ox} cy={-200.5 + oy} r={3.4} fill="#fff" />
          <circle cx={25.5 + ox} cy={-200.5 + oy} r={3.4} fill="#fff" />
        </g>
      )}
      <path d={sob[expr] ?? "M-31 -213 q8 -5 16 -1 M15 -214 q8 -4 16 1"} stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};

const BocaOvelha: React.FC<{ abre: number; expr: ExprO; ox: number }> = ({ abre, expr, ox }) => {
  if (expr === "tedio" || expr === "triste" || (expr === "sem-graca" && abre < 0.2))
    return <path d={expr === "sem-graca" ? `M${-10 + ox} -162 q5 -4 10 0 q5 4 10 0` : `M${-8 + ox} -160 q8 ${expr === "triste" ? -5 : 0} 16 0`} stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />;
  if (expr === "ri" || expr === "feliz" || expr === "doce") {
    const h = 6 + abre * 14;
    return <path d={`M${-12 + ox} -166 q12 ${h} 24 0 z`} fill="#8f3a33" stroke={T} strokeWidth={3} strokeLinejoin="round" />;
  }
  const h = 4 + abre * 10;
  return (
    <g>
      <path d={`M${-9 + ox} -166 q0 -8 9 -8 q9 0 9 8 q0 ${h} -9 ${h} q-9 0 -9 -${h} z`} fill="#8f3a33" stroke={T} strokeWidth={3} />
      <path d={`M${-5 + ox} ${-160 + h * 0.3} q5 -4 10 0 q0 4 -5 5 q-5 -1 -5 -5 z`} fill="#d9716b" />
    </g>
  );
};

// ---------------------------------------------------------------- PESSOA
export type ExprP = "calmo" | "sorriso" | "fala" | "surpresa" | "medo" | "triste" | "olhos-fechados" | "espanto" | "choro-alegre";
export type PessoaProps = {
  id: string;
  tunica?: string; tunicaSombra?: boolean; manto?: { cor: string; cor2?: string; tipo: "faixa" | "capa" | "xale" };
  pele?: string; cabelo?: string; cabeloTipo?: "longo" | "curto" | "lenco"; lenco?: string;
  barba?: "cheia" | "longa" | "curta" | "nenhuma"; barbaCor?: string; idade?: number;
  aureola?: boolean; brilho?: number; maoE?: Pt; maoD?: Pt; dedoD?: boolean; dedoE?: boolean; marcas?: boolean;
  expr?: ExprP; olho?: Pt; piscar?: boolean; boca?: number; cajado?: boolean; objD?: React.ReactNode; objE?: React.ReactNode;
  silhueta?: string;
};

/** Pessoa adulta (~380 de altura; rosto em (0,-318)). Jesus, Moisés, João, Elias, discípulos são presets. */
export const Pessoa: React.FC<PessoaProps> = (p) => {
  const {
    id, tunica = COR.la, tunicaSombra = true, manto, pele = COR.pele, cabelo = COR.cabelo, cabeloTipo = "longo", lenco = "#d9c9a3",
    barba = "cheia", barbaCor, idade = 0, aureola, brilho = 0, maoE = [-70, -110], maoD = [70, -110], dedoD, dedoE, marcas,
    expr = "calmo", olho = [0, 0], piscar, boca, cajado, objD, objE, silhueta,
  } = p;
  const bc = barbaCor ?? cabelo;
  const [ox, oy] = olho;
  const tun = "M-50 -246 C-70 -200 -82 -120 -88 -40 C-90 -18 -82 -6 -70 -4 C-40 2 40 2 70 -4 C82 -6 90 -18 88 -40 C82 -120 70 -200 50 -246 C30 -258 -30 -258 -50 -246 Z";
  if (silhueta) {
    return (
      <g fill={silhueta}>
        <path d={tun} /><ellipse cx={0} cy={-318} rx={40} ry={45} />
        <Braco de={[-40, -234]} ate={maoE} larg={30} cor={silhueta} /><Braco de={[40, -234]} ate={maoD} larg={30} cor={silhueta} />
        {cajado && <path d="M-110 4 L-96 -400" stroke={silhueta} strokeWidth={12} strokeLinecap="round" />}
      </g>
    );
  }
  const abre = boca ?? ({ fala: 0.6, surpresa: 0.9, espanto: 1, medo: 0.5, sorriso: 0.3, calmo: 0, triste: 0, "olhos-fechados": 0, "choro-alegre": 0.4 } as Record<ExprP, number>)[expr];
  return (
    <g>
      {brilho > 0 && <g opacity={brilho}><circle cx={0} cy={-200} r={300} fill="#fff3c8" opacity={0.6} /><circle cx={0} cy={-200} r={220} fill="#fffaf0" opacity={0.7} /></g>}
      <ellipse cx={8} cy={4} rx={96} ry={13} fill={T} opacity={0.18} />
      {aureola && <g><circle cx={0} cy={-330} r={64} fill="#f3d58a" opacity={0.9} /><circle cx={0} cy={-330} r={64} fill="none" stroke={T} strokeWidth={2.6} /><circle cx={0} cy={-330} r={56} fill="none" stroke={T} strokeWidth={1.6} strokeDasharray="4 7" /></g>}
      {cajado && <g strokeLinecap="round"><path d="M-110 4 L-96 -400" stroke={T} strokeWidth={15} /><path d="M-110 4 L-96 -400" stroke="#a8743f" strokeWidth={7} /></g>}
      <g stroke={T} strokeWidth={4.2} strokeLinejoin="round" strokeLinecap="round">
        {cabeloTipo === "longo" && <path d="M-44 -340 C-58 -300 -60 -262 -48 -232 C-38 -222 -20 -226 -14 -236 L14 -236 C20 -226 38 -222 48 -232 C60 -262 58 -300 44 -340 Z" fill={cabelo} />}
        {cabeloTipo === "lenco" && <path d="M-50 -350 C-66 -300 -66 -250 -56 -226 L56 -226 C66 -250 66 -300 50 -350 Z" fill={lenco} />}
        <path d="M-46 0 q0 -14 18 -14 l16 0 q4 14 -2 14 z" fill={pele} /><path d="M12 0 q-6 0 -2 -14 l16 0 q18 0 18 14 z" fill={pele} />
        <path d={tun} fill={brilho > 0.5 ? "#fffdf6" : tunica} />
      </g>
      <clipPath id={`${id}t`}><path d={tun} /></clipPath>
      {tunicaSombra && brilho < 0.5 && <Hach id={`${id}th`} clip={`${id}t`} x0={-92} y0={-250} x1={-36} y1={4} ang={-70} gap={8} sw={1.6} op={0.55} seed={4} />}
      <path d="M8 -150 C12 -100 14 -50 10 -6 M36 -170 C42 -110 46 -60 44 -6 M-30 -120 C-34 -80 -36 -40 -36 -4" stroke={T} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.8} />
      {manto?.tipo === "faixa" && (
        <g stroke={T} strokeWidth={4.2} strokeLinejoin="round">
          <path d="M-52 -248 C-74 -196 -84 -130 -88 -60 C-86 -44 -72 -40 -62 -48 C-60 -120 -50 -190 -30 -240 Z" fill={manto.cor2 ?? manto.cor} />
          <path d="M-50 -252 C-24 -238 30 -186 80 -126 L86 -96 C66 -98 40 -116 20 -136 C-6 -162 -38 -196 -64 -222 Z" fill={manto.cor} />
        </g>
      )}
      {manto?.tipo === "capa" && (
        <g stroke={T} strokeWidth={4.2} strokeLinejoin="round">
          <path d="M-54 -250 C-80 -200 -96 -100 -100 -10 L-66 -6 C-66 -100 -58 -190 -36 -246 Z" fill={manto.cor} />
          <path d="M54 -250 C80 -200 96 -100 100 -10 L66 -6 C66 -100 58 -190 36 -246 Z" fill={manto.cor} />
          <path d="M-56 -252 C-20 -230 20 -230 56 -252 L50 -236 C20 -218 -20 -218 -50 -236 Z" fill={manto.cor} />
        </g>
      )}
      {manto?.tipo === "xale" && (
        <g stroke={T} strokeWidth={4.2} strokeLinejoin="round">
          <path d="M-58 -250 C-40 -200 40 -200 58 -250 C40 -262 -40 -262 -58 -250 Z" fill={manto.cor} />
          <path d="M-56 -248 C-70 -200 -76 -150 -74 -120 L-54 -124 C-56 -160 -50 -200 -40 -236 Z" fill={manto.cor} />
        </g>
      )}
      {/* braços (mangas) */}
      <Braco de={[-42, -232]} ate={maoE} larg={30} cor={brilho > 0.5 ? "#fffdf6" : tunica} />
      <Braco de={[42, -232]} ate={maoD} larg={30} cor={brilho > 0.5 ? "#fffdf6" : tunica} />
      <Mao x={maoE[0]} y={maoE[1]} pele={pele} dedo={dedoE} lado={-1} marca={marcas} alvo={[maoE[0] - -42, maoE[1] - -232]} />
      <Mao x={maoD[0]} y={maoD[1]} pele={pele} dedo={dedoD} lado={1} marca={marcas} alvo={[maoD[0] - 42, maoD[1] - -232]} />
      {objE && <g transform={`translate(${maoE[0]} ${maoE[1]})`}>{objE}</g>}
      {objD && <g transform={`translate(${maoD[0]} ${maoD[1]})`}>{objD}</g>}
      {/* cabeça */}
      <g stroke={T} strokeWidth={4.2} strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx={0} cy={-318} rx={36} ry={41} fill={pele} />
        {barba === "cheia" && <path d="M-34 -314 C-34 -274 -16 -258 0 -258 C16 -258 34 -274 34 -314 C26 -298 18 -292 8 -294 C4 -297 -4 -297 -8 -294 C-18 -292 -26 -298 -34 -314 Z" fill={bc} />}
        {barba === "longa" && <path d="M-35 -314 C-38 -250 -22 -196 0 -186 C22 -196 38 -250 35 -314 C26 -298 18 -292 8 -294 C4 -297 -4 -297 -8 -294 C-18 -292 -26 -298 -35 -314 Z" fill={bc} />}
        {barba === "curta" && <path d="M-34 -312 C-32 -284 -16 -272 0 -272 C16 -272 32 -284 34 -312 C26 -300 18 -296 8 -296 C4 -298 -4 -298 -8 -296 C-18 -296 -26 -300 -34 -312 Z" fill={bc} />}
        {cabeloTipo === "longo" && (
          <g fill={cabelo}>
            <path d="M-38 -316 C-44 -356 -18 -374 0 -368 C18 -374 44 -356 38 -316 C34 -336 20 -350 3 -352 L0 -342 L-3 -352 C-20 -350 -34 -336 -38 -316 Z" />
            <path d="M-37 -322 C-46 -292 -48 -262 -42 -240 L-30 -242 C-34 -266 -32 -292 -27 -314 Z" />
            <path d="M37 -322 C46 -292 48 -262 42 -240 L30 -242 C34 -266 32 -292 27 -314 Z" />
          </g>
        )}
        {cabeloTipo === "curto" && <path d="M-38 -318 C-42 -360 -16 -372 0 -368 C16 -372 42 -360 38 -318 C30 -340 14 -346 0 -344 C-14 -346 -30 -340 -38 -318 Z" fill={cabelo} />}
        {cabeloTipo === "lenco" && (
          <g>
            <path d="M-46 -320 C-46 -372 46 -372 46 -320 C30 -344 -30 -344 -46 -320 Z" fill={lenco} />
            <path d="M-48 -334 C-20 -350 20 -350 48 -334 L46 -322 C20 -338 -20 -338 -46 -322 Z" fill={COR.couro} />
          </g>
        )}
      </g>
      {/* fios claros no cabelo/barba */}
      {(cabeloTipo === "longo" || barba !== "nenhuma") && (
        <path d="M-22 -356 C-28 -340 -34 -330 -36 -318 M14 -360 C26 -350 32 -338 34 -326 M-20 -280 C-14 -270 -8 -266 -4 -264 M20 -280 C14 -270 8 -266 4 -264" stroke="#e9c9a0" strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={idade > 0.5 ? 0.3 : 0.7} />
      )}
      {idade > 0 && <path d="M-26 -342 q8 -3 16 0 M10 -342 q8 -3 16 0 M-34 -326 q-4 6 -2 12 M34 -326 q4 6 2 12" stroke={T} strokeWidth={1.8} fill="none" opacity={idade} />}
      <RostoPessoa expr={expr} piscar={piscar} ox={ox} oy={oy} abre={abre} barba={barba !== "nenhuma"} />
    </g>
  );
};

const Mao: React.FC<{ x: number; y: number; pele: string; dedo?: boolean; lado: number; marca?: boolean; alvo: Pt }> = ({ x, y, pele, dedo, lado, marca, alvo }) => {
  const ang = Math.atan2(alvo[1], alvo[0]);
  return (
    <g>
      {dedo && <path d={`M${x} ${y} L${(x + Math.cos(ang) * 34).toFixed(1)} ${(y + Math.sin(ang) * 34).toFixed(1)}`} stroke={T} strokeWidth={15} strokeLinecap="round" />}
      {dedo && <path d={`M${x} ${y} L${(x + Math.cos(ang) * 34).toFixed(1)} ${(y + Math.sin(ang) * 34).toFixed(1)}`} stroke={pele} strokeWidth={8} strokeLinecap="round" />}
      <circle cx={x} cy={y} r={15} fill={pele} stroke={T} strokeWidth={4} />
      {marca && <circle cx={x + lado * 1} cy={y} r={4.5} fill="#9c3f38" stroke={T} strokeWidth={1.6} />}
    </g>
  );
};

const RostoPessoa: React.FC<{ expr: ExprP; piscar?: boolean; ox: number; oy: number; abre: number; barba: boolean }> = ({ expr, piscar, ox, oy, abre, barba }) => {
  const fech = piscar || expr === "olhos-fechados" || expr === "choro-alegre";
  const grande = expr === "surpresa" || expr === "espanto" || expr === "medo";
  const sob = grande && expr !== "medo" ? "M-21 -338 q8 -6 15 -2 M6 -340 q8 -3 15 2" : expr === "triste" || expr === "medo" ? "M-20 -330 q8 -6 15 -8 M6 -338 q8 2 15 8" : "M-20 -333 q8 -4 15 -1 M6 -334 q8 -3 15 1";
  const by = barba ? -296 : -292;
  return (
    <g>
      {fech ? (
        <path d={expr === "choro-alegre" ? "M-19 -320 q7 -7 14 0 M6 -320 q7 -7 14 0" : "M-19 -320 q7 5 14 0 M6 -320 q7 5 14 0"} stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <ellipse cx={-12 + ox} cy={-320 + oy} rx={grande ? 5.4 : 4.4} ry={grande ? 7 : 5.8} fill={T} />
          <ellipse cx={13 + ox} cy={-320 + oy} rx={grande ? 5.4 : 4.4} ry={grande ? 7 : 5.8} fill={T} />
          <circle cx={-10.6 + ox} cy={-322 + oy} r={1.5} fill="#fff" /><circle cx={14.4 + ox} cy={-322 + oy} r={1.5} fill="#fff" />
        </g>
      )}
      <path d={sob} stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d={`M${1 + ox * 0.6} -316 q4 7 -1 9`} stroke={T} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      {abre > 0.05 ? (
        <ellipse cx={ox * 0.4} cy={by + 1} rx={expr === "sorriso" || expr === "choro-alegre" ? 11 : 7} ry={2 + abre * 7} fill="#5a2a20" stroke={T} strokeWidth={2} />
      ) : expr === "sorriso" || expr === "calmo" ? (
        <path d={`M${-11 + ox * 0.4} ${by} q11 ${expr === "sorriso" ? 8 : 5} 22 0`} stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />
      ) : (
        <path d={`M${-9 + ox * 0.4} ${by + 2} q9 -4 18 0`} stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />
      )}
      {expr === "choro-alegre" && <path d="M-22 -312 q5 10 0 15 q-5 -5 0 -15 z M22 -312 q5 10 0 15 q-5 -5 0 -15 z" fill="#bcd6e6" stroke={T} strokeWidth={1.8} />}
      <ellipse cx={-21} cy={-304} rx={6} ry={3.5} fill="#d9776a" opacity={0.45} /><ellipse cx={22} cy={-304} rx={6} ry={3.5} fill="#d9776a" opacity={0.45} />
    </g>
  );
};

/** Presets de elenco. */
export const JESUS: Omit<PessoaProps, "id"> = { tunica: COR.la, manto: { cor: COR.verm, cor2: COR.verm2, tipo: "faixa" }, aureola: true, barba: "cheia" };
export const MOISES: Omit<PessoaProps, "id"> = { tunica: "#b99a72", manto: { cor: "#7f6a52", tipo: "capa" }, cabelo: "#e8e2d6", barba: "longa", barbaCor: "#f1ece2", idade: 0.9, cabeloTipo: "lenco", lenco: "#d8c9a6", cajado: true };
export const JOAO: Omit<PessoaProps, "id"> = { tunica: "#c9b68f", manto: { cor: "#6f8ea6", tipo: "xale" }, cabelo: "#ddd6c8", barba: "longa", barbaCor: "#ebe5d9", idade: 0.8, cabeloTipo: "curto" };
export const ELIAS: Omit<PessoaProps, "id"> = { tunica: "#a8865a", manto: { cor: "#6b4a2c", tipo: "capa" }, cabelo: "#4a3020", barba: "cheia", idade: 0.4 };
export const DISCIPULO = (i: number): Omit<PessoaProps, "id"> => ([
  { tunica: "#c9a46a", manto: { cor: "#7a6a4e", tipo: "xale" }, cabelo: "#3a2618", barba: "curta", cabeloTipo: "curto" },
  { tunica: "#a9b6a0", manto: { cor: "#5f7466", tipo: "xale" }, cabelo: "#5a3923", barba: "cheia", cabeloTipo: "curto" },
  { tunica: "#d2c3a5", manto: { cor: "#8f3427", tipo: "xale" }, cabelo: "#2a1d17", barba: "curta", cabeloTipo: "lenco", lenco: "#c9b68f" },
  { tunica: "#b8a3b6", manto: { cor: "#6d6aa0", tipo: "xale" }, cabelo: "#6b4630", barba: "nenhuma", cabeloTipo: "curto" },
] as Omit<PessoaProps, "id">[])[i % 4];

// ---------------------------------------------------------------- LOBO
export const Lobo: React.FC<{ expr?: "serio" | "amigo" | "come"; olho?: Pt; id?: string }> = ({ expr = "serio", olho = [0, 0], id = "lobo" }) => {
  const [ox] = olho;
  return (
    <g>
      <ellipse cx={0} cy={4} rx={90} ry={12} fill={T} opacity={0.18} />
      <g stroke={T} strokeWidth={4.6} strokeLinejoin="round" strokeLinecap="round">
        <path d="M60 -30 C110 -40 130 -90 110 -130 C100 -100 80 -70 50 -60 Z" fill="#9a9a96" />
        <path d="M-60 0 C-80 -60 -70 -150 -30 -180 L30 -180 C70 -150 80 -60 60 0 Z" fill="#a9a8a2" />
        <path d="M-30 -150 C-20 -90 20 -90 30 -150 C20 -160 -20 -160 -30 -150 Z" fill="#e8e4da" />
        <path d="M-50 0 q0 -24 20 -24 q20 0 20 24 z M10 0 q0 -24 20 -24 q20 0 20 24 z" fill="#8e8d88" />
        <path d="M-56 -250 L-62 -320 L-20 -268 Z M56 -250 L62 -320 L20 -268 Z" fill="#9a9a96" />
        <path d="M-58 -230 C-66 -290 66 -290 58 -230 C60 -190 30 -170 0 -170 C-30 -170 -60 -190 -58 -230 Z" fill="#b2b1ab" />
        <path d="M-26 -206 C-26 -170 26 -170 26 -206 C16 -214 -16 -214 -26 -206 Z" fill="#e8e4da" />
      </g>
      <path d="M-50 -258 L-54 -296 L-30 -266 Z M50 -258 L54 -296 L30 -266 Z" fill={COR.rosa} />
      <ellipse cx={-22 + ox} cy={-230} rx={7} ry={expr === "serio" ? 5 : 8} fill={T} />
      <ellipse cx={22 + ox} cy={-230} rx={7} ry={expr === "serio" ? 5 : 8} fill={T} />
      <circle cx={-20 + ox} cy={-233} r={2.2} fill="#fff" /><circle cx={24 + ox} cy={-233} r={2.2} fill="#fff" />
      <path d={expr === "serio" ? "M-34 -246 l20 6 M34 -246 l-20 6" : "M-34 -246 q10 -6 20 -2 M34 -246 q-10 -6 -20 -2"} stroke={T} strokeWidth={3.4} strokeLinecap="round" />
      <ellipse cx={ox * 0.4} cy={-204} rx={10} ry={7} fill={T} />
      {expr === "come" ? <ellipse cx={0} cy={-184} rx={10} ry={8} fill="#5a2a20" stroke={T} strokeWidth={2.4} /> : <path d={expr === "amigo" ? "M-12 -188 q12 10 24 0" : "M-10 -186 l20 0"} stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />}
      <path d="M-40 -110 l0 0" id={id} />
    </g>
  );
};
