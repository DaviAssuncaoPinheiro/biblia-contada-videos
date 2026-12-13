// Elenco e objetos novos do ep. 8 (traço Tinta e Papel). Personagens reaproveitam Pessoa/Ovelha com presets novos.
import React from "react";
import { staticFile } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { PessoaProps } from "../../estilo/personagens";
import { Hach, Raios, rng } from "../../estilo/pecas";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";

const T = COR.tinta;
type Pre = Omit<PessoaProps, "id">;

// ---------------------------------------------------------------- PERSONAGENS (presets)
export const ABRAAO = (velho = 0.75): Pre => ({ tunica: "#b8946a", manto: { cor: "#6b4a3a", tipo: "capa" }, cabelo: "#e4ddd0", barba: "longa", barbaCor: "#efe9de", idade: velho, cabeloTipo: "lenco", lenco: "#e2d2ae", cajado: true });
export const SARA = (velho = 0.7): Pre => ({ tunica: "#9a6a8a", manto: { cor: "#e2d2ae", tipo: "xale" }, cabelo: "#d9d2c4", barba: "nenhuma", idade: velho, cabeloTipo: "lenco", lenco: "#c9a46a" });
export const JONAS: Pre = { tunica: "#7d8f9a", manto: { cor: "#4f6a7f", tipo: "xale" }, cabelo: "#3a2618", barba: "cheia", cabeloTipo: "curto" };
export const MARUJO = (i: number): Pre => ([
  { tunica: "#c9a46a", cabelo: "#2a1d17", barba: "cheia", cabeloTipo: "lenco", lenco: COR.verm },
  { tunica: "#a9b6a0", cabelo: "#5a3923", barba: "curta", cabeloTipo: "lenco", lenco: "#4f7397" },
  { tunica: "#d2c3a5", cabelo: "#3a2618", barba: "nenhuma", cabeloTipo: "curto" },
] as Pre[])[i % 3];
export const JOSE = (gov = false): Pre => gov
  ? { tunica: "#fbf8f1", manto: { cor: COR.ouro, cor2: COR.ouro2, tipo: "faixa" }, cabelo: "#2a1d17", barba: "nenhuma", cabeloTipo: "curto" }
  : { tunica: "#a89a82", tunicaSombra: true, cabelo: "#2a1d17", barba: "curta", cabeloTipo: "curto" };
