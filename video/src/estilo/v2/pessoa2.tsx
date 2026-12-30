// Pessoa v2 — gente no MESMO traço da ovelha do perfil: linha marrom uniforme, cor chapada, quase sem sombra,
// cabeça grande, olhos de bolinha, bochecha rosada. Barba é UMA forma só (sem bigode por cima).
// Pés na origem (0,0); altura ≈ 372 sem enfeite de cabeça (ovelha ≈ 300).
import React from "react";
import { Fio, Forma, Pt, Somb, laPath, manga } from "./base";
import { Cajado2, M } from "./ovelha2";

const L = M.linha;
const SW = 4;

export type ExprP2 = "calmo" | "sorri" | "triste" | "chora" | "fala" | "clama" | "olhos-fechados" | "espanto" | "firme";
export type Pessoa2Props = {
  id: string; expr?: ExprP2; maoE?: Pt; maoD?: Pt; vira?: number; incl?: number; larg?: number;
  tunica?: string; faixa?: string | null; pele?: string;
  manto?: { tipo: "faixa" | "capa" | "xale"; cor: string; cor2?: string };
  cabelo?: string; cabeloTipo?: "longo" | "curto" | "cacheado" | "nenhum";
  cabeca?: "touca" | "turbante" | "veu" | "coroa" | "nenhum"; cabecaCor?: string; cabecaCor2?: string;
  barba?: "cheia" | "curta" | "longa" | "nenhuma"; barbaCor?: string;
  mulher?: boolean; /** sem a sombra no chão (personagem deitado) */ semSombra?: boolean; aureola?: boolean; asas?: boolean; lagrima?: number; dedoD?: boolean; cajado?: boolean; piscar?: boolean; boca?: number;
  objD?: React.ReactNode; objE?: React.ReactNode;
  /** desenho recortado dentro da túnica (listras, remendos) */
  estampa?: React.ReactNode;
};

export const PELE = { clara: "#f8d3b4", media: "#ecbd96", morena: "#d8a077", escura: "#b27a54" } as const;

const claro = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.3 * ((n >> 16) & 255) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255) > 150;
};

const TUN = "M-28 -244 C-44 -242 -54 -234 -56 -220 C-56 -196 -50 -170 -48 -156 C-56 -108 -68 -62 -74 -28 C-44 -16 44 -16 74 -28 C68 -62 56 -108 48 -156 C50 -170 56 -196 56 -220 C54 -234 44 -242 28 -244 C16 -236 -16 -236 -28 -244 Z";
const ROSTO = "M0 -348 C32 -348 52 -328 52 -298 C52 -268 34 -246 0 -246 C-34 -246 -52 -268 -52 -298 C-52 -328 -32 -348 0 -348 Z";
const BARBA = {
  cheia: "M-53 -302 C-52 -288 -44 -278 -31 -278 C-19 -278 -10 -284 0 -280 C10 -284 19 -278 31 -278 C44 -278 52 -288 53 -302 C59 -268 42 -230 0 -223 C-42 -230 -59 -268 -53 -302 Z",
  curta: "M-53 -300 C-52 -287 -44 -277 -31 -277 C-19 -277 -10 -283 0 -279 C10 -283 19 -277 31 -277 C44 -277 52 -287 53 -300 C57 -272 40 -243 0 -239 C-40 -243 -57 -272 -53 -300 Z",
  longa: "M-53 -302 C-52 -288 -44 -278 -31 -278 C-19 -278 -10 -284 0 -280 C10 -284 19 -278 31 -278 C44 -278 52 -288 53 -302 C61 -262 42 -206 0 -192 C-42 -206 -61 -262 -53 -302 Z",
} as const;
const CACHOS = laPath(0, -343, 60, 27, 11, 5, 0.2);

