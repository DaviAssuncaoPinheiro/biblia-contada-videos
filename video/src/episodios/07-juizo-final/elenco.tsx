// Elenco novo do ep. 7 (Juízo Final): Bode, Morte, Terra fugindo, livro grande, dívida, presets de rei/mendigo/rico.
// Pés na origem (0,0), de frente, como a Ovelha e a Pessoa.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Pt, PessoaProps } from "../../estilo/personagens";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";

const T = COR.tinta;

/** braço simples (contorno + cor) */
const Br: React.FC<{ de: Pt; ate: Pt; larg: number; cor: string }> = ({ de, ate, larg, cor }) => {
  const mx = (de[0] + ate[0]) / 2, my = (de[1] + ate[1]) / 2 + 14;
  const d = `M${de[0]} ${de[1]} Q${mx} ${my} ${ate[0]} ${ate[1]}`;
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={T} strokeWidth={larg + 9} /><path d={d} stroke={cor} strokeWidth={larg} /></g>;
};

// ---------------------------------------------------------------- BODE (Mt 25:32-33)
export type ExprB = "sonso" | "confuso" | "susto" | "bravo" | "tedio";
export const Bode: React.FC<{ expr?: ExprB; maoE?: Pt; maoD?: Pt; olho?: Pt; piscar?: boolean; objD?: React.ReactNode; suor?: boolean }> = ({
  expr = "sonso", maoE = [-86, -66], maoD = [86, -66], olho = [0, 0], piscar, objD, suor,
}) => {
  const la = "#9a8a78", la2 = "#7f705f", rosto = "#d6c8b4";
  const corpo = "M-70 -42 a26 26 0 0 1 4 -46 a28 28 0 0 1 30 -40 a30 30 0 0 1 72 0 a28 28 0 0 1 30 40 a26 26 0 0 1 4 46 a26 26 0 0 1 -34 22 a40 16 0 0 1 -72 0 a26 26 0 0 1 -34 -22 z";
  const [ox, oy] = olho;
  const lid = expr === "sonso" || expr === "tedio" ? 0.5 : 0;
  const grande = expr === "susto" || expr === "confuso";
  return (
    <g>
      <ellipse cx={4} cy={6} rx={84} ry={12} fill={T} opacity={0.18} />
      <path d={corpo} fill={la} stroke={T} strokeWidth={4.6} strokeLinejoin="round" />
      <path d="M-56 -84 l10 14 M-24 -104 l8 16 M12 -96 l8 16 M42 -76 l8 14 M-44 -50 l8 14 M-6 -60 l8 16 M28 -44 l8 14" stroke={la2} strokeWidth={4} strokeLinecap="round" />
      <path d="M-50 -10 q0 -16 20 -16 q20 0 20 16 q0 8 -20 8 q-20 0 -20 -8 z" fill="#4a3a30" stroke={T} strokeWidth={4.6} />
      <path d="M10 -10 q0 -16 20 -16 q20 0 20 16 q0 8 -20 8 q-20 0 -20 -8 z" fill="#4a3a30" stroke={T} strokeWidth={4.6} />
      <Br de={[-50, -126]} ate={maoE} larg={21} cor={la} />
      <Br de={[50, -126]} ate={maoD} larg={21} cor={la} />
      <circle cx={maoE[0]} cy={maoE[1]} r={12.5} fill="#4a3a30" stroke={T} strokeWidth={4} />
      <circle cx={maoD[0]} cy={maoD[1]} r={12.5} fill="#4a3a30" stroke={T} strokeWidth={4} />
      {objD && <g transform={`translate(${maoD[0]} ${maoD[1]})`}>{objD}</g>}
      {/* chifres */}
      <g stroke={T} strokeWidth={4.6} strokeLinejoin="round">
        <path d="M-30 -246 C-50 -300 -100 -300 -112 -262 C-92 -282 -64 -270 -50 -236 Z" fill="#d9c9a6" />
        <path d="M30 -246 C50 -300 100 -300 112 -262 C92 -282 64 -270 50 -236 Z" fill="#d9c9a6" />
      </g>
      {/* orelhas horizontais */}
      <path d="M-50 -214 C-90 -226 -120 -214 -122 -200 C-104 -192 -76 -196 -50 -196 Z" fill={la} stroke={T} strokeWidth={4.6} strokeLinejoin="round" />
      <path d="M50 -214 C90 -226 120 -214 122 -200 C104 -192 76 -196 50 -196 Z" fill={la} stroke={T} strokeWidth={4.6} strokeLinejoin="round" />
      {/* cabeça alongada + barbicha */}
      <path d="M-50 -232 C-56 -264 56 -264 50 -232 C58 -190 40 -150 0 -146 C-40 -150 -58 -190 -50 -232 Z" fill={rosto} stroke={T} strokeWidth={4.6} strokeLinejoin="round" />
      <path d="M-12 -150 C-10 -120 -4 -104 4 -94 C8 -112 14 -130 12 -150 Z" fill={la2} stroke={T} strokeWidth={3.6} strokeLinejoin="round" />
      <path d="M-34 -244 q34 -16 68 0" stroke={la2} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* olhos amarelos com pupila deitada */}
      {[-20, 20].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={-208} rx={grande ? 15 : 13} ry={grande ? 14 : 12} fill="#f2d36b" stroke={T} strokeWidth={3.4} />
          {piscar ? <path d={`M${x - 13} -208 l26 0`} stroke={T} strokeWidth={4} /> : <rect x={x - 8 + ox} y={-211 + oy} width={16} height={6} rx={3} fill={T} />}
          {lid > 0 && !piscar && <path d={`M${x - 14} -212 q14 -10 28 0 l0 -6 q-14 -10 -28 0 z`} fill={rosto} stroke={T} strokeWidth={3} />}
        </g>
      ))}
      {/* sobrancelhas */}
      <path d={{ sonso: "M-34 -226 l24 6 M10 -220 l24 -6", confuso: "M-34 -230 q12 -8 24 0 M10 -224 l24 2", susto: "M-34 -232 q12 -8 24 -2 M10 -234 q12 -6 24 2", bravo: "M-34 -230 l24 10 M10 -220 l24 -10", tedio: "M-34 -222 l24 0 M10 -222 l24 0" }[expr]}
        stroke={T} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* focinho e boca */}
      <path d="M-7 -176 q7 -4 14 0" stroke={T} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      {expr === "sonso" && <path d="M-16 -162 q18 12 32 -4" stroke={T} strokeWidth={3.6} fill="none" strokeLinecap="round" />}
      {expr === "tedio" && <path d="M-12 -160 l24 0" stroke={T} strokeWidth={3.6} strokeLinecap="round" />}
      {expr === "bravo" && <path d="M-14 -158 q14 -8 28 0" stroke={T} strokeWidth={3.6} fill="none" strokeLinecap="round" />}
      {(expr === "confuso" || expr === "susto") && <ellipse cx={2} cy={-160} rx={expr === "susto" ? 10 : 6} ry={expr === "susto" ? 12 : 7} fill="#6e2f2a" stroke={T} strokeWidth={3} />}
      {suor && <path d="M60 -246 q8 14 0 20 q-8 -6 0 -20 z" fill="#bcd6e6" stroke={T} strokeWidth={2.4} />}
    </g>
  );
};

