// Cenários (fundos estáticos) do ep. 4 — pré-renderizados em PNG pela composição "Fundos4" e usados como <image> nos planos.
// Coordenadas 1920x1080. Nada aqui anima: personagens, letreiros e efeitos ficam nos planos.
import React from "react";
import { COR } from "../../estilo/tintaPapel";
import { Arvore, Estrelas, Flores, Grama, Hach, Montanha, Nuvem, Ondas, Raios, Terreno, rng } from "../../estilo/pecas";

const T = COR.tinta;
export const Ag: React.FC<{ children: React.ReactNode; ceu?: boolean }> = ({ children, ceu }) => (
  <g filter={`url(#${ceu ? "ceu" : "aguada"})`} style={{ mixBlendMode: "multiply" }}>{children}</g>
);
export const Tin: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#tintaFixa)">{children}</g>;


/** Brilho de aquarela: degradê radial suave (sem manchas), opcionalmente "multiply". */
export const Brilho: React.FC<{ cx: number; cy: number; rx: number; ry: number; cor: string; op?: number; mult?: boolean }> = ({ cx, cy, rx, ry, cor, op = 0.8, mult }) => {
  const id = `brl${cx}_${cy}_${rx}_${cor.replace("#", "")}`;
  return (
    <g style={mult ? { mixBlendMode: "multiply" } : undefined}>
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={cor} stopOpacity={op} />
          <stop offset="45%" stopColor={cor} stopOpacity={op * 0.75} />
          <stop offset="100%" stopColor={cor} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} />
    </g>
  );
};
const Papel: React.FC<{ cor?: string }> = ({ cor = COR.papel }) => <rect x={-100} y={-100} width={2120} height={1280} fill={cor} />;

// ---------------------------------------------------------------- CÉU (cidade descendo)
export const Ceu: React.FC<{ luz?: [number, number]; noite?: boolean }> = ({ luz = [1270, 400], noite }) => (
  <g>
    <Papel />
    <Ag ceu>
      <rect x={-40} y={-40} width={2000} height={1160} fill={noite ? "#2a3446" : COR.azul} opacity={noite ? 0.9 : 0.35} />
      <path d="M-40 -40 L1960 -40 L1960 520 C1700 560 1500 470 1300 520 C1000 600 700 470 420 560 C250 610 80 560 -40 600 Z" fill={COR.azul} opacity={0.75} />
      <path d="M-40 -40 L700 -40 C600 120 360 160 260 330 C180 460 60 420 -40 470 Z" fill={COR.azul2} opacity={0.45} />
    </Ag>
    <Brilho cx={luz[0]} cy={luz[1]} rx={520} ry={420} cor={COR.papel} op={0.85} />
    <Brilho cx={luz[0]} cy={luz[1] - 20} rx={430} ry={360} cor="#f0c86e" op={0.55} mult />
    <Tin>
      <Raios cx={luz[0]} cy={luz[1] + 20} />
      <Estrelas pts={[[420, 120, 10], [300, 300, 7], [640, 70, 8], [1760, 130, 10], [880, 230, 6], [1650, 60, 6], [160, 160, 7]]} />
      <Nuvem id="ch0" x0={1480} x1={1960} yb={610} alt={120} seed={3} />
      <Nuvem id="ch1" x0={-40} x1={520} yb={640} alt={100} seed={5} />
    </Tin>
  </g>
);

