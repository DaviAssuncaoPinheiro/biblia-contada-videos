// FLORINHAS (bactérias boas da flora do intestino) e INFECTA (a bactéria da infecção — a vilã de verdade) — ep. 03.
//
// FLORINHA — vigias fofas da Vila Flora. Dois tipos: "bacilo" (pílula alongada em pé) e "coco" (bolinha). Verde-menta ou
// amarelo-claro, sardinhas claras, BONÉ DE VIGIA azul-marinho com estrelinha, ESCUDINHO redondo (aro amarelo, coração).
//   Escala 1: pés na origem. Bacilo: corpo de y −178 a −28 (largura 96) → altura c/ boné ≈ 196. Coco: Ø 140 (y −166 a −26) → ≈ 184.
//   (≈ 60% do Glóbi). ANCORAGEM em FLORINHA[tipo]: rosto, topo (onde o boné senta), ombros, escudo na frente.
//   PROPS: padrão `expr olhar pisca boca vira incl maoE maoD fechaE fechaD passo s sombra objE objD` +
//     a (tempo) · tipo "bacilo"|"coco" · seed (tom/tamanho ±6%, inclinação do boné, fase da piscada) · cor "menta"|"amarela" (padrão: pela seed)
//     estado "vivo" | "mao" (mão levantada, acenando) | "placa" (segura placa com o texto `placa` acima da cabeça)
//            | "anjo" (caiu: fantasminha translúcido com auréola e asinhas, olhos fechados felizes; `sobe` 0…1 sobe ~420 e esmaece)
//            | "bandeira" (bandeirinha branca tremulando)
//     escudo 0…1 (0 = nas costas, espiando do lado · 1 = na frente, mão E segura) · bone (padrão true)
//
// INFECTA — bolota vermelho-escura com CÍLIOS/pelinhos ondulantes em volta (topete de cílios compridos em cima), sobrancelha
//   de vilã, cílios de olho, DENTINHO torto, manchinhas escuras, sapatinho preto de bico. Marota, cheia de si.
//   Escala 1: pés na origem; corpo de y −175 a −27 (Ø ≈ 150), topete até y −205 → altura ≈ 205 (≈ 70% do Glóbi).
//   ANCORAGEM em INFECTA: rosto (0, −106), centro (0, −99), ombros (±68, −94), alvo da mira = centro.
//   PROPS: padrão + a · pose "base" | "trama" (esfrega as mãos) | "brava" (punhos, treme) | "voa" (expulsa: rodopia agitando)
//     | "ko" (nocaute: olhos em X, língua, estrelinhas, cílios murchos) · seed (fase dos cílios)
import React from "react";
import { C, Em, Expr, Mao, Massa, Membro, Pt, Risco, Rosto, SW, SWD, c01, curva, lerp, piscar } from "../base";
import { Tontura, bolota, h01, mistura } from "../fx";
import { OlhosX, elipP, f1, n3, rret } from "./elenco_comum";

/* ================================================================== FLORINHA */
export type TipoFlorinha = "bacilo" | "coco";
export type EstadoFlorinha = "vivo" | "mao" | "placa" | "anjo" | "bandeira";
export type FlorinhaProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; passo?: number;
  a?: number; tipo?: TipoFlorinha; seed?: number; cor?: "menta" | "amarela"; estado?: EstadoFlorinha; placa?: string; sobe?: number; escudo?: number; bone?: boolean;
  objD?: React.ReactNode; objE?: React.ReactNode; sombra?: boolean; s?: [number, number];
};

