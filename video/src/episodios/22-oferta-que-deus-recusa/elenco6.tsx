// Ep. 22 — peças da PARTE 6 (objeção da viúva + final + loop). Estilo Mascote v2: traço #3b2416, cor chapada, filter t2 nos grupos.
//   ComentarioIG     figurinha de "resposta a comentário" do Instagram (avatar genérico, sem nome real)
//   SacoCifrao       saco de moedas com o símbolo de dinheiro
//   Moeda6           moeda (ouro gasto dos ricos ou cobre da viúva)
//   CofreTrombeta    cofre do templo em forma de trombeta (bronze)
//   PatioTemplo      pátio do templo, luz quente de fim de tarde, colunata, gente passando ao longe
//   JesusSentado     Jesus (JESUS2) sentado num banco de pedra (as pernas são desenhadas aqui; o resto é a Pessoa2)
//   RICO_A, RICO_B, VIUVA   elenco da objeção (Pessoa2)
//   Balanca6         balança de bronze de dois pratos
//   Calculadora6     calculadora com visor (valor → R$ riscado → coração)
//   CoracaoKintsugi  coração rachado com as rachaduras douradas (ouro 0 = apagado, 1 = dourado vivo)
//   EnvelopeOferta6  cópia local do envelope do episódio (branco-creme, coração vermelho, "OFERTA"), com laço e "se desfaz"
//   ColinaCruz       amanhecer com a silhueta pequena da cruz na colina (sem sangue); `ouro` acende a luz dourada
//   FachadaIgreja6   porta da igreja por fora (dia)
//   Celular6, Notificacao6, Cachecol6
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { Fio } from "../../estilo/v2/base";
import { Arvore2, Ceu2, Morro2, Nuvem2, Passaros2, Tufos, Flores2 } from "../../estilo/v2/cenario2";
import { JESUS2, Pessoa2, Pessoa2Props, PELE } from "../../estilo/v2/pessoa2";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import { EnvelopeOferta } from "./elenco1_envelope";