/** Cubo da Nova Jerusalém (camada transparente). Centro do topo em (cx, top). */
export const Cidade: React.FC<{ cx?: number; top?: number; s?: number; noite?: boolean }> = ({ cx = 1270, top = 156, s = 1, noite }) => {
  const L: [number, number] = [-215, 80], Tp: [number, number] = [0, 0], R: [number, number] = [215, 80], F: [number, number] = [0, 162];
  const H = 380;
  const fp = (face: "e" | "d", u: number, v: number): [number, number] =>
    face === "e" ? [L[0] + u * (F[0] - L[0]), L[1] + u * (F[1] - L[1]) + v] : [F[0] + u * (R[0] - F[0]), F[1] + u * (R[1] - F[1]) + v];
  const poly = (p: [number, number][]) => "M" + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L") + " Z";
  const arco = (face: "e" | "d", u0: number, u1: number, vt: number, vb: number, n = 10) => {
    const pts: [number, number][] = [fp(face, u0, vb)];
    const um = (u0 + u1) / 2, rw = (u1 - u0) / 2, alt = vb - vt;
    for (let k = 0; k <= n; k++) {
      const t = Math.PI - (Math.PI * k) / n;
      pts.push(fp(face, um + rw * Math.cos(t), vt + alt * 0.35 - Math.sin(t) * alt * 0.35));
    }
    pts.push(fp(face, u1, vb));
    return poly(pts);
  };
  const faceE = poly([L, F, [F[0], F[1] + H], [L[0], L[1] + H]]);
  const faceD = poly([F, R, [R[0], R[1] + H], [F[0], F[1] + H]]);
  const topo = poly([L, Tp, R, F]);
  const r = rng(11);
  const pedras: React.ReactNode[] = [];
  (["e", "d"] as const).forEach((face) => {
    [[H - 84, H - 42], [H - 42, H]].forEach(([va, vb]) => {
      let u = 0;
      while (u < 0.999) {
        const w = Math.min(0.07 + r() * 0.06, 1 - u);
        pedras.push(<path key={`${face}${va}${u}`} d={poly([fp(face, u, va), fp(face, u + w, va), fp(face, u + w, vb), fp(face, u, vb)])} fill={COR.gemas[Math.floor(r() * 8)]} opacity={0.9} />);
        u += w;
      }
    });
  });
  let tij = "";
  (["e", "d"] as const).forEach((face) => {
    for (let v = 34; v < H - 84; v += 34) { const a = fp(face, 0, v), b = fp(face, 1, v); tij += `M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)} `; }
    for (let fila = 0; fila <= Math.floor((H - 84) / 34); fila++) {
      for (let u = (fila % 2 ? 0.05 : 0) + 0.1; u < 1; u += 0.1) {
        const a = fp(face, u, fila * 34), b = fp(face, u, Math.min(fila * 34 + 34, H - 84));
        tij += `M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)} `;
      }
    }
  });
  return (
    <g transform={`translate(${cx} ${top}) scale(${s})`}>
      {noite && <Brilho cx={0} cy={250} rx={600} ry={600} cor="#f6d77e" op={0.45} />}
      <clipPath id="cidD"><path d={faceD} /></clipPath>
      <path d={faceE} fill="#e9bf5e" /><path d={faceD} fill="#d29f45" /><path d={topo} fill="#f6dc8e" />
      {pedras}
      <path d={tij} stroke={T} strokeWidth={1.8} fill="none" opacity={0.8} />
      <Hach id="cidDh" clip="cidD" x0={0} y0={0} x1={215} y1={80 + H} ang={60} gap={9} op={0.5} seed={5} />
      {(["e", "d"] as const).map((face) => [0.12, 0.42, 0.72].map((u0) => {
        const [px, py] = fp(face, u0 + 0.08, H - 168);
        return (
          <g key={face + u0}>
            <path d={arco(face, u0, u0 + 0.16, H - 210, H - 84)} fill={noite ? "#fff6cf" : "#fbf6ea"} stroke={T} strokeWidth={3.2} strokeLinejoin="round" />
            <circle cx={px} cy={py} r={7} fill="#fff" stroke={T} strokeWidth={2.2} />
          </g>
        );
      }))}
      <g fill="#fff3c8" stroke={T} strokeWidth={2}>
        {(["e", "d"] as const).map((face) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={face + i} d={arco(face, 0.08 + i * 0.12, 0.13 + i * 0.12, 40, 78, 6)} />))}
      </g>
      <g fill="none" stroke={T} strokeWidth={5.5} strokeLinejoin="round"><path d={topo} /><path d={faceE} /><path d={faceD} /></g>
      <path d="M0 -36 L0 -60 M-45 -30 L-56 -52 M45 -30 L56 -52 M-85 -16 L-104 -34 M85 -16 L104 -34" stroke={T} strokeWidth={2} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

export const NuvensBaseCidade: React.FC = () => (
  <Tin>
    <Nuvem id="cb2" x0={960} x1={1640} yb={830} alt={150} seed={9} />
    <Nuvem id="cb3" x0={1380} x1={1960} yb={840} alt={150} seed={12} />
    <Nuvem id="cb4" x0={880} x1={1500} yb={960} alt={160} seed={4} />
    <Nuvem id="cb5" x0={1250} x1={1980} yb={1110} alt={190} seed={15} />
  </Tin>
);

export const MORRO = "M-40 832 C140 792 340 784 540 806 C720 826 880 884 990 1010 L1010 1120 L-40 1120 Z";
export const Morro: React.FC = () => (
  <g>
    <Ag><path d={MORRO} fill={COR.salvia} /><path d="M520 860 C700 880 860 940 960 1060 L1000 1120 L380 1120 C500 1040 560 960 520 860 Z" fill={COR.salvia2} opacity={0.6} /></Ag>
    <Tin>
      <clipPath id="morroC"><path d={MORRO} /></clipPath>
      <Hach id="morroH" clip="morroC" x0={560} y0={880} x1={1010} y1={1100} ang={-55} gap={12} sw={2} op={0.5} seed={3} />
      <path d={MORRO} fill="none" stroke={T} strokeWidth={5.5} strokeLinejoin="round" />
      <Grama pts={[[70, 836], [230, 808], [380, 798], [660, 826], [880, 880], [150, 930], [320, 990], [700, 960], [90, 1040], [520, 1050], [820, 1050]]} />
      <Flores pts={[[200, 960], [420, 920], [600, 1010], [90, 900], [760, 1000]]} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- NUVEM COM HARPAS (ideia errada)
const Harpista: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={T} strokeWidth={4} strokeLinejoin="round">
    <path d="M-30 0 C-34 -40 -26 -80 0 -86 C26 -80 34 -40 30 0 Z" fill="#fbf8f1" />
    <circle cx={0} cy={-104} r={20} fill="#f1e2c6" />
    <ellipse cx={0} cy={-130} rx={18} ry={5} fill="none" stroke={COR.ouro} strokeWidth={4} />
    <path d="M18 -10 L22 -70 Q40 -60 44 -30 Z" fill="none" stroke={COR.ouro2} strokeWidth={4} />
    <path d="M-12 -104 l6 0 M6 -104 l6 0" strokeWidth={3} />
  </g>
);
export const NuvemHarpa: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#b9cbd6" opacity={0.7} /></Ag>
    <Tin>
      <Nuvem id="nh1" x0={80} x1={520} yb={420} alt={90} seed={21} />
      <Nuvem id="nh2" x0={1380} x1={1860} yb={380} alt={90} seed={22} />
      <Nuvem id="nh3" x0={640} x1={1000} yb={300} alt={70} seed={23} />
      <Harpista x={230} y={360} s={0.6} /><Harpista x={340} y={356} s={0.55} /><Harpista x={1530} y={330} s={0.6} /><Harpista x={1660} y={326} s={0.55} /><Harpista x={800} y={262} s={0.45} />
      <Nuvem id="nh4" x0={260} x1={1660} yb={1160} alt={360} seed={24} />
    </Tin>
  </g>
);

export const Harpa: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} stroke={T} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-10 30 L-6 -110 Q40 -110 60 -70 Q66 -10 50 30 Z" fill="none" stroke={T} strokeWidth={14} />
    <path d="M-10 30 L-6 -110 Q40 -110 60 -70 Q66 -10 50 30 Z" fill="none" stroke={COR.ouro} strokeWidth={7} />
    <path d="M4 -100 L4 28 M16 -104 L16 28 M28 -100 L28 28 M40 -90 L40 28" stroke={T} strokeWidth={1.6} />
  </g>
);

