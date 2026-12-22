// A) LIVRO DE PAPEL: camadas de papel recortado, sombra de verdade entre elas, como um livro pop-up na luz do dia.
import React from "react";
import { useCurrentFrame } from "remotion";
import { acao, tremor } from "../../estilo/dinamica";
import { mola, pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { rng } from "../../estilo/pecas";
import { Base, c01, camera, Carteira, falando, IRMAO, k01, lerp, MAE, O, P, Prato, Rede, TT } from "./comum";

const Defs: React.FC = () => (
  <defs>
    {/* recorte: borda de papel claro + grão iluminado + sombra curta e longa */}
    {([["rec", 7, 10, 9, 0.42], ["recP", 0, 9, 10, 0.4], ["recG", 0, 16, 18, 0.5], ["recL", 5, 7, 5, 0.42]] as [string, number, number, number, number][]).map(([id, borda, dy, bl, op]) => (
      <filter key={id} id={id} x="-15%" y="-15%" width="130%" height="135%" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius={borda} result="gordo" />
        <feFlood floodColor="#fffaf0" /><feComposite in2="gordo" operator="in" result="base" />
        <feMerge result="peca"><feMergeNode in="base" /><feMergeNode in="SourceGraphic" /></feMerge>
        <feTurbulence type="fractalNoise" baseFrequency="0.55 0.62" numOctaves={3} seed={7} result="n" />
        <feDiffuseLighting in="n" surfaceScale={1.15} diffuseConstant={1.06} lightingColor="#fffdf8" result="grao"><feDistantLight azimuth={235} elevation={62} /></feDiffuseLighting>
        <feBlend in="grao" in2="peca" mode="multiply" result="tex" />
        <feComposite in="tex" in2="gordo" operator="in" result="papel" />
        <feGaussianBlur in="gordo" stdDeviation={bl} result="b1" /><feOffset in="b1" dx={dy * 0.55} dy={dy} result="b1o" />
        <feFlood floodColor="#4a2410" floodOpacity={op} /><feComposite in2="b1o" operator="in" result="s1" />
        <feGaussianBlur in="gordo" stdDeviation={2} result="b2" /><feOffset in="b2" dx={2} dy={3} result="b2o" />
        <feFlood floodColor="#3b1c0c" floodOpacity={0.35} /><feComposite in2="b2o" operator="in" result="s2" />
        <feMerge><feMergeNode in="s1" /><feMergeNode in="s2" /><feMergeNode in="papel" /></feMerge>
      </filter>
    ))}
    <radialGradient id="luzP" cx="0.5" cy="0.36" r="0.75"><stop offset="0" stopColor="#fff6d8" stopOpacity={0.55} /><stop offset="0.55" stopColor="#fff6d8" stopOpacity={0} /><stop offset="1" stopColor="#3a1608" stopOpacity={0.32} /></radialGradient>
  </defs>
);

/** folha com um buraco ondulado no meio (as molduras do livro-túnel) */
const Moldura: React.FC<{ cor: string; mx: number; my: number; seed: number; base?: number; f?: string }> = ({ cor, mx, my, seed, base = 0, f = "recG" }) => {
  const r = rng(seed), n = 26, pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const g = (i / n) * Math.PI * 2, e = 0.42;
    const c = Math.cos(g), s = Math.sin(g), k = 1 + (r() - 0.5) * 0.06;
    pts.push([960 + Math.sign(c) * Math.pow(Math.abs(c), e) * (960 - mx) * k, 540 - base / 2 + Math.sign(s) * Math.pow(Math.abs(s), e) * (540 - my - base / 2) * k]);
  }
  const m = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = "";
  pts.forEach((p, i) => { const q = m(p, pts[(i + 1) % n]); d += i ? ` Q${p[0]} ${p[1]} ${q[0]} ${q[1]}` : `M${q[0]} ${q[1]}`; });
  const q0 = m(pts[0], pts[1]); d += ` Q${pts[0][0]} ${pts[0][1]} ${q0[0]} ${q0[1]} Z`;
  return <path d={`M-90 -90 H2010 V1170 H-90 Z ${d}`} fill={cor} fillRule="evenodd" filter={`url(#${f})`} />;
};


