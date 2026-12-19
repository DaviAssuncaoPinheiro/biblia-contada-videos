// Ep. 19 — ELENCO COMPARTILHADO (Estilo Mascote v2). Todos os módulos de cena importam daqui; ninguém edita este arquivo além da base.
//   OvelhaPijama   personagem-fio ("você"): Ovelha2 + pijama listrado azul + gorro de dormir com pompom. Pés na origem, altura ≈ 330.
//   Quarto19       fundo do quarto à noite (parede azul, janela com lua, chão de tábua). `luz` = abajur aceso, `aurora` = amanhecendo.
//   Cama19         cama vista de frente (cabeceira atrás, travesseiro, cobertor por cima de `children`).
//   CriadoMudo19   criado-mudo com abajur e celular (tela acende; `app` mostra o print real do Bíblia Contada).
//   NuvemSonho19   balão de sonho (nuvem com bolinhas até a cabeça); `children` recortados dentro, centro (0,0).
//   Cobra19        cobra de desenho (enrolada, pescoço em S, cabeça com olhos e presas). `bote` 0..1 = dá o bote e abre a boca.
//   Hud19          rastreador das 3 nuvens (CABEÇA / MENTIRA / DEUS) + selo "1 MARCA ?" — estado único, igual em todos os módulos.
import React from "react";
import { Easing, staticFile } from "remotion";
import { Ovelha2, Ovelha2Props } from "../../estilo/v2/ovelha2";
import { Massa, Lua2, Estrelas2 } from "../../estilo/v2/cenario2";
import { Fio } from "../../estilo/v2/base";
import { FONTE } from "../../estilo/tintaPapel";
import { w, T, L, VERDE_COBRA, VERDE_COBRA_S, OURO, ROXO_MENTIRA, DOURADO } from "./comum";
import { pk } from "../07-juizo-final/fx";

const f1 = (n: number) => n.toFixed(1);
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));
export const PIJAMA = { pano: "#7f9fd6", panoS: "#6684bb", listra: "#eef3ff", gola: "#5a74a8", pompom: "#fffaf0" } as const;

// ================================================================== OVELHA DE PIJAMA
/** camisa do pijama (objPeito): listras verticais, gola e 2 botões */
const PeitoPijama: React.FC<{ sentada?: boolean; id: string }> = ({ sentada, id }) => {
  const oy = sentada ? 18 : 0;
  const d = sentada
    ? "M-92 -96 C-70 -124 -40 -132 0 -132 C40 -132 70 -124 92 -96 C100 -70 98 -46 92 -30 C40 -18 -40 -18 -92 -30 C-98 -46 -100 -70 -92 -96 Z"
    : "M-74 -104 C-56 -128 -30 -136 0 -136 C30 -136 56 -128 74 -104 C82 -82 82 -58 76 -40 C30 -30 -30 -30 -76 -40 C-82 -58 -82 -82 -74 -104 Z";
  return (
    <g transform={`translate(0 ${sentada ? 0 : 0})`}>
      <clipPath id={`${id}pj`}><path d={d} /></clipPath>
      <path d={d} fill={PIJAMA.pano} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <g clipPath={`url(#${id}pj)`}>
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-104 + i * 26} y={-150} width={9} height={140} fill={PIJAMA.listra} opacity={0.75} />)}
        <path d={sentada ? "M-100 -50 C-40 -36 40 -36 100 -50 L100 -10 L-100 -10 Z" : "M-90 -56 C-40 -44 40 -44 90 -56 L90 -20 L-90 -20 Z"} fill="#3b4a7a" opacity={0.16} />
      </g>
      {/* gola */}
      <path d={`M-32 ${-132 + oy * 0.2} L0 ${-104 + oy * 0.2} L32 ${-132 + oy * 0.2} L22 ${-118 + oy * 0.2} L0 ${-96 + oy * 0.2} L-22 ${-118 + oy * 0.2} Z`} fill={PIJAMA.gola} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      <circle cx={0} cy={-80 + oy * 0.4} r={4.2} fill={PIJAMA.pompom} stroke={L} strokeWidth={2.2} />
      <circle cx={0} cy={-58 + oy * 0.4} r={4.2} fill={PIJAMA.pompom} stroke={L} strokeWidth={2.2} />
    </g>
  );
};

