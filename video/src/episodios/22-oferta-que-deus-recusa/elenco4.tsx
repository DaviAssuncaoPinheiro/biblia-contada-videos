// Ep. 22 — PARTE 4 (item 3 "A QUE SOBRA"): elenco e objetos no traço v2 (linha #3b2416, cor chapada, cabeça grande).
// Bichos de perfil olhando para a DIREITA (pés na origem): Bode4 (tapa-olho, muleta, tosse), Boi4 (termômetro, cachecol,
// espirro), Pomba4 (tapa-olho, tonta). Gente = Pessoa2 com presets (sacerdote, ofertante, governador persa, guarda) e
// enfeites por cima do rosto (chapéu persa alto, sobrancelha erguida, careta). Objetos: Lanca4, Lixeira4, EnvelopeOferta4
// (cópia local idêntica à da parte 1), Moeda4, Traca4, Celular4, Zzz, BalaoAmem.
import React from "react";
import { Fio, Forma, Pt, Somb } from "../../estilo/v2/base";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { COR, FONTE } from "../../estilo/tintaPapel";

const L = M.linha;
const SW = 4;
type Pre = Omit<Pessoa2Props, "id">;

// ================================================================== GENTE (presets)
/** sacerdote do templo: túnica branca, faixa azul, turbante branco, barba grisalha longa, peitoral de pedras */
export const SACERDOTE: Pre = { tunica: "#fbf6ea", faixa: "#4f6fa8", cabeca: "turbante", cabecaCor: "#fffaf0", barba: "longa", barbaCor: "#e3ddd0", cabelo: "#cfc6b4", pele: PELE.media, larg: 1.08 };
/** o homem que leva o bode manco (protagonista da piada) */
export const OFERTANTE: Pre = { tunica: "#e08a45", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#3a2418", barba: "curta", barbaCor: "#3a2418", pele: PELE.morena };
/** dona da pomba */
export const MULHER_POMBA: Pre = { mulher: true, tunica: "#7fae9a", faixa: "#b8432e", cabeca: "veu", cabecaCor: "#f6e7c8", cabecaCor2: "#b8432e", cabelo: "#4a2f1e", pele: PELE.clara };
/** dono do boi */
export const HOMEM_BOI: Pre = { tunica: "#9d82b5", faixa: "#e9b949", cabeca: "touca", cabecaCor: "#e8cfa0", cabecaCor2: "#8a5631", barba: "cheia", barbaCor: "#5a3923", pele: PELE.media, larg: 1.1 };
/** governador persa: túnica azul, capa púrpura, barba longa e cacheada (o chapéu alto vai por cima: ChapeuPersa) */
export const GOVERNADOR: Pre = { tunica: "#3f6fb0", faixa: "#e9b949", manto: { tipo: "capa", cor: "#7a4f8f", cor2: "#64407a" }, cabeloTipo: "curto", cabelo: "#2a1b15", barba: "longa", barbaCor: "#2a1b15", pele: PELE.morena, larg: 1.14 };
/** guarda persa */
export const GUARDA: Pre = { tunica: "#c96a52", faixa: "#3f6fb0", cabeca: "turbante", cabecaCor: "#efe3c8", barba: "cheia", barbaCor: "#2a1b15", cabelo: "#2a1b15", pele: PELE.morena, larg: 1.05 };

/** transforma do rosto da Pessoa2 (para enfeites que acompanham a cabeça) */
export const RostoP: React.FC<{ incl?: number; vira?: number; children: React.ReactNode }> = ({ incl = 0, vira = 0, children }) => (
  <g transform={`rotate(${incl} 0 -246) translate(${vira * 10} 0)`}>{children}</g>
);

/** chapéu persa alto (kidaris), creme com faixa vermelha; vai em `frente` da Pessoa2 (dentro de RostoP com vira 0) */
export const ChapeuPersa: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-52 -336 C-54 -366 -56 -400 -58 -428 C-30 -438 30 -438 58 -428 C56 -400 54 -366 52 -336 C20 -346 -20 -346 -52 -336 Z" fill="#b8432e" stroke={L} strokeWidth={SW} />
    <Fio d="M-30 -350 L-33 -428 M-8 -352 L-9 -434 M14 -352 L15 -434 M36 -348 L38 -428" sw={2.4} op={0.35} cor={L} />
    <path d="M-58 -428 C-30 -420 30 -420 58 -428 C30 -438 -30 -438 -58 -428 Z" fill="#cf5a43" stroke={L} strokeWidth={3} />
    <path d="M-53 -356 C-20 -366 20 -366 53 -356 L52 -334 C20 -344 -20 -344 -52 -334 Z" fill="#f3e6c8" stroke={L} strokeWidth={SW} />
    {[-30, 0, 30].map((x) => <circle key={x} cx={x} cy={-348} r={4.5} fill="#3f6fb0" stroke={L} strokeWidth={2} />)}
  </g>
);

/** uma sobrancelha erguida (lado direito do rosto); `k` 0..1. Usa a pele para apagar a sobrancelha original. */
export const SobrancelhaErguida: React.FC<{ k: number; pele: string }> = ({ k, pele }) => (
  <g>
    <ellipse cx={20} cy={-314} rx={14} ry={7} fill={pele} />
    <path d={`M6 ${-312 - 6 * k} Q20 ${-322 - 11 * k} 34 ${-314 - 7 * k}`} fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" />
    {k > 0.5 && <Fio d="M-6 -330 q6 -3 12 0 M-4 -337 q4 -2 8 0" sw={2.2} op={0.5 * k} cor={L} />}
  </g>
);