// ---------------------------------------------------------------- MORTE (Ap 20:14) — encapuzada, cartoon, foice
export const Morte: React.FC<{ expr?: "ri" | "susto"; maoE?: Pt; maoD?: Pt; foice?: boolean }> = ({ expr = "ri", maoE = [-90, -150], maoD = [100, -170], foice = true }) => (
  <g strokeLinejoin="round">
    <ellipse cx={0} cy={6} rx={90} ry={12} fill={T} opacity={0.18} />
    {foice && (
      <g transform={`translate(${maoD[0]} ${maoD[1]})`}>
        <path d="M0 150 L10 -200" stroke={T} strokeWidth={16} strokeLinecap="round" />
        <path d="M0 150 L10 -200" stroke="#8b6a4a" strokeWidth={8} strokeLinecap="round" />
        <path d="M10 -200 C-60 -250 -170 -230 -210 -160 C-150 -200 -70 -200 10 -170 Z" fill="#c9ced4" stroke={T} strokeWidth={5} />
      </g>
    )}
    <path d="M-90 0 C-96 -120 -84 -230 -50 -300 C-30 -340 30 -340 50 -300 C84 -230 96 -120 90 0 Q60 -14 30 0 Q0 -14 -30 0 Q-60 -14 -90 0 Z" fill="#4b4a55" stroke={T} strokeWidth={5} />
    <Br de={[-50, -200]} ate={maoE} larg={24} cor="#4b4a55" />
    <Br de={[50, -200]} ate={maoD} larg={24} cor="#4b4a55" />
    <circle cx={maoE[0]} cy={maoE[1]} r={12} fill="#ece6da" stroke={T} strokeWidth={4} />
    <circle cx={maoD[0]} cy={maoD[1]} r={12} fill="#ece6da" stroke={T} strokeWidth={4} />
    {/* rosto de caveirinha dentro do capuz */}
    <path d="M-44 -230 C-44 -296 44 -296 44 -230 C44 -200 30 -186 0 -184 C-30 -186 -44 -200 -44 -230 Z" fill="#2a2830" stroke={T} strokeWidth={4} />
    <path d="M-34 -236 C-34 -282 34 -282 34 -236 C34 -214 22 -204 0 -202 C-22 -204 -34 -214 -34 -236 Z" fill="#ece6da" stroke={T} strokeWidth={3.6} />
    {expr === "susto" ? (
      <g><circle cx={-13} cy={-246} r={10} fill={T} /><circle cx={13} cy={-246} r={10} fill={T} /><circle cx={-10} cy={-249} r={3} fill="#fff" /><circle cx={16} cy={-249} r={3} fill="#fff" /><ellipse cx={0} cy={-216} rx={7} ry={8} fill={T} /></g>
    ) : (
      <g><path d="M-22 -244 q9 -8 18 0 q-9 6 -18 0 z M4 -244 q9 -8 18 0 q-9 6 -18 0 z" fill={T} /><path d="M-14 -220 q14 10 28 0" stroke={T} strokeWidth={3} fill="none" /><path d="M-8 -219 l0 6 M0 -217 l0 6 M8 -219 l0 6" stroke={T} strokeWidth={2} /></g>
    )}
  </g>
);

