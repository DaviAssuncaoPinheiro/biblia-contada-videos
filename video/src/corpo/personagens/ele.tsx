// ELE — o marido do ep. 02 ("Metabolismo dele x dela"). Comilão feliz, sem culpa, levemente exibido; depois sem graça.
// Adulto fofo de cabeça grande, ~10% MAIOR e mais largo que ELA (tema "tamanho"). Cabeça de "pão de forma" (superelipse,
// bochecha/mandíbula mais larga que o topo), cabelo curto castanho-escuro com TOPETE em onda, costeletas, barba por fazer
// (sombra pontilhada no queixo), nariz de batatinha, orelhas grandes. Camiseta AZUL-PETRÓLEO com gola canelada e estampa
// de fatia de pizza, barriga redonda, bermuda cinza com cordão, CHINELO (sola amarela, tira verde, dedinhos de fora).
//
// MEDIDAS (escala 1): pés na origem (0,0), y negativo pra cima. Altura ≈ 405 em pé (topo do topete −410; topo do cabelo −392;
// olhos −288; ombros −194; barra da camiseta −110; bermuda −124…−60). Largura do tronco ±86 (ELA: ±62).
//
// POSES (`pose`):
//  • "pe"       — em pé. `passo` −1…1 abre as pernas.
//  • "sentado"  — numa cadeira de jantar (desenhada por ele; `cadeira={false}` tira). Pés no chão (0,0); tampo do assento y = −60
//                 (ASSENTO_ELE); o corpo desce 18. Mesa do cenário: tampo em y ≈ −150 cobre do umbigo pra baixo.
//  • "deitado"  — de costas, horizontal, cabeça à ESQUERDA, pés à direita, vista de frente (convenção de cartoon). Origem = ponto do
//                 estofado sob o quadril: a superfície do assento é y = 0 (as costas encostam nela). MAPA (escala 1):
//                 centro da cabeça (−170, −150) · base da cabeça y ≈ −40 (apoie numa almofada/braço do sofá com topo em y ≈ −40, ou
//                 deixe sobre o assento) · centro da barriga/JANELA (−60, −84) · pés/chinelos (+95, −20…−50) · extensão x −290…+125.
//                 `maoE`/`maoD` no deitado são no referencial do corpo EM PÉ (o desenho gira −90°). Padrão: mão esq. sob a cabeça,
//                 mão dir. na barriga (sem janela) ou erguida segurando algo acima do peito (com janela). Controle remoto → `objD`.
//
// PROPS ESPECÍFICAS
//  mastiga 0…1 (+ `a`): bochechas estufadas alternando o lado, boca fechada mastigando, cabeça balança.
//  garfo: boolean | número (0…1 = tamanho da garfada; true = 1). Mão DIREITA segura o garfo (cabo no punho). `garfoAng` gira (°).
//  janela: ReactNode — janela de raio-X redonda na barriga. Conteúdo centrado em (0,0), RAIO ÚTIL 50 (JANELA_ELE.r).
//          `janelaAbre` 0…1 abre a íris. Centro em (0, −152) em pé.
//  suor 0…1 (1, 2, 3 gotas) · vergonha 0…1 (bochecha vermelha c/ hachura) · forte 0…1 (pose de fisiculturista: braços sobem e
//  dobram, MUQUE estufa) · zzz (dormindo: Zzz + bolha no nariz; use expr "sono").
//  expr aceita também "semgraca" (sorriso amarelo) e "esforco" ( > < ).
import React from "react";
import { C, Em, Mao, Massa, Membro, Pt, Risco, SombraChao, SW, curva } from "../base";
import { ExprH, Garfo, JanelaRX, RostoH, SuorTesta, Zzz, CadeiraJantar, qPt } from "./humanos";