/** gorro de dormir (cone mole caindo pra direita + pompom). Fica por cima da touca, na cabeça. `balanco` = graus extras da ponta. */
const Gorro: React.FC<{ balanco?: number }> = ({ balanco = 0 }) => (
  <g>
    <path d="M-62 -236 C-66 -282 -30 -312 10 -308 C40 -306 62 -290 70 -262 C76 -244 72 -234 66 -228 C30 -244 -30 -244 -62 -236 Z" fill={PIJAMA.pano} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <g transform={`rotate(${f1(balanco)} 52 -292)`}>
      <path d="M30 -304 C70 -316 110 -300 128 -262 C134 -246 128 -236 118 -238 C104 -262 84 -276 58 -280 Z" fill={PIJAMA.pano} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M60 -296 q30 -4 52 22" stroke={PIJAMA.listra} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
      <circle cx={124} cy={-232} r={17} fill={PIJAMA.pompom} stroke={L} strokeWidth={4} />
      <Fio d="M116 -238 q6 -4 12 0" sw={2.2} op={0.5} cor={L} />
    </g>
    <path d="M-24 -300 q10 -6 22 -6 M-40 -282 q8 -8 18 -10" stroke={PIJAMA.listra} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
    {/* barra do gorro */}
    <path d="M-68 -244 C-30 -258 30 -258 72 -240 L70 -222 C30 -240 -30 -240 -66 -226 Z" fill={PIJAMA.listra} stroke={L} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

export type OvelhaPijamaProps = Ovelha2Props & {
  /** 0..1: gotas de suor na testa (susto) */ suor?: number;
  /** graus extras da ponta do gorro (balança no pulo) */ gorro?: number;
  /** false = sem gorro (ex.: acordou e tirou) */ comGorro?: boolean;
};
/** Ovelha de pijama — o espectador. Mesmos props da Ovelha2. */
export const OvelhaPijama: React.FC<OvelhaPijamaProps> = ({ suor = 0, gorro = 0, comGorro = true, objPeito, objFrente, incl = 0, vira = 0, id = "ovp", ...p }) => {
  const oy = p.sentada ? 18 : 0;
  const dxF = vira * 4;
  return (
    <Ovelha2
      {...p}
      id={id}
      incl={incl}
      vira={vira}
      objPeito={<><PeitoPijama sentada={p.sentada} id={id} />{objPeito}</>}
      objFrente={
        <>
          <g transform={`translate(0 ${oy}) rotate(${incl} 0 -134) translate(${dxF} 0)`}>
            {comGorro && <Gorro balanco={gorro} />}
            {suor > 0.01 && [[-46, -232], [52, -226], [-62, -206]].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y + suor * 10 * ((i % 2) + 1)})`} opacity={c01(suor * 2 - i * 0.3)}>
                <path d="M0 -12 q10 14 0 20 q-10 -6 0 -20 z" fill="#cfe8f5" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
              </g>
            ))}
          </g>
          {objFrente}
        </>
      }
    />
  );
};

// ================================================================== QUARTO À NOITE
/**
 * Fundo do quarto (1080 × 1920, em coordenadas da cena). Janela à esquerda-alto com lua e estrelas, parede azul com papel de parede de bolinhas,
 * rodapé e chão de tábua a partir de `chao` (y). `luz` 0..1 = abajur aceso (luz quente em volta de `abajur` [x,y]);
 * `aurora` 0..1 = céu da janela amanhecendo e parede esquentando. `janela` [x,y] = centro da janela.
 */
export const Quarto19: React.FC<{ a: number; luz?: number; aurora?: number; chao?: number; janela?: [number, number]; abajur?: [number, number]; id?: string }> = ({
  a, luz = 0, aurora = 0, chao = 1380, janela = [300, 560], abajur = [860, 980], id = "q19",
}) => {
  const [jx, jy] = janela;
  const parede = aurora > 0 ? mix("#2b3358", "#7d7fa6", aurora * 0.7) : "#2b3358";
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2720} fill={parede} />
      {/* papel de parede: bolinhas */}
      <g opacity={0.18}>
        {Array.from({ length: 16 }, (_, r) => Array.from({ length: 10 }, (_, c) => (
          <circle key={`${r}-${c}`} cx={-40 + c * 130 + (r % 2) * 65} cy={-60 + r * 100} r={7} fill="#c9d3ff" />
        )))}
      </g>
      {/* luar entrando da janela (faixa no chão/parede) */}
      <path d={`M${jx - 150} ${jy + 170} L${jx + 150} ${jy + 170} L${jx + 520} ${chao + 400} L${jx + 40} ${chao + 400} Z`} fill={aurora > 0.5 ? "#ffd9a8" : "#b9c8ff"} opacity={0.12 + 0.08 * aurora} />
      {/* janela */}
      <g transform={`translate(${jx} ${jy})`}>
        <clipPath id={`${id}jn`}><rect x={-150} y={-170} width={300} height={340} rx={14} /></clipPath>
        <g clipPath={`url(#${id}jn)`}>
          <rect x={-150} y={-170} width={300} height={340} fill={aurora > 0 ? mix("#18204a", "#f3c08f", aurora) : "#18204a"} />
          {aurora > 0 && <rect x={-150} y={20} width={300} height={150} fill="#ffcf8a" opacity={aurora * 0.8} />}
          <g opacity={1 - aurora} transform="translate(-150 -170)"><Estrelas2 n={18} seed={7} y1={340} /></g>
          <g opacity={1 - aurora * 0.8}><Lua2 x={60} y={-80 + aurora * 60} r={52} /></g>
          <path d="M-150 120 C-90 90 -40 110 0 96 C50 80 100 100 150 88 L150 170 L-150 170 Z" fill={aurora > 0.3 ? "#6b6f99" : "#0f1433"} opacity={0.9} />
        </g>
        <rect x={-150} y={-170} width={300} height={340} rx={14} fill="none" stroke={L} strokeWidth={12} />
        <rect x={-150} y={-170} width={300} height={340} rx={14} fill="none" stroke="#e9dcc0" strokeWidth={6} />
        <path d="M0 -170 V170 M-150 0 H150" stroke="#e9dcc0" strokeWidth={9} />
        <path d="M0 -170 V170 M-150 0 H150" stroke={L} strokeWidth={2} opacity={0.5} />
        {/* cortinas */}
        {[-1, 1].map((l) => (
          <path key={l} transform={`scale(${l} 1)`} d={`M-200 -200 C-170 -120 -${f1(196 - 8 * Math.sin(a * 0.9 + l))} 40 -176 200 L-140 200 C-150 60 -150 -80 -130 -200 Z`} fill="#8e5a78" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        ))}
        <rect x={-220} y={-214} width={440} height={18} rx={9} fill="#a37450" stroke={L} strokeWidth={4} />
      </g>
      {/* luz do abajur */}
      {luz > 0.01 && <circle cx={abajur[0]} cy={abajur[1]} r={520} fill={`url(#${id}lz)`} opacity={luz} />}
      <defs>
        <radialGradient id={`${id}lz`}><stop offset="0" stopColor="#ffd98a" stopOpacity={0.75} /><stop offset="0.45" stopColor="#ffc56a" stopOpacity={0.28} /><stop offset="1" stopColor="#ffc56a" stopOpacity={0} /></radialGradient>
      </defs>
      {/* rodapé + chão */}
      <rect x={-400} y={chao} width={1880} height={1200} fill="#6e4a3a" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-400 ${chao + 40 + i * 70} H1480`} stroke={L} strokeWidth={3} opacity={0.35} />)}
      <rect x={-400} y={chao - 26} width={1880} height={30} fill="#e9dcc0" stroke={L} strokeWidth={4} />
    </g>
  );
};
/** mistura duas cores #rrggbb */
export const mix = (c1: string, c2: string, k: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [a, b] = [p(c1), p(c2)];
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * c01(k)).toString(16).padStart(2, "0")).join("");
};

// ================================================================== CAMA
/**
 * Cama de frente. (x, y) = meio da beirada de cima do colchão (onde a ovelha senta: ponha a OvelhaPijama sentada em ≈ (x, y + 40)).
 * `children` = quem está na cama (fica entre travesseiro e cobertor). `cobertor` 0..1 = altura do cobertor (1 = até o peito, 0 = jogado no pé).
 * `w` = largura do colchão.
 */
export const Cama19: React.FC<{ x: number; y: number; w?: number; cobertor?: number; children?: React.ReactNode; travesseiro?: boolean }> = ({ x, y, w: wd = 560, cobertor = 1, children, travesseiro = true }) => {
  const hw = wd / 2;
  const topoCob = y + 120 - 150 * cobertor; // borda de cima do cobertor
  return (
    <g transform={`translate(${x} 0)`}>
      {/* cabeceira */}
      <path d={`M${-hw - 20} ${y + 40} L${-hw - 20} ${y - 330} C${-hw + 60} ${y - 420} ${hw - 60} ${y - 420} ${hw + 20} ${y - 330} L${hw + 20} ${y + 40} Z`} fill="#a87452" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${-hw + 30} ${y - 300} C${-hw + 90} ${y - 360} ${hw - 90} ${y - 360} ${hw - 30} ${y - 300} L${hw - 30} ${y - 60} L${-hw + 30} ${y - 60} Z`} fill="#93603f" opacity={0.6} />
      {[-1, 1].map((l) => <rect key={l} x={l * (hw + 20) - 22} y={y - 360} width={44} height={540} rx={12} fill="#93603f" stroke={L} strokeWidth={6} />)}
      {[-1, 1].map((l) => <circle key={l} cx={l * (hw + 20)} cy={y - 372} r={26} fill="#a87452" stroke={L} strokeWidth={6} />)}
      {/* travesseiro */}
      {travesseiro && <path d={`M${-hw * 0.62} ${y - 150} C${-hw * 0.7} ${y - 230} ${hw * 0.7} ${y - 232} ${hw * 0.62} ${y - 150} C${hw * 0.66} ${y - 90} ${-hw * 0.66} ${y - 88} ${-hw * 0.62} ${y - 150} Z`} fill="#f4f1ff" stroke={L} strokeWidth={5} strokeLinejoin="round" />}
      {/* colchão (atrás de quem está na cama) */}
      <rect x={-hw} y={y - 20} width={wd} height={200} rx={26} fill="#eef0fb" stroke={L} strokeWidth={6} />
      <g transform={`translate(${-x} 0)`}>{children}</g>
      {/* cobertor (por cima) */}
      <path d={`M${-hw - 26} ${topoCob + 14} C${-hw * 0.4} ${topoCob - 14} ${hw * 0.4} ${topoCob + 18} ${hw + 26} ${topoCob} L${hw + 40} ${y + 330} C${hw * 0.3} ${y + 350} ${-hw * 0.3} ${y + 340} ${-hw - 40} ${y + 330} Z`}
        fill="#5b6fb0" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      {/* retalhos do cobertor */}
      <clipPath id={`cb${Math.round(x)}${Math.round(y)}`}><path d={`M${-hw - 26} ${topoCob + 14} C${-hw * 0.4} ${topoCob - 14} ${hw * 0.4} ${topoCob + 18} ${hw + 26} ${topoCob} L${hw + 40} ${y + 330} C${hw * 0.3} ${y + 350} ${-hw * 0.3} ${y + 340} ${-hw - 40} ${y + 330} Z`} /></clipPath>
      <g clipPath={`url(#cb${Math.round(x)}${Math.round(y)})`} opacity={0.9}>
        {Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, c) => (
          <rect key={`${r}${c}`} x={-hw - 40 + c * (wd / 5)} y={topoCob - 30 + r * 90} width={wd / 5} height={90} fill={(r + c) % 2 ? "#6f84c4" : "#4f62a0"} opacity={0.55} />
        )))}
        {Array.from({ length: 6 }, (_, c) => <path key={c} d={`M${-hw - 40 + c * (wd / 5)} ${topoCob - 40} V${y + 360}`} stroke="#eef3ff" strokeWidth={3} strokeDasharray="10 10" opacity={0.6} />)}
      </g>
      <path d={`M${-hw - 26} ${topoCob + 14} C${-hw * 0.4} ${topoCob - 14} ${hw * 0.4} ${topoCob + 18} ${hw + 26} ${topoCob}`} stroke="#eef3ff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
    </g>
  );
};

