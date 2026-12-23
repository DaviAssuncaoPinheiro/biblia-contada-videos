// Ep. 36 — PARTE 2: item 1, NUNCA PROMETEU FÁCIL (I1–I1f). Paulo preso no navio, a tempestade, o recado do anjo, o navio quebra e os 276 chegam na praia.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { Elmo4 } from "../35-o-que-jesus-nunca-fez/elenco4";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { ANJO33, Campo27, FundoRaios, GENERAL30, J27, JESUS2, MarBravo36, MARUJO36, Navio36, OndaFrente36, PAULO34, Placa, Praia27, Rafa, Sala33, Tabua36 } from "./kit36";
import { Bacia2, Barquinho2, Boia2, Calendario2, Caminho2, Conves2, Coracao2, Corrente2, Dedos2, Gotas2, Recado2, Toalha2 } from "./elenco2";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const P = {
  facil: w("I1", "fácil."), que: w("I1", "que"), paulo: w("I1b", "Paulo"), preso: w("I1b", "preso,"), roma: w("I1b", "Roma."), e: w("I1b", "E"), durou: w("I1b", "durou"), que2: w("I1b", "que"),
  ai: w("I1c", "Aí"), anjo: w("I1c", "anjo"), olha: w("I1c", "E"), ninguem: w("I1c", "ninguém"), vai: w("I1c", "vai"), morrer: w("I1c", "morrer."), mas: w("I1c", "Mas"), perder: w("I1c", "perder."),
  repara: w("I1d", "Repara."), navio: w("I1d", "navio."), ele: w("I1d", "Ele"), pessoas: w("I1d", "pessoas."),
  quebrou: w("I1e", "quebrou."), so: w("I1e", "Só"), seis: w("I1e", "seis"), chegaram: w("I1e", "chegaram"), umas: w("I1e", "Umas"), outras: w("I1e", "Outras,"), madeira: w("I1e", "madeira."),
  talvez: w("I1f", "Talvez"), tq: w("I1f", "quebrou"), emprego: w("I1f", "emprego."), casam: w("I1f", "casamento."), o3: w("I1f", "O", 4), plano: w("I1f", "plano"), mas2: w("I1f", "Mas"), voce: w("I1f", "Você", 3), praia: w("I1f", "praia."),
};
const C = {
  p2: D(P.paulo - 0.08), p3: D(P.preso - 0.08), p4: D(P.e - 0.08), p5: D(P.que2 - 0.08), p6: D(P.ai - 0.08), p7: D(P.olha - 0.08), p8: D(P.mas - 0.08),
  p9: D(P.repara - 0.08), p10: D(P.ele - 0.08), p11: D(T.I1e - 0.08), p12: D(P.so - 0.08), p13: D(P.chegaram - 0.08), p14: D(P.umas - 0.08), p15: D(P.outras - 0.08),
  p16: D(P.talvez - 0.08), p17: D(P.emprego - 0.2), p18: D(P.o3 - 0.08), p19: D(P.mas2 - 0.08), p20: D(P.voce - 0.08),
};
const QUEBRA = P.quebrou;
const Luz: React.FC<{ x: number; y: number; rx: number; ry?: number; op?: number; cor?: string }> = ({ x, y, rx, ry = rx, op = 0.8, cor = "#fff3bf" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={op} filter="url(#bri2)" />;
const Soldado: React.FC<Omit<React.ComponentProps<typeof Ps>, "frente">> = (p) => <Ps {...GENERAL30} {...p} frente={<Elmo4 />} />;

// ---------------------------------------------------------------- P1 — FÁCIL? o caminho retinho e florido vira ladeira
const c1 = (a: number) => { const sobe = Easing.out(Easing.back(1.2))(k01(a, P.que - 0.12, P.que + 0.45)), h = 640 * sobe, anda = suave(a, INI.i1, P.que), susto = a > P.que; return <V>
  <Campo27 id="p21" />
  <Caminho2 h={h} a={a} />
  <g filter="url(#t2)">
    <Rafa id="p2c1r" a={a} k={3} x={lerp(640, 880, anda)} y={1350 - 14 * abs(s_(a * 9)) * (1 - anda)} s={2.95} expr={susto ? "espanto" : "sorri"} vira={0.55} olho={[20, susto ? -14 : 0]} maoE={[-70, susto ? -190 : -120]} maoD={[70, susto ? -200 : -140]} />
    <Ov id="p2o1" a={a} k={1} x={lerp(160, 380, anda)} y={1030} s={1.95} pulo={susto ? 0 : 22 * abs(s_(a * 9))} expr={susto ? "surpresa" : "ri"} vira={0.6} olho={[22, susto ? -16 : 0]} maoD={susto ? [118, -200] : [80, -90]} maoE={[-70, -80]} />
  </g>
  <Placa x={1500} y={180} w={620} rot={-2} linhas={[["FÁCIL?", 170]]} s={salta(a, INI.i1 + 0.1, 0.3)} />
  {susto && <path d={`M1220 270 L${1220 + 560 * k01(a, P.facil, P.facil + 0.25)} ${270 - 180 * k01(a, P.facil, P.facil + 0.25)}`} stroke="#d8392b" strokeWidth={a >= P.facil ? 26 : 0} strokeLinecap="round" />}
</V>; };
// ---------------------------------------------------------------- P2 — Paulo no navio (médio no convés)
const c2 = (a: number) => { const b = 8 * s_(a * 3); return <V>
  <Conves2 a={a} mastro={1660} />
  <g filter="url(#t2)">
    <Ps id="p2c2p" a={a} k={2} x={1060} y={1420 + b} s={3.15} {...PAULO34} expr="sorri" vira={-0.4} maoE={[-84, lerp(-130, -212, suave(a, C.p2, P.paulo + 0.4))]} maoD={[60, -124]} />
    <Ov id="p2o2" a={a} k={1} x={440} y={1050 - b} s={2.3} expr="feliz" vira={0.6} olho={[22, -10]} maoD={[118, lerp(-90, -176, suave(a, C.p2, C.p2 + 0.4))]} maoE={[-70, -80]} incl={4 * s_(a * 4)} />
  </g>
</V>; };
// ---------------------------------------------------------------- P3 — preso, indo pra Roma (soldado segura a corrente; a ovelha ajuda a segurar o peso)
const c3 = (a: number) => { const u = suave(a, C.p3, C.p4), px = lerp(520, 560, u), sx = lerp(1460, 1420, u), dy = 6 * s_(a * 3.4), p: [number, number] = [px + 92 * 2.7, 1320 - 140 * 2.7], g: [number, number] = [sx - 92 * 2.6, 1320 - 146 * 2.6], m: [number, number] = [990, 930 + dy]; return <V>
  <Conves2 a={a} mastro={null} />
  <g filter="url(#t2)">
    <Ps id="p2c3p" a={a} k={2} x={px} y={1320} s={2.7} {...PAULO34} expr="calmo" vira={0.4} maoD={[92, -140]} maoE={[-60, -120]} />
    <Soldado id="p2c3s" a={a} k={5} x={sx} y={1320} s={2.6} expr="firme" vira={-0.5} maoE={[-92, -146]} maoD={[60, -124]} />
    <Ov id="p2o3" a={a} k={1} x={990} y={1060 + dy} s={1.75} expr="triste" vira={-0.4} olho={[-20, -14]} incl={5 * s_(a * 3)} maoE={[-52, -80]} maoD={[52, -80]} />
    <Corrente2 de={p} ate={m} barriga={34} n={7} /><Corrente2 de={m} ate={g} barriga={34} n={7} />
    {[-1, 1].map((l) => <circle key={l} cx={990 + l * 100} cy={928 + dy} r={22} fill="#fffaf0" {...J27} />)}
  </g>
  {a > P.roma - 0.2 && <g transform={`translate(990 170) scale(${salta(a, P.roma - 0.2, 0.25)}) rotate(-2)`}><path d="M-250 -100 L190 -104 L280 0 L192 100 L-246 104 Z" fill="#f3e2b8" {...J27} strokeWidth={9} /><text x={-10} y={52} fontFamily={FONTE.titulo} fontSize={150} fill={L} textAnchor="middle">ROMA</text></g>}
</V>; };
// ---------------------------------------------------------------- P4 — a tempestade (geral: onda grande levanta atrás do navio)
const c4 = (a: number) => { const u = suave(a, C.p4, C.p5), r = 7 * s_(a * 3.6); return <V>
  <MarBravo36 a={a} y={720} amp={70} />
  <g transform={`translate(${lerp(-520, 40, u)} ${lerp(180, 0, u)})`}><path d="M-600 1100 C-300 700 -100 160 420 130 C760 110 860 330 700 440 C690 330 560 300 500 370 C420 480 520 720 820 900 L820 1200 L-600 1200 Z" fill="#5b9fbc" {...J27} strokeWidth={9} /><path d="M40 560 C160 300 300 200 480 190 C640 186 730 280 716 350 M-120 760 C0 520 90 420 190 350" fill="none" stroke="#eaf6f8" strokeWidth={22} strokeLinecap="round" />{[[700, 450], [760, 380], [640, 480], [800, 300]].map(([x, y], i) => <circle key={i} cx={x + 14 * s_(a * 8 + i)} cy={y + 12 * s_(a * 7 + i * 2)} r={22 - i * 3} fill="#eaf6f8" {...J27} strokeWidth={3} />)}</g>
  <g filter="url(#t2)"><g transform={`translate(1150 ${860 + 30 * s_(a * 3.6)}) rotate(${r}) scale(1.12)`}><Navio36 parte="fundo" a={a} />
    <Ps id="p2c4p" a={a} k={2} x={140} y={-60} s={1.25} {...PAULO34} expr="espanto" vira={-0.6} maoE={[-88, -230]} maoD={[80, -150]} />
    <Ov id="p2o4" a={a} k={1} x={-240} y={-60} s={1.55} expr="medo" vira={-0.6} olho={[-22, -14]} maoE={[-104, -210]} maoD={[60, -110]} />
    <Navio36 parte="frente" a={a} /></g></g>
  <OndaFrente36 a={a * 1.3} y={1030} amp={60} />
</V>; };
// ---------------------------------------------------------------- P5 — quatorze dias (calendário dispara de 1 a 14)
const c5 = (a: number) => { const n = 1 + Math.floor(13 * suave(a, C.p5 + 0.1, C.p6 - 0.3)), vira = n < 14 ? (a * 8) % 1 : 0, r = 2.4 * s_(a * 3.2); return <V>
  <MarBravo36 a={a * 1.6} y={760} amp={70} />
  <g filter="url(#t2)">
    <g transform={`translate(1210 560) rotate(${r})`}><Calendario2 n={n} vira={vira} /></g>
    {Array.from({ length: 6 }, (_, i) => { const p = (a * 0.9 + i / 6) % 1; return n < 14 && <g key={i} transform={`translate(${1430 + 600 * p} ${420 - 260 * s_(p * 3) + i * 40}) rotate(${p * 500 + i * 60})`}><path d="M-60 -50 L58 -54 L62 50 L-56 54 Z" fill="#fffaf0" {...J27} /><path d="M-30 -10 L30 -12 M-30 18 L16 16" stroke="#a08f78" strokeWidth={8} strokeLinecap="round" /></g>; })}
    <Ov id="p2o5" a={a} k={1} x={480} y={1070} s={2.55} rot={2 * r} expr={n >= 14 ? "triste" : "surpresa"} vira={0.6} olho={[24, -8]} maoD={[118, -164]} maoE={[-80, -90]} />
  </g>
  <OndaFrente36 a={a * 1.5} y={1050} amp={54} />
</V>; };
// ---------------------------------------------------------------- P6 — um anjo fala com Paulo
const c6 = (a: number) => { const d = Easing.out(Easing.cubic)(k01(a, C.p6, P.anjo + 0.35)); return <V>
  <Conves2 a={a} mastro={null} />
  <Luz x={1360} y={lerp(-100, 460, d)} rx={460} ry={620} op={0.95} />
  <g filter="url(#t2)">
    <Ps id="p2c6a" a={a} k={4} x={1400} y={lerp(400, 1250, d) + 14 * s_(a * 2.6)} s={2.6} {...ANJO33} expr="sorri" vira={-0.5} maoE={[-104, -178]} maoD={[62, -130]} />
    <Ps id="p2c6p" a={a} k={2} x={460} y={1390} s={2.85} {...PAULO34} expr={a > P.anjo ? "sorri" : "espanto"} vira={0.55} olho={[20, -8]} incl={-4} maoD={[40, -196]} maoE={[-30, -190]} />
    <Ov id="p2o6" a={a} k={1} x={930} y={1040} s={1.75} expr={a > P.anjo ? "feliz" : "surpresa"} vira={0.5} olho={[22, -20]} maoD={[106, -190]} maoE={[-70, -90]} pulo={a > P.anjo ? 14 * abs(s_(a * 6)) : 0} />
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — o recado: NINGUÉM VAI MORRER
const c7 = (a: number) => { const k = (t: number) => k01(a, t - 0.05, t + 0.15), abre = suave(a, C.p7, P.ninguem - 0.2); return <V>
  <FundoRaios a={a} cx={1080} cy={520} />
  <Luz x={1080} y={520} rx={620} op={0.7} />
  <g filter="url(#t2)">
    <Ps id="p2c7a" a={a} k={4} x={340} y={1530} s={3.2} {...ANJO33} expr={a > P.ninguem ? "fala" : "sorri"} vira={0.55} olho={[20, -4]} maoD={[92, -200]} maoE={[-56, -130]} />
    <g transform={`translate(1090 500) rotate(${-1.5 + s_(a * 2)})`}><Recado2 abre={abre} k={[k(P.ninguem), k(P.vai), k(P.morrer)]} /></g>
    <Ov id="p2o7" a={a} k={1} x={1710} y={1100} s={2.15} expr={a > P.morrer ? "ri" : a > P.ninguem ? "feliz" : "surpresa"} vira={-0.6} olho={[-22, -10]} maoE={[-108, -170]} maoD={a > P.morrer ? [90, -230] : [66, -90]} pulo={a > P.morrer ? 24 * abs(s_((a - P.morrer) * 8)) : 0} />
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — mas o navio... vocês vão perder (a ovelha abraça o mastro; uma rachadura sobe)
const c8 = (a: number) => { const r = k01(a, P.perder - 0.35, P.perder + 0.25), u = suave(a, C.p8, C.p9); return <V>
  <Conves2 a={a} mastro={1380} amp={46} />
  <g filter="url(#t2)">
    <Ps id="p2c8p" a={a} k={2} x={lerp(560, 600, u)} y={1560} s={3.55} {...PAULO34} expr="triste" vira={0.55} olho={[22, -10]} incl={lerp(-3, 5, u)} maoD={[54, -130]} maoE={[-50, -130]} />
    <Ov id="p2o8" a={a} k={1} x={1150} y={1040} s={2.15} expr={r > 0.3 ? "chora" : "triste"} vira={-0.3} olho={[-16, -6]} incl={8 + 2 * s_(a * 3)} maoD={[104, -124]} maoE={[-30, -100]} />
    {r > 0 && <path d="M1394 446 L1368 510 L1406 556 L1364 620 L1400 668 L1376 732" fill="none" stroke={L} strokeWidth={13} strokeLinejoin="round" pathLength={1} strokeDasharray={`${r} 2`} />}
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — Deus não prometeu salvar o navio (desenho do navio riscado)
const c9 = (a: number) => { const x = k01(a, P.navio - 0.12, P.navio + 0.28), e = salta(a, C.p9, 0.3, 1.2), ap = suave(a, C.p9, P.navio - 0.2); return <V>
  <FundoRaios a={a} cx={1200} cy={540} />
  <g filter="url(#t2)">
    <g transform={`translate(1210 560) rotate(${2 + s_(a * 2)}) scale(${0.7 + 0.3 * e})`}><path d="M-520 -360 L516 -368 L524 352 L-514 360 Z" fill="#fffaf0" {...J27} strokeWidth={10} />
      <path d="M-480 240 q60 -40 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 L482 318 L-478 322 Z" fill="#74b1c9" {...J27} />
      <g transform="translate(0 236) scale(0.62)"><Navio36 parte="fundo" a={a} /><Navio36 parte="frente" a={a} /></g>
      {[["M-430 -300 L430 300", 0], ["M430 -300 L-430 300", 0.5]].map(([d, t]) => { const k = Math.max(0, Math.min(1, (x - (t as number)) * 2)); return k > 0 && <g key={d as string} fill="none" strokeLinecap="round"><path d={d as string} stroke={L} strokeWidth={66} pathLength={1} strokeDasharray={`${k} 2`} /><path d={d as string} stroke="#d8392b" strokeWidth={46} pathLength={1} strokeDasharray={`${k} 2`} /></g>; })}</g>
    <Ov id="p2o9" a={a} k={1} x={350} y={1080} s={2.5} expr={a > P.navio ? "firme" : "fala"} vira={0.6} olho={[24, -10]} incl={3 * s_(a * 3)} maoD={[118, lerp(-130, -196, ap)]} maoE={[-70, -90]} />
  </g>
  {a > P.navio && <Impacto a={a} de={P.navio} x={1210} y={540} r={430} n={12} />}
</V>; };
// ---------------------------------------------------------------- P10 — ele prometeu salvar as PESSOAS (três juntos, coração atrás)
const c10 = (a: number) => { const e = salta(a, P.pessoas - 0.12, 0.3, 2), b = (i: number) => 8 * s_(a * 4 + i * 2); return <V>
  <Conves2 a={a} mastro={null} amp={24} />
  <Luz x={960} y={400} rx={760} ry={520} op={0.85} />
  <g transform={`translate(1150 250) rotate(${3 * s_(a * 2)})`}><Coracao2 s={2.1 * e * (1 + 0.04 * s_(a * 9))} /></g>
  <g filter="url(#t2)">
    <Ps id="p2c10a" a={a} k={5} x={720} y={1360 + b(0)} s={2.5} {...MARUJO36[1]} expr="sorri" vira={0.4} maoD={[96, -190]} maoE={[-60, -130]} />
    <Ps id="p2c10b" a={a} k={6} x={1610} y={1360 + b(1)} s={2.5} {...MARUJO36[2]} expr="sorri" vira={-0.4} maoE={[-96, -190]} maoD={[60, -130]} />
    <Ps id="p2c10p" a={a} k={2} x={1160} y={1420 + b(2)} s={2.85} {...PAULO34} expr="sorri" vira={0} maoE={[-118, -180]} maoD={[118, -180]} />
    <Ov id="p2o10" a={a} k={1} x={270} y={1040} s={2.05} expr={a > P.pessoas ? "ri" : "doce"} vira={0.6} olho={[24, -10]} maoE={[40, -112]} maoD={[110, -112]} pulo={a > P.pessoas ? 18 * abs(s_(a * 7)) : 0} />
    <g transform={`translate(460 ${790 - (a > P.pessoas ? 36 * abs(s_(a * 7)) : 0)})`}><Coracao2 s={0.6 + 0.04 * s_(a * 9)} /></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — o navio quebra (a batida)
const c11 = (a: number) => { const q = Easing.out(Easing.cubic)(k01(a, QUEBRA - 0.05, QUEBRA + 0.6)), v = k01(a, QUEBRA - 0.05, C.p12 + 0.3), arco = Math.sin(Math.PI * Math.min(1, v)); return <V>
  <MarBravo36 a={a} y={700} amp={66} />
  <g filter="url(#t2)"><g transform={`translate(960 ${820 + 14 * s_(a * 4)}) rotate(${3.4 * s_(a * 3) * (1 - q)}) scale(1.16)`}><Navio36 parte="fundo" a={a} quebra={q} />
    <Ps id="p2c11a" a={a} k={5} x={-350 - 190 * v} y={-80 - 170 * arco + 120 * v} s={1.15} rot={-28 * v} {...MARUJO36[0]} expr="espanto" vira={0.2} maoE={[-96, -250]} maoD={[96, -250]} />
    <Ps id="p2c11p" a={a} k={2} x={330 + 170 * v} y={-80 - 130 * arco + 120 * v} s={1.2} rot={24 * v} {...PAULO34} expr="espanto" vira={-0.2} maoE={[-96, -240]} maoD={[96, -240]} />
    {v <= 0 && <Ov id="p2o11b" a={a} k={1} x={0} y={-70} s={1.47} expr="medo" vira={0} maoE={[-100, -190]} maoD={[100, -190]} />}<Navio36 parte="frente" a={a} quebra={q} /></g>
    <g opacity={v > 0 ? 1 : 0} transform={`translate(960 ${lerp(545, 330, arco) + 200 * v}) rotate(${-14 * s_(a * 6) * Math.min(1, v * 4)})`}><Ov id="p2o11" a={a} k={1} x={0} y={190} s={1.7} expr="medo" vira={0} maoE={[-100, -190]} maoD={[100, -190]} /></g>
    {Array.from({ length: 9 }, (_, i) => { const g = -Math.PI * (0.08 + (0.84 * i) / 8), r = 520 * q; return q > 0 && <g key={i} transform={`translate(${960 + Math.cos(g) * r} ${760 + Math.sin(g) * r * 0.8 + 500 * v * v}) rotate(${i * 47 + 300 * v})`}><path d="M-52 -12 L48 -18 L56 10 L-46 16 Z" fill="#b98154" {...J27} /></g>; })}</g>
  <OndaFrente36 a={a * 1.3} y={960} amp={66} />
  {a >= QUEBRA && <Impacto a={a} de={QUEBRA} x={960} y={720} r={330} n={16} />}
</V>; };
// ---------------------------------------------------------------- P12 — só que as 276 pessoas (cabeças nadando e o contador sobe)
const GENTE = [MARUJO36[0], MARUJO36[1], MARUJO36[2]];
const c12 = (a: number) => { const n = Math.round(276 * suave(a, C.p12 + 0.1, P.seis + 0.15)), u = suave(a, C.p12, C.p13);
  const nada = (i: number, x: number, y: number, s: number) => <Ps key={i} id={`p2c12${i}`} a={a} k={i} x={x + 110 * u} y={y + 200 * s + 10 * s_(a * 5 + i * 1.7)} s={s} {...GENTE[i % 3]} expr={i % 2 ? "sorri" : "firme"} vira={0.4} incl={6 * s_(a * 4 + i)} maoE={[-96, -238 - 26 * s_(a * 7 + i)]} maoD={[96, -238 + 26 * s_(a * 7 + i)]} />;
  return <V>
  <MarBravo36 a={a} y={520} amp={30} />
  <path d="M1180 520 Q1500 420 2100 440 L2100 540 L1180 540 Z" fill="#f3dca6" {...J27} />
  <g filter="url(#t2)">{[0, 1, 2, 3, 4].map((i) => nada(i, 180 + i * 380, 610 + (i % 2) * 24, 0.85))}</g>
  <OndaFrente36 a={a} y={730} amp={30} cor="#74b1c9" />
  <g filter="url(#t2)">{[5, 6, 7].map((i, j) => nada(i, [90, 1330, 1720][j], 780, 1.3))}</g>
  <OndaFrente36 a={a * 1.2 + 1} y={930} amp={34} />
  <g filter="url(#t2)"><g transform={`translate(640 ${940 + 14 * s_(a * 4)})`}><Boia2 parte="tras" s={1.35} /><Ov id="p2o12" a={a} k={1} x={0} y={130} s={2.05} expr={n >= 276 ? "ri" : "surpresa"} vira={0.6} olho={[22, -14]} maoD={[112, -200]} maoE={[-86, -92]} /><Boia2 parte="frente" s={1.35} /></g></g>
  <OndaFrente36 a={a * 1.4 + 3} y={1080} amp={30} cor="#5b9fbc" />
  <g transform={`translate(1290 300) scale(${1 + 0.1 * (a > P.seis + 0.15 ? Math.exp(-6 * (a - P.seis - 0.15)) : 0)}) rotate(-2)`}><path d="M-300 -170 L296 -176 L304 170 L-294 176 Z" fill="#fffaf0" {...J27} strokeWidth={9} /><text y={60} fontFamily={FONTE.titulo} fontSize={250} fill="#c8392b" textAnchor="middle">{n}</text><text y={146} fontFamily={FONTE.titulo} fontSize={80} fill={L} textAnchor="middle">PESSOAS</text></g>
</V>; };
// ---------------------------------------------------------------- P13 — chegaram na praia (todo mundo comemorando)
const POVO: [number, number, number, number][] = [[120, 850, 1.05, 0], [330, 880, 1.15, 1], [560, 840, 1, 2], [1330, 850, 1.05, 1], [1570, 880, 1.15, 0], [1810, 850, 1.05, 2], [200, 1120, 1.7, 2], [1730, 1110, 1.7, 1]];
const c13 = (a: number) => <V>
  <Praia27 id="p213" a={a} />
  <g filter="url(#t2)">
    {POVO.map(([x, y, s, g], i) => <Ps key={i} id={`p2c13${i}`} a={a} k={i} x={x} y={y - 26 * abs(s_(a * 7 + i * 1.3))} s={s} {...GENTE[g]} expr="sorri" vira={x < 960 ? 0.3 : -0.3} maoE={[-96, -250]} maoD={[96, -250]} />)}
    <Ps id="p2c13p" a={a} k={2} x={1130} y={1210 - 12 * abs(s_(a * 6))} s={2.1} {...PAULO34} expr="sorri" vira={-0.4} maoE={[-96, -250]} maoD={[80, -140]} />
    <Ov id="p2o13" a={a} k={1} x={700} y={1060} s={2} pulo={40 * abs(s_((a - C.p13) * 7))} expr="ri" vira={0.3} maoE={[-96, -200]} maoD={[96, -200]} />
  </g>
  <g transform={`translate(960 190) rotate(-2) scale(${salta(a, C.p13 + 0.02, 0.28)})`}><path d="M-220 -110 L216 -114 L224 110 L-214 114 Z" fill="#fffaf0" {...J27} strokeWidth={9} /><text y={70} fontFamily={FONTE.titulo} fontSize={200} fill="#c8392b" textAnchor="middle">276</text></g>
</V>;
// ---------------------------------------------------------------- P14 — umas nadando (close na água: boia)
const c14 = (a: number) => { const u = suave(a, C.p14, C.p15), b = 14 * s_(a * 5); return <V>
  <Praia27 id="p214" a={a} />
  <OndaFrente36 a={a} y={720} amp={26} cor="#74b1c9" />
  <g filter="url(#t2)">
    <Ps id="p2c14m" a={a} k={5} x={lerp(1330, 1420, u)} y={1520 - b} s={3} {...MARUJO36[1]} expr="sorri" vira={0.4} incl={5 * s_(a * 5)} maoE={[-104, -232 - 34 * s_(a * 8)]} maoD={[104, -232 + 34 * s_(a * 8)]} />
    <g transform={`translate(${lerp(520, 640, u)} ${830 + b})`}><Boia2 parte="tras" s={1.6} /><Ov id="p2o14" a={a} k={1} x={0} y={190} s={2.55} expr="feliz" vira={0.5} olho={[20, -4]} maoE={[-84, -90]} maoD={[90, -116 - 30 * s_(a * 8)]} /><Boia2 parte="frente" s={1.6} /></g>
  </g>
  <OndaFrente36 a={a * 1.3 + 2} y={1000} amp={44} />
</V>; };
// ---------------------------------------------------------------- P15 — outras, agarradas num pedaço de madeira
const c15 = (a: number) => { const u = suave(a, C.p15, C.p16), x = lerp(850, 1010, u), y = 10 * s_(a * 3.6), r = 2.4 * s_(a * 2.8); return <V>
  <Praia27 id="p215" a={a} />
  <OndaFrente36 a={a * 0.8} y={760} amp={30} cor="#74b1c9" />
  <g filter="url(#t2)"><g transform={`translate(${x} ${y}) rotate(${r} 0 880)`}>
    <Ps id="p2c15p" a={a} k={2} x={230} y={1500} s={2.95} {...PAULO34} expr={a > P.madeira ? "sorri" : "calmo"} vira={-0.3} maoE={[-84, -206]} maoD={[84, -206]} />
    <Ov id="p2o15" a={a} k={1} x={-360} y={1110} s={2.2} expr={a > P.madeira ? "ri" : "surpresa"} vira={0.5} olho={[20, -6]} maoE={[-60, -110]} maoD={[60, -110]} />
    <g transform="translate(-60 895)"><Tabua36 s={2.9} rot={-1} /></g>
    {[-18, 478].map((dx) => <Dedos2 key={dx} x={dx} y={870} cor="#ecbd96" s={1.25} />)}
    {[-460, -270].map((dx) => <Dedos2 key={dx} x={dx} y={862} cor="#fbeeda" s={0.95} />)}
  </g></g>
  <OndaFrente36 a={a * 1.2 + 2} y={1010} amp={42} />
</V>; };
// ---------------------------------------------------------------- P16 — hoje: talvez o SEU navio quebrou (Rafa, a bacia e o barquinho)
const c16 = (a: number) => { const r = k01(a, P.tq - 0.05, P.tq + 0.35); return <V>
  <Sala33 janela={1650} cor={["#dcecef", "#cfe3e8"]} />
  <g filter="url(#t2)">
    <Rafa id="p2c16r" a={a} k={3} x={1010} y={1300} s={2.8} expr={r > 0.2 ? "triste" : "calmo"} vira={0} olho={[0, 14]} incl={4 * suave(a, P.tq, P.tq + 0.5)} maoE={[-120, -140]} maoD={[120, -140]} />
    <Ov id="p2o16" a={a} k={1} x={290} y={1045} s={2.15} expr={r > 0.2 ? "surpresa" : "feliz"} vira={0.6} olho={[24, 2]} maoD={[108, r > 0.2 ? -190 : -130]} maoE={[-70, -90]} />
    <g transform="translate(1010 890)"><Bacia2 parte="fundo" w={1000} h={220} a={a} /><g transform={`translate(${30 * s_(a * 1.6)} ${10 + 8 * s_(a * 3.6) + 24 * r})`}><Barquinho2 s={1.15} rot={3 * s_(a * 3) - 8 * r} rasga={r} /></g><Bacia2 parte="frente" w={1000} h={220} /></g>
  </g>
  {a >= P.tq && <Impacto a={a} de={P.tq} x={1030} y={820} r={200} n={10} />}
</V>; };
// ---------------------------------------------------------------- P17 — o emprego, o casamento (detalhe da bacia: um barquinho afunda de cada vez)
const c17 = (a: number) => { const barco = (nome: string, x: number, t: number, y: number, i: number) => { const k = Easing.in(Easing.quad)(k01(a, t + 0.15, t + 0.95)); return <g key={nome} transform={`translate(${x} ${y})`}>
    <clipPath id={`p2ag${i}`}><rect x={-300} y={-500} width={600} height={536} /></clipPath>
    <g clipPath={`url(#p2ag${i})`}><g transform={`translate(0 ${8 * s_(a * 3.4 + i * 2) + 190 * k})`}><Barquinho2 nome={nome} s={1.25} rot={(i % 2 ? 1 : -1) * 24 * k + 3 * s_(a * 3 + i)} /></g></g>
    {k > 0 && <g fill="none" stroke="#fffdf6" strokeWidth={9}><ellipse cy={38} rx={170 + 60 * k} ry={24 + 8 * k} />{[-60, 10, 70].map((dx, j) => { const p = (a * 1.6 + j * 0.33) % 1; return <circle key={dx} cx={dx} cy={20 - 90 * p} r={13 * (1 - p * 0.5)} strokeWidth={6} />; })}</g>}</g>; };
  return <V>
  <Sala33 janela={null} cor={["#dcecef", "#cfe3e8"]} />
  <g filter="url(#t2)">
    <g transform="translate(1130 730)"><Bacia2 parte="fundo" w={1480} h={300} a={a} />{barco("EMPREGO", -420, P.emprego, -10, 0)}{barco("CASAMENTO", 40, P.casam, 34, 1)}{barco("PLANO", 500, 99, -10, 2)}<Bacia2 parte="frente" w={1480} h={240} /></g>
    <Ov id="p2o17" a={a} k={1} x={250} y={1040} s={2.1} expr={a > P.casam ? "chora" : "triste"} vira={0.6} olho={[24, lerp(2, 10, suave(a, P.casam - 0.3, P.casam))]} incl={6 * suave(a, P.casam, P.casam + 0.4)} maoD={[112, -150]} maoE={[-70, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P18 — o plano que você tinha (close: o barquinho encharcado na mão)
const c18 = (a: number) => { const d = suave(a, C.p18, P.plano + 0.3); return <V>
  <Sala33 janela={300} cor={["#e9e3ee", "#dcd4e4"]} />
  <g filter="url(#t2)">
    <Rafa id="p2c18r" a={a} k={3} x={1180} y={1720} s={3.9} expr="triste" vira={-0.15} olho={[-4, 16]} incl={lerp(1, 7, d)} maoE={[-52, -176]} maoD={[52, -176]} />
    <g transform={`translate(1180 ${962 + 22 * d})`}><Barquinho2 nome="PLANO" s={1.2} rot={lerp(-2, 9, d)} rasga={0.25 * d} /></g>
    {[-1, 1].map((l) => <circle key={l} cx={1180 + l * 196} cy={1002 + 22 * d} r={44} fill="#d8a077" {...J27} strokeWidth={8} />)}
    <Gotas2 a={a} pts={[[1040, 1020], [1180, 1030], [1320, 1020]]} queda={60} s={1.4} />
    <Ov id="p2o18" a={a} k={1} x={440} y={1050} s={2.3} expr="triste" vira={0.6} olho={[22, -6]} incl={8} maoD={[lerp(80, 124, d), lerp(-100, -150, d)]} maoE={[-60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — mas olha pra você (Rafa molhado, de pé na praia)
const c19 = (a: number) => { const u = suave(a, C.p19 + 0.2, C.p19 + 0.8); return <V>
  <Praia27 id="p219" a={a} />
  <Luz x={1100} y={480} rx={460} ry={520} op={0.75} />
  <g filter="url(#t2)">
    <Rafa id="p2c19r" a={a} k={3} x={1100} y={1360} s={3.0} expr={u > 0.6 ? "sorri" : "espanto"} vira={lerp(0, -0.3, u)} olho={[lerp(0, -18, u), lerp(16, 0, u)]} incl={lerp(7, 0, u)} maoE={[-98, -150]} maoD={[98, -150]} />
    <Gotas2 a={a} pts={[[950, 300], [1250, 300], [990, 190], [1210, 190], [860, 660], [1340, 660], [1020, 640], [1180, 660]]} s={1.3} />
    <Ov id="p2o19" a={a} k={1} x={470} y={1040} s={2.1} expr="fala" vira={0.6} olho={[24, -12]} incl={3 * s_(a * 4)} maoD={[118, lerp(-110, -190, suave(a, C.p19, C.p19 + 0.3))]} maoE={[-70, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P20 — você chegou na praia (Jesus com a toalha, a ovelha abraça)
const c20 = (a: number) => { const t = Easing.out(Easing.cubic)(k01(a, C.p20, C.p20 + 0.55)), ab = suave(a, C.p20 + 0.1, P.praia); return <V>
  <Praia27 id="p220" a={a} />
  <Luz x={1200} y={520} rx={700} ry={560} op={0.8} />
  <g filter="url(#t2)">
    <Ps id="p2c20j" a={a} k={2} x={lerp(1600, 1320, t)} y={1350} s={2.85} {...JESUS2} expr="sorri" vira={-0.55} incl={-3} maoE={[-128, -216]} maoD={[-40, -128]} />
    <Rafa id="p2c20r" a={a} k={3} x={800} y={1340} s={2.7} expr={a > P.praia - 0.2 ? "sorri" : "calmo"} vira={0.35} olho={[18, -6]} maoE={[-70, -130]} maoD={[40, -150]} frente={t > 0.5 ? <Toalha2 /> : undefined} />
    <Ov id="p2o20" a={a} k={1} x={lerp(330, 450, ab)} y={1110} s={2} expr="doce" vira={0.5} incl={lerp(0, 14, ab) + 2 * s_(a * 3)} maoD={[lerp(70, 124, ab), -130]} maoE={[lerp(-70, 20, ab), -90]} />
  </g>
</V>; };

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.04, 960, 540, 960, 560), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 900, 520), cena: c2 },
  { de: C.p3, cam: push(1.02, 1.06, 960, 540, 960, 600), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.07, 960, 540, 1000, 620), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 1000, 500), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 1090, 500), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.06, 960, 540, 900, 520), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 960, 520), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.04, 960, 540, 960, 640), tremor: (a) => tremor(a, [QUEBRA + 0.02], 16, 0.45), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.04, 960, 540, 960, 540), cena: c12 },
  { de: C.p13, cam: push(1.06, 1.0, 960, 560, 960, 540), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.04, 960, 540, 700, 600), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 960, 620), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 1000, 640), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.04, 960, 540, 960, 620), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.06, 960, 540, 1180, 560), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 1100, 500), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 960, 540), cena: c20 },
];
export const APOIO_2: Ap[] = [
  { t: P.e + 0.2, txt: "UMA *TEMPESTADE*", ate: C.p5 - 0.05 }, { t: P.pessoas - 0.3, txt: "SALVAR *PESSOAS*", ate: C.p11 - 0.05 },
  { t: P.madeira - 0.6, txt: "NA *MADEIRA*", ate: C.p16 - 0.05 }, { t: P.voce + 0.15, txt: "VOCÊ *CHEGOU*", ate: T.C2 - 0.15 },
];
export const SFX_2: Sfx[] = [
  { t: INI.i1 + 0.1, sfx: "pop", forca: 0.4 }, { t: P.que - 0.1, sfx: "whoosh", forca: 0.45 }, { t: P.roma - 0.2, sfx: "pop", forca: 0.35 }, { t: C.p4 + 0.05, sfx: "whoosh", forca: 0.5 },
  { t: C.p5 + 0.1, sfx: "pagina", forca: 0.4 }, { t: P.ninguem, sfx: "carimbo", forca: 0.35 }, { t: P.morrer, sfx: "carimbo", forca: 0.45 }, { t: P.navio - 0.1, sfx: "marca_texto", forca: 0.45 }, { t: P.pessoas - 0.1, sfx: "pop", forca: 0.45 },
  { t: QUEBRA, sfx: "baque", forca: 0.65 }, { t: C.p13, sfx: "pop", forca: 0.4 }, { t: P.tq, sfx: "papel_arranca", forca: 0.4 }, { t: P.emprego + 0.2, sfx: "pop", forca: 0.35 }, { t: P.casam + 0.2, sfx: "pop", forca: 0.35 }, { t: C.p20 + 0.1, sfx: "whoosh", forca: 0.3 },
];