// ---------------------------------------------------------------- ROLO DE PERGAMINHO
export const Rolo: React.FC<{ titulo?: string; linhas?: string[]; dest?: number }> = ({ titulo = "Apocalipse 21", linhas = [], dest = -1 }) => (
  <g>
    <Papel cor="#d9c7a2" />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#8a6142" opacity={0.35} /></Ag>
    <Tin>
      <path d="M300 170 L1620 160 L1630 930 L290 940 Z" fill="#f4e9cf" stroke={T} strokeWidth={5} />
      <Hach id="roloH" clip="roloC" x0={290} y0={700} x1={1630} y1={940} ang={-12} gap={14} op={0.25} seed={2} />
      <clipPath id="roloC"><path d="M300 170 L1620 160 L1630 930 L290 940 Z" /></clipPath>
      {[[270, 150, 960], [1650, 140, 950]].map(([x, y0, y1]) => (
        <g key={x}>
          <rect x={x - 34} y={y0} width={68} height={y1 - y0} rx={30} fill="#b98a55" stroke={T} strokeWidth={5} />
          <path d={`M${x - 14} ${y0 + 20} L${x - 14} ${y1 - 20}`} stroke={T} strokeWidth={2} opacity={0.6} />
          <rect x={x - 16} y={y0 - 40} width={32} height={44} rx={8} fill="#7a4c2c" stroke={T} strokeWidth={4} />
          <rect x={x - 16} y={y1 - 4} width={32} height={44} rx={8} fill="#7a4c2c" stroke={T} strokeWidth={4} />
        </g>
      ))}
      <text x={960} y={300} fontFamily="Lon" fontSize={92} fill={T} textAnchor="middle">{titulo}</text>
      <path d="M660 330 Q960 345 1260 328" stroke={T} strokeWidth={4} fill="none" />
      {linhas.map((l, i) => (
        <text key={i} x={960} y={440 + i * 92} fontFamily="Cav" fontSize={i === dest ? 74 : 60} fill={i === dest ? COR.verm : T} textAnchor="middle">{l}</text>
      ))}
    </Tin>
  </g>
);

// ---------------------------------------------------------------- TERRA NOVA (campo)
export const Campo: React.FC<{ cinza?: boolean; lago?: boolean; casa?: boolean; parreira?: boolean }> = ({ cinza, lago, casa, parreira }) => {
  const c = (x: string) => (cinza ? "transparent" : x);
  return (
    <g>
      <Papel />
      {!cinza && (
        <Ag ceu>
          <path d="M-40 -40 L1960 -40 L1960 560 L-40 560 Z" fill={COR.azul} opacity={0.6} />
        </Ag>
      )}
      {!cinza && <Brilho cx={1500} cy={170} rx={260} ry={200} cor="#f0c86e" op={0.5} mult />}
      <Tin>
        <circle cx={1500} cy={170} r={70} fill={cinza ? COR.papel : "#f6d77e"} stroke={T} strokeWidth={4.5} />
        <Raios cx={1500} cy={170} de={0} ate={360} n={40} r0={95} r1={170} achata={1} op={0.6} />
        <Nuvem id="cc1" x0={180} x1={560} yb={260} alt={80} seed={31} fill={cinza ? COR.papel : COR.nuvem} />
        <Nuvem id="cc2" x0={820} x1={1140} yb={190} alt={70} seed={32} fill={cinza ? COR.papel : COR.nuvem} />
      </Tin>
      <Ag><path d="M-40 600 L300 420 L520 560 L760 380 L1040 580 L1300 430 L1600 590 L1960 450 L1960 700 L-40 700 Z" fill={c("#8fa0b0")} /></Ag>
      <Tin>
        <path d="M-40 600 L300 420 L520 560 L760 380 L1040 580 L1300 430 L1600 590 L1960 450" fill="none" stroke={T} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M300 420 L340 470 L300 460 L270 480 M760 380 L800 440 L760 430 L730 450 M1300 430 L1340 480 L1300 470" stroke={T} strokeWidth={3} fill="none" />
      </Tin>
      <Terreno id="cp1" d="M-40 640 C300 600 600 660 960 630 C1300 600 1600 650 1960 620 L1960 1120 L-40 1120 Z" cor={c(COR.salvia)} />
      <Ag>
        <path d="M-40 760 C400 720 760 800 1200 760 C1500 735 1760 770 1960 750 L1960 1120 L-40 1120 Z" fill={c("#b4c08f")} opacity={0.8} />
        <path d="M1000 640 C1040 700 900 760 980 830 C1060 900 1240 920 1220 1120 L1500 1120 C1480 940 1300 880 1220 820 C1140 760 1160 690 1080 640 Z" fill={c("#7fa6bf")} />
        {lago && <ellipse cx={560} cy={960} rx={330} ry={70} fill={c("#7fa6bf")} />}
      </Ag>
      <Tin>
        <path d="M1000 640 C1040 700 900 760 980 830 C1060 900 1240 920 1220 1120 M1080 640 C1160 690 1140 760 1220 820 C1300 880 1480 940 1500 1120" stroke={T} strokeWidth={4} fill="none" />
        <Ondas pts={[[1020, 700, 40], [1060, 760, 50], [1100, 850, 60], [1250, 950, 70], [1300, 1040, 80]]} />
        {lago && <ellipse cx={560} cy={960} rx={330} ry={70} fill="none" stroke={T} strokeWidth={4.5} />}
        {lago && <Ondas pts={[[400, 960, 60], [600, 980, 70], [520, 940, 50]]} />}
        <Arvore id="cpa1" x={180} y={700} s={0.9} seed={3} cor={cinza ? COR.papel : "#8fa36f"} />
        <Arvore id="cpa2" x={1720} y={700} s={1.1} seed={5} cor={cinza ? COR.papel : "#7f9a62"} />
        <Arvore id="cpa3" x={1560} y={660} s={0.6} seed={8} cor={cinza ? COR.papel : "#9bb07a"} />
        <Grama pts={[[120, 820], [340, 880], [620, 800], [820, 860], [1600, 820], [1800, 880], [260, 1020], [900, 1000], [1700, 1010]]} />
        {!cinza && <Flores pts={[[300, 840], [700, 900], [860, 1030], [1640, 900], [1780, 980], [120, 980]]} />}
        {casa && (
          <g transform="translate(1340 760)">
            <path d="M-120 0 L-120 -150 L120 -150 L120 0 Z" fill={c("#d8c3a0")} stroke={T} strokeWidth={5} />
            <path d="M-150 -146 L0 -250 L150 -146 Z" fill={c(COR.verm)} stroke={T} strokeWidth={5} strokeLinejoin="round" />
            <path d="M-40 0 L-40 -80 Q0 -110 40 -80 L40 0" fill={c("#7a4c2c")} stroke={T} strokeWidth={4} />
            <rect x={60} y={-120} width={40} height={36} fill={c("#fff3c8")} stroke={T} strokeWidth={4} />
            <path d="M-120 -110 L-60 -110 M-100 -70 L-30 -70 M60 -40 L120 -40 M-120 -30 L-70 -30" stroke={T} strokeWidth={2} />
          </g>
        )}
        {parreira && (
          <g transform="translate(560 800)">
            <path d="M-260 0 L-260 -230 M260 0 L260 -230 M-280 -230 L280 -230 M-280 -200 L280 -200" stroke={T} strokeWidth={8} />
            <path d="M-260 0 L-260 -230 M260 0 L260 -230 M-280 -230 L280 -230" stroke="#8a6142" strokeWidth={3} />
            {Array.from({ length: 9 }, (_, i) => (
              <g key={i} transform={`translate(${-230 + i * 58} -214)`}>
                <path d="M-26 -8 q26 -30 52 0 q-26 24 -52 0 z" fill={c("#7f9a62")} stroke={T} strokeWidth={3} />
                {i % 2 === 0 && [[0, 22], [-9, 34], [9, 34], [0, 46], [-6, 56], [6, 56]].map(([gx, gy], j) => <circle key={j} cx={gx} cy={gy} r={9} fill={c("#7b4f8a")} stroke={T} strokeWidth={2.2} />)}
              </g>
            ))}
          </g>
        )}
      </Tin>
    </g>
  );
};