// ================================================================== CRIADO-MUDO + CELULAR
/**
 * Criado-mudo com abajur e celular deitado/encostado. (x, y) = pé do móvel no chão. `s` escala.
 * `luz` 0..1 = abajur aceso. `tela` 0..1 = celular acende. `app` = mostra o print real do app (home) na tela.
 * `pega` 0..1 = celular some do móvel (a ovelha pegou).
 */
export const CriadoMudo19: React.FC<{ x: number; y: number; s?: number; luz?: number; tela?: number; app?: boolean; pega?: number }> = ({ x, y, s = 1, luz = 0, tela = 0, app, pega = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* móvel */}
    <rect x={-110} y={-250} width={220} height={250} rx={14} fill="#a87452" stroke={L} strokeWidth={6} />
    <rect x={-90} y={-200} width={180} height={70} rx={8} fill="#93603f" stroke={L} strokeWidth={4} />
    <rect x={-90} y={-110} width={180} height={70} rx={8} fill="#93603f" stroke={L} strokeWidth={4} />
    <circle cx={0} cy={-165} r={7} fill={OURO} stroke={L} strokeWidth={3} />
    <circle cx={0} cy={-75} r={7} fill={OURO} stroke={L} strokeWidth={3} />
    <rect x={-124} y={-268} width={248} height={26} rx={10} fill="#b98560" stroke={L} strokeWidth={6} />
    {/* abajur */}
    <g transform="translate(-50 -268)">
      <rect x={-10} y={-110} width={20} height={110} fill="#d9c7a3" stroke={L} strokeWidth={4} />
      <ellipse cx={0} cy={-4} rx={38} ry={10} fill="#b98560" stroke={L} strokeWidth={4} />
      <path d="M-62 -110 L62 -110 L40 -196 L-40 -196 Z" fill={luz > 0.3 ? "#ffe3a3" : "#e7cf9c"} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {luz > 0.01 && <path d="M-62 -110 L62 -110 L120 0 L-120 0 Z" fill="#ffe6a6" opacity={0.3 * luz} />}
    </g>
    {/* celular encostado (some quando pega = 1) */}
    {pega < 0.99 && (
      <g transform={`translate(60 ${-268 - 70 - pega * 60}) rotate(-8)`} opacity={1 - pega}>
        <rect x={-36} y={-70} width={72} height={140} rx={12} fill="#2e2230" stroke={L} strokeWidth={4} />
        <rect x={-30} y={-62} width={60} height={124} rx={8} fill={tela > 0.01 ? "#ffffff" : "#1b1a28"} />
        {tela > 0.01 && app && (
          <g opacity={tela}>
            <clipPath id={`cm${Math.round(x)}`}><rect x={-30} y={-62} width={60} height={124} rx={8} /></clipPath>
            <image clipPath={`url(#cm${Math.round(x)})`} href={staticFile("curtos/09-portas/app/home.png")} x={-30} y={-62} width={60} height={60 * (2532 / 1170)} />
          </g>
        )}
        {tela > 0.01 && !app && <rect x={-30} y={-62} width={60} height={124} rx={8} fill="#bfe3ff" opacity={tela} />}
        {tela > 0.01 && <circle cx={0} cy={0} r={150} fill="#d6ecff" opacity={0.12 * tela} />}
      </g>
    )}
  </g>
);

