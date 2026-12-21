// Ep. 22 — PARTE 4: cenários desenhados ao vivo no traço v2 (linha #3b2416, cor chapada, saturado, meio-dia).
// PatioTemplo4 (plano aberto da fila) · Inspecao4 (perto da escadaria: coluna + santuário grande) · Palacio4 (sala do
// governador persa: frisos azuis, colunas de capitel duplo, tapete, trono) · FundoLixeira4 · SalaIgreja4 (hoje) · Quarto4 (noite).
import React from "react";
import { Fio, Forma, Somb } from "../../estilo/v2/base";
import { Ceu2, Lua2, Morro2, Nuvem2, Palmeira2, Sol2 } from "../../estilo/v2/cenario2";
import { Coluna, Santuario } from "../../curtos/08-oracao-rapida/elenco_templo";

const L = "#3b2416";
const LONGE = "#8a6c58";

/** chão de pedra clara do pátio com juntas em perspectiva (do horizonte y0 para baixo) */
const ChaoPedra: React.FC<{ y0: number; vx?: number; cor?: string }> = ({ y0, vx = 960, cor = "#ecd3a2" }) => {
  const ys: number[] = [];
  for (let k = 0, yy = y0 + 26; yy < 1200; k++) { ys.push(yy); yy += 30 + k * 16; }
  return (
    <g>
      <rect x={-200} y={y0} width={2320} height={1300 - y0} fill={cor} />
      <rect x={-200} y={y0} width={2320} height={60} fill="#fff6e0" opacity={0.35} />
      <path d={`M-200 ${y0} L2120 ${y0}`} stroke={L} strokeWidth={4} />
      <g stroke={L} strokeWidth={2.6} opacity={0.2}>
        {ys.map((yy) => <path key={yy} d={`M-200 ${yy} L2120 ${yy}`} />)}
        {Array.from({ length: 17 }, (_, i) => { const xb = -1400 + i * 300; return <path key={i} d={`M${vx + (xb - vx) * 0.08} ${y0} L${xb} 1300`} />; })}
      </g>
    </g>
  );
};

/** muro de pedra ao fundo (longe, lavado) */
const MuroLonge: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = -100, x1 = 2020 }) => (
  <g stroke={LONGE} strokeWidth={2.6} strokeLinejoin="round">
    <rect x={x0} y={y - 120} width={x1 - x0} height={120} fill="#efdcb8" />
    {Array.from({ length: Math.ceil((x1 - x0) / 60) }, (_, i) => <path key={i} d={`M${x0 + i * 60 + 6} ${y - 120} l0 -16 l30 0 l0 16`} fill="#efdcb8" />)}
    <path d={`M${x0} ${y - 70} L${x1} ${y - 70} M${x0} ${y - 30} L${x1} ${y - 30}`} opacity={0.5} />
  </g>
);

/** pátio do templo ao meio-dia, plano aberto (P1/P2). `a` = tempo (nuvens, fumaça do incenso). */
export const PatioTemplo4: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <Ceu2 tipo="dia" id="pt4" />
    <Sol2 x={1740} y={140} r={62} />
    <g filter="url(#t2)">
      <Nuvem2 x={560 + a * 6} y={150} s={0.9} />
      <Nuvem2 x={1180 + a * 4} y={90} s={0.65} espelha />
      <Morro2 longe d="M-200 700 C200 610 600 640 980 650 C1360 664 1700 600 2120 640 L2120 760 L-200 760 Z" cor="#e3cfa4" />
      <MuroLonge y={712} />
      <Palmeira2 x={1890} y={730} s={1.1} />
      <Palmeira2 x={1000} y={712} s={0.7} espelha />
      <Santuario x={1560} y={736} s={0.86} a={a} />
    </g>
    <g filter="url(#t2)">
      <ChaoPedra y0={730} vx={1500} />
      {/* colunata à esquerda */}
      <rect x={-40} y={290} width={620} height={34} rx={4} fill="#e5d3ac" stroke={L} strokeWidth={4} />
      <rect x={-40} y={270} width={620} height={24} rx={4} fill="#f2e5c7" stroke={L} strokeWidth={4} />
      {[60, 250, 440].map((x) => <Coluna key={x} x={x} y={760} w={58} h={436} />)}
    </g>
  </g>
);

