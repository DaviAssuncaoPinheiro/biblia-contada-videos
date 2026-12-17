// Ep. 19 — peças só da PARTE 5 (item 3 "O QUE NÃO É" + fecho). Estilo Mascote v2 (linha #3b2416, cor chapada).
//  OvelhaCarta  — a ovelha "VOCÊ" segurando o PapelLacrado (objeto plantado) com a PedraMedo amarrada nas costas.
//  FariseuDeitado — o Fariseu da parte 4 (extra4_fariseus) deitado na cama, dormindo e roncando.
//  XCarimbo (X vermelho que desce e carimba) · BalaoGrito ("#@!") · CartaoMarcas (risquinhos ||||) · BolhaPensa (prévia)
//  LinhaECG (linha de batimento) · Confete dourado · OndasOuvido · Rabisco (pensamento)
//  JanelaSozinho — fachada à noite com alguém sozinho sentado na janela (a janela acende quando o avião chega).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Fio, Pt } from "../../estilo/v2/base";
import { M, Ovelha2, Ovelha2Props } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Estrelas2, Lua2 } from "../../estilo/v2/cenario2";
import { PessoaSentada } from "../18-ansiedade-falta-de-fe/elenco";
import { Fariseu, FARISEU2 } from "./extra4_fariseus";
import { BolaRabiscos } from "../18-ansiedade-falta-de-fe/elenco";
import { PapelLacrado, PedraMedo } from "./elenco";