export const COPEIRO: Pre = { tunica: "#f1ead8", manto: { cor: "#3f6f9e", tipo: "faixa" }, cabelo: "#1f1612", barba: "nenhuma", cabeloTipo: "curto" };
export const IRMAO = (i: number): Pre => ([
  { tunica: "#8a6a4a", manto: { cor: "#5b4636", tipo: "xale" }, cabelo: "#2a1d17", barba: "cheia", cabeloTipo: "curto" },
  { tunica: "#6f7f5a", cabelo: "#3a2618", barba: "cheia", cabeloTipo: "lenco", lenco: "#c9b68f" },
] as Pre[])[i % 2];
export const MERCADOR: Pre = { tunica: "#c46a3a", manto: { cor: "#3f7f86", tipo: "capa" }, cabelo: "#1f1612", barba: "longa", cabeloTipo: "lenco", lenco: "#e8d9b9" };
export const MAE: Pre = { tunica: "#b56a5a", manto: { cor: "#e8d9b9", tipo: "xale" }, cabelo: "#3a2618", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#5f7f8a" };
export const PAI: Pre = { tunica: "#d8c8a6", manto: { cor: "#6b4a3a", tipo: "capa" }, cabelo: "#e4ddd0", barba: "longa", barbaCor: "#efe9de", idade: 0.7, cabeloTipo: "curto" };
export const FILHO = (vestido = false): Pre => vestido
  ? { tunica: "#fbf8f1", manto: { cor: COR.verm, cor2: COR.verm2, tipo: "capa" }, cabelo: "#3a2618", barba: "curta", cabeloTipo: "curto" }
  : { tunica: "#8f8470", tunicaSombra: true, cabelo: "#3a2618", barba: "curta", cabeloTipo: "longo" };

// ---------------------------------------------------------------- LISTA DOS SEUS ERROS (rolo que desce do céu)
export const ERROS = ["MENTI DE NOVO", "PROMETI E NÃO CUMPRI", "GRITEI COM QUEM AMO", "DESISTI DE ORAR", "VOLTEI PRO MESMO ERRO", "DUVIDEI DE DEUS", "FALHEI DE NOVO", "…"];
/** topo no (0,0); `comp` = quanto desenrolou (px). `apaga` 0..1 some as linhas; `x` marca de caneta vermelha. */
export const ListaErros: React.FC<{ comp: number; apaga?: number; larg?: number; marcas?: number; titulo?: string }> = ({ comp, apaga = 0, larg = 460, marcas = 0, titulo = "SEUS ERROS" }) => {
  const w = larg / 2;
  const n = Math.max(0, Math.min(ERROS.length, Math.floor((comp - 120) / 64)));
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w} 0 L${w} 0 L${w + 6} ${comp} L${-w - 4} ${comp + 4} Z`} fill="#f2e3c0" stroke={T} strokeWidth={5} />
      <path d={`M${-w + 16} 6 L${-w + 18} ${comp}`} stroke={T} strokeWidth={2} opacity={0.35} />
      <text x={0} y={78} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={54} fill={COR.verm}>{titulo}</text>
      <path d={`M${-w + 40} 98 L${w - 40} 94`} stroke={COR.verm} strokeWidth={4} />
      {ERROS.slice(0, n).map((t, i) => {
        const y = 160 + i * 64;
        const some = Math.max(0, Math.min(1, apaga * ERROS.length - i));
        return (
          <g key={i} opacity={1 - some}>
            <text x={-w + 40} y={y} fontFamily={FONTE.mao} fontSize={44} fill={T}>{t}</text>
            {i < marcas && <path d={`M${w - 70} ${y - 34} L${w - 40} ${y - 4} M${w - 40} ${y - 34} L${w - 70} ${y - 4}`} stroke={COR.verm} strokeWidth={7} strokeLinecap="round" />}
          </g>
        );
      })}
      {/* rolos: em cima e embaixo */}
      <rect x={-w - 30} y={-22} width={larg + 60} height={40} rx={20} fill="#c9a87a" stroke={T} strokeWidth={5} />
      <rect x={-w - 30} y={comp - 16} width={larg + 60} height={40} rx={20} fill="#c9a87a" stroke={T} strokeWidth={5} />
      {[-w - 30, w + 30].map((x) => <circle key={x} cx={x} cy={comp + 4} r={16} fill="#8b5a35" stroke={T} strokeWidth={4} />)}
    </g>
  );
};

/** rolo fechado com fita (o que afunda no mar) */
export const RoloFechado: React.FC<{ s?: number; texto?: boolean }> = ({ s = 1, texto = true }) => (
  <g transform={`scale(${s})`} stroke={T} strokeWidth={5} strokeLinejoin="round">
    <rect x={-170} y={-46} width={340} height={92} rx={40} fill="#f2e3c0" />
    <ellipse cx={-170} cy={0} rx={22} ry={46} fill="#c9a87a" />
    <ellipse cx={170} cy={0} rx={22} ry={46} fill="#c9a87a" />
    <path d="M-20 -46 L-20 46 M10 -46 L10 46" stroke={COR.verm} strokeWidth={10} />
    {texto && <text x={-100} y={14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill={COR.verm} stroke="none">ERROS</text>}
  </g>
);

// ---------------------------------------------------------------- SELO DE CERA (as 4 coisas)
export const Selo: React.FC<{ n: string | number; cor?: string; r?: number; racha?: number; rot?: number; interroga?: boolean }> = ({ n, cor = COR.verm, r = 110, racha = 0, rot = 0, interroga }) => {
  const g = rng(typeof n === "number" ? n * 7 + 3 : 9);
  const pts = Array.from({ length: 14 }, (_, i) => { const t = (i / 14) * Math.PI * 2, k = 1 + (g() - 0.5) * 0.14; return `${(Math.cos(t) * r * k).toFixed(1)} ${(Math.sin(t) * r * k).toFixed(1)}`; });
  return (
    <g transform={`rotate(${rot})`} strokeLinejoin="round">
      <path d={`M${pts.join(" L")} Z`} fill={cor} stroke={T} strokeWidth={6} />
      <circle r={r * 0.72} fill="none" stroke={COR.verm2} strokeWidth={7} />
      <circle r={r * 0.72} fill="none" stroke={T} strokeWidth={2.4} opacity={0.6} />
      <path d={`M${-r * 0.5} ${-r * 0.62} Q${-r * 0.2} ${-r * 0.82} ${r * 0.2} ${-r * 0.72}`} stroke="#e2846c" strokeWidth={7} fill="none" strokeLinecap="round" />
      <text x={0} y={r * 0.3} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 0.95} fill="#f6e2c8">{interroga ? "?" : n}</text>
      {racha > 0 && <path d={`M${-r * 0.1} ${-r} L${r * 0.05} ${-r * 0.4} L${-r * 0.2} 0 L${r * 0.1} ${r * 0.5}`} stroke={T} strokeWidth={5} fill="none" strokeDasharray={`${300 * racha} 400`} />}
    </g>
  );
};

/** fio que liga dois selos (promessa amarrada) */
export const Fio: React.FC<{ de: [number, number]; ate: [number, number]; k?: number }> = ({ de, ate, k = 1 }) => {
  const mx = (de[0] + ate[0]) / 2, my = Math.max(de[1], ate[1]) + 80;
  return <path d={`M${de[0]} ${de[1]} Q${mx} ${my} ${ate[0]} ${ate[1]}`} stroke={COR.ouro2} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={`${1400 * k} 1400`} />;
};

// ---------------------------------------------------------------- GRANDE PEIXE (Jn 1:17) — virado para a esquerda; boca 0..1
export const PeixeGrande: React.FC<{ boca?: number; olho?: [number, number]; cauda?: number; bochecha?: boolean }> = ({ boca = 0, olho = [0, 0], cauda = 0, bochecha }) => {
  const ab = boca * 34;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* cauda */}
      <g transform={`rotate(${cauda * 14} 440 -10)`}>
        <path d="M420 -20 C480 -60 520 -170 600 -210 C590 -120 570 -60 600 -10 C570 30 590 110 610 190 C530 150 480 60 420 20 Z" fill="#5d7f8c" stroke={T} strokeWidth={7} />
        <path d="M440 -10 C500 -60 540 -120 580 -170 M440 0 C510 40 550 100 590 160" stroke={T} strokeWidth={2.6} fill="none" opacity={0.6} />
      </g>
      {/* corpo */}
      <path d="M-380 -40 C-360 -200 -120 -280 120 -250 C320 -224 440 -110 450 -10 C440 90 320 190 120 210 C-80 230 -300 170 -360 70 Z" fill="#6f92a0" stroke={T} strokeWidth={8} />
      <clipPath id="pxCorpo"><path d="M-380 -40 C-360 -200 -120 -280 120 -250 C320 -224 440 -110 450 -10 C440 90 320 190 120 210 C-80 230 -300 170 -360 70 Z" /></clipPath>
      <g clipPath="url(#pxCorpo)">
        <path d="M-400 40 C-200 120 100 140 460 40 L460 260 L-400 260 Z" fill="#d9d2b8" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-320 + i * 80} 120 L${-300 + i * 80} 200`} stroke={T} strokeWidth={3} opacity={0.55} />)}
        <Hach id="pxH" clip="pxCorpo" x0={-100} y0={-260} x1={460} y1={30} ang={-40} gap={11} op={0.35} />
        {Array.from({ length: 12 }, (_, i) => { const x = -120 + (i % 6) * 80, y = -170 + Math.floor(i / 6) * 70; return <path key={`e${i}`} d={`M${x} ${y} q20 18 40 0`} stroke={T} strokeWidth={2.6} fill="none" opacity={0.5} />; })}
      </g>
      {/* guelras e barbatanas */}
      <path d="M-170 -150 C-140 -80 -140 0 -180 60 M-140 -140 C-110 -80 -110 0 -150 50" stroke={T} strokeWidth={4} fill="none" />
      <path d="M-60 90 C-20 150 60 180 120 170 C80 130 30 100 -10 80 Z" fill="#5d7f8c" stroke={T} strokeWidth={6} />
      <path d="M80 -246 C120 -320 200 -340 260 -330 C220 -290 200 -260 190 -232 Z" fill="#5d7f8c" stroke={T} strokeWidth={6} />
      {/* boca: mandíbula de baixo gira */}
      <g transform={`rotate(${-ab} -230 40)`}>
        <path d="M-380 -40 C-360 40 -320 80 -230 60" fill="none" stroke={T} strokeWidth={0} />
      </g>
      {boca > 0.02 && (
        <path d={`M-372 -30 C-330 ${-30 + ab * 2} -280 ${10 + ab * 3.2} -220 ${30 + ab * 2.2} C-300 ${50 + ab * 3.8} -360 ${50 + ab * 3.6} -390 ${40 + ab * 4.4} Z`} fill="#4a2228" stroke={T} strokeWidth={7} />
      )}
      {boca > 0.02 && <path d={`M-360 ${28 + ab * 3} C-320 ${10 + ab * 2.6} -280 ${24 + ab * 2.6} -250 ${40 + ab * 2.2}`} fill="#c86a6a" stroke={T} strokeWidth={4} />}
      <path d={`M-380 -36 C-340 -20 -290 10 -220 32`} stroke={T} strokeWidth={7} fill="none" />
      {/* olho */}
      <circle cx={-250} cy={-110} r={38} fill="#fbf6ea" stroke={T} strokeWidth={6} />
      <circle cx={-250 + olho[0]} cy={-110 + olho[1]} r={17} fill={T} />
      <circle cx={-244 + olho[0]} cy={-116 + olho[1]} r={5} fill="#fff" />
      <path d="M-300 -160 Q-250 -186 -200 -164" stroke={T} strokeWidth={6} fill="none" />
      {bochecha && <ellipse cx={-210} cy={-30} rx={34} ry={20} fill={COR.rosa} opacity={0.8} />}
    </g>
  );
};