// ================================================================== NUVEM DE SONHO
const NUVEM_CS = (rx: number, ry: number): [number, number, number][] => {
  const n = 11, out: [number, number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const r = Math.min(rx, ry) * (0.42 + 0.08 * Math.sin(i * 2.3));
    out.push([Math.cos(t) * (rx - r * 0.55), Math.sin(t) * (ry - r * 0.55), r]);
  }
  out.push([0, 0, Math.min(rx, ry) * 0.85]);
  out.push([-rx * 0.35, 0, ry * 0.8], [rx * 0.35, 0, ry * 0.8]);
  return out;
};
/**
 * Balão de sonho. (x, y) = centro; rx/ry = raios. `k` 0..1 = entra (pop) / some. `cauda` = ponto (em coordenadas da cena) da cabeça de quem sonha:
 * 3 bolinhas ligam a nuvem até lá. `cor` = miolo da nuvem (o conteúdo vem por cima). `children` em coordenadas locais (centro 0,0), recortados.
 * `tom` = cor do contorno brilhante (ex.: roxo na mentira, dourado em Deus). `id` OBRIGATÓRIO e único por plano.
 */
export const NuvemSonho19: React.FC<{ x: number; y: number; rx?: number; ry?: number; k?: number; cauda?: [number, number]; cor?: string; tom?: string; id: string; children?: React.ReactNode }> = ({
  x, y, rx = 330, ry = 250, k = 1, cauda, cor = "#e9e3ff", tom, id, children,
}) => {
  if (k <= 0.001) return null;
  const s = k < 1 ? 0.6 + 0.4 * Easing.out(Easing.back(1.8))(k) : 1;
  const cs = NUVEM_CS(rx, ry);
  return (
    <g>
      {cauda && [0.28, 0.52, 0.74].map((t, i) => {
        const px = cauda[0] + (x - cauda[0]) * t * 0.82, py = cauda[1] + (y - cauda[1]) * t * 0.82;
        const r = 14 + i * 10;
        return <circle key={i} cx={px} cy={py} r={r * c01(k * 3 - i * 0.6)} fill={cor} stroke={L} strokeWidth={5} />;
      })}
      <g transform={`translate(${x} ${y}) scale(${f1(s)})`} opacity={c01(k * 2.5)}>
        {tom && <g opacity={0.55}><Massa cs={cs.map(([a, b, r]) => [a, b, r + 16] as [number, number, number])} fill={tom} sw={0} linha={tom} /></g>}
        <Massa id={`${id}nv`} cs={cs} fill={cor} sw={5}>{children}</Massa>
        <path d={`M${-rx * 0.55} ${-ry * 0.55} q${rx * 0.2} ${-ry * 0.16} ${rx * 0.42} ${-ry * 0.06}`} stroke="#ffffff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.5} />
      </g>
    </g>
  );
};