/** [base, sombra, brilho, sardas] */
export const CORES_FLORINHA = {
  menta: [["#8fe6b9", "#4db083", "#e6fff1", "#c4f7da"], ["#9eecc4", "#58b98d", "#ecfff5", "#cff9e3"], ["#80ddb0", "#43a377", "#dcffee", "#b8f0d2"]] as [string, string, string, string][],
  amarela: [["#fff09c", "#dcc05a", "#fffbe2", "#fff8c8"], ["#ffe98a", "#d6b44a", "#fff8d8", "#fff3b8"], ["#fff4b0", "#e1c86c", "#fffdea", "#fffad6"]] as [string, string, string, string][],
};
export const FLOR_BONE = { cor: "#2f4f8f", sombra: "#1e3466", brilho: "#7397dc", estrela: "#ffc93c" };
export const FLOR_ESCUDO = { aro: "#ffc93c", aroS: "#e09a12", miolo: "#fffaf0", coracao: "#ff6f8e" };
export const FLORINHA = {
  bacilo: { rosto: [0, -112] as Pt, topo: [0, -178] as Pt, ombroE: [-44, -94] as Pt, ombroD: [44, -94] as Pt, escudo: [-26, -70] as Pt, altura: 196 },
  coco: { rosto: [0, -100] as Pt, topo: [0, -166] as Pt, ombroE: [-62, -84] as Pt, ombroD: [62, -84] as Pt, escudo: [-30, -64] as Pt, altura: 184 },
};

/** escudinho redondo (centro na origem) */
export const EscudinhoFlora: React.FC<{ r?: number; rot?: number }> = ({ r = 30, rot = 0 }) => (
  <g transform={`rotate(${f1(rot)})`}>
    <Massa d={elipP(0, 0, r, r)} cor={FLOR_ESCUDO.aro} sombra={FLOR_ESCUDO.aroS} luz={r * 0.22} brilho={[-r * 0.45, -r * 0.5, r * 0.28, r * 0.14, -35]} opBrilho={0.9} sw={SW * 0.85} />
    <circle r={r * 0.7} fill={FLOR_ESCUDO.miolo} stroke={C.linha} strokeWidth={SWD * 0.9} />
    <path d={`M0 ${f1(r * 0.42)} C${f1(-r * 0.62)} ${f1(r * 0.02)} ${f1(-r * 0.38)} ${f1(-r * 0.5)} 0 ${f1(-r * 0.2)} C${f1(r * 0.38)} ${f1(-r * 0.5)} ${f1(r * 0.62)} ${f1(r * 0.02)} 0 ${f1(r * 0.42)} Z`} fill={FLOR_ESCUDO.coracao} stroke={C.linha} strokeWidth={SWD * 0.8} strokeLinejoin="round" />
    <ellipse cx={-r * 0.2} cy={-r * 0.14} rx={r * 0.09} ry={r * 0.06} fill="#fff" />
    {[45, 135, 225, 315].map((g) => <circle key={g} cx={f1(Math.cos((g * Math.PI) / 180) * r * 0.85)} cy={f1(Math.sin((g * Math.PI) / 180) * r * 0.85)} r={r * 0.07} fill={FLOR_ESCUDO.aroS} />)}
  </g>
);

const BoneVigia: React.FC<{ larg: number; rot: number; vira: number }> = ({ larg, rot, vira }) => {
  const L = larg, sh = vira * 8;
  return (
    <g transform={`rotate(${f1(rot)})`}>
      <Massa d={`M${-L} 10 C${-L} -26 ${L} -26 ${L} 10 Q0 4 ${-L} 10 Z`} cor={FLOR_BONE.cor} sombra={FLOR_BONE.sombra} luz={6} brilho={[-L * 0.4, -10, L * 0.25, 5, -15]} corBrilho={FLOR_BONE.brilho} opBrilho={0.8} sw={SW * 0.85} />
      <path d={`M${f1(-L * 0.1 + sh)} -14 L${f1(-L * 0.1 + sh)} 8`} stroke={FLOR_BONE.sombra} strokeWidth={2.4} />
      <Massa d={`M${f1(-L * 0.95 + sh)} 8 Q${f1(sh)} ${f1(26)} ${f1(L * 1.12 + sh)} 6 Q${f1(sh)} 15 ${f1(-L * 0.95 + sh)} 8 Z`} cor={FLOR_BONE.sombra} sombra={"#16264a"} luz={3} brilho={null} sw={SW * 0.8} />
      <circle cx={0} cy={-18} r={4} fill={FLOR_BONE.cor} stroke={C.linha} strokeWidth={2.4} />
      <path d={`M${f1(sh)} -9 l2.4 4.8 5.3 0.8 -3.8 3.7 0.9 5.3 -4.8 -2.5 -4.8 2.5 0.9 -5.3 -3.8 -3.7 5.3 -0.8 Z`} fill={FLOR_BONE.estrela} stroke={C.linha} strokeWidth={1.8} strokeLinejoin="round" />
    </g>
  );
};

