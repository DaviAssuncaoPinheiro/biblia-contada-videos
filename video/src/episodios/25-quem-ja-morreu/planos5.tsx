// Ep. 25 — PARTE 5: item 3, a nuvem de testemunhas (Hebreus 12). Tudo de dia: pista de corrida, nuvem, galeria, cozinha.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, arco, tremor } from "../../estilo/dinamica";
import { Ceu2, Tenda2, Palmeira2, Nuvem2, Arvore2, Flores2, Tufos } from "../../estilo/v2/cenario2";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Brilhos, camEntre, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { c01, D, ET, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { ABEL5, ABRAAO5, Arca5, Arquibancada, Banco, Bastao, Binoculo, Cordeiro5, Elefante, FaixaTesta, Girafa, Gota, L, Medalha5, NOE5, OvelhaCorre, Pegada, Pipoca5, Pipoquinha, Pista, Portico, Quadro5, SARA5, MOISES5 } from "./elenco5";
import { Cozinha, FotoVo, Geladeira, Placa } from "./kit25";
import { FONTE } from "../../estilo/tintaPapel";

const s_ = Math.sin;
const M = {
  nuvem: w("I3", "nuvem"), hb: w("I3", "Hebreus"), nao0: w("I3", "Não"), assist: w("I3", "assistindo"),
  texto: w("I3b", "O"), nao: w("I3b", "não"), fala: w("I3b", "Fala"), correu: w("I3b", "correu"), exemplo: w("I3b", "exemplo"), abel: w("I3b", "Abel"), noe: w("I3b", "Noé"), abraao: w("I3b", "Abraão"),
  abib: w("I3c", "A"), nunca: w("I3c", "nunca"), vo: w("I3c", "vó"), vigia: w("I3c", "vigia"), gel: w("I3c", "geladeira"), e: w("I3c", "E"), olhar: w("I3c", "olhar"), pra: w("I3c", "pra", 2), jesus: w("I3c", "Jesus"),
};
const C = {
  p2: D(M.nuvem - 0.08), p3: D(M.nao0 - 0.06), p4: D(M.texto - 0.06), p5: D(M.fala - 0.06), p6: D(M.abel - 0.1), p9: D(M.abib - 0.06), p10: D(M.vo - 0.06), p11: D(M.e - 0.06), p12: D(M.olhar - 0.08),
};
const X_HIT = D(M.nao + 0.06);

// ---------------------------------------------------------------- P1 — "Três." a ovelha correndo de verdade
const cena1 = (a: number) => {
  const t = a - INI.i3, off = t * 620, pensa = k01(a, M.nuvem - 0.55, M.nuvem - 0.2);
  return (
    <V>
      <Pista a={a} off={off} id="1" />
      <OvelhaCorre id="r1" a={a} x={lerp(760, 940, k01(t, 0, 1.7))} y={926} s={2.45} ph={t * 13} olho={[14, -12 * pensa]} expr={pensa > 0.5 ? "surpresa" : "firme"} incl={3 - 9 * pensa} />
    </V>
  );
};

// ---------------------------------------------------------------- P2 — a nuvem enorme entra com a arquibancada
const cena2 = (a: number) => {
  const k = Easing.out(Easing.back(1.1))(k01(a, C.p2, C.p2 + 0.75)), t = a - INI.i3;
  const [sx, sy] = amassa(a, [C.p2 + 0.55], 0.05, 0.4);
  return (
    <V>
      <Pista a={a} off={t * 90 + 900} id="2" />
      <g filter="url(#t2)" transform={`translate(${lerp(2700, 1170, k)} ${lerp(330, 540, k) + 7 * s_(a * 2.2)}) scale(${sx} ${sy})`}>
        <ellipse cx={0} cy={40} rx={760} ry={430} fill="#fffaf0" opacity={0.45} filter="url(#bri2)" />
        <Arquibancada a={a} id="2" torce={0.5} />
      </g>
      <OvelhaCorre id="r2" a={a} x={270} y={928} s={1.85} ph={t * 12} olho={[18, -22]} expr="surpresa" vira={0.55} incl={-8} poeira />
      <Brilhos a={a} pts={[[500, 330, 26], [1830, 300, 34], [1000, 210, 22]]} />
      {ET("HB 12:1", M.hb, 1600, 190, 84, -3)}
    </V>
  );
};

// ---------------------------------------------------------------- P3 — a ideia errada: pipoca, binóculo e bandeirinha
const cena3 = (a: number) => {
  const band = salta(a, M.assist - 0.3, 0.35), ajeita = suave(a, M.assist - 0.15, M.assist + 0.15), pl = (i: number) => -16 * Math.abs(s_(a * 6 + i * 2));
  const fx = 1365, fy = 880 + pl(1);
  return (
    <V>
      <Ceu2 id="p5ceu3" />
      <Nuvem2 x={200 + a * 6} y={360} s={1.3} /><Nuvem2 x={620} y={620} s={0.8} />
      <g filter="url(#t2)">
        <Banco cx={1370} y={560} w={1040} h={120} n={9} seed={5} cor="#e3f0f6" />
        <Ps id="p5s31" a={a} k={2} x={1030} y={920 + pl(0)} s={1.65} {...ABEL5} expr="sorri" vira={-0.7} maoE={[-46, -150]} maoD={[30 + 8 * s_(a * 9), lerp(-150, -262, Math.abs(s_(a * 4.5)))]} frente={<g transform="translate(-14 -148)"><Pipoca5 s={1.15} /></g>} />
        <Ps id="p5s32" a={a} k={3} x={fx} y={fy} s={1.7} {...SARA5} expr="clama" vira={-0.55} maoE={band > 0 ? [-104, -318] : [-66, -128]} maoD={band > 0 ? [104, -318] : [66, -128]} />
        <Ps id="p5s33" a={a} k={4} x={1720} y={920 + pl(2)} s={1.65} {...NOE5} expr="espanto" vira={-0.9} incl={-6} maoE={[-32, -296]} maoD={[32, -296]} frente={<g transform="translate(-8 -298)"><Binoculo /></g>} />
        <Banco cx={1390} y={700} w={1010} h={96} n={10} seed={2} />
        <Banco cx={1400} y={850} w={900} h={110} n={8} seed={8} />
        {[0, 1, 2, 3].map((i) => { const p = (a * 1.1 + i * 0.27) % 1; return <Pipoquinha key={i} x={1000 - 120 * p - i * 14} y={640 - 130 * s_(Math.PI * p) + 190 * p * p} />; })}
        {band > 0 && <g transform={`translate(${fx} ${fy}) scale(${band})`}>
          <path d="M-190 -548 L-190 -738 M190 -548 L190 -738" stroke={L} strokeWidth={16} strokeLinecap="round" />
          <path d={`M-258 -790 Q0 ${-810 + 14 * s_(a * 8)} 258 -790 L252 -664 Q0 ${-684 + 14 * s_(a * 8)} -252 -664 Z`} fill="#f7d24a" stroke={L} strokeWidth={7} strokeLinejoin="round" />
          <text x={0} y={-712 + 6 * s_(a * 8)} fontFamily={FONTE.titulo} fontSize={70} fill="#b8432e" textAnchor="middle">VAI, OVELHA!</text>
        </g>}
      </g>
      <g filter="url(#t2)">
        <Ov id="p5s3o" a={a} k={1} x={430} y={1290} s={2.75} expr={a > M.assist ? "medo" : "surpresa"} vira={0.45} olho={[18, -20]} incl={lerp(-6, 7, ajeita)} orelha={ajeita * 0.8} maoE={[-60, -84]} maoD={[lerp(70, 92, ajeita) + ajeita * 4 * s_(a * 16), lerp(-70, -224, ajeita)]} objFrente={<g><FaixaTesta a={a} incl={lerp(-6, 7, ajeita)} />{ajeita > 0.4 && <g transform={`rotate(${lerp(-6, 7, ajeita)} 0 -134)`} opacity={0.85}>{[-1, 1].map((l) => <path key={l} d={`M${l * 52 - 12} -172 l8 -10 M${l * 52 - 2} -170 l8 -10 M${l * 52 + 8} -169 l8 -10`} stroke="#d8604a" strokeWidth={3.6} strokeLinecap="round" />)}</g>}</g>} />
        {a > M.assist && <Gota x={638} y={640 + 60 * k01(a, M.assist, M.assist + 0.8)} s={2.2} />}
      </g>
    </V>
  );
};

// ---------------------------------------------------------------- P4 — "não fala de plateia": X vermelho e a pipoca voa
const VOA = Array.from({ length: 46 }, (_, i) => ({ g: -Math.PI * (0.05 + 0.9 * ((i * 0.618) % 1)), v: 520 + ((i * 211) % 700), x: 620 + ((i * 397) % 1060), y: 480 + ((i * 131) % 260), r: (i * 67) % 360 }));
const cena4 = (a: number) => {
  const hit = a >= X_HIT, p = Math.max(0, a - X_HIT), x1 = Easing.out(Easing.cubic)(k01(a, X_HIT - 0.12, X_HIT)), x2 = Easing.out(Easing.cubic)(k01(a, X_HIT - 0.04, X_HIT + 0.08)), some = suave(a, M.nao + 0.7, C.p5);
  const [sx, sy] = amassa(a, [X_HIT], 0.09, 0.4);
  const traco = (x0: number, y0: number, x3: number, y3: number, k: number) => k > 0 && <g><path d={`M${x0} ${y0} L${lerp(x0, x3, k)} ${lerp(y0, y3, k)}`} stroke={L} strokeWidth={112} strokeLinecap="round" /><path d={`M${x0} ${y0} L${lerp(x0, x3, k)} ${lerp(y0, y3, k)}`} stroke="#e2453a" strokeWidth={86} strokeLinecap="round" /><path d={`M${x0 + 4} ${y0 - 18} L${lerp(x0, x3, k)} ${lerp(y0, y3, k) - 18}`} stroke="#f3a48f" strokeWidth={14} strokeLinecap="round" opacity={0.7} /></g>;
  return (
    <V>
      <Pista a={a} off={1800} id="4" />
      <g filter="url(#t2)" transform={`translate(1130 ${560 + 7 * s_(a * 2.2) + some * 30}) scale(${sx} ${sy})`}>
        <Arquibancada a={a} id="4" torce={hit ? 0 : 0.8} susto={hit} />
      </g>
      {hit && VOA.map((f, i) => { const x = f.x + Math.cos(f.g) * f.v * p * 0.9, y = f.y + s_(f.g) * f.v * p * 1.3 + 640 * p * p; return <g key={i} transform={`rotate(${f.r + p * 260} ${x} ${y})`}><Pipoquinha x={x} y={y} s={1.15} /></g>; })}
      <g>{traco(750, 300, 1530, 880, x1)}{traco(1530, 290, 750, 880, x2)}</g>
      {hit && <Impacto a={a} de={X_HIT} x={1140} y={590} r={430} n={14} />}
      <g filter="url(#t2)"><Ov id="p5s4o" a={a} k={1} x={250} y={935} s={1.85} expr={hit ? "surpresa" : "medo"} vira={0.5} olho={[18, -18]} incl={-6} reacao={hit && p < 0.5} maoE={[-70, -64]} maoD={[84, -130]} objFrente={<FaixaTesta a={a} incl={-6} />} /></g>
      {hit && p < 0.1 && <rect x={-200} y={-200} width={2400} height={1500} fill="#fffbe8" opacity={0.5 * (1 - p / 0.1)} />}
    </V>
  );
};

// ---------------------------------------------------------------- P5 — já correram: descem da nuvem, medalhas, pegadas, bastão
const GENTE = [
  { pre: ABRAAO5, x: 900, t: -0.02 }, { pre: SARA5, x: 1160, t: 0.14 }, { pre: MOISES5, x: 1420, t: 0.3 }, { pre: ABEL5, x: 1700, t: 0.46 },
];
const cena5 = (a: number) => {
  const passa = suave(a, M.exemplo - 0.1, M.exemplo + 0.3), chega = Easing.out(Easing.quad)(k01(a, M.correu + 0.1, M.exemplo - 0.05)), sobe = suave(a, M.correu - 0.3, M.exemplo);
  const sheepX = lerp(-280, 440, chega);
  const bx = lerp(900 - 100 * 1.5, sheepX + 236, passa);
  return (
    <V>
      <Pista a={a} off={2400} id="5" />
      <g filter="url(#t2)" opacity={1 - 0.3 * sobe}><g transform={`translate(${1420 + sobe * 140} ${lerp(360, 130, sobe) + 6 * s_(a * 2)}) scale(0.8)`}><Banco y={0} w={640} h={96} n={8} seed={3} /></g></g>
      <Portico x={610} y={830} w={330} h={470} a={a} />
      {Array.from({ length: 16 }, (_, i) => <Pegada key={i} x={640 + i * 66} y={930 + (i % 2) * 34} op={0.75 * k01(a, C.p5 + 0.1 + i * 0.04, C.p5 + 0.25 + i * 0.04)} />)}
      {GENTE.map((g, i) => {
        const t0 = C.p5 + g.t, k = k01(a, t0, t0 + 0.5), [x, y] = arco(a, t0, t0 + 0.5, [g.x + 190, 250], [g.x, 900], 120), [sx, sy] = amassa(a, [t0 + 0.5], 0.16, 0.34);
        return (
          <g key={i} filter="url(#t2)" opacity={k01(a, t0 - 0.02, t0 + 0.06)}>
            <Ps id={`p5s5${i}`} a={a} k={i} x={k < 1 ? x : g.x} y={k < 1 ? y : 900} ss={[sx, sy]} s={1.5} {...g.pre} expr={a > M.exemplo + 0.1 ? "fala" : "sorri"} vira={-0.55} incl={2 * s_(a * 2.4 + i)}
              maoE={k < 1 ? [-100, -290] : i === 0 ? [lerp(-100, -96, passa), lerp(-190, -150, passa)] : i === 2 ? [-90, -270 - 16 * s_(a * 8)] : [-56, -128]} maoD={k < 1 ? [100, -290] : i === 3 ? [86, -300 - 16 * s_(a * 9)] : [58, -128]}
              frente={<Medalha5 a={a} i={i} k={salta(a, M.correu - 0.1 + i * 0.09, 0.3)} />} />
            {k >= 1 && a < t0 + 0.9 && <Impacto a={a} de={t0 + 0.5} x={g.x} y={900} r={90} n={7} />}
          </g>
        );
      })}
      {a > M.correu + 0.1 && (chega < 1
        ? <OvelhaCorre id="r5" a={a} x={sheepX} y={928} s={2} ph={a * 13} olho={[16, -4]} maoD={[104, -148]} />
        : <g filter="url(#t2)"><Ov id="p5s5o" a={a} k={1} x={sheepX} y={928} s={2} expr="feliz" vira={0.6} olho={[16, -6]} maoD={[118, -112]} maoE={[-64, -70]} objFrente={<FaixaTesta a={a} />} /></g>)}
      <g filter="url(#t2)" transform={`translate(${bx} ${lerp(675, 700, passa) - 40 * s_(Math.PI * passa)})`}><Bastao s={1.25} rot={lerp(-24, -6, passa)} /></g>
      {passa > 0.9 && <Impacto a={a} de={M.exemplo + 0.3} x={bx} y={700} r={90} n={9} />}
      {ET("JÁ CORRERAM", M.correu, 1500, 200, 80, -2)}
    </V>
  );
};

// ---------------------------------------------------------------- P6 — galeria: ABEL, NOÉ, ABRAÃO
const QW = 530, QH = 668;
const Chao: React.FC<{ cor: string; y: number }> = ({ cor, y }) => <path d={`M-300 ${y} Q-80 ${y - 40} 40 ${y} T320 ${y - 10} L320 720 L-300 720 Z`} fill={cor} stroke={L} strokeWidth={4} />;
const QuadroAbel = (a: number) => (
  <g>
    <rect x={-270} y={0} width={540} height={QH} fill="#cbe4ee" /><Nuvem2 x={-150 + a * 8} y={110} s={0.8} /><Nuvem2 x={160} y={200} s={0.6} />
    <path d="M-290 420 Q-120 250 60 390 Q180 300 290 400 L290 500 L-290 500 Z" fill="#b9d39a" stroke={L} strokeWidth={3} />
    <Arvore2 x={-190} y={520} s={0.9} seed={7} />
    <Chao cor="#9dbb7c" y={490} />
    {/* altar de pedras com a oferta */}
    <g transform="translate(180 540)">{[[-44, 0], [0, 0], [44, 0], [-24, -34], [22, -34]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={30} ry={21} fill={i % 2 ? "#cdbfa6" : "#ddd0b4"} stroke={L} strokeWidth={4} />)}<path d={`M-6 -62 q${14 * s_(a * 3)} -30 0 -52 q${-14 * s_(a * 3)} -26 8 -50`} fill="none" stroke="#fffaf0" strokeWidth={13} strokeLinecap="round" opacity={0.85} /></g>
    {[[-200, 556, 0.62], [-120, 520, 0.46]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><Cordeiro5 a={a + i} /></g>)}
    <Flores2 pts={[[-230, 640], [-170, 668, 1.2], [200, 650, 1.1], [240, 610]]} /><Tufos pts={[[-60, 660, 1.3], [150, 668, 1.2]]} />
    <Ps id="p5abel" a={a} k={2} x={-6} y={662} s={1.55} {...ABEL5} expr="sorri" incl={5} maoE={[-42, -146]} maoD={[36, -140]} frente={<g transform="translate(2 -164)"><Cordeiro5 a={a} /></g>} />
  </g>
);
const QuadroNoe = (a: number) => (
  <g>
    <rect x={-270} y={0} width={540} height={QH} fill="#d7ebf0" />
    {["#e2705a", "#f0a84e", "#f7d24a", "#9ab86a", "#7fa3c4", "#9d82b5"].map((c, i) => <path key={c} d={`M${-250 + i * 16} 440 A${250 - i * 16} ${290 - i * 16} 0 0 1 ${250 - i * 16} 440`} fill="none" stroke={c} strokeWidth={17} />)}
    <g transform={`translate(${-60 + 40 * s_(a * 1.4)} ${96 + 10 * s_(a * 5)})`}><path d={`M0 0 q-26 ${-22 - 14 * s_(a * 12)} -48 -4 q24 14 48 4 q16 -30 42 -20 q-8 26 -42 20 Z`} fill="#fffaf0" stroke={L} strokeWidth={4} /></g>
    <Chao cor="#c9b483" y={520} />
    <g transform="translate(-20 526) scale(0.92)">
      <g transform="translate(-196 -190) scale(0.95)"><Girafa a={a} f={-1} /></g><g transform="translate(232 -190) scale(0.82)"><Girafa a={a} i={2} /></g>
      <Arca5 />
    </g>
    <g transform="translate(-190 620) scale(0.95)"><Elefante a={a} /></g><g transform="translate(206 632) scale(0.82)"><Elefante a={a + 1} f={-1} /></g>
    <Tufos pts={[[-240, 660, 1.3], [-90, 664, 1.1], [130, 662, 1.3]]} />
    <Ps id="p5noe" a={a} k={4} x={8} y={662} s={1.55} {...NOE5} expr="sorri" incl={-3} cajado maoD={[72, -150]} maoE={[-92, -250 - 12 * s_(a * 7)]} />
  </g>
);
const QuadroAbraao = (a: number) => (
  <g>
    <rect x={-270} y={0} width={540} height={QH} fill="#f9e6bc" /><circle cx={140} cy={130} r={56} fill="#fbe2a0" stroke={L} strokeWidth={4} /><Nuvem2 x={-120 - a * 6} y={180} s={0.7} />
    <path d="M-290 400 Q-140 300 0 390 Q130 290 290 380 L290 480 L-290 480 Z" fill="#eed29a" stroke={L} strokeWidth={3} />
    <path d="M-290 450 L290 430 L290 720 L-290 720 Z" fill="#e3bd7c" stroke={L} strokeWidth={4} />
    {/* estrada adiante */}
    <path d="M60 436 C20 470 170 500 120 560 C60 620 -10 650 -60 720 L230 720 C200 650 260 590 210 530 C170 490 80 470 84 436 Z" fill="#f6dfae" stroke={L} strokeWidth={4} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={[98, 156, 120][i]} cy={[486, 540, 612][i]} rx={8 + i * 3} ry={4 + i} fill="#c99a5e" />)}
    <Tenda2 x={-160} y={508} s={0.72} /><Palmeira2 x={204} y={500} s={0.62} espelha />
    {[[-220, 628], [-120, 668], [200, 668]].map(([x, y], i) => <path key={i} d={`M${x - 22} ${y} q4 -24 22 -18 q20 -6 22 18 Z`} fill="#cdbfa6" stroke={L} strokeWidth={3.4} />)}
    <Tufos pts={[[-200, 660, 1.2], [60, 668, 1], [240, 610, 1.1]]} cor="#8a7a45" />
    <Ps id="p5abr" a={a} k={5} x={-26} y={662} s={1.55} {...ABRAAO5} expr="sorri" incl={3} cajado maoD={[72, -150]} maoE={[-96, -196]} />
  </g>
);
const cena6 = (a: number) => {
  const q = [{ x: 380, t: M.abel, nome: "ABEL", c: QuadroAbel }, { x: 960, t: M.noe, nome: "NOÉ", c: QuadroNoe }, { x: 1540, t: M.abraao, nome: "ABRAÃO", c: QuadroAbraao }];
  return (
    <V>
      <Pista a={a} off={3400 + (a - C.p6) * 40} id="6" sol={false} />
      <rect x={-200} y={-200} width={2400} height={1500} fill="#fff4d8" opacity={0.22} />
      {q.map((it, i) => {
        const on = k01(a, it.t - 0.08, it.t + 0.08), ativo = on * (1 - k01(a, (q[i + 1]?.t ?? 99) - 0.08, (q[i + 1]?.t ?? 99) + 0.06)), ent = salta(a, C.p6 - 0.12 + i * 0.05, 0.28);
        const k = ent * (0.97 + 0.06 * ativo + 0.04 * (a >= it.t ? Math.exp(-7 * (a - it.t)) : 0));
        return (
          <g key={i}>
            {ativo > 0 && <ellipse cx={it.x} cy={596} rx={360} ry={430} fill="#fff1a8" opacity={0.9 * ativo} filter="url(#bri2)" />}
            <g filter="url(#t2)"><Quadro5 id={`g${i}`} x={it.x} y={262} w={QW} h={QH} k={k} luz={on}>{it.c(a)}</Quadro5></g>
            {on > 0 && <Placa x={it.x} y={888} w={it.nome.length > 4 ? 470 : 340} rot={i === 1 ? 1.5 : -1.5} linhas={[[`*${it.nome}*`, 100]]} s={salta(a, it.t - 0.02, 0.22, 2.2)} />}
            {a >= it.t && <Impacto a={a} de={it.t} x={it.x} y={888} r={230} n={10} />}
          </g>
        );
      })}
    </V>
  );
};