// ================================================================== COBRA
/**
 * Cobra de desenho, enrolada no chão em (0,0), pescoço em S subindo, cabeça virada pra direita (espelhe com scale(-1 1) por fora).
 * `bote` 0..1 = dá o bote (cabeça avança ~150 px pra frente e desce, boca abre, presas aparecem). `a` = tempo (balanço e língua).
 * `olhos` 0..1 = olho aceso (amarelo brilhante). `s` = escala. Altura ≈ 330 parada.
 */
export const Cobra19: React.FC<{ a: number; bote?: number; olhos?: number; s?: number; cor?: string; corS?: string; lingua?: boolean }> = ({ a, bote = 0, olhos = 1, s = 1, cor = VERDE_COBRA, corS = VERDE_COBRA_S, lingua = true }) => {
  const b = c01(bote);
  const ab = c01(b * 1.6); // abertura da boca
  const sway = (1 - b) * 10 * Math.sin(a * 2.2);
  const hx = 70 + 190 * b + sway, hy = -300 + 90 * b;
  const neck = `M30 -70 C150 -130 -90 -190 ${f1(-10 + 60 * b + sway * 0.5)} ${f1(-250 + 50 * b)} S ${f1(hx - 90)} ${f1(hy + 10)} ${f1(hx - 30)} ${f1(hy)}`;
  const rot = -8 + 22 * b;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={6} rx={150} ry={22} fill={L} opacity={0.15} />
      {/* rolos do corpo */}
      <ellipse cx={0} cy={-24} rx={132} ry={40} fill={corS} stroke={L} strokeWidth={6} />
      <ellipse cx={0} cy={-34} rx={124} ry={34} fill={cor} />
      <ellipse cx={-6} cy={-62} rx={104} ry={34} fill={corS} stroke={L} strokeWidth={6} />
      <ellipse cx={-6} cy={-70} rx={96} ry={28} fill={cor} />
      {/* manchas */}
      {[[-80, -36], [-20, -42], [50, -38], [96, -28], [-50, -72], [20, -76]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={13} ry={7} fill={corS} opacity={0.8} />)}
      {/* pescoço */}
      <path d={neck} stroke={L} strokeWidth={66} fill="none" strokeLinecap="round" />
      <path d={neck} stroke={cor} strokeWidth={54} fill="none" strokeLinecap="round" />
      <path d={neck} stroke="#cfe6a8" strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray="14 12" opacity={0.75} transform="translate(8 6)" />
      {/* cabeça */}
      <g transform={`translate(${f1(hx)} ${f1(hy)}) rotate(${f1(rot)})`}>
        {/* língua */}
        {lingua && ab < 0.4 && Math.sin(a * 9) > 0.2 && <path d="M70 12 L112 14 L126 2 M112 14 L126 26" stroke="#d1374a" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        {/* mandíbula de baixo */}
        <g transform={`rotate(${f1(30 * ab)} -20 10)`}>
          <path d="M-40 6 C0 10 50 12 82 14 C70 36 20 44 -30 34 Z" fill={corS} stroke={L} strokeWidth={6} strokeLinejoin="round" />
          {ab > 0.2 && <path d="M50 14 L56 0 L62 14 Z" fill="#fffaf0" stroke={L} strokeWidth={2.6} transform="translate(0 0) rotate(180 56 10)" />}
        </g>
        {/* boca por dentro */}
        {ab > 0.05 && <path d={`M-20 8 L84 ${f1(10 - 4 * ab)} L84 ${f1(14 + 30 * ab)} Z`} fill="#8e2333" />}
        {/* parte de cima */}
        <g transform={`rotate(${f1(-16 * ab)} -20 6)`}>
          <path d="M-56 -6 C-56 -54 30 -62 84 -22 C94 -12 92 4 84 8 C40 12 -10 10 -50 14 C-58 8 -58 2 -56 -6 Z" fill={cor} stroke={L} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-30 -40 C0 -52 40 -44 64 -28" stroke="#cfe6a8" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
          {/* presas */}
          {ab > 0.15 && <g>
            <path d="M58 6 L64 34 L70 6 Z" fill="#fffaf0" stroke={L} strokeWidth={3} strokeLinejoin="round" />
            <path d="M34 8 L39 30 L44 8 Z" fill="#fffaf0" stroke={L} strokeWidth={3} strokeLinejoin="round" />
          </g>}
          {/* narina */}
          <ellipse cx={72} cy={-10} rx={4} ry={3} fill={L} />
          {/* olho: grande, amarelo, pupila em fenda */}
          <g transform="translate(18 -34)">
            <ellipse rx={24} ry={22} fill={olhos > 0.5 ? "#ffe66b" : "#f4e7b5"} stroke={L} strokeWidth={5} />
            {olhos > 0.5 && <ellipse rx={34} ry={32} fill="#ffe66b" opacity={0.25 * olhos} />}
            <ellipse cx={4} rx={5} ry={17} fill={L} />
            <circle cx={-6} cy={-8} r={5} fill="#fff" />
            {/* sobrancelha brava */}
            <path d="M-26 -30 L22 -18" stroke={L} strokeWidth={7} strokeLinecap="round" />
          </g>
        </g>
      </g>
    </g>
  );
};