// ---------------------------------------------------------------- NAVIO (Jn 1:3)
export const Navio: React.FC<{ vela?: number; rasgada?: boolean }> = ({ vela = 1, rasgada }) => (
  <g strokeLinejoin="round" stroke={T}>
    <path d="M-6 -40 L-6 -520" strokeWidth={16} />
    <path d="M-6 -40 L-6 -520" stroke="#8b5a35" strokeWidth={8} />
    <path d="M-120 -480 L120 -480" strokeWidth={10} />
    <path d={`M-110 -470 L110 -470 Q${120 + 60 * vela} -320 110 -160 L-110 -160 Q${-100 + 50 * vela} -320 -110 -470 Z`} fill="#f1e6cf" strokeWidth={6} />
    {[-60, 0, 60].map((x) => <path key={x} d={`M${x} -466 Q${x + 30 * vela} -320 ${x} -164`} strokeWidth={2.6} fill="none" opacity={0.5} />)}
    <path d="M-110 -320 L110 -320" stroke={COR.verm} strokeWidth={16} />
    {rasgada && <path d="M40 -470 L60 -400 L30 -380 L70 -300" strokeWidth={5} fill="none" />}
    <path d="M-340 -60 L340 -60 Q310 60 190 76 L-210 76 Q-320 60 -340 -60 Z" fill="#8b5a35" strokeWidth={7} />
    <path d="M-330 -26 L330 -26 M-300 16 L300 16" strokeWidth={3} opacity={0.6} />
    {[-230, -130, -30, 70, 170].map((x) => <circle key={x} cx={x} cy={-4} r={10} fill="#5b3a22" strokeWidth={3} />)}
    <path d="M-340 -60 L-400 -130 L-350 -60 Z M340 -60 L380 -120 L330 -60 Z" fill="#8b5a35" strokeWidth={6} />
    <path d="M-6 -520 L-6 -560 L60 -545 L-6 -530" fill={COR.verm} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- BERÇO vazio e BEBÊ
export const Berco: React.FC = () => (
  <g stroke={T} strokeWidth={6} strokeLinejoin="round">
    <path d="M-160 -120 C-150 -10 -100 30 0 30 C100 30 150 -10 160 -120 Z" fill="#b88a5a" />
    {[-110, -60, -10, 40, 90].map((x) => <path key={x} d={`M${x} -116 C${x + 4} -60 ${x + 8} -20 ${x + 14} 20`} strokeWidth={3} opacity={0.6} fill="none" />)}
    <path d="M-150 40 C-60 70 60 70 150 40" fill="none" strokeWidth={8} />
    <path d="M-170 -120 L170 -120" strokeWidth={10} />
    <path d="M-120 -126 C-80 -150 80 -150 120 -126" fill="#efe2c2" strokeWidth={4} />
  </g>
);
export const Bebe: React.FC<{ s?: number; ri?: boolean }> = ({ s = 1, ri }) => (
  <g transform={`scale(${s})`} stroke={T} strokeLinejoin="round">
    <path d="M-80 30 C-90 -30 -40 -60 10 -56 C60 -54 96 -20 86 30 C70 60 -60 64 -80 30 Z" fill="#f4ead2" strokeWidth={5} />
    <path d="M-60 0 C-20 20 30 20 70 -4 M-50 30 C-10 44 40 40 70 22" fill="none" strokeWidth={2.6} opacity={0.6} />
    <circle cx={-10} cy={-70} r={46} fill={COR.pele} strokeWidth={5} />
    <path d="M-40 -110 C-30 -124 10 -126 24 -108" fill="none" strokeWidth={4} />
    {ri ? <path d="M-30 -76 q8 -8 16 0 M4 -76 q8 -8 16 0" fill="none" strokeWidth={3.5} /> : <path d="M-26 -78 l0 6 M10 -78 l0 6" strokeWidth={5} strokeLinecap="round" />}
    <path d={ri ? "M-22 -56 Q-8 -40 8 -56 Z" : "M-16 -54 q8 6 16 0"} fill={ri ? "#8a3a3a" : "none"} strokeWidth={3.5} />
    <ellipse cx={-40} cy={-60} rx={10} ry={6} fill={COR.rosa} stroke="none" />
    <ellipse cx={24} cy={-60} rx={10} ry={6} fill={COR.rosa} stroke="none" />
  </g>
);

// ---------------------------------------------------------------- FOLHINHA DE ANOS (contagem)
export const Folhinha: React.FC<{ n: string; sub?: string; vira?: number; cor?: string }> = ({ n, sub = "ANOS", vira = 0, cor = T }) => (
  <g strokeLinejoin="round">
    <rect x={-150} y={-180} width={300} height={340} rx={16} fill={COR.papelClaro} stroke={T} strokeWidth={6} />
    <rect x={-150} y={-180} width={300} height={70} rx={16} fill={COR.verm} stroke={T} strokeWidth={6} />
    {[-80, 80].map((x) => <rect key={x} x={x - 10} y={-204} width={20} height={50} rx={8} fill="#8b8b8b" stroke={T} strokeWidth={4} />)}
    <text x={0} y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={190} fill={cor}>{n}</text>
    <text x={0} y={140} textAnchor="middle" fontFamily={FONTE.mao} fontSize={50} fill={T}>{sub}</text>
    {vira > 0 && vira < 1 && <path d={`M-150 -110 L150 -110 L150 ${-110 + 270 * (1 - vira)} L-150 ${-110 + 270 * (1 - vira)} Z`} fill="#efe4cc" stroke={T} strokeWidth={5} />}
  </g>
);

// ---------------------------------------------------------------- PALMA DE LUZ com o nome (Is 49:16) — frontal, pulso embaixo
export const PalmaLuz: React.FC<{ escreve?: number; texto?: string; brilho?: number; fecha?: number }> = ({ escreve = 0, texto = "SEU NOME", brilho = 1, fecha = 0 }) => {
  const dedos: [number, number, number, number][] = [[-150, -150, 62, -18], [-62, -230, 64, -6], [30, -246, 64, 4], [118, -214, 60, 14]];
  const vis = texto.slice(0, Math.round(texto.length * Math.min(1, escreve)));
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {brilho > 0 && <Brilho cx={0} cy={-60} rx={520} ry={520} cor="#fff1c4" op={0.9 * brilho} />}
      {brilho > 0 && <Raios cx={0} cy={-60} de={0} ate={360} n={44} r0={330} r1={560} op={0.4 * brilho} achata={1} seed={31} />}
      <path d="M-120 220 L-110 380 L120 380 L130 220 Z" fill="#f2d48a" stroke="#9a7426" strokeWidth={7} />
      {dedos.map(([x, y, w, rot], i) => (
        <g key={i} transform={`rotate(${rot} ${x} 0)`}>
          <path d={`M${x - w / 2} -40 L${x - w / 2} ${y + w / 2 + fecha * 160} A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y + w / 2 + fecha * 160} L${x + w / 2} -40 Z`} fill="#f5d98f" stroke="#9a7426" strokeWidth={7} />
          <path d={`M${x - w / 3} ${y + 120 + fecha * 100} q${w / 3} 10 ${w * 0.66} 0 M${x - w / 3} ${y + 200 + fecha * 60} q${w / 3} 10 ${w * 0.66} 0`} stroke="#c49a40" strokeWidth={3.5} fill="none" />
        </g>
      ))}
      <path d="M-200 -60 C-260 -120 -300 -150 -320 -110 C-330 -60 -270 20 -200 80 Z" fill="#f5d98f" stroke="#9a7426" strokeWidth={7} transform={`rotate(${fecha * 30} -200 40)`} />
      <path d="M-210 -60 C-220 120 -170 240 0 250 C170 240 220 120 200 -60 C120 -90 -120 -90 -210 -60 Z" fill="#f5d98f" stroke="#9a7426" strokeWidth={7} />
      <path d="M-150 40 C-80 10 60 0 150 30 M-120 140 C-40 100 40 110 90 170" stroke="#c49a40" strokeWidth={4} fill="none" />
      {vis && <text x={0} y={100} textAnchor="middle" fontFamily={FONTE.mao} fontSize={84} fill="#8f3427" transform="rotate(-6 0 100)">{vis}</text>}
    </g>
  );
};