/** letras recortadas, uma por uma */
const Letras: React.FC<{ txt: string; x: number; y: number; tam: number; cor: string; seed?: number; k?: (i: number) => number }> = ({ txt, x, y, tam, cor, seed = 5, k = () => 1 }) => {
  const r = rng(seed), lw = tam * 0.5;
  const larg = [...txt].map((c) => (c === " " ? 0.45 : "I.:!".includes(c) ? 0.58 : c === "M" ? 1.3 : 1) * lw);
  let px = x - larg.reduce((s, v) => s + v, 0) / 2;
  return <g filter="url(#recL)">{[...txt].map((c, i) => {
    const cx = px + larg[i] / 2; px += larg[i]; const g = (r() - 0.5) * 9, dy = (r() - 0.5) * 9, kk = k(i);
    return c === " " || kk <= 0 ? null : <text key={i} transform={`translate(${cx} ${y + dy}) rotate(${g + (1 - kk) * 60}) scale(${kk})`} fontFamily="Lon" fontSize={tam} textAnchor="middle" fill={cor}>{c}</text>;
  })}</g>;
};
/** tira de papel com a borda rasgada */
const Tira: React.FC<{ x: number; y: number; w: number; h: number; cor: string; rot?: number; sx?: number; s?: number; children?: React.ReactNode }> = ({ x, y, w, h, cor, rot = 0, sx = 1, s = 1, children }) => {
  const r = rng(Math.round(w)), n = 9, b = (l: number) => Array.from({ length: n }, (_, i) => `L${l * (w / 2 + (i % 2 ? 16 : -4) + r() * 12)} ${l * (-h / 2 + (h * (i + 0.5)) / n)}`).join(" ");
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sx * s} ${s})`}><path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} ${b(1)} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} ${b(-1)} Z`} fill={cor} filter="url(#recG)" />{children}</g>;
};
/** levanta do chão como livro pop-up (k 0 deitado → 1 em pé) */
const Pop: React.FC<{ k: number; y: number; x?: number; children: React.ReactNode }> = ({ k, y, x = 960, children }) => (k <= 0.02 ? null : <g transform={`translate(${x} ${y}) skewX(${(1 - k) * 16}) scale(1 ${k}) translate(${-x} ${-y})`}>{children}</g>);
const Balao: React.FC<{ x: number; y: number; w: number; txt: string[]; cor: string; ct?: string; lado: number; s: number }> = ({ x, y, w, txt, cor, ct = "#3b2416", lado, s }) => {
  const h = 58 + txt.length * 74;
  return s <= 0 ? null : <g transform={`translate(${x + lado * 60} ${y + h / 2 + 50}) rotate(${(1 - s) * -20 * lado}) scale(${s}) translate(${-x - lado * 60} ${-y - h / 2 - 50})`}><path d={`M${x - w / 2 + 40} ${y - h / 2} H${x + w / 2 - 40} Q${x + w / 2} ${y - h / 2} ${x + w / 2} ${y} Q${x + w / 2} ${y + h / 2} ${x + w / 2 - 40} ${y + h / 2} H${x + lado * 60 + 34} L${x + lado * 74} ${y + h / 2 + 62} L${x + lado * 60 - 34} ${y + h / 2} H${x - w / 2 + 40} Q${x - w / 2} ${y + h / 2} ${x - w / 2} ${y} Q${x - w / 2} ${y - h / 2} ${x - w / 2 + 40} ${y - h / 2} Z`} fill={cor} filter="url(#recG)" />{txt.map((t, i) => <text key={i} x={x} y={y + (i - (txt.length - 1) / 2) * 74 + 25} fontFamily="Lon" fontSize={74} fill={ct} textAnchor="middle">{t}</text>)}</g>;
};
/** boneco da corrente de papel */
const Boneco: React.FC<{ cor: string }> = ({ cor }) => <path d="M0 -430 a74 74 0 0 1 40 136 l70 18 Q168 -262 176 -240 l-6 34 Q120 -214 74 -214 L104 -18 H28 L0 -120 L-28 -18 H-104 L-74 -214 Q-120 -214 -170 -206 l-6 -34 Q-168 -262 -110 -276 l70 -18 A74 74 0 0 1 0 -430 Z" fill={cor} />;

