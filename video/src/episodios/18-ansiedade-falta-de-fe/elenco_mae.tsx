// Ep. 18 — MÃE OVELHA (item 1: chora no banheiro com a torneira aberta). Mesma construção da Ovelha2 (código copiado de
// src/estilo/v2/ovelha2.tsx para trocar a touca por LENÇO amarrado e a faixa por AVENTAL), adulta (escala 1,06), com cílios.
// Pés na origem; mesmas coordenadas da Ovelha2 antes da escala (cabeça (0,−192), olhos y −189, ombros (±50,−112)).
import React from "react";
import { Fio, Forma, laPath, Pt, Somb, curvaMembro } from "../../estilo/v2/base";
import { Expr2, M } from "../../estilo/v2/ovelha2";
import { L, SW, st } from "./elenco_util";

export const COR_MAE = { lenco: "#d9826a", lencoS: "#b9644f", bolinha: "#fff1df", avental: "#8fb3c9", aventalS: "#6f93ab", debrum: "#fff6e8", la: "#fff5ea" } as const;
export const ESCALA_MAE = 1.06;
export type PoseMae = "pe" | "abraca" | "sentada";
export type OvelhaMaeProps = {
  id: string; expr?: Expr2; pose?: PoseMae; maoE?: Pt; maoD?: Pt; vira?: number; incl?: number; olhar?: Pt; piscar?: boolean;
  lagrima?: number; orelha?: number; boca?: number; reacao?: boolean; objD?: React.ReactNode; objE?: React.ReactNode;
  /** 0..1: soluço (sacode os ombros/cabeça) */
  soluco?: number;
};

const CORPO = laPath(0, -78, 75, 60, 12, 3);
const CORPO_S = laPath(0, -62, 88, 60, 15, 4);
const CABECA = laPath(0, -192, 64, 57, 13, 7, 0.2);
const PUNHO = laPath(0, 0, 16, 13, 7, 2);
const JOELHO = (l: number) => laPath(l * 30, -84, 31, 34, 9, 40 + l, 0.25);
const ALCANCE = 132;
const alcanca = (de: Pt, ate: Pt): Pt => {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], d = Math.hypot(dx, dy);
  return d <= ALCANCE ? ate : [de[0] + (dx / d) * ALCANCE, de[1] + (dy / d) * ALCANCE];
};