/** careta de nojo: olhos espremidos ">  <" e rugas no nariz (apaga os olhos originais com a pele) */
export const Careta: React.FC<{ pele: string; k?: number }> = ({ pele, k = 1 }) => (
  <g opacity={k}>
    {[-1, 1].map((l) => <ellipse key={l} cx={l * 20} cy={-298} rx={11} ry={12} fill={pele} />)}
    <path d="M-30 -306 L-13 -298 L-30 -290 M30 -306 L13 -298 L30 -290" fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    <Fio d="M-6 -296 q6 -4 12 0 M-5 -302 q5 -3 10 0" sw={2.4} op={0.6} cor={L} />
    <Fio d="M-40 -318 L-14 -312 M40 -318 L14 -312" sw={3.4} op={1} cor={L} />
  </g>
);

/** peitoral do sacerdote (12 pedras), no peito da Pessoa2 */
export const Peitoral: React.FC = () => (
  <g transform="translate(0 -200)">
    <rect x={-24} y={-22} width={48} height={42} rx={4} fill="#efe0bd" stroke={L} strokeWidth={3} />
    {Array.from({ length: 12 }, (_, i) => (
      <circle key={i} cx={-14 + (i % 3) * 14} cy={-13 + Math.floor(i / 3) * 10} r={4} fill={["#b8432e", "#4f7397", "#7fae6a", "#e9b949"][i % 4]} stroke={L} strokeWidth={1.4} />
    ))}
  </g>
);

/** lança persa (origem = ponto da mão; aponta para cima). `comp` = comprimento acima da mão. */
export const Lanca4: React.FC<{ comp?: number; baixo?: number }> = ({ comp = 330, baixo = 130 }) => (
  <g strokeLinecap="round">
    <path d={`M0 ${baixo} L0 ${-comp}`} stroke={L} strokeWidth={14} />
    <path d={`M0 ${baixo} L0 ${-comp}`} stroke="#9a6a3e" strokeWidth={7} />
    <circle cx={0} cy={baixo + 6} r={11} fill="#c98a4b" stroke={L} strokeWidth={3} />
    <path d={`M0 ${-comp - 62} C12 ${-comp - 40} 12 ${-comp - 14} 6 ${-comp} L-6 ${-comp} C-12 ${-comp - 14} -12 ${-comp - 40} 0 ${-comp - 62} Z`} fill="#d7dade" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <Fio d={`M0 ${-comp - 54} L0 ${-comp - 6}`} sw={2} op={0.5} cor={L} />
  </g>
);

