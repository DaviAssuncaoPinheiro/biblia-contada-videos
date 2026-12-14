// Curto 04 — a PÁGINA DO SALMO 91 e a TIRA cortada ("em todos os teus caminhos"). Objeto-símbolo do vídeo:
// aparece no gancho (garra corta), é aberta no N3, a tira sai no N4, a página volta inteira no F1 e fecha o loop no F2.
// Contrato: PaginaSalmo é desenhada com o CENTRO na origem (0,0), 760 x 1000. A tira fica em TIRA (coordenadas locais).
import { React, FONTE, VERM, TINTA, AMARELO, L, ir } from "./comum";

export const PAG = { w: 760, h: 1000 } as const;
/** centro e tamanho da tira dentro da página (coordenadas locais da página) */
export const TIRA = { x: 0, y: 170, w: 640, h: 78 } as const;
export const TIRA_TXT = "em todos os teus caminhos.";

const papel = "#fbf3df", papelS = "#efe0bd", linhaTxt = "#3a281d";
const tiraD = (w: number, h: number) => {
  const pts: string[] = [];
  const n = 22;
  const rnd = (s: number, i: number) => { const r = Math.sin(s * 12.9898 + i * 78.233) * 43758.5453; return r - Math.floor(r) - 0.5; };
  for (let i = 0; i <= n; i++) pts.push(`${(-w / 2 + (w * i) / n).toFixed(1)} ${(-h / 2 + rnd(3, i) * 9).toFixed(1)}`);
  for (let i = n; i >= 0; i--) pts.push(`${(-w / 2 + (w * i) / n).toFixed(1)} ${(h / 2 + rnd(7, i) * 9).toFixed(1)}`);
  return `M${pts.join(" L")} Z`;
};

/**
 * A tira de papel cortada, centrada na origem. `marca` 0..1 = grifo amarelo passando; `brilho` 0..1 = luz dourada (no F1).
 * `vira` -1..1 = gira em torno do eixo X (efeito de papel virando no ar). `verso` = mostra as costas (papel liso, sem texto): esconde o que foi cortado até o N3.
 */
export const Tira: React.FC<{ marca?: number; brilho?: number; vira?: number; s?: number; verso?: boolean }> = ({ marca = 1, brilho = 0, vira = 0, s = 1, verso = false }) => {
  const d = tiraD(TIRA.w, TIRA.h);
  return (
    <g transform={`scale(${s} ${s * (1 - Math.abs(vira) * 0.85)})`}>
      {brilho > 0.01 && <ellipse rx={TIRA.w * 0.62} ry={TIRA.h * 1.6} fill="#ffe9a8" opacity={0.75 * brilho} filter="url(#bri2)" />}
      <path d={d} fill="rgba(43,29,23,0.25)" transform="translate(8 10)" />
      <path d={d} fill={verso ? "#efe0bd" : papel} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {verso && <path d={`M${-TIRA.w / 2 + 30} 6 L${TIRA.w / 2 - 30} 2`} stroke={L} strokeWidth={2} opacity={0.18} />}
      {!verso && marca > 0.01 && (
        <rect x={-TIRA.w / 2 + 22} y={-24} width={(TIRA.w - 44) * Math.min(1, marca)} height={48} rx={10} fill={AMARELO} opacity={0.95} />
      )}
      {!verso && <text x={0} y={15} textAnchor="middle" fontFamily={FONTE.mao} fontSize={50} fill={linhaTxt}>{TIRA_TXT}</text>}
    </g>
  );
};

type Linha = { t: string; y: number; tam?: number; cor?: string; n?: string };
const V1: Linha[] = [
  { t: "Aquele que habita no esconderijo", y: -250, n: "1" },
  { t: "do Altíssimo descansa à sombra", y: -192 },
  { t: "do Onipotente.", y: -134 },
];
const V11: Linha[] = [
  { t: "Ele manda os seus anjos cuidarem", y: 54, n: "11" },
  { t: "de você, para te guardarem", y: 112 },
  // linha 3 = TIRA (y=170)
];
const V12: Linha[] = [
  { t: "Eles te seguram nas mãos, pra você", y: 270, n: "12" },
  { t: "não bater o pé numa pedra.", y: 328 },
];

/**
 * A página do Salmo 91 (centro na origem).
 * corte 0..1: 0 = inteira; 0..1 = a tesoura avançando da esquerda pra direita na linha da tira; 1 = tira fora (buraco).
 * semTira: não desenha a tira no lugar (use quando a tira estiver voando solta; combine com corte=1).
 * marca 0..1: grifo amarelo na tira. foco: "1" | "11" | null — escurece o resto e deixa o versículo em foco.
 * volta 0..1 (F1): o buraco some e a tira se encaixa com brilho.
 */