/** perto da escadaria do santuário (P3–P5): céu no alto, santuário grande à direita, coluna de primeiro plano em x=1010. */
export const Inspecao4: React.FC<{ a: number; luz?: number }> = ({ a, luz = 0 }) => (
  <g>
    <Ceu2 tipo="dia" id="in4" />
    <Sol2 x={300} y={110} r={54} halo={0.8} />
    <g filter="url(#t2)">
      <Nuvem2 x={760 + a * 5} y={170} s={0.7} />
      <Morro2 longe d="M-200 690 C200 620 500 640 800 660 C1000 672 1100 660 1300 650 L1300 800 L-200 800 Z" cor="#e3cfa4" />
      <MuroLonge y={760} x1={1300} />
      <Santuario x={1660} y={850} s={1.42} a={a} />
    </g>
    {luz > 0 && <ellipse cx={720} cy={760} rx={420} ry={140} fill="#fff1b8" opacity={0.5 * luz} filter="url(#nev2)" />}
    <g filter="url(#t2)">
      <ChaoPedra y0={840} vx={1100} />
      <Coluna x={1010} y={950} w={96} h={790} />
    </g>
  </g>
);

// ------------------------------------------------------------------ palácio persa
const COL_P = "#f1e6cc";
/** coluna persa: fuste canelado + capitel de volutas duplas (base no centro x,y) */
const ColunaPersa: React.FC<{ x: number; y: number; h: number; w?: number }> = ({ x, y, h, w = 64 }) => (
  <g strokeLinejoin="round">
    <rect x={x - w * 0.75} y={y - 26} width={w * 1.5} height={26} rx={6} fill="#e3d2ad" stroke={L} strokeWidth={4} />
    <path d={`M${x - w / 2} ${y - 26} L${x - w * 0.42} ${y - h + 70} L${x + w * 0.42} ${y - h + 70} L${x + w / 2} ${y - 26} Z`} fill={COL_P} stroke={L} strokeWidth={4} />
    <path d={`M${x + w * 0.16} ${y - 26} L${x + w * 0.14} ${y - h + 70} L${x + w * 0.42} ${y - h + 70} L${x + w / 2} ${y - 26} Z`} fill="#7a6c94" opacity={0.12} />
    {[-0.25, 0, 0.25].map((k) => <path key={k} d={`M${x + w * k} ${y - 30} L${x + w * k * 0.85} ${y - h + 74}`} stroke={L} strokeWidth={2.4} opacity={0.3} />)}
    {/* capitel: duas volutas e o bloco */}
    <rect x={x - w * 0.6} y={y - h + 40} width={w * 1.2} height={32} rx={6} fill="#e3d2ad" stroke={L} strokeWidth={4} />
    {[-1, 1].map((l) => (
      <g key={l}>
        <circle cx={x + l * w * 0.78} cy={y - h + 28} r={26} fill="#e9b949" stroke={L} strokeWidth={4} />
        <path d={`M${x + l * w * 0.78} ${y - h + 28} m-12 0 a12 12 0 1 1 12 12`} fill="none" stroke={L} strokeWidth={3} />
      </g>
    ))}
    <rect x={x - w * 1.25} y={y - h - 2} width={w * 2.5} height={22} rx={4} fill="#c96a52" stroke={L} strokeWidth={4} />
  </g>
);

