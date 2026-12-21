// Peças da PARTE 7 do ep. 23 (objeção, Q10 bet, final e loop). Tudo desenhado aqui; estilo v2 (traço #3b2416, cor chapada, t2).
// Celular de aposta LOCAL (tela escura, fichas coloridas, "BET", sem logo real). Fios de marionete, tesoura, lupa, bíblia folheando,
// cartões dourados, mini cartas das 10 perguntas, celular da tia com notificação, bloquinho, placar grande "?/10".
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { mola } from "../04-como-vai-ser-o-ceu/kit";
import { VER, Vered } from "./quiz";

type Pt = [number, number];
const L = M.linha;
const c01 = (x: number) => Math.max(0, Math.min(1, x));
export const lerp = (x: number, y: number, k: number) => x + (y - x) * k;

// ------------------------------------------------------------------ ficha e celular de aposta
export const FICHA_COR = ["#c8412f", "#3f6fb0", "#3f8a55", "#e0b13a"];
export const Ficha: React.FC<{ cor: string; r?: number }> = ({ cor, r = 34 }) => (
  <g>
    <circle r={r} fill={cor} stroke={L} strokeWidth={4} />
    <circle r={r * 0.72} fill="none" stroke="#fffaf0" strokeWidth={4.5} strokeDasharray={`${r * 0.34} ${r * 0.3}`} />
    <circle r={r * 0.36} fill="#fffaf0" opacity={0.9} stroke={L} strokeWidth={2.6} />
  </g>
);

/** celular de aposta (origem = centro; 248x480). `vib` 0..1 = quanto vibra. */
export const CelBet: React.FC<{ a: number; vib?: number; s?: number; rot?: number; marca?: boolean }> = ({ a, vib = 1, s = 1, rot = 0 }) => {
  const vx = Math.sin(a * 71) * 4.5 * vib, vy = Math.cos(a * 53) * 3.2 * vib, vr = Math.sin(a * 47) * 1.8 * vib;
  const luz = 0.55 + 0.45 * Math.abs(Math.sin(a * 5));
  return (
    <g transform={`translate(${vx} ${vy}) rotate(${rot + vr}) scale(${s})`}>
      <g filter="url(#t2)">
        <rect x={-124} y={-240} width={248} height={480} rx={38} fill="#2b2438" stroke={L} strokeWidth={6} />
        <rect x={-106} y={-212} width={212} height={424} rx={22} fill="#241a3d" stroke={L} strokeWidth={3} />
        <rect x={-30} y={-232} width={60} height={9} rx={4.5} fill="#171122" />
        <text x={0} y={-124} fontFamily={FONTE.titulo} fontSize={108} fill="#f2c14e" stroke={L} strokeWidth={4} paintOrder="stroke" textAnchor="middle" letterSpacing={6} opacity={0.7 + 0.3 * luz}>BET</text>
        <path d="M-84 -34 L-42 -64 L-8 -42 L38 -92 L84 -74" stroke="#59c27a" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M60 -96 L84 -74 L58 -64" stroke="#59c27a" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(-52 34)"><Ficha cor={FICHA_COR[0]} r={36} /></g>
        <g transform="translate(46 28)"><Ficha cor={FICHA_COR[1]} r={36} /></g>
        <g transform="translate(-2 92)"><Ficha cor={FICHA_COR[3]} r={36} /></g>
        <rect x={-82} y={150} width={164} height={44} rx={22} fill={FICHA_COR[2]} stroke={L} strokeWidth={3.5} />
        <text x={0} y={182} fontFamily={FONTE.titulo} fontSize={32} fill="#fffaf0" textAnchor="middle" letterSpacing={2}>APOSTAR</text>
        <rect x={-106} y={-212} width={212} height={424} rx={22} fill="#f2c14e" opacity={0.06 * luz} />
      </g>
    </g>
  );
};