type Pt = [number, number];
export const L = "#3b2416";
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const f1 = (x: number) => Math.round(x * 10) / 10;
/** mistura de cores hex (k 0..1) */
export const mixCor = (c1: string, c2: string, k: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = p(c1), B = p(c2), t = c01(k);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
/** ruído determinístico 0..1 */
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const OURO_VIVO = "#f7c843";
export const ENV = { papel: "#fbf3e2", linha: "#3b2416", coracao: "#c2513a" } as const;

// =========================================================== O1 · comentário (figurinha do Instagram)
/** Figurinha de "responder ao comentário": balão branco arredondado, avatar genérico, texto. Origem = centro. `k` 0..1 entrada; `n` letras digitadas. */
export const ComentarioIG: React.FC<{ texto: string; n?: number; k?: number; w?: number }> = ({ texto, n = 999, k = 1, w = 980 }) => {
  const h = 230;
  const vis = texto.slice(0, Math.max(0, Math.floor(n)));
  return (
    <g transform={`scale(${f1(0.4 + 0.6 * c01(k)) })`} opacity={c01(k * 2)}>
      {/* sombra */}
      <rect x={-w / 2 + 10} y={-h / 2 + 16} width={w} height={h} rx={44} fill={L} opacity={0.18} />
      <g filter="url(#t2)">
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={44} fill="#ffffff" stroke={L} strokeWidth={5} />
        {/* cabeçalho "Responder a …" em cinza com avatar genérico */}
        <g transform={`translate(${-w / 2 + 70} ${-h / 2 + 64})`}>
          <circle r={34} fill="#d9d4cc" stroke={L} strokeWidth={3.4} />
          <circle cx={0} cy={-8} r={12} fill="#a59c90" />
          <path d="M-22 22 C-20 6 20 6 22 22 Z" fill="#a59c90" />
        </g>
        <text x={-w / 2 + 124} y={-h / 2 + 56} fontFamily="Arial, Helvetica, sans-serif" fontWeight={700} fontSize={30} fill="#8e8e8e">Responder ao comentário</text>
        <rect x={-w / 2 + 124} y={-h / 2 + 70} width={190} height={12} rx={6} fill="#e4e0da" />
        {/* texto do comentário */}
        <text x={-w / 2 + 50} y={h / 2 - 48} fontFamily="Arial, Helvetica, sans-serif" fontWeight={700} fontSize={58} fill="#262626">{vis}</text>
        {vis.length < texto.length && <rect x={-w / 2 + 52 + vis.length * 30.5} y={h / 2 - 96} width={5} height={58} fill="#3897f0" />}
      </g>
      {/* rabinho */}
      <path d={`M${-w / 2 + 90} ${h / 2 - 4} L${-w / 2 + 70} ${h / 2 + 40} L${-w / 2 + 140} ${h / 2 - 4} Z`} fill="#ffffff" stroke={L} strokeWidth={5} strokeLinejoin="round" filter="url(#t2)" />
      <path d={`M${-w / 2 + 86} ${h / 2 - 5} L${-w / 2 + 142} ${h / 2 - 5}`} stroke="#ffffff" strokeWidth={7} />
    </g>
  );
};

// =========================================================== moedas e saco
export const Moeda6: React.FC<{ r?: number; cobre?: boolean; lado?: boolean; brilho?: number }> = ({ r = 16, cobre, lado, brilho = 0 }) => {
  const c = cobre ? "#c98a4a" : "#d9a94e", s = cobre ? "#a8693a" : "#b48236";
  return (
    <g>
      {brilho > 0.02 && <circle r={r * 2.6} fill="#fff1c4" opacity={0.6 * c01(brilho)} filter="url(#bri2)" />}
      {lado ? <rect x={-r} y={-r * 0.3} width={r * 2} height={r * 0.6} rx={r * 0.25} fill={c} stroke={L} strokeWidth={3} />
        : <g><ellipse rx={r} ry={r * 0.62} fill={c} stroke={L} strokeWidth={3} /><ellipse rx={r * 0.6} ry={r * 0.34} fill="none" stroke={s} strokeWidth={2.2} /></g>}
      {brilho > 0.02 && <path d={`M${-r * 0.5} ${-r * 0.2} q${r * 0.3} ${-r * 0.3} ${r * 0.7} ${-r * 0.25}`} stroke="#fff8e0" strokeWidth={3} fill="none" strokeLinecap="round" opacity={c01(brilho)} />}
    </g>
  );
};

/** saco de dinheiro com cifrão (origem = chão, centro). ~300 × 340 com s = 1. */
export const SacoCifrao: React.FC<{ s?: number; brilho?: number }> = ({ s = 1, brilho = 0 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={4} rx={160} ry={18} fill={L} opacity={0.16} />
    <g filter="url(#t2)">
      <path d="M-62 -250 C-160 -200 -176 -60 -134 -20 C-100 10 100 10 134 -20 C176 -60 160 -200 62 -250 Z" fill="#c9a46e" stroke={L} strokeWidth={5} />
      <path d="M96 -200 C136 -150 146 -70 112 -24 C140 -38 158 -92 146 -146 C138 -172 120 -192 96 -200 Z" fill="#a8814f" opacity={0.55} />
      <Fio d="M-110 -120 q20 -16 40 -6 M60 -60 q20 -10 36 4 M-60 -30 q18 -8 30 2" sw={2.6} op={0.45} cor={L} />
      {/* boca franzida */}
      <path d="M-54 -292 C-76 -330 -44 -346 -22 -322 C-12 -350 16 -350 24 -324 C44 -346 78 -332 56 -292 Z" fill="#c9a46e" stroke={L} strokeWidth={5} />
      <path d="M-62 -250 C-46 -276 46 -276 62 -250 C66 -270 56 -294 0 -292 C-56 -294 -66 -270 -62 -250 Z" fill="#b58f5a" stroke={L} strokeWidth={4.5} />
      <path d="M-66 -262 C-22 -248 22 -248 66 -262" stroke="#7a4a2b" strokeWidth={10} fill="none" />
      <path d="M58 -258 q30 18 18 46 M58 -258 q40 4 46 30" stroke="#7a4a2b" strokeWidth={7} fill="none" />
      {/* moedas aparecendo na boca */}
      <g transform="translate(-14 -318) rotate(-16)"><Moeda6 r={20} /></g>
      <g transform="translate(16 -322) rotate(12)"><Moeda6 r={18} /></g>
      {/* cifrão */}
      <text x={0} y={-58} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={210} fill="#4f7a4e" stroke={L} strokeWidth={5} paintOrder="stroke">$</text>
    </g>
    {brilho > 0.02 && <circle cx={0} cy={-150} r={190} fill="#fff1c4" opacity={0.35 * brilho} filter="url(#nev2)" />}
  </g>
);

/** saquinho de pano dos ricos (origem = nó; pende pra baixo ~110). `vira` 0..1 tomba pra despejar. */
export const SaquinhoRico: React.FC<{ cor?: string; s?: number }> = ({ cor = "#8f5aa0", s = 1 }) => (
  <g transform={`scale(${s})`} filter="url(#t2)" strokeLinejoin="round">
    <path d="M-26 8 C-62 26 -66 96 -32 112 C-14 120 14 120 32 112 C66 96 62 26 26 8 Z" fill={cor} stroke={L} strokeWidth={4} />
    <path d="M-26 8 C-12 -2 12 -2 26 8 C16 16 -16 16 -26 8 Z" fill={mixCor(cor, "#000000", 0.25)} stroke={L} strokeWidth={3.4} />
    <path d="M-18 -6 L0 6 L18 -8" stroke="#edbd4f" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M-40 70 q40 14 80 0" stroke="#edbd4f" strokeWidth={6} fill="none" opacity={0.9} />
    <g transform="translate(-4 4) rotate(-12)"><Moeda6 r={11} /></g>
  </g>
);

// =========================================================== templo
/** cofre em forma de trombeta (origem = chão). Bocal em (−6, −288). */
export const CofreTrombeta: React.FC<{ s?: number; treme?: number }> = ({ s = 1, treme = 0 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={100} ry={13} fill={L} opacity={0.16} />
    <g filter="url(#t2)">
      <path d="M-80 0 L-74 -112 L74 -112 L80 0 Z" fill="#9a6a42" stroke={L} strokeWidth={5} />
      <path d="M-86 -112 L86 -112 L82 -128 L-82 -128 Z" fill="#b98b55" stroke={L} strokeWidth={4.5} />
      <Fio d="M-56 -30 L56 -30 M-60 -70 L60 -70" sw={2.4} op={0.4} cor={L} />
      <g transform={`rotate(${f1(treme)} 0 -128)`}>
        <path d="M-24 -128 C-26 -180 -30 -222 -78 -274 C-40 -300 28 -306 62 -294 C26 -246 26 -186 24 -128 Z" fill="#c4935a" stroke={L} strokeWidth={5} />
        <path d="M10 -136 C10 -190 16 -240 44 -290" stroke="#e2bd84" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
        <ellipse cx={-6} cy={-288} rx={74} ry={22} transform="rotate(-9 -6 -288)" fill="#5a3a22" stroke={L} strokeWidth={5} />
        <ellipse cx={-6} cy={-288} rx={74} ry={22} transform="rotate(-9 -6 -288)" fill="none" stroke="#d9aa6a" strokeWidth={5} opacity={0.8} />
        <path d="M-30 -160 L26 -160" stroke={L} strokeWidth={4} />
        <path d="M-30 -160 L26 -160" stroke="#a87a44" strokeWidth={8} opacity={0.6} />
      </g>
    </g>
  </g>
);

/** pátio do templo (tela inteira), quente. `px` = deslocamento de paralaxe das camadas do fundo. */
export const PatioTemplo: React.FC<{ a: number; px?: number; gente?: boolean }> = ({ a, px = 0, gente = true }) => (
  <g>
    <Ceu2 tipo="tarde" id="pt6" />
    <ellipse cx={1250} cy={200} rx={520} ry={180} fill="#fff1c8" opacity={0.5} filter="url(#nev2)" />
    {/* templo ao fundo (lavado) */}
    <g transform={`translate(${f1(px * 0.3)} 0)`} filter="url(#t2)">
      <path d="M560 470 L560 150 L1360 150 L1360 470 Z" fill="#f1dfb6" stroke="#8a6c58" strokeWidth={2.6} />
      <path d="M520 160 L960 40 L1400 160 Z" fill="#ead2a2" stroke="#8a6c58" strokeWidth={2.6} strokeLinejoin="round" />
      {[620, 740, 860, 1060, 1180, 1300].map((x) => <rect key={x} x={x - 16} y={170} width={32} height={300} fill="#f7ead0" stroke="#8a6c58" strokeWidth={2.2} />)}
      <path d="M900 470 L900 270 Q960 220 1020 270 L1020 470 Z" fill="#c9a86e" stroke="#8a6c58" strokeWidth={2.6} />
    </g>
    {/* colunata do pátio */}
    <g transform={`translate(${f1(px * 0.6)} 0)`} filter="url(#t2)">
      <rect x={-300} y={420} width={2520} height={300} fill="#e3c48f" stroke={L} strokeWidth={4} />
      <rect x={-300} y={400} width={2520} height={34} fill="#d7b57c" stroke={L} strokeWidth={4} />
      {Array.from({ length: 13 }, (_, i) => -260 + i * 210).map((x) => (
        <g key={x}>
          <path d={`M${x - 30} 720 L${x - 26} 434 L${x + 26} 434 L${x + 30} 720 Z`} fill="#f4e2bc" stroke={L} strokeWidth={4} />
          <rect x={x - 40} y={434} width={80} height={18} fill="#ead2a2" stroke={L} strokeWidth={3.4} />
          <Fio d={`M${x + 12} 460 L${x + 14} 712`} sw={2.4} op={0.3} cor={L} />
          {/* sombra da coluna */}
          <path d={`M${x + 30} 720 L${x + 150} 760 L${x + 170} 760 L${x + 34} 720 Z`} fill="#a77d52" opacity={0.2} />
        </g>
      ))}
    </g>
    {/* gente passando ao longe, atrás das colunas (lavado) */}
    {gente && <g opacity={0.55}>
      {[0, 1, 2].map((i) => {
        const x = ((a * (34 + i * 9) + i * 700) % 2400) - 240, d = i % 2 ? 1 : -1;
        const xx = d > 0 ? x : 1920 - x;
        return <g key={i} transform={`translate(${f1(xx + px * 0.6)} ${712 + Math.abs(Math.sin(a * 5 + i)) * -4}) scale(${d * 0.48} 0.48)`}>
          <Pessoa2 id={`pp6${i}`} tunica={["#b8946a", "#7d8f9a", "#b56a5a"][i]} cabeca={i === 1 ? "veu" : "touca"} cabecaCor="#e8d9b9" cabecaCor2="#8a6c58" mulher={i === 1} barba={i === 1 ? "nenhuma" : "curta"} vira={0.7} piscar={pisca(a, i)} />
        </g>;
      })}
      <rect x={-300} y={420} width={2520} height={300} fill="#f6e6c4" opacity={0.35} />
    </g>}
    {/* chão de lajes */}
    <g filter="url(#t2)">
      <rect x={-300} y={716} width={2520} height={500} fill="#d9b783" stroke={L} strokeWidth={4} />
      {[770, 840, 930, 1040].map((y) => <path key={y} d={`M-300 ${y} L2220 ${y}`} stroke={L} strokeWidth={2.4} opacity={0.28} />)}
      {Array.from({ length: 15 }, (_, i) => -560 + i * 220).map((x) => <path key={x} d={`M${f1(960 + (x - 960) * 0.32 + px * 0.6)} 716 L${f1(x + px)} 1216`} stroke={L} strokeWidth={2.4} opacity={0.22} />)}
    </g>
    <rect x={-300} y={716} width={2520} height={500} fill="#fff0c8" opacity={0.16} />
    {/* pombos no céu */}
    <Passaros2 pts={[[f1(200 + ((a * 60) % 2200)), f1(110 + 10 * Math.sin(a * 2)), 1], [f1(140 + ((a * 60) % 2200)), f1(140 + 8 * Math.sin(a * 2 + 1)), 0.8]]} />
  </g>
);

// =========================================================== elenco da objeção
type Pre = Omit<Pessoa2Props, "id">;
export const RICO_A: Pre = { tunica: "#7d4a9a", faixa: "#edbd4f", manto: { tipo: "capa", cor: "#b8432e", cor2: "#9a3626" }, cabeca: "turbante", cabecaCor: "#f3e6c8", barba: "cheia", barbaCor: "#3a2a22", larg: 1.24, pele: PELE.media };
export const RICO_B: Pre = { tunica: "#3f7f86", faixa: "#edbd4f", manto: { tipo: "faixa", cor: "#c46a3a", cor2: "#a4552c" }, cabeca: "touca", cabecaCor: "#2f4f6a", cabecaCor2: "#edbd4f", barba: "longa", barbaCor: "#e3ddd0", larg: 1.18, pele: PELE.clara };
export const VIUVA: Pre = { mulher: true, tunica: "#7a6f86", faixa: null, cabeca: "veu", cabecaCor: "#9a90a6", cabecaCor2: "#6c6278", cabelo: "#ece6da", manto: { tipo: "xale", cor: "#b5a48c" }, pele: PELE.clara, barba: "nenhuma", larg: 0.94 };

/** Jesus sentado num banco de pedra (origem = chão, no meio do banco). Mesma escala da Pessoa2 (altura sentado ≈ 300). */
export const JesusSentado: React.FC<{ id: string; a: number; k?: number; expr?: Pessoa2Props["expr"]; olho?: Pt; maoE?: Pt; maoD?: Pt; incl?: number; boca?: number; dedoD?: boolean; maosColo?: boolean; vira?: number }> = ({
  id, a, k = 2, expr = "calmo", olho = [0, 0], maoE, maoD, incl = 0, boca, dedoD, maosColo, vira,
}) => {
  const DY = 74; // o tronco desce até o banco
  const v = vira ?? Math.max(-1, Math.min(1, olho[0] / 26)) * 0.7;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={4} rx={170} ry={15} fill={L} opacity={0.16} />
      {/* banco */}
      <g filter="url(#t2)">
        <path d="M-150 -84 L150 -84 L156 0 L-156 0 Z" fill="#d8c296" stroke={L} strokeWidth={4.5} />
        <path d="M-164 -98 L164 -98 L158 -80 L-158 -80 Z" fill="#ead7ad" stroke={L} strokeWidth={4.5} />
        <Fio d="M-120 -40 L-60 -40 M40 -56 L110 -56" sw={2.4} op={0.35} cor={L} />
      </g>
      <clipPath id={`${id}cl`}>
        <rect x={-400} y={-900} width={800} height={900 - 150} />
        <rect x={-400} y={-160} width={318} height={260} />
        <rect x={82} y={-160} width={318} height={260} />
      </clipPath>
      <g transform={`translate(0 ${DY})`} filter="url(#t2)">
        <g clipPath={`url(#${id}cl)`}>
          <g transform={`rotate(${f1(incl)} 0 -150)`}>
            <Pessoa2 id={id} {...JESUS2} expr={expr} vira={v} piscar={pisca(a, k)} maoE={maoE ?? (maosColo ? [-40, -150] : undefined)} maoD={maoD ?? (maosColo ? [40, -150] : undefined)} boca={boca} dedoD={dedoD} />
          </g>
        </g>
      </g>
      {/* colo e pernas (túnica caindo dos joelhos), sandálias */}
      <g filter="url(#t2)">
        <path d="M-74 -96 C-80 -78 -82 -66 -74 -56 C-60 -48 -12 -50 0 -56 C12 -50 60 -48 74 -56 C82 -66 80 -78 74 -96 C40 -104 -40 -104 -74 -96 Z" fill="#fffaf0" stroke={L} strokeWidth={4} />
        <path d="M-70 -58 L-64 -12 C-40 -6 -12 -8 -4 -12 L-2 -56 Z M70 -58 L64 -12 C40 -6 12 -8 4 -12 L2 -56 Z" fill="#f4ecdc" stroke={L} strokeWidth={4} />
        <Fio d="M-36 -46 L-34 -16 M36 -46 L34 -16" sw={2.4} op={0.4} cor={L} />
        {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 36} -6)`}><ellipse rx={24} ry={9} fill="#f8d3b4" stroke={L} strokeWidth={3.4} /><path d="M-16 -2 L16 -2" stroke="#8a5631" strokeWidth={4} /></g>)}
        {maosColo && !maoE && !maoD && <g><ellipse cx={-10} cy={-84} rx={15} ry={11} fill="#f8d3b4" stroke={L} strokeWidth={3.4} /><ellipse cx={10} cy={-80} rx={15} ry={11} fill="#f8d3b4" stroke={L} strokeWidth={3.4} /></g>}
      </g>
    </g>
  );
};

// =========================================================== J2 · balança
/** balança de bronze (origem = pé; altura ~600); ang em graus (+ = direita desce). Pratos a ±L do pivô. */
export const Balanca6: React.FC<{ ang: number; esq?: React.ReactNode; dir?: React.ReactNode; Lb?: number; brilhoD?: number }> = ({ ang, esq, dir, Lb = 300, brilhoD = 0 }) => {
  const py = -540, r = (ang * Math.PI) / 180;
  const pE: Pt = [-Lb * Math.cos(r), py - Lb * Math.sin(r)], pD: Pt = [Lb * Math.cos(r), py + Lb * Math.sin(r)];
  const prato = (p: Pt, conteudo: React.ReactNode, k: string, br = 0) => (
    <g key={k}>
      <path d={`M${f1(p[0])} ${f1(p[1])} L${f1(p[0] - 104)} ${f1(p[1] + 180)} M${f1(p[0])} ${f1(p[1])} L${f1(p[0] + 104)} ${f1(p[1] + 180)}`} stroke={L} strokeWidth={3.6} />
      <g transform={`translate(${f1(p[0])} ${f1(p[1] + 180)})`}>
        {br > 0.02 && <ellipse cx={0} cy={-30} rx={170} ry={110} fill="#fff1c4" opacity={0.55 * br} filter="url(#bri2)" />}
        <g transform="translate(0 -6)">{conteudo}</g>
        <path d="M-132 0 Q0 56 132 0 Z" fill="#c4935a" stroke={L} strokeWidth={5} />
        <path d="M-100 10 Q0 36 100 10" stroke="#e2bd84" strokeWidth={5} fill="none" />
      </g>
    </g>
  );
  return (
    <g strokeLinejoin="round" strokeLinecap="round" filter="url(#t2)">
      <ellipse cx={0} cy={6} rx={170} ry={16} fill={L} opacity={0.18} />
      <path d="M-120 0 L-90 -44 L90 -44 L120 0 Z" fill="#8a6a48" stroke={L} strokeWidth={5} />
      <path d="M-16 -44 L-11 -540 L11 -540 L16 -44 Z" fill="#a87a4a" stroke={L} strokeWidth={5} />
      <path d={`M${f1(pE[0])} ${f1(pE[1])} L${f1(pD[0])} ${f1(pD[1])}`} stroke={L} strokeWidth={22} />
      <path d={`M${f1(pE[0])} ${f1(pE[1])} L${f1(pD[0])} ${f1(pD[1])}`} stroke="#c4935a" strokeWidth={12} />
      <circle cx={0} cy={py} r={20} fill="#c4935a" stroke={L} strokeWidth={5} />
      {/* fiel (ponteiro) */}
      <g transform={`rotate(${f1(ang)} 0 ${py})`}><path d={`M-7 ${py} L0 ${py - 80} L7 ${py} Z`} fill="#a87a4a" stroke={L} strokeWidth={4} /></g>
      {prato(pE, esq, "e")}
      {prato(pD, dir, "d", brilhoD)}
    </g>
  );
};

// =========================================================== O3 · calculadora
const TECLAS = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "C", "0", "=", "+"];
/** calculadora grande (origem = centro). `visor` = conteúdo do visor (centro do visor na origem local). `aperta` = índice da tecla afundada (−1 nenhuma). */
export const Calculadora6: React.FC<{ visor: React.ReactNode; aperta?: number; luz?: number }> = ({ visor, aperta = -1, luz = 0 }) => (
  <g strokeLinejoin="round" strokeLinecap="round" filter="url(#t2)">
    <rect x={-236} y={-326} width={480} height={660} rx={46} fill={L} opacity={0.2} transform="translate(12 16)" />
    <rect x={-240} y={-330} width={480} height={660} rx={46} fill="#efe4cc" stroke={L} strokeWidth={6} />
    <rect x={-206} y={-296} width={412} height={170} rx={20} fill="#4a5448" stroke={L} strokeWidth={5} />
    <rect x={-190} y={-282} width={380} height={142} rx={12} fill={mixCor("#b9cf9a", "#e9f6c9", luz)} />
    <g transform="translate(0 -211)">{visor}</g>
    {Array.from({ length: 16 }, (_, i) => {
      const cx = -150 + (i % 4) * 100, cy = -50 + Math.floor(i / 4) * 92, d = aperta === i ? 6 : 0;
      const op = i % 4 === 3;
      return (
        <g key={i}>
          <rect x={cx - 38} y={cy - 30 + 6} width={76} height={64} rx={14} fill={L} opacity={0.5} />
          <rect x={cx - 38} y={cy - 30 + d} width={76} height={64} rx={14} fill={op ? "#c2513a" : "#fbf6ea"} stroke={L} strokeWidth={4} />
          <text x={cx} y={cy + 14 + d} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={36} fill={op ? "#fff6e6" : L}>{TECLAS[i]}</text>
        </g>
      );
    })}
  </g>
);

/** coraçãozinho de visor (pixelado), origem = centro */
export const CoracaoPixel: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#c2513a" }) => {
  const M_ = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];
  const p = 14;
  return (
    <g transform={`scale(${s}) translate(${-3.5 * p} ${-3 * p})`}>
      {M_.flatMap((row, j) => row.split("").map((c, i) => (c === "1" ? <rect key={`${i}${j}`} x={i * p} y={j * p} width={p - 1} height={p - 1} fill={cor} /> : null)))}
    </g>
  );
};

// =========================================================== F1 · coração kintsugi
const CORACAO = "M0 92 C-74 44 -136 -10 -124 -72 C-112 -134 -38 -136 0 -80 C38 -136 112 -134 124 -72 C136 -10 74 44 0 92 Z";
const RACHAS = [
  "M-6 -76 L10 -40 L-12 -6 L8 30 L-4 62 L2 88",
  "M10 -40 L48 -52 L76 -44",
  "M-12 -6 L-52 4 L-84 -16",
  "M8 30 L40 22 L66 4",
];
/** coração rachado com rachaduras douradas (origem = centro, ~250 × 230). ouro 0..1 = apagado → dourado vivo com brilho. */
export const CoracaoKintsugi: React.FC<{ ouro?: number; s?: number; pulso?: number; abre?: number }> = ({ ouro = 0, s = 1, pulso = 0, abre = 0 }) => {
  const cr = mixCor("#a88a5a", OURO_VIVO, ouro);
  const sc = s * (1 + 0.06 * pulso);
  return (
    <g transform={`scale(${f1(sc * 100) / 100})`} strokeLinejoin="round" strokeLinecap="round">
      {ouro > 0.02 && <circle r={210} fill="#ffe9a8" opacity={0.55 * ouro} filter="url(#nev2)" />}
      <g filter="url(#t2)">
        <path d={CORACAO} fill="#c2513a" stroke={L} strokeWidth={7} />
        <path d="M-78 -86 C-96 -74 -102 -54 -94 -36" stroke="#e99a88" strokeWidth={10} fill="none" />
        <path d="M60 30 C40 52 20 68 0 80" stroke="#9e3b2a" strokeWidth={10} fill="none" opacity={0.5} />
        {/* rachaduras: sulco escuro + fio de ouro */}
        {RACHAS.map((d, i) => <path key={`s${i}`} d={d} stroke={L} strokeWidth={13 + 4 * abre} fill="none" />)}
        {RACHAS.map((d, i) => <path key={`o${i}`} d={d} stroke={cr} strokeWidth={7} fill="none" />)}
      </g>
      {ouro > 0.02 && <g opacity={ouro} filter="url(#bri2)">{RACHAS.map((d, i) => <path key={`g${i}`} d={d} stroke="#fff3b0" strokeWidth={16} fill="none" />)}</g>}
      {ouro > 0.02 && RACHAS.map((d, i) => <path key={`b${i}`} d={d} stroke="#fff6cc" strokeWidth={3} fill="none" opacity={ouro} />)}
    </g>
  );
};

// =========================================================== F2 · envelope (cópia local idêntica ao do episódio)
const ENV_W = 240, ENV_H = 160;
const CACOS: [number, number, number, number][] = Array.from({ length: 22 }, (_, i) => [
  -ENV_W / 2 + ((i % 6) + 0.5) * (ENV_W / 6) + (rnd(i) - 0.5) * 20,
  -ENV_H / 2 + (Math.floor(i / 6) + 0.5) * (ENV_H / 4) + (rnd(i + 9) - 0.5) * 16,
  14 + rnd(i + 3) * 22,
  rnd(i + 7) * 360,
]);
/** envelope de oferta (origem = centro, 280 × 184 com s = 1). `laco` 0..1 = fita com laço; `desfaz` 0..1 = racha e se desfaz em pedacinhos que viram luz. */
export const EnvelopeOferta6: React.FC<{ s?: number; laco?: number; desfaz?: number; brilho?: number; a?: number }> = ({ s = 1, laco = 0, desfaz = 0, brilho = 0, a = 0 }) => {
  const d = c01(desfaz);
  const inteiro = 1 - c01((d - 0.12) / 0.12);
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {brilho > 0.02 && <rect x={-ENV_W / 2 - 30} y={-ENV_H / 2 - 30} width={ENV_W + 60} height={ENV_H + 60} rx={40} fill="#fff6d8" opacity={0.6 * brilho} filter="url(#bri2)" />}
      {inteiro > 0.01 && (
        <g opacity={inteiro} filter="url(#t2)">
          <EnvelopeOferta a={a} sombra={false} />
          {laco > 0.01 && (
            <g opacity={c01(laco * 1.5)}>
              <rect x={-13} y={-ENV_H / 2} width={26} height={ENV_H} fill="#6f8ea6" stroke={ENV.linha} strokeWidth={3.4} />
              <g transform={`translate(0 ${-ENV_H / 2}) scale(${f1(laco * 10) / 10})`}>
                <path d="M0 0 C-30 -40 -78 -30 -66 -2 C-58 16 -20 10 0 0 Z M0 0 C30 -40 78 -30 66 -2 C58 16 20 10 0 0 Z" fill="#7fa3c4" stroke={ENV.linha} strokeWidth={4} />
                <path d="M-4 4 L-22 44 L-8 38 L0 50 Z M4 4 L22 44 L8 38 L0 50 Z" fill="#6f8ea6" stroke={ENV.linha} strokeWidth={3.4} />
                <circle r={12} fill="#8fb3d2" stroke={ENV.linha} strokeWidth={4} />
              </g>
            </g>
          )}
          {/* rachaduras antes de se desfazer */}
          {d > 0.01 && <path d="M-120 -60 L-60 -20 L-90 30 L-30 60 M60 -80 L30 -20 L90 10 L60 70 M-10 -90 L10 -40" stroke={ENV.linha} strokeWidth={3} fill="none" opacity={c01(d / 0.12)} />}
        </g>
      )}
      {/* pedacinhos voando pra cima e virando luz */}
      {d > 0.1 && CACOS.map(([x, y, r, g], i) => {
        const p = c01((d - 0.1 - rnd(i + 2) * 0.15) / 0.75);
        if (p <= 0 || p >= 1) return null;
        const dx = x * 1.8 * p + (rnd(i + 5) - 0.5) * 260 * p, dy = y * 1.2 * p - 520 * p * p - 80 * p;
        const luz = c01((p - 0.35) / 0.4);
        return (
          <g key={i} transform={`translate(${f1(x + dx)} ${f1(y + dy)}) rotate(${f1(g + p * 300)})`} opacity={1 - c01((p - 0.7) / 0.3)}>
            {luz < 0.95 && <path d={`M${-r / 2} ${-r / 2} L${r / 2} ${-r / 3} L${r / 3} ${r / 2} L${-r / 2} ${r / 3} Z`} fill={i % 7 === 0 ? ENV.coracao : ENV.papel} stroke={ENV.linha} strokeWidth={2.6} opacity={1 - luz} />}
            {luz > 0.05 && <g opacity={luz}><circle r={r * 0.9} fill="#fff6cc" opacity={0.7} filter="url(#bri2)" /><path d={`M0 ${-r * 0.6} L${r * 0.15} 0 L0 ${r * 0.6} L${-r * 0.15} 0 Z M${-r * 0.6} 0 L0 ${r * 0.15} L${r * 0.6} 0 L0 ${-r * 0.15} Z`} fill="#fffaf0" /></g>}
          </g>
        );
      })}
    </g>
  );
};

// =========================================================== F2 · amanhecer com a cruz ao longe
/** amanhecer (tela inteira): cruz pequena na colina; `sol` 0..1 = sol nascendo atrás da colina; `ouro` 0..1 = luz dourada (dourado vivo). */
export const ColinaCruz: React.FC<{ a: number; sol?: number; ouro?: number; luzes?: number }> = ({ a, sol = 0, ouro = 0, luzes = 0 }) => {
  const CX = 1150, CY = 452; // pé da cruz no topo da colina
  const sy = 600 - 190 * sol;
  return (
    <g>
      <Ceu2 tipo="aurora" id="cc6a" />
      {ouro > 0.01 && <g opacity={ouro}><Ceu2 tipo="gloria" id="cc6g" /></g>}
      <Nuvem2 x={f1(380 + a * 8)} y={210} s={1.3} cor="#fdeee0" op={0.85} />
      <Nuvem2 x={f1(1640 - a * 6)} y={150} s={0.95} cor="#fdeee0" op={0.8} espelha />
      {/* sol atrás da colina */}
      <g>
        <circle cx={CX} cy={sy} r={260 + 140 * ouro} fill="#fff1c4" opacity={0.55 + 0.35 * ouro} filter="url(#nev2)" />
        <circle cx={CX} cy={sy} r={92} fill={mixCor("#fbe2a0", "#ffe58a", ouro)} stroke="#8a6c58" strokeWidth={3} />
      </g>
      {/* raios dourados */}
      {ouro > 0.01 && (
        <g opacity={0.6 * ouro} transform={`rotate(${f1(a * 4)} ${CX} ${sy})`}>
          {Array.from({ length: 18 }, (_, i) => {
            const g = (i / 18) * Math.PI * 2, w2 = 0.06;
            return <path key={i} d={`M${CX} ${f1(sy)} L${f1(CX + Math.cos(g - w2) * 1600)} ${f1(sy + Math.sin(g - w2) * 1600)} L${f1(CX + Math.cos(g + w2) * 1600)} ${f1(sy + Math.sin(g + w2) * 1600)} Z`} fill="#fff3c0" />;
          })}
        </g>
      )}
      {/* morros: longe, colina da cruz, frente */}
      <g filter="url(#t2)">
        <Morro2 id="cc6m1" longe d="M-200 640 C200 560 500 600 760 580 C1000 560 1500 600 2120 560 L2120 1300 L-200 1300 Z" cor={mixCor("#c9b8c8", "#f0d29a", ouro)} />
        <Morro2 id="cc6m2" d={`M-200 760 C300 700 700 640 ${CX - 160} 470 C${CX - 60} 440 ${CX + 60} 440 ${CX + 160} 470 C1500 600 1800 690 2120 720 L2120 1300 L-200 1300 Z`} cor={mixCor("#8f8aa6", "#d9a45a", ouro * 0.7)} />
      </g>
      {/* a cruz: silhueta pequena */}
      <g transform={`translate(${CX} ${CY})`}>
        {ouro > 0.01 && <ellipse cx={0} cy={-50} rx={90} ry={110} fill="#fff6d0" opacity={0.7 * ouro} filter="url(#bri2)" />}
        <path d="M-6 0 L-6 -104 L6 -104 L6 0 Z M-34 -80 L34 -80 L34 -68 L-34 -68 Z" fill={mixCor("#4a3a4a", "#5a3a22", ouro)} />
      </g>
      <g filter="url(#t2)">
        <Morro2 id="cc6m3" d="M-200 900 C300 840 800 880 1200 860 C1500 846 1800 870 2120 850 L2120 1300 L-200 1300 Z" cor={mixCor("#7e86a0", "#c89a58", ouro * 0.6)} />
        <Tufos pts={[[160, 880], [420, 870], [760, 878], [1540, 860], [1820, 866]]} op={0.5} />
      </g>
      <Passaros2 pts={[[f1(560 + a * 40), f1(330 - a * 6), 1], [f1(620 + a * 40), f1(350 - a * 6), 0.8], [f1(500 + a * 40), f1(356 - a * 6), 0.7]]} />
      {/* luzinhas (os pedaços do envelope) chegando à cruz */}
      {luzes > 0.01 && Array.from({ length: 12 }, (_, i) => {
        const p = c01((luzes - rnd(i) * 0.4) / 0.6);
        const x0 = 200 + rnd(i + 4) * 1500, y0 = 1100;
        const x = x0 + (CX - x0) * p, y = y0 + (CY - 60 - y0) * p - Math.sin(p * Math.PI) * 160;
        return p > 0 && p < 1 ? <g key={i} transform={`translate(${f1(x)} ${f1(y)})`} opacity={1 - p * 0.6}><circle r={14} fill="#fff6cc" filter="url(#bri2)" /><circle r={5} fill="#fffaf0" /></g> : null;
      })}
      {ouro > 0.01 && <rect x={-200} y={-200} width={2320} height={1480} fill="#ffd77a" opacity={0.16 * ouro} style={{ mixBlendMode: "soft-light" }} />}
    </g>
  );
};

// =========================================================== F3 · porta da igreja
/** fachada da igreja de dia (tela inteira). Porta dupla no centro (x 960, chão 880); `abre` 0..1 entreabre com luz quente. */
export const FachadaIgreja6: React.FC<{ a: number; abre?: number }> = ({ a, abre = 0.35 }) => (
  <g strokeLinejoin="round">
    <Ceu2 tipo="dia" id="fi6" />
    <Nuvem2 x={f1(300 + a * 10)} y={170} s={1.2} />
    <Nuvem2 x={f1(1650 - a * 7)} y={110} s={0.9} espelha />
    <g filter="url(#t2)">
      <Morro2 id="fi6m" longe d="M-200 760 C300 700 700 730 1000 710 C1400 690 1700 720 2120 700 L2120 1300 L-200 1300 Z" cor="#bcd0a2" />
      <Arvore2 x={240} y={900} s={1.5} seed={4} />
      <Arvore2 x={1720} y={900} s={1.35} seed={7} />
      {/* corpo da igreja */}
      <path d="M520 900 L520 360 L1400 360 L1400 900 Z" fill="#f4ead6" stroke={L} strokeWidth={5} />
      <path d="M470 372 L960 120 L1450 372 Z" fill="#b8634a" stroke={L} strokeWidth={5} />
      <path d="M560 360 L960 156 L1360 360 Z" fill="#f4ead6" stroke={L} strokeWidth={4} />
      {/* cruz no topo */}
      <path d="M952 120 L952 30 L968 30 L968 120 Z M926 56 L994 56 L994 70 L926 70 Z" fill="#a8774a" stroke={L} strokeWidth={4} />
      {/* rosácea */}
      <circle cx={960} cy={290} r={52} fill="#e9cf8e" stroke={L} strokeWidth={5} />
      <path d="M960 242 L960 338 M912 290 L1008 290" stroke={L} strokeWidth={3.4} />
      {/* janelas */}
      {[650, 1270].map((x) => <path key={x} d={`M${x - 46} 700 L${x - 46} 520 Q${x} 466 ${x + 46} 520 L${x + 46} 700 Z`} fill="#9fbccb" stroke={L} strokeWidth={4.5} />)}
      {/* porta em arco */}
      <path d="M800 900 L800 600 Q960 470 1120 600 L1120 900 Z" fill="#6e4426" stroke={L} strokeWidth={6} />
      <path d="M824 900 L824 608 Q960 500 1096 608 L1096 900 Z" fill="#fff0c8" />
      <ellipse cx={960} cy={740} rx={120} ry={180} fill="#fffaf0" opacity={0.5 * abre + 0.2} filter="url(#bri2)" />
      {/* folhas da porta (abrem pra fora pros lados) */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${960 + l * 136} 0) scale(${f1((1 - 0.7 * abre) * 100) / 100} 1) translate(${-(960 + l * 136)} 0)`}>
          <path d={l < 0 ? "M824 900 L824 608 Q890 552 960 540 L960 900 Z" : "M960 900 L960 540 Q1030 552 1096 608 L1096 900 Z"} fill="#9a6a42" stroke={L} strokeWidth={5} transform={`translate(${l * 0} 0)`} />
          <path d={l < 0 ? "M850 880 L850 640 L936 610 L936 880 Z" : "M984 880 L984 610 L1070 640 L1070 880 Z"} fill="none" stroke={L} strokeWidth={3} opacity={0.4} />
          <circle cx={960 - l * 22} cy={740} r={8} fill={L} />
        </g>
      ))}
      {/* degraus */}
      <path d="M740 900 L1180 900 L1200 930 L720 930 Z" fill="#ddd2bd" stroke={L} strokeWidth={4.5} />
      <path d="M700 930 L1220 930 L1240 962 L680 962 Z" fill="#cfc3aa" stroke={L} strokeWidth={4.5} />
      <rect x={-200} y={900} width={900} height={400} fill="#a9c08a" stroke={L} strokeWidth={4} />
      <rect x={1220} y={900} width={900} height={400} fill="#a9c08a" stroke={L} strokeWidth={4} />
      <rect x={680} y={962} width={560} height={340} fill="#cfc3aa" />
      <Flores2 pts={[[120, 950], [330, 970], [1600, 960], [1820, 980]]} />
      <Tufos pts={[[60, 930], [450, 940], [1500, 930], [1880, 940]]} op={0.6} />
    </g>
  </g>
);