type N = React.ReactNode;
const L = M.linha;
const f1 = (n: number) => n.toFixed(1);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const st = (sw = 4) => ({ stroke: L, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const rnd = (i: number, s = 1) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };
const mixCor = (c1: string, c2: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return "#" + a.map((v, i) => Math.round(lerp(v, b[i], cl(t))).toString(16).padStart(2, "0")).join("");
};

/* ================================================================== OVELHA COM O PAPEL E A PEDRA */
/** onde fica o centro do papel (coordenadas da Ovelha2) e a escala dele */
export const PAPEL_OV = { x: 0, y: -80, s: 0.6 } as const;
/** posição da base da pedra nas costas (coordenadas da Ovelha2) */
export const PEDRA_OV = { x: 0, y: -250 } as const;

/**
 * Ovelha "VOCÊ" com o PapelLacrado nas mãos (na frente da barriga) e a PedraMedo amarrada nas costas.
 * a = tempo (s) · treme 0..1 (papel tremendo) · resposta/k = marca do carimbo no papel · pedra = desenho da pedra
 * (null = sem pedra; passe <PedraMedo/> posicionado) · papel false = sem papel (mãos livres) · coracao = nó no peito.
 * Origem = pés. As mãos seguram as bordas do papel (por cima dele).
 */
export const OvelhaCarta: React.FC<Ovelha2Props & {
  a: number; treme?: number; resposta?: string; k?: number; pedra?: N; papel?: boolean; papelDy?: number; papelS?: number; papelRot?: number;
  coracao?: N; alcas?: boolean; brilhoPapel?: number; marca?: N;
}> = ({ a, treme = 0, resposta, k = 0, pedra, papel = true, papelDy = 0, papelS = PAPEL_OV.s, papelRot = 0, coracao, alcas = true, brilhoPapel = 0, marca, maoE, maoD, ...p }) => {
  const px = PAPEL_OV.x, py = PAPEL_OV.y + papelDy;
  const hw = 146 * papelS;
  const mE: Pt = maoE ?? (papel ? [px - hw + 6, py + 6] : [-70, -62]);
  const mD: Pt = maoD ?? (papel ? [px + hw - 6, py + 2] : [70, -62]);
  return (
    <g>
      {pedra}
      <Ovelha2 {...p} maoE={mE} maoD={mD}
        objPeito={(
          <g>
            {pedra && alcas && (
              <g fill="none" strokeLinecap="round">
                <path d="M-46 -150 C-58 -128 -66 -104 -64 -78" stroke={L} strokeWidth={13} />
                <path d="M-46 -150 C-58 -128 -66 -104 -64 -78" stroke="#a5835b" strokeWidth={6} />
                <path d="M46 -150 C58 -128 66 -104 64 -78" stroke={L} strokeWidth={13} />
                <path d="M46 -150 C58 -128 66 -104 64 -78" stroke="#a5835b" strokeWidth={6} />
              </g>
            )}
            {coracao}
            {papel && (
              <g transform={`translate(${px} ${py}) rotate(${f1(papelRot)}) scale(${papelS})`}>
                {brilhoPapel > 0 && <ellipse rx={230} ry={190} fill="#fff1b8" opacity={0.6 * brilhoPapel} filter="url(#bri2)" />}
                <PapelLacrado a={a} treme={treme} resposta={resposta} k={k} />
                {marca && <g transform="translate(0 -6)">{marca}</g>}
              </g>
            )}
          </g>
        )} />
    </g>
  );
};

/** pedra MEDO nas costas (posicionada em coordenadas da Ovelha2). dy/rot/dx = queda. */
export const PedraCostas: React.FC<{ s?: number; dx?: number; dy?: number; rot?: number; ss?: [number, number] }> = ({ s = 0.85, dx = 0, dy = 0, rot = 0, ss = [1, 1] }) => (
  <g transform={`translate(${f1(PEDRA_OV.x + dx)} ${f1(PEDRA_OV.y + dy)}) rotate(${f1(rot)}) scale(${f1(ss[0])} ${f1(ss[1])})`}>
    <PedraMedo s={s} />
  </g>
);

/* ================================================================== FARISEU (o mesmo da parte 4: extra4_fariseus) */
/**
 * Fariseu DEITADO de barriga pra cima (visto do pé da cama), dormindo satisfeito — o Fariseu/FARISEU2 da parte 4
 * (túnica branca, manto azul, touca com faixa azul, filactério, barba longa). Origem = meio da borda do cobertor
 * (como a OvelhaDeitada); cabeça ≈ (0,−75). ronco 0..1 = boca aberta (inspira).
 */
export const FariseuDeitado: React.FC<{ id: string; a: number; ronco?: number; s?: number; incl?: number }> = ({ id, a, ronco = 0, s = 1.12, incl = -4 }) => {
  const resp = Math.sin(a * 1.5) * 3;
  const y0 = -75 + 298 * s;
  const cut = `${id}fc`;
  const bo = cl(ronco);
  return (
    <g>
      <clipPath id={cut}><rect x={-320} y={-460} width={640} height={466} /></clipPath>
      <g clipPath={`url(#${cut})`}>
        <g transform={`translate(0 ${f1(y0 - resp * 0.3)}) rotate(${incl} 0 -298) scale(${s})`}>
          <Fariseu id={id} {...FARISEU2} expr="olhos-fechados" franjas={false} maoE={[-60, -120]} maoD={[60, -120]} />
          {/* sorriso satisfeito nos cantos + bochecha corada */}
          <path d="M-34 -281 q-6 -6 -12 -2 M34 -281 q6 -6 12 -2" stroke={L} strokeWidth={2.6} fill="none" strokeLinecap="round" />
          <g opacity={0.5}><ellipse cx={-30} cy={-282} rx={10} ry={6} fill={M.rosa} /><ellipse cx={30} cy={-282} rx={10} ry={6} fill={M.rosa} /></g>
          {/* boca do ronco: abre na inspiração (por cima da barba) */}
          <ellipse cx={0} cy={-264} rx={17} ry={11} fill="#3a2a20" />
          <ellipse cx={0} cy={-262 + 3 * bo} rx={8 + 5 * bo} ry={3 + 11 * bo} fill={M.boca} {...st(3)} />
          {bo > 0.3 && <ellipse cx={0} cy={-258 + 6 * bo} rx={5 * bo} ry={3 * bo} fill="#e98f84" />}
        </g>
      </g>
    </g>
  );
};

/* ================================================================== X CARIMBO */
/** X vermelho que DESCE (antecipação), carimba em `t` e assenta. Centro (x,y), tamanho tam (px). */
export const XCarimbo: React.FC<{ a: number; t: number; x: number; y: number; tam?: number; rot?: number }> = ({ a, t, x, y, tam = 300, rot = -6 }) => {
  if (a < t - 0.2) return null;
  const pre = cl((a - (t - 0.2)) / 0.2);
  const s = a < t ? lerp(2.1, 1.08, pre * pre) : 1 + 0.12 * Math.exp(-(a - t) * 10) * Math.cos((a - t) * 34);
  const sq = a >= t && a < t + 0.1 ? 1 - 0.14 * (1 - (a - t) / 0.1) : 1;
  const op = a < t ? 0.25 + 0.75 * pre : 1;
  const h = tam / 2;
  const traco = (x0: number, y0: number, x1: number, y1: number, k: number) => `M${x0} ${y0} Q${(x0 + x1) / 2 + k} ${(y0 + y1) / 2 - k} ${x1} ${y1}`;
  const d1 = traco(-h, -h, h, h, 10), d2 = traco(h, -h * 0.94, -h * 0.96, h, -8);
  const sw = tam * 0.15;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1(s / sq)} ${f1(s * sq)})`} opacity={op}>
      {a >= t && <g opacity={cl(1 - (a - t) / 0.4)}>
        <circle r={h * (1.1 + 0.9 * cl((a - t) / 0.4))} fill="none" stroke={COR.verm} strokeWidth={10} opacity={0.6} />
      </g>}
      <g fill="none" strokeLinecap="round">
        <path d={d1} stroke={L} strokeWidth={sw + 9} /><path d={d2} stroke={L} strokeWidth={sw + 9} />
        <path d={d1} stroke="#d2402f" strokeWidth={sw} /><path d={d2} stroke="#d2402f" strokeWidth={sw} />
        <path d={traco(-h * 0.8, -h * 0.86, -h * 0.2, -h * 0.22, 3)} stroke="#f07a62" strokeWidth={sw * 0.22} opacity={0.8} />
        <path d={traco(h * 0.78, -h * 0.82, h * 0.3, -h * 0.34, -3)} stroke="#f07a62" strokeWidth={sw * 0.22} opacity={0.8} />
      </g>
    </g>
  );
};

/* ================================================================== RABISCO DE PENSAMENTO */
/** pensamento escuro (bola de rabiscos com carinha de susto). Centro na origem, r ≈ 46. */
export const Rabisco: React.FC<{ a: number; s?: number; cara?: boolean }> = ({ a, s = 1, cara = true }) => (
  <g transform={`scale(${s})`}>
    <circle r={58} fill="#fffaf0" opacity={0.85} />
    <g transform={`rotate(${f1(a * 140)})`}><BolaRabiscos r={46} junta={0.85} a={a * 2} n={6} seed={7} /></g>
    {cara && <g>
      <circle cx={-14} cy={-6} r={7} fill="#fffaf0" {...st(3)} /><circle cx={14} cy={-6} r={7} fill="#fffaf0" {...st(3)} />
      <circle cx={-13} cy={-5} r={3} fill={L} /><circle cx={15} cy={-5} r={3} fill={L} />
      <ellipse cx={0} cy={14} rx={6} ry={7} fill={M.boca} {...st(3)} />
    </g>}
  </g>
);

/* ================================================================== BALÃO DE GRITO "#@!" */
/** balão espetado de grito com "#@!" (centro na origem, ~420×280). k 0..1 = surge; cauda = ponta (local). */
export const BalaoGrito: React.FC<{ a: number; k: number; cauda?: Pt; treme?: number }> = ({ a, k, cauda = [-170, 190], treme = 1 }) => {
  if (k <= 0.01) return null;
  const n = 18, pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const ang = (i / (n * 2)) * Math.PI * 2;
    const r = i % 2 ? 1 : 1.24 + 0.08 * Math.sin(i * 3.1 + a * 12 * treme);
    pts.push(`${f1(Math.cos(ang) * 200 * r)} ${f1(Math.sin(ang) * 130 * r)}`);
  }
  const tx = Math.sin(a * 53) * 5 * treme, ty = Math.cos(a * 47) * 4 * treme;
  const simb = ["#", "@", "!", "!"];
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)}) scale(${f1(0.4 + 0.6 * k)})`} opacity={cl(k * 2)}>
      <path d={`M${-60} 90 L${cauda[0]} ${cauda[1]} L${-10} 110 Z`} fill="#fff4e6" {...st(5)} />
      <path d={`M${pts.join(" L")} Z`} fill="#fff4e6" {...st(5)} />
      <path d={`M${-60} 92 L${-10} 108`} stroke="#fff4e6" strokeWidth={10} />
      {simb.map((c, i) => (
        <text key={i} x={-120 + i * 76} y={42 + (i % 2 ? -10 : 6)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={i < 2 ? 128 : 120}
          fill={i === 1 ? "#2b1d17" : "#c8372d"} transform={`rotate(${(i % 2 ? 8 : -10) + Math.sin(a * 20 + i) * 4 * treme} ${-120 + i * 76} 0)`}>{c}</text>
      ))}
    </g>
  );
};