// ================================================================== BICHOS
const Perna: React.FC<{ x: number; y: number; ang?: number; comp: number; larg: number; cor: string; casco?: string }> = ({ x, y, ang = 0, comp, larg, cor, casco = "#6e4a30" }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`}>
    <path d={`M0 0 L0 ${comp}`} stroke={L} strokeWidth={larg + 8} strokeLinecap="round" />
    <path d={`M0 0 L0 ${comp}`} stroke={cor} strokeWidth={larg} strokeLinecap="round" />
    <path d={`M${-larg / 2 - 2} ${comp - 2} L${larg / 2 + 2} ${comp - 2} L${larg / 2 + 3} ${comp + 9} L${-larg / 2 - 3} ${comp + 9} Z`} fill={casco} stroke={L} strokeWidth={3} strokeLinejoin="round" />
  </g>
);

const OlhoB: React.FC<{ x: number; y: number; expr: string; piscar?: boolean; olhar?: Pt; r?: number }> = ({ x, y, expr, piscar, olhar = [0, 0], r = 1 }) => {
  if (expr === "tonto") return <path d={`M${x} ${y} m-7 0 a7 7 0 1 1 7 7 a4 4 0 1 1 -4 -4`} fill="none" stroke={L} strokeWidth={3} strokeLinecap="round" />;
  if (piscar || expr === "fechado") return <Fio d={`M${x - 8 * r} ${y} q${8 * r} 7 ${16 * r} 0`} sw={3.6} op={1} cor={L} />;
  if (expr === "feliz") return <Fio d={`M${x - 8 * r} ${y + 3} q${8 * r} -11 ${16 * r} 0`} sw={3.6} op={1} cor={L} />;
  const g = expr === "espanto" ? 1.25 : 1;
  return (
    <g>
      <ellipse cx={x + olhar[0]} cy={y + olhar[1]} rx={6.6 * g * r} ry={8.4 * g * r} fill={L} />
      <circle cx={x + olhar[0] - 2} cy={y + olhar[1] - 3} r={2.2 * r} fill="#fff" />
    </g>
  );
};

export type ExprBicho = "normal" | "feliz" | "triste" | "espanto" | "tonto" | "tosse" | "fechado" | "orgulho";
export const BODE = { pelo: "#efe4cf", peloS: "#d9c6a4", chifre: "#c9ab7e", casco: "#6e4a30" };

/** Bode de perfil (olha para a direita), pés na origem, ~240 de altura. `muleta` = pata da frente enfaixada + muleta. */
export const Bode4: React.FC<{
  id: string; passo?: number; expr?: ExprBicho; tapa?: boolean; muleta?: boolean; muletaAng?: number; piscar?: boolean; olhar?: Pt; cab?: number; rabo?: number; boca?: number;
}> = ({ id, passo = 0, expr = "normal", tapa, muleta, muletaAng = 0, piscar, olhar, cab = 0, rabo = 0, boca = 0 }) => {
  const sw = passo * 16;
  const exprO = expr === "tosse" ? "fechado" : expr === "orgulho" ? "feliz" : expr;
  return (
    <g>
      <ellipse cx={4} cy={4} rx={104} ry={11} fill={L} opacity={0.14} />
      {/* pernas de trás (a de longe mais escura) */}
      <Perna x={-40} y={-90} ang={-sw} comp={80} larg={15} cor={BODE.peloS} />
      <Perna x={44} y={-90} ang={sw} comp={80} larg={15} cor={BODE.peloS} />
      {/* rabo */}
      <g transform={`rotate(${rabo} -98 -148)`}>
        <path d="M-98 -146 C-112 -160 -118 -176 -108 -182 C-98 -176 -92 -162 -88 -150 Z" fill={BODE.pelo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      </g>
      {/* corpo */}
      <Forma id={`${id}c`} d="M-92 -150 C-112 -148 -118 -118 -108 -98 C-100 -82 -80 -76 -56 -78 L56 -78 C84 -78 98 -96 96 -122 C94 -150 72 -162 44 -160 L-60 -160 C-74 -160 -86 -156 -92 -150 Z" fill={BODE.pelo} linha={L} sw={SW} peso={0} pig={false}>
        <Somb d="M-120 -100 C-60 -84 40 -84 100 -104 L100 -60 L-120 -60 Z" op={0.16} />
        <Fio d="M-70 -130 q10 -8 20 0 M-20 -138 q10 -8 20 0 M30 -128 q10 -8 20 0 M-46 -104 q10 -8 20 0" sw={2.4} op={0.45} cor={L} />
      </Forma>
      {/* pernas da frente (perto) */}
      <Perna x={-62} y={-92} ang={sw} comp={82} larg={16} cor={BODE.pelo} />
      {muleta ? (
        <g>
          {/* pata enfaixada dobrada pra frente */}
          <g transform="translate(62 -94) rotate(-62)">
            <path d="M0 0 L0 58" stroke={L} strokeWidth={24} strokeLinecap="round" />
            <path d="M0 0 L0 58" stroke={BODE.pelo} strokeWidth={16} strokeLinecap="round" />
            <rect x={-12} y={16} width={24} height={30} rx={6} fill="#fffaf0" stroke={L} strokeWidth={3} />
            <Fio d="M-11 26 L11 22 M-11 36 L11 32" sw={2} op={0.5} cor={L} />
            <path d="M-10 56 L10 56 L11 67 L-11 67 Z" fill={BODE.casco} stroke={L} strokeWidth={3} strokeLinejoin="round" />
          </g>
          {/* muleta */}
          <g transform={`translate(70 -100) rotate(${-14 + muletaAng})`}>
            <path d="M0 0 L0 106" stroke={L} strokeWidth={13} strokeLinecap="round" />
            <path d="M0 0 L0 106" stroke="#c08a55" strokeWidth={6} strokeLinecap="round" />
            <rect x={-20} y={-8} width={40} height={12} rx={6} fill="#c08a55" stroke={L} strokeWidth={3} />
            <rect x={-9} y={44} width={18} height={9} rx={4} fill="#9a6a3e" stroke={L} strokeWidth={2.6} />
            <ellipse cx={0} cy={108} rx={8} ry={5} fill="#5a3923" stroke={L} strokeWidth={2.4} />
          </g>
        </g>
      ) : (
        <Perna x={62} y={-92} ang={-sw} comp={82} larg={16} cor={BODE.pelo} />
      )}
      {/* pescoço + cabeça */}
      <g transform={`rotate(${cab} 70 -150)`}>
        <path d="M46 -152 C58 -172 70 -198 84 -208 L112 -190 C102 -170 92 -150 84 -128 Z" fill={BODE.pelo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M98 -226 C96 -252 80 -268 58 -264" fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" />
        <path d="M98 -226 C96 -252 80 -268 58 -264" fill="none" stroke={BODE.peloS} strokeWidth={8} strokeLinecap="round" />
        <path d="M78 -212 C86 -232 112 -236 126 -222 C136 -210 148 -194 156 -180 C162 -168 156 -154 142 -152 C128 -150 116 -156 108 -164 C92 -170 74 -190 78 -212 Z" fill={BODE.pelo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M86 -222 C78 -250 58 -264 36 -256" fill="none" stroke={L} strokeWidth={16} strokeLinecap="round" />
        <path d="M86 -222 C78 -250 58 -264 36 -256" fill="none" stroke={BODE.chifre} strokeWidth={9} strokeLinecap="round" />
        <Fio d="M78 -238 l8 -4 M66 -250 l6 -6" sw={2.2} op={0.5} cor={L} />
        {/* orelha */}
        <path d="M92 -206 C76 -210 58 -202 50 -188 C64 -182 80 -188 94 -196 Z" fill={BODE.pelo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M86 -202 C74 -202 64 -197 60 -191 C70 -190 80 -193 88 -198 Z" fill={M.rosa} />
        {/* cavanhaque */}
        <path d="M130 -156 C134 -138 128 -122 118 -112 C114 -128 114 -144 118 -158 Z" fill={BODE.peloS} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <ellipse cx={128} cy={-182} rx={8} ry={5} fill={M.rosa} opacity={0.55} />
        <ellipse cx={152} cy={-176} rx={4} ry={3} fill={L} />
        {expr === "tosse" || boca > 0.05 ? (
          <ellipse cx={146} cy={-160} rx={6 + 3 * boca} ry={5 + 6 * boca} fill={M.boca} stroke={L} strokeWidth={3} />
        ) : expr === "triste" || expr === "espanto" ? (
          <Fio d="M138 -158 q7 -5 13 1" sw={3} op={1} cor={L} />
        ) : (
          <Fio d="M138 -162 q7 6 14 -1" sw={3} op={1} cor={L} />
        )}
        <OlhoB x={114} y={-200} expr={exprO} piscar={piscar} olhar={olhar} />
        {expr === "triste" && <Fio d="M104 -214 q10 -6 20 -2" sw={3} op={0.9} cor={L} />}
        {expr === "espanto" && <Fio d="M104 -218 q10 -8 20 -2" sw={3} op={0.9} cor={L} />}
        {expr === "orgulho" && <Fio d="M104 -216 q10 -2 20 2" sw={3} op={0.9} cor={L} />}
        {tapa && (
          <g>
            <path d="M84 -216 L104 -210 M124 -208 L150 -196" stroke={L} strokeWidth={3} />
            <ellipse cx={114} cy={-202} rx={13} ry={12} fill="#2a1b15" stroke={L} strokeWidth={2} />
            <path d="M108 -208 q5 -3 10 0" stroke="#5a4a42" strokeWidth={2} fill="none" />
          </g>
        )}
      </g>
    </g>
  );
};

export const BOI = { pelo: "#c98a5a", peloS: "#b07548", mancha: "#f3e6cf", focinho: "#f0c1a6" };
/** Boi de perfil (olha para a direita), pés na origem, ~300 de altura, ~420 de comprimento. Termômetro na boca, cachecol. */
export const Boi4: React.FC<{ id: string; passo?: number; cab?: number; olhos?: "doente" | "fechado" | "espanto"; boca?: number; termo?: boolean; piscar?: boolean; rabo?: number; cachecol?: number }> = ({
  id, passo = 0, cab = 0, olhos = "doente", boca = 0, termo = true, piscar, rabo = 0, cachecol = 0,
}) => {
  const sw = passo * 12;
  return (
    <g>
      <ellipse cx={0} cy={5} rx={210} ry={14} fill={L} opacity={0.14} />
      <Perna x={-96} y={-120} ang={-sw} comp={108} larg={24} cor={BOI.peloS} casco="#4a3226" />
      <Perna x={112} y={-120} ang={sw} comp={108} larg={24} cor={BOI.peloS} casco="#4a3226" />
      {/* rabo */}
      <g transform={`rotate(${rabo} -196 -226)`}>
        <path d="M-196 -226 C-214 -206 -218 -168 -212 -136" fill="none" stroke={L} strokeWidth={10} strokeLinecap="round" />
        <path d="M-196 -226 C-214 -206 -218 -168 -212 -136" fill="none" stroke={BOI.pelo} strokeWidth={4} strokeLinecap="round" />
        <path d="M-212 -140 C-226 -130 -224 -108 -212 -100 C-200 -108 -198 -130 -212 -140 Z" fill="#5a3923" stroke={L} strokeWidth={3} />
      </g>
      <Forma id={`${id}c`} d="M-150 -254 C-196 -254 -206 -208 -200 -168 C-196 -130 -176 -108 -140 -106 L100 -106 C136 -106 156 -132 156 -172 C156 -224 130 -256 90 -256 Z" fill={BOI.pelo} linha={L} sw={SW} peso={0} pig={false}>
        <path d="M-130 -262 C-80 -246 -64 -200 -96 -176 C-128 -160 -170 -186 -186 -230 Z" fill={BOI.mancha} />
        <path d="M30 -150 C50 -170 90 -166 100 -140 C104 -120 80 -100 50 -104 C30 -110 20 -132 30 -150 Z" fill={BOI.mancha} />
        <Somb d="M-210 -150 C-120 -120 40 -120 160 -150 L160 -90 L-210 -90 Z" op={0.16} />
      </Forma>
      <Perna x={-120} y={-122} ang={sw} comp={110} larg={26} cor={BOI.pelo} casco="#4a3226" />
      <Perna x={88} y={-122} ang={-sw} comp={110} larg={26} cor={BOI.pelo} casco="#4a3226" />
      {/* cabeça */}
      <g transform={`rotate(${cab} 150 -200)`}>
        <path d="M166 -238 C146 -250 122 -248 112 -234 C128 -224 150 -222 166 -226 Z" fill={BOI.pelo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M206 -256 C214 -280 226 -290 240 -290" fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" />
        <path d="M206 -256 C214 -280 226 -290 240 -290" fill="none" stroke="#f3ead6" strokeWidth={8} strokeLinecap="round" />
        <path d="M162 -244 C178 -266 220 -266 234 -242 C244 -222 252 -196 254 -178 C256 -150 238 -134 214 -134 C186 -134 166 -150 160 -178 C156 -200 152 -226 162 -244 Z" fill={BOI.pelo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M178 -252 C172 -276 160 -290 146 -292" fill="none" stroke={L} strokeWidth={16} strokeLinecap="round" />
        <path d="M178 -252 C172 -276 160 -290 146 -292" fill="none" stroke="#f3ead6" strokeWidth={9} strokeLinecap="round" />
        {/* focinho (vermelho de gripe) */}
        <ellipse cx={226} cy={-160} rx={31} ry={25} fill={BOI.focinho} stroke={L} strokeWidth={SW} />
        <ellipse cx={230} cy={-166} rx={20} ry={12} fill="#e47b6b" opacity={0.55} />
        <ellipse cx={218} cy={-164} rx={4.5} ry={5.5} fill={L} /><ellipse cx={238} cy={-164} rx={4.5} ry={5.5} fill={L} />
        {boca > 0.05 ? (
          <ellipse cx={226} cy={-132} rx={12 + 6 * boca} ry={6 + 10 * boca} fill={M.boca} stroke={L} strokeWidth={3} />
        ) : (
          <Fio d="M210 -140 q14 5 28 0" sw={3} op={1} cor={L} />
        )}
        {/* olho doente: pálpebra pesada + olheira */}
        {olhos === "fechado" || piscar ? (
          <Fio d="M190 -212 q10 7 20 0" sw={3.6} op={1} cor={L} />
        ) : olhos === "espanto" ? (
          <g><ellipse cx={200} cy={-212} rx={8} ry={10} fill={L} /><circle cx={198} cy={-216} r={2.4} fill="#fff" /></g>
        ) : (
          <g>
            <ellipse cx={200} cy={-210} rx={7} ry={8.5} fill={L} />
            <circle cx={198} cy={-212} r={2} fill="#fff" />
            <path d="M190 -212 Q200 -224 210 -212 L210 -222 L190 -222 Z" fill={BOI.pelo} />
            <path d="M190 -212 Q200 -217 210 -212" fill="none" stroke={L} strokeWidth={3} strokeLinecap="round" />
            <Fio d="M192 -198 q8 5 16 0" sw={2.4} op={0.5} cor={L} />
          </g>
        )}
        {/* termômetro saindo da boca */}
        {termo && (
          <g transform="translate(244 -142) rotate(-18)">
            <rect x={-4} y={-6} width={78} height={12} rx={6} fill="#f4fbff" stroke={L} strokeWidth={3} />
            <path d="M2 0 L48 0" stroke="#d8402e" strokeWidth={4} strokeLinecap="round" />
            {[20, 32, 44, 56].map((x) => <path key={x} d={`M${x} -6 l0 4`} stroke={L} strokeWidth={1.6} />)}
            <circle cx={0} cy={0} r={7} fill="#d8402e" stroke={L} strokeWidth={2.4} />
          </g>
        )}
      </g>
      {/* cachecol listrado */}
      <g strokeLinejoin="round">
        <path d="M134 -236 C150 -244 166 -240 174 -228 L184 -150 C170 -140 154 -140 144 -148 Z" fill="#c8392b" stroke={L} strokeWidth={SW} />
        <Fio d="M140 -214 L178 -218 M142 -190 L180 -194 M144 -166 L182 -170" sw={6} op={0.9} cor="#fbf3e2" />
        <g transform={`rotate(${cachecol} 160 -150)`}>
          <path d="M152 -152 C146 -130 140 -110 134 -92 L154 -86 C160 -106 166 -128 170 -150 Z" fill="#c8392b" stroke={L} strokeWidth={SW} />
          <Fio d="M146 -126 L164 -122 M140 -106 L158 -102" sw={5} op={0.9} cor="#fbf3e2" />
          <path d="M136 -90 l-3 10 M144 -88 l-2 10 M152 -86 l-1 10" stroke={L} strokeWidth={3} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};

/** Pomba de perfil (olha para a direita), centro do corpo na origem (~100 x 60). */
export const Pomba4: React.FC<{ asa?: number; tapa?: boolean; tonta?: number; a?: number; piscar?: boolean; pes?: boolean }> = ({ asa = 0, tapa, tonta = 0, a = 0, piscar, pes = true }) => (
  <g strokeLinejoin="round">
    {pes && <path d="M-4 22 L-6 34 M8 22 L8 34" stroke="#d8705a" strokeWidth={4} strokeLinecap="round" />}
    <path d="M-34 0 L-60 -10 L-58 12 Z" fill="#ece4d6" stroke={L} strokeWidth={3.4} />
    <path d="M-36 4 C-40 -14 -20 -28 4 -26 C12 -42 34 -46 42 -30 C46 -20 42 -12 34 -8 C40 4 30 22 6 24 C-14 26 -30 18 -36 4 Z" fill="#fbf8f0" stroke={L} strokeWidth={SW} />
    <path d="M42 -32 L56 -26 L42 -22 Z" fill="#e8a04a" stroke={L} strokeWidth={2.6} />
    <ellipse cx={26} cy={-22} rx={6} ry={3.6} fill={M.rosa} opacity={0.6} />
    {tonta > 0.5 ? (
      <path d="M32 -32 m-4 0 a4 4 0 1 1 4 4 a2 2 0 1 1 -2 -2" fill="none" stroke={L} strokeWidth={2.4} />
    ) : piscar ? <Fio d="M27 -32 q4 4 8 0" sw={2.6} op={1} cor={L} /> : (
      <g><circle cx={32} cy={-32} r={4} fill={L} /><circle cx={31} cy={-33.5} r={1.3} fill="#fff" /></g>
    )}
    {tapa && (
      <g>
        <path d="M14 -40 L28 -36 M36 -36 L44 -28" stroke={L} strokeWidth={2.4} />
        <ellipse cx={32} cy={-32} rx={7.5} ry={7} fill="#2a1b15" />
      </g>
    )}
    <g transform={`rotate(${asa} -4 -10)`}>
      <path d="M-4 -10 C-30 -40 -56 -38 -54 -24 C-46 -6 -22 0 -2 -4 Z" fill="#ece4d6" stroke={L} strokeWidth={3.4} />
      <Fio d="M-40 -24 L-16 -10 M-46 -16 L-20 -6" sw={2} op={0.45} cor={L} />
    </g>
    {tonta > 0.01 && (
      <g opacity={Math.min(1, tonta)}>
        {[0, 1, 2].map((i) => {
          const g = a * 7 + (i * Math.PI * 2) / 3;
          const x = 26 + Math.cos(g) * 30, y = -56 + Math.sin(g) * 9;
          return <path key={i} d={`M${x} ${y - 8} L${x + 2.5} ${y - 2.5} L${x + 8} ${y} L${x + 2.5} ${y + 2.5} L${x} ${y + 8} L${x - 2.5} ${y + 2.5} L${x - 8} ${y} L${x - 2.5} ${y - 2.5} Z`} fill="#f3d36a" stroke={L} strokeWidth={2} />;
        })}
      </g>
    )}
  </g>
);

/** Traça (mariposa) cinza que sai do bolso. Centro na origem. */
export const Traca4: React.FC<{ asa: number }> = ({ asa }) => (
  <g strokeLinejoin="round">
    {[-1, 1].map((l) => (
      <path key={l} transform={`scale(${l} ${0.35 + 0.65 * Math.abs(asa)})`} d="M2 0 C14 -22 34 -24 36 -10 C36 2 22 8 2 4 Z" fill="#b9ab92" stroke={L} strokeWidth={2.6} />
    ))}
    <ellipse cx={0} cy={2} rx={5} ry={12} fill="#8d7c66" stroke={L} strokeWidth={2.4} />
    <path d="M-2 -9 q-6 -10 -10 -10 M2 -9 q6 -10 10 -10" stroke={L} strokeWidth={2} fill="none" strokeLinecap="round" />
  </g>
);

// ================================================================== OBJETOS
/** Lixeira de metal com tampa (pés na origem, ~300 de altura). `tampa` 0 = fechada · 1 = aberta pra trás. `eti` = ângulo da etiqueta SOBRA (ou null). */
export const Lixeira4: React.FC<{ id: string; tampa?: number; eti?: number | null; etiK?: number }> = ({ id, tampa = 0, eti = null, etiK = 1 }) => (
  <g strokeLinejoin="round">
    <ellipse cx={4} cy={6} rx={130} ry={14} fill={L} opacity={0.16} />
    <Forma id={`${id}b`} d="M-112 -278 L112 -278 L94 -2 C60 6 -60 6 -94 -2 Z" fill="#a9b6bd" linha={L} sw={SW + 1} peso={0} pig={false}>
      <path d="M40 -290 L120 -290 L100 10 L30 10 Z" fill="#7d8a93" opacity={0.35} />
      <path d="M-80 -290 L-50 -290 L-44 10 L-70 10 Z" fill="#fff" opacity={0.25} />
    </Forma>
    {[-210, -140, -70].map((y) => <Fio key={y} d={`M${-108 + (y + 278) * 0.066} ${y} L${108 - (y + 278) * 0.066} ${y}`} sw={3} op={0.6} cor={L} />)}
    <rect x={-122} y={-292} width={244} height={20} rx={8} fill="#c3ced3" stroke={L} strokeWidth={SW} />
    {/* alças */}
    {[-1, 1].map((l) => <path key={l} d={`M${l * 104} -230 q${l * 26} 0 ${l * 26} 26 q0 18 ${-l * 22} 18`} fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" />)}
    {/* tampa (dobradiça atrás, à esquerda) */}
    <g transform={`rotate(${-tampa * 118} -118 -294)`}>
      <path d="M-128 -292 C-120 -336 120 -336 128 -292 Z" fill="#c3ced3" stroke={L} strokeWidth={SW + 1} />
      <path d="M-20 -322 C-20 -344 20 -344 20 -322" fill="none" stroke={L} strokeWidth={7} strokeLinecap="round" />
      <path d="M-70 -306 C-30 -318 30 -318 70 -306" fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
    </g>
    {/* etiqueta SOBRA pendurada na borda */}
    {eti !== null && (
      <g transform={`translate(10 -270) rotate(${eti}) scale(${etiK})`}>
        <path d="M0 0 L0 30" stroke={L} strokeWidth={3} />
        <path d="M-92 30 L92 26 L96 112 L-90 116 Z" fill="#fbf3e2" stroke={L} strokeWidth={SW} />
        <circle cx={0} cy={40} r={5} fill="none" stroke={L} strokeWidth={2.6} />
        <text x={2} y={100} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill={COR.verm} letterSpacing={3}>SOBRA</text>
      </g>
    )}
  </g>
);

/** Envelope de oferta (cópia local idêntica à da parte 1): branco-creme, coração vermelho, "OFERTA" à mão. Centro na origem (~220 x 140). */
export const EnvelopeOferta4: React.FC<{ aberto?: number; s?: number; brilho?: number }> = ({ aberto = 0, s = 1, brilho = 0 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    {brilho > 0 && <ellipse cx={0} cy={0} rx={160} ry={110} fill="#fff3c4" opacity={0.6 * brilho} filter="url(#bri2)" />}
    {/* aba aberta (atrás) */}
    {aberto > 0.02 && <path d={`M-108 -66 L0 ${-66 - 80 * aberto} L108 -66 Z`} fill="#efe4cc" stroke="#3b2416" strokeWidth={4} />}
    <rect x={-110} y={-68} width={220} height={136} rx={8} fill="#fbf3e2" stroke="#3b2416" strokeWidth={4.5} />
    {aberto <= 0.02 && <path d="M-108 -64 L0 6 L108 -64" fill="none" stroke="#3b2416" strokeWidth={3.4} opacity={0.75} />}
    {aberto > 0.02 && <path d="M-104 -64 L104 -64" stroke="#3b2416" strokeWidth={3} opacity={0.5} />}
    <path d="M-40 -6 C-40 -24 -18 -26 -12 -12 C-6 -26 16 -24 16 -6 C16 10 -4 22 -12 30 C-20 22 -40 10 -40 -6 Z" transform="translate(12 -6) scale(0.9)" fill="#c2513a" stroke="#3b2416" strokeWidth={3.4} />
    <text x={0} y={54} textAnchor="middle" fontFamily={FONTE.mao} fontSize={34} fill="#3b2416">OFERTA</text>
  </g>
);

/** moedinha de troco (centro na origem) */
export const Moeda4: React.FC<{ r?: number; cor?: string; giro?: number }> = ({ r = 14, cor = "#c98a4b", giro = 1 }) => (
  <g>
    <ellipse rx={r * Math.max(0.18, Math.abs(giro))} ry={r} fill={cor} stroke={L} strokeWidth={2.8} />
    {Math.abs(giro) > 0.5 && <ellipse rx={r * 0.55 * Math.abs(giro)} ry={r * 0.55} fill="none" stroke={L} strokeWidth={1.6} opacity={0.5} />}
  </g>
);

/** celular (centro na origem, 170 x 300) com relógio grande na tela. `luz` 0..1 */
export const Celular4: React.FC<{ hora: string; luz?: number; sub?: string; rola?: number }> = ({ hora, luz = 1, sub = "SEG, 22 DEZ", rola }) => (
  <g strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={190} ry={240} fill="#bfe0ff" opacity={0.35 * luz} filter="url(#nev2)" />
    <rect x={-85} y={-150} width={170} height={300} rx={26} fill="#2f2a2e" stroke={L} strokeWidth={5} />
    <rect x={-74} y={-138} width={148} height={276} rx={18} fill="#1c2a4c" />
    <rect x={-74} y={-138} width={148} height={276} rx={18} fill="#7fb4ff" opacity={0.18 * luz} />
    <rect x={-24} y={-132} width={48} height={10} rx={5} fill="#0e1220" />
    <text x={0} y={-36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill="#f6f1e6" opacity={0.5 + 0.5 * luz}>{hora}</text>
    <text x={0} y={-6} textAnchor="middle" fontFamily={FONTE.corrido} fontSize={17} fill="#cfd8ea" opacity={0.85}>{sub}</text>
    {rola === undefined ? (
      <g>
        <rect x={-58} y={40} width={116} height={30} rx={10} fill="#f6f1e6" opacity={0.16} />
        <rect x={-58} y={78} width={116} height={30} rx={10} fill="#f6f1e6" opacity={0.12} />
      </g>
    ) : (
      <g>
        <clipPath id="cel4feed"><rect x={-74} y={14} width={148} height={124} /></clipPath>
        <g clipPath="url(#cel4feed)">
          {Array.from({ length: 6 }, (_, i) => {
            const y = 20 + ((i * 46 - rola) % 276 + 276) % 276;
            return <g key={i}><rect x={-62} y={y} width={36} height={36} rx={8} fill={["#e47b6b", "#7fb4ff", "#f3d36a"][i % 3]} opacity={0.8} /><rect x={-20} y={y + 4} width={78} height={10} rx={5} fill="#f6f1e6" opacity={0.4} /><rect x={-20} y={y + 20} width={52} height={8} rx={4} fill="#f6f1e6" opacity={0.25} /></g>;
          })}
        </g>
      </g>
    )}
  </g>
);

/** "z" que sobem e somem (dormindo). Origem = ponto de saída. */
export const Zzz: React.FC<{ a: number; de: number; s?: number }> = ({ a, de, s = 1 }) => {
  if (a < de) return null;
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const u = ((a - de) * 0.9 + i * 0.33) % 1;
        if (a - de < i * 0.3) return null;
        return (
          <text key={i} x={u * 70 * s + i * 6} y={-u * 130 * s} fontFamily={FONTE.titulo} fontSize={(30 + 26 * u) * s} fill="#fdf3cf" stroke={L} strokeWidth={2.4} opacity={Math.sin(Math.PI * u)} transform={`rotate(${-12 + 18 * u} ${u * 70 * s} ${-u * 130 * s})`}>z</text>
        );
      })}
    </g>
  );
};

/** balão "amém…" com mini cronômetro "5s". Origem = ponta da cauda. `k` entrada 0..1, `sono` 0..1 derruba as letras. */
export const BalaoAmem: React.FC<{ k: number; sono?: number }> = ({ k, sono = 0 }) => (
  <g transform={`scale(${k})`} opacity={Math.min(1, k * 2)} strokeLinejoin="round">
    <path d="M0 0 L26 -46 L58 -40 Z" fill="#fbf3e2" stroke={L} strokeWidth={4} />
    <rect x={10} y={-150} width={250} height={108} rx={50} fill="#fbf3e2" stroke={L} strokeWidth={4.5} />
    <path d="M24 -44 L56 -40" stroke="#fbf3e2" strokeWidth={8} />
    {"amém…".split("").map((c, i) => (
      <text key={i} x={46 + i * 36} y={-78 + sono * (i * 7)} fontFamily={FONTE.mao} fontSize={50} fill={L} transform={`rotate(${sono * i * 9} ${46 + i * 36} ${-90 + sono * i * 7})`}>{c}</text>
    ))}
    <g transform="translate(262 -150)">
      <circle r={32} fill="#fffaf0" stroke={L} strokeWidth={4} />
      <rect x={-7} y={-44} width={14} height={10} rx={3} fill={L} />
      <text x={0} y={10} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={28} fill={COR.verm}>5s</text>
    </g>
  </g>
);

/** relógio do dia em pizza: as fatias coloridas tomam o dia (`ocupa` 0..1 até 0,97) e sobra só uma fatiinha. Centro na origem, raio r. */
export const Relogio4: React.FC<{ r?: number; ocupa: number; fatia?: number; ponteiro: number }> = ({ r = 300, ocupa, fatia = 0, ponteiro }) => {
  const CORES = ["#4f7fb8", "#7a4f8f", "#e08a45", "#7fae6a", "#c8392b", "#4f7fb8", "#e9b949", "#9d82b5"];
  const fim = 0.965;
  const n = CORES.length;
  const pt = (f: number, rr: number): [number, number] => [Math.sin(f * Math.PI * 2) * rr, -Math.cos(f * Math.PI * 2) * rr];
  const setor = (f0: number, f1: number) => {
    const [x0, y0] = pt(f0, r * 0.9), [x1, y1] = pt(f1, r * 0.9);
    return `M0 0 L${x0} ${y0} A${r * 0.9} ${r * 0.9} 0 ${f1 - f0 > 0.5 ? 1 : 0} 1 ${x1} ${y1} Z`;
  };
  const tot = Math.min(fim, ocupa * fim);
  return (
    <g strokeLinejoin="round">
      <circle r={r + 30} fill="#c98a4b" stroke={L} strokeWidth={6} />
      <circle r={r} fill="#fffaf0" stroke={L} strokeWidth={5} />
      {CORES.map((c, i) => {
        const f0 = (i / n) * fim, f1 = Math.min(((i + 1) / n) * fim, tot);
        if (f1 <= f0) return null;
        return <path key={i} d={setor(f0, f1)} fill={c} opacity={0.85} stroke={L} strokeWidth={3} />;
      })}
      {fatia > 0 && (
        <g>
          <path d={setor(fim, 0.9999)} fill="#fff3c4" stroke={COR.verm} strokeWidth={6 + 4 * fatia} transform={`scale(${1 + 0.08 * fatia})`} />
        </g>
      )}
      {Array.from({ length: 12 }, (_, i) => { const [x0, y0] = pt(i / 12, r * 0.92), [x1, y1] = pt(i / 12, r * 0.99); return <path key={i} d={`M${x0} ${y0} L${x1} ${y1}`} stroke={L} strokeWidth={6} strokeLinecap="round" />; })}
      <g transform={`rotate(${ponteiro * 360})`}><path d={`M0 20 L0 ${-r * 0.78}`} stroke={L} strokeWidth={10} strokeLinecap="round" /></g>
      <g transform={`rotate(${ponteiro * 30})`}><path d={`M0 16 L0 ${-r * 0.5}`} stroke={L} strokeWidth={16} strokeLinecap="round" /></g>
      <circle r={16} fill={COR.verm} stroke={L} strokeWidth={4} />
    </g>
  );
};

/** despertador digital (base no centro embaixo, ~170 x 110) */
export const Despertador4: React.FC<{ hora: string; toca?: number; a?: number }> = ({ hora, toca = 0, a = 0 }) => (
  <g strokeLinejoin="round" transform={`rotate(${toca * 5 * Math.sin(a * 70)})`}>
    {toca > 0 && <g stroke={L} strokeWidth={5} strokeLinecap="round" opacity={toca}>{[-1, 1].map((l) => <path key={l} d={`M${l * 100} -90 l${l * 24} -18 M${l * 108} -60 l${l * 30} 0 M${l * 100} -30 l${l * 24} 16`} />)}</g>}
    <path d="M-86 0 L-80 -104 C-78 -114 78 -114 80 -104 L86 0 Z" fill="#e8dcc6" stroke={L} strokeWidth={5} />
    <rect x={-64} y={-90} width={128} height={64} rx={8} fill="#2a1b15" />
    <text x={0} y={-40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill="#ff6b4a">{hora}</text>
    <rect x={-16} y={-122} width={32} height={12} rx={5} fill="#c8392b" stroke={L} strokeWidth={3} />
  </g>
);

/** Bíblia aberta (centro na origem, ~180 x 110), páginas claras; `brilho` 0..1 */
export const BibliaAberta4: React.FC<{ brilho?: number; folha?: number }> = ({ brilho = 0, folha = 0 }) => (
  <g strokeLinejoin="round">
    {brilho > 0 && <ellipse cx={0} cy={-20} rx={150} ry={110} fill="#ffe9a8" opacity={0.7 * brilho} filter="url(#bri2)" />}
    <path d="M-96 -44 L0 -34 L96 -44 L100 46 L0 56 L-100 46 Z" fill="#6e3b22" stroke={L} strokeWidth={4} />
    {[-1, 1].map((l) => (
      <g key={l} transform={`scale(${l} 1)`}>
        <path d="M0 -36 C30 -52 66 -52 90 -42 L90 40 C66 30 30 30 0 46 Z" fill="#fbf6ea" stroke={L} strokeWidth={4} />
        <Fio d="M16 -24 L76 -30 M16 -10 L76 -16 M16 4 L76 -2 M16 18 L62 14" sw={2.2} op={0.4} cor={L} />
      </g>
    ))}
    {folha > 0 && <path d={`M0 -36 C${30 - 60 * folha} -60 ${60 - 120 * folha} -56 ${90 - 180 * folha} -46 L${90 - 180 * folha} 36 C${60 - 120 * folha} 28 ${30 - 60 * folha} 30 0 46 Z`} fill="#fffdf4" stroke={L} strokeWidth={3} />}
    <path d="M2 46 L6 80 L-4 72 L-10 82 L-6 46 Z" fill="#c8392b" stroke={L} strokeWidth={2.4} />
  </g>
);

/** balão de pensamento (origem = bolinha menor); dentro, a fatiinha do relógio e um "?" */
export const BalaoPensa4: React.FC<{ k: number; a: number }> = ({ k, a }) => (
  <g opacity={Math.min(1, k * 2)} transform={`scale(${k})`} strokeLinejoin="round">
    <circle cx={0} cy={0} r={9} fill="#fbf3e2" stroke={L} strokeWidth={3} />
    <circle cx={22} cy={-30} r={15} fill="#fbf3e2" stroke={L} strokeWidth={3.4} />
    <path d="M40 -70 C30 -120 80 -150 120 -136 C140 -176 220 -176 240 -136 C290 -150 320 -100 296 -70 C320 -30 270 6 230 -10 C200 20 130 20 110 -6 C70 10 24 -20 40 -70 Z" fill="#fbf3e2" stroke={L} strokeWidth={4.5} />
    <g transform="translate(130 -76)">
      <circle r={46} fill="#fffaf0" stroke={L} strokeWidth={4} />
      <path d="M0 0 L0 -40 A40 40 0 0 1 12 -38 Z" fill="#fff3c4" stroke={COR.verm} strokeWidth={4} />
      <path d="M0 0 L12 -38 A40 40 0 1 1 0 -40 Z" fill="#7a4f8f" opacity={0.75} />
    </g>
    <text x={226 + 4 * Math.sin(a * 6)} y={-50} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={92} fill={COR.verm}>?</text>
  </g>
);
