// O DIABINHO do canal (a Sombra dos eps. 5, 6 e 9), no traço v2: ameixa claro, bochecha, atrapalhado. Nunca assusta.
import React from "react";
import { COR } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";

const T_ = M.linha, L = M.linha;
type Pt = [number, number];
const C = { corpo: "#6a5278", luz: "#8d739b", olho: "#f7cf5a" };

export type ExprS = "ri" | "bravo" | "grita" | "susto" | "tonto" | "esforco" | "sonso" | "medo";
/** Sombra: pés (ponta do rabo de fumaça) em (0,0), cabeça no topo em y≈-270. Braços de macarrão vão até maoE/maoD (podem esticar).
 *  fase: ondula o rabo (overlap) · boca 0..1 · olho: desvio da pupila · garraE/garraD: mão fechada (segurando). */
const Sombra26: React.FC<{ expr?: ExprS; olho?: Pt; boca?: number; maoE?: Pt; maoD?: Pt; fase?: number; garraE?: boolean; garraD?: boolean; chifre?: number; luvas?: boolean; suor?: boolean }> = ({
  expr = "ri", olho = [0, 0], boca, maoE = [-120, -60], maoD = [120, -60], fase = 0, garraE, garraD, chifre = 0, luvas, suor,
}) => {
  const ab = boca ?? ({ ri: 0.35, bravo: 0.15, grita: 1, susto: 0.8, tonto: 0.25, esforco: 0.2, sonso: 0.4, medo: 0.5 } as Record<ExprS, number>)[expr];
  const w1 = Math.sin(fase) * 14, w2 = Math.sin(fase + 1.6) * 14, w3 = Math.sin(fase + 3.1) * 12;
  const corpo = `M-92 -52 C-118 -168 -82 -262 0 -270 C82 -262 118 -168 92 -52 Q${70 + w1} ${-8 + w1 * 0.3} ${36 + w2} ${-28} Q${12 + w2} ${8 + w3} ${-14 + w3} ${-22} Q${-48 + w1} ${4} ${-92} -52 Z`;
  const braco = (o: Pt, m: Pt, garra?: boolean, k = 1) => {
    const cx = (o[0] + m[0]) / 2, cy = Math.max(o[1], m[1]) + 40; // macarrão pendendo pra baixo
    const ang = Math.atan2(m[1] - cy, m[0] - cx);
    return (
      <g>
        <path d={`M${o[0]} ${o[1]} Q${cx} ${cy} ${m[0]} ${m[1]}`} stroke={T_} strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d={`M${o[0]} ${o[1]} Q${cx} ${cy} ${m[0]} ${m[1]}`} stroke={C.corpo} strokeWidth={20} fill="none" strokeLinecap="round" />
        <g transform={`translate(${m[0]} ${m[1]}) rotate(${(ang * 180) / Math.PI})`}>
          {luvas && <g><ellipse cx={14} cy={0} rx={40} ry={34} fill={COR.verm} stroke={T_} strokeWidth={5} /><path d="M-8 -20 q16 -6 30 4" stroke={COR.papelClaro} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} /></g>}
          {!luvas && (garra ? [-30, 0, 30] : [-40, 0, 40]).map((g, i) => (
            <path key={i} d={garra ? `M0 0 q14 ${g * 0.4} 20 ${g * 0.5 + 18 * k}` : `M0 0 l${Math.cos((g * Math.PI) / 180) * 34} ${Math.sin((g * Math.PI) / 180) * 34}`}
              stroke={T_} strokeWidth={13} strokeLinecap="round" fill="none" />
          ))}
          {!luvas && <circle r={17} fill={C.corpo} stroke={T_} strokeWidth={4} />}
        </g>
      </g>
    );
  };
  const [ox, oy] = olho;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={0} cy={12} rx={80} ry={11} fill={T_} opacity={0.15} />
      {braco([-78, -120], maoE, garraE)}
      {/* chifres */}
      <g transform={`rotate(${-chifre} -48 -248)`}><path d="M-62 -246 Q-80 -300 -50 -320 Q-58 -290 -34 -258 Z" fill={C.corpo} stroke={T_} strokeWidth={4.5} /></g>
      <g transform={`rotate(${chifre} 48 -248)`}><path d="M62 -246 Q80 -300 50 -320 Q58 -290 34 -258 Z" fill={C.corpo} stroke={T_} strokeWidth={4.5} /></g>
      <path d={corpo} fill={C.corpo} stroke={T_} strokeWidth={5} />
      <path d="M-70 -150 C-76 -210 -46 -246 -8 -252" stroke={C.luz} strokeWidth={9} fill="none" strokeLinecap="round" />
      {/* olhos */}
      {expr === "tonto" ? (
        <g stroke={C.olho} strokeWidth={5} fill="none" strokeLinecap="round">
          {[-34, 34].map((x) => <path key={x} d={`M${x} -192 m0 0 a4 4 0 1 1 6 3 a9 9 0 1 1 -14 -6 a15 15 0 1 1 22 10`} />)}
        </g>
      ) : expr === "ri" ? (
        <g stroke={C.olho} strokeWidth={9} fill="none" strokeLinecap="round"><path d="M-52 -186 q18 -20 36 0" /><path d="M16 -186 q18 -20 36 0" /></g>
      ) : (
        <g>
          {[-34, 34].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={-190} rx={expr === "susto" ? 24 : 19} ry={expr === "susto" ? 28 : 23} fill={C.olho} stroke={T_} strokeWidth={3} />
              <circle cx={x + ox} cy={-188 + oy} r={expr === "susto" ? 6 : 8} fill={T_} />
            </g>
          ))}
          {expr === "sonso" && (
            <g stroke={T_} strokeWidth={3}>
              <path d="M-56 -192 Q-34 -218 -12 -192 L-12 -210 Q-34 -226 -56 -210 Z" fill={C.corpo} />
              <path d="M-58 -194 Q-34 -204 -10 -194" fill="none" strokeWidth={5} />
              <path d="M12 -232 Q36 -250 60 -236" fill="none" strokeWidth={8} strokeLinecap="round" stroke={C.corpo} />
              <path d="M12 -232 Q36 -250 60 -236" fill="none" strokeWidth={3} />
            </g>
          )}
          {expr === "medo" && (
            <g fill="none" stroke={T_} strokeWidth={5} strokeLinecap="round"><path d="M-56 -228 Q-40 -240 -16 -232" /><path d="M16 -232 Q40 -240 56 -228" /></g>
          )}
          {(expr === "bravo" || expr === "grita" || expr === "esforco") && (
            <g fill={C.corpo} stroke={T_} strokeWidth={3}>
              <path d="M-60 -226 L-8 -200 L-10 -222 L-60 -240 Z" /><path d="M60 -226 L8 -200 L10 -222 L60 -240 Z" />
            </g>
          )}
        </g>
      )}
      {/* boca com dentinhos */}
      <g transform="translate(0 -140)">
        <path d={`M-40 0 Q0 ${10 + ab * 70} 40 0 Q0 ${8} -40 0 Z`} fill="#6e2a2a" stroke={T_} strokeWidth={4} />
        <path d={`M-30 ${2} l8 12 l8 -10 l8 12 l8 -10 l8 12 l8 -12`} fill="#f4efe3" stroke={T_} strokeWidth={2} opacity={ab > 0.1 ? 1 : 0} />
      </g>
      {braco([78, -120], maoD, garraD)}
      {suor && <path d="M86 -230 q14 22 4 34 q-14 4 -14 -12 q0 -10 10 -22 z" fill="#bcd6e6" stroke={T_} strokeWidth={3} />}
    </g>
  );
};