const TONS = { a: ["#fbe3ad", "#f4b25e", "#e98a4b", "#cf5f3f", "#f2c98a", "#2f7f83"], b: ["#dff0dc", "#b9dcae", "#7fbf9a", "#3f8f86", "#e9d79a", "#2c6a6e"] };
const Cenario: React.FC<{ c: string[]; a: number; ab?: number; children: React.ReactNode }> = ({ c, a, ab = 0, children }) => {
  const e = (k: number) => `translate(960 540) scale(${1 + ab * k}) translate(-960 -540)`;
  return (
    <g>
      <rect width={1920} height={1080} fill={c[0]} filter="url(#recP)" />
      <g filter="url(#recP)"><circle cx={960} cy={470 + 6 * Math.sin(a)} r={330} fill="#fff1c9" /></g><g filter="url(#recP)"><circle cx={960} cy={470 + 6 * Math.sin(a)} r={235} fill="#fffaf0" /></g>
      <rect width={1920} height={1080} fill="url(#luzP)" />
      <g transform={e(0.35)}><Moldura cor={c[1]} mx={330} my={150} seed={3} base={170} /></g>
      <g transform={e(0.7)}><Moldura cor={c[2]} mx={215} my={96} seed={8} base={110} /></g>
      <g transform={e(1.1)}><Moldura cor={c[3]} mx={112} my={48} seed={14} base={56} /></g>
      <path d="M-60 900 Q300 850 700 880 T1400 872 T2000 890 V1200 H-60 Z" fill={c[4]} filter="url(#recG)" />
      {children}
      <path d="M-60 1010 Q260 980 620 1012 T1260 1016 T2000 992 V1200 H-60 Z" fill={c[5]} filter="url(#recG)" />
      {[[150, 1004, -12], [250, 1012, 8], [1700, 1004, -6], [1810, 1000, 14]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r + 5 * Math.sin(a * 2 + i)})`} filter="url(#recL)"><path d={`M-26 22 Q-34 -34 0 -${72 + (i % 3) * 16} Q34 -34 26 22 Z`} fill={i % 2 ? "#57a08f" : "#8cbf94"} /></g>
      ))}
    </g>
  );
};

export const Papel: React.FC = () => {
  const f = useCurrentFrame(), a = Math.floor(f / 2.5) / 12; // 12 poses por segundo: cara de stop motion
  const pop = (t: number, d = 11) => mola(a, t, { damping: d, stiffness: 190 }), fecha = (t: number) => 1 - k01(a, t, t + 0.25);
  const kI = acao(a, TT.I + 0.2, 0, 1, { prep: 0.25, dur: 0.17, sobra: 0.15 }), kM = acao(a, TT.M + 0.1, 0, 1, { prep: 0.2, dur: 0.17, sobra: 0.15 });
  const puxa = acao(a, TT.V + 0.9, 0, 1, { prep: 0.25, dur: 0.17, sobra: 0.12 });
  const [tx, ty] = tremor(a, [TT.E + 0.1, TT.C + 0.1], 14, 0.4);
  const p1 = a >= TT.P1 - 0.05, tit = k01(a, TT.I - 0.15, TT.I + 0.15), jit = (i: number) => (Math.floor(a * 12) * 7 + i * 3) % 3 - 1;
  const cam = camera(a, [[0, 1, 960, 540], [TT.I - 0.1, 1.05, 960, 540], [TT.I + 0.3, 1.24, 1110, 590], [TT.M - 0.05, 1.28, 1120, 590], [TT.M + 0.3, 1.24, 800, 590], [TT.E - 0.3, 1.28, 800, 590], [TT.E, 1, 960, 540], [TT.C - 0.1, 1.04, 960, 540], [TT.C + 0.3, 1.2, 1120, 600], [TT.P1 - 0.25, 1.24, 1130, 600], [TT.P1, 1, 960, 540], [TT.FIM, 1.06, 960, 540]]);
  const cores = ["#8cb85c", "#e2694a", "#4b9aa6", "#edb23c"];
  return (
    <Base fundo="#cf5f3f">
      <Defs />
      <g transform={`translate(${tx} ${ty})`}><g transform={cam}>
        <Cenario c={p1 ? TONS.b : TONS.a} a={a} ab={p1 ? 0.25 * (1 - pop(TT.P1 - 0.05, 16)) : 0.06 * k01(a, 0, TT.I)}>
          {a < TT.E + 0.4 && <>
            <Pop k={fecha(TT.E + 0.05)} y={985} x={430}><g filter="url(#rec)"><P x={430 + kM * 40} y={985} s={1.5 + kM * 0.1} rot={jit(1) * 0.5 + kM * 2} id="maeA" {...MAE} expr={a > TT.M && a < TT.M + 1.3 ? "clama" : "fala"} boca={falando(a, TT.M + 0.1, TT.M + 1.2)} maoD={[100, lerp(-222, -274, kM)]} maoE={[-52, -150]} dedoD vira={0.6} incl={4 - kM * 6} piscar={pisca(a, 2)} /></g></Pop>
            <Pop k={fecha(TT.E + 0.05)} y={1000} x={1490}><g filter="url(#rec)"><P x={1490 - kI * 50} y={1000} s={1.72} rot={-kI * 3 + jit(2) * 0.5} esp id="irA" {...IRMAO} expr={a > TT.I && a < TT.I + 1.3 ? "clama" : "triste"} boca={falando(a, TT.I + 0.2, TT.I + 1.2)} maoD={[lerp(108, 132, kI), lerp(-172, -204, kI)]} maoE={[-30, -170]} vira={0.6} incl={-5} piscar={pisca(a, 1)} /></g></Pop>
          </>}
          {a < TT.N && <Pop k={fecha(TT.N - 0.3)} y={1030}><g filter="url(#rec)"><O x={960} y={1030} s={2.05} rot={jit(0) * 0.5} id="ovA" expr={a > TT.E ? "surpresa" : a > TT.M + 0.9 ? "triste" : "medo"} maoD={[56, -92]} maoE={[-56, -92]} olhar={[a < TT.M ? 3.2 : a < TT.E ? -3.2 : 0, -1]} vira={a < TT.M ? 0.45 : a < TT.E ? -0.45 : 0} incl={4 * Math.sin(a * 2)} reacao piscar={pisca(a, 1.4)} objPeito={<Carteira k={0.75 + 0.25 * Math.sin(a * 3)} />} /></g></Pop>}
          {/* corrente de bonecos */}
          {a >= TT.N - 0.1 && !p1 && (() => {
            const ab = pop(TT.N - 0.05, 13) * fecha(TT.P1 - 0.28), dx = 332 * ab;
            return <g filter="url(#rec)">{cores.map((c, i) => { const u = i === 3 ? acao(a, TT.C, 0, 1, { prep: 0.2, dur: 0.17, sobra: 0.15 }) : 0; return <g key={i} transform={`translate(${960 + (i - 1.5) * dx} ${1000 - u * 26}) skewY(${(1 - ab) * (i % 2 ? 26 : -26)}) scale(${Math.max(0.05, ab) * (1 + u * 0.08)} ${1.2 + u * 0.1})`}><Boneco cor={c} /><text y={-326} fontFamily="Lon" fontSize={112} fill="#fffaf0" textAnchor="middle">?</text></g>; })}</g>;
          })()}
          {a >= TT.C - 0.1 && !p1 && (() => { const u = pop(TT.C + 0.05); return <g transform={`translate(${960 + 1.5 * 332} ${lerp(-300, 446, u)}) rotate(${-4 + 8 * (1 - u)})`} filter="url(#recG)"><path d="M-190 20 L0 -130 L190 20 L150 50 L0 -66 L-150 50 Z" fill="#b8432e" /><rect x={-176} y={36} width={352} height={92} rx={8} fill="#fffaf0" /><text y={106} fontFamily="Lon" fontSize={70} fill="#b8432e" textAnchor="middle">na tua casa</text></g>; })()}
          {/* 1ª pessoa: rede */}
          {p1 && <>
            <Pop k={pop(TT.P1)} y={985} x={640}><g filter="url(#rec)" transform="translate(690 985) scale(1.05)"><Rede a={a} id="prA" acorda={k01(a, TT.V + 1, TT.V + 1.1)} /></g></Pop>
            <Pop k={pop(TT.P1 + 0.35)} y={1020} x={1500}><g filter="url(#rec)"><O x={1520 + puxa * 26} y={1020} s={1.95} rot={puxa * 5 + jit(0) * 0.5} id="ovA2" expr={a > TT.V + 0.9 ? "ri" : a > TT.V ? "surpresa" : "doce"} vira={a > TT.V + 0.9 ? 0.3 : -0.5} piscar={pisca(a, 1.4)} maoE={[lerp(-122, -44, c01(puxa)), lerp(-150, -92, c01(puxa))]} maoD={[lerp(-40, 44, c01(puxa)), lerp(-128, -92, c01(puxa))]}
              objE={puxa < 0.5 ? <g transform="translate(-22 -14)"><Prato a={a} /></g> : undefined} objFrente={puxa >= 0.5 ? <g transform="translate(0 -84)"><Prato a={a} seco /></g> : undefined} /></g></Pop>
          </>}
        </Cenario>
        <Balao x={1290} y={300} w={620} txt={["me empresta", "de novo?"]} cor="#fffaf0" lado={1} s={a >= TT.I ? pop(TT.I + 0.15) * fecha(TT.M - 0.05) : 0} />
        <Balao x={680} y={300} w={620} txt={["crente tem", "que ajudar!"]} cor="#b8432e" ct="#fffaf0" lado={-1} s={a >= TT.M ? pop(TT.M + 0.1) * fecha(TT.E - 0.1) : 0} />
        {tit < 1 && <g transform={`translate(0 ${-460 * tit})`}><Letras txt="VOCÊ TEM QUE" x={960} y={190} tam={112} cor="#2f6a72" /><Letras txt="AJUDAR TODO MUNDO?" x={960} y={338} tam={146} cor="#c8432c" seed={6} /></g>}
        {a >= TT.N - 0.05 && !p1 && <Tira x={960} y={235 - 520 * k01(a, TT.C - 0.1, TT.C + 0.2)} w={1360} h={250} cor="#fffaf0" rot={-1.5} sx={pop(TT.N - 0.05, 16)}><Letras txt="4 PESSOAS" x={0} y={-6} tam={118} cor="#c8432c" /><text y={92} fontFamily="Lon" fontSize={84} fill="#3b2416" textAnchor="middle">que você tem que parar de socorrer</text></Tira>}
        {p1 && <Tira x={960} y={170} w={1290} h={178} cor="#edb23c" rot={-1.5} sx={pop(TT.P1 + 0.15, 16)}><Letras txt="1ª NÃO QUER TRABALHAR" x={0} y={42} tam={122} cor="#3b2416" /></Tira>}
        {a >= TT.V && <Tira x={960} y={948} w={1640} h={218} cor="#fffaf0" rot={1} sx={pop(TT.V, 15)}><text y={-12} fontFamily="Lon" fontSize={86} fill="#3b2416" textAnchor="middle">“se alguém não quiser trabalhar,</text><text x={-170} y={80} fontFamily="Lon" fontSize={86} fill="#c8432c" textAnchor="middle">também não coma.”</text><rect x={330} y={14} width={370} height={78} rx={8} fill="#2f7f83" filter="url(#recL)" /><text x={515} y={72} fontFamily="Lon" fontSize={56} fill="#fffaf0" textAnchor="middle">2 Ts 3:10</text></Tira>}
        {a >= TT.E && a < TT.N + 0.3 && (() => { const s = lerp(2.4, 1, k01(a, TT.E, TT.E + 0.17)), sai = k01(a, TT.N - 0.1, TT.N + 0.2); return <g transform={`translate(${2100 * sai * sai} ${-200 * sai})`}><Tira x={960} y={540} w={1640} h={470} cor="#c8432c" rot={-5 + sai * 20} s={s}><Letras txt="ESQUECE." x={0} y={130} tam={380} cor="#fffaf0" /></Tira></g>; })()}
      </g></g>
    </Base>
  );
};