/** sala do governador (P6–P8): parede, friso de azulejo azul, janelas com luz, colunas, cortinas, tapete e estrado. */
export const Palacio4: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1100} fill="#efd8a8" />
    {/* janelas com céu e feixe de luz */}
    {[430, 1080].map((x) => (
      <g key={x} filter="url(#t2)">
        <path d={`M${x - 80} 640 L${x - 80} 420 C${x - 80} 330 ${x + 80} 330 ${x + 80} 420 L${x + 80} 640 Z`} fill="#9fd0ea" stroke={L} strokeWidth={4} />
        <Nuvem2 x={x - 20 + ((a * 8) % 60)} y={470} s={0.32} />
        <path d={`M${x - 80} 640 L${x + 80} 640 L${x + 90} 660 L${x - 90} 660 Z`} fill="#e3cfa4" stroke={L} strokeWidth={4} />
      </g>
    ))}
    {[430, 1080].map((x) => (
      <path key={`f${x}`} d={`M${x - 70} 420 L${x + 70} 420 L${x + 330} 900 L${x + 60} 900 Z`} fill="#fff6d6" opacity={0.28 + 0.04 * Math.sin(a * 2)} filter="url(#bri2)" />
    ))}
    <g filter="url(#t2)">
      {/* friso de azulejo azul com rosetas */}
      <rect x={-200} y={236} width={2320} height={78} fill="#3f6fb0" stroke={L} strokeWidth={4} />
      {Array.from({ length: 20 }, (_, i) => (
        <g key={i} transform={`translate(${-150 + i * 120} 275)`}>
          <circle r={22} fill="#f6e9c6" stroke={L} strokeWidth={3} />
          <circle r={9} fill="#e9b949" stroke={L} strokeWidth={2.4} />
        </g>
      ))}
      <rect x={-200} y={314} width={2320} height={14} fill="#e9b949" stroke={L} strokeWidth={3} />
      {/* rodapé */}
      <rect x={-200} y={690} width={2320} height={140} fill="#d9b884" stroke={L} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-120 + i * 190} 700 l0 120`} stroke={L} strokeWidth={2.4} opacity={0.25} />)}
      {/* cortinas atrás do trono */}
      {[1350, 1850].map((x, i) => (
        <g key={x} transform={`translate(${x} 330) scale(${i ? -1 : 1} 1)`}>
          <path d={`M-60 0 L80 0 C70 160 40 300 70 ${480 + 6 * Math.sin(a * 1.4 + i)} L-60 490 Z`} fill="#7a4f8f" stroke={L} strokeWidth={4} />
          <Fio d="M-20 20 C-24 200 -18 360 -26 480 M20 20 C16 200 26 360 18 470" sw={2.6} op={0.35} cor={L} />
        </g>
      ))}
    </g>
    <g filter="url(#t2)">
      {/* chão de lajotas + tapete vermelho até o estrado */}
      <rect x={-200} y={820} width={2320} height={500} fill="#d6ad7a" />
      <path d="M-200 820 L2120 820" stroke={L} strokeWidth={4} />
      <g stroke={L} strokeWidth={2.4} opacity={0.2}>
        {[860, 920, 1000, 1100].map((y) => <path key={y} d={`M-200 ${y} L2120 ${y}`} />)}
        {Array.from({ length: 16 }, (_, i) => { const xb = -1400 + i * 300; return <path key={i} d={`M${1300 + (xb - 1300) * 0.1} 820 L${xb} 1300`} />; })}
      </g>
      <path d="M-200 905 L1440 872 L1440 952 L-200 1060 Z" fill="#b8432e" stroke={L} strokeWidth={4} />
      <path d="M-200 925 L1440 884 M-200 1036 L1440 940" stroke="#e9b949" strokeWidth={5} opacity={0.8} />
      {/* estrado do trono */}
      <rect x={1380} y={900} width={460} height={56} rx={4} fill="#e3d2ad" stroke={L} strokeWidth={4} />
      <rect x={1420} y={862} width={380} height={42} rx={4} fill="#f1e6cc" stroke={L} strokeWidth={4} />
      <ColunaPersa x={130} y={840} h={640} />
      <ColunaPersa x={1880} y={840} h={640} />
    </g>
  </g>
);

/** encosto do trono (atrás do governador), centro x */
export const TronoFundo4: React.FC<{ x: number }> = ({ x }) => (
  <g filter="url(#t2)" strokeLinejoin="round">
    <path d={`M${x - 150} 880 L${x - 150} 520 C${x - 150} 440 ${x + 150} 440 ${x + 150} 520 L${x + 150} 880 Z`} fill="#b47543" stroke={L} strokeWidth={5} />
    <path d={`M${x - 120} 860 L${x - 120} 530 C${x - 120} 474 ${x + 120} 474 ${x + 120} 530 L${x + 120} 860 Z`} fill="#7a4f8f" stroke={L} strokeWidth={4} />
    <g transform={`translate(${x} 440)`}>
      <circle r={34} fill="#e9b949" stroke={L} strokeWidth={4} />
      {[-1, 1].map((l) => <path key={l} d={`M${l * 30} -6 C${l * 70} -26 ${l * 110} -16 ${l * 128} 4 C${l * 96} 4 ${l * 64} 10 ${l * 30} 12 Z`} fill="#e9b949" stroke={L} strokeWidth={4} />)}
    </g>
  </g>
);

/** frente do trono: braços com cabeça de leão, almofada e saia que esconde as pernas; `tunica` = cor do manto que cai por cima */
export const TronoFrente4: React.FC<{ x: number; tunica: string; pele: string }> = ({ x, tunica, pele }) => (
  <g filter="url(#t2)" strokeLinejoin="round">
    {/* manto que cai sobre o assento (pernas) */}
    <path d={`M${x - 74} 832 C${x - 80} 870 ${x - 84} 900 ${x - 86} 936 L${x + 86} 936 C${x + 84} 900 ${x + 80} 870 ${x + 74} 832 Z`} fill={tunica} stroke={L} strokeWidth={4} />
    <Fio d={`M${x - 30} 850 L${x - 36} 930 M${x + 30} 850 L${x + 34} 930`} sw={2.6} op={0.4} cor={L} />
    {[-1, 1].map((l) => <ellipse key={l} cx={x + l * 30} cy={944} rx={22} ry={11} fill={pele} stroke={L} strokeWidth={4} />)}
    {/* braços com leão */}
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${x + l * 138} 0) scale(${l} 1)`}>
        <path d="M-18 760 L18 760 L22 900 L-22 900 Z" fill="#b47543" stroke={L} strokeWidth={4} />
        <path d="M-30 740 C-30 720 20 716 30 736 L30 772 L-30 772 Z" fill="#e9b949" stroke={L} strokeWidth={4} />
        <circle cx={14} cy={740} r={20} fill="#e9b949" stroke={L} strokeWidth={4} />
        <circle cx={20} cy={736} r={3} fill={L} />
        <path d="M-14 892 L-22 908 L24 908 L22 892 Z" fill="#8a5631" stroke={L} strokeWidth={3} />
      </g>
    ))}
  </g>
);

