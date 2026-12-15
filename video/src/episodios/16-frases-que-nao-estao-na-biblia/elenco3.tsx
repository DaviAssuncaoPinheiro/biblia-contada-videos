// Peças novas do ep. 16, bloco 3 (item 4 "o fardo" e final), no traço Tinta e Papel.
// Regra da casa: mão segurando coisa = manga atrás, mão por cima (as peças redesenham a mão/casco por cima do objeto).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Ovelha, OvelhaProps, Pessoa, PessoaProps, Pt } from "../../estilo/personagens";
import { Hach } from "../../estilo/pecas";
import { SS } from "../../estilo/dinamica";
import { Em, pisca } from "../04-como-vai-ser-o-ceu/kit";

const T = COR.tinta;

// ------------------------------------------------------------------ o fardo
/** trouxa de pano amarrada com corda. Origem no meio da base; w×h (desenho-base 400×440). */
export const Fardo: React.FC<{ id: string; w?: number; h?: number; cor?: string; frio?: boolean; rot?: number }> = ({ id, w = 400, h = 440, cor, frio, rot = 0 }) => {
  const c = cor ?? (frio ? "#9a8f7e" : "#a8916c");
  const corpo = "M-178 -12 C-226 -70 -228 -176 -200 -236 C-222 -300 -176 -372 -104 -392 C-74 -420 -30 -428 -10 -420 L14 -420 C50 -430 100 -416 126 -388 C192 -366 224 -290 204 -232 C232 -160 222 -64 180 -12 C110 14 -110 14 -178 -12 Z";
  return (
    <g transform={`rotate(${rot}) scale(${w / 400} ${h / 440})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={0} rx={190} ry={18} fill={T} opacity={0.18} />
      <clipPath id={`${id}c`}><path d={corpo} /></clipPath>
      <path d={corpo} fill={c} stroke={T} strokeWidth={6} />
      <Hach id={`${id}h`} clip={`${id}c`} x0={40} y0={-460} x1={240} y1={10} ang={-60} gap={11} sw={2} op={0.5} seed={7} />
      <Hach id={`${id}h2`} clip={`${id}c`} x0={-240} y0={-110} x1={240} y1={12} ang={-20} gap={12} sw={1.8} op={0.35} seed={3} />
      {/* dobras do pano */}
      <path d="M-120 -360 C-96 -310 -104 -270 -134 -236 M96 -376 C78 -330 86 -290 114 -262 M-70 -140 C-50 -100 -60 -60 -90 -34 M70 -150 C60 -110 70 -70 100 -44 M-150 -300 C-130 -290 -120 -270 -122 -250" stroke={T} strokeWidth={3} fill="none" opacity={0.75} />
      {/* remendo */}
      <g transform="translate(-100 -140) rotate(-8)">
        <rect x={-44} y={-36} width={88} height={72} fill={frio ? "#7f8a92" : "#8f6a4a"} stroke={T} strokeWidth={4} />
        <path d="M-38 -28 L38 -28 L38 28 L-38 28 Z" stroke="#f2e6cc" strokeWidth={2.4} strokeDasharray="7 7" fill="none" />
      </g>
      {/* cordas cruzadas */}
      {["M-210 -230 C-100 -200 100 -200 212 -232", "M0 -420 C-14 -300 -14 -120 0 6"].map((d, i) => (
        <g key={i} fill="none">
          <path d={d} stroke={T} strokeWidth={20} />
          <path d={d} stroke="#c9a46a" strokeWidth={11} />
          <path d={d} stroke="#8b5a35" strokeWidth={2.4} strokeDasharray="6 10" />
        </g>
      ))}
      {/* nó no alto */}
      <path d="M-40 -414 C-84 -486 -22 -506 0 -440 C22 -506 84 -486 40 -414 Z" fill={c} stroke={T} strokeWidth={6} />
      <circle cx={0} cy={-420} r={19} fill="#c9a46a" stroke={T} strokeWidth={5} />
    </g>
  );
};
/** ponto da borda do fardo (local do fardo, sem rotação) na altura do meio: [x, y] */
export const bordaFardo = (lado: -1 | 1, w = 400, h = 440): Pt => [lado * 206 * (w / 400), -230 * (h / 440)];

/** alças de corda (do ombro à mão), desenhadas por cima do corpo; a mão é redesenhada por cima */
const Alca: React.FC<{ de: Pt; ate: Pt; mao: React.ReactNode }> = ({ de, ate, mao }) => {
  const d = `M${de[0]} ${de[1]} Q${(de[0] + ate[0]) / 2 + (de[0] > 0 ? 8 : -8)} ${(de[1] + ate[1]) / 2} ${ate[0]} ${ate[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={T} strokeWidth={14} />
      <path d={d} stroke="#c9a46a" strokeWidth={7} />
      <g transform={`translate(${ate[0]} ${ate[1]})`}>{mao}</g>
    </g>
  );
};
export const Casco: React.FC = () => <circle r={12.5} fill={COR.casco} stroke={T} strokeWidth={4} />;
export const MaoP: React.FC<{ pele?: string; r?: number }> = ({ pele = COR.pele, r = 15 }) => <circle r={r} fill={pele} stroke={T} strokeWidth={4} />;

/** Ovelha carregando o fardo nas costas: fardo atrás (apoiado no lombo), alças sobre os ombros até os cascos.
 *  ergue: quanto o fardo já foi levantado (px locais, para cima); alcas=false quando alguém tira o fardo. */
export const OvCarga: React.FC<OvelhaProps & {
  a: number; x: number; y: number; s?: number; ss?: [number, number]; rot?: number; k?: number; esp?: boolean;
  fw?: number; fh?: number; ergue?: number; ergueX?: number; alcas?: boolean; frio?: boolean; fid: string; semFardo?: boolean; antesFardo?: React.ReactNode; entre?: React.ReactNode; tilt?: number;
}> = ({ a, x, y, s = 1, ss = [1, 1], rot = 0, k = 0, esp, fw = 400, fh = 440, ergue = 0, ergueX = 0, alcas = true, frio, fid, semFardo, antesFardo, entre, tilt = 0, ...p }) => {
  const mE: Pt = alcas ? [-30, -112] : (p.maoE ?? [-86, -66]);
  const mD: Pt = alcas ? [30, -112] : (p.maoD ?? [86, -66]);
  return (
    <Em x={x} y={y} s={s} rot={rot} espelho={esp}>
      <SS s={ss}>
        {antesFardo}
        {!semFardo && <g transform={`translate(${ergueX} ${-60 - ergue})`}><Fardo id={fid} w={fw} h={fh} frio={frio} rot={tilt} /></g>}
        {entre}
        <Ovelha piscar={pisca(a, k)} {...p} maoE={mE} maoD={mD} id={`${fid}o`} />
        {alcas && !semFardo && (
          <>
            <Alca de={[-62, -150]} ate={mE} mao={<Casco />} />
            <Alca de={[62, -150]} ate={mD} mao={<Casco />} />
          </>
        )}
      </SS>
    </Em>
  );
};

/** Pessoa carregando um fardo nas costas (Paulo). */
export const PsCarga: React.FC<Omit<PessoaProps, "id"> & {
  id: string; a: number; x: number; y: number; s?: number; ss?: [number, number]; rot?: number; k?: number; fw?: number; fh?: number; frio?: boolean;
}> = ({ id, a, x, y, s = 1, ss = [1, 1], rot = 0, k = 0, fw = 380, fh = 330, frio, ...p }) => {
  const mE: Pt = [-34, -172], mD: Pt = [34, -172];
  return (
    <Em x={x} y={y} s={s} rot={rot}>
      <SS s={ss}>
        <g transform="translate(0 -150)"><Fardo id={`${id}f`} w={fw} h={fh} frio={frio} rot={-4} /></g>
        <Pessoa id={id} piscar={pisca(a, k)} {...p} maoE={mE} maoD={mD} />
        <Alca de={[-44, -244]} ate={mE} mao={<MaoP pele={p.pele} />} />
        <Alca de={[44, -244]} ate={mD} mao={<MaoP pele={p.pele} />} />
      </SS>
    </Em>
  );
};

/** gotas de suor (perto de uma cabeça) */
export const Suor: React.FC<{ a: number; n?: number }> = ({ a, n = 3 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const f = ((a * 1.3 + i * 0.37) % 1);
      return <path key={i} transform={`translate(${(i - 1) * 30 + (i % 2 ? 6 : -6)} ${f * 60}) scale(${1 - f * 0.4})`} opacity={1 - f} d="M0 -16 q10 16 0 22 q-10 -6 0 -22 z" fill="#bcd6e6" stroke={T} strokeWidth={2.6} />;
    })}
  </g>
);

// ------------------------------------------------------------------ frio
/** neve/garoa fria caindo com vento (determinística) */
export const Neve: React.FC<{ a: number; n?: number; op?: number; vento?: number }> = ({ a, n = 60, op = 0.85, vento = 120 }) => (
  <g opacity={op}>
    {Array.from({ length: n }, (_, i) => {
      const sx = (i * 397) % 2100 - 90, vel = 90 + (i * 53) % 70, r = 3 + (i * 7) % 5;
      const y = ((a * vel + i * 131) % 1240) - 80;
      const x = sx + ((a * vento + i * 31) % 400) - 200 + Math.sin(a * 1.6 + i) * 14;
      return <circle key={i} cx={x} cy={y} r={r} fill="#f4f6f8" stroke={T} strokeWidth={1.2} />;
    })}
  </g>
);
/** riscos de vento passando */
export const Vento: React.FC<{ a: number; n?: number; y0?: number; y1?: number }> = ({ a, n = 6, y0 = 200, y1 = 800 }) => (
  <g fill="none" stroke="#f4f6f8" strokeLinecap="round" opacity={0.75}>
    {Array.from({ length: n }, (_, i) => {
      const y = y0 + ((y1 - y0) * ((i * 37) % 100)) / 100;
      const x = ((a * (700 + i * 60) + i * 523) % 2600) - 400;
      return <path key={i} d={`M${x} ${y} q120 -26 240 0 t240 0`} strokeWidth={5} />;
    })}
  </g>
);
/** véu de cor por cima da cena (frio = azul acinzentado), em multiply */
export const Veu: React.FC<{ cor?: string; op?: number; x0?: number; x1?: number; id?: string }> = ({ cor = "#7f9ab0", op = 0.45, x0, x1, id = "veu" }) => (
  x0 === undefined ? <rect x={-200} y={-200} width={2320} height={1480} fill={cor} opacity={op} style={{ mixBlendMode: "multiply" }} /> : (
    <g style={{ mixBlendMode: "multiply" }}>
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
          <stop offset={`${(x0 / 1920) * 100}%`} stopColor={cor} stopOpacity={0} />
          <stop offset={`${((x1 ?? 1920) / 1920) * 100}%`} stopColor={cor} stopOpacity={op} />
        </linearGradient>
      </defs>
      <rect x={0} y={-200} width={1920} height={1480} fill={`url(#${id})`} />
    </g>
  )
);

// ------------------------------------------------------------------ balão com tarja
/** balão de fala (cauda até `cauda`, em coordenadas locais) */
export const BalaoFala: React.FC<{ w: number; h: number; cauda: Pt; children?: React.ReactNode }> = ({ w, h, cauda, children }) => {
  const x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2, r = 46;
  const bx = Math.max(x0 + 80, Math.min(x1 - 140, cauda[0] + 40));
  const d = `M${x0 + r} ${y0} L${x1 - r} ${y0 - 4} Q${x1} ${y0 - 4} ${x1 + 2} ${y0 + r} L${x1} ${y1 - r} Q${x1} ${y1} ${x1 - r} ${y1 + 2}
    L${bx + 60} ${y1 + 2} L${cauda[0]} ${cauda[1]} L${bx} ${y1} L${x0 + r} ${y1} Q${x0 - 2} ${y1} ${x0} ${y1 - r} L${x0 - 2} ${y0 + r} Q${x0} ${y0} ${x0 + r} ${y0} Z`;
  return (
    <g strokeLinejoin="round">
      <path d={d} transform="translate(10 12)" fill={T} opacity={0.25} />
      <path d={d} fill="#fffaf0" stroke={T} strokeWidth={7} />
      {children}
    </g>
  );
};
/** tarja preta (censura) que é arrancada da esquerda para a direita (arranca 0..1) */
export const Tarja: React.FC<{ w: number; h: number; arranca?: number }> = ({ w, h, arranca = 0 }) => {
  if (arranca >= 1) return null;
  const k = arranca;
  const ang = -38 * Math.min(1, k * 1.6), sobe = -160 * k * k, sx = 1 - 0.35 * k;
  return (
    <g transform={`translate(${w / 2 + 40 * k} ${sobe}) rotate(${ang}) scale(${sx} 1) translate(${-w / 2} 0)`} opacity={k > 0.7 ? (1 - k) / 0.3 : 1}>
      {k > 0 && <path d={`M${-w / 2} ${h / 2} L${w / 2} ${h / 2} L${w / 2} ${h / 2 + 14} L${-w / 2} ${h / 2 + 8} Z`} fill="#e9e1cf" />}
      <path d={`M${-w / 2} ${-h / 2 + 4} L${w / 2} ${-h / 2} L${w / 2 + 4} ${h / 2 - 2} L${-w / 2 - 3} ${h / 2 + 3} Z`} fill="#1f1714" stroke={T} strokeWidth={4} />
      <path d={`M${-w / 2 + 20} ${-h / 2 + 14} L${w / 2 - 30} ${-h / 2 + 10}`} stroke="#4a3f3a" strokeWidth={4} strokeLinecap="round" />
      {/* serrilhado da fita */}
      <path d={`M${w / 2} ${-h / 2} l10 ${h / 6} l-10 ${h / 6} l10 ${h / 6} l-10 ${h / 6} l10 ${h / 6} l-10 ${h / 6}`} fill="#1f1714" stroke={T} strokeWidth={3} />
    </g>
  );
};

// ------------------------------------------------------------------ verso com marca-texto
export type Seg = { t: string; m?: number; cor?: string; verm?: boolean };
const LARG: Record<string, number> = { " ": 0.24, I: 0.27, ".": 0.24, ",": 0.24, "…": 0.62, "“": 0.32, "”": 0.32, ":": 0.24, M: 0.72, W: 0.78, Ã: 0.56, Í: 0.27 };
/** largura estimada de um texto em Londrina (em px, para fonte `fs`) */
export const largTxt = (t: string, fs: number) => [...t].reduce((s, c) => s + (LARG[c] ?? 0.55), 0) * fs;
/** posições [x0, largura] de cada segmento de uma linha centrada em 0 */
export const layoutLinha = (l: Seg[], fs: number) => {
  const ws = l.map((s) => largTxt(s.t, fs));
  const tot = ws.reduce((a, b) => a + b, 0);
  let x = -tot / 2;
  return ws.map((w) => { const r: [number, number] = [x, w]; x += w; return r; });
};
/** pergaminho com título e linhas; segmentos com m>0 ganham marca-texto (0..1 da esquerda p/ direita) */
export const RoloVerso: React.FC<{ titulo: string; linhas: Seg[][]; w?: number; fs?: number; dy?: number; mostra?: number; porta?: React.ReactNode }> = ({ titulo, linhas, w = 1300, fs = 70, dy = 104, mostra = 99, porta }) => {
  const h = 170 + linhas.length * dy;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 8} L${w / 2 + 8} ${h / 2} L${-w / 2 - 6} ${h / 2 + 6} Z`} transform="translate(14 16)" fill={T} opacity={0.22} />
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 8} L${w / 2 + 8} ${h / 2} L${-w / 2 - 6} ${h / 2 + 6} Z`} fill="#f2e3c0" stroke={T} strokeWidth={7} />
      {[-1, 1].map((l) => <rect key={l} x={l * (w / 2 + 12) - 26} y={-h / 2 - 44} width={52} height={h + 88} rx={22} fill="#8a5a34" stroke={T} strokeWidth={6} />)}
      {[-1, 1].map((l) => [-1, 1].map((v) => <circle key={`${l}${v}`} cx={l * (w / 2 + 12)} cy={v * (h / 2 + 44)} r={18} fill="#c9a24a" stroke={T} strokeWidth={5} />))}
      <text x={0} y={-h / 2 + 84} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={66} fill={COR.verm} letterSpacing={2}>{titulo}</text>
      <path d={`M${-w * 0.28} ${-h / 2 + 106} Q0 ${-h / 2 + 116} ${w * 0.28} ${-h / 2 + 102}`} stroke={COR.verm} strokeWidth={5} fill="none" strokeLinecap="round" />
      {porta}
      {linhas.map((l, i) => {
        const vis = Math.max(0, Math.min(1, mostra - i));
        if (vis <= 0) return null;
        const y = -h / 2 + 200 + i * dy;
        const pos = layoutLinha(l, fs);
        return (
          <g key={i} opacity={vis} transform={`translate(${(1 - vis) * -30} 0)`}>
            {l.map((s, j) => s.m && s.m > 0 ? (
              <path key={`m${j}`} d={`M${pos[j][0] - 8} ${y - fs * 0.78} L${pos[j][0] - 8 + (pos[j][1] + 16) * s.m} ${y - fs * 0.82} L${pos[j][0] - 4 + (pos[j][1] + 16) * s.m} ${y + fs * 0.16} L${pos[j][0] - 10} ${y + fs * 0.2} Z`} fill={s.cor ?? "#f5d742"} opacity={0.85} />
            ) : null)}
            {l.map((s, j) => (
              <text key={j} xmlSpace="preserve" x={pos[j][0]} y={y} fontFamily={FONTE.titulo} fontSize={fs} fill={s.verm ? COR.verm : T} textLength={pos[j][1]} lengthAdjust="spacingAndGlyphs">{s.t}</text>
            ))}
          </g>
        );
      })}
    </g>
  );
};
/** marca-texto (a ponta fica na origem, corpo para cima-direita) */
export const MarcaTexto: React.FC<{ cor?: string; s?: number }> = ({ cor = "#f5d742", s = 1 }) => (
  <g transform={`scale(${s}) rotate(-35)`} strokeLinejoin="round" stroke={T} strokeWidth={5}>
    <path d="M-14 -10 L14 -10 L10 -34 L-10 -34 Z" fill={cor} />
    <rect x={-26} y={-150} width={52} height={118} rx={8} fill="#fbf8f1" />
    <rect x={-26} y={-230} width={52} height={86} rx={10} fill={cor} />
    <path d="M-26 -70 L26 -70" strokeWidth={3} />
    <path d="M-12 -140 L-12 -80" stroke="#e8dcc0" strokeWidth={6} />
  </g>
);