const Casco: React.FC<{ r?: number }> = ({ r = 12 }) => (
  <g>
    <circle r={r} fill={M.casco} stroke={L} strokeWidth={SW} />
    <path d={`M${-r * 0.5} ${-r * 0.35} q${r * 0.4} ${-r * 0.4} ${r * 0.85} ${-r * 0.25}`} stroke="#b98557" strokeWidth={2.4} fill="none" strokeLinecap="round" />
  </g>
);
const BracoLa: React.FC<{ de: Pt; ate: Pt; lado: number }> = ({ de, ate, lado }) => {
  const { c, ang } = curvaMembro(de, ate, 0.16, lado);
  const pt = (t: number): Pt => { const u = 1 - t; return [u * u * de[0] + 2 * u * t * c[0] + t * t * ate[0], u * u * de[1] + 2 * u * t * c[1] + t * t * ate[1]]; };
  const n = Math.max(3, Math.ceil(Math.hypot(ate[0] - de[0], ate[1] - de[1]) / 21) + 1);
  const cs = Array.from({ length: n }, (_, i) => [...pt(0.05 + (0.73 * i) / (n - 1)), 15 - i * (1 / (n - 1))] as [number, number, number]);
  return (
    <g>
      <g fill={L} stroke={L} strokeWidth={SW * 2}>{cs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
      <g fill={COR_MAE.la}>{cs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
      <g transform={`translate(${ate[0]} ${ate[1]}) rotate(${ang - 90})`}>
        <g transform="translate(0 9)"><Casco r={12.5} /></g>
        <path d={PUNHO} fill={COR_MAE.la} stroke={L} strokeWidth={SW} strokeLinejoin="round" transform="translate(0 -5)" />
      </g>
    </g>
  );
};

const Olho: React.FC<{ x: number; y: number; sx?: number; expr: Expr2; olhar: Pt; lado: number }> = ({ x, y, sx = 1, expr, olhar, lado }) => {
  const cil = (fech: boolean) => <Fio d={fech ? `M${x + lado * 9} ${y + 1} l${lado * 6} -3 M${x + lado * 7} ${y + 4} l${lado * 6} 2` : `M${x + lado * 4} ${y - 9} l${lado * 2} -6 M${x + lado * 8} ${y - 6} l${lado * 5} -5`} sw={2.6} op={1} cor={L} />;
  if (expr === "reza") return <g><Fio d={`M${x - 9 * sx} ${y - 1} q${9 * sx} 8 ${18 * sx} 0`} sw={4} op={1} cor={L} />{cil(true)}</g>;
  if (expr === "ri" || expr === "doce") return <g><Fio d={`M${x - 9 * sx} ${y + 3} q${9 * sx} -13 ${18 * sx} 0`} sw={4} op={1} cor={L} />{cil(true)}</g>;
  const grande = expr === "surpresa" || expr === "medo";
  const ry = grande ? 11.5 : expr === "firme" ? 8 : 9.5, rx = (grande ? 8.6 : 7.8) * sx;
  const [gx, gy] = olhar, molhado = expr === "chora" || expr === "triste" || expr === "medo";
  return (
    <g>
      <ellipse cx={x + gx} cy={y + gy} rx={rx} ry={ry} fill={L} />
      <circle cx={x + gx - 2.4 * sx} cy={y + gy - 3.4} r={molhado ? 3 : 2.2} fill="#fff" />
      {molhado && <circle cx={x + gx + 2.6 * sx} cy={y + gy + 3.6} r={1.7} fill="#fff" opacity={0.9} />}
      {cil(false)}
    </g>
  );
};
const Sobrancelha: React.FC<{ x: number; lado: number; expr: Expr2 }> = ({ x, lado, expr }) => {
  if (expr === "feliz" || expr === "doce" || expr === "ri" || expr === "fala") return null;
  const fora = x + lado * 9, dentro = x - lado * 8, y = -207;
  const d = expr === "triste" || expr === "chora" || expr === "medo" || expr === "reza" ? `M${fora} ${y + 3} Q${x} ${y - 2} ${dentro} ${y - 6}`
    : expr === "firme" ? `M${fora} ${y - 4} Q${x} ${y - 1} ${dentro} ${y + 3}` : `M${fora} ${y - 3} Q${x} ${y - 9} ${dentro} ${y - 4}`;
  return <Fio d={d} sw={3} op={0.9} cor={L} />;
};
const Focinho: React.FC<{ expr: Expr2; boca?: number }> = ({ expr, boca }) => {
  const y = -166;
  const corpo = () => {
    if (boca !== undefined && boca > 0.15) {
      const h = 3 + 12 * boca;
      return <path d={`M-8 ${y} Q0 ${y + 3} 8 ${y} Q7 ${y + h} 0 ${y + h} Q-7 ${y + h} -8 ${y} Z`} fill={M.boca} stroke={L} strokeWidth={3} strokeLinejoin="round" />;
    }
    switch (expr) {
      case "ri": return <path d={`M-11 ${y} Q0 ${y + 4} 11 ${y} Q9 ${y + 15} 0 ${y + 15} Q-9 ${y + 15} -11 ${y} Z`} fill={M.boca} stroke={L} strokeWidth={3} strokeLinejoin="round" />;
      case "triste": return <Fio d={`M-8 ${y + 4} Q0 ${y - 3} 8 ${y + 4}`} sw={3.2} op={1} cor={L} />;
      case "chora": case "medo": return <path d={`M-8 ${y + 5} Q-4 ${y - 4} 0 ${y + 1} Q4 ${y - 4} 8 ${y + 5} Q0 ${y + 10} -8 ${y + 5} Z`} fill={M.boca} stroke={L} strokeWidth={3} strokeLinejoin="round" />;
      case "surpresa": return <ellipse cx={0} cy={y + 4} rx={5} ry={6.5} fill={M.boca} stroke={L} strokeWidth={3} />;
      case "fala": return <path d={`M-8 ${y} Q0 ${y + 3} 8 ${y} Q7 ${y + 10} 0 ${y + 10} Q-7 ${y + 10} -8 ${y} Z`} fill={M.boca} stroke={L} strokeWidth={3} strokeLinejoin="round" />;
      case "firme": return <Fio d={`M-7 ${y + 2} L7 ${y + 2}`} sw={3.2} op={1} cor={L} />;
      case "reza": return <Fio d={`M-6 ${y + 1} Q0 ${y + 5} 6 ${y + 1}`} sw={3.2} op={1} cor={L} />;
      default: return <Fio d={`M-10 ${y - 1} q5 7 10 0 q5 7 10 0`} sw={3.2} op={1} cor={L} />;
    }
  };
  const w = expr === "feliz" || expr === "doce";
  return (
    <g>
      <path d="M-7 -181 C-5 -184 5 -184 7 -181 C6 -176 3 -173 0 -173 C-3 -173 -6 -176 -7 -181 Z" fill={L} stroke={L} strokeWidth={2} strokeLinejoin="round" />
      <Fio d={`M0 -173 L0 ${w ? y - 1 : y - 4}`} sw={3} op={1} cor={L} />
      {corpo()}
    </g>
  );
};

/** lenço amarrado (no lugar da touca): domo de pano com bolinhas, barra dobrada na testa e nó com 2 pontas no alto à direita */
const Lenco: React.FC<{ id: string }> = ({ id }) => {
  const C = COR_MAE;
  const domo = "M-66 -220 C-72 -268 -40 -292 0 -292 C40 -292 72 -268 66 -220 C56 -228 46 -224 40 -230 C28 -222 14 -226 6 -232 C-4 -224 -20 -226 -28 -232 C-38 -224 -52 -226 -66 -220 Z";
  return (
    <g>
      <Forma id={`${id}lc`} d={domo} fill={C.lenco} linha={L} sw={SW} peso={0} pig={false}>
        <Somb d="M24 -300 C56 -292 76 -266 72 -220 L40 -232 C46 -256 42 -280 24 -300 Z" op={0.22} />
        {[[-40, -262], [-12, -278], [18, -270], [44, -252], [-30, -238], [2, -250], [30, -236], [-52, -244]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.6} fill={C.bolinha} />)}
      </Forma>
      <path d="M-68 -236 C-40 -252 40 -252 68 -236 L66 -220 C40 -236 -40 -236 -66 -220 Z" fill={C.lencoS} {...st()} transform="rotate(-3 0 -232)" />
      {/* nó com as duas pontas */}
      <g transform="translate(48 -274) rotate(18)">
        <path d="M2 -4 C14 -30 40 -34 46 -20 C40 -8 22 -2 4 4 Z" fill={C.lenco} {...st()} />
        <path d="M2 2 C20 4 38 18 34 32 C20 34 6 20 -2 8 Z" fill={C.lencoS} {...st()} />
        <circle cx={26} cy={-20} r={3.6} fill={C.bolinha} />
        <ellipse cx={0} cy={0} rx={12} ry={10} fill={C.lenco} {...st()} />
      </g>
    </g>
  );
};

/** Avental por cima da lã (peito + saia, alças e laço nas costas) */
const Avental: React.FC<{ sentada?: boolean }> = ({ sentada }) => {
  const C = COR_MAE, oy = sentada ? 18 : 0;
  return (
    <g transform={`translate(0 ${oy})`}>
      <path d="M-30 -132 L-44 -112 M30 -132 L44 -112" stroke={L} strokeWidth={12} strokeLinecap="round" />
      <path d="M-30 -132 L-44 -112 M30 -132 L44 -112" stroke={C.avental} strokeWidth={6} strokeLinecap="round" />
      <path d="M-32 -132 C-20 -128 20 -128 32 -132 L36 -90 L-36 -90 Z" fill={C.avental} {...st()} />
      <path d={sentada ? "M-58 -90 L58 -90 C66 -70 70 -54 70 -44 C30 -36 -30 -36 -70 -44 C-70 -54 -66 -70 -58 -90 Z" : "M-54 -90 L54 -90 C60 -66 64 -46 66 -28 C30 -20 -30 -20 -66 -28 C-64 -46 -60 -66 -54 -90 Z"} fill={C.avental} {...st()} />
      <path d={sentada ? "M-66 -50 C-30 -42 30 -42 66 -50" : "M-64 -36 C-30 -28 30 -28 64 -36"} stroke={C.debrum} strokeWidth={5} fill="none" strokeDasharray="2 9" strokeLinecap="round" />
      <path d="M-58 -94 C-20 -88 20 -88 58 -94 L58 -84 C20 -78 -20 -78 -58 -84 Z" fill={C.aventalS} {...st()} />
      {/* bolso com coraçãozinho */}
      <path d={`M-22 ${sentada ? -72 : -68} L22 ${sentada ? -72 : -68} L20 ${sentada ? -52 : -46} C8 ${sentada ? -48 : -42} -8 ${sentada ? -48 : -42} -20 ${sentada ? -52 : -46} Z`} fill={C.aventalS} {...st(3)} />
      <path d={`M0 ${sentada ? -56 : -52} c-8 -6 -6 -12 0 -9 c6 -3 8 3 0 9 z`} fill="#e98b7c" {...st(2)} />
      <Fio d="M-40 -66 q-4 20 -10 34 M40 -66 q4 18 8 32" sw={2.4} op={0.35} cor={L} />
    </g>
  );
};

/**
 * OvelhaMae. pose: "pe" (em pé) · "abraca" (sentada no chão abraçando os joelhos — chorando encostada na porta) ·
 * "sentada" (sentada no chão, pernas pra frente, mãos livres — p/ olhar pra cima aliviada).
 * `soluco` 0..1 sacode cabeça/ombros (use com `a` fora: soluco = 0.5+0.5·sin(a·9)).
 */
export const OvelhaMae: React.FC<OvelhaMaeProps> = ({
  id, expr = "feliz", pose = "pe", maoE, maoD, vira = 0, incl = 0, olhar = [0, 0], piscar, lagrima = 0, orelha, boca, reacao, objD, objE, soluco = 0,
}) => {
  const sentada = pose !== "pe", abraca = pose === "abraca";
  const sob = soluco * 4;
  const oy = (sentada ? 18 : 0) + (abraca ? 10 : 0) + sob * 0.6;
  const omb = (l: number): Pt => [l * 50, -112 + oy];
  const padrao = (l: number): Pt => (abraca ? [l * 18, -60] : sentada ? [l * 64, -60] : [l * 70, -62]);
  const mE = alcanca(omb(-1), maoE ?? padrao(-1)), mD = alcanca(omb(1), maoD ?? padrao(1));
  const exE = -25 * (1 - 0.16 * Math.max(0, -vira)), exD = 25 * (1 - 0.16 * Math.max(0, vira));
  const sxE = 1 - 0.26 * Math.max(0, -vira), sxD = 1 - 0.26 * Math.max(0, vira);
  const dx = vira * 16, dxF = vira * 4;
  const cai = (orelha ?? (expr === "triste" || expr === "chora" ? 0.6 : 0)) * 22;
  const exO: Expr2 = piscar && expr !== "ri" && expr !== "doce" ? "reza" : expr;
  const bracos = (
    <g>
      <BracoLa de={omb(-1)} ate={mE} lado={-1} />
      <BracoLa de={omb(1)} ate={mD} lado={1} />
      {objE && <g transform={`translate(${mE[0]} ${mE[1]})`}>{objE}</g>}
      {objD && <g transform={`translate(${mD[0]} ${mD[1]})`}>{objD}</g>}
    </g>
  );
  const bracoNaFrente = mE[1] < -112 + oy || mD[1] < -112 + oy;
  return (
    <g transform={`scale(${ESCALA_MAE})`}>
      <ellipse cx={4} cy={3} rx={sentada ? 104 : 84} ry={11} fill={L} opacity={0.14} />
      {!sentada && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 32} 0)`}>
          <path d="M-17 -12 C-17 -24 17 -24 17 -12 C17 0 12 1 0 1 C-12 1 -17 0 -17 -12 Z" fill={M.casco} {...st()} />
          <path d="M-9 -14 q6 -5 13 -3" stroke="#b98557" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <Forma id={`${id}c`} d={sentada ? CORPO_S : CORPO} fill={COR_MAE.la} linha={L} sw={SW} peso={0} pig={false}>
        <Somb d={sentada ? "M-110 -40 C-50 -18 40 -22 110 -70 L110 10 L-110 10 Z" : "M-90 -46 C-40 -22 30 -26 90 -74 L90 -8 L-90 -8 Z"} op={0.16} />
      </Forma>
      <Avental sentada={sentada} />
      {/* laço do avental caindo do lado */}
      <g transform={`translate(${sentada ? 74 : 60} ${sentada ? -68 : -84})`}>
        <path d="M0 0 C10 -12 26 -10 24 2 C20 10 8 8 0 0 Z M0 0 C-4 14 2 30 10 36 M0 0 C8 12 18 24 28 26" fill={COR_MAE.avental} {...st(3)} />
      </g>
      {sentada && !abraca && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 50} -16)`}><ellipse rx={19} ry={22} fill={M.casco} {...st()} /><path d="M-9 -10 q7 -6 15 -3" stroke="#b98557" strokeWidth={2.6} fill="none" strokeLinecap="round" /></g>
      ))}
      {abraca && (
        <g>
          {[-1, 1].map((l) => <g key={`p${l}`} transform={`translate(${l * 34} -14)`}><ellipse rx={18} ry={14} fill={M.casco} {...st()} /><path d="M-8 -6 q6 -5 13 -3" stroke="#b98557" strokeWidth={2.4} fill="none" strokeLinecap="round" /></g>)}
          {[-1, 1].map((l) => <path key={l} d={JOELHO(l)} fill={COR_MAE.la} {...st()} />)}
          <Fio d="M-40 -100 q10 -10 22 -2 M18 -104 q10 -8 22 0" sw={2.4} op={0.5} cor={L} />
        </g>
      )}
      {!bracoNaFrente && bracos}
      <g transform={`translate(0 ${oy}) rotate(${incl + sob * 0.8} 0 -134)`}>
        {/* lenço caindo atrás (curto) */}
        <path d="M-56 -230 C-68 -206 -72 -180 -68 -160 C-60 -156 -50 -158 -46 -164 L-42 -228 Z" fill={COR_MAE.lencoS} {...st()} />
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${dxF * 0.6} 0) scale(${l} 1) rotate(${cai + 9} 52 -214) translate(52 -214) scale(0.86) translate(-52 214)`}>
            <path d="M50 -224 C68 -236 96 -220 104 -190 C108 -172 98 -160 86 -166 C68 -176 54 -196 48 -210 Z" fill={COR_MAE.la} {...st()} />
            <path d="M62 -214 C76 -216 92 -202 96 -184 C96 -176 90 -174 86 -178 C76 -186 66 -200 62 -214 Z" fill={M.rosa} />
          </g>
        ))}
        <g transform={`translate(${dxF} 0)`}>
          <Forma id={`${id}r`} d={CABECA} fill={COR_MAE.la} linha={L} sw={SW} peso={0} pig={false}>
            <Somb d="M-80 -152 C-40 -138 40 -138 80 -158 L80 -120 L-80 -120 Z" op={0.14} />
          </Forma>
        </g>
        <g transform={`translate(${dx * 0.4} 0)`}>
          <Fio d="M-52 -214 C-50 -206 -40 -204 -34 -210 C-30 -200 -16 -199 -11 -208 C-6 -199 8 -199 12 -208 C17 -199 31 -200 35 -210 C41 -204 51 -206 52 -214" sw={3.4} op={1} cor={L} />
        </g>
        <g transform={`translate(${dx} 0)`}>
          <g opacity={0.6}><ellipse cx={-43} cy={-174} rx={10} ry={6} fill={M.rosa} /><ellipse cx={43} cy={-174} rx={10} ry={6} fill={M.rosa} /></g>
          <Olho x={exE} y={-189} sx={sxE} expr={exO} olhar={olhar} lado={-1} />
          <Olho x={exD} y={-189} sx={sxD} expr={exO} olhar={olhar} lado={1} />
          <Sobrancelha x={exE} lado={-1} expr={expr} /><Sobrancelha x={exD} lado={1} expr={expr} />
          <g transform={`translate(${vira * 6} 0)`}><Focinho expr={expr} boca={boca} /></g>
          {lagrima > 0 && [exE, exD].map((x, i) => (
            <g key={i} transform={`translate(${x + (i ? 6 : -6)} ${-176 + lagrima * 24})`}>
              <path d="M0 -10 q9 13 0 19 q-9 -6 0 -19 z" fill="#bfdcea" stroke={L} strokeWidth={2.2} strokeLinejoin="round" />
            </g>
          ))}
          {lagrima > 0 && [exE, exD].map((x, i) => <path key={`r${i}`} d={`M${x + (i ? 6 : -6)} -180 q${i ? 2 : -2} 10 0 ${4 + lagrima * 14}`} stroke="#9fc9df" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />)}
        </g>
        <Lenco id={id} />
        {reacao && <Fio d="M98 -276 l18 -14 M82 -298 l7 -22 M110 -250 l22 -4" sw={3.6} op={1} cor={L} />}
      </g>
      {bracoNaFrente && bracos}
    </g>
  );
};