const OlhoP: React.FC<{ x: number; sx: number; expr: ExprP2; mulher?: boolean }> = ({ x, sx, expr, mulher }) => {
  const y = -298;
  if (expr === "olhos-fechados") return <Fio d={`M${x - 8 * sx} ${y - 1} q${8 * sx} 8 ${16 * sx} 0`} sw={3.6} op={1} cor={L} />;
  if (expr === "sorri") return <Fio d={`M${x - 8 * sx} ${y + 3} q${8 * sx} -12 ${16 * sx} 0`} sw={3.6} op={1} cor={L} />;
  const grande = expr === "espanto" || expr === "clama";
  const ry = grande ? 9.6 : expr === "firme" ? 6.6 : 7.8, rx = (grande ? 7 : 6.2) * sx, molhado = expr === "chora" || expr === "triste";
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={L} />
      <circle cx={x - 2 * sx} cy={y - 2.8} r={molhado ? 2.6 : 2} fill="#fff" />
      {molhado && <circle cx={x + 2.2 * sx} cy={y + 3} r={1.5} fill="#fff" opacity={0.9} />}
      {mulher && <Fio d={`M${x + 6 * sx * Math.sign(x)} ${y - 5} l${5 * Math.sign(x)} -4`} sw={2.6} op={1} cor={L} />}
    </g>
  );
};

const SobrP: React.FC<{ x: number; l: number; expr: ExprP2; cor: string }> = ({ x, l, expr, cor }) => {
  if (expr === "sorri" || expr === "olhos-fechados") return null;
  const fora = x + l * 9, dentro = x - l * 8, y = -314;
  const d = expr === "triste" || expr === "chora" || expr === "clama" ? `M${fora} ${y + 3} Q${x} ${y - 2} ${dentro} ${y - 6}`
    : expr === "firme" ? `M${fora} ${y - 3} Q${x} ${y} ${dentro} ${y + 4}`
      : expr === "espanto" ? `M${fora} ${y - 4} Q${x} ${y - 10} ${dentro} ${y - 5}` : `M${fora} ${y + 1} Q${x} ${y - 4} ${dentro} ${y}`;
  return <Fio d={d} sw={3.2} op={0.95} cor={cor} />;
};

const BocaP: React.FC<{ expr: ExprP2; y: number; cor: string }> = ({ expr, y, cor }) => {
  switch (expr) {
    case "sorri": return <Fio d={`M-10 ${y - 2} q10 10 20 0`} sw={3.2} op={1} cor={cor} />;
    case "triste": case "chora": return <Fio d={`M-8 ${y + 3} q8 -7 16 0`} sw={3.2} op={1} cor={cor} />;
    case "firme": return <Fio d={`M-7 ${y} L7 ${y}`} sw={3.2} op={1} cor={cor} />;
    case "fala": return <path d={`M-8 ${y - 4} q8 3 16 0 q-1 11 -8 11 q-7 0 -8 -11 z`} fill={M.boca} stroke={L} strokeWidth={3} strokeLinejoin="round" />;
    case "clama": case "espanto": return <ellipse cx={0} cy={y + 1} rx={6.5} ry={8} fill={M.boca} stroke={L} strokeWidth={3} />;
    default: return <Fio d={`M-8 ${y - 1} q8 6 16 0`} sw={3.2} op={1} cor={cor} />;
  }
};

