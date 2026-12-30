// Ovelha v2 — baseada na ovelha do perfil do canal (mascote): touca creme com faixa marrom, franja de lã em
// lóbulos, orelhas caídas com rosa por dentro, olhos de bolinha, focinho pequeno em "Y", corpo fofo de lã,
// faixa marrom na cintura com as pontas caindo, cascos marrons e cajado.
// Traço limpo e uniforme (marrom-escuro), pouca sombra. Pés na origem (0,0); altura ≈ 300 (troca direta da v1).
import React from "react";
import { Fio, Forma, Pt, Somb, curvaMembro, laPath } from "./base";

export type Expr2 = "feliz" | "ri" | "triste" | "chora" | "surpresa" | "reza" | "firme" | "fala" | "doce" | "medo";

export type Ovelha2Props = {
  id?: string; expr?: Expr2; maoE?: Pt; maoD?: Pt; vira?: number; incl?: number; olhar?: Pt; passo?: number; sentada?: boolean;
  cajado?: boolean; objD?: React.ReactNode; objE?: React.ReactNode; objFrente?: React.ReactNode; objPeito?: React.ReactNode; lagrima?: number; reacao?: boolean; orelha?: number; piscar?: boolean; boca?: number;
  /** sem touca, pano e faixa (roupa de hoje) */ semPano?: boolean; /** desenho preso à cabeça (gira junto com ela): boné, barba, óculos */ objCabeca?: React.ReactNode;
};

/** cores do mascote */
export const M = { linha: "#3b2416", la: "#fff7ea", pano: "#fbeed4", panoS: "#ecd9b4", faixa: "#b47543", faixaS: "#8f5a32", casco: "#8a5631", rosa: "#f2b7a6", boca: "#7a3327" } as const;

const CORPO = laPath(0, -78, 75, 60, 12, 3);
const CORPO_S = laPath(0, -62, 88, 60, 15, 4);
const CABECA = laPath(0, -192, 64, 57, 13, 7, 0.2);

const L = M.linha;
const SW = 4;
const PUNHO = laPath(0, 0, 16, 13, 7, 2);