// ---------------------------------------------------------------- PATMOS
export const Patmos: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={620} fill={COR.azul} opacity={0.6} /></Ag>
    <Ag ceu><rect x={-40} y={540} width={2000} height={600} fill="#5f86a3" opacity={0.85} /></Ag>
    <Tin>
      <Nuvem id="pt1" x0={1200} x1={1700} yb={260} alt={90} seed={41} />
      <Nuvem id="pt2" x0={200} x1={560} yb={200} alt={70} seed={42} />
      <path d="M-40 540 L1960 540" stroke={T} strokeWidth={4} />
      <Ondas pts={[[100, 620, 90], [400, 700, 100], [1500, 640, 90], [1700, 760, 110], [1200, 820, 100], [300, 880, 120], [1600, 960, 120]]} />
      <Terreno id="ptI" d="M300 1120 L380 900 L470 860 L540 760 L640 740 L720 620 L800 640 L880 520 L960 560 L1040 470 L1120 540 L1230 520 L1300 640 L1400 660 L1480 780 L1600 820 L1680 960 L1760 1120 Z" cor="#c2a77e" hach={[1040, 470, 1760, 1120]} />
      <path d="M880 520 L900 640 L860 760 M1040 470 L1060 600 M1230 520 L1210 660 L1260 760 M640 740 L680 860 M1480 780 L1450 900" stroke={T} strokeWidth={3} fill="none" />
      <Terreno id="ptP" d="M840 860 C880 820 1000 810 1080 840 C1110 850 1110 880 1080 890 C980 900 880 900 840 880 Z" cor="#a99070" />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- GLOBO
export const Globo: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#33465c" opacity={0.85} /></Ag>
    <Tin>
      <Estrelas pts={Array.from({ length: 40 }, (_, i) => { const r = rng(50 + i); return [r() * 1920, r() * 1080, 3 + r() * 6] as [number, number, number]; })} sw={2} />
    </Tin>
    <Ag><circle cx={960} cy={560} r={330} fill="#7fa6bf" /></Ag>
    <Ag>
      <path d="M760 360 C820 320 900 330 940 380 C960 430 900 470 880 520 C860 580 900 640 860 700 C820 740 760 700 750 640 C740 560 690 520 700 460 C710 410 730 380 760 360 Z" fill={COR.salvia} />
      <path d="M1020 320 C1100 300 1180 340 1220 400 C1240 460 1180 470 1140 500 C1100 540 1120 600 1080 620 C1040 600 1040 540 1010 500 C980 450 990 360 1020 320 Z" fill={COR.salvia} />
      <path d="M1100 700 C1160 680 1220 720 1210 770 C1180 800 1120 790 1100 760 Z" fill={COR.salvia} />
    </Ag>
    <Tin>
      <circle cx={960} cy={560} r={330} fill="none" stroke={T} strokeWidth={6} />
      <path d="M760 360 C820 320 900 330 940 380 C960 430 900 470 880 520 C860 580 900 640 860 700 C820 740 760 700 750 640 C740 560 690 520 700 460 C710 410 730 380 760 360 Z M1020 320 C1100 300 1180 340 1220 400 C1240 460 1180 470 1140 500 C1100 540 1120 600 1080 620 C1040 600 1040 540 1010 500 C980 450 990 360 1020 320 Z M1100 700 C1160 680 1220 720 1210 770 C1180 800 1120 790 1100 760 Z" fill="none" stroke={T} strokeWidth={4} />
      <clipPath id="glC"><circle cx={960} cy={560} r={330} /></clipPath>
      <Hach id="glH" clip="glC" x0={1000} y0={230} x1={1290} y1={890} ang={60} gap={10} op={0.45} seed={6} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- ÉDEN
export const Eden: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={700} fill="#a8c2b0" opacity={0.6} /></Ag>
    <Brilho cx={960} cy={260} rx={620} ry={360} cor="#f0c86e" op={0.6} mult />
    <Tin><Raios cx={960} cy={300} de={190} ate={350} n={50} r0={300} r1={760} achata={0.9} op={0.45} /></Tin>
    <Terreno id="edT" d="M-40 700 C400 660 800 700 1200 680 C1500 665 1760 690 1960 680 L1960 1120 L-40 1120 Z" cor={COR.salvia} />
    <Ag><path d="M860 680 C900 760 800 860 880 960 C930 1020 900 1080 880 1120 L1060 1120 C1080 1060 1100 1000 1040 930 C980 860 1060 760 1000 680 Z" fill="#7fa6bf" /></Ag>
    <Tin>
      <path d="M860 680 C900 760 800 860 880 960 C930 1020 900 1080 880 1120 M1000 680 C1060 760 980 860 1040 930 C1100 1000 1080 1060 1060 1120" stroke={T} strokeWidth={4} fill="none" />
      <Ondas pts={[[880, 760, 40], [900, 880, 50], [950, 1000, 60]]} />
      <Arvore id="eda1" x={960} y={690} s={1.7} seed={13} cor="#7f9a62" fruto={COR.verm} />
      <Arvore id="eda2" x={280} y={760} s={1.1} seed={14} cor="#8fa36f" fruto={COR.ouro} />
      <Arvore id="eda3" x={1640} y={760} s={1.2} seed={15} cor="#8fa36f" fruto={COR.ouro} />
      <Grama pts={[[120, 860], [420, 900], [700, 820], [1250, 840], [1500, 900], [1800, 880], [300, 1020], [1400, 1020], [1700, 1040]]} />
      <Flores pts={[[200, 920], [520, 980], [1300, 960], [1560, 1000], [1780, 940], [640, 1050]]} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- MAPA DO BRASIL