/* ================================================================== CARTÃO DE RISQUINHOS */
/** cartão de papel com risquinhos de contagem (|||| riscado, de novo…). ts = instante de cada risco. Centro na origem ~420×300. */
export const CartaoMarcas: React.FC<{ a: number; ts: number[]; titulo?: string }> = ({ a, ts, titulo = "DE NOVO…" }) => (
  <g>
    <path d="M-206 -142 L204 -150 L212 146 L-210 150 Z" fill={L} opacity={0.2} transform="translate(10 12)" />
    <path d="M-206 -142 L204 -150 L212 146 L-210 150 Z" fill="#f8efdb" {...st(5)} />
    <rect x={-40} y={-166} width={80} height={30} fill="#efe3b8" opacity={0.9} stroke={L} strokeWidth={2.4} transform="rotate(-4)" />
    <text x={0} y={-84} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={L}>{titulo}</text>
    {ts.map((t, i) => {
      if (a < t) return null;
      const p = cl((a - t) / 0.12);
      const grupo = Math.floor(i / 5), j = i % 5;
      const gx = -150 + grupo * 190;
      if (j === 4) {
        // risco diagonal do grupo
        const x0 = gx - 18, y0 = 70, x1 = gx + 132, y1 = -20;
        return <path key={i} d={`M${x0} ${y0} L${f1(lerp(x0, x1, p))} ${f1(lerp(y0, y1, p))}`} stroke="#c8372d" strokeWidth={11} strokeLinecap="round" />;
      }
      const x = gx + j * 32;
      return <path key={i} d={`M${x} -34 L${f1(x + 2)} ${f1(-34 + 120 * p)}`} stroke={L} strokeWidth={10} strokeLinecap="round" />;
    })}
  </g>
);