/** fichas saltando em volta de (cx,cy) */
export const FichasPulo: React.FC<{ a: number; cx: number; cy: number; n?: number; raio?: number; vel?: number; r?: number }> = ({ a, cx, cy, n = 7, raio = 260, vel = 1.3, r = 26 }) => (
  <g filter="url(#t2)">
    {Array.from({ length: n }, (_, i) => {
      const p = (a * vel + i * 0.37) % 1;
      const ang = i * ((Math.PI * 2) / n) + 0.4 + Math.floor(a * vel + i * 0.37) * 0.9;
      const x = cx + Math.cos(ang) * raio * (0.55 + 0.6 * p), y = cy + Math.sin(ang) * raio * 0.7 * (0.55 + 0.6 * p) - 4 * 130 * p * (1 - p);
      return <g key={i} transform={`translate(${x} ${y}) rotate(${a * 220 + i * 40}) scale(1 ${0.55 + 0.45 * Math.abs(Math.cos(a * 9 + i))})`}><Ficha cor={FICHA_COR[i % 4]} r={r} /></g>;
    })}
  </g>
);

// ------------------------------------------------------------------ cerveja (a mesma do quadro 0: copo de chope com espuma)
export const Cerveja: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => (
  <g transform={`scale(${s})`} filter="url(#t2)">
    <path d="M44 -78 q50 -2 46 34 q-4 32 -50 30" fill="none" stroke={L} strokeWidth={16} strokeLinecap="round" />
    <path d="M44 -78 q50 -2 46 34 q-4 32 -50 30" fill="none" stroke="#e9e1d0" strokeWidth={7} strokeLinecap="round" />
    <path d="M-40 -100 L-35 0 Q0 10 35 0 L40 -100 Z" fill="#e8b13c" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M-30 -92 L-26 -10" stroke="#fff3c4" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
    {[0, 1, 2, 3, 4].map((i) => {
      const p = (a * 0.8 + i * 0.21) % 1;
      return <circle key={i} cx={-22 + i * 11 + Math.sin(a * 4 + i) * 3} cy={-8 - p * 82} r={3.4 - p} fill="#fff3c4" opacity={1 - p * 0.6} />;
    })}
    <path d="M-46 -100 q-10 -18 8 -28 q8 -16 24 -8 q14 -14 30 0 q18 -6 24 10 q14 8 6 26 Z" fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// ------------------------------------------------------------------ bíblia aberta com páginas voando
/** origem = meio da lombada. `f` = fase acumulada das folheadas (cada +1 = uma volta de todas as folhas). */
export const BibliaFolheio: React.FC<{ f: number; w?: number; h?: number; n?: number; linhas?: number }> = ({ f, w = 300, h = 380, n = 5, linhas = 11 }) => {
  const txt = (lado: number) => Array.from({ length: linhas }, (_, j) => {
    const y = -h / 2 + 46 + j * ((h - 90) / (linhas - 1));
    const ww = w - 60 - ((j * 37) % 5) * 12;
    return <path key={j} d={`M${lado * 26} ${y} q${lado * ww * 0.25} -6 ${lado * ww * 0.5} 0 t${lado * ww * 0.5} 0`} fill="none" stroke="#8a6c58" strokeWidth={4} strokeLinecap="round" opacity={0.55} />;
  });
  return (
    <g filter="url(#t2)">
      <path d={`M${-w - 22} ${-h / 2 - 16} L${w + 22} ${-h / 2 - 16} L${w + 22} ${h / 2 + 22} L${-w - 22} ${h / 2 + 22} Z`} fill="#6b3f23" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M0 ${-h / 2} Q${-w * 0.5} ${-h / 2 - 22} ${-w} ${-h / 2 + 6} L${-w} ${h / 2 + 4} Q${-w * 0.5} ${h / 2 - 16} 0 ${h / 2} Z`} fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M0 ${-h / 2} Q${w * 0.5} ${-h / 2 - 22} ${w} ${-h / 2 + 6} L${w} ${h / 2 + 4} Q${w * 0.5} ${h / 2 - 16} 0 ${h / 2} Z`} fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {txt(-1)}{txt(1)}
      {Array.from({ length: n }, (_, i) => {
        const p = (f + i / n) % 1;
        const th = p * Math.PI;
        const xe = Math.cos(th) * w, lift = Math.sin(th) * h * 0.2;
        const costado = p > 0.5;
        return (
          <g key={i}>
            <path d={`M0 ${-h / 2} Q${xe * 0.5} ${-h / 2 - lift * 1.5} ${xe} ${-h / 2 - lift} L${xe} ${h / 2 - lift} Q${xe * 0.5} ${h / 2 - lift * 1.4} 0 ${h / 2} Z`} fill={costado ? "#f3e6c8" : "#fffaf0"} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
            {[0.2, 0.38, 0.56, 0.74].map((f, j) => <path key={j} d={`M${xe * 0.1} ${lerp(-h / 2, h / 2, f) - lift * 0.5} L${xe * 0.85} ${lerp(-h / 2, h / 2, f) - lift * 0.9}`} stroke="#8a6c58" strokeWidth={3.6} opacity={0.4} strokeLinecap="round" />)}
          </g>
        );
      })}
    </g>
  );
};