// ---------------------------------------------------------------- GRADE DA CELA (porta que bate) — abre 0..1 (gira na dobradiça esquerda)
export const Grade: React.FC<{ abre?: number; w?: number; h?: number }> = ({ abre = 0, w = 520, h = 760 }) => {
  const k = Math.cos(abre * Math.PI * 0.45);
  return (
    <g transform={`scale(${k} 1)`} stroke={T} strokeLinejoin="round">
      <rect x={0} y={-h} width={w} height={h} fill="none" strokeWidth={18} />
      <rect x={0} y={-h} width={w} height={h} fill="none" stroke="#6b6b70" strokeWidth={9} />
      {Array.from({ length: 6 }, (_, i) => <g key={i}><path d={`M${(i + 1) * (w / 7)} ${-h} L${(i + 1) * (w / 7)} 0`} strokeWidth={16} /><path d={`M${(i + 1) * (w / 7)} ${-h} L${(i + 1) * (w / 7)} 0`} stroke="#6b6b70" strokeWidth={8} /></g>)}
      {[-h * 0.7, -h * 0.3].map((y) => <g key={y}><path d={`M0 ${y} L${w} ${y}`} strokeWidth={16} /><path d={`M0 ${y} L${w} ${y}`} stroke="#6b6b70" strokeWidth={8} /></g>)}
      <rect x={w - 90} y={-h * 0.55} width={70} height={90} rx={8} fill="#8a6a3a" strokeWidth={6} />
      <circle cx={w - 55} cy={-h * 0.55 + 40} r={10} fill={T} />
    </g>
  );
};

