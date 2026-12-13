// Elenco e objetos do ep. 15 (Deus guarda cada lágrima) no ESTILO MASCOTE: traço marrom único, cor chapada.
// Peças desenhadas em torno da origem; posicionar com <Em> ou <PopIn>.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { Pessoa2Props, PELE } from "../../estilo/v2/pessoa2";

const L = M.linha;
export const st = { stroke: L, strokeWidth: 4, strokeLinejoin: "round", strokeLinecap: "round" } as const;
type Pre = Omit<Pessoa2Props, "id">;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const OURO = "#edbd4f", OURO_C = "#f6d77e", VERM = "#b8432e", CREME = "#fffaf0", AGUA = "#a9d4ec", COURO = "#b8804e", COURO_E = "#8f5a32", VERDE = "#5f8a4e";

// ---------- elenco ----------
export const DAVI_F: Pre = { tunica: "#e6c06a", faixa: "#8a5631", manto: { tipo: "faixa", cor: "#7fa3c4", cor2: "#5f86ad" }, cabeloTipo: "cacheado", cabelo: "#a35c30", barba: "curta", barbaCor: "#a35c30", pele: PELE.clara };
export const AQUIS: Pre = { tunica: "#6f8fa8", faixa: "#edbd4f", manto: { tipo: "capa", cor: "#3f6a62", cor2: "#2f544d" }, cabeca: "coroa", cabeloTipo: "curto", cabelo: "#2e1d14", barba: "cheia", barbaCor: "#2e1d14", larg: 1.08, pele: PELE.morena };
export const GUARDA: Pre = { tunica: "#c98a5a", faixa: "#775638", cabeca: "touca", cabecaCor: "#b8432e", barba: "curta", barbaCor: "#3a2a22", pele: PELE.morena };
export const AGAR: Pre = { mulher: true, tunica: "#d98a5a", faixa: "#8a5631", cabeca: "veu", cabecaCor: "#f3e6c8", cabecaCor2: "#b8734a", cabelo: "#2e1d14", pele: PELE.morena };
export const ISMAEL: Pre = { tunica: "#9fb681", faixa: "#8a5631", cabeloTipo: "cacheado", cabelo: "#2e1d14", barba: "nenhuma", pele: PELE.morena };
export const EZEQUIAS: Pre = { tunica: "#8f6bb0", faixa: "#edbd4f", manto: { tipo: "capa", cor: "#b8432e", cor2: "#9a3626" }, cabeca: "coroa", cabeloTipo: "curto", cabelo: "#5a3923", barba: "cheia", barbaCor: "#5a3923", pele: PELE.media };
export const ISAIAS: Pre = { tunica: "#9fb681", faixa: "#775638", manto: { tipo: "capa", cor: "#8d6a4a", cor2: "#775638" }, cabeca: "turbante", cabecaCor: "#f3e6c8", barba: "longa", barbaCor: "#e9e3d6", pele: PELE.media };
export const MARIA_B: Pre = { mulher: true, tunica: "#c98aa0", faixa: "#8a5631", cabeca: "veu", cabecaCor: "#fbf2de", cabecaCor2: "#9d5f78", cabelo: "#4a2f1e", pele: PELE.media };
export const LAZARO: Pre = { tunica: "#f4efe2", faixa: "#d8cfbd", cabeca: "touca", cabecaCor: "#f4efe2", cabecaCor2: "#d8cfbd", cabeloTipo: "nenhum", barba: "curta", barbaCor: "#5a3923", pele: PELE.media };
export const RIGIDO: Pre = { tunica: "#6f6a7a", faixa: "#3b2416", manto: { tipo: "faixa", cor: "#3b3346", cor2: "#2a2433" }, cabeloTipo: "curto", cabelo: "#2e1d14", barba: "curta", barbaCor: "#2e1d14", pele: PELE.clara };
export const MOCA: Pre = { mulher: true, tunica: "#7fa3c4", faixa: "#f0c768", cabeca: "nenhum", cabeloTipo: "longo", cabelo: "#5a3923", pele: PELE.clara };