// ---------------------------------------------------------------- P9 — a cozinha: na ponta dos pés, abrindo a geladeira
const Pudim: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <ellipse cx={0} cy={4} rx={62} ry={12} fill="#fffaf0" stroke={L} strokeWidth={4} />
    <path d="M-42 2 L-30 -44 Q0 -56 30 -44 L42 2 Q0 14 -42 2 Z" fill="#f0c768" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M-30 -44 Q0 -58 30 -44 Q32 ${-24 + 2 * s_(a * 6)} 24 -26 Q18 -38 10 -34 Q4 -16 -4 -28 Q-12 -36 -18 -24 Q-30 -22 -30 -44 Z`} fill="#a85a28" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <ellipse cx={0} cy={-46} rx={9} ry={3.4} fill="#6b3f24" />
  </g>
);
const fundoCozinha = (a: number) => (
  <g transform="translate(-60 -40) scale(1.06)"><Cozinha a={a} retrato={false} gel={false} luz={0.14} /></g>
);
const cena9 = (a: number) => {
  const abre = suave(a, C.p9 + 0.15, C.p9 + 0.6), pega = suave(a, M.nunca + 0.15, M.nunca + 0.55), pe = suave(a, C.p9, C.p9 + 0.3);
  const s = 2.45, ox = 860, oy = 1035 - 34 * pe;
  const hx = lerp(84, 136, abre) - 40 * pega, hy = lerp(-150, -150, abre) + 20 * pega;
  return (
    <V>
      {fundoCozinha(a)}
      <g filter="url(#t2)" transform="translate(700 396)"><path d="M0 -150 L-60 -86 M0 -150 L60 -86" stroke={L} strokeWidth={4} /><FotoVo id="p5f9" w={190} h={230} /></g>
      <g filter="url(#t2)" transform="translate(1420 1040)"><Geladeira a={a} s={1.3} abre={abre} /></g>
      {abre > 0.1 && <path d="M1250 480 L1600 480 L1500 1070 L820 1070 Z" fill="#fff6c8" opacity={0.3 * abre} />}
      <g filter="url(#t2)">
        <Ov id="p5o9" a={a} k={1} x={ox} y={oy} s={s} expr={pega > 0.5 ? "ri" : "doce"} vira={0.55} olho={[18, lerp(-2, 4, pega)]} incl={lerp(2, 9, abre) - 6 * pega} rot={4 * abre} maoE={[-30 + 8 * s_(a * 8), -150]} maoD={[hx, hy]} objFrente={<g transform={`translate(${Math.min(hx, 162) + 16} ${hy - 4}) scale(${salta(a, M.nunca, 0.25)})`}><Pudim a={a} /></g>} />
        {[0, 1].map((i) => <path key={i} d={`M${ox - 210 - i * 40} ${1010 - i * 46} q-34 ${-8} -52 ${14}`} stroke={L} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6 * pe * Math.abs(s_(a * 8 + i))} />)}
      </g>
      <Brilhos a={a} pts={[[1300, 560, 24], [1560, 500, 30], [1230, 880, 20]]} />
    </V>
  );
};

// ---------------------------------------------------------------- P10 — flagrante: a foto sorri (parada), bochecha cheia
const cena10 = (a: number) => {
  const olha = suave(a, M.vigia - 0.05, M.vigia + 0.1), ri = suave(a, M.gel, M.gel + 0.3);
  const masc = a < M.vigia ? s_(a * 20) : 0;
  const incl = lerp(2, -5, olha) + 7 * ri, vira = lerp(0.1, 0.55, olha) - 0.45 * ri;
  const [sx, sy] = amassa(a, [M.vigia], 0.08, 0.34);
  return (
    <V>
      {fundoCozinha(a)}
      <g filter="url(#t2)" transform="translate(1390 640)"><path d="M0 -300 L-90 -196 M0 -300 L90 -196" stroke={L} strokeWidth={5} /><circle cx={0} cy={-300} r={9} fill={L} /><FotoVo id="p5f10" w={330} h={400} /></g>
      <g filter="url(#t2)" transform="translate(190 1100)"><Geladeira a={a} s={1.35} abre={1} /></g>
      <g filter="url(#t2)">
        <Ov id="p5o10" a={a} k={2} x={690} y={1248} s={3.2} ss={[sx, sy]} expr={ri > 0.5 ? "doce" : olha > 0.5 ? "surpresa" : "ri"} reacao={a > M.vigia && a < M.vigia + 0.6} vira={vira} olho={[lerp(2, 18, olha) * (1 - ri), lerp(4, -12, olha) * (1 - ri)]} incl={incl} orelha={olha * 0.5} maoE={[-48, -104]} maoD={[48, -104]}
          objFrente={<g>
            <g transform={`rotate(${incl} 0 -134) translate(${vira * 16} 0)`}>
              {/* bochecha cheia (estufa pra fora do rosto) + migalhas */}
              <path d={`M54 -192 C${82 + masc * 3} -190 ${86 + masc * 3} -146 50 -144`} fill="#fff7ea" stroke={L} strokeWidth={4} strokeLinecap="round" /><ellipse cx={60} cy={-167} rx={12} ry={8} fill="#f2b7a6" opacity={0.85} />
              <circle cx={-12} cy={-154} r={4} fill="#a85a28" /><circle cx={6} cy={-148} r={3} fill="#f0c768" /><circle cx={18} cy={-156} r={3.6} fill="#a85a28" />
              {ri > 0.4 && <path d="M-20 -163 Q0 -146 20 -163 Q10 -156 0 -156 Q-10 -156 -20 -163 Z" fill="#fff" stroke={L} strokeWidth={3} strokeLinejoin="round" />}
            </g>
            <g transform="translate(0 -102) scale(0.82)"><Pudim a={a} /></g>
          </g>} />
        {ri > 0 && <Gota x={922} y={480 + 70 * k01(a, M.gel, M.gel + 0.9)} s={2.4} />}
      </g>
      <Placa x={1400} y={152} w={950} rot={-1.6} linhas={[["TUA VÓ", 80], ["*NÃO TÁ TE VIGIANDO*", 84]]} s={salta(a, M.vigia - 0.02, 0.26, 2)} />
    </V>
  );
};

// ---------------------------------------------------------------- P11 — "o versículo seguinte diz pra onde olhar": correndo, o rolo vira
const cena11 = (a: number) => {
  const t = a - C.p11, k = salta(a, w("I3c", "versiculo") - 0.1, 0.35), prox = suave(a, w("I3c", "seguinte") - 0.05, w("I3c", "seguinte") + 0.35), frente = suave(a, M.olhar - 0.45, M.olhar - 0.2);
  return (
    <V>
      <Pista a={a} off={4200 + t * 720} id="11" />
      <OvelhaCorre id="r11" a={a} x={lerp(520, 640, k01(a, C.p11, C.p12))} y={926} s={2.35} ph={t * 13.5} olho={[lerp(-10, 18, frente), lerp(8, -10, frente)]} vira={lerp(0.1, 0.75, frente)} expr={frente > 0.5 ? "feliz" : "surpresa"} incl={lerp(8, -3, frente)} />
      {k > 0 && <g transform={`translate(1390 ${480 + 9 * s_(a * 3)}) scale(${k}) rotate(3)`} filter="url(#t2)">
        <ellipse rx={420} ry={360} fill="#fff1b8" opacity={0.8} filter="url(#bri2)" />
        <rect x={-290} y={-230} width={580} height={460} fill="#fbf1d6" stroke={L} strokeWidth={6} />
        {[-238, 238].map((y) => <g key={y}><rect x={-322} y={y - 26} width={644} height={52} rx={26} fill="#dcaa48" stroke={L} strokeWidth={6} /><circle cx={-330} cy={y} r={22} fill="#a86b3c" stroke={L} strokeWidth={5} /><circle cx={330} cy={y} r={22} fill="#a86b3c" stroke={L} strokeWidth={5} /></g>)}
        <text x={0} y={-118} fontFamily={FONTE.titulo} fontSize={84} fill="#3b2416" textAnchor="middle">HEBREUS 12</text>
        {[-66, -30, 6].map((y, i) => <path key={y} d={`M-220 ${y} L${[220, 190, 210][i]} ${y}`} stroke="#8a6c58" strokeWidth={11} strokeLinecap="round" opacity={0.35} />)}
        <g opacity={1 - prox}><text x={-224} y={104} fontFamily={FONTE.titulo} fontSize={80} fill="#b8432e">1</text>{[76, 112, 148].map((y) => <path key={y} d={`M-150 ${y} L210 ${y}`} stroke="#8a6c58" strokeWidth={11} strokeLinecap="round" opacity={0.35} />)}</g>
        {prox > 0 && <g><path d={`M-240 108 L${-240 + 480 * prox} 104`} stroke="#f7d24a" strokeWidth={128} opacity={0.8} /><text x={0} y={140} fontFamily={FONTE.titulo} fontSize={104} fill="#3b2416" textAnchor="middle" opacity={prox}>VERSO 2 →</text></g>}
      </g>}
      {prox > 0.9 && <Impacto a={a} de={w("I3c", "seguinte") + 0.35} x={1390} y={580} r={300} n={10} />}
    </V>
  );
};

// ---------------------------------------------------------------- P12 — "pra Jesus": a linha de chegada
const FITA = D(M.jesus - 0.04);
const cena12 = (a: number) => {
  const corre = k01(a, C.p12, M.jesus + 0.15), chega = corre >= 1, sx0 = lerp(120, 1060, Easing.out(Easing.quad)(corre)), luz = suave(a, C.p12, M.jesus), rompe = k01(a, FITA, FITA + 0.4), abre = suave(a, C.p12 + 0.1, M.jesus);
  return (
    <V>
      <Pista a={a} off={5600 + Easing.out(Easing.quad)(corre) * 500} id="12" sol={false} />
      <ellipse cx={1520} cy={560} rx={lerp(400, 900, luz)} ry={lerp(360, 720, luz)} fill="#fff1a8" opacity={0.85 * (0.4 + 0.6 * luz)} filter="url(#bri2)" />
      {Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2 + a * 0.14; return <path key={i} d={`M1540 540 L${1540 + Math.cos(g - 0.06) * 1900} ${540 + s_(g - 0.06) * 1900} L${1540 + Math.cos(g + 0.06) * 1900} ${540 + s_(g + 0.06) * 1900} Z`} fill="#ffe08a" opacity={0.36 * luz} />; })}
      <Portico x={1560} y={840} w={620} h={600} a={a} />
      <g filter="url(#t2)"><Ps id="p5j12" a={a} k={3} x={1575} y={962} s={1.9} {...JESUS2} expr="sorri" vira={-0.6} incl={-3 + s_(a * 2)} maoE={[lerp(-80, -142, abre), lerp(-150, -236, abre)]} maoD={[lerp(70, 128, abre), lerp(-150, -250, abre)]} /></g>
      {/* a fita da chegada se abre */}
      {[[560, 1], [1340, -1]].map(([x, l], i) => <g key={i}><path d={`M${x} 770 Q${x + l * lerp(200, 70, rompe)} ${lerp(786, 900, rompe) + 30 * s_(a * 9 + i) * rompe} ${x + l * lerp(392, 130, rompe)} ${lerp(774, 1000, rompe)}`} fill="none" stroke={L} strokeWidth={30} strokeLinecap="round" /><path d={`M${x} 770 Q${x + l * lerp(200, 70, rompe)} ${lerp(786, 900, rompe) + 30 * s_(a * 9 + i) * rompe} ${x + l * lerp(392, 130, rompe)} ${lerp(774, 1000, rompe)}`} fill="none" stroke="#e2453a" strokeWidth={20} strokeLinecap="round" /></g>)}
      {!chega
        ? <OvelhaCorre id="r12" a={a} x={sx0} y={930} s={2.15} ph={a * 13.5} olho={[18, -12]} expr="feliz" incl={-5} />
        : <g filter="url(#t2)"><Ov id="p5o12" a={a} k={1} x={sx0} y={930} s={2.15} expr="doce" vira={0.6} olho={[16, -14]} incl={-6 + 2 * s_(a * 3)} maoE={[-96, -150]} maoD={[108, -168]} pulo={14 * Math.abs(s_(a * 7))} objFrente={<FaixaTesta a={a} incl={-6} />} /></g>}
      {a >= FITA && Array.from({ length: 26 }, (_, i) => { const p = a - FITA, x = 960 + Math.cos(-0.2 - (i * 0.11)) * (260 + (i * 97) % 500) * p * 1.6, y = 720 + s_(-0.2 - (i * 0.11)) * (300 + (i * 61) % 500) * p * 1.6 + 420 * p * p; return <rect key={i} x={x} y={y} width={20} height={12} fill={["#e2453a", "#f7d24a", "#7fa3c4", "#9ab86a", "#fffaf0"][i % 5]} stroke={L} strokeWidth={2.4} transform={`rotate(${i * 47 + p * 400} ${x} ${y})`} />; })}
      {a >= FITA && <Impacto a={a} de={FITA} x={960} y={770} r={150} n={12} />}
      <Brilhos a={a} pts={[[1180, 420, 34], [1860, 330, 30], [1870, 760, 24], [820, 360, 22]]} />
      <Placa x={1415} y={142} w={950} rot={-1.4} linhas={[["OLHANDO PRA *JESUS*", 92]]} s={salta(a, M.pra - 0.04, 0.28, 2)} />
      {ET("HB 12:2", M.jesus, 1765, 912, 66, -3)}
    </V>
  );
};

export const PLANOS_5: Plano[] = [
  { de: INI.i3, virada: true, cam: push(1.0, 1.05, 960, 580, 960, 600), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.04, 960, 540, 1020, 540), cena: cena2 },
  { de: C.p3, cam: (a) => camEntre(a, M.assist - 0.15, M.assist + 0.25, [1.0, 960, 540], [1.07, 980, 540]), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.04, 960, 540, 1020, 560), tremor: (a) => tremor(a, [X_HIT], 16, 0.36), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.04, 960, 560, 940, 580), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.02, 960, 540, 960, 540), cena: cena6 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 560, 1040, 600), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.04, 960, 540, 960, 540), cena: cena10 },
  { de: C.p11, cam: push(1.0, 1.04, 960, 540, 1000, 540), cena: cena11 },
  { de: C.p12, cam: (a) => camEntre(a, C.p12, M.jesus + 0.1, [1.1, 920, 600], [1.0, 960, 540]), cena: cena12 },
];
export const APOIO_5: Ap[] = [
  { t: INI.i3 + 0.15, txt: "E A *NUVEM DE TESTEMUNHAS*?" }, { t: M.nao0 - 0.05, txt: "É O CÉU TE *ASSISTINDO*?" }, { t: M.texto - 0.05, txt: "NÃO FALA DE *PLATEIA*" }, { t: M.fala - 0.05, txt: "QUEM DEIXOU O *EXEMPLO*", ate: C.p6 - 0.05 },
  { t: M.abib - 0.05, txt: "A BÍBLIA *NUNCA* DIZ ISSO", ate: C.p11 - 0.05 }, { t: M.e - 0.05, txt: "E *PRA ONDE* OLHAR?", ate: C.p12 - 0.05 },
];
export const SFX_5: Sfx[] = [
  { t: INI.i3 + 0.1, sfx: "corrida", forca: 0.35 }, { t: C.p2, sfx: "whoosh", forca: 0.45 }, { t: C.p2 + 0.5, sfx: "coral_brilho", forca: 0.4 },
  { t: C.p3, sfx: "multidao", forca: 0.3 }, { t: M.assist - 0.28, sfx: "pop", forca: 0.45 },
  { t: X_HIT - 0.04, sfx: "carimbo_forte", forca: 0.6 }, { t: X_HIT + 0.06, sfx: "whoosh", forca: 0.3 },
  { t: C.p5 + 0.5, sfx: "tum", forca: 0.35 }, { t: C.p5 + 0.96, sfx: "tum", forca: 0.3 }, { t: M.correu, sfx: "tilintar", forca: 0.35 }, { t: M.exemplo + 0.28, sfx: "ding", forca: 0.4 },
  { t: M.abel, sfx: "pop", forca: 0.45 }, { t: M.noe, sfx: "pop", forca: 0.45 }, { t: M.abraao, sfx: "pop", forca: 0.45 },
  { t: C.p9 + 0.15, sfx: "porta", forca: 0.4 }, { t: M.nunca + 0.1, sfx: "pop", forca: 0.3 }, { t: M.vigia, sfx: "boing", forca: 0.35 }, { t: M.gel + 0.2, sfx: "risadinha", forca: 0.3 },
  { t: C.p11, sfx: "corrida", forca: 0.35 }, { t: w("I3c", "seguinte"), sfx: "pagina", forca: 0.45 }, { t: FITA, sfx: "whoosh", forca: 0.4 }, { t: M.jesus, sfx: "sinos_alegria", forca: 0.45 },
];
void c01; void Pipoca5;