/** celular pequeno de mão (origem = centro). `tela`: "video" (miniatura com ▶) · "envia" (aviãozinho) · "notif". */
export const Celular6: React.FC<{ tela?: "video" | "envia" | "notif"; brilho?: number; s?: number; toque?: number }> = ({ tela = "video", brilho = 0, s = 1, toque = 0 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {brilho > 0.02 && <rect x={-60} y={-90} width={120} height={180} rx={30} fill="#d9f1ff" opacity={0.6 * brilho} filter="url(#bri2)" />}
    <rect x={-34} y={-60} width={68} height={120} rx={12} fill="#2f2f3a" stroke={L} strokeWidth={4} />
    <rect x={-28} y={-52} width={56} height={100} rx={6} fill={tela === "notif" ? "#f6f2ea" : "#cfe3ea"} />
    {tela === "video" && <g><rect x={-22} y={-38} width={44} height={50} rx={4} fill="#f4e6c8" /><path d="M-6 -24 L10 -13 L-6 -2 Z" fill="#c2513a" /><rect x={-22} y={20} width={44} height={14} rx={7} fill="#3897f0" /><path d="M-6 27 L6 27 M2 23 L6 27 L2 31" stroke="#fff" strokeWidth={2.4} fill="none" /></g>}
    {tela === "envia" && <g transform="translate(0 -4) scale(0.22)"><path d="M-90 10 L110 -70 L20 70 L0 20 Z" fill="#3897f0" stroke={L} strokeWidth={8} /></g>}
    {tela === "notif" && <g><rect x={-24} y={-44} width={48} height={30} rx={6} fill="#fff" stroke="#c9c2b6" strokeWidth={2} /><rect x={-20} y={-40} width={14} height={22} rx={3} fill="#f4e6c8" /><path d="M-16 -34 L-10 -29 L-16 -24 Z" fill="#c2513a" /><rect x={-2} y={-38} width={20} height={5} rx={2} fill="#b0a898" /><rect x={-2} y={-28} width={14} height={5} rx={2} fill="#d0c8b8" /></g>}
    {toque > 0.02 && <circle cx={0} cy={26} r={10 + 18 * toque} fill="none" stroke="#3897f0" strokeWidth={4} opacity={1 - toque} />}
  </g>
);

/** balão de notificação que salta do celular (origem = ponta de baixo) */
export const Notificacao6: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`scale(${f1(c01(k) * 100) / 100}) translate(0 -70)`} strokeLinejoin="round">
    <rect x={-120} y={-50} width={240} height={96} rx={26} fill="#ffffff" stroke={L} strokeWidth={4.5} />
    <rect x={-104} y={-36} width={60} height={68} rx={8} fill="#f4e6c8" stroke={L} strokeWidth={3} />
    <path d="M-82 -14 L-62 -2 L-82 10 Z" fill="#c2513a" />
    <rect x={-30} y={-28} width={120} height={14} rx={7} fill="#262626" />
    <rect x={-30} y={-2} width={90} height={12} rx={6} fill="#a59c90" />
    <rect x={-30} y={18} width={60} height={12} rx={6} fill="#cfc8bc" />
    <path d="M-10 46 L0 64 L10 46 Z" fill="#ffffff" stroke={L} strokeWidth={4} />
    <path d="M-12 44 L12 44" stroke="#ffffff" strokeWidth={6} />
  </g>
);