// ------------------------------------------------------------------ porta de saída
/** parede escura com porta que abre (abre 0..1) e a luz entrando; origem = centro da soleira */
export const PortaSaida: React.FC<{ a: number; abre: number; w?: number; h?: number }> = ({ a, abre, w = 300, h = 520 }) => {
  const luz = Math.min(1, abre * 1.4);
  const fl = w * (1 - 0.82 * abre);
  return (
    <g strokeLinejoin="round">
      {/* luz no chão */}
      {luz > 0 && <path d={`M${-w / 2} 0 L${w / 2} 0 L${w * 1.6} 330 L${-w * 1.6} 330 Z`} fill="#fff1c4" opacity={0.7 * luz} />}
      {/* raios saindo */}
      {luz > 0 && (
        <g opacity={0.55 * luz}>
          {Array.from({ length: 14 }, (_, i) => {
            const g = (i / 14) * Math.PI * 2 + 0.1 + Math.sin(a * 1.2 + i) * 0.02;
            const L = 1000 + (i % 3) * 160, d = 0.07;
            return <path key={i} d={`M0 ${-h / 2} L${Math.cos(g - d) * L} ${-h / 2 + Math.sin(g - d) * L} L${Math.cos(g + d) * L} ${-h / 2 + Math.sin(g + d) * L} Z`} fill="#fff3c8" />;
          })}
        </g>
      )}
      {/* batente de pedra */}
      <path d={`M${-w / 2 - 46} 4 L${-w / 2 - 46} ${-h - 10} Q0 ${-h - 120} ${w / 2 + 46} ${-h - 10} L${w / 2 + 46} 4 Z`} fill="#6e6470" stroke={T} strokeWidth={7} />
      {/* vão (luz) */}
      <path d={`M${-w / 2} 0 L${-w / 2} ${-h + 40} Q0 ${-h - 50} ${w / 2} ${-h + 40} L${w / 2} 0 Z`} fill={luz > 0 ? "#fff6d6" : "#1f1820"} stroke={T} strokeWidth={6} />
      {/* folha da porta (dobradiça à esquerda) */}
      <path d={`M${-w / 2} 0 L${-w / 2} ${-h + 40} Q${-w / 2 + fl * 0.5} ${-h - 50 + (1 - fl / w) * 30} ${-w / 2 + fl} ${-h + 40 + (1 - fl / w) * 20} L${-w / 2 + fl} ${(1 - fl / w) * 26} Z`} fill="#6a4228" stroke={T} strokeWidth={6} />
      <path d={`M${-w / 2 + fl * 0.33} ${-h + 30} L${-w / 2 + fl * 0.33} -10 M${-w / 2 + fl * 0.66} ${-h + 30} L${-w / 2 + fl * 0.66} -6`} stroke={T} strokeWidth={3} opacity={0.6} />
      <circle cx={-w / 2 + fl * 0.85} cy={-h * 0.45} r={10} fill={COR.ouro} stroke={T} strokeWidth={3} />
    </g>
  );
};

