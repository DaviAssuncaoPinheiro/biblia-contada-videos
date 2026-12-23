// Ep. 34 — PARTE 7: final (F1, F2). As 4 malas passam no raio-X, o filho manda "EU REPAREI" pra mãe e a tela emenda com o quadro 0 (loop).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { c01, D, DURACAO, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Bia, Ceu32, ChaoNuvem, Coracao32, CopoAgua34, Esteira34, J27, JESUS2, Mala34, MAE30, Nome34, PortaCeu, Rafa, RaioX34, Sala33, Tunica34, Ze } from "./kit34";
import { cena1 } from "./planos1";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  v1: w("F1", "vai", 1), quem: w("F1", "Quem"), v2: w("F1", "vai", 2), seu: w("F1", "seu"), v3: w("F1", "vai", 3), e: w("F1", "E"), deus: w("F1", "Deus"),
  fez: w("F2", "fez"), acha: w("F2", "acha"), ning: w("F2", "ninguém"), rep: w("F2", "reparou"),
};
const C = { m1: INI.final, m2: D(M.quem - 0.12), m3: D(M.seu - 0.25), m4: D(M.e - 0.08), foto: D(T.F2 - 0.12), digita: D(M.fez - 0.06), mae: D(M.acha - 0.06), loop: D(M.rep + 0.16) };
/** duração do vídeo em quadros inteiros: o quadro seguinte ao último é o quadro 0 */
const VOLTA = Math.ceil(DURACAO * 30) / 30;
const ENVIA = M.acha - 0.3;