/** cachecol listrado (vai em objPeito da Ovelha2): identifica o amigo */
export const Cachecol6: React.FC = () => (
  <g strokeLinejoin="round" filter="url(#t2)">
    <path d="M-62 -132 C-30 -112 30 -112 62 -132 L60 -110 C30 -92 -30 -92 -60 -110 Z" fill="#6f9a6e" stroke={L} strokeWidth={4} />
    <path d="M24 -108 L44 -40 L20 -36 L8 -104 Z" fill="#6f9a6e" stroke={L} strokeWidth={4} />
    <path d="M-40 -118 L-40 -98 M-10 -112 L-10 -94 M20 -114 L20 -96 M30 -80 L14 -78 M38 -58 L20 -56" stroke="#e9e2c8" strokeWidth={5} />
  </g>
);

// =========================================================== J3 / O4 / F2b
/** bolsinha de pano da viúva (origem = mão; pende pra baixo). `avesso` 0..1 = virada do avesso, vazia. */
export const BolsinhaViuva: React.FC<{ avesso?: number }> = ({ avesso = 0 }) => {
  const k = c01(avesso);
  return (
    <g strokeLinejoin="round" strokeLinecap="round" filter="url(#t2)">
      {k < 0.5 ? (
        <g transform={`scale(1 ${f1((1 - k * 1.2) * 100) / 100})`}>
          <path d="M-18 4 C-34 18 -36 52 -18 62 C-8 68 8 68 18 62 C36 52 34 18 18 4 Z" fill="#a08a6e" stroke={L} strokeWidth={3.6} />
          <path d="M-18 4 C-8 -2 8 -2 18 4" stroke={L} strokeWidth={3} fill="none" />
          <path d="M-12 -6 L0 4 L12 -6" stroke="#6b5a48" strokeWidth={3.4} fill="none" />
          <Fio d="M-20 40 q20 8 40 0" sw={2.2} op={0.35} cor={L} />
        </g>
      ) : (
        <g transform={`scale(${f1((0.7 + 0.3 * (k - 0.5) * 2) * 100) / 100} 1)`}>
          {/* do avesso: o forro claro pra fora, murcha e achatada, pendurada vazia */}
          <path d="M-14 2 C-22 20 -20 58 -10 70 C-4 76 4 76 10 70 C20 58 22 20 14 2 Z" fill="#efe4cc" stroke={L} strokeWidth={3.6} />
          <path d="M-14 2 C-6 -4 6 -4 14 2" stroke={L} strokeWidth={3} fill="none" />
          <path d="M-8 14 l4 4 l-4 4 l4 4 l-4 4 l4 4 l-4 4 l4 4 M8 14 l-4 4 l4 4 l-4 4 l4 4 l-4 4 l4 4 l-4 4" stroke="#b8a37f" strokeWidth={2.2} fill="none" />
          <path d="M-4 74 C-6 84 -2 90 2 94 M4 74 C8 82 6 88 10 92" stroke={L} strokeWidth={2.6} fill="none" />
          <path d="M-12 -6 L0 4 L12 -6" stroke="#6b5a48" strokeWidth={3.4} fill="none" />
        </g>
      )}
    </g>
  );
};

