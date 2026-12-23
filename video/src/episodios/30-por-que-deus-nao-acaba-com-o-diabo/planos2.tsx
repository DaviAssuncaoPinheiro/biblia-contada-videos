// Ep. 30 — PARTE 2: item 1, DATA MARCADA (I1–I1g). Calendário, os gerasenos, "antes do tempo?!", os porcos, a chave, e a casa de hoje. Tudo de dia.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC, Pergaminho2 } from "../../estilo/v2/ovelha2";
import { Barco2, Ceu2, Nuvem2, Sol2 } from "../../estilo/v2/cenario2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Ampulheta } from "../06-miguel-vs-diabo/elenco";
import { Porco } from "../24-ajudar-todo-mundo/kit";
import { ChaveOuro } from "../26-como-e-o-inferno/kit26";
import { Praia27 } from "../27-nao-vai-existir-no-ceu/kit27";
import { D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Bia, Calendario30, Campo27, Diabo26, FundoRaios, GERA1, GERA2, J27, JESUS2, MaoDeus30, Ref26, Sofa29 } from "./kit30";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  data: w("I1", "data"), marc: w("I1", "marcada"),
  desc: w("I1b", "desceu"), e: w("I1b", "e"), vier: w("I1b", "vieram"), dele: w("I1b", "dele"), dem: w("I1b", "demônios"), grit: w("I1b", "gritaram"),
  voce: w("I1c", "Você"), acab: w("I1c", "acabar"), antes: w("I1c", "antes"), tempo: w("I1c", "tempo"), mat: w("I1c", "Mateus"),
  rep: w("I1d", "Repara"), perg: w("I1d", "perguntaram"), perder: w("I1d", "perder"), eles2: w("I1d", "Eles", 2), hora: w("I1d", "hora"),
  lic: w("I1e", "licença"), entrar: w("I1e", "entrar"), porcos: w("I1e", "porcos"), lic2: w("I1e", "Licença", 2), jesus: w("I1e", "Jesus"), falou: w("I1e", "falou"), so: w("I1e", "só"), vao: w("I1e", "vão"),
  solto: w("I1f", "solto"), porq: w("I1f", "porque"), chave: w("I1f", "chave"), ele: w("I1f", "Ele"), cont: w("I1f", "contando"), os: w("I1f", "os"), dias: w("I1f", "dias"), apo: w("I1f", "Apocalipse"), sabe: w("I1f", "sabe"), curto: w("I1f", "curto"),
  entao: w("I1g", "Então"), fizer: w("I1g", "fizer"), bar: w("I1g", "barulho"), casa: w("I1g", "casa"), lembra: w("I1g", "lembra"), quem: w("I1g", "quem"), pressa: w("I1g", "pressa"), eh: w("I1g", "é"), nao: w("I1g", "Não"), voce2: w("I1g", "você"),
};
const C = {
  b1: D(T.I1b - 0.1), b2: D(M.e - 0.05), b3: D(T.I1b + (w("I1b", "E", 2) - T.I1b) - 0.06), c1: D(T.I1c - 0.08), c2: D(M.mat - 0.1),
  d1: D(T.I1d - 0.06), d2: D(M.eles2 - 0.08), e1: D(T.I1e - 0.06), e2: D(M.entrar - 0.06), e3: D(M.jesus - 0.14),
  f1: D(w("I1f", "não") - 0.06), f2: D(M.ele - 0.08), f3: D(M.apo - 0.08), g1: D(T.I1g - 0.06), g2: D(M.lembra - 0.08), g3: D(M.eh - 0.08),
};
const PUF = D(M.vao + 0.02);

// ---------------------------------------------------------------- peças da parte
const Parede: React.FC<{ cor?: string; risco?: string; chao?: number }> = ({ cor = "#fbe6b8", risco = "#f3d596", chao = 900 }) => <g>
  <rect x={-200} y={-200} width={2400} height={1500} fill={cor} />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} ${chao}`} stroke={risco} strokeWidth={34} />)}
  <rect x={-200} y={chao} width={2400} height={500} fill="#d9a566" /><path d={`M-200 ${chao} L2200 ${chao} M-200 ${chao + 80} L2200 ${chao + 80}`} stroke={L} strokeWidth={5} opacity={0.55} />
</g>;
const Janela: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => <g transform={`translate(${x} ${y})`}>
  <rect x={-150} y={-170} width={300} height={340} fill="#a9d6ea" {...J27} strokeWidth={12} /><circle cx={60} cy={-80} r={48} fill="#fbe2a0" stroke={L} strokeWidth={4} />
  <g transform={`translate(${-60 + 14 * s_(a * 0.7)} -20)`}><path d="M-52 20 Q-56 -12 -22 -10 Q-10 -40 22 -22 Q58 -24 52 20 Z" fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" /></g>
  <path d="M-150 100 Q-60 50 20 100 Q90 60 150 90 L150 170 L-150 170 Z" fill="#a9c77f" stroke={L} strokeWidth={4} /><path d="M0 -170 L0 170 M-150 0 L150 0" stroke={L} strokeWidth={8} /><rect x={-176} y={170} width={352} height={28} fill="#c98f5a" {...J27} />
</g>;
/** vaso de barro com planta (canto de sala) */
const Vaso: React.FC<{ x: number; y: number; a: number; s?: number }> = ({ x, y, a, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {[-40, -12, 16, 44].map((g, i) => <path key={i} transform={`translate(0 -120) rotate(${g + 4 * s_(a * 2 + i)})`} d="M0 0 C-34 -50 -30 -110 0 -140 C30 -110 34 -50 0 0 Z" fill={i % 2 ? "#7ba35a" : "#94bb6c"} {...J27} />)}
  <path d="M-72 -130 L72 -130 L52 0 L-52 0 Z" fill="#c8704a" {...J27} strokeWidth={6} /><path d="M-82 -130 L82 -130 L80 -104 L-80 -104 Z" fill="#dc8a62" {...J27} />
</g>;
/** pincel atômico vermelho: da mão (x0,y0) até a ponta (x1,y1) */
const Marcador: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => {
  const d = `M${x0 - (x1 - x0) * 0.25} ${y0 - (y1 - y0) * 0.25} L${x1 - (x1 - x0) * 0.18} ${y1 - (y1 - y0) * 0.18}`;
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={34} /><path d={d} stroke="#d8392b" strokeWidth={24} /><path d={`M${x1 - (x1 - x0) * 0.18} ${y1 - (y1 - y0) * 0.18} L${x1} ${y1}`} stroke={L} strokeWidth={14} /></g>;
};
/** garrinha do diabinho agarrada no ombro (por cima da roupa) */
const Garra: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-22, 0, 22].map((d) => <path key={d} d={`M0 0 q${d * 0.6 + 14} 4 ${d * 0.5 + 24} ${26 + d * 0.2}`} stroke={L} strokeWidth={17} fill="none" strokeLinecap="round" />)}{[-22, 0, 22].map((d) => <path key={d} d={`M0 0 q${d * 0.6 + 14} 4 ${d * 0.5 + 24} ${26 + d * 0.2}`} stroke="#6a5278" strokeWidth={9} fill="none" strokeLinecap="round" />)}<circle r={18} fill="#6a5278" stroke={L} strokeWidth={4} /></g>;
/** senha numerada */
const Senha: React.FC<{ n: number }> = ({ n }) => <g><path d="M-52 -66 L52 -66 L52 56 L34 44 L17 56 L0 44 L-17 56 L-34 44 L-52 56 Z" fill="#fffaf0" {...J27} strokeWidth={5} /><text y={24} fontFamily={FONTE.titulo} fontSize={86} fill="#c8392b" textAnchor="middle">{n}</text></g>;
/** formulário "LICENÇA": campos, desenho de porco e linha de assinatura */
const Formulario: React.FC<{ a: number }> = ({ a }) => <g>
  <path d="M-230 -290 L226 -298 L234 288 L-224 296 Z" fill="#fffaf0" {...J27} strokeWidth={7} /><rect x={-60} y={-320} width={120} height={52} rx={12} fill="#b9793f" {...J27} strokeWidth={5} />
  <text y={-160} fontFamily={FONTE.titulo} fontSize={116} fill="#c8392b" textAnchor="middle">LICENÇA</text><path d="M-190 -130 L190 -134" stroke={L} strokeWidth={5} />
  <g transform="translate(14 60) scale(1.15)"><Porco a={a} /></g>
  <path d="M-180 130 L180 126 M-180 180 L120 176" stroke={L} strokeWidth={6} opacity={0.4} strokeLinecap="round" /><path d="M-180 250 L180 246" stroke={L} strokeWidth={5} /><path d={`M-150 236 q20 -34 34 0 t34 -6 t40 4 t44 -10`} stroke="#4a5f9a" strokeWidth={6} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${k01(a, C.e2 + 0.2, M.lic2)} 2`} />