/* ================================================================== BOLHA DE PENSAMENTO (prévia dos 3 itens) */
export const BolhaPensa: React.FC<{ k: number; r?: number; cauda?: Pt; children?: N }> = ({ k, r = 86, cauda = [70, 110], children }) => {
  const kk = cl(k);
  if (kk <= 0.01) return null;
  return (
    <g transform={`scale(${f1(kk)})`}>
      {[0.55, 0.8].map((u, i) => <circle key={i} cx={cauda[0] * u} cy={cauda[1] * u + r * 0.5 * u} r={[14, 9][i]} fill="#fffaf0" {...st(4)} />)}
      <circle r={r} fill="#fffaf0" {...st(5)} />
      {children}
    </g>
  );
};
/** gotinha de lágrima (ícone) */
export const Gota: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <path transform={`scale(${s})`} d="M0 -34 C10 -18 22 -4 22 10 C22 24 12 32 0 32 C-12 32 -22 24 -22 10 C-22 -4 -10 -18 0 -34 Z" fill="#9fcfe6" {...st(4)} />
);

/* ================================================================== CORAÇÃO DE PEDRA + LINHA DE BATIMENTO */
/**
 * Linha de batimento (monitor) que corre da esquerda pra direita. w × h, origem = meio da esquerda.
 * bpm 0 = linha reta (parado). batidaEm: (a) => 0..1 da batida pra sincronizar o pico.
 */