/** fundo da lixeira: chão de pedra do pátio e pé de colunas, luz forte do meio-dia */
export const FundoLixeira4: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1100} fill="#f3e0b4" />
    <g transform={`rotate(${a * 8} 960 560)`}>
      {Array.from({ length: 14 }, (_, i) => {
        const g0 = (i / 14) * Math.PI * 2, g1 = g0 + Math.PI / 14;
        return <path key={i} d={`M960 560 L${960 + Math.cos(g0) * 1500} ${560 + Math.sin(g0) * 1500} L${960 + Math.cos(g1) * 1500} ${560 + Math.sin(g1) * 1500} Z`} fill="#fbf0d2" opacity={0.75} />;
      })}
    </g>
    <g filter="url(#t2)">
      {[180, 1740].map((x) => <Coluna key={x} x={x} y={860} w={110} h={980} />)}
      <ChaoPedra y0={840} cor="#e8cd99" />
    </g>
  </g>
);

/** igreja de hoje (madeira, vitral com luz dourada) para o bolso das moedinhas */
export const SalaIgreja4: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1500} fill="#f2ddb4" />
    <g filter="url(#t2)">
      {/* vitral */}
      <g transform="translate(1520 330)">
        <path d="M-130 230 L-130 -60 C-130 -190 130 -190 130 -60 L130 230 Z" fill="#fbf0d6" stroke={L} strokeWidth={5} />
        {["#c8392b", "#4f7fb8", "#e9b949", "#7fae6a", "#4f7fb8", "#c8392b"].map((c, i) => (
          <rect key={i} x={-112 + (i % 3) * 75} y={-40 + Math.floor(i / 3) * 130} width={70} height={124} fill={c} opacity={0.7} stroke={L} strokeWidth={3} />
        ))}
        <path d="M0 -150 L0 -60 M-40 -110 L40 -110" stroke={L} strokeWidth={8} strokeLinecap="round" />
      </g>
      {/* lambri de madeira */}
      <rect x={-200} y={600} width={2320} height={700} fill="#b77a48" />
      <path d="M-200 600 L2120 600" stroke={L} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-160 + i * 190} y={640} width={160} height={260} rx={8} fill="none" stroke={L} strokeWidth={3} opacity={0.35} />)}
      <rect x={-200} y={590} width={2320} height={18} fill="#9a6338" stroke={L} strokeWidth={4} />
    </g>
    <path d="M1400 300 L1640 300 L1300 1100 L780 1100 Z" fill="#ffe9a8" opacity={0.22 + 0.04 * Math.sin(a * 2.2)} filter="url(#bri2)" />
  </g>
);