export const Pessoa2: React.FC<Pessoa2Props> = ({
  id, expr = "calmo", maoE = [-66, -128], maoD = [66, -128], vira = 0, incl = 0, larg = 1, tunica = "#fffaf0", faixa = M.faixa, pele = PELE.media, manto,
  cabelo = "#6b4329", cabeloTipo = "longo", cabeca = "nenhum", cabecaCor = M.pano, cabecaCor2 = M.faixa, barba = "nenhuma", barbaCor, mulher, semSombra, aureola, asas,
  lagrima = 0, dedoD, cajado, objD, objE, piscar, boca, estampa,
}) => {
  const exprB: ExprP2 = (expr === "fala" || expr === "clama") && boca !== undefined && boca < 0.35 ? "calmo" : expr;
  const exprO: ExprP2 = piscar && expr !== "sorri" ? "olhos-fechados" : expr;
  const bc = barbaCor ?? cabelo;
  const temBarba = !mulher && barba !== "nenhuma";
  const dx = vira * 10, dxF = vira * 3;
  const sxE = 1 - 0.25 * Math.max(0, -vira), sxD = 1 - 0.25 * Math.max(0, vira);
  const exE = -20 * (1 - 0.15 * Math.max(0, -vira)), exD = 20 * (1 - 0.15 * Math.max(0, vira));
  const coberto = cabeca === "veu" || cabeca === "touca" || cabeca === "turbante";
  const braco = (l: number, mao: Pt, dedo?: boolean, obj?: React.ReactNode) => {
    const omb: Pt = [l * 46 * larg, -222];
    const sobe = mao[1] < omb[1] - 10;
    const m = manga(omb, mao, sobe ? 0.16 : 0.1, l, 15, 19);
    return (
      <g>
        <g transform={`translate(${mao[0]} ${mao[1]}) rotate(${m.ang})`}>
          {dedo && <g fill="none" strokeLinecap="round"><path d="M10 -2 L34 -2" stroke={L} strokeWidth={14} /><path d="M10 -2 L34 -2" stroke={pele} strokeWidth={6.4} /></g>}
          <circle cx={9} cy={0} r={13} fill={pele} stroke={L} strokeWidth={SW} />
          <path d={`M6 ${l * -11} q6 ${l * -8} 11 ${l * -1}`} fill={pele} stroke={L} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Forma d={m.d} fill={tunica} linha={L} sw={SW} peso={0} pig={false} />
        {obj && <g transform={`translate(${mao[0]} ${mao[1]})`}>{obj}</g>}
      </g>
    );
  };
  const bracos = <g>{braco(-1, maoE, false, objE)}{braco(1, maoD, dedoD, objD)}</g>;
  const bracoNaFrente = maoE[1] < -214 || maoD[1] < -214;
  const bocaCor = temBarba && !claro(bc) ? "#f6dcbc" : L;
  return (
    <g>
      {!semSombra && <ellipse cx={4} cy={3} rx={96 * larg} ry={12} fill={L} opacity={0.14} />}
      {aureola && (
        <g transform={`rotate(${incl} 0 -246)`}>
          <circle cx={0} cy={-300} r={82} fill="#f8dc8f" stroke="#c99538" strokeWidth={SW} />
          <circle cx={0} cy={-300} r={70} fill="none" stroke="#c99538" strokeWidth={2.6} strokeDasharray="2 10" strokeLinecap="round" />
        </g>
      )}
      {asas && [-1, 1].map((l) => (
        <g key={l} transform={`scale(${l} 1)`}>
          <path d="M30 -226 C66 -306 132 -322 172 -282 C180 -264 174 -252 164 -248 C176 -236 172 -216 158 -212 C166 -198 156 -182 140 -182 C144 -168 128 -156 110 -164 C88 -168 54 -184 30 -200 Z" fill="#fffaf0" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <Fio d="M74 -268 C100 -282 128 -280 148 -264 M70 -238 C96 -246 124 -244 144 -230 M68 -210 C90 -214 112 -210 128 -198" sw={2.6} op={0.55} cor={L} />
        </g>
      ))}
      {cajado && <g transform="scale(1 1.22)"><Cajado2 x={maoD[0] - 2} /></g>}
      {manto?.tipo === "capa" && <g transform={`scale(${larg} 1)`}><path d="M-56 -236 C-80 -180 -92 -100 -96 -26 C-60 -12 60 -12 96 -26 C92 -100 80 -180 56 -236 Z" fill={manto.cor2 ?? manto.cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" /></g>}
      {/* pés (sandália) */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 28} -9)`}>
          <ellipse rx={19} ry={11} fill={pele} stroke={L} strokeWidth={SW} />
          <path d={`M${-l * 6} -10 q${l * 4} 10 ${-l * 2} 20`} stroke={M.casco} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d="M-14 -258 L-15 -234 L15 -234 L14 -258 Z" fill={pele} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      {/* túnica */}
      <g transform={`scale(${larg} 1)`}>
        <Forma id={`${id}tn`} d={TUN} fill={tunica} linha={L} sw={SW} peso={0} pig={false}>
          {estampa}
          <Somb d="M24 -250 C40 -200 44 -170 42 -156 C52 -108 62 -62 66 -20 L100 -20 L100 -250 Z" op={0.13} />
          <Fio d="M-22 -138 C-26 -100 -32 -66 -38 -36 M18 -138 C22 -100 28 -68 34 -34 M-2 -120 C-2 -96 -4 -72 -6 -48" sw={2.6} op={0.4} cor={L} />
          <Fio d="M-22 -240 C-12 -228 12 -228 22 -240" sw={3} op={0.8} cor={L} />
          {manto?.tipo === "faixa" && <path d="M-64 -232 L-26 -250 L66 -150 L54 -112 Z" fill={manto.cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />}
          {manto?.tipo === "faixa" && <Fio d="M-40 -232 L52 -134 M-52 -222 L44 -122" sw={2.4} op={0.35} cor={L} />}
          {faixa && manto?.tipo !== "faixa" && <path d="M-60 -168 C-25 -156 25 -156 60 -168 L60 -151 C26 -139 -26 -139 -60 -151 Z" fill={faixa} stroke={L} strokeWidth={SW} strokeLinejoin="round" />}
        </Forma>
        {manto?.tipo === "faixa" && <path d="M36 -140 L60 -150 L70 -84 L48 -78 Z" fill={manto.cor2 ?? manto.cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />}
        {faixa && manto?.tipo !== "faixa" && (
          <g transform="translate(18 -150)">
            <path d="M2 2 L16 0 L22 40 L8 43 Z" fill={faixa} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M-10 3 L4 2 L4 36 L-10 34 Z" fill={faixa} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M-9 -6 C-2 -10 13 -10 18 -6 C20 2 13 7 4 7 C-5 7 -11 2 -9 -6 Z" fill={faixa} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          </g>
        )}
        {manto?.tipo === "capa" && [-1, 1].map((l) => (
          <g key={l} transform={`scale(${l} 1)`}>
            <path d="M30 -244 C46 -242 56 -234 58 -220 C74 -160 88 -90 94 -26 C84 -18 72 -18 62 -24 C62 -90 56 -160 40 -214 C36 -226 32 -234 30 -244 Z" fill={manto.cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          </g>
        ))}
        {manto?.tipo === "xale" && (
          <g>
            <path d="M-58 -222 C-56 -238 -40 -246 -28 -244 C-10 -230 10 -230 28 -244 C40 -246 56 -238 58 -222 C62 -200 54 -184 36 -176 C12 -198 -12 -198 -36 -176 C-54 -184 -62 -200 -58 -222 Z" fill={manto.cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <Fio d="M-46 -214 C-38 -200 -28 -192 -18 -190 M46 -214 C38 -200 28 -192 18 -190" sw={2.4} op={0.4} cor={L} />
          </g>
        )}
      </g>
      {!bracoNaFrente && bracos}
      {/* cabeça */}
      <g transform={`rotate(${incl} 0 -246)`}>
        {cabeca === "veu" && (
          <g>
            <path d="M-56 -330 C-76 -290 -86 -244 -90 -196 C-72 -184 -50 -190 -38 -212 L38 -212 C50 -190 72 -184 90 -196 C86 -244 76 -290 56 -330 C36 -376 -36 -376 -56 -330 Z" fill={cabecaCor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <Fio d="M-70 -280 C-76 -250 -80 -224 -80 -204 M70 -280 C76 -250 80 -224 80 -204" sw={2.6} op={0.4} cor={L} />
            <path d="M-88 -210 C-70 -198 -50 -204 -38 -224 M38 -224 C50 -204 70 -198 88 -210" stroke={cabecaCor2} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        )}
        {cabeca === "touca" && (
          <g>
            <path d="M-52 -318 C-68 -290 -74 -256 -70 -226 C-60 -220 -46 -222 -40 -232 L-36 -316 Z" fill={M.panoS} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M40 -320 C62 -296 74 -256 76 -210 C64 -202 48 -204 40 -214 L32 -316 Z" fill={cabecaCor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          </g>
        )}
        {!coberto && cabeloTipo === "longo" && (
          <path d={mulher
            ? "M-54 -310 C-70 -270 -76 -218 -68 -174 C-58 -162 -40 -166 -35 -182 C-30 -204 -33 -228 -28 -250 L28 -250 C33 -228 30 -204 35 -182 C40 -166 58 -162 68 -174 C76 -218 70 -270 54 -310 C38 -362 -38 -362 -54 -310 Z"
            : "M-54 -310 C-66 -280 -66 -246 -58 -222 C-50 -214 -36 -216 -30 -228 L30 -228 C36 -216 50 -214 58 -222 C66 -246 66 -280 54 -310 C38 -362 -38 -362 -54 -310 Z"} fill={cabelo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        )}
        {!coberto && mulher && cabeloTipo === "longo" && <Fio d="M-58 -262 C-62 -232 -60 -206 -52 -184 M58 -262 C62 -232 60 -206 52 -184" sw={2.4} op={0.4} cor={claro(cabelo) ? L : "#f6dcbc"} />}
        {!coberto && cabeloTipo !== "longo" && [-1, 1].map((l) => <ellipse key={l} cx={l * 52 + dxF} cy={-296} rx={7} ry={10} fill={pele} stroke={L} strokeWidth={SW} />)}
        <g transform={`translate(${dxF} 0)`}><path d={ROSTO} fill={pele} stroke={L} strokeWidth={SW} strokeLinejoin="round" /></g>
        {temBarba && (
          <g transform={`translate(${dx * 0.5} 0)`}>
            <path d={BARBA[barba as "cheia"]} fill={bc} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <Fio d={barba === "longa" ? "M-22 -244 C-18 -226 -10 -212 -2 -204 M22 -244 C18 -226 10 -212 2 -204" : "M-24 -252 C-20 -242 -14 -236 -8 -233 M24 -252 C20 -242 14 -236 8 -233"} sw={2.4} op={0.45} cor={claro(bc) ? L : "#f6dcbc"} />
          </g>
        )}
        <g transform={`translate(${dx} 0)`}>
          {!temBarba && <g opacity={0.6}><ellipse cx={-34} cy={-281} rx={9} ry={5.5} fill={M.rosa} /><ellipse cx={34} cy={-281} rx={9} ry={5.5} fill={M.rosa} /></g>}
          {temBarba && <g opacity={0.5}><ellipse cx={-36} cy={-288} rx={7} ry={4} fill={M.rosa} /><ellipse cx={36} cy={-288} rx={7} ry={4} fill={M.rosa} /></g>}
          <OlhoP x={exE} sx={sxE} expr={exprO} mulher={mulher} /><OlhoP x={exD} sx={sxD} expr={exprO} mulher={mulher} />
          <SobrP x={exE} l={-1} expr={expr} cor={L} /><SobrP x={exD} l={1} expr={expr} cor={L} />
          <g transform={`translate(${vira * 4} 0)`}>
            <Fio d="M-4 -289 q4 5 8 0" sw={3} op={0.9} cor={L} />
            <BocaP expr={exprB} y={temBarba ? -264 : -270} cor={bocaCor} />
          </g>
          {lagrima > 0 && [exE - 4, exD + 4].map((x, i) => (
            <path key={i} transform={`translate(${x} ${-284 + lagrima * 18})`} d="M0 -8 q7 11 0 16 q-7 -5 0 -16 z" fill="#bfdcea" stroke={L} strokeWidth={2.2} strokeLinejoin="round" />
          ))}
        </g>
        {/* cabelo da frente / enfeite de cabeça */}
        {!coberto && cabeloTipo === "longo" && (
          <g>
            <path d="M-54 -296 C-62 -342 -32 -362 0 -362 C32 -362 62 -342 54 -296 C48 -320 28 -336 2 -340 C-26 -336 -48 -320 -54 -296 Z" fill={cabelo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <Fio d="M2 -360 C0 -352 0 -346 2 -340" sw={2.4} op={0.5} cor={L} />
          </g>
        )}
        {!coberto && cabeloTipo === "curto" && <path d="M-54 -300 C-62 -344 -32 -362 0 -362 C32 -362 62 -344 54 -300 C48 -320 32 -330 12 -332 C-14 -334 -42 -324 -54 -300 Z" fill={cabelo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />}
        {!coberto && cabeloTipo === "cacheado" && <path d={CACHOS} fill={cabelo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />}
        {cabeca === "veu" && (
          <g>
            <path d="M-46 -312 C-34 -338 34 -338 46 -312 C28 -326 -28 -326 -46 -312 Z" fill={cabelo} stroke={L} strokeWidth={3} strokeLinejoin="round" />
            <path d="M-55 -298 C-64 -350 -34 -374 0 -374 C34 -374 64 -350 55 -298 C48 -326 26 -340 0 -341 C-26 -340 -48 -326 -55 -298 Z" fill={cabecaCor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          </g>
        )}
        {cabeca === "touca" && (
          <g>
            <path d="M-58 -310 C-64 -352 -36 -374 0 -374 C36 -374 64 -352 58 -310 C40 -326 -40 -326 -58 -310 Z" fill={cabecaCor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M-60 -328 C-36 -344 36 -344 60 -328 L59 -311 C36 -327 -36 -327 -59 -311 Z" fill={cabecaCor2} stroke={L} strokeWidth={SW} strokeLinejoin="round" transform="rotate(-3 0 -322)" />
          </g>
        )}
        {cabeca === "turbante" && (
          <g>
            <path d="M52 -324 C66 -314 70 -292 66 -270 C60 -266 52 -270 52 -280 Z" fill={cabecaCor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M-58 -312 C-72 -356 -38 -384 0 -384 C38 -384 72 -356 58 -312 C40 -328 -40 -328 -58 -312 Z" fill={cabecaCor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <Fio d="M-60 -332 C-30 -354 20 -358 60 -342 M-56 -350 C-28 -370 14 -374 50 -362" sw={3} op={0.6} cor={L} />
          </g>
        )}
        {cabeca === "coroa" && (
          <g>
            <path d="M-34 -350 L-40 -388 L-22 -372 L-11 -396 L0 -374 L11 -396 L22 -372 L40 -388 L34 -350 C16 -357 -16 -357 -34 -350 Z" fill="#edbd4f" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <circle cx={0} cy={-362} r={4.5} fill="#b8432e" stroke={L} strokeWidth={2} /><circle cx={-19} cy={-360} r={3.4} fill="#4f7397" stroke={L} strokeWidth={2} /><circle cx={19} cy={-360} r={3.4} fill="#4f7397" stroke={L} strokeWidth={2} />
          </g>
        )}
      </g>
      {bracoNaFrente && bracos}
    </g>
  );
};

/* ---------- objetos de mão (origem = ponto da mão) ---------- */
export const Tabuas2: React.FC = () => (
  <g transform="translate(0 -30)">
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${l * 21} 0) rotate(${l * 4})`}>
        <path d="M-19 34 L-19 -20 C-19 -44 19 -44 19 -20 L19 34 Z" fill="#d8cdb8" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M-10 -16 L10 -16 M-10 -4 L10 -4 M-10 8 L10 8 M-10 20 L6 20" stroke={L} strokeWidth={2.6} strokeLinecap="round" opacity={0.55} />
      </g>
    ))}
  </g>
);
export const Harpa2: React.FC = () => (
  <g transform="translate(6 -34)">
    <path d="M-22 40 C-36 6 -30 -30 -6 -46 C12 -52 30 -40 30 -22 C24 -30 12 -34 2 -28 C-10 -12 -10 16 -4 40 Z" fill="#c98a4b" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-4 40 L26 34 L30 -22" fill="none" stroke={L} strokeWidth={SW} strokeLinejoin="round" strokeLinecap="round" />
    <path d="M2 -24 L4 38 M10 -28 L12 36 M18 -28 L19 35" stroke={L} strokeWidth={2} opacity={0.7} />
  </g>
);
export const Peixe2: React.FC<{ cor?: string }> = ({ cor = "#9fbccb" }) => (
  <g transform="translate(0 26) rotate(90)">
    <path d="M-30 0 C-16 -16 12 -16 24 -2 L40 -14 L38 14 L24 2 C12 16 -16 16 -30 0 Z" fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <circle cx={-18} cy={-3} r={2.6} fill={L} /><Fio d="M-6 -8 q6 8 0 16 M6 -8 q6 8 0 16" sw={2.2} op={0.5} cor={L} />
  </g>
);
export const Pao2: React.FC = () => (
  <g transform="translate(0 -12)">
    <path d="M-26 6 C-28 -14 28 -14 26 6 C24 16 -24 16 -26 6 Z" fill="#dba460" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <Fio d="M-12 -6 l6 8 M0 -8 l6 8 M12 -6 l6 8" sw={2.4} op={0.6} cor={L} />
  </g>
);