export const PaginaSalmo: React.FC<{ corte?: number; semTira?: boolean; marca?: number; foco?: "1" | "11" | null; volta?: number; brilho?: number }> = ({
  corte = 0, semTira = false, marca = 0, foco = null, volta = 0, brilho = 0,
}) => {
  const { w, h } = PAG;
  const buraco = corte >= 1 && volta < 1;
  const linhas = (ls: Linha[], dim: boolean) => ls.map((l, i) => (
    <g key={i} opacity={dim ? 0.28 : 1}>
      {l.n && <text x={-w / 2 + 48} y={l.y} fontFamily={FONTE.titulo} fontSize={26} fill={VERM}>{l.n}</text>}
      <text x={-w / 2 + 92} y={l.y} fontFamily={FONTE.mao} fontSize={l.tam ?? 46} fill={l.cor ?? linhaTxt}>{l.t}</text>
    </g>
  ));
  const tx = TIRA.x, ty = TIRA.y;
  const cortaX = -TIRA.w / 2 + TIRA.w * Math.min(1, corte);
  return (
    <g>
      {brilho > 0.01 && <rect x={-w / 2 - 60} y={-h / 2 - 60} width={w + 120} height={h + 120} rx={60} fill="#ffe9a8" opacity={0.7 * brilho} filter="url(#nev2)" />}
      {/* sombra + folha */}
      <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={26} fill="rgba(43,29,23,0.28)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={papel} stroke={L} strokeWidth={6} />
      <rect x={-w / 2 + 18} y={-h / 2 + 18} width={w - 36} height={h - 36} rx={18} fill="none" stroke={papelS} strokeWidth={4} />
      {/* cabeçalho */}
      <text x={-w / 2 + 52} y={-h / 2 + 92} fontFamily={FONTE.titulo} fontSize={58} fill={TINTA} letterSpacing={2}>SALMO</text>
      <g transform={`translate(${-w / 2 + 300} ${-h / 2 + 72})`}>
        <circle r={52} fill={VERM} stroke={L} strokeWidth={5} />
        <text y={21} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={60} fill="#fbf3df">91</text>
      </g>
      <path d={`M${-w / 2 + 50} ${-h / 2 + 140} L${w / 2 - 50} ${-h / 2 + 140}`} stroke={L} strokeWidth={3} opacity={0.35} />
      {linhas(V1, foco === "11")}
      <text x={0} y={-40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={linhaTxt} opacity={foco ? 0.2 : 0.45}>• • •</text>
      {linhas(V11, foco === "1")}
      {/* linha da tira */}
      {!buraco && !semTira && (
        <g transform={`translate(${tx} ${ty})`} opacity={foco === "1" ? 0.28 : 1}>
          {marca > 0.01 && <rect x={-TIRA.w / 2 + 22} y={-24} width={(TIRA.w - 44) * Math.min(1, marca)} height={48} rx={10} fill={AMARELO} opacity={0.95} />}
          <text x={-w / 2 + 92 - tx} y={15} fontFamily={FONTE.mao} fontSize={50} fill={linhaTxt}>{TIRA_TXT}</text>
        </g>
      )}
      {/* tesoura passando: linha tracejada já cortada */}
      {corte > 0 && corte < 1 && (
        <g transform={`translate(${tx} ${ty})`}>
          <path d={`M${-TIRA.w / 2} ${-TIRA.h / 2} L${cortaX} ${-TIRA.h / 2} M${-TIRA.w / 2} ${TIRA.h / 2} L${cortaX} ${TIRA.h / 2}`} stroke={L} strokeWidth={4} />
          <path d={`M${cortaX} ${-TIRA.h / 2} L${TIRA.w / 2} ${-TIRA.h / 2} M${cortaX} ${TIRA.h / 2} L${TIRA.w / 2} ${TIRA.h / 2}`} stroke={L} strokeWidth={3} strokeDasharray="10 10" opacity={0.6} />
        </g>
      )}
      {/* buraco onde estava a tira */}
      {(buraco || (semTira && corte >= 1)) && (
        <g transform={`translate(${tx} ${ty})`} opacity={1 - volta}>
          <path d={tiraD(TIRA.w, TIRA.h)} fill="#3a2a3e" stroke={L} strokeWidth={4} />
          <path d={tiraD(TIRA.w, TIRA.h)} fill="#000" opacity={0.25} transform="translate(0 6) scale(0.98 0.8)" />
        </g>
      )}
      {volta > 0.01 && (
        <g transform={`translate(${tx} ${ty + ir(volta, 0, 1, -40, 0)})`} opacity={volta}>
          <Tira marca={1} brilho={volta} />
        </g>
      )}
      {linhas(V12, foco === "1")}
    </g>
  );
};