</g>;
const Puf: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => { const k = k01(a, PUF, PUF + 0.75); if (a < PUF || k >= 1) return null; const r = lerp(70, 150, Easing.out(Easing.quad)(k)); return <g opacity={1 - k * k}><g fill={L} stroke={L} strokeWidth={10}>{Array.from({ length: 7 }, (_, i) => { const g = (i / 7) * 6.28; return <circle key={i} cx={x + Math.cos(g) * r} cy={y + Math.sin(g) * r * 0.7} r={r * 0.55} />; })}</g><g fill="#efe4fa">{Array.from({ length: 7 }, (_, i) => { const g = (i / 7) * 6.28; return <circle key={i} cx={x + Math.cos(g) * r} cy={y + Math.sin(g) * r * 0.7} r={r * 0.55} />; })}<circle cx={x} cy={y} r={r} /></g></g>; };
/** panela com tampa (batucada). centro na origem */
const Panela: React.FC = () => <g><path d="M-92 -30 L92 -30 L80 70 Q0 96 -80 70 Z" fill="#b9c3c9" {...J27} strokeWidth={7} /><ellipse cy={-30} rx={94} ry={20} fill="#dfe5e8" {...J27} strokeWidth={6} /><path d="M92 -8 L186 -22 L188 4 L90 18 Z" fill="#8a5631" {...J27} strokeWidth={6} /><path d="M-58 6 q-4 30 12 44" stroke="#fffaf0" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
const Colher: React.FC = () => <g><path d="M0 0 L0 -150" stroke={L} strokeWidth={26} strokeLinecap="round" /><path d="M0 0 L0 -150" stroke="#c98f5a" strokeWidth={14} strokeLinecap="round" /><ellipse cy={-182} rx={38} ry={50} fill="#d9a566" {...J27} strokeWidth={6} /></g>;
const Caneca: React.FC<{ a: number }> = ({ a }) => <g>{[-14, 14].map((x, i) => <path key={x} d={`M${x} -46 q${-14 + 6 * s_(a * 3 + i)} -20 0 -38 q${14 + 6 * s_(a * 3 + i)} -18 0 -36`} stroke="#fffaf0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9} />)}<path d="M28 -20 q34 0 28 26 q-6 20 -32 14" fill="none" stroke={L} strokeWidth={17} /><path d="M28 -20 q34 0 28 26 q-6 20 -32 14" fill="none" stroke="#e2705a" strokeWidth={8} /><path d="M-34 -38 L34 -38 L28 36 Q0 46 -28 36 Z" fill="#e2705a" {...J27} strokeWidth={5} /><ellipse cy={-38} rx={34} ry={8} fill="#8a5631" stroke={L} strokeWidth={4} /></g>;

// ---------------------------------------------------------------- A — já tem data
const cenaA = (a: number) => {
  const q = suave(a, M.data - 0.3, M.marc), medo = a > M.marc - 0.05, esp = salta(a, INI.i1 + 0.25, 0.5, 1.4), risc = lerp(14.6, 16, k01(a, M.data - 0.3, M.data + 0.15));
  const hx = 770 + 34 * s_(Math.min(q, 1) * 3.14) * (a < M.data + 0.15 ? s_(a * 22) : 0), hy = 790 + (a < M.data + 0.15 ? 16 * s_(a * 26) : 0);
  return <V>
    <Parede />
    <Janela x={230} y={500} a={a} /><Vaso x={1810} y={940} a={a} s={1.3} />
    <g filter="url(#t2)">
      <path d="M1040 120 L900 300 M1040 120 L1180 300" stroke={L} strokeWidth={8} /><circle cx={1040} cy={120} r={16} fill="#c3ced3" {...J27} />
      <Diabo26 x={lerp(1270, 1520, esp)} y={1120} s={2.05} ss={amassa(a, [M.marc + 0.12], 0.14, 0.4)} rot={lerp(0, -7, esp)} expr={medo ? "medo" : "sonso"} olho={[-17, medo ? -2 : 3]} maoE={[-118, -170]} maoD={medo ? [60, -100] : [120, -80]} garraE fase={a * (medo ? 13 : 5)} suor={medo} />
      <g transform="translate(1040 620)"><Calendario30 riscados={risc} a={a} s={1.3} /></g>
      <Ov id="p2a" a={a} k={1} x={500} y={1240} s={2.6} expr={a > M.marc ? "ri" : "firme"} vira={0.55} olho={[20, -10]} maoE={[-58, -96]} maoD={[(hx - 500) / 2.6, (hy - 1240) / 2.6]} />
      <Marcador x0={hx} y0={hy} x1={hx + 66} y1={hy - 16} />
    </g>
    {medo && <g transform={`translate(1575 ${lerp(720, 850, k01(a, M.marc + 0.1, M.marc + 0.6))})`} opacity={1 - k01(a, M.marc + 0.5, M.marc + 0.7)}><circle r={24} fill="#8d739b" stroke={L} strokeWidth={5} /></g>}
  </V>;
};
// ---------------------------------------------------------------- B1 — Jesus desce do barco
const cenaB1 = (a: number) => {
  const q = suave(a, M.desc - 0.15, M.desc + 0.55), qo = suave(a, M.desc + 0.1, M.desc + 0.75), arco = 4 * q * (1 - q), bx = 1480, by = 850 + 5 * s_(a * 2.4);
  const jx = lerp(bx, 1180, q), jy = lerp(by, 1120, q) - 230 * arco, fora = q > 0.42, ofora = qo > 0.42;
  return <V>
    <Praia27 id="p2b" a={a} />
    <g filter="url(#t2)">
      <g transform={`rotate(${1.6 * s_(a * 2)} ${bx} ${by})`}><Barco2 x={bx} y={by} s={2.3}>
        {!fora && <Ps id="p2bj" {...JESUS2} a={a} x={20} y={0} s={0.83} expr="sorri" vira={-0.4} />}
        {!ofora && <Ov id="p2bo0" a={a} k={1} x={-112} y={10} s={0.72} expr="feliz" vira={-0.4} />}
      </Barco2></g>
      {fora && <Ps id="p2bj2" {...JESUS2} a={a} x={jx} y={jy} s={2.0} ss={amassa(a, [M.desc + 0.55], 0.1, 0.35)} expr={q > 0.95 ? "calmo" : "sorri"} vira={-0.5} olho={[-12, 0]} maoE={q < 0.95 ? [-120, -210] : [-70, -130]} maoD={q < 0.95 ? [120, -210] : [66, -128]} />}
      {ofora && <Ov id="p2bo" a={a} k={1} x={lerp(1230, 560, qo)} y={lerp(860, 1150, qo) - 260 * 4 * qo * (1 - qo)} s={lerp(1.4, 2.3, qo)} ss={amassa(a, [M.desc + 0.75], 0.16, 0.4)} expr={qo > 0.95 ? "feliz" : "ri"} vira={qo > 0.95 ? 0.6 : -0.4} olho={qo > 0.95 ? [20, -8] : [-10, 0]} maoE={qo < 0.95 ? [-112, -180] : [-70, -70]} maoD={qo < 0.95 ? [112, -180] : [80, -150 + 14 * s_(a * 9)]} />}
    </g>
    <Poeira a={a} de={M.desc + 0.55} x={1180} y={1070} s={1.4} />
  </V>;
};
// ---------------------------------------------------------------- B2 — os dois homens vêm, cheios de diabinhos nas costas
const Atormentado: React.FC<{ n: 1 | 2; a: number; x: number; y: number; s: number; grita?: boolean; anda?: number; pop?: number }> = ({ n, a, x, y, s, grita, anda = 0, pop = 0 }) => {
  const f = n * 1.9, bob = anda * 14 * abs(s_(a * 7 + f)), k = s / 2.1, ds = (grita ? 1.22 : 0.85) * (s / (grita ? 2.8 : 2.1));
  const dx = x - (grita ? 160 : 140) * k, dy = y - (grita ? 260 : 222) * s - 6 * s_(a * 6 + f) - bob - pop;
  return <g>
    <Diabo26 x={dx} y={dy} s={ds} rot={-9 + 4 * s_(a * 5 + f)} expr={grita ? "grita" : n === 1 ? "ri" : "sonso"} olho={[12, 0]} maoE={grita ? [-150, -250 + 24 * s_(a * 15 + f)] : [-130, -90 + 20 * s_(a * 8 + f)]} maoD={grita ? [130, -250 + 24 * s_(a * 15 + f + 2)] : [90, -150]} fase={a * 10 + f} />
    <Ps id={`p2g${n}`} {...(n === 1 ? GERA1 : GERA2)} a={a} k={n + 2} x={x} y={y - bob} s={s} rot={3 * s_(a * 3.5 + f)} incl={grita ? -6 : 9} expr={grita ? "clama" : "triste"} boca={grita ? abs(s_(a * 13 + f)) : undefined} vira={0.6} olho={[14, grita ? 0 : 6]} maoE={grita ? [-112, -268] : [-34, -130]} maoD={grita ? [112, -268] : [86, -104 + 10 * s_(a * 7 + f)]} />
    <Garra x={x - 50 * s} y={y - 226 * s - bob} s={s * 0.42} />
  </g>;
};
const cenaB2 = (a: number) => {
  const q = k01(a, C.b2 - 0.1, M.dele + 0.3), anda = 1 - k01(a, M.dele + 0.1, M.dele + 0.4);
  return <V>
    <Praia27 id="p2c" a={a} />
    <g filter="url(#t2)">
      <Barco2 x={1900} y={850} s={1.6} />
      <Atormentado n={1} a={a} x={lerp(100, 450, q)} y={1140} s={2.1} anda={anda} />
      <Atormentado n={2} a={a} x={lerp(420, 850, q)} y={1160} s={2.1} anda={anda} />
      <Ps id="p2cj" {...JESUS2} a={a} x={1620} y={1140} s={2.15} expr="calmo" vira={-0.6} olho={[-18, 0]} maoE={[-96, -150]} maoD={[62, -128]} />
      <Ov id="p2co" a={a} k={1} x={1270} y={1200} s={1.75} expr={q < 0.7 ? "medo" : "firme"} vira={-0.7} olho={[-22, -8]} incl={-6} maoE={[-96, -150]} maoD={[50, -96]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- B3 — os demônios gritam
const cenaB3 = (a: number) => {
  const p = salta(a, M.grit - 0.2, 0.3, 2), sus = a > M.grit - 0.1;
  return <V>
    <Praia27 id="p2d" a={a} />
    <g filter="url(#t2)">
      <Atormentado n={1} a={a} x={610} y={1420} s={2.8} grita={sus} pop={50 * p} />
      <Atormentado n={2} a={a} x={1150} y={1420} s={2.8} grita={sus} pop={50 * p} />
      <Ps id="p2dj" {...JESUS2} a={a} x={1690} y={1380} s={2.6} expr="firme" vira={-0.6} olho={[-18, 0]} />
      <Ov id="p2do" a={a} k={1} x={200} y={1190} s={1.75} expr={sus ? "surpresa" : "medo"} vira={0.7} olho={[22, -10]} pulo={sus ? 40 * abs(s_((a - M.grit) * 7)) * (1 - k01(a, M.grit, M.grit + 0.7)) : 0} maoE={sus ? [-80, -200] : [-60, -96]} maoD={sus ? [86, -200] : [60, -96]} />
    </g>
    {sus && [0, 1, 2].map((i) => <g key={i} opacity={0.55 + 0.45 * abs(s_(a * 11 + i))} stroke={L} strokeWidth={10} strokeLinecap="round" fill="none"><path d={`M${700 + i * 230} ${250 - (i % 2) * 40} l${-20 + i * 20} -70`} /></g>)}
  </V>;
};
// ---------------------------------------------------------------- C1 — "antes do tempo?!" (close, apontando pro pulso)
const Relogio: React.FC<{ a: number }> = ({ a }) => <g><circle r={70} fill="#e9d9b5" {...J27} strokeWidth={8} /><circle r={52} fill="none" stroke={L} strokeWidth={3} opacity={0.4} />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -62 L0 -50" stroke={L} strokeWidth={5} transform={`rotate(${i * 45})`} />)}<g transform={`rotate(${120 + 6 * s_(a * 3)})`}><path d="M-9 0 L0 -58 L9 0 Z" fill="#8a7a9c" opacity={0.65} /></g><path d="M-12 4 L4 -40 L12 4 Z" fill="#f2b632" {...J27} strokeWidth={5} /></g>;
const cenaC1 = (a: number) => {
  const e = salta(a, M.voce - 0.1, 0.3), t = a > M.antes - 0.1, tr = 6 * s_(a * 38) * (t ? 1 : 0.4);
  const X = 700, Y = 1190, S = 2.55, mE: [number, number] = [-158, -172 + 3 * s_(a * 20)];
  return <V>
    <g transform="translate(-200 -260) scale(1.25)"><Praia27 id="p2e" a={a} /></g>
    <g filter="url(#t2)">
      <Diabo26 x={X + tr} y={Y} s={S} ss={amassa(a, [M.antes], 0.1, 0.4)} expr="medo" olho={[t ? -14 : 14, t ? 4 : -4]} boca={0.35 + 0.55 * abs(s_(a * 11))} maoE={mE} maoD={[-110, -92 + 12 * s_(a * 16)]} garraE fase={a * 12} suor />
      <g transform={`translate(${X + tr + mE[0] * S} ${Y + mE[1] * S})`}><path d="M-10 58 Q30 40 58 66" stroke="#8a5631" strokeWidth={20} fill="none" strokeLinecap="round" /><g transform={`scale(${1.05 + 0.1 * pulso(a, [M.antes, M.tempo], 6)})`}><Relogio a={a} /></g></g>
      <Ov id="p2eo" a={a} k={1} x={1640} y={1240} s={2.3} expr={t ? "surpresa" : "firme"} vira={-0.7} olho={[-22, -10]} incl={-4} maoE={[-86, -150]} maoD={[56, -92]} />
    </g>
    <Balao x={1380} y={300} w={740} h={330} txt={["ANTES DO", "*TEMPO?!*"]} tam={130} ponta={[1000, 620]} s={e * (1 + 0.05 * pulso(a, [M.tempo], 6))} />
  </V>;
};
// ---------------------------------------------------------------- C2 — Mateus 8:29: os dois diabinhos tremendo diante de Jesus
const cenaC2 = (a: number) => {
  const ref = salta(a, M.mat - 0.02, 0.25, 2.2), t = 7 * s_(a * 34);
  return <V>
    <Praia27 id="p2f" a={a} />
    <g filter="url(#t2)">
      <Barco2 x={1930} y={840} s={1.5} />
      <Diabo26 x={660 + t} y={1110} s={1.65} rot={8} expr="medo" olho={[16, -4]} maoE={[-40, -190]} maoD={[150, -130]} fase={a * 12} suor />
      <Diabo26 x={940 - t} y={1120} s={1.4} rot={-9} expr="susto" olho={[7, -3]} maoE={[-150, -120]} maoD={[70, -200]} fase={a * 14 + 2} />
      <Ps id="p2fj" {...JESUS2} a={a} x={1540} y={1140} s={2.25} expr="calmo" vira={-0.6} olho={[-18, 0]} />
      <Ov id="p2fo" a={a} k={1} x={250} y={1210} s={2.15} expr={a > M.mat + 0.5 ? "ri" : "firme"} vira={0.6} olho={[20, -6]} maoE={[-46, -130]} maoD={[62, -130]} objFrente={<g transform="translate(8 -132)"><Pergaminho2 w={118} h={100} /></g>} />
    </g>
    <Ref26 x={1250} y={230} txt="MT 8:29" s={1.7 * ref} rot={-3} />
  </V>;
};
// ---------------------------------------------------------------- D1/D2 — repara na pergunta (a ovelha professora)
const Lousa: React.FC<{ children: React.ReactNode }> = ({ children }) => <g>
  {[-400, 400].map((x) => <path key={x} d={`M${x - 18} 290 L${x - 34} 520 L${x + 8} 520 L${x + 18} 290 Z`} fill="#8a5631" {...J27} />)}
  <path d="M-560 -320 L556 -328 L562 316 L-556 322 Z" fill="#b9793f" {...J27} strokeWidth={9} /><path d="M-524 -286 L520 -292 L526 280 L-520 286 Z" fill="#4d6b52" {...J27} strokeWidth={6} /><path d="M-300 318 L300 314 L300 344 L-300 348 Z" fill="#dcae74" {...J27} /><rect x={-180} y={294} width={70} height={22} rx={8} fill="#fffaf0" stroke={L} strokeWidth={4} />
  {children}
</g>;
const Giz = (txt: string, y: number, tam: number, cor = "#fffaf0") => <text y={y} fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke={L} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle">{txt}</text>;
const Vareta: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => <g strokeLinecap="round"><path d={`M${x0 - (x1 - x0) * 0.12} ${y0 - (y1 - y0) * 0.12} L${x1} ${y1}`} stroke={L} strokeWidth={22} /><path d={`M${x0 - (x1 - x0) * 0.12} ${y0 - (y1 - y0) * 0.12} L${x1} ${y1}`} stroke="#d9a566" strokeWidth={12} /><circle cx={x1} cy={y1} r={15} fill="#d8392b" stroke={L} strokeWidth={5} /></g>;
const Sala: React.FC<{ a: number }> = ({ a }) => <g><Parede cor="#d9ecd9" risco="#c6e0c8" /><Janela x={180} y={470} a={a} /><Vaso x={1840} y={950} a={a} s={1.15} /></g>;
const cenaD1 = (a: number) => {
  const q = salta(a, M.perg - 0.15, 0.3), x = k01(a, M.perder + 0.1, M.perder + 0.55), bate = pulso(a, [M.perg, M.perder], 6);
  const hx = 560 + 26 * bate, hy = 760 - 30 * bate;
  return <V>
    <Sala a={a} />
    <g filter="url(#t2)">
      <Diabo26 x={1780} y={lerp(960, 1080, suave(a, M.perder + 0.1, M.perder + 0.5))} s={1.5} expr={a > M.perder + 0.2 ? "bravo" : "sonso"} olho={[-18, -6]} maoE={[-120, -150]} maoD={[90, -80]} fase={a * 6} />
      <g transform="translate(1220 600)"><Lousa>
        {q > 0 && <g transform={`scale(${q})`}>{Giz("A GENTE VAI", -70, 150)}{Giz("PERDER?", 130, 190, "#ffe9a8")}</g>}
        {x > 0 && <g fill="none" strokeLinecap="round">{[["M-430 -190 L440 180", 0], ["M440 -200 L-430 190", 0.5]].map(([d, t]) => { const k = Math.max(0, Math.min(1, (x - (t as number)) * 2)); return k > 0 && <g key={d as string}><path d={d as string} stroke={L} strokeWidth={46} pathLength={1} strokeDasharray={`${k} 2`} /><path d={d as string} stroke="#e2453a" strokeWidth={30} pathLength={1} strokeDasharray={`${k} 2`} /></g>; })}</g>}
      </Lousa></g>
      <Ov id="p2ho" a={a} k={1} x={320} y={1240} s={2.75} expr={x > 0.9 ? "firme" : a > M.perg ? "fala" : "doce"} boca={abs(s_(a * 12))} vira={x > 0.9 ? 0.1 : 0.5} olho={x > 0.9 ? [4, 0] : [20, -8]} maoE={[-60, -96]} maoD={[(hx - 320) / 2.75, (hy - 1240) / 2.75]} />
      <Vareta x0={hx} y0={hy} x1={790 + 30 * bate} y1={620 - 24 * bate} />
    </g>
  </V>;
};
const cenaD2 = (a: number) => {
  const circ = k01(a, M.hora - 0.35, M.hora + 0.2), medo = a > M.hora - 0.2, bate = pulso(a, [C.d2 + 0.25, M.hora], 6);
  const hx = 560 + 26 * bate, hy = 770 - 30 * bate;
  return <V>
    <Sala a={a} />
    <g filter="url(#t2)">
      <Diabo26 x={1790 + (medo ? 6 * s_(a * 30) : 0)} y={1080} s={1.5} expr={medo ? "medo" : "sonso"} olho={[-18, -6]} maoE={medo ? [-60, -190] : [-120, -100]} maoD={medo ? [60, -190] : [90, -80]} fase={a * (medo ? 14 : 6)} suor={medo} />
      <g transform="translate(1200 600)"><Lousa>
        <g transform={`scale(${salta(a, C.d2 + 0.05, 0.3)})`}>{Giz("JÁ É", -70, 170)}{Giz("HOJE?", 160, 240, "#ffe9a8")}</g>
        {circ > 0 && <g fill="none" strokeLinecap="round"><path d="M-60 -40 C-400 -44 -480 70 -390 180 C-270 290 360 290 440 160 C500 40 330 -40 -20 -46" stroke={L} strokeWidth={34} pathLength={1} strokeDasharray={`${circ} 2`} /><path d="M-60 -40 C-400 -44 -480 70 -390 180 C-270 290 360 290 440 160 C500 40 330 -40 -20 -46" stroke="#e2453a" strokeWidth={20} pathLength={1} strokeDasharray={`${circ} 2`} /></g>}
      </Lousa></g>
      <Ov id="p2io" a={a} k={1} x={320} y={1240} s={2.75} expr={circ >= 1 ? "ri" : "fala"} boca={abs(s_(a * 12))} vira={circ >= 1 ? 0.1 : 0.5} olho={circ >= 1 ? [4, 0] : [20, -6]} maoE={[-60, -96]} maoD={[(hx - 320) / 2.75, (hy - 1240) / 2.75]} />
      <Vareta x0={hx} y0={hy} x1={760 + 30 * bate} y1={700 - 20 * bate} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- E1 — tiveram que pegar senha
const Porcos: React.FC<{ a: number; y?: number; xs?: number[] }> = ({ a, y = 860, xs = [330, 700, 1090] }) => <g filter="url(#t2)">{xs.map((x, i) => <g key={x} transform={`translate(${x} ${y + (i % 2) * 26}) scale(${i === 1 ? -1.1 : 1.1} 1.1) rotate(${(i === 1 ? 1 : -1) * 0} 0 0)`}><g transform={`rotate(${-7 * abs(s_(a * 5 + i * 1.6))} 40 -40)`}><Porco a={a * 0.6 + i} /></g><path d="M-190 0 q16 -40 30 0 q14 -52 30 0 q14 -34 28 0 Z" fill="#94bb6c" {...J27} strokeWidth={4} /></g>)}</g>;
const cenaE1 = (a: number) => {
  const passo = suave(a, M.lic - 0.1, M.lic + 0.4);
  return <V>
    <Campo27 id="p2j" />
    <Porcos a={a} y={800} xs={[420, 860, 1260]} />
    <g filter="url(#t2)">
      {[[1120, 1], [790, 2], [480, 3]].map(([x, n], i) => { const bx = (x as number) + 50 * passo, p = salta(a, C.e1 + 0.12 + i * 0.16, 0.3, 2), mx = bx + 112 * 1.35, my = 1100 - 190 * 1.35; return <g key={n as number}>
        <Diabo26 x={bx} y={1100 - 14 * abs(s_(a * 6 + i))} s={1.35} expr={i === 0 ? "medo" : i === 1 ? "sonso" : "bravo"} olho={[16, -4]} maoE={[-116, -70]} maoD={[112, -190]} garraD fase={a * 7 + i * 2} suor={i === 0} />
        <g transform={`translate(${mx + 6} ${my - 30 - 14 * abs(s_(a * 6 + i))}) rotate(${6 * s_(a * 4 + i)}) scale(${p})`}><Senha n={n as number} /></g>
      </g>; })}
      <Ps id="p2jj" {...JESUS2} a={a} x={1660} y={1150} s={2.15} expr="calmo" vira={-0.6} olho={[-18, 2]} />
      <Ov id="p2jo" a={a} k={1} x={180} y={1200} s={1.75} expr={a > M.lic ? "ri" : "firme"} vira={0.6} olho={[20, -4]} maoE={[-60, -96]} maoD={[100, -160 + 16 * s_(a * 8)]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- E2 — o formulário
const cenaE2 = (a: number) => {
  const e = salta(a, C.e2 + 0.05, 0.3), lic = a > M.lic2 - 0.05, sobe = 40 * suave(a, M.lic2 - 0.15, M.lic2 + 0.15);
  return <V>
    <Campo27 id="p2k" />
    <Porcos a={a} y={880} xs={[320, 1330]} />
    <g filter="url(#t2)">
      <Diabo26 x={600} y={1150} s={1.95} expr={lic ? "grita" : "medo"} olho={[16, -4]} boca={lic ? 0.4 + 0.5 * abs(s_(a * 12)) : undefined} maoE={[-130, -90]} maoD={[108, -186 - sobe / 1.95]} garraD fase={a * 10} suor />
      <g transform={`translate(1020 ${660 - sobe}) rotate(${-3 + 2 * s_(a * 5)}) scale(${0.95 * e})`}><Formulario a={a} /></g>
      <Ps id="p2kj" {...JESUS2} a={a} x={1670} y={1150} s={2.15} expr={lic ? "sorri" : "calmo"} vira={-0.6} olho={[-18, 2]} incl={-4} />
      <Ov id="p2ko" a={a} k={1} x={200} y={1200} s={1.75} expr={lic ? "surpresa" : "feliz"} vira={0.6} olho={[20, -6]} maoE={[-60, -96]} maoD={[80, -120]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- E3 — uma palavra: VÃO (puf)
const cenaE3 = (a: number) => {
  const ap = suave(a, M.so - 0.1, M.falou + 0.55), some = a >= PUF + 0.06, chega = suave(a, PUF + 0.15, PUF + 0.65), tr = a > M.falou ? 9 * s_(a * 36) : 0;
  return <V>
    <Campo27 id="p2l" />
    <Porcos a={a} y={840} xs={[180, 640, 1080]} />
    <g filter="url(#t2)">
      {!some && [[880, 1.25, 1], [600, 1.15, 2], [330, 1.05, 3]].map(([x, s, n], i) => <Diabo26 key={n} x={x + tr * (i % 2 ? 1 : -1)} y={1100} s={s} rot={-8 * ap} expr="susto" olho={[8, -3]} maoE={[-130, -200]} maoD={[120, -230]} fase={a * 14 + i} />)}
      <Ps id="p2lj" {...JESUS2} a={a} esp x={1540} y={1190} s={2.6} expr={a > M.vao - 0.05 ? "fala" : "firme"} boca={abs(s_(a * 11))} vira={0.6} olho={[18, 0]} maoD={[lerp(66, 162, ap), lerp(-128, -206, ap)]} dedoD={ap > 0.5} />
      <Ov id="p2lo" a={a} k={1} x={lerp(150, 640, chega)} y={1220 - 90 * s_(chega * 3.14)} s={1.85} expr={a > PUF + 0.65 ? "ri" : some ? "surpresa" : "firme"} vira={a > PUF + 0.65 ? 0.4 : some ? -0.6 * s_(a * 7) : 0.6} olho={some ? [-20 * s_(a * 7), 0] : [20, -8]} maoE={some ? [-80, -150] : [-60, -96]} maoD={some && a < PUF + 0.65 ? [34, -218] : [80, -130]} />
    </g>
    <Puf a={a} x={880} y={900} /><Puf a={a} x={600} y={920} /><Puf a={a} x={330} y={940} />
    {a >= PUF && <Impacto a={a} de={PUF} x={600} y={880} r={430} n={16} />}
    {a > PUF + 0.5 && <Brilhos a={a} pts={[[330, 780, 30], [860, 720, 34], [620, 640, 24]]} />}
  </V>;
};
// ---------------------------------------------------------------- F1 — a chave tá com Deus
const cenaF1 = (a: number) => {
  const desce = salta(a, C.f1 - 0.05, 0.55, 1.1), pula = Math.max(0, s_((a - C.f1) * 5.2)), bal = 6 * s_(a * 2.6) * (1 + pulso(a, [M.chave], 3));
  const hx = 1330, hy = lerp(-100, 430, desce);
  return <V>
    <FundoRaios a={a} cx={1330} cy={520} />
    <path d="M-200 960 Q500 880 1000 950 T2200 930 L2200 1300 L-200 1300 Z" fill="#a9c77f" stroke={L} strokeWidth={6} />
    <Nuvem2 x={280} y={380} s={1.2} /><Nuvem2 x={1810} y={620} s={0.9} />
    <g filter="url(#t2)">
      <Diabo26 x={840} y={1090 - 150 * pula} s={1.7} ss={amassa(a, [C.f1 + 0.6, C.f1 + 1.8], 0.14, 0.35)} rot={7 * pula} expr={a > M.chave ? "bravo" : "esforco"} olho={[15, -16]} maoE={[-100, -120]} maoD={[lerp(110, 150, pula), lerp(-170, -270, pula)]} fase={a * 9} suor />
      <g transform={`translate(${hx} ${hy})`}><MaoDeus30 a={a} s={0.82} /><g transform={`translate(0 34) rotate(${bal} 0 -40) scale(1.3)`}><ChaveOuro brilho={0.6 + 0.4 * pulso(a, [M.chave], 3)} /></g></g>
      <Ov id="p2mo" a={a} k={1} x={330} y={1230} s={2.4} expr={a > M.chave ? "ri" : "doce"} vira={0.5} olho={[20, -14]} maoE={[-60, -96]} maoD={[90, -170 + 8 * s_(a * 7)]} />
    </g>
    <Brilhos a={a} pts={[[1120, 520, 34], [1560, 640, 28], [1180, 820, 24]]} />
  </V>;
};
// ---------------------------------------------------------------- F2 — contando os dias
const cenaF2 = (a: number) => {
  const n = 9 + k01(a, M.cont, M.cont + 0.25) + k01(a, M.os, M.os + 0.25) + k01(a, M.dias, M.dias + 0.25), tr = [9 * s_(a * 41), 8 * s_(a * 47)];
  const local = [-160 + (Math.min(12, Math.floor(n - 0.001)) % 5) * 80, -118 + Math.floor(Math.min(12, Math.floor(n - 0.001)) / 5) * 78];
  const tx = 1070 + local[0] * 1.3, ty = 620 + local[1] * 1.3, hx = 860 + tr[0] + 20 * s_(a * 3), hy = 750 + tr[1];
  return <V>
    <Parede cor="#f9dcc8" risco="#f2c9ae" />
    <Vaso x={140} y={940} a={a} s={1.1} />
    <g filter="url(#t2)">
      <path d="M1070 130 L930 300 M1070 130 L1210 300" stroke={L} strokeWidth={8} /><circle cx={1070} cy={130} r={16} fill="#c3ced3" {...J27} />
      <g transform="translate(1070 620)"><Calendario30 riscados={n} a={a} s={1.3} /></g>
      <Diabo26 x={530} y={1160} s={2.15} expr="medo" olho={[16, -2]} maoE={[-90 + tr[1] / 2, -130]} maoD={[(hx - 530) / 2.15, (hy - 1160) / 2.15]} garraD fase={a * 13} suor />
      <Marcador x0={hx} y0={hy} x1={Math.max(tx - 8, hx + 40)} y1={ty + tr[1]} />
      <Ov id="p2no" a={a} k={1} x={1650} y={1220} s={2.2} expr={a > M.dias ? "ri" : "doce"} vira={-0.6} olho={[-22, -6]} maoE={[-70, -140]} maoD={[60, -92]} />
    </g>
    {[0, 1].map((i) => <path key={i} d={`M${hx - 40 - i * 34} ${hy - 40 + i * 20} q-18 34 0 74`} fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" opacity={0.4 + 0.5 * abs(s_(a * 20 + i))} />)}
  </V>;
};
// ---------------------------------------------------------------- F3 — AP 12:12: o tempo dele é curto
const cenaF3 = (a: number) => {
  const areia = lerp(0.34, 0.07, k01(a, C.f3, M.curto + 0.3)), panico = a > M.curto - 0.15, tr = panico ? 7 * s_(a * 36) : 0;
  return <V>
    <FundoRaios a={a} cx={1060} cy={560} />
    <rect x={-200} y={940} width={2400} height={400} fill="#d9a566" /><path d="M-200 940 L2200 940" stroke={L} strokeWidth={6} />
    <g filter="url(#t2)">
      <g transform={`translate(1060 590) rotate(${tr * 0.3}) scale(1.35)`}><Ampulheta areia={areia} a={a} /></g>
      <Diabo26 x={650 + tr} y={1130} s={2.0} rot={6} expr={panico ? "susto" : "medo"} olho={[panico ? 7 : 16, -2]} maoE={panico ? [-110, -260] : [-120, -100]} maoD={[138, -200]} fase={a * (panico ? 16 : 8)} suor />
      <Ov id="p2po" a={a} k={1} x={1640} y={1220} s={2.3} expr={panico ? "ri" : "doce"} vira={-0.6} olho={[-22, -4]} incl={-4} maoE={[-92, -150]} maoD={[60, -92]} />
    </g>
    <Ref26 x={1600} y={240} txt="AP 12:12" s={1.6 * salta(a, M.apo + 0.05, 0.25, 2.2)} rot={3} />
  </V>;
};
// ---------------------------------------------------------------- G1 — barulho na sua casa
const SalaCasa: React.FC<{ a: number }> = ({ a }) => <g>
  <Parede cor="#fbe9c4" risco="#f6dca6" chao={930} /><Janela x={1180} y={420} a={a} />
  <g transform="translate(820 330) rotate(-3)"><rect x={-90} y={-70} width={180} height={140} fill="#a9d6ea" {...J27} strokeWidth={12} /><path d="M-90 40 L-30 -10 L10 25 L50 -20 L90 20 L90 70 L-90 70 Z" fill="#a9c77f" {...J27} /></g>
  <Vaso x={1850} y={960} a={a} s={1.3} />
</g>;
const cenaG1 = (a: number) => {
  const b = abs(s_(a * 11)), forte = a > M.bar - 0.1, golpe = pulso(a, [M.fizer, M.bar, M.bar + 0.35, M.casa], 9);
  return <V>
    <SalaCasa a={a} />
    <g filter="url(#t2)">
      <Bia id="p2qb" a={a} k={3} x={640} y={1300} s={2.6} expr={forte ? "espanto" : "calmo"} vira={0.6} olho={[18, 0]} incl={forte ? -5 : 0} maoE={[-60, -130]} maoD={forte ? [42, -262] : [66, -128]} />
      <Ov id="p2qo" a={a} k={1} x={220} y={1210} s={2.0} expr={forte ? "medo" : "surpresa"} vira={0.6} olho={[22, -6]} pulo={18 * golpe} maoE={forte ? [-84, -200] : [-60, -96]} maoD={forte ? [84, -200] : [66, -96]} />
      {(() => { const X = 1410, Y = 1150, S = 2.0; return <g>
        <Diabo26 x={X} y={Y - 30 * b} s={S} ss={[1 + 0.05 * golpe, 1 - 0.05 * golpe]} expr={forte ? "grita" : "ri"} boca={forte ? 0.5 + 0.5 * b : undefined} maoE={[-140, -150]} maoD={[120, -190 - 40 * b]} garraE garraD fase={a * 12} />
        <g transform={`translate(${X - 140 * S - 20} ${Y - 150 * S - 30 * b + 20}) rotate(${8 * golpe})`}><g transform="scale(-1 1)"><Panela /></g></g>
        <g transform={`translate(${X + 120 * S} ${Y + (-190 - 40 * b) * S - 30 * b}) rotate(${lerp(30, -62, b)})`}><Colher /></g>
      </g>; })()}
    </g>
    {[M.fizer, M.bar, M.bar + 0.35, M.casa].map((t) => <Impacto key={t} a={a} de={t} x={1110} y={840} r={150} n={9} />)}
    {forte && [0, 1, 2].map((i) => <path key={i} d={`M${1040 - i * 46} ${700 - i * 10} q-40 ${70 + i * 20} 0 ${150 + i * 40}`} fill="none" stroke="#c8392b" strokeWidth={12} strokeLinecap="round" opacity={0.3 + 0.7 * abs(s_(a * 9 - i))} />)}
  </V>;
};
// ---------------------------------------------------------------- G2 — quem tá com pressa é ele
const cenaG2 = (a: number) => {
  const olha = a > M.quem - 0.05, p = a > M.pressa - 0.15, areia = lerp(0.22, 0.04, k01(a, C.g2, C.g3)), tr = p ? 8 * s_(a * 38) : 0;
  return <V>
    <SalaCasa a={a} />
    <g filter="url(#t2)">
      <Bia id="p2rb" a={a} k={3} x={560} y={1420} s={2.95} expr={olha ? "firme" : "calmo"} vira={0.7} olho={[p ? 22 : 18, p ? 6 : -4]} incl={olha ? 4 : 0} maoE={[-52, -150]} maoD={[30, -140]} />
      <Ov id="p2ro" a={a} k={1} x={180} y={1220} s={2.0} expr={p ? "ri" : "firme"} vira={0.6} olho={[22, -2]} maoE={[-60, -96]} maoD={[70, -110]} />
      <path d="M940 850 L1400 850 L1390 890 L950 890 Z M990 890 L970 1100 M1350 890 L1370 1100" fill="#c98f5a" {...J27} strokeWidth={8} />
      <g transform={`translate(1170 ${590 - 6 * pulso(a, [M.pressa], 5)}) rotate(${tr * 0.4}) scale(${1 + 0.06 * pulso(a, [M.pressa], 5)})`}><Ampulheta areia={areia} a={a} /></g>
      <Diabo26 x={1610 + tr} y={1150} s={1.9} expr={p ? "susto" : olha ? "medo" : "grita"} olho={[-8, -2]} maoE={p ? [-150, -200] : [-140, -130]} maoD={p ? [70, -260] : [110, -120]} fase={a * 16} suor={p} />
    </g>
    {p && <Brilhos a={a} pts={[[1170, 250, 26], [1350, 380, 20]]} cor="#f2c94c" />}
  </V>;
};
// ---------------------------------------------------------------- G3 — não é você: café em paz
const cenaG3 = (a: number) => {
  const gole = suave(a, M.nao - 0.35, M.nao) * (1 - suave(a, M.voce2 + 0.05, M.voce2 + 0.45)), paz = a > M.voce2;
  const mx = lerp(48, 20, gole), my = lerp(-180, -236, gole);
  return <V>
    <SalaCasa a={a} />
    <g filter="url(#t2)">
      <Diabo26 x={1720} y={1000} s={1.45} ss={[1.06, 0.9]} rot={8} expr="tonto" maoE={[-130, -30]} maoD={[120, -30]} fase={a * 3} suor />
      <g transform="translate(1470 850) scale(0.6)"><Ampulheta areia={0} a={a} /></g>
      <g transform="translate(820 1150) scale(2.05)">
        <Sofa29 parte="tras" />
        <Bia id="p2sb" a={a} k={3} x={-110} y={-40} s={1.1} expr={gole > 0.6 ? "olhos-fechados" : "sorri"} vira={0.3} maoE={[-48, -130]} maoD={[mx, my]} />
        <Sofa29 parte="frente" pernas="#4f6f95" />
        <g transform={`translate(${-110 + mx * 1.1} ${-40 + my * 1.1})`}><g transform="scale(0.72) translate(0 8)"><Caneca a={a} /></g><circle cx={16} cy={12} r={13} fill="#ecbd96" stroke={L} strokeWidth={4} /></g>
        <Ov id="p2so" a={a} k={1} x={125} y={-92} s={0.95} sentada expr={paz ? "ri" : "doce"} vira={-0.3} incl={-6} maoE={[-30, -100]} maoD={[30, -100]} objFrente={<g transform="translate(0 -92) scale(0.66)"><Caneca a={a + 0.4} /></g>} />
      </g>
    </g>
  </V>;
};

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.05, 960, 540, 1000, 580), cena: cenaA },
  { de: C.b1, cam: push(1.0, 1.05, 960, 540, 1040, 600), cena: cenaB1 },
  { de: C.b2, cam: push(1.0, 1.04, 960, 540, 940, 570), cena: cenaB2 },
  { de: C.b3, cam: push(1.02, 1.07, 960, 560), cena: cenaB3 },
  { de: C.c1, cam: push(1.0, 1.06, 960, 540, 940, 600), cena: cenaC1 },
  { de: C.c2, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: cenaC2 },
  { de: C.d1, cam: push(1.0, 1.04, 960, 540, 1020, 560), cena: cenaD1 },
  { de: C.d2, cam: push(1.03, 1.08, 1000, 560, 1060, 570), cena: cenaD2 },
  { de: C.e1, cam: push(1.0, 1.05, 960, 540, 940, 600), cena: cenaE1 },
  { de: C.e2, cam: push(1.0, 1.05, 960, 540, 980, 580), cena: cenaE2 },
  { de: C.e3, cam: push(1.0, 1.05, 960, 540, 940, 580), tremor: (a) => tremor(a, [PUF], 13, 0.32), cena: cenaE3 },
  { de: C.f1, cam: push(1.0, 1.05, 960, 540, 1060, 540), cena: cenaF1 },
  { de: C.f2, cam: push(1.0, 1.05, 960, 540, 940, 580), cena: cenaF2 },
  { de: C.f3, cam: push(1.0, 1.05, 960, 540, 1020, 560), cena: cenaF3 },
  { de: C.g1, cam: push(1.0, 1.04, 960, 540, 980, 580), cena: cenaG1 },
  { de: C.g2, cam: push(1.0, 1.05, 960, 540, 1020, 560), cena: cenaG2 },
  { de: C.g3, cam: push(1.0, 1.06, 960, 540, 800, 620), cena: cenaG3 },
];
export const APOIO_2: Ap[] = [
  { t: M.marc - 0.3, txt: "DEUS NÃO *IMPROVISA*", ate: C.b1 - 0.1 },
  { t: M.dem - 0.05, txt: "ATÉ ELES *RECONHECERAM*", ate: C.c1 - 0.15 },
  { t: M.rep - 0.05, txt: "REPARA NA *PERGUNTA*", ate: M.perg - 0.2 },
  { t: M.lic - 0.05, txt: "PEDINDO *PERMISSÃO?*", ate: C.e2 - 0.1 },
  { t: M.so - 0.05, txt: "UMA PALAVRA. *SÓ.*", ate: C.f1 - 0.15 },
  { t: M.porq - 0.05, txt: "NINGUÉM PERDEU A *CHAVE*", ate: C.f2 - 0.1 },
  { t: M.sabe - 0.05, txt: "O TEMPO DELE É *CURTO*", ate: C.g1 - 0.15 },
  { t: M.quem - 0.05, txt: "QUEM TEM *PRESSA* É ELE", ate: M.nao - 0.1 },
  { t: M.nao - 0.05, txt: "NÃO É *VOCÊ*", ate: INI.cta - 0.2 },
];
export const SFX_2: Sfx[] = [
  { t: M.data - 0.2, sfx: "caneta", forca: 0.5 }, { t: M.marc + 0.12, sfx: "boing", forca: 0.35 },
  { t: M.desc - 0.1, sfx: "whoosh", forca: 0.4 }, { t: M.desc + 0.55, sfx: "tum", forca: 0.4 }, { t: M.grit - 0.1, sfx: "boing", forca: 0.5 },
  { t: M.voce - 0.05, sfx: "pop", forca: 0.45 }, { t: M.mat, sfx: "carimbo", forca: 0.45 },
  { t: M.perg - 0.15, sfx: "pop", forca: 0.4 }, { t: M.perder + 0.1, sfx: "marca_texto", forca: 0.5 }, { t: C.d2 + 0.08, sfx: "pop", forca: 0.4 }, { t: M.hora - 0.3, sfx: "marca_texto", forca: 0.5 },
  ...[0, 1, 2].map((i) => ({ t: C.e1 + 0.15 + i * 0.16, sfx: "pop", forca: 0.35 })), { t: C.e2 + 0.08, sfx: "papel_arranca", forca: 0.4 }, { t: M.porcos, sfx: "mastigar", forca: 0.35 }, { t: PUF, sfx: "impacto_luz", forca: 0.55 }, { t: PUF + 0.05, sfx: "poeira", forca: 0.5 },
  { t: M.chave - 0.05, sfx: "tilintar", forca: 0.5 }, ...[M.cont, M.os, M.dias].map((t) => ({ t, sfx: "caneta", forca: 0.4 })), { t: M.apo + 0.05, sfx: "pagina", forca: 0.45 }, { t: M.curto, sfx: "sino", forca: 0.3 },
  ...[M.fizer, M.bar, M.bar + 0.35, M.casa].map((t) => ({ t, sfx: "baque", forca: 0.35 })), { t: M.pressa, sfx: "ding", forca: 0.35 }, { t: M.nao, sfx: "coracao", forca: 0.3 },
];