/** coroa de PAPELÃO dourado, torta, com durex. Origem = centro da base; largura 130 */
export const CoroaPapel: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-66 0 L-72 -66 L-38 -34 L-20 -84 L4 -36 L30 -86 L42 -34 L74 -62 L66 0 Q0 14 -66 0 Z" fill="#f2c94c" stroke={L} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-62 -14 Q0 0 62 -14" fill="none" stroke="#c98f2c" strokeWidth={6} /><circle cx={-20} cy={-20} r={8} fill="#d8604a" stroke={L} strokeWidth={3} /><circle cx={22} cy={-20} r={8} fill="#7fa3c4" stroke={L} strokeWidth={3} />
  <path d="M44 -52 L74 -34 L66 -20 L36 -38 Z" fill="#fff8e0" stroke={L} strokeWidth={2.4} opacity={0.9} />
</g>;
/** DIABINHO. Pés em (0,0), cabeça y≈-270, chifres até -320. Braços de macarrão vão até maoE/maoD.
 *  expr: ri | bravo | grita | susto | tonto | esforco | sonso | medo. coroa = [dx, dy, rot] relativo à cabeça (null = sem). preso = gorro listrado + corrente no corpo. */
export const Diabo26: React.FC<Omit<React.ComponentProps<typeof Sombra26>, "luvas"> & { x: number; y: number; s?: number; ss?: Pt; rot?: number; espelha?: boolean; coroa?: [number, number, number] | null; preso?: boolean }> = ({ x, y, s = 1, ss = [1, 1], rot = 0, espelha, coroa = null, preso, ...p }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(espelha ? -1 : 1) * s * ss[0]} ${s * ss[1]})`}>
  <Sombra26 {...p} />
  {p.expr !== "tonto" && [-62, 62].map((q) => <ellipse key={q} cx={q} cy={-150} rx={13} ry={9} fill="#e88f9c" opacity={0.75} />)}
  {preso && <g>
    <path d="M-58 -252 Q-64 -306 0 -312 Q64 -306 58 -252 Q0 -274 -58 -252 Z" fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" /><path d="M-56 -276 Q0 -298 56 -276 M-46 -296 Q0 -312 46 -296" fill="none" stroke="#4a5568" strokeWidth={9} />
    {[-104, -66].map((yy, r) => <g key={yy}>{Array.from({ length: 9 }, (_, i) => { const u = -96 + i * 24, v = yy + 16 * (1 - ((i - 4) / 4) ** 2); return <g key={i} transform={`translate(${u} ${v}) rotate(${i % 2 ? 0 : 8})`}><ellipse rx={i % 2 ? 8 : 16} ry={9} fill="none" stroke={L} strokeWidth={12} /><ellipse rx={i % 2 ? 8 : 16} ry={9} fill="none" stroke={r ? "#aab6bd" : "#c3ced3"} strokeWidth={6} /></g>; })}</g>)}
    <g transform="translate(0 -70)"><path d="M-14 -20 q0 -22 14 -22 q14 0 14 22" fill="none" stroke={L} strokeWidth={13} /><path d="M-14 -20 q0 -22 14 -22 q14 0 14 22" fill="none" stroke="#c3ced3" strokeWidth={6} /><rect x={-26} y={-22} width={52} height={44} rx={8} fill="#f2c94c" stroke={L} strokeWidth={5} /><circle cy={-4} r={6} fill={L} /><path d="M0 -2 L0 11" stroke={L} strokeWidth={6} /></g>
  </g>}
  {coroa && <g transform={`translate(${coroa[0]} ${-262 + coroa[1]})`}><CoroaPapel rot={coroa[2]} /></g>}
</g>;
