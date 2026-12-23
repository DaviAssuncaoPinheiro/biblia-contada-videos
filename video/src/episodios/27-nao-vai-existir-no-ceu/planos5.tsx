// Ep. 27 — PARTE 5, item 3 "MAR": o pulo que congela · Ap 21:1 · o mar esvaziando · João em Patmos · literal ou imagem · o mar se abre.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, balanco, Velocidade } from "../../estilo/dinamica";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Cajado2 } from "../../estilo/v2/ovelha2";
import { Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Brilhos, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { HOMEM, MOCO, MULHER } from "../14-trombetas-nao-sao-o-fim/elenco";
import { Sentado4 } from "../26-como-e-o-inferno/elenco4";
import { boca, c01, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Folha26, JOAO, Praia27, Ref26 } from "./kit27";
import { Baia, Baldinho, Boia, Canal, Concha, Escuros, Estrela, GuardaSol, Ilha, MarAberto, OndaAlta, OutraMargem, PedraBanco, PeixeMala, PlacaVara, Siri } from "./elenco5";

const L = MASC.linha, s_ = Math.sin;
const M = {
  tres: w("I3", "Três"), mar: w("I3", "mar"), quem: w("I3", "Quem"), na: w("I3", "na"), triste: w("I3", "triste"),
  apo: w("I3b", "Apocalipse"), e2: w("I3b", "e", 2), omar: w("I3b", "mar"), ja: w("I3b", "já"), existe: w("I3b", "existe"),
  so: w("I3c", "Só"), ilha: w("I3c", "ilha"), pra: w("I3c", "Pra"), mar3: w("I3c", "mar"), que2: w("I3c", "que", 2), sep: w("I3c", "separava"),
  lit: w("I3d", "literal"), img: w("I3d", "imagem"), cris: w("I3d", "cristãos"), disc: w("I3d", "discordam"), mas: w("I3d", "Mas"), la: w("I3d", "lá"), nada: w("I3d", "nada"), sepd: w("I3d", "separa"), ning: w("I3d", "ninguém"),
};
const C = {
  b: D(M.quem - 0.06), c: D(M.apo - 0.06), d: D(M.ja - 0.08), e: D(M.so - 0.06), f: D(M.pra - 0.06), g: D(M.que2 - 0.06), h: D(M.lit - 0.06), i: D(M.mas - 0.06), j: D(M.la - 0.06),
};
const hop = (a: number, f: number, amp: number) => amp * Math.abs(s_(a * f));

/** ovelha de praia: óculos, boia de patinho e balde, tudo no mesmo grupo */
type Praieira = { a: number; id: string; x: number; y: number; s: number; rot?: number; ss?: [number, number]; expr?: React.ComponentProps<typeof Ov>["expr"]; torto?: number; vira?: number; incl?: number; passo?: number; sentada?: boolean; maoE?: [number, number]; maoD?: [number, number]; balde?: boolean; lagrima?: number; orelha?: number };
const Banhista: React.FC<Praieira> = ({ a, id, x, y, s, rot = 0, ss = [1, 1], torto = 0, vira = 0, incl = 0, sentada, maoE = [-124, -120], maoD = [130, -130], balde = true, expr = "ri", ...p }) => {
  const by = sentada ? -56 : -76;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * ss[0]} ${s * ss[1]})`}>
    <Boia y={by} rot={torto * 8} />
    <Ov {...p} id={id} a={a} x={0} y={0} expr={expr} vira={vira} incl={incl} sentada={sentada} maoE={maoE} maoD={maoD} />
    <Boia frente y={by} rot={torto * 8} />
    <Escuros torto={torto} vira={vira} incl={incl} oy={sentada ? 18 : 0} />
    {balde && <g transform={`translate(${maoE[0] - 6} ${maoE[1] - 6})`}><Baldinho rot={10 * s_(a * 9)} /></g>}
  </g>;
};
const Beira: React.FC<{ a: number }> = ({ a }) => <g filter="url(#t2)">
  <GuardaSol x={1700} y={960} s={1.25} a={a} /><Estrela x={300} y={990} s={1.2} rot={-12} /><Concha x={1500} y={1010} s={1.3} /><Concha x={140} y={900} cor="#fff3c4" /><Estrela x={1120} y={890} s={0.6} rot={20} />
  <g transform="translate(1440 920)"><path d="M-160 20 L60 -14 L190 34 L-40 72 Z" fill="#a9d6ea" {...{ stroke: L, strokeWidth: 5, strokeLinejoin: "round" }} /><path d="M-106 12 L4 60 M-44 2 L74 52 M18 -8 L134 44" stroke="#fffaf0" strokeWidth={13} /></g>
</g>;

// ---------------------------------------------------------------- 1 — "Três: mar": a ovelha vem correndo, toda equipada
const cA = (a: number) => {
  const k = k01(a, INI.i3, C.b + 0.1), x = lerp(120, 700, k), pulo = hop(a - INI.i3, 11, 42);
  return <V>
    <Praia27 id="p5a" a={a} /><Beira a={a} />
    {[0, 1, 2, 3].map((i) => { const t = INI.i3 + 0.25 + i * 0.38; return <Poeira key={i} a={a} de={t} x={lerp(120, 700, k01(t, INI.i3, C.b + 0.1)) - 90} y={1035} s={1.1} />; })}
    <Velocidade a={a} de={INI.i3 + 0.3} ate={C.b} x={x - 200} y={760} r={60} n={6} abre={120} />
    <g filter="url(#t2)"><Banhista a={a} id="p5oa" x={x} y={1045 - pulo} s={2.55} rot={8} vira={0.35} passo={s_(a * 11)} maoD={[126, -150 - 40 * s_(a * 11)]} maoE={[-122, -126 + 30 * s_(a * 11)]} /></g>
    <Brilhos a={a} pts={[[1180, 560, 22], [860, 640, 18], [1560, 620, 24]]} />
  </V>;
};
// ---------------------------------------------------------------- 2 — o salto… congela no "triste"… e cai sentada
const FREEZE = M.triste - 0.02, CAI = M.triste + 0.46, CHAO = CAI + 0.24;
const cB = (a: number) => {
  const tm = a < CAI ? Math.min(a, FREEZE) : FREEZE + (a - CAI);
  const salto = Easing.out(Easing.quad)(k01(a, M.na - 0.05, FREEZE)), cai = Easing.in(Easing.quad)(k01(a, CAI, CHAO)), sent = a >= CHAO;
  const corre = k01(a, C.b, M.na - 0.05);
  const x = lerp(lerp(440, 640, corre), 900, salto) + 40 * cai, y = lerp(lerp(1045 - hop(a, 11, 40) * (1 - salto), 800, salto), 985, cai);
  const [sx, sy] = amassa(a, [CHAO], 0.26, 0.42), parada = a >= FREEZE && a < CAI;
  return <V>
    <Praia27 id="p5b" a={tm} /><Beira a={tm} />
    {parada && <g stroke="#fffaf0" strokeWidth={11} strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x - 320 - (i % 2) * 60} ${y - 480 + i * 100} l${110 + (i % 3) * 30} 30`} />)}</g>}
    <ellipse cx={x} cy={lerp(1050, 990, cai)} rx={200 - 60 * salto * (1 - cai)} ry={24} fill={L} opacity={0.14} />
    <g filter="url(#t2)">
      <Banhista a={parada ? FREEZE : a} id="p5ob" x={x} y={y} s={2.4} ss={[sx, sy]} rot={sent ? 0 : lerp(lerp(8, 22, salto), 0, cai)} sentada={sent}
        vira={parada || sent ? 0 : 0.35} passo={a < M.na ? s_(a * 11) : 0.8} expr={a < FREEZE ? "ri" : a < CAI ? "surpresa" : sent ? "triste" : "medo"} torto={sent ? salta(a, CHAO, 0.2, 2) : 0} lagrima={sent ? suave(a, CHAO, CHAO + 0.3) * 0.7 : 0} orelha={sent ? 0.8 : 0}
        maoD={sent ? [104, -52] : [150, -210]} maoE={sent ? [-108, -56] : [-150, -200]} balde={!sent} />
      {sent && <g transform={`translate(${x - 390} ${950}) rotate(104) scale(2.3)`}><Baldinho /></g>}
    </g>
    <Poeira a={a} de={CHAO} x={x} y={985} s={2.6} />
  </V>;
};
// ---------------------------------------------------------------- 3 — Apocalipse 21:1 na folha; o mar começa a baixar
const cC = (a: number) => {
  const nivel = 1 - 0.24 * suave(a, M.e2, C.d), e = salta(a, C.c + 0.04, 0.3, 1.4), baixa = a > M.omar;
  return <V>
    <Baia id="p5c" a={a} nivel={nivel} />
    <g filter="url(#t2)">
      <Banhista a={a} id="p5oc" x={470} y={1140} s={2.65} vira={baixa ? -0.1 : 0.6} expr={baixa ? "surpresa" : "doce"} maoD={[128, -108]} maoE={[-126, -112 + 6 * s_(a * 3)]} orelha={0.5 * suave(a, M.omar, M.existe)} />
    </g>
    <g transform={`translate(1365 ${lerp(1400, 560, e)})`}><Folha26 titulo="APOCALIPSE 21:1" w={900} h={620} rot={1.2} linhas={[{ txt: "E O *MAR*", tam: 116, m: suave(a, M.e2 - 0.05, M.omar + 0.3) }, { txt: "JÁ NÃO EXISTE", tam: 102, m: suave(a, M.ja, M.existe + 0.3) }]} /></g>
  </V>;
};
// ---------------------------------------------------------------- 4 — a banheira esvazia; siri e peixe de malinha sem entender
const cD = (a: number) => {
  const nivel = lerp(0.62, 0, Easing.inOut(Easing.quad)(k01(a, C.d, M.existe + 0.5))), olha = a < M.existe ? -1 : s_((a - M.existe) * 7) > 0 ? 1 : -1;
  return <V>
    <Baia id="p5d" a={a} nivel={nivel} ralo={[930, 800]} />
    <g filter="url(#t2)">
      <Banhista a={a} id="p5od" x={390} y={1050} s={2.2} vira={0.6} incl={7} expr="surpresa" maoD={[132, -150]} maoE={[-122, -110]} />
      <Siri x={1350} y={960} s={1.45} a={a} olha={olha} />
      <PeixeMala x={1720} y={990} s={1.4} a={a} />
    </g>
    {[0, 1, 2].map((i) => { const t = M.existe + i * 0.22, q = k01(a, t, t + 0.3); return q > 0 && q < 1 && <path key={i} transform={`translate(${900 + i * 34} ${560 + 230 * q * q}) scale(1.5)`} d="M0 -30 q26 40 0 56 q-26 -16 0 -56 z" fill="#bfe0f0" stroke={L} strokeWidth={4} />; })}
    {["?", "?"].map((q, i) => { const k = salta(a, M.existe - 0.1 + i * 0.2, 0.25, 2.4); return k > 0 && <g key={i} transform={`translate(${[1350, 1720][i]} ${[640, 660][i]}) rotate(${i ? 10 : -10}) scale(${k})`}><text fontFamily="sans-serif" fontWeight={900} fontSize={130} textAnchor="middle" fill="#f2b934" stroke={L} strokeWidth={14} paintOrder="stroke">{q}</text></g>; })}
  </V>;
};
// ---------------------------------------------------------------- 5 — João velho, sozinho na ilha de Patmos; os amigos lá longe
const Amigos: React.FC<{ a: number; x: number; y: number; s: number; gap?: number }> = ({ a, x, y, s, gap = 130 }) => <g>
  {[MULHER, HOMEM, MOCO].map((p, i) => <Ps key={i} id={`p5am${i}${Math.round(s * 100)}`} a={a} k={i + 4} x={x + (i - 1) * gap * s * 1.3} y={y - hop(a + i * 0.4, 5, 7) * s} s={s} {...p} expr={i === 1 ? "triste" : "calmo"} vira={-0.5} maoE={[-96 + 22 * s_(a * 8 + i * 2), -318]} />)}