export type EleProps = {
  expr?: ExprH; olhar?: Pt; pisca?: number; boca?: number; vira?: number; incl?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number;
  s?: [number, number]; sombra?: boolean; a?: number;
  pose?: "pe" | "sentado" | "deitado"; cadeira?: boolean;
  mastiga?: number; garfo?: boolean | number; garfoAng?: number;
  janela?: React.ReactNode; janelaAbre?: number;
  suor?: number; vergonha?: number; forte?: number; zzz?: boolean;
  objE?: React.ReactNode; objD?: React.ReactNode;
};

export const ASSENTO_ELE = 60;
export const JANELA_ELE = { x: 0, y: -152, r: 50 };

export const COR_ELE = {
  cabelo: "#3d2618", cabeloS: "#22140b", cabeloB: "#7a5236",
  camisa: "#1f7a80", camisaS: "#13545a", camisaB: "#62b9b9", gola: "#0f4448",
  bermuda: "#8d929b", bermudaS: "#5f646e", bermudaB: "#c6cad1",
  sola: C.amarelo, solaS: C.amareloS, tira: "#2f9e5b", tiraS: "#1d6e3c",
  barba: "#c9a08c",
} as const;
const K = COR_ELE;

const HY = -292, HRX = 100, HRY = 88;
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/** contorno da cabeça: superelipse (pão de forma), mais larga embaixo; `buch` estufa as bochechas (lE/lD alternam) */
const cabeca = (cx: number, buch: number, lE: number, lD: number) => {
  const N = 60, n = 2.5;
  let d = "";
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const ex = Math.sign(c) * Math.pow(Math.abs(c), 2 / n), ey = Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
    const larg = s > 0 ? 1 + 0.05 * s : 1 - 0.09 * s * s;
    const g = (k: number) => Math.exp(-Math.pow((t - k) / 0.34, 2));
    const b = buch * (0.11 * lD * g(0.6) + 0.11 * lE * g(Math.PI - 0.6));
    d += (i ? " L" : "M") + f1(cx + ex * HRX * larg * (1 + b)) + " " + f1(HY + ey * HRY * (1 + b * 0.4));
  }
  return d + " Z";
};