// ------------------------------------------------------------------ escrita
/** pena de escrever (ponta na origem) */
export const Pena: React.FC<{ rot?: number; s?: number }> = ({ rot = -30, s = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0 L-4 -40" stroke={T} strokeWidth={6} />
    <path d="M-4 -30 C-40 -80 -40 -170 -10 -220 C10 -170 20 -90 -4 -30 Z" fill="#f6efe0" stroke={T} strokeWidth={4.5} />
    <path d="M-4 -40 C-10 -100 -12 -160 -10 -214" stroke={T} strokeWidth={2.5} fill="none" />
    <path d="M-8 -80 l-18 -14 M-8 -110 l-20 -14 M-8 -140 l-18 -14 M-6 -90 l14 -16 M-6 -120 l14 -16" stroke={T} strokeWidth={2} />
  </g>
);
/** carta de pergaminho segura numa mão (a mão é redesenhada por cima, na borda esquerda) */
export const Carta: React.FC<{ escreve?: number; titulo?: string; pele?: string; rot?: number }> = ({ escreve = 1, titulo = "AOS CORÍNTIOS", pele = COR.pele, rot = -8 }) => (
  <g transform={`rotate(${rot})`} strokeLinejoin="round">
    <path d="M-8 -96 L170 -104 L176 96 L-4 102 Z" fill="#f2e3c0" stroke={T} strokeWidth={5} />
    <text x={84} y={-62} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={18} fill={COR.verm}>{titulo}</text>
    {[0, 1, 2, 3, 4].map((i) => {
      const k = Math.max(0, Math.min(1, escreve * 5 - i));
      return k > 0 ? <path key={i} d={`M16 ${-30 + i * 26} L${16 + 140 * k} ${-32 + i * 26}`} stroke={T} strokeWidth={3} strokeDasharray="10 6" /> : null;
    })}
    <circle cx={0} cy={0} r={15} fill={pele} stroke={T} strokeWidth={4} />
  </g>
);

// ------------------------------------------------------------------ Jesus / mãos
/** braço solto (vem de fora do quadro): manga com punho dourado e mão por cima, apontada na direção do braço */
export const BracoSolto: React.FC<{ de: Pt; ate: Pt; larg?: number; cor?: string; pele?: string; curva?: number }> = ({ de, ate, larg = 44, cor = COR.la, pele = COR.pele, curva = 0.12 }) => {
  const mx = (de[0] + ate[0]) / 2, my = (de[1] + ate[1]) / 2;
  const px = -(ate[1] - de[1]) * curva, py = (ate[0] - de[0]) * curva;
  const cx = mx + px, cy = my + py;
  const ang = Math.atan2(ate[1] - cy, ate[0] - cx), g = (ang * 180) / Math.PI;
  const pu: Pt = [ate[0] - Math.cos(ang) * larg * 0.55, ate[1] - Math.sin(ang) * larg * 0.55];
  const d = `M${de[0]} ${de[1]} Q${cx} ${cy} ${pu[0]} ${pu[1]}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={d} fill="none" stroke={T} strokeWidth={larg + 10} />
      <path d={d} fill="none" stroke={cor} strokeWidth={larg} />
      <path d={d} fill="none" stroke={T} strokeWidth={2} opacity={0.5} strokeDasharray="40 60" transform={`translate(0 ${larg * 0.2})`} />
      <g transform={`translate(${ate[0]} ${ate[1]}) rotate(${g})`}>
        <path d={`M${-larg * 0.75} ${-larg * 0.6} L${-larg * 0.55} ${larg * 0.6}`} stroke={T} strokeWidth={larg * 0.32 + 8} />
        <path d={`M${-larg * 0.75} ${-larg * 0.6} L${-larg * 0.55} ${larg * 0.6}`} stroke={COR.ouro} strokeWidth={larg * 0.32} />
        <path d={`M${-larg * 0.4} ${-larg * 0.46} C${larg * 0.1} ${-larg * 0.62} ${larg * 0.62} ${-larg * 0.42} ${larg * 0.66} ${-larg * 0.04} C${larg * 0.7} ${larg * 0.34} ${larg * 0.2} ${larg * 0.52} ${-larg * 0.36} ${larg * 0.44} Z`} fill={pele} stroke={T} strokeWidth={4.5} />
        <path d={`M${larg * 0.18} ${-larg * 0.46} C${larg * 0.3} ${-larg * 0.86} ${larg * 0.62} ${-larg * 0.8} ${larg * 0.5} ${-larg * 0.38}`} fill={pele} stroke={T} strokeWidth={4} />
        <path d={`M${larg * 0.34} ${-larg * 0.1} l${larg * 0.26} 0 M${larg * 0.3} ${larg * 0.16} l${larg * 0.26} 0`} stroke={T} strokeWidth={2.6} />
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ final
/** celular com notificação de direct (k = 0..1 entrada do aviso) */
export const CelDirect: React.FC<{ k?: number; txt?: string }> = ({ k = 1, txt = "EU QUERO" }) => (
  <g strokeLinejoin="round">
    <rect x={-120} y={-230} width={240} height={460} rx={34} fill="#2f2a2e" stroke={T} strokeWidth={7} />
    <rect x={-102} y={-196} width={204} height={390} rx={14} fill="#f6edd8" />
    <circle cx={0} cy={-212} r={6} fill="#5a5258" />
    {/* conversa */}
    <rect x={-86} y={-150} width={130} height={44} rx={16} fill="#e2d6bd" stroke={T} strokeWidth={3} />
    <g transform={`translate(0 ${(1 - k) * -40})`} opacity={k}>
      <rect x={-40} y={-90} width={126} height={50} rx={16} fill={COR.verm} stroke={T} strokeWidth={3} />
      <text x={23} y={-56} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={26} fill="#fff6e6">{txt}</text>
      <rect x={-86} y={-24} width={160} height={92} rx={16} fill="#fffaf0" stroke={T} strokeWidth={3} />
      <path d="M-70 0 L50 -2 M-70 22 L40 20 M-70 44 L20 42" stroke={T} strokeWidth={3} opacity={0.6} />
    </g>
    {/* aviso do topo */}
    <g transform={`translate(0 ${-196 + 60 * k - 60})`} opacity={k}>
      <rect x={-96} y={0} width={192} height={56} rx={14} fill="#fffaf0" stroke={T} strokeWidth={4} />
      <circle cx={-66} cy={28} r={16} fill={COR.verm} stroke={T} strokeWidth={3} />
      <text x={-66} y={37} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={24} fill="#fff6e6">1</text>
      <text x={14} y={37} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={26} fill={T}>DIRECT</text>
    </g>
  </g>
);

/** braço de Pessoa (mesma curva do personagem), para redesenhar uma manga por cima de um objeto */
export const BracoP: React.FC<{ de: Pt; ate: Pt; larg?: number; cor: string; curva?: number }> = ({ de, ate, larg = 30, cor, curva = 0.25 }) => {
  const mx = (de[0] + ate[0]) / 2, my = (de[1] + ate[1]) / 2;
  let px = -(ate[1] - de[1]), py = ate[0] - de[0];
  if (Math.sign(px) !== Math.sign(de[0]) && px !== 0) { px = -px; py = -py; }
  const d = `M${de[0]} ${de[1]} Q${(mx + px * curva).toFixed(1)} ${(my + py * curva).toFixed(1)} ${ate[0]} ${ate[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={T} strokeWidth={larg + 9} />
      <path d={d} stroke={cor} strokeWidth={larg} />
    </g>
  );
};