const BR: [number, number][] = [[5.27, -60.73], [4.5, -59.8], [2.0, -56.5], [2.2, -54.0], [4.4, -51.6], [1.8, -50.0], [-0.1, -50.0], [-1.0, -48.4], [-0.8, -45.0], [-2.5, -44.0], [-2.9, -41.0], [-3.7, -38.5], [-5.1, -36.0], [-7.2, -34.8], [-9.6, -35.6], [-11.5, -37.4], [-13.0, -38.5], [-15.5, -39.0], [-18.0, -39.6], [-20.3, -40.3], [-22.0, -41.0], [-23.0, -43.2], [-23.9, -45.4], [-25.5, -48.5], [-28.5, -48.8], [-30.5, -50.3], [-33.7, -53.4], [-32.0, -53.8], [-30.2, -57.6], [-27.4, -55.0], [-25.6, -54.6], [-24.0, -54.3], [-22.6, -55.7], [-22.2, -58.0], [-19.8, -58.2], [-17.5, -57.7], [-16.2, -60.2], [-13.5, -61.9], [-12.5, -64.3], [-10.0, -65.4], [-9.8, -67.5], [-11.0, -69.6], [-9.4, -72.4], [-7.5, -73.9], [-4.3, -70.0], [-2.2, -69.8], [-1.2, -69.4], [1.7, -69.8], [1.2, -67.1], [2.0, -66.8], [0.8, -65.5], [1.9, -63.5], [4.0, -64.5], [4.5, -62.8]];
export const geo = (lat: number, lon: number): [number, number] => [(lon + 75) * 20 + 560, (5.5 - lat) * 20 + 140];
export const SP = geo(-23.55, -46.63), RECIFE = geo(-8.05, -34.9);
export const Mapa: React.FC = () => {
  const d = "M" + BR.map(([la, lo]) => geo(la, lo).map((v) => v.toFixed(0)).join(" ")).join(" L") + " Z";
  return (
    <g>
      <Papel cor="#e4d3ae" />
      <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#8a6142" opacity={0.25} /></Ag>
      <Ag><rect x={-40} y={-40} width={2000} height={1160} fill="#8fb0c4" opacity={0.45} /></Ag>
      <Ag><path d={d} fill="#b9c48f" /></Ag>
      <Tin>
        <clipPath id="brC"><path d={d} /></clipPath>
        <Hach id="brH" clip="brC" x0={900} y0={300} x1={1400} y1={940} ang={50} gap={12} op={0.3} seed={8} />
        <path d={d} fill="none" stroke={T} strokeWidth={5} strokeLinejoin="round" />
        <Ondas pts={[[1500, 600, 80], [1600, 760, 90], [1450, 900, 80], [300, 500, 70], [250, 800, 80]]} />
        <g transform="translate(1660 220)" stroke={T} strokeWidth={3} fill="none">
          <circle r={56} /><path d="M0 -76 L10 -10 L0 0 L-10 -10 Z M0 76 L10 10 L0 0 L-10 10 Z" fill={T} /><path d="M-76 0 L76 0" />
          <text x={0} y={-86} fontFamily="Lon" fontSize={30} fill={T} stroke="none" textAnchor="middle">N</text>
        </g>
        <text x={210} y={1000} fontFamily="Cav" fontSize={44} fill={T}>Brasil · em escala</text>
      </Tin>
    </g>
  );
};

// ---------------------------------------------------------------- ESCALA DE ALTURA
export const ESC = { chao: 990, pxkm: 0.37 };
export const Escala: React.FC = () => {
  const y = (km: number) => ESC.chao - km * ESC.pxkm;
  return (
    <g>
      <Papel />
      <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#33465c" opacity={0.7} /></Ag>
      <Ag ceu><rect x={-40} y={y(100)} width={2000} height={ESC.chao - y(100) + 200} fill={COR.azul} opacity={0.9} /></Ag>
      <Tin>
        <Estrelas pts={Array.from({ length: 30 }, (_, i) => { const r = rng(70 + i); return [r() * 1920, r() * 800, 3 + r() * 5] as [number, number, number]; })} sw={2} />
        <path d={`M-40 ${y(100)} Q960 ${y(100) - 14} 1960 ${y(100)}`} stroke={T} strokeWidth={2} strokeDasharray="10 10" fill="none" />
        <text x={60} y={y(100) - 12} fontFamily="Cav" fontSize={30} fill={T}>fim do céu azul · 100 km</text>
      </Tin>
      <Terreno id="esT" d={`M-40 ${ESC.chao} L1960 ${ESC.chao} L1960 1120 L-40 1120 Z`} cor={COR.salvia} />
      <Tin>
        <path d={`M300 ${ESC.chao} L306 ${ESC.chao - 4} L312 ${ESC.chao}`} stroke={T} strokeWidth={3} fill="none" />
        <path d={`M306 ${ESC.chao - 8} Q260 ${ESC.chao - 60} 200 ${ESC.chao - 70}`} stroke={T} strokeWidth={2.4} fill="none" />
        <text x={70} y={ESC.chao - 74} fontFamily="Cav" fontSize={34} fill={T}>Everest · 8,8 km</text>
      </Tin>
    </g>
  );
};

/** Estação Espacial desenhada à mão (pequena). */
export const Estacao: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} stroke={T} strokeWidth={3} strokeLinejoin="round">
    <rect x={-70} y={-24} width={50} height={48} fill="#4f7397" /><rect x={20} y={-24} width={50} height={48} fill="#4f7397" />
    <path d="M-70 -8 L-20 -8 M-70 8 L-20 8 M20 -8 L70 -8 M20 8 L70 8" strokeWidth={1.6} />
    <rect x={-20} y={-6} width={40} height={12} fill="#d8d2c4" /><circle cx={0} cy={0} r={10} fill="#ece6da" />
  </g>
);