// ---------- objetos ----------
/** lágrima: gota azul com brilho; origem = centro da barriga */
export const Lagrima: React.FC<{ s?: number; cor?: string; luz?: number }> = ({ s = 1, cor = AGUA, luz = 0 }) => (
  <g transform={`scale(${s})`}>
    {luz > 0 && <circle r={70} fill="#fff6d0" opacity={0.85 * luz} filter="url(#nev2)" />}
    <path d="M0 -46 C10 -26 30 -8 30 12 C30 32 16 44 0 44 C-16 44 -30 32 -30 12 C-30 -8 -10 -26 0 -46 Z" fill={luz > 0.5 ? "#d8eef8" : cor} {...st} strokeWidth={4 / Math.max(0.5, s)} />
    <path d="M-14 8 C-14 -2 -8 -10 -4 -16" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);

/** odre (bolsa de couro): `cheio` 0 (murcho, enrugado) → 1 (redondo); `luz` acende ouro; `boca` = posição da boca: [0, topo] */
export const Odre: React.FC<{ s?: number; cheio?: number; luz?: number; cor?: string; amarra?: boolean }> = ({ s = 1, cheio = 1, luz = 0, cor = COURO, amarra = true }) => {
  const rx = mix(64, 112, cheio), ry = mix(70, 96, cheio), top = -ry + 6;
  const corpo = `M-26 ${top} C${-rx * 0.9} ${top + 4} ${-rx - 6} ${-ry * 0.1} ${-rx * 0.96} ${ry * 0.4} C${-rx * 0.86} ${ry * 0.95} ${-rx * 0.3} ${ry} 0 ${ry} C${rx * 0.4} ${ry} ${rx * 0.92} ${ry * 0.9} ${rx * 0.98} ${ry * 0.36} C${rx + 4} ${-ry * 0.2} ${rx * 0.86} ${top + 2} 26 ${top} Z`;
  return (
    <g transform={`scale(${s})`}>
      {luz > 0 && <circle cy={10} r={rx * 1.9} fill="#fff1c4" opacity={0.9 * luz} filter="url(#nev2)" />}
      <path d={`M-22 ${top - 6} C-60 ${top - 40} -${rx + 20} ${-ry * 0.2} -${rx * 0.9} ${ry * 0.3}`} fill="none" stroke={COURO_E} strokeWidth={9} strokeLinecap="round" />
      <path d={corpo} fill={luz > 0.5 ? "#d9a768" : cor} {...st} strokeWidth={4.5} />
      {luz > 0 && <path d={corpo} fill={OURO_C} opacity={0.55 * luz} />}
      {/* costura e brilho */}
      <path d={`M${-rx * 0.55} ${ry * 0.55} C${-rx * 0.1} ${ry * 0.75} ${rx * 0.3} ${ry * 0.72} ${rx * 0.6} ${ry * 0.5}`} fill="none" stroke={L} strokeWidth={3} strokeDasharray="8 9" opacity={0.5} />
      <path d={`M${-rx * 0.62} ${-ry * 0.2} C${-rx * 0.6} ${-ry * 0.5} ${-rx * 0.4} ${-ry * 0.7} ${-rx * 0.15} ${-ry * 0.74}`} fill="none" stroke="#f3d9b4" strokeWidth={8} strokeLinecap="round" opacity={0.75} />
      {/* rugas quando murcho */}
      {cheio < 0.8 && <g fill="none" stroke={L} strokeWidth={3} strokeLinecap="round" opacity={0.55 * (1 - cheio)}>
        <path d={`M${-rx * 0.5} ${-ry * 0.1} q20 18 6 40`} /><path d={`M${rx * 0.3} ${-ry * 0.3} q-16 22 4 46`} /><path d={`M${-rx * 0.1} ${ry * 0.2} q22 10 40 0`} />
      </g>}
      {/* gargalo amarrado */}
      <path d={`M-26 ${top} L-18 ${top - 30} L18 ${top - 30} L26 ${top} Z`} fill={cor} {...st} />
      <ellipse cy={top - 30} rx={20} ry={7} fill={COURO_E} {...st} strokeWidth={3} />
      {amarra && <path d={`M-24 ${top - 10} C-8 ${top - 4} 8 ${top - 4} 24 ${top - 10} M20 ${top - 8} q14 10 6 26 M20 ${top - 8} q22 0 26 16`} fill="none" stroke="#e6cf9c" strokeWidth={5} strokeLinecap="round" />}
    </g>
  );
};
/** topo (boca) do odre, em coordenadas locais com escala s e cheio */
export const bocaOdre = (s: number, cheio = 1): [number, number] => [0, (-mix(70, 96, cheio) + 6 - 34) * s];