/** pé de chinelo (3/4, apontando pra fora). lado 1 = direito */
const Chinelo: React.FC<{ x: number; y: number; lado: number; rot?: number }> = ({ x, y, lado, rot = 0 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${lado} 1)`}>
    {/* sola */}
    <Massa d="M-22 0 C-26 -8 -18 -12 -6 -12 L32 -12 C48 -12 50 6 34 7 L-16 7 C-24 7 -26 4 -22 0 Z" cor={K.sola} sombra={K.solaS} luz={4} brilho={null} sw={SW * 0.85} />
    <path d="M-20 4 L40 4" stroke={K.solaS} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
    {/* pé */}
    <Massa d="M-18 -9 C-20 -26 -4 -32 8 -26 C20 -24 34 -22 38 -14 C40 -8 36 -6 30 -6 L-12 -6 C-18 -6 -19 -7 -18 -9 Z" cor={C.pele} sombra={C.peleS} luz={4} brilho={[-2, -22, 7, 3]} corBrilho={C.peleB} sw={SW * 0.85} />
    {/* dedinhos */}
    {[[24, -9, 4.2], [30, -9.5, 4.6], [36, -10, 5.2]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill={C.pele} stroke={C.linha} strokeWidth={2.4} />
    ))}
    {/* tira em V */}
    <path d="M28 -12 L6 -25 M28 -12 L10 -7" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
    <path d="M28 -12 L6 -25 M28 -12 L10 -7" stroke={K.tira} strokeWidth={4.5} strokeLinecap="round" />
    <circle cx={28} cy={-12} r={3.6} fill={K.tiraS} stroke={C.linha} strokeWidth={2} />
  </g>
);

/** estampa: fatia de pizza sorridente (≈ 34 × 34) */
const Pizza: React.FC = () => (
  <g>
    <path d="M-16 -14 L16 -14 L0 18 Z" fill={C.amarelo} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-18 -16 Q0 -22 18 -16 L16 -11 Q0 -16 -16 -11 Z" fill="#e0913a" stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
    {[[-6, -6], [6, -4], [0, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill={C.verm} />)}
  </g>
);

export const Ele: React.FC<EleProps> = ({
  expr = "feliz", olhar = [0, 0], pisca = 0, boca = 0, vira = 0, incl = 0, maoE, maoD, fechaE = 0.5, fechaD = 0.5, dedoD, dedoE,
  passo = 0, s = [1, 1], sombra, a = 0, pose = "pe", cadeira = true, mastiga = 0, garfo = false, garfoAng = -12,
  janela, janelaAbre = 1, suor = 0, vergonha = 0, forte = 0, zzz = false, objE, objD,
}) => {
  const sentado = pose === "sentado", deitado = pose === "deitado";
  const dy = sentado ? 18 : 0;
  const fo = Math.max(0, Math.min(1, forte));
  const temGarfo = garfo !== false;
  const comida = garfo === true ? 1 : typeof garfo === "number" ? garfo : 0;
  // mãos (referencial do corpo em pé)
  const padE: Pt = deitado ? [-40, -320] : temGarfo ? [-86, -110 + dy] : [-90, -104 + dy];
  const padD: Pt = deitado ? (janela ? [92, -226] : [24, -150]) : temGarfo ? [92, -140 + dy] : [90, -104 + dy];
  const m0E = maoE ?? padE, m0D = maoD ?? padD;
  const flexE: Pt = [-132, -298 + dy], flexD: Pt = [132, -298 + dy];
  const mE: Pt = [m0E[0] + (flexE[0] - m0E[0]) * fo, m0E[1] + (flexE[1] - m0E[1]) * fo];
  const mD: Pt = [m0D[0] + (flexD[0] - m0D[0]) * fo, m0D[1] + (flexD[1] - m0D[1]) * fo];
  const bx = vira * 9;
  const oE: Pt = [-60 + bx, -194 + dy], oD: Pt = [60 + bx, -194 + dy];
  const kArm = 0.16 - 0.66 * fo;
  const bE = curva(oE, mE, kArm, 1), bD = curva(oD, mD, kArm, -1);
  const fx = vira * 50;
  const m = Math.max(0, Math.min(1, mastiga));
  const chew = Math.sin(a * 10.5);
  const lE = 1 + 0.4 * chew, lD = 1 - 0.4 * chew;
  const cabY = dy + m * 2 * Math.abs(chew) + (deitado ? 0 : 0);
  const quadril = -100 + dy;
  const pE: Pt = sentado ? [-44, -4] : deitado ? [-74, 0] : [-38 - passo * 24, -4 + Math.max(0, passo) * -12];
  const pD: Pt = sentado ? [44, -4] : deitado ? [-62, 10] : [38 + passo * 24, -4 + Math.max(0, -passo) * -12];

  /* ---------------- braço (pele + manga + muque) */
  const braco = (o: Pt, mao: Pt, lado: number, b: ReturnType<typeof curva>) => {
    const tg = Math.atan2(b.c[1] - o[1], b.c[0] - o[0]) * (180 / Math.PI);
    const mq = qPt(o, b.c, mao, 0.42);
    const nx = b.c[0] - (o[0] + mao[0]) / 2, ny = b.c[1] - (o[1] + mao[1]) / 2, nl = Math.hypot(nx, ny) || 1;
    return (
      <g>
        <Membro de={o} ate={mao} larg={21} cor={C.pele} k={kArm} lado={lado} />
        {fo > 0.02 && (
          <g transform={`translate(${f1(mq[0] + (nx / nl) * 9 * fo)} ${f1(mq[1] + (ny / nl) * 9 * fo)}) rotate(${f1(tg)})`}>
            <Massa d={`M${-24 * fo} 0 A${24 * fo} ${18 * fo} 0 1 1 ${24 * fo} 0 A${24 * fo} ${18 * fo} 0 1 1 ${-24 * fo} 0 Z`} cor={C.pele} sombra={C.peleS} luz={5 * fo} brilho={[-6 * fo, -8 * fo, 8 * fo, 4 * fo]} corBrilho={C.peleB} sw={SW * 0.9} />
          </g>
        )}
        {/* manga curta */}
        <g transform={`translate(${f1(o[0])} ${f1(o[1])}) rotate(${f1(tg)})`}>
          <Massa d="M-6 -21 C10 -23 30 -22 38 -20 C42 -10 42 10 38 20 C30 22 10 23 -6 21 C-14 10 -14 -10 -6 -21 Z" cor={K.camisa} sombra={K.camisaS} luz={6} brilho={null} sw={SW * 0.95}>
            <path d="M32 -22 L32 22" stroke={K.camisaS} strokeWidth={5} />
          </Massa>
        </g>
      </g>
    );
  };

  /* ---------------- pernas */
  const pernas = sentado ? (
    <g>{[-1, 1].map((l) => <Membro key={l} de={[l * 44, -64]} ate={[l * 46, -8]} larg={24} cor={C.pele} k={0} />)}</g>
  ) : (
    <g>
      <Membro de={[-40, -66]} ate={pE} larg={24} cor={C.pele} k={0.05} lado={1} />
      <Membro de={[40, -66]} ate={pD} larg={24} cor={C.pele} k={deitado ? -0.12 : 0.05} lado={-1} />
    </g>
  );
  /** coxas vindo pra frente (escorço) — sentado, por cima do quadril e por baixo da barriga */
  const coxas = sentado && (
    <g>
      {[-1, 1].map((l) => (
        <Massa key={"c" + l} d={`M${l * 44 - 34} -86 C${l * 44 - 38} -60 ${l * 44 + 38} -60 ${l * 44 + 34} -86 C${l * 44 + 30} -98 ${l * 44 - 30} -98 ${l * 44 - 34} -86 Z`} cor={K.bermuda} sombra={K.bermudaS} luz={5} brilho={[l * 44 - 12, -86, 10, 4]} corBrilho={K.bermudaB} />
      ))}
      {[-1, 1].map((l) => <Risco key={"b" + l} d={`M${l * 44 - 28} -72 Q${l * 44} -66 ${l * 44 + 28} -72`} sw={2.6} cor={K.bermudaS} />)}
    </g>
  );

  /* ---------------- bermuda (em pé / deitado) */
  const bermuda = !sentado && (
    <g>
      <Massa d="M-80 -126 L80 -126 C84 -104 86 -82 84 -60 C66 -56 30 -56 12 -60 L4 -84 L-4 -84 L-12 -60 C-30 -56 -66 -56 -84 -60 C-86 -82 -84 -104 -80 -126 Z" cor={K.bermuda} sombra={K.bermudaS} luz={8} brilho={[-52, -100, 10, 16, 8]} corBrilho={K.bermudaB}>
        <path d="M-84 -70 Q-48 -64 -12 -70 M12 -70 Q48 -64 84 -70" fill="none" stroke={K.bermudaS} strokeWidth={3} />
        <path d="M-74 -112 Q-58 -100 -60 -82 M74 -112 Q58 -100 60 -82" fill="none" stroke={K.bermudaS} strokeWidth={3} />
        <path d="M0 -108 L0 -86" stroke={K.bermudaS} strokeWidth={3} />
      </Massa>
    </g>
  );

  /* ---------------- tronco (camiseta) */
  const tronco = (
    <g transform={`translate(${bx} ${dy})`}>
      <Massa d="M-36 -210 C-52 -208 -64 -204 -70 -194 C-82 -172 -90 -146 -86 -126 C-84 -114 -78 -110 -66 -108 L66 -108 C78 -110 84 -114 86 -126 C90 -146 82 -172 70 -194 C64 -204 52 -208 36 -210 C20 -198 -20 -198 -36 -210 Z"
        cor={K.camisa} sombra={K.camisaS} luz={14} brilho={[-46, -176, 12, 24, 14]} corBrilho={K.camisaB}>
        {/* barriga: curva de volume */}
        <path d="M-70 -128 Q0 -102 70 -128" fill="none" stroke={K.camisaS} strokeWidth={4} opacity={0.8} />
        <ellipse cx={-26} cy={-150} rx={20} ry={11} fill={K.camisaB} opacity={0.35} transform="rotate(-20 -26 -150)" />
      </Massa>
      {/* gola canelada */}
      <g transform={`translate(${vira * 12} 0)`}>
        <path d="M-36 -210 C-20 -196 20 -196 36 -210" fill="none" stroke={C.linha} strokeWidth={13} strokeLinecap="round" />
        <path d="M-36 -210 C-20 -196 20 -196 36 -210" fill="none" stroke={K.gola} strokeWidth={6} strokeLinecap="round" />
      </g>
      {/* cordão da bermuda pendurado */}
      {!deitado && !sentado && !janela && [-1, 1].map((l) => <path key={l} d={`M${l * 5 + vira * 16} -112 q${l * 3} 10 ${l * 1 + Math.sin(a * 3 + l) * 1.5} 18`} stroke={C.branco} strokeWidth={3.4} strokeLinecap="round" fill="none" />)}
      {/* estampa */}
      {!janela && <g transform={`translate(${36 + vira * 22} -170) rotate(12) scale(${0.9 * (1 - Math.max(0, vira) * 0.25)} 0.9)`}><Pizza /></g>}
      {/* janela de raio-X */}
      {janela && (
        <g transform={`translate(${JANELA_ELE.x + vira * 10} ${JANELA_ELE.y})`}>
          <JanelaRX r={JANELA_ELE.r} a={a} abre={janelaAbre}>{janela}</JanelaRX>
        </g>
      )}
    </g>
  );

  /* ---------------- cabeça */
  const cabecaEl = (
    <g transform={`translate(0 ${cabY})`}>
      {/* orelhas */}
      {[-1, 1].map((l) => (l * vira < 0.55 ? (
        <g key={l} transform={`translate(${l * (HRX - 2) + vira * 14} ${HY + 10}) scale(${-l} 1)`}>
          <Massa d="M0 -21 A20 22 0 1 0 0 21 Z" cor={C.pele} sombra={C.peleS} luz={4} brilho={null} sw={SW * 0.9} />
          <Risco d="M-8 -9 Q-13 0 -6 9" sw={3} cor={C.peleS} />
        </g>
      ) : null))}
      <Massa d={cabeca(vira * 6, m, lE, lD)} cor={C.pele} sombra={C.peleS} luz={15} brilho={[-52, HY - 36, 18, 10, -30]} corBrilho={C.peleB} opBrilho={0.8}>
        {/* barba por fazer: sombra no queixo/mandíbula + pontinhos */}
        <g transform={`translate(${fx * 0.85} 0)`}>
          <path d={`M-104 ${HY + 30} C-80 ${HY + 58} -50 ${HY + 40} -24 ${HY + 40} Q0 ${HY + 30} 24 ${HY + 40} C50 ${HY + 40} 80 ${HY + 58} 104 ${HY + 30} L104 ${HY + 110} L-104 ${HY + 110} Z`} fill={K.barba} opacity={0.42} />
          {Array.from({ length: 22 }, (_, i) => {
            const x = -64 + ((i * 37) % 128), y = HY + 56 + ((i * 23) % 26);
            return <circle key={i} cx={x} cy={y} r={1.5} fill="#8a6457" opacity={0.6} />;
          })}
        </g>
      </Massa>
      {/* rosto */}
      <g transform={`translate(${fx} ${HY + 4})`}>
        <RostoH expr={expr} olhar={olhar} pisca={zzz ? 1 : pisca} boca={boca} tam={14} dist={3.05} vira={vira * 0.8} pele={C.pele}
          corSobr={K.cabeloS} swSobr={0.62} arcoSobr={0.05} vergonha={vergonha} a={a} semBoca={m > 0.05} semBochecha={m > 0.05} />
        {/* nariz de batatinha */}
        <g transform={`translate(${vira * 16} 17)`}>
          <Massa d="M-10 0 A10 8 0 1 1 10 0 A10 8 0 1 1 -10 0 Z" cor={C.pele} sombra={C.peleS} luz={3} brilho={[-3, -3, 3, 2]} corBrilho={C.peleB} sw={2.8} />
        </g>
        {m > 0.05 && (
          <g>
            {[[-40, lE], [40, lD]].map(([x, l], i) => (
              <ellipse key={i} cx={x + vira * 8} cy={32} rx={21 * (0.6 + 0.4 * m) * l} ry={13 * (0.6 + 0.4 * m) * l} fill={C.rosaBochecha} opacity={0.8} />
            ))}
            <Risco d={`M${-52 + vira * 8} ${42 + 4 * m * lE} Q${-42 + vira * 8} ${49 + 5 * m * lE} ${-28 + vira * 8} ${45}`} sw={2.8} cor={C.peleS} />
            <Risco d={`M${52 + vira * 8} ${42 + 4 * m * lD} Q${42 + vira * 8} ${49 + 5 * m * lD} ${28 + vira * 8} ${45}`} sw={2.8} cor={C.peleS} />
            {/* boca fechada em "w" mastigando */}
            <Risco d={`M${-14 + vira * 16 + chew * 3} ${37 - chew * 2} q${7} ${5 + 2 * Math.abs(chew)} ${14} 0 q${7} ${5 + 2 * Math.abs(chew)} ${14} 0`} sw={4.2} />
            {/* migalha */}
            <circle cx={18 + vira * 16} cy={44} r={3} fill="#fffaf0" stroke={C.linha} strokeWidth={1.6} />
          </g>
        )}
      </g>
      {/* CABELO: calota + costeletas + topete */}
      <g transform={`translate(${vira * 18} 0)`}>
        <Massa d={`M-106 ${HY + 22} C-118 ${HY - 40} -86 ${HY - 104} 0 ${HY - 104} C86 ${HY - 104} 118 ${HY - 40} 106 ${HY + 22} L93 ${HY + 22} C93 ${HY - 6} 88 ${HY - 26} 76 ${HY - 38} C${54 + vira * 6} ${HY - 54} ${12 + vira * 8} ${HY - 50} ${-14 + vira * 8} ${HY - 48} C${-44 + vira * 6} ${HY - 46} -70 ${HY - 40} -82 ${HY - 26} C-90 ${HY - 14} -93 ${HY + 4} -93 ${HY + 22} Z`}
          cor={K.cabelo} sombra={K.cabeloS} luz={12} brilho={null}>
          <path d={`M-72 ${HY - 76} Q-30 ${HY - 98} 20 ${HY - 94}`} fill="none" stroke={K.cabeloB} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
          <path d={`M-96 ${HY - 10} L-96 ${HY + 16} M96 ${HY - 10} L96 ${HY + 16}`} stroke={K.cabeloS} strokeWidth={3} />
        </Massa>
        {/* topete em onda (sobe e enrola pra direita) */}
        <Massa d={`M-50 ${HY - 44} C-70 ${HY - 96} -24 ${HY - 124} 30 ${HY - 120} C64 ${HY - 117} 80 ${HY - 98} 66 ${HY - 82} C60 ${HY - 94} 40 ${HY - 100} 22 ${HY - 92} C4 ${HY - 84} -14 ${HY - 64} -20 ${HY - 46} Z`}
          cor={K.cabelo} sombra={K.cabeloS} luz={6} brilho={[-24, HY - 98, 16, 6, -30]} corBrilho={K.cabeloB} sw={SW * 0.95}>
          <path d={`M-38 ${HY - 60} C-40 ${HY - 92} -6 ${HY - 110} 30 ${HY - 108}`} fill="none" stroke={K.cabeloS} strokeWidth={3} strokeLinecap="round" />
        </Massa>
      </g>
      {/* reações */}
      <SuorTesta int={suor} a={a} pts={[[-62 + fx, HY - 30, -14], [70 + fx, HY - 18, 12], [86 + fx, HY + 20, 20]]} />
      {zzz && (
        <g>
          {!deitado && <Zzz a={a} x={70 + fx} y={HY - 90} />}
          {/* bolha no nariz */}
          <circle cx={fx + vira * 16 + 14} cy={HY + 26} r={6 + 9 * (0.5 + 0.5 * Math.sin(a * 2.4))} fill="#dff6ff" opacity={0.75} stroke={C.linha} strokeWidth={2.4} />
        </g>
      )}
    </g>
  );

  const objetoD = temGarfo ? <g transform={`rotate(${garfoAng + bD.ang * 0})`}><Garfo comida={comida} a={a} /></g> : objD;

  /* ---------------- montagem */
  const corpoEmPe = (
    <g>
      {deitado && braco(oE, mE, 1, bE)}
      {deitado && <Mao x={mE[0]} y={mE[1]} ang={bE.ang} r={17} cor={C.pele} sombra={C.peleS} lado={-1} fecha={fechaE} dedo={dedoE} />}
      {pernas}
      {!sentado && <Chinelo x={pE[0] + (deitado ? 4 : -6)} y={pE[1]} lado={deitado ? 1 : -1} />}
      {!sentado && <Chinelo x={pD[0] + 6} y={pD[1]} lado={1} rot={deitado ? 6 : 0} />}
      {sentado && <Chinelo x={-52} y={-4} lado={-1} />}
      {sentado && <Chinelo x={52} y={-4} lado={1} />}
      {bermuda}
      <g transform={`rotate(${incl} 0 ${quadril})`}>
        {sentado && (
          <g transform={`translate(${bx} ${dy})`}>
            <Massa d="M-82 -126 L82 -126 C88 -110 88 -96 84 -88 L-84 -88 C-88 -96 -88 -110 -82 -126 Z" cor={K.bermuda} sombra={K.bermudaS} luz={6} brilho={null} />
          </g>
        )}
        {coxas}
        {tronco}
        <g transform={deitado ? `rotate(50 0 -206)` : undefined}>{cabecaEl}</g>
      </g>
      {!deitado && braco(oE, mE, 1, bE)}
      {braco(oD, mD, -1, bD)}
      {objE && <Em x={mE[0]} y={mE[1]}>{objE}</Em>}
      {objetoD && <Em x={mD[0]} y={mD[1]}>{objetoD}</Em>}
      {!deitado && <Mao x={mE[0]} y={mE[1]} ang={bE.ang} r={17} cor={C.pele} sombra={C.peleS} lado={-1} fecha={fo > 0.3 ? 1 : fechaE} dedo={dedoE} />}
      <Mao x={mD[0]} y={mD[1]} ang={bD.ang} r={17} cor={C.pele} sombra={C.peleS} lado={1} fecha={temGarfo ? 0.9 : fo > 0.3 ? 1 : fechaD} dedo={dedoD} />
      {fo > 0.4 && [-1, 1].map((l) => (
        <g key={l} opacity={(fo - 0.4) / 0.6}>
          {[0, 1, 2].map((i) => {
            const g = ((l < 0 ? 200 : -20) + (i - 1) * 26) * (Math.PI / 180);
            const cx = l * 150, cy = -250 + dy;
            return <Risco key={i} d={`M${cx + Math.cos(g) * 40} ${cy + Math.sin(g) * 40} L${cx + Math.cos(g) * 60} ${cy + Math.sin(g) * 60}`} sw={5} />;
          })}
        </g>
      ))}
    </g>
  );

  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {(sombra ?? !deitado) && <SombraChao rx={sentado ? 140 : 112} />}
      {sentado && cadeira && <g transform={`translate(${bx * 0.5} 0)`}><CadeiraJantar assento={ASSENTO_ELE} larg={196} encosto={190} /></g>}
      {deitado ? <g transform="translate(92 -84) rotate(-90)">{corpoEmPe}</g> : corpoEmPe}
      {deitado && zzz && <Zzz a={a} x={-150} y={-250} />}
    </g>
  );
};