const mixHex = (c0: string, c1: string, k: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c0), b = p(c1);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, "0")).join("");
};
/** quarto: de noite (`manha` 0: parede azul, lua) ao amanhecer (`manha` 1: parede quente, sol nascendo na janela, feixe de luz).
 *  Cabeceira, travesseiro, criado-mudo (a coberta vai na frente: CobertaNoite4). */
export const Quarto4: React.FC<{ a: number; manha?: number }> = ({ a, manha = 0 }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1500} fill={mixHex("#2e365c", "#f0d2a2", manha)} />
    <g filter="url(#t2)">
      <g transform="translate(1500 300)">
        <rect x={-170} y={-150} width={340} height={300} rx={10} fill={mixHex("#1b2445", "#f9d79c", manha)} stroke={L} strokeWidth={5} />
        {manha < 0.99 && <g opacity={1 - manha}>
          <Lua2 x={60} y={-40} r={54} />
          {[[-110, -90], [-60, 60], [120, 80], [-130, 20], [20, -110]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + (i % 2)} fill="#fdf3cf" opacity={0.6 + 0.4 * Math.sin(a * 3 + i)} />)}
        </g>}
        {manha > 0.01 && <g opacity={manha}>
          <rect x={-168} y={40} width={336} height={108} fill="#f6b98a" />
          <circle cx={-20} cy={70 - 50 * manha} r={58} fill="#ffe6a0" stroke={L} strokeWidth={4} />
          <path d="M-168 110 C-80 80 40 96 168 86 L168 148 L-168 148 Z" fill="#9dbb7c" stroke={L} strokeWidth={3} />
        </g>}
        <path d="M0 -150 L0 150 M-170 0 L170 0" stroke={mixHex("#4a5480", "#b47543", manha)} strokeWidth={10} />
        <rect x={-170} y={-150} width={340} height={300} rx={10} fill="none" stroke={L} strokeWidth={5} />
        {[-1, 1].map((l) => <path key={l} d={`M${l * 180} -170 C${l * 210} -40 ${l * 200} 100 ${l * 236} 190 L${l * 260} 190 L${l * 260} -170 Z`} fill={mixHex("#55608f", "#d98c6a", manha)} stroke={L} strokeWidth={4} />)}
      </g>
      {/* cabeceira */}
      <path d="M420 860 L420 520 C420 470 1100 470 1100 520 L1100 860 Z" fill="#7a5034" stroke={L} strokeWidth={5} />
      <path d="M470 840 L470 550 C470 520 1050 520 1050 550 L1050 840 Z" fill="#8f603f" stroke={L} strokeWidth={3} opacity={0.8} />
      {/* travesseiro */}
      <path d="M520 760 C520 690 1000 690 1000 760 C1000 820 520 820 520 760 Z" fill="#e7e2f0" stroke={L} strokeWidth={4} />
      {/* criado-mudo com abajur */}
      <rect x={1240} y={700} width={220} height={260} rx={8} fill="#6b4329" stroke={L} strokeWidth={4} />
      <path d="M1320 700 L1330 600 L1370 600 L1380 700 Z" fill="#9a8a70" stroke={L} strokeWidth={4} />
      <path d="M1290 600 L1410 600 L1380 520 L1320 520 Z" fill="#cfc6b4" stroke={L} strokeWidth={4} />
    </g>
    {manha < 0.99 && <rect x={-200} y={-200} width={2320} height={1500} fill="#7f8cc4" opacity={0.16 * (1 - manha)} style={{ mixBlendMode: "multiply" }} />}
    {manha > 0.01 && <path d="M1330 160 L1670 160 L1300 1100 L560 1100 Z" fill="#ffe7a6" opacity={0.3 * manha} filter="url(#bri2)" />}
  </g>
);