// ---------------------------------------------------------------- MOEDAS DE PRATA (Gn 37:28)
export const Moedas: React.FC<{ n?: number }> = ({ n = 8 }) => (
  <g stroke={T} strokeWidth={4}>
    {Array.from({ length: n }, (_, i) => {
      const x = ((i * 53) % 180) - 90, y = -Math.floor(i / 3) * 18;
      return <g key={i}><ellipse cx={x} cy={y} rx={42} ry={16} fill="#b9bcc2" /><ellipse cx={x} cy={y - 4} rx={30} ry={10} fill="none" strokeWidth={2.4} /></g>;
    })}
  </g>
);

// ---------------------------------------------------------------- 66 LIVROS (lombadas de Gênesis a Apocalipse)
const SECOES: [number, string][] = [[5, "#8f3427"], [12, "#c46a3a"], [5, "#c18a33"], [17, "#5f8a62"], [4, "#4f7397"], [1, "#3f7f86"], [21, "#6d6aa0"], [1, "#8a5b8c"]];
export const Lombadas66: React.FC<{ mostra?: number; w?: number; h?: number }> = ({ mostra = 66, w = 1500, h = 240 }) => {
  const cores: string[] = [];
  SECOES.forEach(([n, c]) => { for (let i = 0; i < n; i++) cores.push(c); });
  const lw = w / 66;
  return (
    <g strokeLinejoin="round">
      {cores.slice(0, Math.max(0, Math.round(mostra))).map((c, i) => {
        const hh = h * (0.82 + ((i * 37) % 19) / 100);
        return (
          <g key={i}>
            <rect x={-w / 2 + i * lw} y={-hh} width={lw - 2} height={hh} fill={c} stroke={T} strokeWidth={2.6} />
            <path d={`M${-w / 2 + i * lw + 3} ${-hh + 18} L${-w / 2 + i * lw + lw - 5} ${-hh + 18}`} stroke={COR.ouro} strokeWidth={2.6} />
          </g>
        );
      })}
      <path d={`M${-w / 2 - 30} 0 L${w / 2 + 30} 0 L${w / 2 + 30} 26 L${-w / 2 - 30} 26 Z`} fill="#8b5a35" stroke={T} strokeWidth={5} />
    </g>
  );
};