/** placa de papelão (centro na origem) */
const PlacaFlora: React.FC<{ texto: string; rot?: number }> = ({ texto, rot = 0 }) => {
  const w = Math.max(150, texto.length * 17 + 40), h = 66;
  return (
    <g transform={`rotate(${f1(rot)})`}>
      <Massa d={rret(0, 0, w, h, 8)} cor="#f2dcae" sombra="#d4b47e" luz={6} brilho={[-w * 0.3, -h * 0.28, w * 0.15, 4, 0]} corBrilho="#fff6e0" opBrilho={0.8} sw={SW * 0.85} />
      <path d={`M${-w / 2 + 10} ${h / 2 - 10} L${w / 2 - 14} ${h / 2 - 12}`} stroke="#c9a46a" strokeWidth={2} opacity={0.7} />
      <text x={0} y={12} textAnchor="middle" fontFamily="Cav" fontSize={36} fill={C.linha}>{texto}</text>
    </g>
  );
};

export const Florinha: React.FC<FlorinhaProps> = (p) => {
  const { a = 0, seed = 1, tipo = "bacilo", estado = "vivo", placa = "LAR DOCE LAR", bone = true, olhar = [0, 0], boca = 0, objD, objE, s = [1, 1] } = p;
  const corNome = p.cor ?? (seed % 2 === 0 ? "amarela" : "menta");
  const paleta = CORES_FLORINHA[corNome][Math.floor(h01(seed, 3) * 3) % 3];
  let [cor, corS, corB, corSar] = paleta;
  const tamV = 0.94 + h01(seed, 5) * 0.12;
  const G = FLORINHA[tipo];
  const anjo = estado === "anjo";
  const sobe = anjo ? c01(p.sobe ?? 0) : 0;
  const escudo = anjo ? 0 : c01(p.escudo ?? 0);
  const vira = p.vira ?? 0;
  const sh = vira * 14;
  let incl = p.incl ?? 0;
  let expr: Expr = p.expr ?? "feliz";
  let pisca = p.pisca ?? piscar(a, 11 + seed * 5);
  const passo = p.passo ?? 0;
  const [oE0, oD0] = [G.ombroE, G.ombroD];
  const oE: Pt = [oE0[0] + sh * 0.3, oE0[1]], oD: Pt = [oD0[0] + sh * 0.3, oD0[1]];
  let maoE: Pt = [oE[0] - 20, oE[1] + 34], maoD: Pt = [oD[0] + 20, oD[1] + 34];
  let fE = 0.5, fD = 0.5;
  const yT = G.topo[1];
  let extraAtras: React.ReactNode = null, extraFrente: React.ReactNode = null;
  if (anjo) {
    expr = p.expr ?? "feliz"; pisca = p.pisca ?? 1;
    const bat = Math.sin(a * 12) * 14;
    maoE = [oE[0] - 26, oE[1] - 10 + bat * 0.3]; maoD = [oD[0] + 26, oD[1] - 10 - bat * 0.3];
    [cor, corS, corB] = [mistura(cor, "#ffffff", 0.55), mistura(corS, "#ffffff", 0.45), "#ffffff"];
  }
  if (estado === "mao") {
    const acena = Math.sin(a * 9) * 10;
    maoD = [oD[0] + 16 + acena * 0.6, yT - 58 + Math.abs(acena) * 0.2]; fD = 0;
    expr = p.expr ?? "ri";
  }
  if (estado === "placa") {
    const bal = Math.sin(a * 3 + seed) * 3;
    maoE = [-64, yT - 40 + bal]; maoD = [64, yT - 40 - bal]; fE = 0.8; fD = 0.8;
    extraFrente = <g transform={`translate(0 ${f1(yT - 74)})`}><PlacaFlora texto={placa} rot={bal * 0.6} /></g>;
    expr = p.expr ?? "ri";
  }
  if (estado === "bandeira") {
    const tremeX = Math.sin(a * 18) * 2;
    maoD = [oD[0] + 10 + tremeX, oD[1] - 26]; fD = 0.9;
    const px = maoD[0], top = yT - 120;
    const ond = (k: number) => Math.sin(a * 8 - k * 4) * 7 * k;
    const pano = `M${f1(px)} ${f1(top)} Q${f1(px + 30)} ${f1(top - 8 + ond(0.5))} ${f1(px + 66)} ${f1(top + ond(1))} L${f1(px + 66)} ${f1(top + 46 + ond(1))} Q${f1(px + 30)} ${f1(top + 38 + ond(0.5))} ${f1(px)} ${f1(top + 46)} Z`;
    extraAtras = (
      <g>
        <path d={`M${f1(px)} ${f1(top - 6)} L${f1(px)} ${f1(maoD[1] + 30)}`} stroke={C.linha} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${f1(px)} ${f1(top - 6)} L${f1(px)} ${f1(maoD[1] + 30)}`} stroke="#c99a5c" strokeWidth={4.5} strokeLinecap="round" />
        <Massa d={pano} cor="#ffffff" sombra="#d9d4de" luz={5} brilho={null} sw={SW * 0.8} />
        <circle cx={px} cy={top - 8} r={6} fill={FLOR_ESCUDO.aro} stroke={C.linha} strokeWidth={2.6} />
      </g>
    );
    expr = p.expr ?? "medo";
  }
  if (p.maoE) maoE = p.maoE;
  if (p.maoD) maoD = p.maoD;
  if (p.fechaE !== undefined) fE = p.fechaE;
  if (p.fechaD !== undefined) fD = p.fechaD;
  // escudo: das costas (k 0) → na frente segurado pela mão E (k 1)
  const posEsc: Pt = [lerp(oD[0] - 14, G.escudo[0] + sh * 0.5, escudo), lerp(G.rosto[1] + 6, G.escudo[1], escudo)];
  if (escudo > 0.5 && !p.maoE) { maoE = [lerp(maoE[0], posEsc[0] + 6, c01((escudo - 0.5) * 2)), lerp(maoE[1], posEsc[1] + 4, c01((escudo - 0.5) * 2))]; fE = 0.9; }
  const escudoNo = !anjo ? <g transform={`translate(${f1(posEsc[0])} ${f1(posEsc[1])}) scale(${n3(escudo > 0.5 ? 1 : 0.8)} 1)`}><EscudinhoFlora r={30} rot={lerp(20, -8, escudo)} /></g> : null;

  // corpo
  const corpo = tipo === "bacilo" ? rret(0, -103, 96, 150, 48) : elipP(0, -96, 70, 70);
  const fant = (() => {
    const R = tipo === "bacilo" ? 48 : 68, cy = tipo === "bacilo" ? -128 : -98;
    const tx = Math.sin(a * 3 + seed) * 16;
    return `M${-R} ${cy} A${R} ${R} 0 0 1 ${R} ${cy} C${R} ${cy + R * 0.95} ${f1(tx + 18)} ${f1(cy + R * 1.25)} ${f1(tx + 4)} ${f1(cy + R * 1.85)} C${f1(tx - 10)} ${f1(cy + R * 1.45)} ${-R * 0.7} ${cy + R * 1.25} ${-R} ${cy} Z`;
  })();
  const sardas: [number, number, number][] = tipo === "bacilo" ? [[-26, -150, 5], [-14, -158, 3.5], [24, -60, 5], [30, -74, 3.5], [-30, -54, 3]] : [[-38, -132, 5], [-26, -140, 3.5], [38, -54, 5], [46, -68, 3.5]];
  const pE: Pt = [-18 - passo * 12, -4 + Math.max(0, passo) * -8], pD: Pt = [18 + passo * 12, -4 + Math.max(0, -passo) * -8];
  const bE = curva(oE, maoE, 0.16, maoE[1] < oE[1] - 20 ? -1 : 1), bD = curva(oD, maoD, 0.16, maoD[1] < oD[1] - 20 ? 1 : -1);
  const sombra = (p.sombra ?? true) && !anjo;
  const yS = -sobe * 420, xS = Math.sin(a * 2.2 + seed) * 12 * sobe;
  const opA = anjo ? 0.86 - 0.36 * sobe : 1;
  const yFace = G.rosto[1];
  return (
    <g transform={`scale(${n3(s[0] * tamV)} ${n3(s[1] * tamV)})`}>
      {sombra && <ellipse cx={0} cy={3} rx={tipo === "bacilo" ? 56 : 70} ry={10} fill="#3a0d1f" opacity={0.2} />}
      {anjo && <ellipse cx={0} cy={3} rx={50 * (1 - sobe)} ry={8 * (1 - sobe)} fill="#3a0d1f" opacity={0.12} />}
      <g transform={`translate(${f1(xS)} ${f1(yS)}) rotate(${f1(incl + (anjo ? Math.sin(a * 2.4 + seed) * 6 : 0))} 0 -40)`} opacity={f1(opA)}>
        {!anjo && (
          <g>
            <Membro de={[-16, -34]} ate={pE} larg={10} cor={corS} k={0.05} lado={1} />
            <Membro de={[16, -34]} ate={pD} larg={10} cor={corS} k={0.05} lado={-1} />
            {[[-1, pE], [1, pD]].map(([l, pt]) => {
              const lado = l as number, q = pt as Pt;
              return <g key={lado} transform={`translate(${f1(q[0] + lado * 2)} ${f1(q[1] + 3)}) scale(${lado} 1)`}><Massa d="M-10 -6 C-10 -14 6 -15 10 -9 C17 -8 21 -4 21 0 C21 4 18 4 15 4 L-8 4 C-13 4 -13 -1 -10 -6 Z" cor="#8a5a3c" sombra="#62402a" luz={3} brilho={null} sw={SW * 0.75} /></g>;
            })}
          </g>
        )}
        {anjo && [-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * (tipo === "bacilo" ? 44 : 60)} ${yFace - 20}) rotate(${f1(l * (-20 + Math.sin(a * 12) * 18))}) scale(${l} 1)`}>
            <Massa d="M0 0 C10 -26 36 -34 48 -22 C40 -18 44 -8 36 -4 C30 0 28 6 18 6 C10 8 4 6 0 0 Z" cor="#ffffff" sombra="#dfe6f2" luz={4} brilho={null} sw={SW * 0.75} />
            <path d="M14 -6 Q24 -14 34 -14" fill="none" stroke="#c9d4e8" strokeWidth={2.4} strokeLinecap="round" />
          </g>
        ))}
        {escudo <= 0.5 && escudoNo}
        {extraAtras}
        <Massa d={anjo ? fant : corpo} cor={cor} sombra={corS} luz={12} brilho={tipo === "bacilo" ? [-24 + sh * 0.3, -150, 9, 22, -12] : [-34 + sh * 0.3, -128, 16, 11, -35]} corBrilho={corB} opBrilho={0.85}>
          {!anjo && sardas.map(([x, y, r], i) => <circle key={i} cx={x + sh * 0.4} cy={y} r={r} fill={corSar} opacity={0.9} />)}
        </Massa>
        <g transform={`translate(${f1(sh)} ${yFace})`}>
          <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={11} dist={2.75} vira={vira * 0.6} pele={cor} />
        </g>
        {bone && <g transform={`translate(${f1(sh * 0.6)} ${yT})`}><BoneVigia larg={tipo === "bacilo" ? 40 : 46} rot={(h01(seed, 9) - 0.5) * 16 + (anjo ? 8 : 0)} vira={vira} /></g>}
        {anjo && (
          <g transform={`translate(${f1(sh * 0.6)} ${yT - 34 + Math.sin(a * 4) * 3})`}>
            <g filter="url(#glowP)" opacity={0.8}><ellipse rx={32} ry={9} fill="none" stroke="#ffe27a" strokeWidth={10} /></g>
            <ellipse rx={30} ry={8} fill="none" stroke={C.linha} strokeWidth={10} />
            <ellipse rx={30} ry={8} fill="none" stroke="#ffd84a" strokeWidth={5} />
          </g>
        )}
        <Membro de={oE} ate={maoE} larg={9} cor={corS} k={0.16} lado={maoE[1] < oE[1] - 20 ? -1 : 1} />
        <Membro de={oD} ate={maoD} larg={9} cor={corS} k={0.16} lado={maoD[1] < oD[1] - 20 ? 1 : -1} />
        {objE && <Em x={maoE[0]} y={maoE[1]}>{objE}</Em>}
        {objD && <Em x={maoD[0]} y={maoD[1]}>{objD}</Em>}
        <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={10.5} cor={cor} sombra={corS} lado={-1} fecha={fE} />
        <Mao x={maoD[0]} y={maoD[1]} ang={bD.ang} r={10.5} cor={cor} sombra={corS} lado={1} fecha={fD} />
        {escudo > 0.5 && escudoNo}
        {extraFrente}
        {estado === "placa" && <g>
          <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={10.5} cor={cor} sombra={corS} lado={-1} fecha={0.85} />
          <Mao x={maoD[0]} y={maoD[1]} ang={bD.ang} r={10.5} cor={cor} sombra={corS} lado={1} fecha={0.85} />
        </g>}
      </g>
    </g>
  );
};