/** livro de Deus aberto: linhas com gotinhas anotadas; `k` 0..1 revela as linhas; `marca` = risquinhos de contagem */
export const LivroD: React.FC<{ w?: number; h?: number; k?: number; brilho?: number; marca?: number; titulo?: string }> = ({ w = 620, h = 400, k = 1, brilho = 0, marca = 0, titulo }) => {
  const linhas = 6;
  return (
    <g>
      {brilho > 0 && <ellipse rx={w * 0.75} ry={h * 0.8} fill="#fff1c4" opacity={0.85 * brilho} filter="url(#nev2)" />}
      <path d={`M${-w / 2 - 20} ${-h / 2 + 14} L${w / 2 + 20} ${-h / 2 + 14} L${w / 2 + 26} ${h / 2 + 24} L${-w / 2 - 26} ${h / 2 + 24} Z`} fill="#7a3d32" {...st} strokeWidth={5} />
      {[-1, 1].map((l) => <path key={l} d={`M0 ${-h / 2 + 18} C${l * w * 0.2} ${-h / 2 - 8} ${l * w * 0.4} ${-h / 2} ${l * w / 2} ${-h / 2 + 6} L${l * w / 2} ${h / 2} C${l * w * 0.4} ${h / 2 - 6} ${l * w * 0.2} ${h / 2 - 14} 0 ${h / 2 + 10} Z`} fill="#fdf6e4" {...st} strokeWidth={4.5} />)}
      {Array.from({ length: linhas * 2 }, (_, i) => {
        const lado = i < linhas ? -1 : 1, j = i % linhas, kk = Math.max(0, Math.min(1, k * linhas * 2 - i));
        if (kk <= 0) return null;
        const y = -h / 2 + 70 + j * ((h - 110) / linhas), x0 = lado < 0 ? -w / 2 + 50 : 40, x1 = lado < 0 ? -40 : w / 2 - 50;
        return (
          <g key={i}>
            <g transform={`translate(${x0 + 10} ${y - 4}) scale(${0.26 * kk})`}><Lagrima /></g>
            <path d={`M${x0 + 34} ${y} L${mix(x0 + 34, x1, kk)} ${y}`} stroke={L} strokeWidth={3.4} strokeLinecap="round" opacity={0.5} />
          </g>
        );
      })}
      {marca > 0 && <g transform={`translate(${w * 0.25} ${h / 2 - 50})`} stroke={VERM} strokeWidth={6} strokeLinecap="round">
        {Array.from({ length: Math.min(5, Math.ceil(marca * 5)) }, (_, i) => i < 4 ? <path key={i} d={`M${i * 22 - 40} -26 L${i * 22 - 40} 22`} /> : <path key={i} d="M-52 14 L44 -20" />)}
      </g>}
      {titulo && <text y={-h / 2 - 28} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={L}>{titulo}</text>}
    </g>
  );
};

/** pena de escrever; origem = ponta */
export const Pena: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = -40 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} {...st}>
    <path d="M0 0 C10 -40 40 -120 30 -190 C70 -150 60 -60 0 0 Z" fill="#fffaf0" />
    <path d="M2 -6 C14 -60 26 -120 30 -186" fill="none" strokeWidth={3} />
    <path d="M14 -70 l22 -10 M20 -100 l24 -8 M24 -130 l20 -6" fill="none" strokeWidth={2.6} opacity={0.5} />
  </g>
);