// ---------------------------------------------------------------- CARTÕES E ÍCONES DO PRODUTO
export const Cartao: React.FC<{ txt: string; cor?: string; w?: number; icone?: React.ReactNode }> = ({ txt, cor = COR.papelClaro, w = 380, icone }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2} -110 L${w / 2} -116 L${w / 2 + 6} 110 L${-w / 2 - 4} 114 Z`} fill={cor} stroke={T} strokeWidth={6} />
    {icone && <g transform="translate(0 -28)">{icone}</g>}
    <text x={0} y={icone ? 84 : 22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={icone ? 46 : 60} fill={T}>{txt}</text>
  </g>
);
export const IcMapa: React.FC = () => (
  <g stroke={T} strokeWidth={4} strokeLinejoin="round">
    <path d="M-80 -40 L-30 -56 L30 -40 L80 -56 L80 36 L30 52 L-30 36 L-80 52 Z" fill="#e9d8ae" />
    <path d="M-30 -56 L-30 36 M30 -40 L30 52" fill="none" />
    <path d="M-60 10 q30 -40 60 -10 q20 20 46 -16" stroke={COR.verm} strokeDasharray="8 8" fill="none" />
  </g>
);
export const IcArvore: React.FC = () => (
  <g stroke={T} strokeWidth={4} strokeLinejoin="round" fill="none">
    <path d="M0 -40 L0 -10 M-60 -10 L60 -10 M-60 -10 L-60 16 M0 -10 L0 16 M60 -10 L60 16" />
    {[[0, -58], [-60, 34], [0, 34], [60, 34]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={18} fill={i ? COR.salvia : COR.ouro} />)}
  </g>
);
export const IcCoracao: React.FC<{ cor?: string }> = ({ cor = COR.verm }) => (
  <path d="M0 40 C-60 0 -70 -40 -40 -56 C-20 -66 -4 -52 0 -40 C4 -52 20 -66 40 -56 C70 -40 60 0 0 40 Z" fill={cor} stroke={T} strokeWidth={5} strokeLinejoin="round" />
);

/** balão de comentário (sem marca de app) */
export const BalaoComentario: React.FC<{ txt: string; w?: number; tam?: number }> = ({ txt, w, tam = 120 }) => {
  const ww = w ?? txt.length * tam * 0.55 + 140;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-ww / 2} ${-tam * 0.95} L${ww / 2} ${-tam * 1.0} L${ww / 2 + 8} ${tam * 0.7} L-40 ${tam * 0.74} L-120 ${tam * 1.3} L-100 ${tam * 0.76} L${-ww / 2 - 6} ${tam * 0.78} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={9} />
      <text x={0} y={tam * 0.32} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={COR.verm} letterSpacing={4}>{txt}</text>
    </g>
  );
};

/** aviãozinho de papel (direct / mandar) */
export const Aviao: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} stroke={T} strokeWidth={5} strokeLinejoin="round">
    <path d="M-90 10 L110 -70 L20 70 L0 20 Z" fill={COR.papelClaro} />
    <path d="M0 20 L110 -70 L-20 40 Z" fill="#e2d2ae" />
    <path d="M-20 40 L0 20 L-6 60 Z" fill="#cdb990" />
  </g>
);

/** símbolos de pausa e play desenhados */
export const Pausa: React.FC<{ play?: boolean; s?: number }> = ({ play, s = 1 }) => (
  <g transform={`scale(${s})`} stroke={T} strokeWidth={10} strokeLinejoin="round">
    <circle r={150} fill={COR.papelClaro} />
    <circle r={150} fill="none" stroke={COR.verm} strokeWidth={14} />
    {play ? <path d="M-40 -70 L70 0 L-40 70 Z" fill={COR.verm} /> : <g fill={COR.verm}><rect x={-62} y={-72} width={40} height={144} rx={8} /><rect x={22} y={-72} width={40} height={144} rx={8} /></g>}
  </g>
);

/** a melhor roupa (Lc 15:22) */
export const MelhorRoupa: React.FC = () => (
  <g stroke={T} strokeWidth={6} strokeLinejoin="round">
    <path d="M-80 -200 L80 -200 L180 -120 L150 -60 L100 -100 L110 200 L-110 200 L-100 -100 L-150 -60 L-180 -120 Z" fill={COR.verm} />
    <path d="M-30 -200 L0 -150 L30 -200" fill="none" />
    <path d="M-110 160 L110 160 M-106 120 L106 120" stroke={COR.ouro} strokeWidth={10} />
    <path d="M-60 -150 L-70 150 M50 -150 L60 150" strokeWidth={2.6} opacity={0.6} />
    <path d="M-176 -116 L-150 -64 M176 -116 L150 -64" stroke={COR.ouro} strokeWidth={8} />
  </g>
);

/** anel (Lc 15:22) */
export const Anel: React.FC = () => (
  <g stroke={T} strokeWidth={5}>
    <ellipse rx={46} ry={40} fill="none" stroke={COR.ouro} strokeWidth={16} />
    <ellipse rx={46} ry={40} fill="none" />
    <path d="M-20 -40 L0 -70 L20 -40 Z" fill={COR.verm} />
  </g>
);

/** estrela de 4 pontas (para contar estrelas, Gn 15:5) */
export const Estrela4: React.FC<{ r?: number; cor?: string }> = ({ r = 30, cor = "#f6ecd0" }) => {
  const k = r * 0.22;
  return <path d={`M0 ${-r} Q${k} ${-k} ${r} 0 Q${k} ${k} 0 ${r} Q${-k} ${k} ${-r} 0 Q${-k} ${-k} 0 ${-r} Z`} fill={cor} stroke={T} strokeWidth={3} strokeLinejoin="round" />;
};

/** borracha (apaga a lista) */
export const Borracha: React.FC = () => (
  <g stroke={T} strokeWidth={5} strokeLinejoin="round">
    <path d="M-70 -40 L60 -40 L80 40 L-50 40 Z" fill="#e8a0a0" />
    <path d="M-70 -40 L-50 40 L-10 40 L-30 -40 Z" fill="#6f8ea6" />
  </g>
);

// ---------------------------------------------------------------- JANELA DE NAVEGADOR com a tela real do site (moldura em tinta; a imagem fica sem o filtro)
/** `vista` = [x, y, largura] do recorte em pixels da captura; a altura sai da proporção da janela. `children` desenha por cima, nas coordenadas da captura. */
export const Navegador: React.FC<{ w: number; h: number; src: string; vista: [number, number, number]; url?: string; children?: React.ReactNode }> = ({ w, h, src, vista, url = "biblia-contada.vercel.app", children }) => {
  const bar = 64, ch = h - bar;
  const [sx, sy, sw] = vista, sh = (sw * ch) / w;
  return (
    <g>
      <g filter="url(#tinta)">
        <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={18} fill={COR.tinta} opacity={0.35} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={COR.papelClaro} stroke={T} strokeWidth={8} />
        {[0, 1, 2].map((i) => <circle key={i} cx={-w / 2 + 40 + i * 36} cy={-h / 2 + bar / 2} r={11} fill={[COR.verm, COR.ouro, COR.salvia][i]} stroke={T} strokeWidth={3.5} />)}
        <rect x={-w / 2 + 160} y={-h / 2 + 14} width={w - 200} height={bar - 28} rx={18} fill="#fffdf6" stroke={T} strokeWidth={3.5} />
        <text x={-w / 2 + 190} y={-h / 2 + bar / 2 + 11} fontFamily={FONTE.mao} fontSize={32} fill={T}>{url}</text>
      </g>
      <svg x={-w / 2 + 4} y={-h / 2 + bar} width={w - 8} height={ch - 4} viewBox={`${sx} ${sy} ${sw} ${sh}`} preserveAspectRatio="xMidYMin slice">
        <image href={staticFile(src)} x={0} y={0} width={2880} height={src.includes("longa") ? 4480 : 1800} />
        {children}
      </svg>
      <path d={`M${-w / 2} ${-h / 2 + bar} L${w / 2} ${-h / 2 + bar}`} stroke={T} strokeWidth={6} filter="url(#tinta)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="none" stroke={T} strokeWidth={8} filter="url(#tinta)" />
    </g>
  );
};