/** montanha de sacos que ficou em casa (origem = chão, centro). `k` 0..1 = os sacos aparecem em cascata de baixo pra cima. */
export const MontanhaSacos: React.FC<{ k: number; a: number }> = ({ k, a }) => {
  const sacos: [number, number, number, string][] = [];
  const cores = ["#8f5aa0", "#c46a3a", "#a8784a", "#3f7f86", "#b8432e"];
  let i = 0;
  for (let fila = 0; fila < 6; fila++) {
    const n = 7 - fila;
    for (let j = 0; j < n; j++) {
      sacos.push([(j - (n - 1) / 2) * 104 + (rnd(i) - 0.5) * 20, -fila * 92, 1.1 - fila * 0.04, cores[(i * 3) % cores.length]]);
      i++;
    }
  }
  return (
    <g>
      {k > 0.02 && <ellipse cx={0} cy={-240} rx={460} ry={300} fill="#fff3cf" opacity={0.25 * k} filter="url(#nev2)" />}
      {sacos.map(([x, y, s, c], idx) => {
        const kk = c01((k - (idx / sacos.length) * 0.7) / 0.3);
        if (kk <= 0) return null;
        const pop = kk < 1 ? 0.6 + 0.4 * kk + 0.15 * Math.sin(kk * Math.PI) : 1;
        return (
          <g key={idx} transform={`translate(${f1(x)} ${f1(y - 100 * s)}) scale(${f1(s * pop * 100) / 100}) rotate(${f1((rnd(idx + 4) - 0.5) * 16 + Math.sin(a * 2 + idx) * 1.2)})`}>
            <SaquinhoRico cor={c} s={0.9} />
          </g>
        );
      })}
      {k > 0.8 && [-300, -120, 80, 260].map((x, j) => <g key={j} transform={`translate(${x} ${-30 - (j % 2) * 20}) rotate(${j * 30})`} filter="url(#t2)"><Moeda6 r={16} /></g>)}
    </g>
  );
};