/* ---------- elenco pronto ---------- */
type Pre = Omit<Pessoa2Props, "id">;
export const JESUS2: Pre = { tunica: "#fffaf0", manto: { tipo: "faixa", cor: "#c2513a", cor2: "#a9412e" }, aureola: true, barba: "cheia", cabeloTipo: "longo", cabelo: "#7a4a2b" };
export const MARIA2: Pre = { mulher: true, tunica: "#7fa3c4", faixa: "#f0c768", cabeca: "veu", cabecaCor: "#fdf6e6", cabecaCor2: "#5f86ad", cabelo: "#6b4329", pele: PELE.clara };
export const MARTA2: Pre = { mulher: true, tunica: "#cf7f66", faixa: "#8a5631", cabeca: "veu", cabecaCor: "#f3e6c8", cabecaCor2: "#b8432e", cabelo: "#4a2f1e" };
export const ANA2: Pre = { mulher: true, tunica: "#9d82b5", faixa: "#f0c768", cabeca: "veu", cabecaCor: "#fbf2de", cabecaCor2: "#7d5f96", cabelo: "#3f2718" };
export const ESTER2: Pre = { mulher: true, tunica: "#8f6bb0", faixa: "#edbd4f", cabeca: "coroa", cabeloTipo: "longo", cabelo: "#3a2418", manto: { tipo: "xale", cor: "#f0c768" }, pele: PELE.morena };
export const PEDRO2: Pre = { tunica: "#8fb0a6", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#5a3923", barba: "curta", larg: 1.08, pele: PELE.morena };
export const MOISES2: Pre = { tunica: "#c96a52", faixa: "#8a5631", manto: { tipo: "capa", cor: "#a58563", cor2: "#8a6c4d" }, cabeloTipo: "longo", cabelo: "#f3ede0", barba: "longa" };
export const ABRAAO2: Pre = { tunica: "#d9bd8a", faixa: "#8a5631", manto: { tipo: "capa", cor: "#8d6a4a", cor2: "#775638" }, cabeca: "touca", barba: "longa", barbaCor: "#e3ddd0", pele: PELE.morena };
export const DAVI2: Pre = { tunica: "#e6c06a", faixa: "#8a5631", cabeloTipo: "cacheado", cabelo: "#a35c30", barba: "nenhuma", pele: PELE.clara };
export const PROFETA2: Pre = { tunica: "#9fb681", faixa: "#775638", manto: { tipo: "capa", cor: "#8d6a4a", cor2: "#775638" }, cabeca: "turbante", cabecaCor: "#f3e6c8", barba: "cheia", barbaCor: "#3a2a22", pele: PELE.escura };
export const REI2: Pre = { tunica: "#8f6bb0", faixa: "#edbd4f", manto: { tipo: "capa", cor: "#b8432e", cor2: "#9a3626" }, cabeca: "coroa", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "cheia", larg: 1.06 };
export const ANJO2: Pre = { tunica: "#fffaf0", faixa: "#edbd4f", cabeloTipo: "cacheado", cabelo: "#f0c768", barba: "nenhuma", asas: true, aureola: true, pele: PELE.clara };
export const CRIANCA2: Pre = { tunica: "#f0a868", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "nenhuma" };