export const LinhaECG: React.FC<{ a: number; w: number; bpm: number; cor?: string; amp?: number; sw?: number }> = ({ a, w, bpm, cor = "#c8372d", amp = 70, sw = 7 }) => {
  const n = 120, per = bpm > 0 ? 60 / bpm : 0, vel = 520; // px/s
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * w;
    let y = 0;
    if (per) {
      const tt = a - (w - x) / vel; // tempo em que esse ponto foi "escrito"
      const ph = ((tt % per) + per) % per / per;
      const z = ph * 10;
      y = z < 0.6 ? -0.15 * Math.sin(z / 0.6 * Math.PI) : z < 0.9 ? 0.25 * ((z - 0.6) / 0.3) : z < 1.25 ? 0.25 - 1.25 * ((z - 0.9) / 0.35) : z < 1.6 ? -1 + 1.3 * ((z - 1.25) / 0.35) : z < 1.9 ? 0.3 - 0.3 * ((z - 1.6) / 0.3) : z < 2.8 ? -0.18 * Math.sin(((z - 1.9) / 0.9) * Math.PI) : 0;
    }
    pts.push(`${f1(x)} ${f1(y * amp)}`);
  }
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${pts.join(" L")}`} stroke={L} strokeWidth={sw + 5} opacity={0.6} />
      <path d={`M${pts.join(" L")}`} stroke={cor} strokeWidth={sw} />
      {per > 0 && <circle cx={w} cy={0} r={sw * 1.2} fill={cor} />}
    </g>
  );
};

/* ================================================================== CONFETE DOURADO */
/** explosão de confete (papelzinhos dourados/creme que giram e caem). t = estouro. */
export const Confete: React.FC<{ a: number; t: number; x: number; y: number; n?: number; forca?: number; seed?: number }> = ({ a, t, x, y, n = 36, forca = 1, seed = 2 }) => {
  if (a < t) return null;
  const d = a - t;
  if (d > 2.6) return null;
  const cores = ["#e9b949", "#f6d77a", "#c99a2e", "#fff3c4", "#e98b5a", "#f6edd8"];
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const ang = -Math.PI / 2 + (rnd(i, seed) - 0.5) * Math.PI * 1.7;
        const v = (520 + rnd(i + 9, seed) * 780) * forca;
        const vx = Math.cos(ang) * v, vy = Math.sin(ang) * v;
        const drag = 1 - Math.exp(-d * 2.4);
        const px = x + (vx / 2.4) * drag + Math.sin(d * 5 + i) * 18 * d;
        const py = y + (vy / 2.4) * drag + 260 * d * d;
        const rot = d * (300 + rnd(i + 3, seed) * 500) * (i % 2 ? 1 : -1);
        const flip = Math.cos(d * (8 + rnd(i + 5, seed) * 8));
        const op = cl((2.6 - d) / 0.6);
        const w = 14 + rnd(i + 7, seed) * 14, h = 8 + rnd(i + 11, seed) * 8;
        return (
          <g key={i} transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)}) scale(${f1(flip)} 1)`} opacity={op}>
            {i % 5 === 0
              ? <path d="M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12 Z" fill={cores[i % cores.length]} stroke={L} strokeWidth={2} />
              : <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={cores[i % cores.length]} stroke={L} strokeWidth={2} />}
          </g>
        );
      })}
    </g>
  );
};