// ================================================================== HUD: rastreador das 3 nuvens + selo "1 MARCA"
/** quando cada coisa do rastreador acontece (absoluto, s) */
export const RASTRO = {
  aparece: w("H3", "três"),
  ativa: [w("I1a", "Um:"), w("I2a", "Dois:"), w("I3a", "Três:")] as [number, number, number],
  selo: w("H4", "marca"),
  /** some no "Agora repara na marca" (o módulo da marca assume o selo grande) */
  some: T.M1 - 0.15,
} as const;
const ROTULO = ["CABEÇA", "MENTIRA", "DEUS"];
/** ícones pequenos dentro de cada nuvenzinha (centro 0,0, ~60 px) */
const IconeGaveta: React.FC = () => (
  <g>
    <rect x={-26} y={-18} width={52} height={38} rx={5} fill="#c99a6b" stroke={L} strokeWidth={3.4} />
    <rect x={-20} y={-12} width={40} height={14} rx={3} fill="#e0b98c" stroke={L} strokeWidth={2.4} />
    <circle cx={0} cy={-5} r={2.6} fill={L} />
    <path d="M-18 -18 l-8 -10 M6 -18 l4 -12 M16 -18 l10 -8" stroke={L} strokeWidth={3} strokeLinecap="round" />
  </g>
);
const IconeMascara: React.FC = () => (
  <g>
    <path d="M-28 -16 C-10 -24 10 -24 28 -16 C30 4 18 22 0 24 C-18 22 -30 4 -28 -16 Z" fill="#f3e6ff" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <ellipse cx={-11} cy={-4} rx={7} ry={5} fill={ROXO_MENTIRA} />
    <ellipse cx={11} cy={-4} rx={7} ry={5} fill={ROXO_MENTIRA} />
    <path d="M-10 12 q10 -6 20 0" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);