/** folhas soltas que voam para fora (páginas arrancadas pelo vento da folheada) */
export const FolhasVoando: React.FC<{ a: number; cx: number; cy: number; n?: number }> = ({ a, cx, cy, n = 6 }) => (
  <g filter="url(#t2)">
    {Array.from({ length: n }, (_, i) => {
      const p = (a * 0.9 + i * 0.29) % 1;
      const x = cx + (i % 2 ? 1 : -1) * (60 + p * (420 + i * 30)), y = cy - 40 - p * (260 + i * 25) + p * p * 120;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${p * 540 * (i % 2 ? 1 : -1) + i * 30}) scale(${0.9 - p * 0.3} ${0.4 + 0.6 * Math.abs(Math.cos(p * 9 + i))})`} opacity={1 - p * p}>
          <path d="M-46 -60 L50 -64 L46 62 L-50 66 Z" fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-30 -30 L30 -34 M-30 -6 L32 -10 M-30 18 L22 14" stroke="#8a6c58" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

// ------------------------------------------------------------------ lupa
export const LupaGrande: React.FC<{ r?: number; children?: React.ReactNode }> = ({ r = 150, children }) => (
  <g filter="url(#t2)">
    <path d={`M${r * 0.72} ${r * 0.72} L${r * 1.75} ${r * 1.75}`} stroke={L} strokeWidth={36} strokeLinecap="round" />
    <path d={`M${r * 0.72} ${r * 0.72} L${r * 1.75} ${r * 1.75}`} stroke="#a86b3c" strokeWidth={24} strokeLinecap="round" />
    <circle r={r} fill="#fffaf0" fillOpacity={0.55} stroke={L} strokeWidth={6} />
    <circle r={r - 12} fill="none" stroke="#c99538" strokeWidth={14} />
    <circle r={r + 8} fill="none" stroke={L} strokeWidth={4} />
    <path d={`M${-r * 0.6} ${-r * 0.35} q${r * 0.1} ${-r * 0.3} ${r * 0.4} ${-r * 0.45}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />
    {children}
  </g>
);

// ------------------------------------------------------------------ Paulo
export const PAULO2: Partial<Pessoa2Props> = { tunica: "#a0805a", faixa: "#5a3a22", manto: { tipo: "capa", cor: "#5f7a8f", cor2: "#4d6679" }, cabeloTipo: "nenhum", barba: "curta", barbaCor: "#2f221b", pele: PELE.media };
/** pena de escrever (origem = ponta na mão) */
export const Pena: React.FC = () => (
  <g filter="url(#t2)" transform="rotate(24)">
    <path d="M0 4 L10 -70" stroke={L} strokeWidth={6} strokeLinecap="round" />
    <path d="M10 -70 C34 -118 66 -126 78 -140 C76 -110 58 -66 18 -56 Z" fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M14 -64 C38 -90 56 -110 72 -134" stroke={L} strokeWidth={2.6} fill="none" opacity={0.6} />
  </g>
);

// ------------------------------------------------------------------ fios de marionete e tesoura
/** fio frouxo→tenso de `de` até `ate`. `tens` 0..1 (1 = reto). `corta` = instante do corte (os dois pedaços caem). */
export const Fio: React.FC<{ a: number; de: Pt; ate: Pt; tens: number; corta?: number; tremida?: number; sw?: number; cor?: string }> = ({ a, de, ate, tens, corta, tremida = 0, sw = 4.4, cor = "#3b2416" }) => {
  const mx = (de[0] + ate[0]) / 2, my = (de[1] + ate[1]) / 2;
  const sag = (1 - tens) * 110 + Math.sin(a * 60) * tremida * 5;
  const cx = mx, cy = my + sag;
  const mid = (t: number): Pt => [(1 - t) * (1 - t) * de[0] + 2 * (1 - t) * t * cx + t * t * ate[0], (1 - t) * (1 - t) * de[1] + 2 * (1 - t) * t * cy + t * t * ate[1]];
  if (corta === undefined || a < corta) return <path d={`M${de[0]} ${de[1]} Q${cx} ${cy} ${ate[0]} ${ate[1]}`} fill="none" stroke={cor} strokeWidth={sw} strokeLinecap="round" />;
  const dt = a - corta, m = mid(0.5);
  const fall = (dt * dt) * 1500, op = 1 - c01(dt / 0.7);
  return (
    <g opacity={op}>
      <g transform={`translate(${-dt * 40} ${fall * 0.6}) rotate(${-dt * 90} ${de[0]} ${de[1]})`}><path d={`M${de[0]} ${de[1]} Q${(de[0] + m[0]) / 2} ${(de[1] + m[1]) / 2 + 20} ${m[0]} ${m[1]}`} fill="none" stroke={cor} strokeWidth={sw} strokeLinecap="round" /></g>
      <g transform={`translate(${dt * 40} ${fall}) rotate(${dt * 90} ${ate[0]} ${ate[1]})`}><path d={`M${m[0]} ${m[1]} Q${(ate[0] + m[0]) / 2} ${(ate[1] + m[1]) / 2 + 20} ${ate[0]} ${ate[1]}`} fill="none" stroke={cor} strokeWidth={sw} strokeLinecap="round" /></g>
    </g>
  );
};
/** tesoura (origem = parafuso; lâminas apontam para a direita). `ab` 0..1 = abertura. */
export const Tesoura: React.FC<{ ab: number; s?: number; rot?: number }> = ({ ab, s = 1, rot = 0 }) => {
  const ang = 4 + ab * 26;
  return (
    <g transform={`rotate(${rot}) scale(${s})`} filter="url(#t2)">
      {[1, -1].map((l) => (
        <g key={l} transform={`rotate(${l * ang})`}>
          <path d="M0 -8 L150 -3 L150 3 L0 10 Z" fill="#dfe3e8" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M0 0 L-60 ${l * 8}`} stroke={L} strokeWidth={9} strokeLinecap="round" />
          <ellipse cx={-92} cy={l * 18} rx={32} ry={22} fill="none" stroke={L} strokeWidth={14} />
          <ellipse cx={-92} cy={l * 18} rx={32} ry={22} fill="none" stroke="#c8412f" strokeWidth={7} />
        </g>
      ))}
      <circle r={9} fill="#9aa0a8" stroke={L} strokeWidth={3.5} />
    </g>
  );
};

// ------------------------------------------------------------------ cartões
/** mini carta de pergunta (origem = centro; 120x160) */
export const CartaMini: React.FC<{ n: number; v: Vered }> = ({ n, v }) => (
  <g filter="url(#t2)">
    <path d="M-60 -80 L60 -84 L62 80 L-58 84 Z" fill={COR.papelClaro} stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-60 -80 L60 -84 L61 -40 L-59 -36 Z" fill={VER[v].cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <text x={0} y={46} fontFamily={FONTE.titulo} fontSize={n === 10 ? 74 : 96} fill={L} textAnchor="middle">{n}</text>
    <text x={0} y={-52} fontFamily={FONTE.titulo} fontSize={26} fill="#fffaf0" textAnchor="middle" letterSpacing={2}>{v === "PECADO" ? "PECADO" : v === "NAO" ? "NÃO É" : "DEPENDE"}</text>
  </g>
);
/** cartão dourado grande com frase; entra em `de` com mola */
export const CartaoDourado: React.FC<{ a: number; de: number; txt: string; x: number; y: number; w?: number; rot?: number; tam?: number; s?: number }> = ({ a, de, txt, x, y, w = 760, rot = -2, tam = 124, s = 1 }) => {
  if (a < de) return null;
  const k = mola(a, de, { damping: 11, stiffness: 190 });
  const sc = (0.4 + 0.6 * k) * s;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot + (1 - k) * 10}) scale(${sc})`} opacity={Math.min(1, k * 3)}>
      <ellipse cx={0} cy={0} rx={w * 0.62} ry={190} fill="#fff3c4" opacity={0.55} filter="url(#bri2)" />
      <g filter="url(#t2)">
        <path d={`M${-w / 2} -104 L${w / 2} -110 L${w / 2 + 8} 104 L${-w / 2 - 6} 110 Z`} fill="#f2cf6a" stroke="#b8862b" strokeWidth={10} strokeLinejoin="round" />
        <path d={`M${-w / 2 + 22} -82 L${w / 2 - 22} -88 L${w / 2 - 16} 82 L${-w / 2 + 16} 88 Z`} fill="none" stroke="#b8862b" strokeWidth={4} />
        <text x={0} y={tam * 0.34} fontFamily={FONTE.titulo} fontSize={tam} fill={L} textAnchor="middle" letterSpacing={4}>{txt}</text>
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ celular da tia e notificação
/** celular de mão (origem = centro; 92x160). `luz` acende a tela; `marca` = PECADO! carimbado na tela */
export const CelTia: React.FC<{ a: number; luz?: number; marca?: number; vib?: number }> = ({ a, luz = 0, marca = 0, vib = 0 }) => (
  <g transform={`translate(${Math.sin(a * 70) * 2 * vib} ${Math.cos(a * 55) * 2 * vib})`} filter="url(#t2)">
    <rect x={-46} y={-80} width={92} height={160} rx={14} fill="#3a3a48" stroke={L} strokeWidth={4.5} />
    <rect x={-37} y={-66} width={74} height={132} rx={7} fill={luz > 0 ? "#fdf6e4" : "#585868"} stroke={L} strokeWidth={2.6} />
    {luz > 0 && (
      <g>
        <rect x={-31} y={-58} width={62} height={30} rx={6} fill="#5f8a62" stroke={L} strokeWidth={2.4} />
        <path d="M-10 -52 L-10 -34 L8 -43 Z" fill="#fffaf0" />
        <path d="M-30 -16 L30 -16 M-30 0 L22 0 M-30 16 L26 16" stroke="#8a6c58" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
      </g>
    )}
    {marca > 0 && (
      <g transform={`translate(0 24) rotate(-10) scale(${0.3 * (1 + (1 - marca) * 0.6)})`} opacity={Math.min(1, marca * 3)}>
        <path d="M-178 -62 L180 -70 L186 62 L-184 68 Z" fill="#fdf6e4" fillOpacity={0.8} stroke="#b4452f" strokeWidth={14} />
        <text x={0} y={34} fontFamily={FONTE.titulo} fontSize={96} fill="#b4452f" textAnchor="middle" letterSpacing={4}>PECADO!</text>
      </g>
    )}
  </g>
);
/** banner de notificação (origem = centro) */
export const Notif: React.FC<{ a: number; de: number; txt: string }> = ({ a, de, txt }) => {
  if (a < de) return null;
  const k = mola(a, de, { damping: 10, stiffness: 260 });
  const bal = Math.sin((a - de) * 28) * 6 * Math.exp(-(a - de) * 4);
  return (
    <g transform={`translate(0 ${(1 - k) * -80}) rotate(${bal})`} opacity={Math.min(1, k * 3)} filter="url(#t2)">
      <rect x={-190} y={-50} width={380} height={100} rx={24} fill={COR.papelClaro} stroke={L} strokeWidth={5} />
      <circle cx={-132} cy={0} r={32} fill="#e0b13a" stroke={L} strokeWidth={4} />
      <path d="M-132 -18 q-16 2 -16 20 l0 8 l32 0 l0 -8 q0 -18 -16 -20 z M-138 20 q6 8 12 0" fill="#fffaf0" stroke={L} strokeWidth={3} />
      <text x={34} y={16} fontFamily={FONTE.titulo} fontSize={52} fill={L} textAnchor="middle" letterSpacing={2}>{txt}</text>
    </g>
  );
};
/** vídeo mandado (cartãozinho com play) */
export const VideoZinho: React.FC = () => (
  <g filter="url(#t2)">
    <rect x={-52} y={-36} width={104} height={72} rx={12} fill="#2b2438" stroke={L} strokeWidth={5} />
    <path d="M-14 -20 L-14 20 L22 0 Z" fill="#fffaf0" stroke={L} strokeWidth={3} strokeLinejoin="round" />
  </g>
);

// ------------------------------------------------------------------ bloquinho com lápis (ovelha = você, contando acertos)
export const Bloquinho: React.FC = () => (
  <g filter="url(#t2)">
    <path d="M-44 -6 L44 -12 L48 -112 L-40 -118 Z" fill="#fffaf0" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M-40 -118 L48 -112 L47 -100 L-41 -106 Z" fill="#c8412f" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M-26 -84 L30 -88 M-26 -62 L30 -66 M-26 -40 L18 -44" stroke="#8a6c58" strokeWidth={3.6} strokeLinecap="round" opacity={0.6} />
  </g>
);
export const Lapis: React.FC = () => (
  <g filter="url(#t2)" transform="rotate(28)">
    <path d="M-5 0 L5 0 L5 -86 L-5 -86 Z" fill="#e0b13a" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M-5 0 L0 14 L5 0 Z" fill="#f8d3b4" stroke={L} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-5 -86 L5 -86 L5 -98 L-5 -98 Z" fill="#f2a6a6" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
  </g>
);

// ------------------------------------------------------------------ placar grande "?/10"
export const PlacarGrande: React.FC<{ a: number; de: number; pulsos: number[]; num?: string }> = ({ a, de, pulsos, num = "?" }) => {
  if (a < de) return null;
  const k = mola(a, de, { damping: 10, stiffness: 200 });
  const p = pulsos.reduce((s, t) => (a >= t ? s + Math.exp(-9 * (a - t)) : s), 0);
  const sc = (0.5 + 0.5 * k) * (1 + 0.1 * Math.min(1, p) + 0.02 * Math.sin(a * 5));
  return (
    <g transform={`translate(960 430) rotate(-3) scale(${sc})`} opacity={Math.min(1, k * 3)} filter="url(#tinta)">
      <path d="M-330 -190 L330 -200 L342 190 L-322 200 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-306 -166 L306 -174 L316 168 L-298 176 Z" fill="none" stroke={COR.tinta} strokeWidth={3.5} />
      <text x={-70} y={96} fontFamily={FONTE.titulo} fontSize={330} fill={COR.verm} textAnchor="middle">{num}</text>
      <text x={150} y={96} fontFamily={FONTE.titulo} fontSize={250} fill={COR.tinta} textAnchor="middle">/10</text>
    </g>
  );
};

/** coração pequeno que sobe (abraço) */
export const Coracoes: React.FC<{ a: number; cx: number; cy: number; de: number; n?: number }> = ({ a, cx, cy, de, n = 5 }) => (
  <g filter="url(#t2)">
    {Array.from({ length: n }, (_, i) => {
      const p = ((a - de) * 0.7 + i * 0.23) % 1;
      if (a < de) return null;
      const x = cx + (i - (n - 1) / 2) * 70 + Math.sin(a * 3 + i) * 14, y = cy - p * 220;
      return <path key={i} transform={`translate(${x} ${y}) scale(${0.8 + (i % 3) * 0.2})`} opacity={1 - p * p} d="M0 12 C-30 -8 -22 -34 -8 -32 C-2 -31 0 -26 0 -22 C0 -26 2 -31 8 -32 C22 -34 30 -8 0 12 Z" fill="#e57a7a" stroke={L} strokeWidth={4} strokeLinejoin="round" />;
    })}
  </g>
);