/** Braço de lã: três tufos em fila do ombro até o punho, com o casco na ponta (gira junto com o braço). */
const ALCANCE = 132;
/** limita a mão ao alcance do braço (mantém a direção) */
const alcanca = (de: Pt, ate: Pt): Pt => {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], d = Math.hypot(dx, dy);
  return d <= ALCANCE ? ate : [de[0] + (dx / d) * ALCANCE, de[1] + (dy / d) * ALCANCE];
};
const BracoLa: React.FC<{ de: Pt; ate: Pt; lado: number }> = ({ de, ate, lado }) => {
  const { c, ang } = curvaMembro(de, ate, 0.16, lado);
  const pt = (t: number): Pt => { const u = 1 - t; return [u * u * de[0] + 2 * u * t * c[0] + t * t * ate[0], u * u * de[1] + 2 * u * t * c[1] + t * t * ate[1]]; };
  const n = Math.max(3, Math.ceil(Math.hypot(ate[0] - de[0], ate[1] - de[1]) / 21) + 1);
  const cs = Array.from({ length: n }, (_, i) => [...pt(0.05 + (0.73 * i) / (n - 1)), 15 - i * (1 / (n - 1))] as [number, number, number]);
  return (
    <g>
      <g fill={L} stroke={L} strokeWidth={SW * 2}>{cs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
      <g fill={M.la}>{cs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
      <g transform={`translate(${ate[0]} ${ate[1]}) rotate(${ang - 90})`}>
        <g transform="translate(0 9)"><Casco r={12.5} /></g>
        <path d={PUNHO} fill={M.la} stroke={L} strokeWidth={SW} strokeLinejoin="round" transform="translate(0 -5)" />
      </g>
    </g>
  );
};

const Casco: React.FC<{ r?: number }> = ({ r = 12 }) => (
  <g>
    <circle r={r} fill={M.casco} stroke={L} strokeWidth={SW} />
    <path d={`M${-r * 0.5} ${-r * 0.35} q${r * 0.4} ${-r * 0.4} ${r * 0.85} ${-r * 0.25}`} stroke="#b98557" strokeWidth={2.4} fill="none" strokeLinecap="round" />
  </g>
);

const Olho: React.FC<{ x: number; y: number; sx?: number; expr: Expr2; olhar: Pt }> = ({ x, y, sx = 1, expr, olhar }) => {
  if (expr === "reza") return <Fio d={`M${x - 9 * sx} ${y - 1} q${9 * sx} 8 ${18 * sx} 0`} sw={4} op={1} cor={L} />;
  if (expr === "ri" || expr === "doce") return <Fio d={`M${x - 9 * sx} ${y + 3} q${9 * sx} -13 ${18 * sx} 0`} sw={4} op={1} cor={L} />;
  const grande = expr === "surpresa" || expr === "medo";
  const ry = grande ? 11.5 : expr === "firme" ? 8 : 9.5, rx = (grande ? 8.6 : 7.6) * sx;
  const [gx, gy] = olhar, molhado = expr === "chora" || expr === "triste" || expr === "medo";
  return (
    <g>
      <ellipse cx={x + gx} cy={y + gy} rx={rx} ry={ry} fill={L} />
      <circle cx={x + gx - 2.4 * sx} cy={y + gy - 3.4} r={molhado ? 3 : 2.2} fill="#fff" />
      {molhado && <circle cx={x + gx + 2.6 * sx} cy={y + gy + 3.6} r={1.7} fill="#fff" opacity={0.9} />}
      {expr === "firme" && <Fio d={`M${x - 10 * sx} ${y - 8} L${x + 10 * sx} ${y - 8}`} sw={3.4} op={1} cor={L} />}
    </g>
  );
};

const Sobrancelha: React.FC<{ x: number; lado: number; expr: Expr2 }> = ({ x, lado, expr }) => {
  if (expr === "feliz" || expr === "doce" || expr === "ri" || expr === "reza" || expr === "fala") return null;
  const fora = x + lado * 9, dentro = x - lado * 8, y = -207;
  const d = expr === "triste" || expr === "chora" || expr === "medo" ? `M${fora} ${y + 3} Q${x} ${y - 2} ${dentro} ${y - 6}`
    : expr === "firme" ? `M${fora} ${y - 4} Q${x} ${y - 1} ${dentro} ${y + 3}`
      : `M${fora} ${y - 3} Q${x} ${y - 9} ${dentro} ${y - 4}`;
  return <Fio d={d} sw={3} op={0.9} cor={L} />;
};

/** Focinho do mascote: narizinho escuro, risco e boca em "w". */
const Focinho: React.FC<{ expr: Expr2 }> = ({ expr }) => {
  const y = -166;
  const boca = () => {
    switch (expr) {
      case "ri": return (
        <g>
          <path d={`M-11 ${y} Q0 ${y + 4} 11 ${y} Q9 ${y + 15} 0 ${y + 15} Q-9 ${y + 15} -11 ${y} Z`} fill={M.boca} stroke={L} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M-6 ${y + 12} Q0 ${y + 6} 6 ${y + 12} Q0 ${y + 15} -6 ${y + 12} Z`} fill="#ee9a8e" />
        </g>
      );
      case "triste": return <Fio d={`M-8 ${y + 4} Q0 ${y - 3} 8 ${y + 4}`} sw={3.2} op={1} cor={L} />;
      case "chora": case "medo": return <path d={`M-8 ${y + 5} Q0 ${y - 5} 8 ${y + 5} Q0 ${y + 10} -8 ${y + 5} Z`} fill={M.boca} stroke={L} strokeWidth={3} strokeLinejoin="round" />;
      case "surpresa": return <ellipse cx={0} cy={y + 4} rx={5} ry={6.5} fill={M.boca} stroke={L} strokeWidth={3} />;
      case "fala": return <path d={`M-8 ${y} Q0 ${y + 3} 8 ${y} Q7 ${y + 10} 0 ${y + 10} Q-7 ${y + 10} -8 ${y} Z`} fill={M.boca} stroke={L} strokeWidth={3} strokeLinejoin="round" />;
      case "firme": return <Fio d={`M-7 ${y + 2} L7 ${y + 2}`} sw={3.2} op={1} cor={L} />;
      case "reza": return <Fio d={`M-6 ${y} Q0 ${y + 5} 6 ${y}`} sw={3.2} op={1} cor={L} />;
      default: return <Fio d={`M-10 ${y - 1} q5 7 10 0 q5 7 10 0`} sw={3.2} op={1} cor={L} />;
    }
  };
  const w = expr === "feliz" || expr === "doce";
  return (
    <g>
      <path d="M-7 -181 C-5 -184 5 -184 7 -181 C6 -176 3 -173 0 -173 C-3 -173 -6 -176 -7 -181 Z" fill={L} stroke={L} strokeWidth={2} strokeLinejoin="round" />
      <Fio d={`M0 -173 L0 ${w ? y - 1 : y - 4}`} sw={3} op={1} cor={L} />
      {boca()}
    </g>
  );
};

export const Cajado2: React.FC<{ x?: number }> = ({ x = 84 }) => {
  const d = `M${x} 2 L${x + 10} -250 C${x + 12} -302 ${x + 66} -302 ${x + 64} -260 C${x + 63} -240 ${x + 46} -236 ${x + 40} -248`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={L} strokeWidth={17} />
      <path d={d} stroke={M.faixa} strokeWidth={9.5} />
      <path d={`M${x + 3} -40 L${x + 7} -150`} stroke="#d49a67" strokeWidth={2.4} opacity={0.9} />
    </g>
  );
};

/** Pergaminho aberto (segurar com as duas mãos: mãos em x ≈ ±46). */
export const Pergaminho2: React.FC<{ w?: number; h?: number }> = ({ w = 92, h = 78 }) => (
  <g>
    <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 + 4} L${w / 2 - 4} ${h / 2} L${-w / 2 + 4} ${h / 2 - 4} Z`} fill="#f4e1b9" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d={`M${-w / 2 + 18} ${-h / 2 + 22} L${w / 2 - 18} ${-h / 2 + 24} M${-w / 2 + 18} ${-h / 2 + 36} L${w / 2 - 20} ${-h / 2 + 38} M${-w / 2 + 18} ${-h / 2 + 50} L${w / 2 - 30} ${-h / 2 + 52}`} stroke={L} strokeWidth={2} opacity={0.4} strokeLinecap="round" />
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${(l * w) / 2} ${-h / 2 - 2}) scale(${l} 1)`}>
        <path d="M-12 8 C-14 -8 8 -12 12 2 C14 12 2 16 -2 8 C-4 2 4 0 5 5" fill="#f4e1b9" stroke={L} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ))}
  </g>
);

/** Lamparina de barro com chama. Base em (0,0). */
export const Lamparina2: React.FC = () => (
  <g>
    <path d="M0 -44 C10 -32 12 -22 0 -18 C-12 -22 -10 -32 0 -44 Z" fill="#f2a83c" stroke={L} strokeWidth={3.2} strokeLinejoin="round" />
    <path d="M0 -34 C4 -28 5 -24 0 -22 C-5 -24 -4 -28 0 -34 Z" fill="#fde7a0" />
    <path d="M-30 -14 C-30 -20 -10 -20 0 -18 C10 -20 22 -20 28 -16 C40 -24 50 -14 40 -6 C34 -2 28 -4 26 -8 C22 0 -22 2 -30 -14 Z" fill={M.faixa} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-20 0 L16 0" stroke={L} strokeWidth={SW} strokeLinecap="round" />
  </g>
);

export const Ovelha2: React.FC<Ovelha2Props> = ({
  id = "o2", expr = "feliz", maoE, maoD, vira = 0, incl = 0, olhar = [0, 0], passo = 0, sentada, cajado, objD, objE, objFrente, objPeito, lagrima = 0, reacao, orelha = 0, piscar, boca, semPano, objCabeca,
}) => {
  // boca (0..1) = sincronia labial: abaixo de 0,35 a boca de "fala" fecha num sorriso
  const exprB: Expr2 = expr === "fala" && boca !== undefined && boca < 0.35 ? "feliz" : expr;
  const oy = sentada ? 18 : 0; // sentada: cabeça e ombros descem
  const omb = (l: number): Pt => [l * 50, -112 + oy];
  const mE: Pt = alcanca(omb(-1), maoE ?? (sentada ? [-60, -84] : [-70, -62])), mD: Pt = alcanca(omb(1), maoD ?? (sentada ? [60, -84] : [70, -62]));
  const dx = vira * 16, dxF = vira * 4;
  const sxE = 1 - 0.26 * Math.max(0, -vira), sxD = 1 - 0.26 * Math.max(0, vira);
  const exE = -25 * (1 - 0.16 * Math.max(0, -vira)), exD = 25 * (1 - 0.16 * Math.max(0, vira));
  const bracos = (
    <g>
      {([[mE, -1], [mD, 1]] as [Pt, number][]).map(([m, l]) => (
        <g key={l}>
          <BracoLa de={omb(l)} ate={m} lado={l} />
        </g>
      ))}
      {objE && <g transform={`translate(${mE[0]} ${mE[1]})`}>{objE}</g>}
      {objD && <g transform={`translate(${mD[0]} ${mD[1]})`}>{objD}</g>}
    </g>
  );
  const bracoNaFrente = mE[1] < -112 + oy || mD[1] < -112 + oy;
  const cai = orelha * 22;
  return (
    <g>
      <ellipse cx={4} cy={3} rx={sentada ? 100 : 82} ry={11} fill={L} opacity={0.14} />
      {cajado && <Cajado2 x={mD[0] - 4} />}
      {/* pés */}
      {!sentada && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 32} -22) rotate(${l * passo * 16}) translate(0 22)`}>
          <path d="M-17 -12 C-17 -24 17 -24 17 -12 C17 0 12 1 0 1 C-12 1 -17 0 -17 -12 Z" fill={M.casco} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M-9 -14 q6 -5 13 -3" stroke="#b98557" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* corpo de lã */}
      <Forma id={`${id}c`} d={sentada ? CORPO_S : CORPO} fill={M.la} linha={L} sw={SW} peso={0} pig={false}>
        <Somb d={sentada ? "M-110 -40 C-50 -18 40 -22 110 -70 L110 10 L-110 10 Z" : "M-90 -46 C-40 -22 30 -26 90 -74 L90 -8 L-90 -8 Z"} op={0.16} />
        <Fio d={sentada ? "M-56 -30 q14 -14 30 -4 M30 -22 q14 -12 28 -2 M-10 -8 q10 -8 22 0" : "M-40 -38 q12 -12 26 -3 M18 -34 q12 -10 24 -2 M-48 -96 q8 -8 18 -2"} sw={2.6} op={0.75} cor={L} />
        {/* faixa da cintura */}
        {!semPano && <path d={sentada ? "M-96 -86 C-40 -70 40 -70 96 -86 L96 -70 C40 -54 -40 -54 -96 -70 Z" : "M-80 -88 C-30 -74 30 -74 80 -88 L80 -73 C30 -59 -30 -59 -80 -73 Z"} fill={M.faixa} stroke={L} strokeWidth={SW} strokeLinejoin="round" />}
      </Forma>
      {/* pontas da faixa caindo */}
      {!semPano && <g transform={`translate(${sentada ? 58 : 40} ${sentada ? -68 : -70})`}>
        <path d="M0 0 L16 -3 L24 44 L8 48 Z" fill={M.faixa} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M-12 2 L4 0 L4 40 L-12 38 Z" fill={M.faixaS} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M-10 -6 C-2 -10 14 -10 20 -6 C22 2 14 8 4 8 C-6 8 -12 2 -10 -6 Z" fill={M.faixa} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      </g>}
      {sentada && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 50} -16)`}>
          <ellipse rx={19} ry={22} fill={M.casco} stroke={L} strokeWidth={SW} />
          <path d="M-9 -10 q7 -6 15 -3" stroke="#b98557" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {objPeito}
      {!bracoNaFrente && bracos}
      {/* cabeça */}
      <g transform={`translate(0 ${oy}) rotate(${incl} 0 -134)`}>
        {/* pano caindo por trás: curto à esquerda, comprido à direita */}
        {!semPano && <><path d="M-58 -232 C-72 -204 -78 -172 -72 -142 C-62 -136 -50 -138 -44 -146 L-40 -230 Z" fill={M.panoS} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M44 -236 C66 -210 78 -168 80 -118 C68 -110 52 -112 44 -122 L36 -230 Z" fill={M.pano} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <Fio d="M58 -206 C66 -176 68 -150 66 -124" sw={2.4} op={0.6} cor={L} /></>}
        {/* orelhas caídas */}
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${dxF * 0.6} 0) scale(${l} 1) rotate(${cai + 9} 52 -214) translate(52 -214) scale(0.86) translate(-52 214)`}>
            <path d="M50 -224 C68 -236 96 -220 104 -190 C108 -172 98 -160 86 -166 C68 -176 54 -196 48 -210 Z" fill={M.la} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M62 -214 C76 -216 92 -202 96 -184 C96 -176 90 -174 86 -178 C76 -186 66 -200 62 -214 Z" fill={M.rosa} />
          </g>
        ))}
        {/* cabeça de lã (o contorno em lóbulos é o rosto) */}
        <g transform={`translate(${dxF} 0)`}>
          <Forma id={`${id}r`} d={CABECA} fill={M.la} linha={L} sw={SW} peso={0} pig={false}>
            <Somb d="M-80 -152 C-40 -138 40 -138 80 -158 L80 -120 L-80 -120 Z" op={0.14} />
          </Forma>
        </g>
        {/* franja */}
        <g transform={`translate(${dx * 0.4} 0)`}>
          <Fio d="M-52 -214 C-50 -206 -40 -204 -34 -210 C-30 -200 -16 -199 -11 -208 C-6 -199 8 -199 12 -208 C17 -199 31 -200 35 -210 C41 -204 51 -206 52 -214" sw={3.4} op={1} cor={L} />
        </g>
        <g transform={`translate(${dx} 0)`}>
          <g opacity={0.5}><ellipse cx={-43} cy={-174} rx={10} ry={6} fill={M.rosa} /><ellipse cx={43} cy={-174} rx={10} ry={6} fill={M.rosa} /></g>
          <Olho x={exE} y={-189} sx={sxE} expr={piscar && expr !== "ri" && expr !== "doce" ? "reza" : expr} olhar={olhar} />
          <Olho x={exD} y={-189} sx={sxD} expr={piscar && expr !== "ri" && expr !== "doce" ? "reza" : expr} olhar={olhar} />
          <Sobrancelha x={exE} lado={-1} expr={expr} /><Sobrancelha x={exD} lado={1} expr={expr} />
          <g transform={`translate(${vira * 6} 0)`}><Focinho expr={exprB} /></g>
          {lagrima > 0 && [exE, exD].map((x, i) => (
            <g key={i} transform={`translate(${x + (i ? 5 : -5)} ${-174 + lagrima * 20})`}>
              <path d="M0 -9 q8 12 0 17 q-8 -5 0 -17 z" fill="#bfdcea" stroke={L} strokeWidth={2.2} strokeLinejoin="round" />
            </g>
          ))}
        </g>
        {/* touca + faixa */}
        {!semPano && <><Forma id={`${id}t`} d="M-64 -222 C-70 -270 -40 -296 0 -296 C40 -296 70 -270 64 -222 C56 -230 48 -226 42 -232 C30 -224 16 -228 8 -234 C-2 -226 -18 -228 -26 -234 C-36 -226 -50 -228 -64 -222 Z" fill={M.pano} linha={L} sw={SW} peso={0} pig={false}>
          <Somb d="M24 -300 C56 -292 76 -266 72 -220 L40 -232 C46 -256 42 -280 24 -300 Z" op={0.2} />
          <Fio d="M34 -290 C40 -284 42 -278 42 -272" sw={2.4} op={0.6} cor={L} />
        </Forma>
        <path d="M-66 -246 C-40 -262 40 -262 66 -246 L65 -230 C40 -246 -40 -246 -65 -230 Z" fill={M.faixa} stroke={L} strokeWidth={SW} strokeLinejoin="round" transform="rotate(-3 0 -240)" /></>}
        {objCabeca}
        {reacao && <Fio d="M98 -276 l18 -14 M82 -298 l7 -22 M110 -250 l22 -4" sw={3.6} op={1} cor={L} />}
      </g>
      {bracoNaFrente && bracos}
      {objFrente}
    </g>
  );
};