/* ================================================================== ONDAS SUAVES (a voz do Espírito no ouvido) */
/** ondas douradas suaves indo de (x0,y0) até (x1,y1). k 0..1 = intensidade. */
export const OndasOuvido: React.FC<{ a: number; de: Pt; ate: Pt; k: number }> = ({ a, de, ate, k }) => {
  if (k <= 0.01) return null;
  const ang = Math.atan2(ate[1] - de[1], ate[0] - de[0]) * 180 / Math.PI;
  const dist = Math.hypot(ate[0] - de[0], ate[1] - de[1]);
  return (
    <g transform={`translate(${f1(de[0])} ${f1(de[1])}) rotate(${f1(ang)})`} opacity={k}>
      {[0, 1, 2, 3].map((i) => {
        const ph = (a * 0.9 + i / 4) % 1;
        const x = ph * dist, r = 26 + 26 * Math.sin(ph * Math.PI);
        return (
          <path key={i} d={`M${f1(x)} ${f1(-r)} Q${f1(x + r * 0.55)} 0 ${f1(x)} ${f1(r)}`} stroke="#f2c14e" strokeWidth={7} fill="none" strokeLinecap="round"
            opacity={f1(Math.sin(ph * Math.PI))} />
        );
      })}
    </g>
  );
};

/* ================================================================== A JANELA DE QUEM VIVE COM MEDO CALADO */
/** coordenadas da JanelaSozinho */
export const JS = { jan: { x: 1010, y: 372, w: 520, h: 420 }, pessoa: [1270, 742] as Pt, alvo: [1286, 600] as Pt } as const;
/**
 * Fachada de casa à noite (céu, lua, estrelas, telhado, parede), uma janela grande aberta; lá dentro alguém sozinho,
 * sentado na beira da cama, cabeça baixa, abraçando o próprio corpo. luz 0..1 = a janela acende quente.
 * olha 0..1 = a pessoa levanta a cabeça. a = tempo.
 */