/** etiqueta cinza de papel (origem = centro) com cordão; `risco` 0..1 = riscada em vermelho */
export const EtiquetaCinza: React.FC<{ texto: string; risco?: number }> = ({ texto, risco = 0 }) => {
  const w = texto.length * 42 + 70;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g filter="url(#t2)">
        <path d={`M${-w / 2 + 30} -46 L${w / 2} -50 L${w / 2 + 4} 50 L${-w / 2 + 30} 46 L${-w / 2} 0 Z`} fill="#b9b6b0" stroke={L} strokeWidth={5} />
        <circle cx={-w / 2 + 28} cy={0} r={9} fill="#e8e4dc" stroke={L} strokeWidth={3.4} />
        <path d={`M${-w / 2 + 28} 0 C${-w / 2 - 30} -20 ${-w / 2 - 60} 10 ${-w / 2 - 110} -10`} stroke="#6f6a64" strokeWidth={4} fill="none" />
        <text x={18} y={24} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill="#55504a" letterSpacing={3}>{texto}</text>
      </g>
      {risco > 0.01 && <path d={`M${-w / 2 + 10} 30 L${f1(-w / 2 + 10 + (w + 10) * c01(risco))} ${f1(30 - 64 * c01(risco))}`} stroke="#c2513a" strokeWidth={16} />}
    </g>
  );
};
