// Ep. 23 — parte 1: o CELULAR DE APOSTA (fichas, "BET", sem logo real). Autocontido: a parte 7 copia este arquivo.
// Origem = centro do aparelho (300 x 580 em s=1). `vibra` 0..1 = quanto o celular treme; `a` = tempo (s) para as animações internas.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha;
const FRAME = 30;
const ruido = (n: number) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };

/** ficha de cassino vista de frente */
export const FichaBet: React.FC<{ r?: number; cor?: string; rot?: number }> = ({ r = 34, cor = "#c0412f", rot = 0 }) => (
  <g transform={`rotate(${rot})`}>
    <circle r={r} fill={cor} stroke={L} strokeWidth={4.5} />
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M${Math.cos((i / 8) * 6.2832) * (r - 1)} ${Math.sin((i / 8) * 6.2832) * (r - 1)} L${Math.cos((i / 8) * 6.2832) * (r - 11)} ${Math.sin((i / 8) * 6.2832) * (r - 11)}`} stroke="#fffaf0" strokeWidth={r * 0.2} strokeLinecap="butt" />
    ))}
    <circle r={r * 0.56} fill="none" stroke="#fffaf0" strokeWidth={2.6} strokeDasharray="3 5" />
    <text y={r * 0.2} fontFamily={FONTE.titulo} fontSize={r * 0.62} fill="#fffaf0" textAnchor="middle">$</text>
  </g>
);

const SIMB = ["7", "$", "★", "7", "$"];

export const CelularBet: React.FC<{ a: number; vibra?: number; s?: number }> = ({ a, vibra = 0, s = 1 }) => {
  const f = Math.floor(a * FRAME);
  const jx = (ruido(f * 3.1) - 0.5) * 2 * 9 * vibra, jy = (ruido(f * 5.7 + 2) - 0.5) * 2 * 5 * vibra, jr = (ruido(f * 7.3 + 5) - 0.5) * 2 * 2.2 * vibra;
  // rolos: giram rápido e vão parando um a um (loop de 2,4 s)
  const ciclo = (a % 2.4) / 2.4;
  const rolo = (i: number) => (ciclo > 0.55 + i * 0.12 ? "7" : SIMB[(f + i * 2) % SIMB.length]);
  const ganhou = ciclo > 0.8;
  const pulsa = 1 + 0.05 * Math.sin(a * 9);
  // fichas saltando para fora da tela do celular
  const fichas = [0, 1, 2, 3].map((i) => {
    const per = 0.85 + i * 0.13, ph = ((a + i * 0.37) % per) / per;
    const alt = (46 + i * 12) * (0.6 + 0.4 * Math.min(1, vibra + 0.4));
    const x = (i % 2 ? 1 : -1) * (90 + i * 26) * (ph * 0.8 + 0.2);
    const y = -236 - 4 * alt * ph * (1 - ph);
    return { x, y: y - 130 * (1 - ph) * 0, rot: ph * 400 * (i % 2 ? 1 : -1), cor: ["#c0412f", "#3f6fb5", "#f1c04d", "#3f7d4c"][i], vis: ph < 0.96 };
  });
  return (
    <g transform={`translate(${jx} ${jy}) rotate(${jr}) scale(${s})`}>
      {/* ondas de vibração nos lados */}
      {vibra > 0.05 && [-1, 1].map((l) => (
        <g key={l} stroke={L} strokeWidth={6} strokeLinecap="round" fill="none" opacity={Math.min(1, vibra * 1.3)}>
          <path d={`M${l * 184} -90 Q${l * 206} -60 ${l * 184} -30`} />
          <path d={`M${l * 206} -118 Q${l * 242} -60 ${l * 206} 0`} />
          <path d={`M${l * 228} -146 Q${l * 280} -60 ${l * 228} 30`} />
        </g>
      ))}
      <g filter="url(#t2)">
        {/* corpo */}
        <rect x={-156} y={-296} width={312} height={592} rx={46} fill="#3a3046" stroke={L} strokeWidth={6} />
        <rect x={-150} y={-290} width={300} height={580} rx={42} fill="none" stroke="#5a4b68" strokeWidth={3} />
        {/* tela */}
        <rect x={-130} y={-262} width={260} height={524} rx={26} fill="#1f5a46" stroke={L} strokeWidth={4} />
        <rect x={-130} y={-262} width={260} height={84} rx={26} fill="#2a2236" />
        <rect x={-130} y={-206} width={260} height={28} fill="#2a2236" />
        <rect x={-34} y={-278} width={68} height={14} rx={7} fill={L} />
        {/* título BET */}
        <g transform={`translate(0 ${-196 + Math.sin(a * 4) * 1.5})`}>
          <FichaBetMini x={-82} />
          <text x={22} y={2} fontFamily={FONTE.titulo} fontSize={86} fill="#f4c24d" stroke={L} strokeWidth={5} paintOrder="stroke" textAnchor="middle" letterSpacing={4}>BET</text>
        </g>
        {/* rolos */}
        {[-82, 0, 82].map((x, i) => (
          <g key={i} transform={`translate(${x} -92)`}>
            <rect x={-36} y={-48} width={72} height={96} rx={12} fill="#fffaf0" stroke={L} strokeWidth={4.5} />
            <text x={0} y={22} fontFamily={FONTE.titulo} fontSize={70} fill={rolo(i) === "7" ? "#c0412f" : rolo(i) === "$" ? "#3f7d4c" : "#c18a33"} textAnchor="middle">{rolo(i)}</text>
          </g>
        ))}
        <path d="M-122 -150 L122 -150" stroke="#f4c24d" strokeWidth={3} strokeDasharray="6 8" opacity={0.7} />
        {/* pilha de fichas */}
        <g transform="translate(0 40)">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${Math.sin(a * 5 + i) * 1.5} ${-i * 18 + 24})`}>
              <ellipse rx={64} ry={22} fill={["#c0412f", "#3f6fb5", "#f1c04d", "#c0412f"][i]} stroke={L} strokeWidth={4} />
              <path d="M-64 0 L-64 -4 M64 0 L64 -4" stroke={L} strokeWidth={2} />
              <ellipse rx={44} ry={13} fill="none" stroke="#fffaf0" strokeWidth={3} strokeDasharray="4 7" />
            </g>
          ))}
        </g>
        <text x={0} y={104} fontFamily={FONTE.titulo} fontSize={ganhou ? 62 : 48} fill={ganhou ? "#f4c24d" : "#fffaf0"} stroke={L} strokeWidth={4} paintOrder="stroke" textAnchor="middle" letterSpacing={2}>{ganhou ? "x10!!" : "x2"}</text>
        {/* botão */}
        <g transform={`translate(0 192) scale(${pulsa})`}>
          <rect x={-100} y={-34} width={200} height={68} rx={34} fill="#f4c24d" stroke={L} strokeWidth={5} />
          <text x={0} y={16} fontFamily={FONTE.titulo} fontSize={46} fill={COR.tinta} textAnchor="middle" letterSpacing={2}>APOSTAR</text>
        </g>
        <path d="M-40 246 L40 246" stroke={L} strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      </g>
      {/* fichas que saltam pra fora */}
      <g filter="url(#t2)">
        {fichas.map((c, i) => c.vis && (
          <g key={i} transform={`translate(${c.x} ${c.y}) scale(0.9)`}><FichaBet r={32} cor={c.cor} rot={c.rot} /></g>
        ))}
      </g>
    </g>
  );
};

const FichaBetMini: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} -24)`}>
    <circle r={26} fill="#c0412f" stroke={L} strokeWidth={4} />
    <circle r={15} fill="none" stroke="#fffaf0" strokeWidth={3} strokeDasharray="3 5" />
  </g>
);