// ---------------------------------------------------------------- PORTÃO DE PÉROLA
export const Portao: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill={COR.azul} opacity={0.5} /></Ag>
    <Ag><rect x={-40} y={120} width={2000} height={1000} fill="#e2b453" /></Ag>
    <Tin>
      <path d="M-40 120 L1960 120" stroke={T} strokeWidth={6} />
      <path d={Array.from({ length: 13 }, (_, i) => `M-40 ${150 + i * 70} L1960 ${150 + i * 70}`).join(" ")} stroke={T} strokeWidth={2} />
      <path d={Array.from({ length: 13 }, (_, i) => Array.from({ length: 12 }, (_, j) => `M${(j * 180 + (i % 2) * 90) - 40} ${150 + i * 70} L${(j * 180 + (i % 2) * 90) - 40} ${220 + i * 70}`).join(" ")).join(" ")} stroke={T} strokeWidth={2} />
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-40 + i * 90} y={90} width={56} height={40} fill="#e9bf5e" stroke={T} strokeWidth={4} />)}
    </Tin>
    <Ag><path d="M620 1120 L620 520 C620 260 1300 260 1300 520 L1300 1120 Z" fill="#fff6e6" /></Ag>
    <Tin>
      <path d="M560 1120 L560 520 C560 200 1360 200 1360 520 L1360 1120" fill="none" stroke={T} strokeWidth={7} />
      <path d="M620 1120 L620 520 C620 260 1300 260 1300 520 L1300 1120" fill="none" stroke={T} strokeWidth={5} />
      <path d="M700 420 C760 330 900 300 1000 316 M720 520 C760 460 840 430 900 430" stroke="#c9c2b6" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M1240 460 C1220 400 1180 360 1130 340" stroke="#d8d0c4" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M640 1060 C800 1040 1100 1040 1290 1060" stroke={T} strokeWidth={3} fill="none" opacity={0.6} />
    </Tin>
    <Ag><path d="M-40 1000 L1960 1000 L1960 1120 L-40 1120 Z" fill="#e8c36a" /></Ag>
    <Tin><path d="M-40 1000 L1960 1000" stroke={T} strokeWidth={5} /></Tin>
  </g>
);

// ---------------------------------------------------------------- RUA DE OURO (perspectiva)
export const Rua: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={600} fill={COR.azul} opacity={0.45} /></Ag>
    <Brilho cx={960} cy={420} rx={500} ry={300} cor="#f0c86e" op={0.6} mult />
    <Tin><Raios cx={960} cy={440} de={180} ate={360} n={60} r0={120} r1={700} achata={0.8} op={0.4} /></Tin>
    <Ag>
      <path d="M-40 1120 L880 470 L1040 470 L1960 1120 Z" fill="#f0cd72" />
      <path d="M-40 160 L760 420 L760 520 L-40 1120 Z" fill="#e2b453" />
      <path d="M1960 160 L1160 420 L1160 520 L1960 1120 Z" fill="#d29f45" />
    </Ag>
    <Tin>
      <path d="M-40 1120 L880 470 L1040 470 L1960 1120" fill="none" stroke={T} strokeWidth={5} />
      <path d="M-40 160 L760 420 L760 520 M1960 160 L1160 420 L1160 520" fill="none" stroke={T} strokeWidth={5} />
      <path d="M200 1120 L900 470 M500 1120 L930 470 M960 1120 L960 470 M1420 1120 L990 470 M1720 1120 L1020 470" stroke={T} strokeWidth={1.6} opacity={0.5} />
      <path d="M760 520 L1160 520 M560 640 L1360 640 M300 820 L1620 820" stroke={T} strokeWidth={1.6} opacity={0.5} />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 60 + i * 150, s = 1 - i * 0.16;
        return <path key={i} d={`M${x} ${560 - i * 30} L${x} ${330 + i * 22} Q${x + 50 * s} ${270 + i * 30} ${x + 100 * s} ${330 + i * 22 + 26 * s} L${x + 100 * s} ${560 - i * 20}`} fill="#fbf6ea" stroke={T} strokeWidth={3} />;
      })}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 1860 - i * 150, s = 1 - i * 0.16;
        return <path key={i} d={`M${x} ${560 - i * 30} L${x} ${330 + i * 22} Q${x - 50 * s} ${270 + i * 30} ${x - 100 * s} ${330 + i * 22 + 26 * s} L${x - 100 * s} ${560 - i * 20}`} fill="#fbf6ea" stroke={T} strokeWidth={3} />;
      })}
      <path d="M700 760 l20 -6 M1260 900 l26 -8 M820 1000 l30 -8 M1100 700 l16 -4" stroke="#fff7d8" strokeWidth={6} strokeLinecap="round" />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- SALA (discípulos à noite)
export const Sala: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#5b5466" opacity={0.75} /></Ag>
    <Brilho cx={960} cy={540} rx={600} ry={400} cor="#efe0bd" op={0.7} />
    <Tin>
      <path d="M-40 820 L1960 820" stroke={T} strokeWidth={5} />
      <path d={Array.from({ length: 9 }, (_, i) => `M-40 ${120 + i * 80} L1960 ${120 + i * 80}`).join(" ")} stroke={T} strokeWidth={1.6} opacity={0.35} />
      <rect x={1460} y={300} width={280} height={520} fill="#7a4c2c" stroke={T} strokeWidth={6} />
      <path d="M1600 300 L1600 820 M1460 460 L1740 460 M1460 640 L1740 640" stroke={T} strokeWidth={3} />
      <rect x={1430} y={540} width={340} height={30} fill="#5a3a28" stroke={T} strokeWidth={4} />
      <rect x={200} y={250} width={220} height={260} fill="#2b3346" stroke={T} strokeWidth={6} />
      <path d="M310 250 L310 510 M200 380 L420 380" stroke={T} strokeWidth={5} />
      <circle cx={360} cy={320} r={22} fill="#f3eedc" stroke={T} strokeWidth={3} />
      <path d="M-40 820 L1960 820 L1960 1120 L-40 1120 Z" fill="#8a6142" opacity={0.55} />
      <path d={Array.from({ length: 8 }, (_, i) => `M${-40 + i * 300} 820 L${-300 + i * 380} 1120`).join(" ")} stroke={T} strokeWidth={2} opacity={0.5} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- LISTA (o que não vai ter)