const IconeLuz: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <g transform={`rotate(${f1(a * 20)})`}>{Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -18 L0 -30" stroke={DOURADO} strokeWidth={5} strokeLinecap="round" />)}</g>
    <circle r={15} fill="#ffe38a" stroke={L} strokeWidth={3.4} />
  </g>
);
/**
 * HUD do ep. 19 (fora da câmera, coordenadas 1080 × 1920). Rastreador no alto à esquerda (y ≈ 300, x 90–470) e selo "1 MARCA ?" à direita dele (x ≈ 640).
 * `visivel` 0..1: o módulo passa 0 enquanto tiver placa/letreiro grande no topo (y < 380). Fica escondido no CTA (Q1) sozinho.
 */
export const Hud19: React.FC<{ a: number; visivel?: number }> = ({ a, visivel = 1 }) => {
  const noCTA = a >= T.Q1 - 0.2 && a < T.I2a - 0.15;
  const v = Math.min(visivel, noCTA ? 0 : 1, 1 - c01((a - RASTRO.some) / 0.25));
  const ap = pk(a, RASTRO.aparece, 0.35);
  if (v <= 0.001 || ap <= 0.001) return null;
  const atual = RASTRO.ativa.reduce((s, t, i) => (a >= t - 0.05 ? i : s), -1);
  const sk = pk(a, RASTRO.selo, 0.4);
  return (
    <g opacity={v}>
      {[0, 1, 2].map((i) => {
        const x = 130 + i * 160, y = 300;
        const ativa = i === atual;
        const passou = atual > i;
        const kAt = c01((a - RASTRO.ativa[i]) / 0.3);
        const s = (0.6 + 0.4 * ap) * (ativa ? 1 + 0.18 * eo(kAt) : 1);
        const cor = i === 2 && atual >= 2 ? "#fff1b8" : i === 1 && ativa ? "#e6dcff" : "#f4f1ff";
        const pop = pk(a, RASTRO.aparece + i * 0.12, 0.3);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${f1(s * pop)})`} opacity={passou ? 0.55 : atual === -1 || ativa ? 1 : 0.75}>
            {i === 2 && atual >= 2 && <circle r={70} fill={DOURADO} opacity={0.35 + 0.1 * Math.sin(a * 4)} />}
            <Massa cs={NUVEM_CS(64, 46)} fill={cor} sw={4} />
            <g transform="translate(0 -4) scale(0.95)">{i === 0 ? <IconeGaveta /> : i === 1 ? <IconeMascara /> : <IconeLuz a={a} />}</g>
            <text x={0} y={80} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill="#ffffff" stroke={L} strokeWidth={8} paintOrder="stroke" letterSpacing={1}>{ROTULO[i]}</text>
            {passou && i < 2 && <path d="M-34 -30 L34 30 M34 -30 L-34 30" stroke="#c8392b" strokeWidth={9} strokeLinecap="round" opacity={0.9} />}
          </g>
        );
      })}
      {sk > 0.001 && (
        <g transform={`translate(670 296) rotate(-6) scale(${f1(sk)})`}>
          <circle r={62} fill="#fffaf0" stroke={L} strokeWidth={6} />
          <circle r={50} fill="none" stroke="#c8392b" strokeWidth={4} strokeDasharray="7 6" />
          <text x={0} y={-6} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill="#c8392b">1 MARCA</text>
          <text x={0} y={32} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={L}>?</text>
        </g>
      )}
    </g>
  );
};