/** pergaminho da sentença; `txt` = palavra grande; `k` = quanto desenrolou (0..1) */
export const Sentenca: React.FC<{ txt: string; cor?: string; k?: number; w?: number; risca?: number; sub?: string }> = ({ txt, cor = VERM, k = 1, w = 520, risca = 0, sub }) => {
  const h = 560 * Math.max(0.06, k);
  return (
    <g {...st}>
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} Z`} fill="#fbefd2" strokeWidth={5} />
      {[-1, 1].map((l) => <g key={l}><rect x={-w / 2 - 26} y={l * h / 2 - 24} width={w + 52} height={48} rx={24} fill="#e9d3a2" strokeWidth={5} /><path d={`M${-w / 2 - 6} ${l * h / 2 - 22} L${-w / 2 - 6} ${l * h / 2 + 22} M${w / 2 + 6} ${l * h / 2 - 22} L${w / 2 + 6} ${l * h / 2 + 22}`} strokeWidth={3} opacity={0.5} fill="none" /></g>)}
      {k > 0.7 && <g opacity={Math.min(1, (k - 0.7) * 4)}>
        <text y={-150} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={54} fill={L} stroke="none" letterSpacing={3}>SENTENÇA</text>
        <path d={`M${-w * 0.36} -122 L${w * 0.36} -122`} strokeWidth={3} opacity={0.5} />
        {sub && <text y={-70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={L} stroke="none" opacity={0.75}>{sub}</text>}
        <text y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={txt.length > 6 ? 108 : 140} fill={cor} stroke="none">{txt}</text>
        {risca > 0 && <path d={`M${-w * 0.4} 30 L${mix(-w * 0.4, w * 0.4, risca)} 30`} stroke={L} strokeWidth={14} />}
        <path d={`M${-w * 0.3} 150 L${w * 0.3} 150 M${-w * 0.3} 196 L${w * 0.15} 196`} strokeWidth={3} opacity={0.4} />
      </g>}
    </g>
  );
};

/** poço de pedra com água e balde; origem = chão no meio */
export const Poco: React.FC<{ s?: number; luz?: number; a?: number }> = ({ s = 1, luz = 0, a = 0 }) => (
  <g transform={`scale(${s})`} {...st}>
    {luz > 0 && <ellipse cy={-120} rx={360} ry={260} fill="#e3f4fb" opacity={0.85 * luz} filter="url(#nev2)" />}
    <path d="M-150 -320 L-150 -110 M150 -320 L150 -110" strokeWidth={14} stroke={COURO_E} />
    <path d="M-170 -330 L170 -330" strokeWidth={16} stroke={COURO_E} />
    <path d="M0 -330 L0 -230" strokeWidth={3} fill="none" />
    <path d="M-26 -230 L26 -230 L20 -186 L-20 -186 Z" fill="#c9a06a" />
    <path d="M-180 -120 L180 -120 L170 0 L-170 0 Z" fill="#d6cdbd" strokeWidth={5} />
    <ellipse cy={-120} rx={180} ry={40} fill="#cdbfa6" strokeWidth={5} />
    <ellipse cy={-118} rx={146} ry={26} fill="#5fa6c8" />
    <path d={`M-90 -118 q20 ${-6 + Math.sin(a * 4) * 3} 40 0 M30 -122 q20 ${-6 + Math.cos(a * 4) * 3} 40 0`} stroke="#e3f4fb" strokeWidth={4} fill="none" />
    <path d="M-170 -80 L170 -80 M-166 -40 L166 -40 M-90 -120 L-94 -80 M60 -120 L62 -80 M-20 -80 L-22 -40 M120 -80 L118 -40 M-130 -40 L-132 0 M30 -40 L28 0" strokeWidth={3} opacity={0.4} fill="none" />
  </g>
);

/** cama; origem = chão no centro. Coberta (`Coberta`) vai por cima do personagem deitado */
export const Cama: React.FC<{ w?: number }> = ({ w = 760 }) => (
  <g {...st}>
    <path d={`M${-w / 2} -230 L${-w / 2} 0 M${w / 2} -150 L${w / 2} 0`} strokeWidth={16} stroke={COURO_E} />
    <path d={`M${-w / 2 - 20} -260 C${-w / 2 - 20} -300 ${-w / 2 + 40} -300 ${-w / 2 + 40} -260 L${-w / 2 + 40} -60 L${-w / 2 - 20} -60 Z`} fill="#a37450" />
    <rect x={-w / 2} y={-150} width={w} height={90} rx={14} fill="#a37450" />
    <rect x={-w / 2 + 10} y={-190} width={w - 20} height={50} rx={20} fill="#fbeed4" />
    <path d={`M${-w / 2 + 50} -230 C${-w / 2 + 40} -260 ${-w / 2 + 170} -262 ${-w / 2 + 180} -226 C${-w / 2 + 186} -196 ${-w / 2 + 60} -190 ${-w / 2 + 50} -230 Z`} fill="#fffaf0" />
  </g>
);
export const Coberta: React.FC<{ w?: number; cor?: string; arfa?: number }> = ({ w = 760, cor = "#7fa3c4", arfa = 0 }) => (
  <g {...st}>
    <path d={`M${-w / 2 + 170} -196 C${-w / 2 + 300} ${-250 - arfa} ${w / 2 - 200} ${-246 - arfa} ${w / 2 - 6} -196 L${w / 2 + 6} -110 C${w / 4} -100 ${-w / 4} -100 ${-w / 2 + 150} -110 Z`} fill={cor} />
    <path d={`M${-w / 2 + 170} -196 C${-w / 2 + 180} -170 ${-w / 2 + 170} -140 ${-w / 2 + 150} -110`} fill="none" stroke="#fffaf0" strokeWidth={10} />
    <path d={`M${-w / 4} -210 q30 40 10 90 M${w / 6} -214 q-20 50 6 96`} fill="none" strokeWidth={3} opacity={0.4} />
  </g>
);

/** placa num cabo, com texto em linhas */
export const Placa: React.FC<{ linhas: string[]; w?: number; tam?: number; cor?: string; cabo?: boolean }> = ({ linhas, w = 520, tam = 64, cor = L, cabo = true }) => {
  const h = linhas.length * tam * 1.1 + 50;
  return (
    <g {...st}>
      {cabo && <path d={`M0 ${h / 2} L0 ${h / 2 + 260}`} strokeWidth={18} stroke={COURO_E} />}
      <path d={`M${-w / 2} ${-h / 2 + 6} L${w / 2} ${-h / 2} L${w / 2 + 8} ${h / 2} L${-w / 2 - 4} ${h / 2 + 4} Z`} fill="#f3e2bd" strokeWidth={5} />
      {linhas.map((t, i) => <text key={i} y={-h / 2 + 25 + tam * 0.95 + i * tam * 1.1} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke="none">{t}</text>)}
    </g>
  );
};

/** mão de Deus vinda de cima à direita, com um pano; origem = ponta do pano (onde enxuga) */
export const MaoDeus: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <circle cx={160} cy={-160} r={240} fill="#fff6d0" opacity={0.7} filter="url(#nev2)" />
    <g {...st}>
      <path d="M150 -150 C220 -230 340 -330 520 -420 L620 -300 C470 -220 340 -120 250 -60 Z" fill="#fffaf0" strokeWidth={5} />
      <path d="M210 -130 C300 -200 400 -270 520 -340" fill="none" strokeWidth={3} opacity={0.35} />
      <path d="M90 -60 C80 -110 120 -170 180 -170 C230 -170 270 -120 250 -60 C230 -10 160 10 120 -10 Z" fill={PELE.media} />
      <path d="M96 -70 C60 -80 30 -60 24 -36 C20 -20 40 -12 56 -24 C70 -34 84 -40 100 -40" fill={PELE.media} />
      <path d="M10 -10 C40 -40 110 -50 160 -20 C150 20 120 50 70 50 C30 50 0 30 10 -10 Z" fill="#fbeed4" />
      <path d="M40 0 q30 -12 60 -4 M50 24 q30 -10 56 -2" fill="none" strokeWidth={3} opacity={0.4} />
    </g>
  </g>
);

/** casca de banana, sapato velho e espinha de peixe (o "lixo" que ninguém põe no odre) */
export const Lixo: React.FC<{ tipo: 0 | 1 | 2 }> = ({ tipo }) => (
  <g {...st}>
    {tipo === 0 && <>
      <path d="M0 -10 C-40 0 -70 40 -64 80 C-40 50 -20 30 0 20 C20 30 40 50 64 80 C70 40 40 0 0 -10 Z" fill="#f3d66a" />
      <path d="M0 -10 C-6 30 -4 60 0 90 C4 60 6 30 0 -10 Z" fill="#f6e08e" />
      <path d="M-6 -10 L-4 -40 L6 -40 L6 -10 Z" fill="#8a6c3a" />
      <circle cx={-30} cy={40} r={5} fill="#8a6c3a" stroke="none" /><circle cx={34} cy={52} r={5} fill="#8a6c3a" stroke="none" />
    </>}
    {tipo === 1 && <>
      <path d="M-70 30 C-70 -10 -50 -40 -30 -40 L0 -40 C10 -10 40 0 70 6 C90 10 90 40 70 40 L-70 40 Z" fill="#8d6a4a" />
      <path d="M-74 40 L76 40 L76 54 L-74 54 Z" fill="#5a4030" />
      <path d="M-20 -30 l20 14 M-12 -38 l22 14 M50 20 q6 8 0 16" fill="none" strokeWidth={3} />
      <path d="M30 -20 C60 -60 80 -50 70 -30" fill="none" strokeWidth={3} opacity={0.6} />
    </>}
    {tipo === 2 && <>
      <path d="M-80 0 L60 0" strokeWidth={6} />
      {[-50, -20, 10, 40].map((x) => <path key={x} d={`M${x} 0 L${x - 14} -30 M${x} 0 L${x - 14} 30`} strokeWidth={4} fill="none" />)}
      <path d="M60 0 C80 -40 120 -40 130 0 C120 40 80 40 60 0 Z" fill="#e6e1d8" />
      <circle cx={104} cy={-8} r={6} fill={L} stroke="none" />
      <path d="M-80 0 L-110 -30 L-104 0 L-110 30 Z" fill="#e6e1d8" />
    </>}
  </g>
);

/** jarra de barro (azeite / leite / vinho) */
export const Jarra: React.FC<{ cor?: string; rot?: number }> = ({ cor = "#c98a5a", rot = 0 }) => (
  <g transform={`rotate(${rot})`} {...st}>
    <path d="M-24 -90 L24 -90 L20 -66 C60 -50 66 10 50 50 C40 76 -40 76 -50 50 C-66 10 -60 -50 -20 -66 Z" fill={cor} />
    <path d="M-30 -96 L30 -96 L28 -84 L-28 -84 Z" fill={cor} />
    <path d="M40 -50 C80 -50 84 10 52 20" fill="none" strokeWidth={6} />
    <path d="M-40 0 C-14 10 14 10 40 0" fill="none" strokeWidth={3} opacity={0.45} />
  </g>
);
/** cacho de uva */
export const Uva: React.FC = () => (
  <g {...st} strokeWidth={3}>
    {[[0, -30], [-22, -18], [22, -18], [-12, 4], [12, 4], [0, 26], [-30, 4], [30, 4]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={16} fill="#9d82b5" />)}
    <path d="M0 -46 L6 -70 M6 -60 C24 -80 46 -70 40 -56 C26 -50 14 -56 6 -60 Z" fill="#9dbb7c" />
  </g>
);

/** rabisco que se desenha (Davi riscando o portão, 1Sm 21:13); k 0..1 */
export const Rabisco: React.FC<{ k: number; seed?: number; w?: number }> = ({ k, seed = 1, w = 160 }) => {
  const pts = Array.from({ length: 16 }, (_, i) => { const x = Math.sin(i * 2.3 + seed) * w * 0.5, y = Math.cos(i * 1.7 + seed * 2) * w * 0.4 + (i - 8) * 6; return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ");
  return k <= 0 ? null : <path d={pts} pathLength={1} strokeDasharray={`${k} 1`} stroke={L} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />;
};
/** espiral de "doideira" girando em volta da cabeça */
export const Espiral: React.FC<{ a: number; r?: number }> = ({ a, r = 40 }) => {
  const d = Array.from({ length: 40 }, (_, i) => { const t = i / 39, an = t * Math.PI * 5, rr = r * t; return `${i ? "L" : "M"}${(Math.cos(an) * rr).toFixed(1)} ${(Math.sin(an) * rr).toFixed(1)}`; }).join(" ");
  return <path d={d} transform={`rotate(${a * 400})`} stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" />;
};
/** ondas de calor subindo (miragem) */
export const Calor: React.FC<{ a: number; x: number; y: number; w?: number; op?: number }> = ({ a, x, y, w = 1400, op = 0.4 }) => (
  <g opacity={op} stroke="#fff3d0" strokeWidth={5} fill="none" strokeLinecap="round">
    {Array.from({ length: 7 }, (_, i) => {
      const ph = (a * 0.5 + i / 7) % 1, yy = y - ph * 260, xx = x - w / 2 + ((i * 263) % w);
      return <path key={i} opacity={Math.sin(ph * Math.PI)} d={`M${xx} ${yy} q20 -16 40 0 q20 16 40 0 q20 -16 40 0`} />;
    })}
  </g>
);
/** flecha */
export const Flecha: React.FC = () => (
  <g {...st}>
    <path d="M-80 0 L60 0" strokeWidth={6} />
    <path d="M60 -14 L90 0 L60 14 Z" fill="#cdbfa6" />
    <path d="M-80 0 L-100 -16 L-70 -16 Z M-80 0 L-100 16 L-70 16 Z" fill={VERM} strokeWidth={3} />
  </g>
);
/** coração (com rachadura opcional) */
export const Coracao: React.FC<{ s?: number; cor?: string; racha?: boolean }> = ({ s = 1, cor = "#d8604a", racha }) => (
  <g transform={`scale(${s})`} {...st}>
    <path d="M0 30 C-44 0 -40 -36 -16 -36 C-6 -36 0 -28 0 -22 C0 -28 6 -36 16 -36 C40 -36 44 0 0 30 Z" fill={cor} />
    {racha && <path d="M0 -22 L-8 -8 L6 2 L-6 14 L0 28" fill="none" strokeWidth={3.4} />}
    <path d="M-22 -18 C-26 -10 -24 -2 -20 4" stroke="#fbd3c8" strokeWidth={4} fill="none" opacity={0.8} />
  </g>
);
/** laço de luto */
export const Luto: React.FC = () => (
  <g {...st}>
    <path d="M0 0 C-40 -50 -90 -40 -80 0 C-90 40 -40 50 0 0 Z M0 0 C40 -50 90 -40 80 0 C90 40 40 50 0 0 Z" fill="#3b3346" />
    <path d="M0 0 L-40 110 L-20 104 L-10 124 L4 10 Z M0 0 L40 110 L20 104 L10 124 L-4 10 Z" fill="#3b3346" />
    <circle r={16} fill="#2a2433" />
  </g>
);
/** prateleira com odres brilhando (todas as lágrimas guardadas) */
export const Prateleira: React.FC<{ a: number; n?: number; w?: number; k?: number }> = ({ a, n = 7, w = 1500, k = 1 }) => (
  <g>
    <rect x={-w / 2} y={0} width={w} height={30} fill="#b98557" {...st} />
    {Array.from({ length: n }, (_, i) => {
      const kk = Math.max(0, Math.min(1, k * n - i));
      if (kk <= 0) return null;
      const x = -w / 2 + (w / n) * (i + 0.5);
      return <g key={i} transform={`translate(${x} ${-78}) scale(${0.62 * kk}) rotate(${Math.sin(a * 1.4 + i) * 3})`}><Odre cheio={0.85 + 0.15 * Math.sin(i)} luz={0.6 + 0.3 * Math.sin(a * 2 + i)} /></g>;
    })}
  </g>
);
/** número que gira (contador) */
export const Contador: React.FC<{ n: number; tam?: number }> = ({ n, tam = 120 }) => (
  <g>
    <rect x={-tam * 1.6} y={-tam * 0.85} width={tam * 3.2} height={tam * 1.2} rx={18} fill={CREME} {...st} strokeWidth={5} />
    <text y={tam * 0.15} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={VERM}>{Math.floor(n).toLocaleString("pt-BR")}</text>
  </g>
);
/** rocha grande (pés na origem, ~560×290): esconde as pernas de quem está sentado atrás */
export const Rocha: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#8f7a6c" }) => (
  <g transform={`scale(${s})`} filter="url(#t2)">
    <ellipse cx={0} cy={6} rx={300} ry={26} fill="#3b2416" opacity={0.14} />
    <path d="M-290 6 C-300 -80 -250 -190 -150 -240 C-70 -286 60 -292 150 -250 C240 -210 300 -120 292 6 Z" fill={cor} {...st} strokeWidth={4.5} />
    <path d="M-200 -170 C-150 -230 -60 -260 20 -262" fill="none" stroke="#b9a596" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
    <g fill="none" stroke="#3b2416" strokeWidth={3} strokeLinecap="round" opacity={0.4}>
      <path d="M-120 -60 q30 -30 70 -20" /><path d="M90 -150 q30 10 40 50" /><path d="M150 -40 q-30 -20 -60 0" /><path d="M-230 -30 q20 -10 40 4" />
    </g>
    <path d="M-250 6 q20 -26 44 -6 q16 -22 36 0" fill="#8fae6a" {...st} strokeWidth={3} />
    <path d="M190 6 q14 -22 34 -4 q14 -18 32 4" fill="#8fae6a" {...st} strokeWidth={3} />
  </g>
);
void VERDE;