/** janela grande ao amanhecer (fundo do "primeiro"): céu de aurora, sol nascendo, morros, parede quente */
export const Janela4: React.FC<{ a: number; sol?: number }> = ({ a, sol = 1 }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1500} fill="#f0d2a2" />
    <g filter="url(#t2)">
      <g transform="translate(1260 470)">
        <rect x={-380} y={-380} width={760} height={600} rx={14} fill="#fbd9a0" stroke={L} strokeWidth={6} />
        <rect x={-376} y={-376} width={752} height={260} fill="#fbe8c4" />
        <circle cx={60} cy={120 - 120 * sol} r={110} fill="#fff3c4" opacity={0.7} filter="url(#nev2)" />
        <circle cx={60} cy={120 - 120 * sol} r={70} fill="#ffe6a0" stroke={L} strokeWidth={5} />
        <Nuvem2 x={-200 + a * 10} y={-260} s={0.7} />
        <path d="M-376 120 C-200 60 0 90 376 70 L376 216 L-376 216 Z" fill="#9dbb7c" stroke={L} strokeWidth={4} />
        <path d="M-376 170 C-150 140 100 160 376 150 L376 216 L-376 216 Z" fill="#7f9c6c" stroke={L} strokeWidth={3} />
        <path d="M0 -380 L0 220 M-380 -80 L380 -80" stroke="#b47543" strokeWidth={14} />
        <rect x={-380} y={-380} width={760} height={600} rx={14} fill="none" stroke={L} strokeWidth={6} />
        <rect x={-420} y={220} width={840} height={40} rx={6} fill="#b47543" stroke={L} strokeWidth={5} />
      </g>
      <rect x={-200} y={900} width={2320} height={400} fill="#b77a48" />
      <path d="M-200 900 L2120 900" stroke={L} strokeWidth={5} />
    </g>
    <path d={`M880 100 L1640 100 L1100 1100 L120 1100 Z`} fill="#ffe7a6" opacity={0.32 + 0.04 * Math.sin(a * 2)} filter="url(#bri2)" />
  </g>
);

/** coberta da cama (na frente da ovelha) */
export const CobertaNoite4: React.FC<{ a: number }> = ({ a }) => (
  <g filter="url(#t2)" strokeLinejoin="round">
    <Forma id="cob4" d={`M300 1200 L300 870 C420 ${846 + 4 * Math.sin(a * 2)} 560 832 760 840 C960 848 1100 830 1230 860 L1240 1200 Z`} fill="#4f6fa8" linha={L} sw={5} peso={0} pig={false}>
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={380 + i * 110} cy={930 + (i % 2) * 60} r={14} fill="#f3d98a" opacity={0.55} />)}
      <Somb d="M300 860 C500 900 900 900 1240 860 L1240 900 L300 900 Z" op={0.2} />
    </Forma>
    <path d="M300 870 C420 852 560 836 760 842 C960 850 1100 834 1230 862" fill="none" stroke="#fbf3e2" strokeWidth={10} opacity={0.6} />
  </g>
);