// ---------------------------------------------------------------- F1 — as quatro malas
const COR = [["#7dbcd3", "#5a98b0"], ["#f2c063", "#d39a35"], ["#9fbf7a", "#7a9c56"], ["#e2705a", "#b8503d"]];
/** o que sai de cada mala (origem = boca da mala; a frente da mala tampa o que estiver abaixo de y=0) */
const Dentro: React.FC<{ n: number; a: number; u: number }> = ({ n, a, u }) => {
  if (n === 0) return <g transform={`translate(0 ${lerp(200, -190, u)}) rotate(${5 * s_(a * 5)})`}><Tunica34 s={1.05} /></g>;
  if (n === 1) return <g transform={`translate(0 ${lerp(300, 0, u)})`}>
    <Ze id="f7z" a={a} x={118} y={172} s={0.82} expr="sorri" vira={-0.3} maoD={[70, -230 + 14 * s_(a * 14)]} />
    <Bia id="f7b" a={a} x={-118} y={178} s={0.84} expr="sorri" vira={0.3} maoE={[-70, -232 - 14 * s_(a * 14)]} />
    <Rafa id="f7r" a={a} x={0} y={140} s={0.92} expr="sorri" /></g>;
  if (n === 2) return <g transform={`translate(0 ${lerp(200, -130, u)})`}><Nome34 nome="VOCÊ" ouro s={0.9} rot={4 * s_(a * 5) - 3} /></g>;
  return <g transform={`translate(0 ${lerp(220, 0, u)})`}>{[[-122, -30, 0.78], [122, -34, 0.78], [-52, -110, 0.8], [62, -124, 0.8], [4, -18, 1.15]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y - 8 * s_(a * 4 + i)})`}><CopoAgua34 s={s} a={a + i} luz={u * 0.8} /></g>)}</g>;
};
const mala = (n: number, t0: number, hit: number) => (a: number) => {
  const q = n === 3, sai = Easing.out(Easing.cubic)(k01(a, t0 - 0.25, t0 + 0.55)), x = lerp(640, q ? 1250 : 1385, sai), ms = lerp(0.95, 1.4, sai), u = q ? suave(a, M.deus - 0.12, M.deus + 0.3) : salta(a, t0 + 0.36, 0.34, 1.4), ok = a >= hit, luz = ok ? 1 : 0;
  const pulinho = ok ? 40 * abs(s_(Math.min(1, (a - hit) / 0.35) * Math.PI)) : 6 * abs(s_(a * 9)) * (1 - sai) + (q ? 12 * abs(s_(a * 5)) : 0), jx = lerp(2200, 1740, suave(a, M.deus - 0.2, M.deus + 0.25));
  return <V>
    <Ceu32 a={a} /><g transform="translate(1600 920) scale(1.3)" filter="url(#t2)"><PortaCeu s={1} abre={1} a={a} /></g><ellipse cx={1600} cy={520} rx={480} ry={480} fill="#fff6cf" opacity={0.6} filter="url(#bri2)" /><ChaoNuvem y={830} a={a} />
    {q && <g opacity={u}><path d={`M${x - 90} -200 L${x + 90} -200 L${x + 330} 900 L${x - 330} 900 Z`} fill="#fff3bf" opacity={0.75} /><ellipse cx={x} cy={520} rx={430} ry={430} fill="#fff3bf" opacity={0.85} filter="url(#bri2)" /></g>}
    <g filter="url(#t2)">
      <g transform="translate(960 900)"><Esteira34 a={a} /></g>
      <g transform="translate(700 894) scale(1.25)"><RaioX34 parte="fundo" luz={luz} a={a} /></g>
      {x < 1000 && <g transform={`translate(${x} ${890 - pulinho})`}><Mala34 s={ms} cor={COR[n][0]} cor2={COR[n][1]} adesivo={String(n + 1)} /></g>}
      <g transform="translate(700 894) scale(1.25)"><RaioX34 parte="frente" luz={luz} a={a} /></g>
      {x >= 1000 && <g transform={`translate(${x} ${890 - pulinho})`}><Mala34 s={ms} cor={COR[n][0]} cor2={COR[n][1]} adesivo={String(n + 1)} aberta={c01(u)}><Dentro n={n} a={a} u={u} /></Mala34></g>}
      {q && a > M.deus - 0.22 && <Ps id="f7j" a={a} k={2} x={jx} y={1180} s={2.15} {...JESUS2} expr="sorri" vira={-0.45} maoE={[-112, -168]} maoD={[34, -130]} />}
      <Ov id={`f7o${n}`} a={a} k={1} x={250} y={1250} s={2.35} expr={q ? (a > M.deus ? "doce" : "surpresa") : ok ? "ri" : "feliz"} vira={0.6} olho={[22, q && a > M.deus ? -10 : -4]} pulo={ok && !q ? 16 * abs(s_((a - hit) * 9)) : 0} maoE={q ? [-40, -122] : [-70, -110]} maoD={q ? (a > M.deus ? [42, -124] : [60, -100]) : ok ? [112, -212] : [118, -150]} />
    </g>
    {ok && <Impacto a={a} de={hit} x={700} y={160} r={190} n={11} />}
    {(u > 0.5 || ok) && <Brilhos a={a} pts={[[x - 320, 330, 30], [x + 320, 300, 34], [x + 40, 170, 24]]} />}
  </V>; };

// ---------------------------------------------------------------- F2 — celular
/** aparelho 312×572, centro na origem; children = o que aparece na tela (x -138..138, y -262..262) */
const Fone: React.FC<{ id: string; s: number; children: React.ReactNode }> = ({ id, s, children }) => <g transform={`scale(${s})`}><rect x={-156} y={-286} width={312} height={572} rx={44} fill="#2f2a3a" {...J27} strokeWidth={6} /><clipPath id={id}><rect x={-138} y={-262} width={276} height={524} rx={26} /></clipPath><rect x={-138} y={-262} width={276} height={524} rx={26} fill="#f3ead6" /><g clipPath={`url(#${id})`}>{children}</g><rect x={-138} y={-262} width={276} height={524} rx={26} fill="none" stroke={L} strokeWidth={3} /><rect x={-34} y={-276} width={68} height={8} rx={4} fill="#6b6478" /></g>;
/** a foto da mãe */
const Foto: React.FC<{ a: number; id: string }> = ({ a, id }) => <g><rect x={-140} y={-266} width={280} height={532} fill="#bfe0ec" /><circle cx={76} cy={-178} r={44} fill="#ffe08a" {...J27} /><path d="M-140 130 Q-40 70 60 120 Q110 100 140 118 L140 270 L-140 270 Z" fill="#a9c884" {...J27} /><Ps id={id} a={a} k={2} x={0} y={330} s={1.45} {...MAE30} expr="sorri" /></g>;

const foto = (a: number) => { const ent = salta(a, C.foto, 0.34, 1.3); return <V>
  <Sala33 janela={420} />
  <ellipse cx={1300} cy={560} rx={520} ry={520} fill="#fff3bf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><Rafa id="f7rf" a={a} x={770} y={1400} s={2.9} expr={a > M.fez - 0.5 ? "sorri" : "calmo"} vira={0.5} incl={4} olho={[20, -4]} maoE={[-46, -92]} maoD={[118, -178]} />
    <g transform={`translate(1275 ${lerp(900, 578, ent)}) rotate(${3 + 1.5 * s_(a * 2.4)})`}><Fone id="f7fa" s={1.35}><Foto a={a} id="f7m1" /></Fone><g transform="translate(-196 292)"><path d="M-24 -6 Q-22 -34 8 -32 L40 -26 Q62 -18 52 -4 Q44 6 22 0 Q44 8 40 24 Q30 40 2 32 Q-26 24 -24 -6 Z" fill="#d8a077" {...J27} strokeWidth={5} /></g></g>
    <Ov id="f7of" a={a} k={1} x={280} y={1290} s={2.45} expr="doce" vira={0.6} olho={[22, -10]} incl={4 + 2 * s_(a * 3)} maoE={[-42, -122]} maoD={[60, -126]} /></g>
  {[0, 1, 2].map((i) => { const k = k01(a, C.foto + 0.45 + i * 0.3, C.foto + 1.5 + i * 0.3); return k > 0 && k < 1 ? <g key={i} transform={`translate(${1520 + i * 60 + 20 * s_(a * 5 + i)} ${600 - 320 * k})`} opacity={1 - k * k}><Coracao32 s={0.45 + 0.1 * i} bate={0.5} /></g> : null; })}
</V>; };

const digita = (a: number) => { const t = "EU REPAREI.OBRIGADO", n = Math.round(t.length * k01(a, C.digita + 0.04, ENVIA - 0.08)), l1 = t.slice(0, Math.min(n, 11)), l2 = t.slice(11, n), env = suave(a, ENVIA, ENVIA + 0.22), aperta = a >= ENVIA - 0.04 && a < ENVIA + 0.14, tecla = a < ENVIA - 0.08 ? Math.floor(a * 15) % 21 : -1; return <V>
  <Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} />
  <ellipse cx={1220} cy={500} rx={640} ry={640} fill="#fff3bf" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform={`translate(1220 508) rotate(${-1.5 + s_(a * 2.2)})`}><Fone id="f7dg" s={1.6}>
      <rect x={-140} y={-266} width={280} height={82} fill="#5f9a7c" /><clipPath id="f7av"><circle cx={-92} cy={-224} r={29} /></clipPath><circle cx={-92} cy={-224} r={29} fill="#bfe0ec" /><g clipPath="url(#f7av)"><Ps id="f7m2" a={a} x={-92} y={-224 + 300 * 0.4} s={0.4} {...MAE30} expr="sorri" /></g><circle cx={-92} cy={-224} r={29} fill="none" stroke={L} strokeWidth={3} /><text x={-48} y={-209} fontFamily={FONTE.titulo} fontSize={46} fill="#fffaf0">MÃE</text>
      <g transform={`translate(0 ${lerp(20, -100, env)}) scale(${1 + 0.06 * s_(Math.PI * env)})`}>{n > 0 && <path d="M-130 -54 Q-130 -76 -108 -76 L108 -76 Q130 -76 130 -54 L130 58 L142 90 L104 80 L-108 80 Q-130 80 -130 58 Z" fill={a >= ENVIA ? "#cfe8b4" : "#fffaf0"} {...J27} />}
        <text y={-18} fontFamily={FONTE.titulo} fontSize={44} fill={L} textAnchor="middle">{l1}</text><text y={46} fontFamily={FONTE.titulo} fontSize={58} fill="#c8392b" textAnchor="middle">{l2}</text>
        {env >= 1 && <path d="M78 64 l8 8 l16 -18 M96 64 l8 8 l16 -18" stroke="#4b8fb8" strokeWidth={5} fill="none" />}</g>
      <rect x={-140} y={128} width={280} height={140} fill="#e2d6bd" stroke={L} strokeWidth={3} />{Array.from({ length: 21 }, (_, i) => <rect key={i} x={-130 + (i % 7) * 37.6} y={140 + Math.floor(i / 7) * 39} width={32} height={32} rx={6} fill={i === tecla ? "#f2c94c" : "#fffaf0"} stroke={L} strokeWidth={2.4} />)}
      <g transform={`translate(98 98) scale(${aperta ? 1.35 : 1})`}><circle r={27} fill={aperta ? "#f2c94c" : "#5f9a7c"} stroke={L} strokeWidth={3.4} /><path d="M-10 -12 L14 0 L-10 12 L-5 0 Z" fill="#fffaf0" /></g>
    </Fone></g>
    <Ov id="f7od" a={a} k={1} x={430} y={1300} s={2.9} expr={a >= ENVIA ? "ri" : "doce"} vira={0.6} olho={[24, -6]} incl={3 + 2 * s_(a * 3)} pulo={a >= ENVIA ? 20 * abs(s_((a - ENVIA) * 9)) : 0} maoE={a >= ENVIA ? [-92, -205] : [-40, -122]} maoD={a >= ENVIA ? [112, -212] : [46, -126]} /></g>
  {a >= ENVIA && <Brilhos a={a} pts={[[800, 250, 34], [1600, 300, 36], [860, 640, 26]]} />}
</V>; };

const mae = (a: number) => { const leu = a > M.ning - 0.12, ri = a > M.ning + 0.16, sob = suave(a, C.mae, C.loop); return <V>
  <Sala33 janela={1600} cor={["#fbe2c0", "#f3d0a2"]} />
  <ellipse cx={1180} cy={520} rx={640} ry={560} fill="#fff3bf" opacity={0.55 + 0.3 * sob} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="f7ma" a={a} k={2} x={1180} y={1370} s={3.05} {...MAE30} expr={ri ? "sorri" : leu ? "espanto" : "calmo"} vira={-0.15} incl={ri ? -5 : 0} lagrima={ri ? 1 : 0} maoE={[-40, -140]} maoD={[40, -140]} />
    <g transform={`translate(1180 ${926 - 8 * sob}) rotate(-3)`}><rect x={-100} y={-140} width={200} height={300} rx={28} fill="#5f9aa8" {...J27} strokeWidth={6} /><circle cx={-54} cy={-98} r={16} fill="#2f2a3a" {...J27} /><path d="M0 66 C-44 36 -40 0 -16 0 C-4 0 0 10 0 16 C0 10 4 0 16 0 C40 0 44 36 0 66 Z" fill="#e2453a" {...J27} /></g>
    {[-1, 1].map((l) => <circle key={l} cx={1180 + l * 108} cy={942 - 8 * sob} r={31} fill="#d8a077" {...J27} />)}
    <Ov id="f7om" a={a} k={1} x={470} y={1280} s={2.5} expr="doce" vira={0.7} olho={[24, -12]} incl={6} maoE={[-42, -122]} maoD={leu ? [120, -168] : [70, -130]} /></g>
  {leu && [0, 1, 2, 3].map((i) => { const k = k01(a, M.ning - 0.1 + i * 0.14, M.ning + 1.0 + i * 0.14); return k > 0 && k < 1 ? <g key={i} transform={`translate(${1180 + (i % 2 ? 1 : -1) * (270 + 70 * i)} ${780 - 420 * k})`} opacity={1 - k * k * k}><Coracao32 s={0.62} bate={0.5} /></g> : null; })}
</V>; };

// ---------------------------------------------------------------- emenda — a mala da esteira vira a mala da ovelha e a tela fica igual ao quadro 0
type El = React.ReactElement<{ children?: React.ReactNode }>;
const partes = (e: El) => React.Children.toArray(e.props.children) as El[];
/** usa as próprias peças da cena1 (céu, mala, ovelha, placa) e só desloca cada uma; com k=1 o deslocamento é zero */
const emenda = (a: number) => {
  const t = a - VOLTA, k = Easing.out(Easing.cubic)(k01(a, C.loop, VOLTA - 0.17)), quadro = cena1(t);
  if (k >= 1) return quadro;
  const [ceu, grupo, placa] = partes(quadro), [malaG, ovelha] = partes(grupo), j = 1 - k, f = lerp(0.52, 1, k);
  return <V>
    {ceu}
    <g transform={`translate(0 ${420 * k})`} filter="url(#t2)"><g transform="translate(960 900)"><Esteira34 a={a} /></g></g>
    <g filter="url(#t2)"><g transform={`translate(${1180 - 420 * j} ${1130 - 230 * j - 190 * s_(Math.PI * k)}) scale(${f}) translate(-1180 -1130)`}>{malaG}</g><g transform={`translate(${-190 * j} ${110 * j})`}>{ovelha}</g></g>
    <g transform={`translate(0 ${-430 * (1 - salta(a, C.loop + 0.08, 0.26, 1.3))})`}>{placa}</g>
  </V>; };

export const PLANOS_7: Plano[] = [
  { de: C.m1, virada: true, cam: push(1.0, 1.04, 960, 540, 1000, 560), cena: mala(0, C.m1 + 0.25, M.v1) },
  { de: C.m2, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: mala(1, C.m2, M.v2) },
  { de: C.m3, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: mala(2, C.m3, M.v3) },
  { de: C.m4, cam: push(1.0, 1.06, 960, 540, 1240, 540), cena: mala(3, C.m4, M.deus) },
  { de: C.foto, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: foto },
  { de: C.digita, cam: push(1.0, 1.04, 960, 540, 1200, 520), cena: digita },
  { de: C.mae, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: mae },
  { de: C.loop, cena: emenda },
];
export const APOIO_7: Ap[] = [
  { t: M.v1 - 1.05, txt: "O QUE VOCÊ *DEU*", ate: C.m2 - 0.02 }, { t: M.quem, txt: "QUEM VOCÊ *TROUXE*", ate: C.m3 - 0.02 }, { t: M.seu, txt: "O SEU *NOME*", ate: C.m4 - 0.02 }, { t: M.deus - 0.05, txt: "DEUS *VIU*", ate: C.foto - 0.02 },
  { t: T.F2, txt: "MANDA PRA *ALGUÉM*", ate: C.digita - 0.02 }, { t: M.ning - 0.05, txt: "ALGUÉM *REPAROU*", ate: C.loop - 0.03 },
];
export const SFX_7: Sfx[] = [
  { t: M.v1, sfx: "ding", forca: 0.45 }, { t: C.m2 + 0.36, sfx: "pop", forca: 0.4 }, { t: M.v2, sfx: "ding", forca: 0.45 }, { t: C.m3 + 0.36, sfx: "pop", forca: 0.4 }, { t: M.v3, sfx: "ding", forca: 0.45 },
  { t: M.deus - 0.1, sfx: "coral_brilho", forca: 0.5 }, { t: C.foto, sfx: "whoosh", forca: 0.35 }, { t: C.digita + 0.1, sfx: "caneta", forca: 0.3 }, { t: ENVIA, sfx: "whoosh", forca: 0.45 },
  { t: M.ning, sfx: "coracao", forca: 0.45 }, { t: C.loop, sfx: "whoosh", forca: 0.4 },
];