export const Lista: React.FC<{ itens: string[]; titulo: string }> = ({ itens, titulo }) => (
  <g>
    <Papel cor="#d9c7a2" />
    <Tin>
      <path d="M520 60 L1400 70 L1390 1040 L530 1030 Z" fill="#f4e9cf" stroke={T} strokeWidth={5} />
      <path d={Array.from({ length: 11 }, (_, i) => `M560 ${250 + i * 72} L1360 ${252 + i * 72}`).join(" ")} stroke="#8fadc0" strokeWidth={2} />
      <path d="M640 80 L636 1020" stroke={COR.verm} strokeWidth={2.5} opacity={0.7} />
      <text x={960} y={190} fontFamily="Lon" fontSize={78} fill={T} textAnchor="middle">{titulo}</text>
      {itens.map((t, i) => <text key={i} x={700} y={330 + i * 120} fontFamily="Cav" fontSize={84} fill={T}>{t}</text>)}
    </Tin>
  </g>
);

// ---------------------------------------------------------------- ESCURO (papel escurecido, um ponto de luz)
export const Escuro: React.FC<{ luz?: [number, number] }> = ({ luz = [960, 260] }) => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#3b4652" opacity={0.95} /></Ag>
    <Brilho cx={luz[0]} cy={luz[1]} rx={300} ry={240} cor="#f3e6c4" op={0.85} />
    <Tin><Raios cx={luz[0]} cy={luz[1]} de={0} ate={360} n={60} r0={60} r1={260} achata={1} op={0.4} cor="#efe3c2" /></Tin>
  </g>
);

// ---------------------------------------------------------------- DESERTO / TENDA / SINAI / FENDA
export const Deserto: React.FC<{ tenda?: boolean; sinaiLuz?: boolean; noite?: boolean }> = ({ tenda, sinaiLuz, noite }) => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={760} fill={noite ? "#4a5263" : "#c9b59a"} opacity={0.7} /></Ag>
    {sinaiLuz && <Brilho cx={1180} cy={160} rx={420} ry={300} cor="#f6d77e" op={0.7} mult />}
    <Montanha id="dsM" pts={[[640, 720], [900, 420], [1040, 300], [1180, 200], [1320, 320], [1500, 480], [1760, 720]]} base={760} cor="#a58c6c" />
    <Montanha id="dsM2" pts={[[-40, 720], [180, 560], [340, 620], [520, 720]]} base={760} cor="#b49c7c" />
    {sinaiLuz && <Tin><Raios cx={1180} cy={170} de={0} ate={360} n={70} r0={120} r1={620} achata={0.8} op={0.5} /></Tin>}
    {sinaiLuz && <Tin><Nuvem id="dsN" x0={940} x1={1440} yb={300} alt={120} seed={61} fill="#efe6d0" /></Tin>}
    <Terreno id="dsT" d="M-40 740 C400 720 900 760 1300 740 C1600 726 1800 740 1960 736 L1960 1120 L-40 1120 Z" cor="#d6bf94" hach={[-40, 900, 1960, 1120]} />
    <Tin>
      <path d="M200 880 q60 -14 120 0 M900 940 q80 -16 160 0 M1500 860 q60 -12 120 0 M600 1040 q90 -18 180 0" stroke={T} strokeWidth={3} fill="none" />
      {tenda && (
        <g transform="translate(560 900)">
          <path d="M-300 0 L-200 -260 L200 -260 L300 0 Z" fill="#c9b08a" stroke={T} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-200 -260 L-160 -310 L160 -310 L200 -260" fill="#b2966e" stroke={T} strokeWidth={5} />
          <path d="M-70 0 L-50 -200 L50 -200 L70 0 Z" fill="#2f2620" stroke={T} strokeWidth={4} />
          <path d="M-250 -120 L250 -120 M-280 -50 L280 -50" stroke={T} strokeWidth={2} opacity={0.5} />
        </g>
      )}
      {tenda && <g><path d="M470 640 C440 460 500 260 560 80 C620 260 680 460 650 640 Z" fill="#f3ead6" stroke={T} strokeWidth={4.5} />
          <path d="M520 560 q20 -30 0 -60 M600 460 q-20 -40 4 -80 M540 340 q16 -30 0 -60 M580 220 q-10 -30 0 -50" stroke={T} strokeWidth={2.6} fill="none" />
          <Nuvem id="tdN" x0={440} x1={680} yb={690} alt={120} seed={63} fill="#f3ead6" /></g>}
    </Tin>
  </g>
);

export const Fenda: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#3e4250" opacity={0.6} /></Ag>
    <Terreno id="fdE" d="M-40 -40 L780 -40 C820 200 760 420 800 640 C830 820 760 980 780 1120 L-40 1120 Z" cor="#8f7d68" hach={[400, -40, 800, 1120]} />
    <Terreno id="fdD" d="M1960 -40 L1140 -40 C1100 200 1170 420 1130 640 C1100 820 1170 980 1150 1120 L1960 1120 Z" cor="#9c8a74" hach={[1130, -40, 1600, 1120]} />
    <Tin>
      <path d="M200 200 l120 60 M300 500 l100 -40 M120 800 l160 40 M1500 260 l-140 60 M1700 600 l-120 -30 M1400 900 l140 40" stroke={T} strokeWidth={3} />
    </Tin>
  </g>
);

export const Transfig: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill={COR.azul} opacity={0.55} /></Ag>
    <Brilho cx={960} cy={420} rx={700} ry={480} cor="#f6e3a0" op={0.8} mult />
    <Brilho cx={960} cy={480} rx={420} ry={360} cor="#fffaf0" op={0.85} />
    <Tin><Raios cx={960} cy={480} de={0} ate={360} n={90} r0={330} r1={900} achata={0.85} op={0.45} /></Tin>
    <Terreno id="tfT" d="M-40 860 C300 820 600 830 960 820 C1300 812 1620 830 1960 850 L1960 1120 L-40 1120 Z" cor="#a9a08a" hach={[1200, 820, 1960, 1120]} />
    <Tin>
      <Nuvem id="tfN1" x0={-60} x1={420} yb={900} alt={120} seed={71} />
      <Nuvem id="tfN2" x0={1500} x1={1990} yb={910} alt={120} seed={72} />
      <Grama pts={[[500, 850], [760, 836], [1180, 836], [1400, 846]]} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- LAMPARINA (close)