// ---------------------------------------------------------------- TERRA COM PERNAS (Ap 20:11 "a terra e o céu fugiram")
export const TerraFoge: React.FC<{ a: number; corre?: number; susto?: boolean }> = ({ a, corre = 0, susto = true }) => {
  const p = Math.sin(a * 26) * 26 * corre;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((l) => (
        <g key={l}>
          <path d={`M${l * 40} 100 L${l * 40 + (l * p)} 190`} stroke={T} strokeWidth={14} />
          <ellipse cx={l * 40 + l * p + 14} cy={196} rx={26} ry={12} fill="#7a4c2c" stroke={T} strokeWidth={4} />
        </g>
      ))}
      <circle r={130} fill="#6f95a8" stroke={T} strokeWidth={6} />
      <path d="M-100 -40 C-60 -90 -10 -70 -20 -20 C-30 20 -80 30 -100 -10 Z M30 -100 C80 -90 110 -40 80 -10 C50 10 20 -20 30 -100 Z M10 40 C60 30 90 60 60 100 C20 120 -10 80 10 40 Z" fill="#8fa56e" stroke={T} strokeWidth={4} />
      <ellipse cx={-36} cy={-4} rx={18} ry={susto ? 24 : 18} fill="#fff" stroke={T} strokeWidth={4} />
      <ellipse cx={36} cy={-4} rx={18} ry={susto ? 24 : 18} fill="#fff" stroke={T} strokeWidth={4} />
      <circle cx={-32} cy={-8} r={8} fill={T} /><circle cx={40} cy={-8} r={8} fill={T} />
      <ellipse cx={0} cy={56} rx={susto ? 16 : 10} ry={susto ? 20 : 8} fill="#6e2f2a" stroke={T} strokeWidth={4} />
      <path d="M140 -60 q14 18 0 28 q-14 -10 0 -28 z" fill="#bcd6e6" stroke={T} strokeWidth={3} />
    </g>
  );
};