export const JanelaSozinho: React.FC<{ a: number; luz: number; olha: number; id: string; aviao?: N }> = ({ a, luz, olha, id, aviao }) => {
  const J = JS.jan;
  const quente = cl(luz);
  const fundoQuarto = mixCor("#2c3560", "#f0b860", quente);
  const parede2 = mixCor("#38416e", "#f6cf86", quente);
  const resp = Math.sin(a * 2) * 2;
  const exprP: Pessoa2Props["expr"] = olha > 0.75 ? "sorri" : olha > 0.25 ? "espanto" : "triste";
  return (
    <g>
      <defs>
        <linearGradient id={`${id}ceu`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2347" /><stop offset="1" stopColor="#3c4a86" />
        </linearGradient>
        <radialGradient id={`${id}lz`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.9} /><stop offset="1" stopColor="#ffb54a" stopOpacity={0} />
        </radialGradient>
        <clipPath id={`${id}jc`}><rect x={J.x} y={J.y} width={J.w} height={J.h} /></clipPath>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#${id}ceu)`} />
      <g filter="url(#t2)"><Estrelas2 n={46} seed={9} y1={420} /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 120 + rnd(i, 4) * 700, y = 70 + rnd(i, 6) * 240, k = 0.4 + 0.6 * Math.abs(Math.sin(a * 2.2 + i));
        return <path key={i} d={`M${x} ${y - 12 * k} L${x + 3} ${y - 3} L${x + 12 * k} ${y} L${x + 3} ${y + 3} L${x} ${y + 12 * k} L${x - 3} ${y + 3} L${x - 12 * k} ${y} L${x - 3} ${y - 3} Z`} fill="#fdf3cf" />;
      })}
      <g filter="url(#t2)"><Lua2 x={330} y={250} r={92} /></g>
      {/* casa vizinha (longe) */}
      <g filter="url(#t2)">
        <path d="M-40 640 L380 640 L380 1120 L-40 1120 Z" fill="#2f3866" stroke="#151a33" strokeWidth={4} />
        <path d="M-60 650 L170 500 L400 650 Z" fill="#4a3a4a" stroke="#151a33" strokeWidth={4} strokeLinejoin="round" />
        <rect x={90} y={740} width={120} height={130} fill="#1d2244" stroke="#151a33" strokeWidth={4} />
        <path d="M150 740 L150 870 M90 805 L210 805" stroke="#151a33" strokeWidth={4} />
      </g>
      {/* fachada principal */}
      <g filter="url(#t2)">
        <path d="M720 300 L1820 300 L1820 1120 L720 1120 Z" fill="#46508a" {...st(5)} />
        <path d="M680 320 L1270 130 L1860 320 Z" fill="#6b4a52" {...st(5)} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${760 + i * 40} ${308 - i * 46} L${1780 - i * 40} ${308 - i * 46}`} stroke="#4f343c" strokeWidth={4} opacity={0.7} />)}
        {/* reboco */}
        <Fio d="M780 420 q30 -10 60 0 M1620 520 q30 -8 60 2 M800 900 q40 -10 80 0 M1640 880 q30 -6 60 2" sw={3} op={0.35} cor="#1e2448" />
      </g>
      {/* luz que derrama da janela na parede */}
      {quente > 0 && <ellipse cx={J.x + J.w / 2} cy={J.y + J.h / 2} rx={J.w * (0.9 + 0.3 * quente)} ry={J.h * (0.9 + 0.3 * quente)} fill={`url(#${id}lz)`} opacity={0.75 * quente} />}
      {/* interior */}
      <g clipPath={`url(#${id}jc)`}>
        <rect x={J.x} y={J.y} width={J.w} height={J.h} fill={fundoQuarto} />
        <rect x={J.x} y={J.y} width={J.w} height={J.h * 0.62} fill={parede2} opacity={0.85} />
        {/* quadrinho e prateleira */}
        <rect x={J.x + 60} y={J.y + 60} width={110} height={80} fill={mixCor("#4b5584", "#f3dca0", quente)} stroke="#1e2448" strokeWidth={3} />
        {/* cama (borda) */}
        <g filter="url(#t2)">
          <rect x={J.x + 60} y={JS.pessoa[1] - 70} width={J.w - 40} height={150} rx={14} fill={mixCor("#3a4a86", "#e9a95a", quente)} {...st(4)} />
          <path d={`M${J.x + 60} ${JS.pessoa[1] - 70} L${J.x + J.w + 20} ${JS.pessoa[1] - 70}`} stroke={mixCor("#5767a6", "#f6cf86", quente)} strokeWidth={10} />
        </g>
        {/* a pessoa sozinha */}
        <g transform={`translate(${JS.pessoa[0]} ${f1(JS.pessoa[1] + resp)}) scale(1.05)`} filter="url(#t2)">
          <g opacity={1}>
            <PessoaSentada id={`${id}p`} assento="nenhum" tunica="#d9cdb6" faixa="#7a5c44" pele={PELE.morena} cabelo="#3a2a20" cabeloTipo="curto" barba="nenhuma"
              expr={exprP} incl={lerp(14, 0, olha)} vira={lerp(-0.2, -0.45, olha)} maoE={[-34, -150]} maoD={[34, -150]} />
          </g>
        </g>
        {/* sombra azul de noite sobre o quarto (some quando acende) */}
        <rect x={J.x} y={J.y} width={J.w} height={J.h} fill="#20285a" opacity={0.45 * (1 - quente)} style={{ mixBlendMode: "multiply" }} />
        {quente > 0 && <ellipse cx={JS.alvo[0]} cy={JS.alvo[1] + 80} rx={260 * (0.6 + quente)} ry={220 * (0.6 + quente)} fill={`url(#${id}lz)`} opacity={0.8 * quente} />}
        {aviao}
      </g>
      {/* moldura da janela + venezianas abertas */}
      <g filter="url(#t2)">
        <path d={`M${J.x - 26} ${J.y - 26} L${J.x + J.w + 26} ${J.y - 26} L${J.x + J.w + 26} ${J.y + J.h + 10} L${J.x - 26} ${J.y + J.h + 10} Z M${J.x} ${J.y} L${J.x} ${J.y + J.h} L${J.x + J.w} ${J.y + J.h} L${J.x + J.w} ${J.y} Z`}
          fill="#a37450" fillRule="evenodd" {...st(5)} />
        <path d={`M${J.x - 50} ${J.y + J.h + 6} L${J.x + J.w + 50} ${J.y + J.h + 6} L${J.x + J.w + 40} ${J.y + J.h + 40} L${J.x - 40} ${J.y + J.h + 40} Z`} fill="#8a5631" {...st(5)} />
        {[-1, 1].map((l) => {
          const x0 = l < 0 ? J.x - 26 : J.x + J.w + 26, w = 150 * l;
          return (
            <g key={l}>
              <path d={`M${x0} ${J.y - 20} L${x0 - w} ${J.y - 4} L${x0 - w} ${J.y + J.h - 4} L${x0} ${J.y + J.h + 6} Z`} fill="#5f7d6a" {...st(5)} />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${x0 - w * 0.12} ${J.y + 40 + i * 58} L${x0 - w * 0.88} ${J.y + 48 + i * 58}`} stroke="#3f5a4b" strokeWidth={5} />)}
            </g>
          );
        })}
        {/* vaso na janela */}
        <path d={`M${J.x + J.w - 120} ${J.y + J.h + 6} L${J.x + J.w - 112} ${J.y + J.h - 44} L${J.x + J.w - 62} ${J.y + J.h - 44} L${J.x + J.w - 54} ${J.y + J.h + 6} Z`} fill="#c06a43" {...st(4)} />
        <path d={`M${J.x + J.w - 88} ${J.y + J.h - 44} C${J.x + J.w - 110} ${J.y + J.h - 90} ${J.x + J.w - 130} ${J.y + J.h - 96} ${J.x + J.w - 120} ${J.y + J.h - 120} M${J.x + J.w - 86} ${J.y + J.h - 44} C${J.x + J.w - 70} ${J.y + J.h - 96} ${J.x + J.w - 50} ${J.y + J.h - 100} ${J.x + J.w - 56} ${J.y + J.h - 126}`}
          stroke="#5c8a4e" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

export { mixCor as mixCor5, rnd as rnd5 };

/* ================================================================== MARCA "NÃO" DOURADA (a resposta, legível) */
/** marca de carimbo "NÃO" dourada com contorno (lê sobre o papel creme). Centro na origem, ≈ 320×160. k = pop; brilho = aura. */
export const MarcaNao: React.FC<{ k: number; brilho?: number; texto?: string }> = ({ k, brilho = 0, texto = "NÃO" }) => {
  if (k <= 0) return null;
  const s = 1 + 0.4 * (1 - Math.min(1, k));
  const w = 320, h = 160;
  const ret = `M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 6} L${w / 2 + 6} ${h / 2} L${-w / 2 - 6} ${h / 2 + 6} Z`;
  return (
    <g transform={`rotate(-9) scale(${f1(s)})`}>
      {brilho > 0 && <ellipse rx={260} ry={160} fill="#fff1b8" opacity={0.75 * brilho} filter="url(#bri2)" />}
      <path d={ret} fill="#fff6d8" opacity={0.55} />
      <path d={ret} fill="none" stroke={L} strokeWidth={18} strokeLinejoin="round" />
      <path d={ret} fill="none" stroke="#e5b043" strokeWidth={10} strokeLinejoin="round" />
      <path d={`M${-w / 2 + 20} ${-h / 2 + 18} L${w / 2 - 20} ${-h / 2 + 14} L${w / 2 - 14} ${h / 2 - 18} L${-w / 2 + 14} ${h / 2 - 14} Z`} fill="none" stroke="#c99a2e" strokeWidth={4} />
      <text x={0} y={42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={122} fill="#e8b445" stroke={L} strokeWidth={7} paintOrder="stroke" strokeLinejoin="round" letterSpacing={6}>{texto}</text>
      <path d={`M${-w * 0.28} ${-h * 0.18} l${w * 0.07} -3 M${w * 0.1} ${h * 0.22} l${w * 0.09} -2`} stroke="#fff6d8" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};
/** plaquinha "NÃO" na frente da base do carimbo dourado (coordenadas do CarimboMao; a borracha fica sem letra visível) */
export const PlaquinhaCarimbo: React.FC<{ texto?: string }> = ({ texto = "NÃO" }) => (
  <g>
    <rect x={-74} y={-112} width={148} height={56} rx={8} fill="#fff4d6" {...st(4)} />
    <text x={0} y={-68} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill="#b8432e" letterSpacing={3}>{texto}</text>
  </g>
);