export const Lamparina: React.FC = () => (
  <g>
    <Papel />
    <Ag ceu><rect x={-40} y={-40} width={2000} height={1160} fill="#4b4552" opacity={0.75} /></Ag>
    <Brilho cx={960} cy={480} rx={500} ry={380} cor="#f3e2b4" op={0.75} />
    <Tin>
      <path d="M560 800 C560 700 720 650 960 650 C1200 650 1400 690 1430 740 C1460 790 1380 800 1340 800 Z" fill="#c4743f" stroke={T} strokeWidth={6} strokeLinejoin="round" />
      <path d="M1340 800 C1400 760 1480 700 1560 690 C1540 730 1470 790 1400 810 Z" fill="#c4743f" stroke={T} strokeWidth={6} strokeLinejoin="round" />
      <path d="M560 800 L1340 800 C1300 880 1100 920 960 920 C800 920 620 880 560 800 Z" fill="#a65e33" stroke={T} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={940} cy={680} rx={90} ry={22} fill="#2f2620" stroke={T} strokeWidth={4} />
      <path d="M620 760 C700 720 820 700 900 700 M1000 860 C1100 850 1200 830 1280 800" stroke={T} strokeWidth={3} fill="none" opacity={0.7} />
      <rect x={-40} y={920} width={2000} height={200} fill="#6b4630" stroke={T} strokeWidth={5} />
    </Tin>
  </g>
);

// ---------------------------------------------------------------- TELA FINAL
export const Final: React.FC = () => (
  <g>
    <Papel />
    <Ag><rect x={-40} y={-40} width={2000} height={1160} fill={COR.azul} opacity={0.35} /></Ag>
    <Terreno id="fnT" d="M-40 860 C300 830 600 850 960 840 C1300 832 1620 850 1960 846 L1960 1120 L-40 1120 Z" cor={COR.salvia} />
    <Tin>
      <path d="M1040 140 L1800 120 L1820 900 L1050 920 Z" fill="#2f2a2e" stroke={T} strokeWidth={6} />
      <path d="M1200 860 C1180 720 1240 600 1360 560 C1340 500 1380 440 1440 430 C1520 420 1580 470 1590 540 C1680 560 1740 650 1720 760 C1716 800 1700 840 1680 860 Z" fill="#4a3f3a" />
      <path d="M1380 470 C1330 420 1300 360 1340 320 C1380 360 1420 380 1460 380 C1500 380 1540 360 1580 320 C1610 370 1590 420 1550 470" fill="#4a3f3a" />
      <circle cx={1450} cy={520} r={10} fill="#e9b949" /><circle cx={1520} cy={520} r={10} fill="#e9b949" />
      <text x={1430} y={250} fontFamily="Lon" fontSize={70} fill={COR.papelClaro} textAnchor="middle">O DIABO NÃO</text>
      <text x={1430} y={330} fontFamily="Lon" fontSize={70} fill={COR.papelClaro} textAnchor="middle">PODE…</text>
      <text x={1430} y={880} fontFamily="Cav" fontSize={44} fill={COR.ouro} textAnchor="middle">próximo vídeo</text>
    </Tin>
  </g>
);

/** Lista de fundos pré-renderizados (nome → componente). O índice é o quadro na composição Fundos4. */
export const FUNDOS: [string, React.ReactNode][] = [
  ["ceu", <Ceu key="ceu" />],
  ["ceuFundoAlto", <Ceu key="ca" luz={[960, 300]} />],
  ["cidade", <Cidade key="cid" />],
  ["cidadeGrande", <Cidade key="cg" cx={960} top={110} s={1.75} />],
  ["cidadeNoite", <Cidade key="cn" cx={960} top={110} s={1.75} noite />],
  ["nuvensBase", <NuvensBaseCidade key="nb" />],
  ["morro", <Morro key="mo" />],
  ["nuvemHarpa", <NuvemHarpa key="nh" />],
  ["rolo", <Rolo key="ro" titulo="Apocalipse" linhas={["21 · novo céu e nova terra", "21 · a cidade desce", "22 · verão a sua face"]} />],
  ["rolo22", <Rolo key="r22" titulo="Apocalipse 22:4" linhas={["“Contemplarão a sua face,", "e na sua fronte", "estará o nome dele.”"]} dest={0} />],
  ["campo", <Campo key="cp" />],
  ["campoCinza", <Campo key="cpc" cinza />],
  ["campoCasa", <Campo key="cpcasa" casa parreira />],
  ["campoLago", <Campo key="cpl" lago />],
  ["patmos", <Patmos key="pt" />],
  ["globo", <Globo key="gl" />],
  ["eden", <Eden key="ed" />],
  ["mapa", <Mapa key="ma" />],
  ["escala", <Escala key="es" />],
  ["portao", <Portao key="po" />],
  ["rua", <Rua key="ru" />],
  ["sala", <Sala key="sa" />],
  ["lista", <Lista key="li" titulo="Lá não vai ter:" itens={["morte", "luto", "choro", "dor"]} />],
  ["escuro", <Escuro key="esc" />],
  ["tenda", <Deserto key="te" tenda />],
  ["sinai", <Deserto key="si" sinaiLuz />],
  ["fenda", <Fenda key="fe" />],
  ["transfig", <Transfig key="tf" />],
  ["lamparina", <Lamparina key="la" />],
  ["final", <Final key="fi" />],
  ["ceuNoite", <Ceu key="cnt" noite luz={[960, 420]} />],
  // camadas de acabamento (vão por cima de tudo no episódio): papel em multiply e fibras
  ["papelTopo", <g key="pt"><rect width={1920} height={1080} filter="url(#papel)" /><rect width={1920} height={1080} fill="url(#borda)" style={{ mixBlendMode: "multiply" }} /></g>],
  ["fibra", <rect key="fb" width={1920} height={1080} filter="url(#fibra)" />],
];
