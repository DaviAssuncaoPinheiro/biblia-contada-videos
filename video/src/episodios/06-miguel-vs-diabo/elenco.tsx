// Elenco do ep. 6 ("O dia em que Miguel expulsou o diabo do céu"): Miguel (rig completo), o dragão de 7 cabeças,
// o príncipe da Pérsia (variação da Sombra), presets de Daniel e do homem de linho, e objetos.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Pessoa, PessoaProps, Pt } from "../../estilo/personagens";
import { Sombra } from "../05-teste-dinamica/elenco";

const T_ = COR.tinta;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** pop com overshoot (0→1, passa um pouco e volta) */
export const popK = (k: number) => {
  const x = c01(k);
  if (x >= 1) return 1;
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

// ---------------------------------------------------------------- presets
export const DANIEL: Omit<PessoaProps, "id"> = { tunica: "#4f6f9e", manto: { cor: "#e9dcc0", cor2: "#d7c7a3", tipo: "faixa" }, cabelo: "#e8e2d6", barba: "longa", barbaCor: "#f1ece2", idade: 0.8, cabeloTipo: "lenco", lenco: "#f1e6cc" };
export const LINHO: Omit<PessoaProps, "id"> = { tunica: "#fffdf6", brilho: 0.9, cabelo: "#e9c46a", barba: "nenhuma", cabeloTipo: "curto" };
export const POVO = (i: number): Omit<PessoaProps, "id"> => ([
  { tunica: "#c9a46a", manto: { cor: "#7a6a4e", tipo: "xale" }, cabelo: "#3a2618", barba: "curta", cabeloTipo: "curto" },
  { tunica: "#d9b3a8", manto: { cor: "#8f3427", tipo: "xale" }, cabelo: "#5a3923", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#e8d9b9" },
  { tunica: "#a9b6a0", manto: { cor: "#5f7466", tipo: "faixa" }, cabelo: "#2a1d17", barba: "cheia", cabeloTipo: "curto" },
  { tunica: "#b8a3b6", manto: { cor: "#6d6aa0", tipo: "xale" }, cabelo: "#6b4630", barba: "nenhuma", cabeloTipo: "longo" },
  { tunica: "#e0c98f", manto: { cor: "#4f6a7f", tipo: "capa" }, cabelo: "#d8d0c2", barba: "longa", barbaCor: "#e6dfd2", idade: 0.7, cabeloTipo: "curto" },
] as Omit<PessoaProps, "id">[])[i % 5];
/** cinto de ouro do homem de linho (Dn 10:5) — por cima da Pessoa */
export const CintoOuro: React.FC = () => (
  <g stroke={T_} strokeWidth={4} strokeLinejoin="round">
    <path d="M-80 -150 C-30 -140 30 -140 80 -150 L82 -126 C30 -116 -30 -116 -82 -126 Z" fill={COR.ouro} />
    <rect x={-14} y={-152} width={28} height={30} rx={4} fill="#f3d27a" />
  </g>
);

// ---------------------------------------------------------------- ESPADA (cabo na origem, lâmina para cima; gire com rot)
export const Espada: React.FC<{ rot?: number; brilho?: number; comp?: number }> = ({ rot = 0, brilho = 0, comp = 300 }) => (
  <g transform={`rotate(${rot})`} strokeLinejoin="round">
    {brilho > 0 && <g opacity={brilho}><path d={`M-26 -40 L0 ${-comp - 50} L26 -40 Z`} fill="#fff6d0" opacity={0.6} /><ellipse cx={0} cy={-comp * 0.55} rx={46} ry={comp * 0.6} fill="#fff3c4" opacity={0.35} /></g>}
    <path d={`M-15 -36 L-13 ${-comp + 30} L0 ${-comp} L13 ${-comp + 30} L15 -36 Z`} fill="#e8eef2" stroke={T_} strokeWidth={5} />
    <path d={`M0 -44 L0 ${-comp + 26}`} stroke="#b9c6cf" strokeWidth={3} />
    <path d="M-58 -36 C-40 -48 40 -48 58 -36 C40 -26 -40 -26 -58 -36 Z" fill={COR.ouro} stroke={T_} strokeWidth={4.5} />
    <rect x={-9} y={-30} width={18} height={50} rx={6} fill={COR.couro} stroke={T_} strokeWidth={4} />
    <circle cx={0} cy={26} r={12} fill={COR.ouro} stroke={T_} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- ASAS de Miguel (maiores, com batida)
/** bat: ângulo extra de cada asa (positivo = sobe). abre 0..1 */
export const AsasM: React.FC<{ abre?: number; bat?: number; cor?: string; s?: number }> = ({ abre = 1, bat = 0, cor = "#fbf6ea", s = 1.25 }) => (
  <g stroke={T_} strokeWidth={4.5} strokeLinejoin="round" transform={`translate(0 -235) scale(${s}) translate(0 235)`}>
    {[-1, 1].map((l) => (
      <g key={l} transform={`scale(${l} 1) rotate(${-38 * (1 - abre) - bat} 30 -230)`}>
        <path d="M30 -240 C110 -350 250 -390 340 -330 C320 -300 300 -276 268 -262 C292 -240 282 -206 250 -194 C262 -170 240 -142 206 -140 C214 -118 190 -96 160 -102 C120 -120 70 -160 30 -200 Z" fill={cor} />
        <path d="M60 -246 C140 -296 230 -326 316 -324 M78 -222 C150 -250 210 -252 256 -240 M100 -196 C150 -206 190 -200 224 -184 M120 -170 C150 -172 170 -164 190 -150" stroke={T_} strokeWidth={2.2} fill="none" opacity={0.55} />
        <path d="M40 -232 C90 -300 170 -340 250 -350" stroke="#e8dcc0" strokeWidth={10} fill="none" opacity={0.7} />
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------- MIGUEL
export type ExprM = "calmo" | "firme" | "grita" | "sorri" | "fala";
export type MiguelProps = {
  expr?: ExprM; boca?: number; olho?: Pt; piscar?: boolean; maoE?: Pt; maoD?: Pt;
  asas?: number; bat?: number; espada?: "mao" | "nenhuma" | "bainha"; espRot?: number; espBrilho?: number; luzMao?: number; manto?: number;
};
const AZUL_M = "#3f6f9e", AZUL_M2 = "#2f5679", OURO_M = "#e2b44a", OURO_M2 = "#b98a2a";
/** Miguel: pés em (0,0), rosto em (0,-318) como a Pessoa. Espada na mão direita (maoD), girando com espRot (0 = para cima). */
export const Miguel: React.FC<MiguelProps> = ({
  expr = "calmo", boca, olho = [0, 0], piscar, maoE = [-96, -150], maoD = [100, -130], asas = 1, bat = 0, espada = "mao", espRot = 0, espBrilho = 0, luzMao = 0, manto = 0,
}) => {
  const ex: PessoaProps["expr"] = expr === "sorri" ? "sorriso" : expr === "fala" ? "fala" : expr === "grita" ? "espanto" : "calmo";
  return (
    <g>
      <AsasM abre={asas} bat={bat} />
      {/* manto azul atrás (balança com `manto`) */}
      <path d={`M-58 -248 C-110 -180 ${-130 - manto} -80 ${-120 - manto * 1.4} 6 L${110 + manto * 0.6} 6 C120 -80 104 -180 58 -248 Z`} fill={AZUL_M} stroke={T_} strokeWidth={4.5} strokeLinejoin="round" />
      <path d={`M-70 -150 C-90 -100 ${-96 - manto} -40 ${-100 - manto * 1.2} 0`} stroke={AZUL_M2} strokeWidth={6} fill="none" />
      <Pessoa id="miguel" tunica="#f3ead4" cabelo="#d9a441" cabeloTipo="curto" barba="nenhuma" pele="#eab991" expr={ex} boca={boca} olho={olho} piscar={piscar} maoE={maoE} maoD={maoD} tunicaSombra={false} />
      {/* armadura: peitoral, cinturão, saiote de tiras, ombreiras */}
      <g stroke={T_} strokeWidth={4.5} strokeLinejoin="round">
        <path d="M-54 -250 C-66 -210 -70 -176 -66 -146 C-30 -134 30 -134 66 -146 C70 -176 66 -210 54 -250 C30 -262 -30 -262 -54 -250 Z" fill={OURO_M} />
        <path d="M-40 -226 C-20 -206 20 -206 40 -226 M-44 -190 C-20 -176 20 -176 44 -190" stroke={OURO_M2} strokeWidth={4} fill="none" />
        <path d="M-70 -150 C-30 -138 30 -138 70 -150 L72 -128 C30 -118 -30 -118 -72 -128 Z" fill={COR.couro} />
        {[-60, -36, -12, 12, 36].map((x) => <path key={x} d={`M${x} -124 L${x + 2} -76 L${x + 22} -76 L${x + 22} -122 Z`} fill={OURO_M} strokeWidth={3.5} />)}
        <ellipse cx={-56} cy={-238} rx={30} ry={22} fill={OURO_M} transform="rotate(-18 -56 -238)" />
        <ellipse cx={56} cy={-238} rx={30} ry={22} fill={OURO_M} transform="rotate(18 56 -238)" />
        <path d="M-6 -222 L6 -222 L6 -168 L-6 -168 Z M-22 -200 L22 -200 L22 -190 L-22 -190 Z" fill="#fff3c4" strokeWidth={2.5} />
      </g>
      {/* tiara dourada */}
      <path d="M-38 -344 C-20 -356 20 -356 38 -344" stroke={T_} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M-38 -344 C-20 -356 20 -356 38 -344" stroke={OURO_M} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* sobrancelhas de decisão */}
      {(expr === "firme" || expr === "grita") && (
        <g stroke={T_} strokeWidth={4.5} strokeLinecap="round"><path d={`M${-24 + olho[0]} -338 L${-6 + olho[0]} -332`} /><path d={`M${6 + olho[0]} -332 L${24 + olho[0]} -338`} /></g>
      )}
      {/* mão erguida com luz */}
      {luzMao > 0 && <g opacity={luzMao}><circle cx={maoE[0]} cy={maoE[1]} r={70} fill="#fff3c4" opacity={0.7} /><circle cx={maoE[0]} cy={maoE[1]} r={40} fill="#fffaf0" /></g>}
      {espada === "mao" && <g transform={`translate(${maoD[0]} ${maoD[1]})`}><Espada rot={espRot} brilho={espBrilho} /></g>}
      {espada === "bainha" && <g transform="translate(-70 -110) rotate(200)"><Espada comp={220} /></g>}
      {espada === "mao" && <circle cx={maoD[0]} cy={maoD[1]} r={15} fill="#eab991" stroke={T_} strokeWidth={4} />}
    </g>
  );
};

// ---------------------------------------------------------------- DRAGÃO VERMELHO (Ap 12:3)
const DR = { corpo: "#c0392b", corpo2: "#8e2a20", ventre: "#e8b27a", olho: "#f2c14e", chifre: "#f1e3c4" };
export type ExprD = "bravo" | "ruge" | "tonto" | "medo";
const CabecaDragao: React.FC<{ boca: number; expr: ExprD; chifres: number; esp?: boolean }> = ({ boca, expr, chifres, esp }) => (
  <g transform={esp ? "scale(-1 1)" : undefined} strokeLinejoin="round">
    {/* chifres */}
    {chifres >= 1 && <path d="M-20 -46 Q-34 -92 -6 -104 Q-14 -80 2 -50 Z" fill={DR.chifre} stroke={T_} strokeWidth={4} />}
    {chifres >= 2 && <path d="M22 -44 Q36 -88 62 -92 Q44 -74 40 -40 Z" fill={DR.chifre} stroke={T_} strokeWidth={4} />}
    {/* cabeça + focinho */}
    <path d="M-52 -10 C-58 -50 -30 -66 6 -64 C40 -62 70 -44 96 -30 C110 -22 108 4 92 8 C60 14 20 20 -20 22 C-44 22 -50 10 -52 -10 Z" fill={DR.corpo} stroke={T_} strokeWidth={5} />
    {/* mandíbula (abre) */}
    <path d={`M-30 14 C0 ${24 + boca * 40} 60 ${20 + boca * 44} 92 ${8 + boca * 30} L88 8 C50 16 10 20 -30 14 Z`} fill={DR.corpo2} stroke={T_} strokeWidth={4.5} />
    {boca > 0.15 && <path d={`M40 14 l6 ${8 + boca * 6} l6 ${-8 - boca * 6} l6 ${8 + boca * 6} l6 ${-8 - boca * 6} l6 ${8 + boca * 6} l6 -10`} fill="#f4efe3" stroke={T_} strokeWidth={2} />}
    <circle cx={84} cy={-22} r={4} fill={T_} />
    {/* olho */}
    {expr === "tonto" ? (
      <path d="M2 -36 a4 4 0 1 1 6 3 a9 9 0 1 1 -14 -6 a14 14 0 1 1 20 9" stroke={DR.olho} strokeWidth={5} fill="none" strokeLinecap="round" />
    ) : (
      <g>
        <ellipse cx={4} cy={-34} rx={expr === "medo" ? 18 : 15} ry={expr === "medo" ? 20 : 16} fill={DR.olho} stroke={T_} strokeWidth={3} />
        <ellipse cx={8} cy={-33} rx={4} ry={10} fill={T_} />
        {expr !== "medo" && <path d="M-16 -58 L30 -40 L28 -54 Z" fill={DR.corpo} stroke={T_} strokeWidth={3} />}
      </g>
    )}
  </g>
);
/** Dragão: pés em (0,0), corpo até y≈-420; 7 pescoços em leque saindo de (0,-400).
 *  cabecas 0..7 (fracionário = pop da cabeça seguinte) · boca 0..1 · fase: ondulação de pescoços e cauda · asas 0..1 */
export const Dragao: React.FC<{ cabecas?: number; boca?: number; fase?: number; expr?: ExprD; asas?: number; cauda?: number; chifres?: boolean }> = ({
  cabecas = 7, boca = 0.2, fase = 0, expr = "bravo", asas = 1, cauda = 0, chifres = true,
}) => {
  const base: Pt = [0, -380];
  const nChifres = [2, 1, 2, 1, 2, 1, 1]; // = 10
  const heads = Array.from({ length: 7 }, (_, i) => {
    const ang = ((-160 + i * (140 / 6)) * Math.PI) / 180;
    const w = Math.sin(fase * 1.3 + i * 0.9) * 0.08;
    const R = 250 + (i % 2 ? 30 : 0);
    const p: Pt = [base[0] + Math.cos(ang + w) * R, base[1] + Math.sin(ang + w) * R];
    const mid: Pt = [base[0] + Math.cos(ang - w * 2) * R * 0.5 + Math.sin(fase + i) * 10, base[1] + Math.sin(ang - w * 2) * R * 0.5];
    return { i, p, mid, esp: Math.cos(ang) < 0, k: popK(cabecas - i) };
  });
  const tw = Math.sin(fase) * 30 + cauda;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={0} cy={10} rx={220} ry={22} fill={T_} opacity={0.15} />
      {/* asas de morcego */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`scale(${l} 1) rotate(${-30 * (1 - asas)} 80 -320)`}>
          <path d="M80 -320 C180 -470 360 -520 470 -470 C430 -430 420 -390 440 -340 C390 -360 350 -330 340 -290 C300 -310 260 -290 250 -250 C200 -270 140 -270 100 -250 Z" fill={DR.corpo2} stroke={T_} strokeWidth={5} />
          <path d="M100 -300 L470 -470 M120 -280 L440 -340 M130 -264 L340 -290" stroke={T_} strokeWidth={3} opacity={0.6} />
        </g>
      ))}
      {/* cauda */}
      <path d={`M120 -110 C260 -80 380 ${-40 + tw * 0.3} 480 ${-120 + tw} C560 ${-180 + tw} 600 ${-260 + tw} 560 ${-320 + tw * 1.2}`} stroke={T_} strokeWidth={56} fill="none" strokeLinecap="round" />
      <path d={`M120 -110 C260 -80 380 ${-40 + tw * 0.3} 480 ${-120 + tw} C560 ${-180 + tw} 600 ${-260 + tw} 560 ${-320 + tw * 1.2}`} stroke={DR.corpo} strokeWidth={44} fill="none" strokeLinecap="round" />
      <path d={`M560 ${-320 + tw * 1.2} l-40 -10 l34 -60 l34 56 z`} fill={DR.corpo2} stroke={T_} strokeWidth={4.5} />
      {/* pescoços */}
      {heads.filter((h) => h.k > 0.01).map((h) => (
        <g key={h.i}>
          <path d={`M${base[0]} ${base[1]} Q${h.mid[0]} ${h.mid[1]} ${base[0] + (h.p[0] - base[0]) * h.k} ${base[1] + (h.p[1] - base[1]) * h.k}`} stroke={T_} strokeWidth={58} fill="none" strokeLinecap="round" />
          <path d={`M${base[0]} ${base[1]} Q${h.mid[0]} ${h.mid[1]} ${base[0] + (h.p[0] - base[0]) * h.k} ${base[1] + (h.p[1] - base[1]) * h.k}`} stroke={DR.corpo} strokeWidth={46} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* corpo */}
      <path d="M-190 -40 C-230 -200 -160 -400 0 -420 C160 -400 230 -200 190 -40 C120 0 -120 0 -190 -40 Z" fill={DR.corpo} stroke={T_} strokeWidth={6} />
      <path d="M-100 -60 C-120 -180 -80 -320 0 -340 C80 -320 120 -180 100 -60 C60 -40 -60 -40 -100 -60 Z" fill={DR.ventre} stroke={T_} strokeWidth={4} />
      {[-300, -250, -200, -150, -100].map((y) => <path key={y} d={`M${-70 - (y + 300) * 0.06} ${y} Q0 ${y + 16} ${70 + (y + 300) * 0.06} ${y}`} stroke={T_} strokeWidth={2.5} fill="none" opacity={0.5} />)}
      {/* patas */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`scale(${l} 1)`}>
          <path d="M110 -60 C140 -40 150 -10 140 6 L80 6 C80 -20 90 -40 110 -60 Z" fill={DR.corpo} stroke={T_} strokeWidth={5} />
          <path d="M86 6 l-6 14 M106 6 l0 16 M126 6 l8 14" stroke={T_} strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
      {/* cabeças */}
      {heads.filter((h) => h.k > 0.01).map((h) => (
        <g key={h.i} transform={`translate(${base[0] + (h.p[0] - base[0]) * h.k} ${base[1] + (h.p[1] - base[1]) * h.k}) scale(${0.85 * h.k})`}>
          <CabecaDragao boca={boca * (0.7 + 0.3 * Math.sin(h.i * 2.1))} expr={expr} chifres={chifres ? nChifres[h.i] : 0} esp={h.esp} />
        </g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- PRÍNCIPE DA PÉRSIA (Sombra coroada, com capa roxa)
export const Principe: React.FC<React.ComponentProps<typeof Sombra> & { capa?: number }> = ({ capa = 0, ...p }) => (
  <g>
    <path d={`M-96 -200 C-150 -140 ${-170 - capa} -60 ${-180 - capa} 4 L${180 + capa} 4 C170 -60 150 -140 96 -200 Z`} fill="#4b3a63" stroke={T_} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M-120 -110 C-140 -70 ${-150 - capa} -30 ${-156 - capa} 0`} stroke="#6a5487" strokeWidth={8} fill="none" />
    <Sombra {...p} />
    <g transform="translate(0 -266)" stroke={T_} strokeWidth={4.5} strokeLinejoin="round">
      <path d="M-56 0 L-62 -54 L-30 -26 L0 -66 L30 -26 L62 -54 L56 0 Z" fill="#c9a14a" />
      <circle cx={0} cy={-26} r={8} fill={COR.verm} /><circle cx={-36} cy={-14} r={5} fill="#4f7397" /><circle cx={36} cy={-14} r={5} fill="#4f7397" />
    </g>
  </g>
);

// ---------------------------------------------------------------- OBJETOS
/** calendário com dias riscados (n dias, riscados até `riscados`, com destaque) */
export const CalendarioDias: React.FC<{ titulo?: string; n?: number; riscados?: number; destaque?: number; cor?: string }> = ({ titulo = "DANIEL ORANDO", n = 21, riscados = 0, destaque = -1, cor = COR.verm }) => (
  <g strokeLinejoin="round">
    <path d="M-330 -250 L330 -258 L338 250 L-336 258 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={6} />
    <path d="M-330 -250 L330 -258 L331 -176 L-331 -168 Z" fill={cor} stroke={T_} strokeWidth={5} />
    <text x={0} y={-196} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={COR.papelClaro}>{titulo}</text>
    {Array.from({ length: n }, (_, i) => {
      const x = -270 + (i % 7) * 90, y = -100 + Math.floor(i / 7) * 120;
      const r = c01(riscados - i);
      return (
        <g key={i}>
          {i === destaque && <circle cx={x} cy={y - 14} r={44} fill="none" stroke={COR.verm} strokeWidth={6} />}
          <text x={x} y={y} textAnchor="middle" fontFamily={FONTE.mao} fontSize={54} fill={T_}>{i + 1}</text>
          {r > 0 && <path d={`M${x - 30} ${y - 40} L${x - 30 + 60 * r} ${y - 40 + 50 * r}`} stroke={COR.verm} strokeWidth={7} strokeLinecap="round" />}
        </g>
      );
    })}
  </g>
);

/** placar de estádio */
export const Placar: React.FC<{ a?: string; b?: string; ra?: string; rb?: string; pisca?: boolean }> = ({ a = "DEUS", b = "DIABO", ra = "0", rb = "0", pisca }) => (
  <g strokeLinejoin="round">
    <path d="M-20 140 L-20 300 M20 140 L20 300" stroke={T_} strokeWidth={14} />
    <path d="M-440 -150 L440 -158 L446 150 L-444 156 Z" fill="#2f3b45" stroke={T_} strokeWidth={7} />
    <path d="M-410 -124 L410 -130 L414 124 L-412 128 Z" fill="#1f272e" stroke={T_} strokeWidth={3} />
    <text x={-220} y={-50} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={60} fill="#f6edd8">{a}</text>
    <text x={220} y={-50} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={60} fill="#f6edd8">{b}</text>
    <text x={-220} y={90} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={130} fill={pisca ? "#f2c14e" : "#e8b27a"}>{ra}</text>
    <text x={0} y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={80} fill="#f6edd8">X</text>
    <text x={220} y={90} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={130} fill={pisca ? "#f2c14e" : "#e8b27a"}>{rb}</text>
  </g>
);

/** lista de nomes (pergaminho). nomes: texto ou null = linha borrada. destaque: índice que brilha */
export const ListaNomes: React.FC<{ nomes: (string | null)[]; titulo?: string; destaque?: number; mostra?: number; brilho?: number; ouro?: number }> = ({ nomes, titulo = "VENCERAM O DIABO", destaque = -1, mostra = 99, brilho = 0, ouro = -1 }) => {
  const h = 150 + nomes.length * 74;
  return (
    <g strokeLinejoin="round">
      <path d={`M-300 ${-h / 2} L300 ${-h / 2 - 6} L306 ${h / 2} L-304 ${h / 2 + 6} Z`} fill={COR.papelClaro} stroke={T_} strokeWidth={6} />
      <rect x={-330} y={-h / 2 - 34} width={660} height={44} rx={22} fill="#c9a87a" stroke={T_} strokeWidth={5} />
      <rect x={-330} y={h / 2 - 10} width={660} height={44} rx={22} fill="#c9a87a" stroke={T_} strokeWidth={5} />
      <text x={0} y={-h / 2 + 76} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill={COR.verm}>{titulo}</text>
      {nomes.map((n, i) => {
        if (i >= mostra) return null;
        const y = -h / 2 + 150 + i * 74;
        const dest = i === destaque;
        return (
          <g key={i}>
            {dest && brilho > 0 && <rect x={-260} y={y - 52} width={520} height={68} rx={14} fill="#fff3c4" opacity={brilho} stroke={COR.ouro} strokeWidth={4} />}
            {n === null
              ? <path d={`M-200 ${y - 16} q40 -10 80 0 q40 10 80 0 q40 -10 80 0 q40 10 80 0`} stroke={T_} strokeWidth={5} fill="none" opacity={0.4} strokeLinecap="round" />
              : <text x={0} y={y} textAnchor="middle" fontFamily={FONTE.mao} fontSize={dest ? 62 : 50} fill={i === ouro ? COR.ouro2 : T_}>{n}</text>}
          </g>
        );
      })}
    </g>
  );
};

/** prato com carne */
export const Carne: React.FC = () => (
  <g stroke={T_} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={20} rx={150} ry={40} fill="#e8dcc0" />
    <path d="M-90 10 C-100 -50 -20 -80 40 -60 C100 -40 110 0 80 20 C30 34 -60 34 -90 10 Z" fill="#b5654a" />
    <path d="M-50 -20 q30 -16 70 -4 M-30 6 q30 -10 60 0" stroke="#e8b27a" strokeWidth={5} fill="none" />
    <path d="M70 -30 L130 -70" strokeWidth={14} stroke={T_} strokeLinecap="round" /><path d="M70 -30 L130 -70" strokeWidth={7} stroke="#f4efe3" strokeLinecap="round" />
  </g>
);
/** taça de vinho */
export const Taca: React.FC = () => (
  <g stroke={T_} strokeWidth={5} strokeLinejoin="round">
    <path d="M-70 -140 L70 -140 C70 -60 40 -30 0 -26 C-40 -30 -70 -60 -70 -140 Z" fill="#e2c37a" />
    <path d="M-62 -110 L62 -110 C58 -60 34 -40 0 -36 C-34 -40 -58 -60 -62 -110 Z" fill="#7a2232" />
    <path d="M0 -26 L0 40 M-50 50 C-30 36 30 36 50 50 Z" fill="#e2c37a" />
  </g>
);

/** pá */
export const Pa: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`} stroke={T_} strokeLinejoin="round">
    <path d="M0 0 L0 -220" strokeWidth={16} strokeLinecap="round" /><path d="M0 0 L0 -220" strokeWidth={8} stroke="#a8743f" strokeLinecap="round" />
    <path d="M-24 -230 L24 -230 L24 -244 L-24 -244 Z" fill="#a8743f" strokeWidth={4} />
    <path d="M-40 0 L40 0 L44 60 C30 96 -30 96 -44 60 Z" fill="#9aa4aa" strokeWidth={5} />
  </g>
);

/** túmulo de pedra (monte com pedra) */
export const Tumulo: React.FC<{ altar?: number }> = ({ altar = 0 }) => (
  <g stroke={T_} strokeWidth={5} strokeLinejoin="round">
    <path d="M-170 0 C-160 -70 -90 -110 0 -112 C90 -110 160 -70 170 0 Z" fill="#8f8574" />
    <path d="M-60 0 C-60 -40 60 -40 60 0 Z" fill="#3a2e28" />
    {altar > 0 && (
      <g opacity={altar}>
        <path d="M-130 -110 L130 -110 L130 -150 L-130 -150 Z" fill="#d9c7a2" />
        <path d="M-40 -150 L-40 -330 L40 -330 L40 -150 Z" fill="#d9c7a2" />
        {/* estátua de Moisés (silhueta com cajado) */}
        <path d="M-30 -330 C-36 -380 -20 -410 0 -410 C20 -410 36 -380 30 -330 Z M0 -410 m-22 -24 a22 26 0 1 0 44 0 a22 26 0 1 0 -44 0" fill="#e9dfc6" />
        <path d="M44 -330 L52 -470" strokeWidth={8} strokeLinecap="round" />
        <path d="M-160 -60 q-20 -40 10 -60 M160 -60 q20 -40 -10 -60" stroke={COR.ouro} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** ampulheta; areia 0..1 (quanto falta em cima) */
export const Ampulheta: React.FC<{ areia?: number; a?: number }> = ({ areia = 0.15, a = 0 }) => (
  <g stroke={T_} strokeWidth={6} strokeLinejoin="round">
    <rect x={-130} y={-260} width={260} height={30} rx={8} fill={COR.couro} />
    <rect x={-130} y={230} width={260} height={30} rx={8} fill={COR.couro} />
    <path d="M-100 -230 C-100 -90 -16 -40 -16 0 C-16 40 -100 90 -100 230 L100 230 C100 90 16 40 16 0 C16 -40 100 -90 100 -230 Z" fill="#e3eef2" opacity={0.95} />
    <path d={`M${-70 * areia - 16} ${-60 - 120 * areia} C-50 -40 -16 -20 -10 -4 L10 -4 C16 -20 50 -40 ${70 * areia + 16} ${-60 - 120 * areia} Z`} fill="#e2b44a" strokeWidth={3} />
    <path d={`M-96 226 C-90 ${200 - 120 * (1 - areia)} 90 ${200 - 120 * (1 - areia)} 96 226 Z`} fill="#e2b44a" strokeWidth={3} />
    <path d={`M0 0 L0 ${220 - 100 * (1 - areia)}`} stroke="#e2b44a" strokeWidth={5} strokeDasharray={`10 ${8 + Math.sin(a * 20) * 3}`} />
    <path d="M-110 -260 L-110 260 M110 -260 L110 260" stroke={COR.couro} strokeWidth={12} />
  </g>
);

/** lupa */
export const Lupa: React.FC<{ r?: number }> = ({ r = 110 }) => (
  <g stroke={T_} strokeLinejoin="round">
    <path d={`M${r * 0.7} ${r * 0.7} L${r * 1.9} ${r * 1.9}`} strokeWidth={36} strokeLinecap="round" />
    <path d={`M${r * 0.7} ${r * 0.7} L${r * 1.9} ${r * 1.9}`} strokeWidth={24} stroke={COR.couro} strokeLinecap="round" />
    <circle r={r} fill="#e8f2f6" opacity={0.35} strokeWidth={14} />
    <circle r={r} fill="none" stroke={COR.ouro} strokeWidth={8} />
    <path d={`M${-r * 0.6} ${-r * 0.3} q${r * 0.2} ${-r * 0.35} ${r * 0.55} ${-r * 0.4}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/** cartão de batalha (referência + título + desenho dentro) */
export const CartaoBatalha: React.FC<{ n: number; ref_: string; titulo: string; children?: React.ReactNode; escuro?: boolean; check?: number }> = ({ n, ref_, titulo, children, escuro, check = 0 }) => (
  <g strokeLinejoin="round">
    <path d="M-200 -260 L200 -266 L206 260 L-204 266 Z" fill={escuro ? "#3c3346" : COR.papelClaro} stroke={T_} strokeWidth={7} />
    <circle cx={-150} cy={-210} r={40} fill={COR.verm} stroke={T_} strokeWidth={5} />
    <text x={-150} y={-192} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={COR.papelClaro}>{n}</text>
    <text x={60} y={-196} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill={escuro ? COR.ouro : COR.verm}>{ref_}</text>
    <g>{children}</g>
    <text x={0} y={226} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={escuro ? COR.papelClaro : T_}>{titulo}</text>
    {check > 0 && (
      <g opacity={c01(check * 3)} transform={`translate(130 -60) scale(${popK(check)})`}>
        <circle r={60} fill="#5f8a62" stroke={T_} strokeWidth={6} />
        <path d="M-28 0 L-6 24 L32 -24" stroke={COR.papelClaro} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    )}
  </g>
);

/** coluna de luz (de cima) — k 0..1 */
export const ColunaLuz: React.FC<{ x: number; y: number; k: number; larg?: number }> = ({ x, y, k, larg = 260 }) => {
  if (k <= 0.01) return null;
  return (
    <g opacity={Math.min(1, k * 1.5)}>
      <path d={`M${x - larg * 0.35} -100 L${x + larg * 0.35} -100 L${x + larg / 2} ${y} L${x - larg / 2} ${y} Z`} fill="#fff3c4" opacity={0.75} />
      <path d={`M${x - larg * 0.18} -100 L${x + larg * 0.18} -100 L${x + larg * 0.26} ${y} L${x - larg * 0.26} ${y} Z`} fill="#fffdf2" />
      <ellipse cx={x} cy={y} rx={larg * 0.8} ry={50} fill="#fff3c4" opacity={0.8} />
    </g>
  );
};

/** faíscas de choque de espadas (t0 = choque) */
export const Faiscas: React.FC<{ a: number; t: number; x: number; y: number; n?: number; r?: number }> = ({ a, t, x, y, n = 12, r = 160 }) => {
  const s = a - t;
  if (s < 0 || s > 0.45) return null;
  const k = s / 0.45;
  return (
    <g stroke="#f6c94a" strokeWidth={6 * (1 - k) + 2} strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const g = (i / n) * Math.PI * 2 + i * 0.3, r0 = r * (0.2 + k * 0.8), r1 = r0 + 40 * (1 - k);
        return <line key={i} x1={x + Math.cos(g) * r0} y1={y + Math.sin(g) * r0 + k * k * 60} x2={x + Math.cos(g) * r1} y2={y + Math.sin(g) * r1 + k * k * 60} />;
      })}
    </g>
  );
};

/** diabinho (Sombra pequena) — atalho */
export const Diabinho: React.FC<{ expr?: React.ComponentProps<typeof Sombra>["expr"]; fase?: number }> = ({ expr = "susto", fase = 0 }) => (
  <g transform="scale(0.45)"><Sombra expr={expr} fase={fase} maoE={[-130, -150]} maoD={[130, -150]} /></g>
);