</g>;
const cE = (a: number) => {
  const vem = suave(a, C.e + 0.15, M.ilha), senta = a >= M.ilha + 0.05, ox = lerp(1450, 915, vem);
  return <V>
    <MarAberto id="p5e" a={a} />
    <g filter="url(#t2)"><OutraMargem x={1450} y={505} s={1.05} /><Amigos a={a} x={1350} y={525} s={0.48} /></g>
    <Ilha a={a} dir={1230} />
    <g filter="url(#t2)">
      <PedraBanco x={590} y={900} s={1.15} />
      <Sentado4 {...JOAO} id="p5je" a={a} k={2} x={590} y={912} s={2.25} expr="triste" vira={0.65} incl={4} maoE={[-30, -148]} maoD={[62, -150 + 2 * s_(a * 2)]} />
      <Ov id="p5oe" a={a} k={1} x={ox} y={senta ? 955 : 955 - hop(a, 10, 22)} s={2} sentada={senta} passo={senta ? 0 : s_(a * 10)} vira={senta ? -0.45 : -0.7} incl={senta ? -15 * suave(a, M.ilha + 0.05, M.ilha + 0.55) : 0} expr="triste" orelha={0.6} maoE={senta ? [-84, -86] : undefined} />
    </g>
    <Ref26 x={1450} y={170} txt="AP 1:9" s={1.4 * salta(a, M.ilha - 0.25, 0.28)} rot={3} />
  </V>;
};
// ---------------------------------------------------------------- 6 — ele estende a mão… e a onda no meio
const cF = (a: number) => {
  const est = suave(a, C.f, M.pra + 0.45), onda = lerp(0.16, 1, salta(a, M.mar3 - 0.1, 0.4, 1.2));
  return <V>
    <MarAberto id="p5f" a={a} />
    <g filter="url(#t2)"><OutraMargem x={1560} y={830} s={1.35} /><Amigos a={a} x={1545} y={850} s={1.02} gap={105} /></g>
    <g filter="url(#t2)"><OndaAlta x={1140} y={940} k={onda} a={a} /></g>
    <Ilha a={a} dir={900} />
    <g filter="url(#t2)">
      <Ov id="p5of" a={a} k={1} x={250} y={975} s={1.85} sentada vira={0.6} incl={9} expr="triste" orelha={0.7} />
      <PedraBanco x={610} y={905} s={1.1} />
      <Sentado4 {...JOAO} id="p5jf" a={a} k={2} x={610} y={918} s={2.3} expr="triste" vira={0.85} incl={5 * est} maoE={[-40, -146]} maoD={[lerp(62, 150, est), lerp(-150, -232, est) + 3 * s_(a * 5)]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- 7 — close: o mar refletido nos olhos
const cG = (a: number) => {
  const l = suave(a, M.sep - 0.1, C.h), vira = 0.3, dx = vira * 10;
  return <V>
    <MarAberto id="p5g" a={a} y={460} />
    <g filter="url(#t2)"><OutraMargem x={1700} y={500} s={0.62} /><Amigos a={a} x={1690} y={512} s={0.27} /></g>
    <g filter="url(#t2)">
      <g transform="translate(1230 1880) scale(4.5)">
        <Pessoa2 {...JOAO} id="p5jg" expr="triste" vira={vira} incl={-4} lagrima={l} maoE={[-60, -130]} maoD={[60, -130]} />
        <g transform="rotate(-4 0 -246)">{[-20 * 1 + dx, 20 * (1 - 0.25 * vira) + dx - 1].map((x, i) => <g key={i}>
          <path d={`M${x - 5.6} -297 q2.8 -2.4 5.6 0 t5.6 0 q-0.6 7.6 -5.6 7.6 q-5 0 -5.6 -7.6 Z`} fill="#7cc0d8" />
          <path d={`M${x - 4.4} -294 q2.2 -1.8 4.4 0 t4.4 0`} fill="none" stroke="#fffdf6" strokeWidth={1.1} strokeLinecap="round" />
          <circle cx={x - 2.2} cy={-301} r={1.9} fill="#fff" />
        </g>)}</g>
      </g>
      <Ov id="p5og" a={a} k={5} x={620} y={1405} s={3.3} rot={9} incl={10} vira={0.55} expr={a > M.sep ? "chora" : "triste"} orelha={0.8} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- 8 — literal ou imagem? numa boa, e a ovelha vira a cabeça
const CLARA: Partial<Pessoa2Props> = { mulher: true, tunica: "#6f9fb5", faixa: null, cabeloTipo: "longo", cabelo: "#2f1e15", pele: "#b27a54" };
const RUI: Partial<Pessoa2Props> = { tunica: "#e8a14b", faixa: null, cabeloTipo: "curto", cabelo: "#8a4a26", pele: "#f8d3b4" };
const Gola: React.FC<{ c: string }> = ({ c }) => <path d="M-26 -243 L0 -212 L26 -243" fill={c} stroke={L} strokeWidth={3.8} strokeLinejoin="round" />;
const cH = (a: number) => {
  const olha = a < M.lit - 0.1 ? 0 : a < M.img - 0.1 ? -1 : a < M.cris - 0.1 ? 1 : a < M.disc ? (s_((a - M.cris) * 8) > 0 ? -1 : 1) : 0;
  const ri = a >= M.disc + 0.1, pl = salta(a, M.lit - 0.08, 0.28, 2), pi = salta(a, M.img - 0.08, 0.28, 2);
  const ombro = (t: number) => (a > t ? s_(Math.PI * k01(a, t, t + 0.55)) : 0), om = ombro(M.disc);
  return <V>
    <Praia27 id="p5h" a={a} /><Beira a={a} />
    <g filter="url(#t2)">
      <PlacaVara x={320} y={lerp(640, 430, c01(pl))} mao={[lerp(440, 330, c01(pl)), 650]} txt="*LITERAL*" k={pl} rot={-4 + balanco(a, [M.lit], 5)} />
      <PlacaVara x={1600} y={lerp(640, 430, c01(pi))} mao={[lerp(1480, 1590, c01(pi)), 650]} txt="*IMAGEM*" k={pi} rot={4 + balanco(a, [M.img], 5)} cor="#fff3c4" />
      <Ps id="p5cl" a={a} k={2} x={590} y={1120} s={2.1} {...CLARA} expr={ri ? "sorri" : "fala"} boca={boca(a, "I3d") * (a < M.img - 0.1 ? 1 : 0.3)} vira={0.55} incl={ri ? 5 : 0} maoE={[lerp(-72, -124, c01(pl)), -224]} maoD={[86 + 26 * om, -150 - 60 * om]} frente={<Gola c="#fffaf0" />} />
      <Ps id="p5ru" a={a} k={3} x={1330} y={1120} s={2.1} {...RUI} expr={ri ? "sorri" : a > M.img - 0.1 ? "fala" : "calmo"} boca={boca(a, "I3d")} vira={-0.55} incl={ri ? -5 : 0} maoD={[lerp(72, 124, c01(pi)), -224]} maoE={[-86 - 26 * om, -150 - 60 * om]}
        frente={<><Gola c="#fbeed4" /><g fill="none" stroke={L} strokeWidth={3.6}><circle cx={-24} cy={-298} r={15} /><circle cx={11} cy={-298} r={15} /><path d="M-9 -300 q3 -4 5 0" /></g></>} />
      <Ov id="p5oh" a={a} k={1} x={960} y={1125 - 26 * om} s={2.05} vira={olha * 0.9} incl={olha * 7} olho={[olha * 18, 0]} expr={ri ? "ri" : "surpresa"} maoE={[-66 - 40 * om, -62 - 74 * om]} maoD={[66 + 40 * om, -62 - 74 * om]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- 9 e 10 — o mar se abre; eles correm e se abraçam
const ABRE0 = M.la - 0.02, ABRE1 = M.nada + 0.35, SOLTA = M.nada + 0.05, CORRE = M.nada + 0.2, ABRACO = M.ning - 0.05;
const Vara: React.FC<{ x: number; y: number; rot: number }> = ({ x, y, rot }) => <g transform={`translate(${x} ${y}) rotate(${rot})`}><g transform="scale(2.3 2.5)"><Cajado2 x={0} /></g></g>;
const cI = (a: number) => {
  const est = suave(a, C.i + 0.3, M.la - 0.2), brilho = suave(a, M.mas, C.j);
  return <V>
    <Canal id="p5i" a={a} abre={0.07 * suave(a, C.i + 0.9, C.j)} />
    <ellipse cx={960} cy={560} rx={300} ry={220} fill="#fff6c8" opacity={0.75 * brilho} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p5i3" a={a} k={5} x={1640} y={860} s={1.75} {...MOCO} expr="calmo" vira={-0.6} maoE={[-96 + 20 * s_(a * 8), -318]} />
      <Ps id="p5i1" a={a} k={4} x={1465} y={1040} s={2.1} {...MULHER} expr={a > M.la - 0.3 ? "espanto" : "triste"} vira={-0.6} maoE={[lerp(-70, -136, est), lerp(-128, -224, est)]} />
      <Ps id="p5i2" a={a} k={6} x={1830} y={1060} s={2.1} {...HOMEM} expr="calmo" vira={-0.6} maoE={[-106, -296 + 14 * s_(a * 7)]} />
      <Vara x={590} y={1045} rot={2} />
      <Ps id="p5i0" a={a} k={2} x={440} y={1040} s={2.3} {...JOAO} expr={a > M.la - 0.3 ? "espanto" : "triste"} vira={0.7} maoD={[66, -158]} maoE={[-66, -128]} />
      <Ov id="p5oi" a={a} k={1} x={180} y={1080} s={1.85} vira={0.7} incl={-6} expr={a > M.la - 0.4 ? "surpresa" : "doce"} maoD={[lerp(70, 140, est), lerp(-62, -160, est)]} />
    </g>
  </V>;
};
const Coracao: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => s <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 40 C-60 0 -50 -44 -22 -44 Q-6 -44 0 -26 Q6 -44 22 -44 C50 -44 60 0 0 40 Z" fill="#e2705a" stroke={L} strokeWidth={6} strokeLinejoin="round" />;
const cJ = (a: number) => {
  const abre = suave(a, ABRE0, ABRE1), corre = Easing.inOut(Easing.quad)(k01(a, CORRE, ABRACO)), junto = a >= ABRACO, ap = salta(a, ABRACO, 0.3, 2);
  const passo = junto ? 0 : hop(a, 13, 34) * (a > CORRE ? 1 : 0), [sx, sy] = amassa(a, [ABRACO], 0.1, 0.4), bal = junto ? 2 * s_((a - ABRACO) * 5) : 0;
  const jx = lerp(440, 815, corre), mx = lerp(1465, 1135, corre), cai = Easing.in(Easing.quad)(k01(a, SOLTA, SOLTA + 0.45));
  return <V>
    <Canal id="p5j" a={a} abre={Math.max(0.07, abre)} />
    {junto && <g opacity={0.5 * c01(ap)} transform={`translate(960 620) rotate(${a * 12})`}>{Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 0 L-60 -900 L60 -900 Z" fill="#ffe9a0" transform={`rotate(${(i * 360) / 14})`} />)}</g>}
    <g filter="url(#t2)">
      <Ps id="p5j3" a={a} k={5} x={lerp(1640, 1450, corre)} y={lerp(860, 940, corre) - hop(a + 0.2, 9, junto ? 26 : 10)} s={1.75} {...MOCO} expr={a > SOLTA ? "sorri" : "calmo"} vira={-0.5} maoE={[-112, -300]} maoD={[112, -300]} />
      <Ps id="p5j2" a={a} k={6} x={lerp(1830, 1640, corre)} y={1050 - passo * 0.8} s={2.05} {...HOMEM} expr={a > SOLTA ? "sorri" : "calmo"} vira={-0.5} rot={a > CORRE && !junto ? -7 : 0} maoE={[-110, -240 - 40 * s_(a * 6)]} />
      <Vara x={590 + 40 * cai} y={1045 + 20 * cai} rot={2 - 90 * cai} />
      <Ov id="p5oj" a={a} k={1} x={lerp(180, 390, corre)} y={1075 - (a > CORRE ? hop(a - CORRE, 8.5, junto ? 110 : 60) : 0)} s={1.9} vira={0.6} incl={junto ? 8 * s_(a * 8.5) : 0} expr={a > CORRE ? "ri" : "surpresa"} maoE={a > CORRE ? [-120, -190] : undefined} maoD={a > CORRE ? [124, -200] : [120, -150]} />
      {/* o abraço */}
      <Ps id="p5j1" a={a} k={4} x={mx} y={1060 - passo} s={2.3} ss={[sx, sy]} rot={junto ? -3 + bal : a > CORRE ? -8 : 0} {...MULHER} expr={junto ? "sorri" : "clama"} lagrima={junto ? 0.5 : 0} vira={junto ? -0.3 : -0.6} incl={junto ? -7 : 0}
        maoE={junto ? [-70, -170] : [lerp(-136, -150, corre), -214]} maoD={junto ? [84, -150] : [lerp(70, 130, corre), lerp(-128, -220, corre)]} />
      <Ps id="p5j0" a={a} k={2} x={jx} y={1060 - passo} s={2.35} ss={[sx, sy]} rot={junto ? 3 + bal : a > CORRE ? 8 : 0} {...JOAO} expr={junto ? "sorri" : a > SOLTA ? "chora" : "espanto"} lagrima={a > SOLTA ? 0.6 : 0} vira={junto ? 0.3 : 0.7} incl={junto ? 7 : 0}
        maoE={junto ? [-60, -160] : [lerp(-66, -100, corre), lerp(-128, -220, corre)]} maoD={junto ? [134, -196] : [lerp(96, 146, corre), lerp(-170, -224, corre)]} />
      {junto && <g transform={`rotate(${-3 + bal} ${mx} 1060)`} fill="none" strokeLinecap="round">
        {(() => { const p = `M${mx - 96} 570 C${mx - 190} 660 ${mx - 300} 660 ${jx - 56} 618`; return <><path d={p} stroke={L} strokeWidth={70} /><path d={p} stroke={MULHER.tunica} strokeWidth={60} /><circle cx={jx - 62} cy={616} r={31} fill="#ecbd96" stroke={L} strokeWidth={8} /></>; })()}
      </g>}
    </g>
    {[0, 1, 2, 3, 4].map((i) => { const t = ABRACO + i * 0.13, q = k01(a, t, t + 1.3); return <g key={i} opacity={1 - q * q}><Coracao x={[960, 780, 1140, 870, 1050][i] + 24 * s_(a * 4 + i)} y={[190, 230, 220, 150, 140][i] - 70 * q} s={[1, 0.6, 0.7, 0.45, 0.5][i] * salta(a, t, 0.25, 2)} /></g>; })}
    {abre > 0.6 && <Brilhos a={a} pts={[[350, 380, 30], [1600, 360, 28], [620, 250, 22], [1330, 240, 24], [960, 430, 18]]} />}
  </V>;
};

export const PLANOS_5: Plano[] = [
  { de: INI.i3, virada: true, cam: push(1.0, 1.05, 960, 540, 960, 580), cena: cA },
  { de: C.b, cam: push(1.0, 1.06, 960, 540, 960, 600), cena: cB },
  { de: C.c, cam: push(1.0, 1.04, 960, 540, 960, 560), cena: cC },
  { de: C.d, cam: push(1.0, 1.06, 960, 540, 960, 640), cena: cD },
  { de: C.e, cam: push(1.0, 1.07, 960, 540, 860, 580), cena: cE },
  { de: C.f, cam: push(1.0, 1.05, 960, 540, 960, 580), cena: cF },
  { de: C.g, cam: push(1.0, 1.07, 960, 540, 1040, 540), cena: cG },
  { de: C.h, cam: push(1.0, 1.05, 960, 540, 960, 580), cena: cH },
  { de: C.i, cam: push(1.0, 1.05, 960, 540, 960, 580), cena: cI },
  { de: C.j, cam: push(1.0, 1.08, 960, 540, 960, 590), cena: cJ },
];
export const APOIO_5: Ap[] = [
  { t: M.quem - 0.05, txt: "E AGORA, *PRAIA*?", ate: C.c - 0.05 },
  { t: M.ja - 0.05, txt: "ADEUS, *ONDINHA*?", ate: C.e - 0.05 },
  { t: M.so + 0.1, txt: "PRESO NA ILHA DE *PATMOS*", ate: C.f - 0.05 },
  { t: M.pra - 0.05, txt: "O MAR ERA A *DISTÂNCIA*", ate: C.h - 0.05 },
  { t: M.cris - 0.05, txt: "E TÁ TUDO BEM *DISCORDAR*", ate: C.i - 0.05 },
  { t: M.mas - 0.05, txt: "MUITA GENTE LÊ *ASSIM*", ate: M.nada - 0.05 },
  { t: M.nada - 0.05, txt: "NADA MAIS VAI *SEPARAR*", ate: INI.i4 - 0.1 },
];
export const SFX_5: Sfx[] = [
  { t: INI.i3 + 0.15, sfx: "passaros", forca: 0.3 }, { t: M.mar, sfx: "pop", forca: 0.4 }, { t: M.na - 0.05, sfx: "whoosh", forca: 0.45 }, { t: FREEZE, sfx: "boing", forca: 0.4 }, { t: CHAO, sfx: "baque", forca: 0.5 },
  { t: C.c + 0.04, sfx: "pagina", forca: 0.4 }, { t: M.e2, sfx: "marca_texto", forca: 0.4 }, { t: C.d, sfx: "gota", forca: 0.5 }, { t: M.existe, sfx: "pop", forca: 0.35 }, { t: M.existe + 0.3, sfx: "gota", forca: 0.4 },
  { t: C.e, sfx: "vento_seco", forca: 0.3 }, { t: M.mar3 - 0.1, sfx: "whoosh", forca: 0.5 }, { t: C.g, sfx: "gota", forca: 0.3 },
  { t: M.lit - 0.08, sfx: "pop", forca: 0.4 }, { t: M.img - 0.08, sfx: "pop", forca: 0.4 }, { t: M.disc + 0.1, sfx: "risadinha", forca: 0.3 },
  { t: ABRE0, sfx: "coral_brilho", forca: 0.55 }, { t: SOLTA + 0.4, sfx: "tum", forca: 0.3 }, { t: ABRACO, sfx: "abraco", forca: 0.55 }, { t: ABRACO + 0.1, sfx: "sinos_alegria", forca: 0.4 },
];