/* ================================================================== INFECTA */
export type PoseInfecta = "base" | "trama" | "brava" | "voa" | "ko";
export type InfectaProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; passo?: number;
  a?: number; pose?: PoseInfecta; seed?: number;
  objD?: React.ReactNode; objE?: React.ReactNode; sombra?: boolean; s?: [number, number];
};
export const CORES_INFECTA = { cor: "#b3263c", sombra: "#7a1328", brilho: "#f37a88", mancha: "#8f1a31", cilio: "#d9475c", sapato: "#2b1d2a" };
const KI = CORES_INFECTA;
export const INFECTA = { rosto: [0, -106] as Pt, centro: [0, -99] as Pt, ombroE: [-68, -94] as Pt, ombroD: [68, -94] as Pt, altura: 205 };

export const Infecta: React.FC<InfectaProps> = (p) => {
  const { a = 0, pose = "base", seed = 2, olhar = [0, 0], boca = 0, objD, objE, sombra = true, s = [1, 1] } = p;
  const ko = pose === "ko";
  const vira = p.vira ?? 0;
  const sh = vira * 18;
  let incl = p.incl ?? 0;
  let expr: Expr = p.expr ?? "maroto";
  const pisca = p.pisca ?? piscar(a, 23 + seed);
  let maoE: Pt = [-108, -64], maoD: Pt = [108, -64];
  let fE = 0.5, fD = 0.5;
  let passo = p.passo ?? 0;
  let sq: [number, number] = [1, 1];
  if (pose === "trama") {
    const esf = Math.sin(a * 14) * 7;
    maoE = [-12 + esf, -70]; maoD = [12 + esf, -66 - Math.abs(esf) * 0.4]; fE = 0.8; fD = 0.8; expr = p.expr ?? "maroto";
  } else if (pose === "brava") {
    const tr = Math.sin(a * 40) * 3;
    maoE = [-96 + tr, -150]; maoD = [96 - tr, -150]; fE = 1; fD = 1; expr = p.expr ?? "bravo"; incl = (p.incl ?? 0) + tr * 0.4;
  } else if (pose === "voa") {
    const ag = a * 16;
    maoE = [-120 + Math.sin(ag) * 16, -200 + Math.cos(ag) * 20]; maoD = [120 + Math.sin(ag + 2) * 16, -210 + Math.cos(ag + 2) * 20]; fE = 0; fD = 0;
    passo = Math.sin(a * 18); expr = p.expr ?? "panico"; incl = (p.incl ?? 0) + Math.sin(a * 6) * 10;
  } else if (ko) {
    maoE = [-104, -40]; maoD = [98, -34]; fE = 0.2; fD = 0.2; sq = [1.06, 0.92]; incl = p.incl ?? 10;
  }
  if (p.maoE) maoE = p.maoE;
  if (p.maoD) maoD = p.maoD;
  if (p.fechaE !== undefined) fE = p.fechaE;
  if (p.fechaD !== undefined) fD = p.fechaD;

  const CY = -110, R = 82;
  const corpo = bolota(sh * 0.15, CY, R, 11, 0.06, 5, a * 0.6, 80);
  // cílios (pelinhos macios, ondulados em S): base na borda, ondulam com `a`; TOPETE = 3 cachos compridos em cima
  const cilios = Array.from({ length: 20 }, (_, i) => {
    const g = (i / 20) * Math.PI * 2 - Math.PI / 2 + 0.08;
    const sn = Math.sin(g);
    if (sn > 0.55 || sn < -0.9) return null; // embaixo (pernas) e topo (topete próprio)
    const L = 15 + 7 * h01(i, seed);
    const bx = sh * 0.15 + Math.cos(g) * (R - 4), by = CY + sn * (80 - 4);
    const nx = Math.cos(g), ny = sn, tx = -ny, ty = nx;
    const w = Math.sin(a * 7 + i * 1.3 + seed) * 6;
    const cai = ko ? 10 : 0;
    const p1: Pt = [bx + nx * L * 0.4 + tx * (5 + w), by + ny * L * 0.4 + ty * (5 + w)];
    const p2: Pt = [bx + nx * L * 0.75 - tx * (5 - w), by + ny * L * 0.75 - ty * (5 - w) + cai * 0.5];
    const e: Pt = [bx + nx * L + tx * w * 0.8, by + ny * L + ty * w * 0.8 + cai];
    return { d: `M${f1(bx)} ${f1(by)} C${f1(p1[0])} ${f1(p1[1])} ${f1(p2[0])} ${f1(p2[1])} ${f1(e[0])} ${f1(e[1])}`, topo: 0 };
  }).filter(Boolean) as { d: string; topo: number }[];
  // topete: 3 cachos que saem do alto e enrolam (o do meio maior)
  [[-18, -1, 34], [4, 0, 46], [24, 1, 30]].forEach(([x0, lado, L], i) => {
    const bx = sh * 0.15 + x0, by = CY - 78 + Math.abs(x0) * 0.12;
    const w = Math.sin(a * 5 + i * 1.7 + seed) * 5 - (ko ? -14 : 0);
    const ex = bx + lado * 10 + w, ey = by - L + (ko ? 22 : 0);
    const cx2 = ex + (lado || 1) * 14, cy3 = ey + 10;
    cilios.push({ d: `M${f1(bx)} ${f1(by)} C${f1(bx - lado * 8 + w * 0.4)} ${f1(by - L * 0.5)} ${f1(ex - (lado || 1) * 8)} ${f1(ey - 6)} ${f1(ex + (lado || 1) * 4)} ${f1(ey - 4)} S${f1(cx2)} ${f1(cy3 - 2)} ${f1(cx2 - (lado || 1) * 8)} ${f1(cy3 + 2)}`, topo: 1 });
  });
  const oE: Pt = [-76 + sh * 0.2, -104], oD: Pt = [76 + sh * 0.2, -104];
  const bE = curva(oE, maoE, 0.18, maoE[1] < oE[1] - 20 ? -1 : 1), bD = curva(oD, maoD, 0.18, maoD[1] < oD[1] - 20 ? 1 : -1);
  const pE: Pt = [-26 - passo * 16, -4 + Math.max(0, passo) * -12], pD: Pt = [26 + passo * 16, -4 + Math.max(0, -passo) * -12];
  const dx = 14 * 2.6 * 0.5 * (1 - Math.abs(vira * 0.6) * 0.28);
  const sobrancelhaPropria = !["bravo", "determinado", "triste", "medo", "panico", "surpresa", "maroto", "nojo"].includes(expr);
  const bocaFechada = ["neutro", "maroto", "piscadinha", "determinado", "triste", "nojo"].includes(expr) && boca < 0.05;
  return (
    <g transform={`scale(${n3(s[0] * sq[0] * 0.9)} ${n3(s[1] * sq[1] * 0.9)})`}>
      {sombra && <ellipse cx={0} cy={4} rx={86} ry={13} fill="#3a0d1f" opacity={0.22} />}
      <g transform={`rotate(${f1(incl)} 0 -30)`}>
        {/* pernas + sapatinhos de bico */}
        <Membro de={[-22, -36]} ate={pE} larg={12} cor={KI.sombra} k={0.06} lado={1} />
        <Membro de={[22, -36]} ate={pD} larg={12} cor={KI.sombra} k={0.06} lado={-1} />
        {[[-1, pE], [1, pD]].map(([l, pt]) => {
          const lado = l as number, q = pt as Pt;
          return <g key={lado} transform={`translate(${f1(q[0] + lado * 3)} ${f1(q[1] + 3)}) scale(${lado} 1)`}><Massa d="M-11 -8 C-11 -16 6 -16 10 -10 C20 -9 30 -8 34 -12 C34 -2 26 4 18 4 L-8 4 C-14 4 -14 -2 -11 -8 Z" cor={KI.sapato} sombra="#170f17" luz={3} brilho={[0, -10, 6, 2.5]} corBrilho="#6d5a6e" sw={SW * 0.8} /></g>;
        })}
        {/* cílios (atrás do corpo) */}
        {cilios.map((c, i) => <path key={"l" + i} d={c.d} fill="none" stroke={C.linha} strokeWidth={c.topo ? 12 : 8.5} strokeLinecap="round" />)}
        {cilios.map((c, i) => <path key={"c" + i} d={c.d} fill="none" stroke={c.topo ? KI.cor : KI.cilio} strokeWidth={c.topo ? 5.5 : 3.4} strokeLinecap="round" />)}
        <Massa d={corpo} cor={KI.cor} sombra={KI.sombra} luz={16} brilho={[-44 + sh * 0.3, -160, 20, 11, -35]} corBrilho={KI.brilho} opBrilho={0.75}>
          {[[-52, -82, 11], [48, -150, 8], [58, -70, 13], [-38, -170, 6]].map(([x, y, r], i) => <ellipse key={i} cx={x + sh * 0.4} cy={y} rx={r} ry={r * 0.8} fill={KI.mancha} opacity={0.75} />)}
        </Massa>
        {/* rosto */}
        <g transform={`translate(${f1(sh)} -118)`}>
          {!ko ? (
            <g>
              <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={14} dist={2.6} vira={vira * 0.6} pele={KI.cor} corBoca="#4d0a18" dentes={!bocaFechada} />
              {/* cílios de vilã */}
              {pisca < 0.7 && !["ri", "sono", "tonto"].includes(expr) && [-1, 1].map((l) => (
                <g key={l}>{[0, 1].map((k) => <Risco key={k} d={`M${f1(l * (dx + 11))} ${f1(-6 - k * 8)} l${f1(l * 10)} ${f1(-3 - k * 5)}`} sw={3.6} />)}</g>
              ))}
              {sobrancelhaPropria && [-1, 1].map((l) => <Risco key={"s" + l} d={`M${f1(l * (dx + 17))} -40 Q${f1(l * dx)} -46 ${f1(l * (dx - 13))} -28`} sw={6} />)}
              {bocaFechada && <path d="M5 28 L14 27 L12 38 Q9 41 7 38 Z" fill="#fff" stroke={C.linha} strokeWidth={2.6} strokeLinejoin="round" />}
            </g>
          ) : (
            <g>
              <OlhosX dx={dx} r={9} a={a} />
              <path d="M-16 24 q8 -8 16 0 q8 8 16 0" fill="none" stroke={C.linha} strokeWidth={4.5} strokeLinecap="round" />
              <path d="M2 26 Q2 46 12 46 Q20 44 18 26 Z" fill={C.lingua} stroke={C.linha} strokeWidth={3.4} strokeLinejoin="round" />
              {[-1, 1].map((l) => <ellipse key={l} cx={l * 34} cy={18} rx={11} ry={6} fill={C.rosaBochecha} opacity={0.6} />)}
            </g>
          )}
        </g>
        {/* braços */}
        <Membro de={oE} ate={maoE} larg={11} cor={KI.sombra} k={0.18} lado={maoE[1] < oE[1] - 20 ? -1 : 1} />
        <Membro de={oD} ate={maoD} larg={11} cor={KI.sombra} k={0.18} lado={maoD[1] < oD[1] - 20 ? 1 : -1} />
        {objE && <Em x={maoE[0]} y={maoE[1]}>{objE}</Em>}
        {objD && <Em x={maoD[0]} y={maoD[1]}>{objD}</Em>}
        <Mao x={maoE[0]} y={maoE[1]} ang={bE.ang} r={13} cor={KI.cor} sombra={KI.sombra} lado={-1} fecha={fE} />
        <Mao x={maoD[0]} y={maoD[1]} ang={bD.ang} r={13} cor={KI.cor} sombra={KI.sombra} lado={1} fecha={fD} />
        {ko && <Tontura a={a} x={sh} y={-226} r={64} n={4} tam={0.85} />}
      </g>
    </g>
  );
};