/** nuvem com pernas (o céu fugindo) */
export const NuvemFoge: React.FC<{ a: number; corre?: number }> = ({ a, corre = 0 }) => {
  const p = Math.sin(a * 26 + 1) * 22 * corre;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((l) => <path key={l} d={`M${l * 50} 40 L${l * 50 + l * p} 110`} stroke={T} strokeWidth={12} />)}
      <path d="M-150 40 a50 50 0 0 1 20 -80 a70 70 0 0 1 120 -30 a60 60 0 0 1 110 30 a46 46 0 0 1 20 80 Z" fill="#fffdf6" stroke={T} strokeWidth={6} />
      <circle cx={-30} cy={0} r={10} fill={T} /><circle cx={30} cy={0} r={10} fill={T} />
      <ellipse cx={0} cy={22} rx={10} ry={12} fill="#6e2f2a" stroke={T} strokeWidth={3} />
    </g>
  );
};

// ---------------------------------------------------------------- LIVRO GRANDE ABERTO (Ap 20:12)
export const LivroGrande: React.FC<{ w?: number; h?: number; abre?: number; titulo?: string; capa?: string; brilho?: number; esq?: React.ReactNode; dir?: React.ReactNode; linhas?: number }> = ({
  w = 900, h = 560, abre = 1, titulo, capa = "#7a3d32", brilho = 0, esq, dir, linhas = 9,
}) => {
  const k = Math.max(0.02, abre);
  return (
    <g strokeLinejoin="round">
      {brilho > 0 && <Brilho cx={0} cy={0} rx={w * 0.8} ry={h * 0.9} cor="#fff1c4" op={0.85 * brilho} />}
      <path d={`M${-w / 2 - 24} ${-h / 2 + 10} L${w / 2 + 24} ${-h / 2 + 10} L${w / 2 + 30} ${h / 2 + 26} L${-w / 2 - 30} ${h / 2 + 26} Z`} fill={capa} stroke={T} strokeWidth={6} transform={`scale(${k} 1)`} />
      <g transform={`scale(${k} 1)`}>
        <path d={`M0 ${-h / 2 + 18} C${-w * 0.2} ${-h / 2 - 10} ${-w * 0.4} ${-h / 2} ${-w / 2} ${-h / 2 + 6} L${-w / 2} ${h / 2} C${-w * 0.4} ${h / 2 - 6} ${-w * 0.2} ${h / 2 - 16} 0 ${h / 2 + 12} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={5} />
        <path d={`M0 ${-h / 2 + 18} C${w * 0.2} ${-h / 2 - 10} ${w * 0.4} ${-h / 2} ${w / 2} ${-h / 2 + 6} L${w / 2} ${h / 2} C${w * 0.4} ${h / 2 - 6} ${w * 0.2} ${h / 2 - 16} 0 ${h / 2 + 12} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={5} />
        {!esq && Array.from({ length: linhas }, (_, i) => <path key={"e" + i} d={`M${-w / 2 + 50} ${-h / 2 + 70 + i * ((h - 120) / linhas)} L${-50} ${-h / 2 + 76 + i * ((h - 120) / linhas)}`} stroke={T} strokeWidth={3} opacity={0.35} />)}
        {!dir && Array.from({ length: linhas }, (_, i) => <path key={"d" + i} d={`M${50} ${-h / 2 + 76 + i * ((h - 120) / linhas)} L${w / 2 - 50} ${-h / 2 + 70 + i * ((h - 120) / linhas)}`} stroke={T} strokeWidth={3} opacity={0.35} />)}
      </g>
      {abre > 0.9 && esq && <g transform={`translate(${-w / 4} 0)`}>{esq}</g>}
      {abre > 0.9 && dir && <g transform={`translate(${w / 4} 0)`}>{dir}</g>}
      {titulo && <text x={0} y={-h / 2 - 20} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={T}>{titulo}</text>}
    </g>
  );
};

/** livro fechado em pé (pilha de livros) */
export const LivroFechado: React.FC<{ cor?: string; w?: number; h?: number; rot?: number }> = ({ cor = "#7a3d32", w = 120, h = 300, rot = 0 }) => (
  <g transform={`rotate(${rot})`} strokeLinejoin="round" stroke={T} strokeWidth={5}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill={cor} />
    <path d={`M${-w / 2 + 10} ${-h + 40} L${w / 2 - 10} ${-h + 40} M${-w / 2 + 10} ${-50} L${w / 2 - 10} ${-50}`} stroke={COR.ouro} strokeWidth={6} />
  </g>
);

// ---------------------------------------------------------------- DÍVIDA (Cl 2:14) — pago 0..1 risca as linhas e mostra o carimbo
export const Divida: React.FC<{ itens: string[]; riscado?: number; titulo?: string }> = ({ itens, riscado = 0, titulo = "DÍVIDA" }) => {
  const h = 160 + itens.length * 66;
  return (
    <g strokeLinejoin="round">
      <path d={`M-260 ${-h / 2} L260 ${-h / 2 - 8} L268 ${h / 2} L-266 ${h / 2 + 6} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={6} />
      <text x={0} y={-h / 2 + 70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={56} fill={COR.verm}>{titulo}</text>
      {itens.map((t, i) => {
        const y = -h / 2 + 140 + i * 66;
        const r = Math.max(0, Math.min(1, riscado * itens.length - i));
        return (
          <g key={i}>
            <text x={-210} y={y} fontFamily={FONTE.titulo} fontSize={40} fill={T}>{t}</text>
            {r > 0 && <path d={`M-220 ${y - 12} L${-220 + 440 * r} ${y - 16}`} stroke={COR.verm} strokeWidth={8} strokeLinecap="round" />}
          </g>
        );
      })}
    </g>
  );
};

/** lágrima grande */
export const Lagrima: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <path transform={`scale(${s})`} d="M0 -60 C20 -20 40 0 40 24 C40 50 20 64 0 64 C-20 64 -40 50 -40 24 C-40 0 -20 -20 0 -60 Z" fill="#bcd6e6" stroke={T} strokeWidth={5} strokeLinejoin="round" />
);

/** chamas animadas (fileira) */
export const Labaredas: React.FC<{ a: number; x0: number; x1: number; y: number; n?: number; alt?: number }> = ({ a, x0, x1, y, n = 9, alt = 140 }) => (
  <g strokeLinejoin="round">
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + ((x1 - x0) * i) / (n - 1), h = alt * (0.7 + 0.3 * Math.sin(a * 9 + i * 1.7)), b = Math.sin(a * 11 + i) * 14;
      return <path key={i} d={`M${x - 46} ${y} Q${x - 40 + b} ${y - h * 0.6} ${x + b} ${y - h} Q${x + 30 + b} ${y - h * 0.5} ${x + 46} ${y} Z`} fill={i % 2 ? "#f6c35a" : "#ef8a3a"} stroke={T} strokeWidth={4} />;
    })}
  </g>
);

// presets de gente na fila
export const REI: Omit<PessoaProps, "id"> = { tunica: "#7a3d6a", manto: { cor: "#c0392b", cor2: "#8e2a20", tipo: "capa" }, cabelo: "#3a2618", barba: "cheia", cabeloTipo: "curto" };
export const MENDIGO: Omit<PessoaProps, "id"> = { tunica: "#a59a88", tunicaSombra: true, cabelo: "#5a4636", barba: "longa", barbaCor: "#6b5a48", cabeloTipo: "longo", idade: 0.5 };
export const RICO: Omit<PessoaProps, "id"> = { tunica: "#d9b84a", manto: { cor: "#3f6f9e", tipo: "faixa" }, cabelo: "#2a1d17", barba: "curta", cabeloTipo: "curto" };
export const JOVEM: Omit<PessoaProps, "id"> = { tunica: "#d98b6a", cabelo: "#2a1d17", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#e8d9b9" };
