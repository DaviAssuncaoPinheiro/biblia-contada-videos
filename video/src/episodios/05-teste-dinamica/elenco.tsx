// Elenco do teste do ep. 5: a Sombra (o diabo, cartunesco, não assustador), a mão grande (de Jesus / do Pai) e o calendário.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";

const T_ = COR.tinta;
type Pt = [number, number];
export const SOMBRA = { corpo: "#3b3040", luz: "#58495f", olho: "#f2c14e" };

export type ExprS = "ri" | "bravo" | "grita" | "susto" | "tonto" | "esforco" | "sonso" | "medo";
/** Sombra: pés (ponta do rabo de fumaça) em (0,0), cabeça no topo em y≈-270. Braços de macarrão vão até maoE/maoD (podem esticar).
 *  fase: ondula o rabo (overlap) · boca 0..1 · olho: desvio da pupila · garraE/garraD: mão fechada (segurando). */
export const Sombra: React.FC<{ expr?: ExprS; olho?: Pt; boca?: number; maoE?: Pt; maoD?: Pt; fase?: number; garraE?: boolean; garraD?: boolean; chifre?: number; luvas?: boolean; suor?: boolean }> = ({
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
        <path d={`M${o[0]} ${o[1]} Q${cx} ${cy} ${m[0]} ${m[1]}`} stroke={SOMBRA.corpo} strokeWidth={20} fill="none" strokeLinecap="round" />
        <g transform={`translate(${m[0]} ${m[1]}) rotate(${(ang * 180) / Math.PI})`}>
          {luvas && <g><ellipse cx={14} cy={0} rx={40} ry={34} fill={COR.verm} stroke={T_} strokeWidth={5} /><path d="M-8 -20 q16 -6 30 4" stroke={COR.papelClaro} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} /></g>}
          {!luvas && (garra ? [-30, 0, 30] : [-40, 0, 40]).map((g, i) => (
            <path key={i} d={garra ? `M0 0 q14 ${g * 0.4} 20 ${g * 0.5 + 18 * k}` : `M0 0 l${Math.cos((g * Math.PI) / 180) * 34} ${Math.sin((g * Math.PI) / 180) * 34}`}
              stroke={T_} strokeWidth={13} strokeLinecap="round" fill="none" />
          ))}
          {!luvas && <circle r={17} fill={SOMBRA.corpo} stroke={T_} strokeWidth={4} />}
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
      <g transform={`rotate(${-chifre} -48 -248)`}><path d="M-62 -246 Q-80 -300 -50 -320 Q-58 -290 -34 -258 Z" fill={SOMBRA.corpo} stroke={T_} strokeWidth={4.5} /></g>
      <g transform={`rotate(${chifre} 48 -248)`}><path d="M62 -246 Q80 -300 50 -320 Q58 -290 34 -258 Z" fill={SOMBRA.corpo} stroke={T_} strokeWidth={4.5} /></g>
      <path d={corpo} fill={SOMBRA.corpo} stroke={T_} strokeWidth={5} />
      <path d="M-70 -150 C-76 -210 -46 -246 -8 -252" stroke={SOMBRA.luz} strokeWidth={9} fill="none" strokeLinecap="round" />
      {/* olhos */}
      {expr === "tonto" ? (
        <g stroke={SOMBRA.olho} strokeWidth={5} fill="none" strokeLinecap="round">
          {[-34, 34].map((x) => <path key={x} d={`M${x} -192 m0 0 a4 4 0 1 1 6 3 a9 9 0 1 1 -14 -6 a15 15 0 1 1 22 10`} />)}
        </g>
      ) : expr === "ri" ? (
        <g stroke={SOMBRA.olho} strokeWidth={9} fill="none" strokeLinecap="round"><path d="M-52 -186 q18 -20 36 0" /><path d="M16 -186 q18 -20 36 0" /></g>
      ) : (
        <g>
          {[-34, 34].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={-190} rx={expr === "susto" ? 24 : 19} ry={expr === "susto" ? 28 : 23} fill={SOMBRA.olho} stroke={T_} strokeWidth={3} />
              <circle cx={x + ox} cy={-188 + oy} r={expr === "susto" ? 6 : 8} fill={T_} />
            </g>
          ))}
          {expr === "sonso" && (
            <g stroke={T_} strokeWidth={3}>
              <path d="M-56 -192 Q-34 -218 -12 -192 L-12 -210 Q-34 -226 -56 -210 Z" fill={SOMBRA.corpo} />
              <path d="M-58 -194 Q-34 -204 -10 -194" fill="none" strokeWidth={5} />
              <path d="M12 -232 Q36 -250 60 -236" fill="none" strokeWidth={8} strokeLinecap="round" stroke={SOMBRA.corpo} />
              <path d="M12 -232 Q36 -250 60 -236" fill="none" strokeWidth={3} />
            </g>
          )}
          {expr === "medo" && (
            <g fill="none" stroke={T_} strokeWidth={5} strokeLinecap="round"><path d="M-56 -228 Q-40 -240 -16 -232" /><path d="M16 -232 Q40 -240 56 -228" /></g>
          )}
          {(expr === "bravo" || expr === "grita" || expr === "esforco") && (
            <g fill={SOMBRA.corpo} stroke={T_} strokeWidth={3}>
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

/** Mão grande vista de lado, palma pra cima, em "C": polegar à esquerda, dedos à direita curvando por cima.
 *  Pulso à esquerda; superfície da palma em y≈-44 (onde a ovelha pisa, em x≈40). fecha 0..1 (0 aberta, 1 fechada por cima).
 *  luz: mão do Pai (dourada, manga de luz). parte: "tras" (manga + palma) ou "frente" (dedos + polegar, desenhados depois da ovelha). */
export const MaoGrande: React.FC<{ fecha?: number; luz?: boolean; parte?: "tras" | "frente"; marca?: boolean }> = ({ fecha = 0, luz, parte = "tras", marca = true }) => {
  const pele = luz ? "#f5d98f" : COR.pele, sombra = luz ? "#e2bd68" : "#d59a72", borda = luz ? "#a77a26" : T_;
  const rad = (g: number) => (g * Math.PI) / 180;
  const dedo = (i: number) => {
    const kx = 168 - i * 6, ky = -40 + i * 2; // nós dos dedos (i=0: o de trás)
    const L1 = 112 - i * 4, L2 = 104 - i * 8;
    const t1 = rad(-10 - 80 * fecha), t2 = t1 + rad(-88 * fecha - 4);
    const p1: Pt = [kx + Math.cos(t1) * L1, ky + Math.sin(t1) * L1];
    const p2: Pt = [p1[0] + Math.cos(t2) * L2, p1[1] + Math.sin(t2) * L2];
    const w = 50 - i * 2;
    return (
      <g key={i}>
        <path d={`M${kx} ${ky} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`} stroke={borda} strokeWidth={w + 11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${kx} ${ky} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}`} stroke={i < 3 ? sombra : pele} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* dobra do nó e unha */}
        <circle cx={p1[0]} cy={p1[1]} r={4} fill={borda} opacity={0.45} />
        <ellipse cx={p2[0] + Math.cos(t2) * 6} cy={p2[1] + Math.sin(t2) * 6} rx={12} ry={8} transform={`rotate(${(t2 * 180) / Math.PI} ${p2[0] + Math.cos(t2) * 6} ${p2[1] + Math.sin(t2) * 6})`} fill={luz ? "#fff0c6" : "#f6d2b8"} stroke={borda} strokeWidth={2.5} />
      </g>
    );
  };
  if (parte === "frente") {
    // polegar: nasce na base esquerda da palma e sobe; fechando, curva pra dentro (direita)
    const b: Pt = [-120, -30], m: Pt = [-150 + 10 * fecha, -100 - 20 * fecha], tip: Pt = [-170 + 110 * fecha, -150 - 40 * fecha];
    const d = `M${b[0]} ${b[1]} Q${m[0]} ${m[1]} ${tip[0]} ${tip[1]}`;
    return (
      <g>
        {[0, 1, 2, 3].map(dedo)}
        <path d={d} stroke={borda} strokeWidth={66} fill="none" strokeLinecap="round" />
        <path d={d} stroke={pele} strokeWidth={54} fill="none" strokeLinecap="round" />
        <ellipse cx={tip[0]} cy={tip[1]} rx={13} ry={9} transform={`rotate(${-60 + 50 * fecha} ${tip[0]} ${tip[1]})`} fill={luz ? "#fff0c6" : "#f6d2b8"} stroke={borda} strokeWidth={2.5} />
      </g>
    );
  }
  return (
    <g strokeLinejoin="round">
      {luz && <ellipse cx={0} cy={-80} rx={360} ry={230} fill="#fff3c4" opacity={0.35} />}
      {luz ? (
        <path d="M-430 -76 L-230 -64 L-226 66 L-430 84 Z" fill="#fff3c4" stroke={borda} strokeWidth={4} opacity={0.9} />
      ) : (
        <g>
          <path d="M-440 -88 L-232 -70 L-226 78 L-440 100 Z" fill={COR.la} stroke={T_} strokeWidth={5} />
          <path d="M-318 -80 L-298 -78 L-294 88 L-314 90 Z" fill={COR.verm} stroke={T_} strokeWidth={3} />
          <path d="M-420 -40 L-250 -30 M-420 30 L-250 36" stroke={T_} strokeWidth={2} opacity={0.35} />
        </g>
      )}
      {/* palma: um bloco arredondado (pulso → base dos dedos) */}
      <path d="M-244 -60 C-160 -74 40 -70 176 -58 C232 -52 236 44 182 66 C60 96 -130 94 -244 70 Z" fill={pele} stroke={borda} strokeWidth={6} />
      <path d="M-230 40 C-120 70 60 72 180 50" stroke={sombra} strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M-190 -46 C-80 -56 60 -54 160 -44" stroke={borda} strokeWidth={3} fill="none" opacity={0.35} />
      {marca && !luz && <ellipse cx={-30} cy={-52} rx={18} ry={7} fill="#9c3f38" stroke={T_} strokeWidth={2} />}
    </g>
  );
};

/** Calendário de parede: 2×4 dias. */
export const Calendario: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-200 -170 L200 -176 L206 170 L-204 176 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={6} />
    <path d="M-200 -170 L200 -176 L201 -110 L-201 -104 Z" fill={COR.verm} stroke={T_} strokeWidth={5} />
    <text x={0} y={-124} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={COR.papelClaro}>TODO DIA</text>
    {Array.from({ length: 8 }, (_, i) => (
      <text key={i} x={-150 + (i % 4) * 100} y={-20 + Math.floor(i / 4) * 130} textAnchor="middle" fontFamily={FONTE.mao} fontSize={56} fill={T_}>{i + 1}</text>
    ))}
  </g>
);
