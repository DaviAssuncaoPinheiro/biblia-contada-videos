// Ep. 40 — PARTE 4 (I2–I2g): a chance nova. A folha que vira, a fome no deserto, o maná de toda manhã, o pote de ontem e o cesto de HOJE.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Acampamento40, Balao, Bia, Cama40, Cesto40, DESERTO40, Folha26, FundoRaios, J27, JESUS2, Lupa26, PotePodre40, Sala33 } from "./kit40";
import { Cascos4, Cheiro4, Dedos4, Floco4, Folha4, Hoje4, Lixeira4, Plaquinha4, Pote4, Prato4, Pregador4, Queda4 } from "./elenco4";

const s_ = Math.sin, abs = Math.abs;
const M = {
  comecou: w("I2", "começou"),
  deserto: w("I2b", "No"), fome: w("I2b", "fome"), deus: w("I2b", "E"), ceu: w("I2b", "céu"), toda: w("I2b", "Toda"), chao: w("I2b", "o", 2), branq: w("I2b", "branquinho"),
  povo: w("I2b2", "O"), oque: w("I2b2", "o", 2), nome: w("I2b2", "E", 3), mana: w("I2b2", "Maná"), oque2: w("I2b2", "o", 4),
  so: w("I2c", "Só"), pega: w("I2c", "pega"), teve: w("I2c", "E"), medo: w("I2c", "com"),
  outro: w("I2d", "No"), olhar: w("I2d", "olhar"), cheio: w("I2d", "Cheio"), bicho: w("I2d", "bicho"), fedor: w("I2d", "fedor"),
  fora: w("I2e", "E"), tinha: w("I2e", "Tinha"), graca: w("I2e", "graça"),
  miseri: w("I2f", "A"), lam: w("I2f", "Lamentações"), ela: w("I2f", "ela"), tmanha: w("I2f", "toda"),
  entao: w("I2g", "Então"), ontem: w("I2g", "ontem"), deont: w("I2g", "a"), foi: w("I2g", "foi"), dehoje: w("I2g", "A", 2), chegou: w("I2g", "chegou"), fresq: w("I2g", "Fresquinha"),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(M.deserto), p3: c(M.deus), p4: c(M.toda), p5: D(M.chao + 0.24), p6: c(M.povo), p7: c(M.oque), p8: c(M.nome), p9: c(M.mana), p10: D(M.oque2 - 0.2),
  p11: c(M.so), p12: c(M.pega), p13: c(M.teve), p14: D(M.medo - 0.82), p15: c(M.outro), p16: c(M.cheio), p17: D(M.fedor - 0.66), p18: c(M.fora), p19: c(M.tinha),
  p20: c(M.miseri), p21: c(M.lam), p22: D(M.ela - 0.08), p23: c(M.entao), p24: c(M.deont), p25: c(M.dehoje), p26: c(M.fresq),
};
const [HOMEM, MULHER, VELHO, MOCA] = DESERTO40;
/** o homem que guardou */
const GUARDA = { tunica: "#9aae6c", faixa: "#6f7f46", cabeca: "touca" as const, cabecaCor: "#e9c48a", barba: "curta" as const, barbaCor: "#4a2f1f", cabelo: "#4a2f1f", pele: "#ecbd96" };
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff4bd" opacity={o} filter="url(#bri2)" />;

// ---------------------------------------------------------------- P1 — começou você de novo: a folha borrada vira
const c1 = (a: number) => { const v = suave(a, M.comecou - 0.1, M.comecou + 0.45), limpa = v > 0.5, sx = Math.max(0.05, abs(Math.cos(v * Math.PI))), hw = 250 * sx; return <V>
  <Sala33 janela={1700} /><Luz x={1150} y={720} rx={600} ry={520} o={0.25 + 0.6 * v} />
  <g filter="url(#t2)">
    <Ps id="q1b" a={a} k={2} x={1150} y={1350} s={2.8} mulher tunica="#6fae8c" faixa="#fbeed4" cabeloTipo="longo" cabelo="#a0623a" pele="#eebd98" expr={limpa ? "sorri" : "triste"} vira={0} incl={limpa ? -4 : 4} olho={[0, 14]} maoE={[-93 * sx, -160]} maoD={[93 * sx, -160]} />
    <g transform={`translate(1150 ${900 - 30 * s_(v * Math.PI)}) scale(${sx} 1)`}><Folha4 limpa={limpa} a={a} /></g>
    <Dedos4 s={2.8} cor="#eebd98" pts={[[1150 - hw, 900 - 30 * s_(v * Math.PI)], [1150 + hw, 900 - 30 * s_(v * Math.PI)]]} />
    <Ov id="q1o" a={a} k={1} x={580} y={1220} s={2.15} expr={limpa ? "ri" : "surpresa"} vira={0.5} olho={[22, -6]} pulo={limpa ? 14 * abs(s_(a * 8)) : 0} maoE={[-80, -90]} maoD={[118, -150]} />
  </g>
  {limpa && <Brilhos a={a} pts={[[780, 640, 34], [1520, 700, 30], [1470, 1010, 26]]} />}
</V>; };
// ---------------------------------------------------------------- P2 — deserto: barriga roncando, prato vazio
const Ronco: React.FC<{ x: number; y: number; a: number; fase?: number }> = ({ x, y, a, fase = 0 }) => { const k = 0.5 + 0.5 * s_(a * 9 + fase); return <g transform={`translate(${x} ${y}) scale(${0.85 + 0.3 * k}) rotate(${-8 + fase * 4})`}><text fontFamily={FONTE.titulo} fontSize={80} fill="#c8392b" stroke="#fffaf0" strokeWidth={12} paintOrder="stroke" textAnchor="middle">RONC!</text></g>; };
const c2 = (a: number) => { const ro = a >= M.fome - 0.1; return <V>
  <Acampamento40 a={a} mana={false} />
  <g filter="url(#t2)">
    <Ps id="q2c" a={a} k={3} x={1000} y={960} s={1.75} {...VELHO} expr="triste" vira={0.2} olho={[4, 8]} maoE={[-26, -136]} maoD={[26, -136]} />
    <Ps id="q2a" a={a} k={1} x={360} y={1310} s={2.6} {...HOMEM} expr="triste" vira={0.35} incl={-5} maoE={[-24, -134 + 4 * s_(a * 7)]} maoD={[30, -138 - 4 * s_(a * 7)]} />
    <Ps id="q2b" a={a} k={2} x={1590} y={1310} s={2.6} {...MULHER} expr="triste" vira={-0.35} incl={5} maoE={[-30, -138 - 4 * s_(a * 7)]} maoD={[24, -134 + 4 * s_(a * 7)]} />
    <Ov id="q2o" a={a} k={1} x={975} y={1190} s={2.05} expr={ro ? "chora" : "triste"} vira={0} olho={ro ? [0, 0] : [0, 18]} incl={5 * s_(a * 2.4)} maoE={[-66, -74]} maoD={[66, -74]} />
    <g transform="translate(975 1018)"><Prato4 /></g><Cascos4 s={2.05} pts={[[975 - 135, 1032], [975 + 135, 1032]]} />
  </g>
  {ro && <><Ronco x={640} y={850} a={a} /><Ronco x={1330} y={850} a={a} fase={2} /></>}
</V>; };
// ---------------------------------------------------------------- P3 — comida do céu: olhando pra cima
const c3 = (a: number) => <V>
  <Acampamento40 a={a} mana={false} /><Luz x={960} y={-40} rx={900} ry={520} o={0.95} />
  <Queda4 a={a} n={34} de={M.ceu - 0.75} />
  <g filter="url(#t2)">
    <Ps id="q3b" a={a} k={2} x={1340} y={1620} s={3.5} {...MOCA} expr={a > M.ceu - 0.1 ? "sorri" : "espanto"} vira={-0.3} incl={-9} olho={[-8, -20]} maoE={[-66, -178]} maoD={[50, -130]} />
    <Ov id="q3o" a={a} k={1} x={470} y={1280} s={2.5} expr="surpresa" vira={0.3} incl={-9} olho={[14, -22]} maoE={[-74, -90]} maoD={[108, -224]} />
  </g>
</V>;
// ---------------------------------------------------------------- P4 — toda manhã: a barraca abre e alguém espia
const c4 = (a: number) => { const k = suave(a, C.p4, C.p4 + 0.55), h = lerp(40, 450, k); return <V>
  <Acampamento40 a={a} mana={false} />
  <g filter="url(#t2)">
    <path d="M80 1120 L960 -60 L1840 1120 Z" fill="#d99a66" {...J27} strokeWidth={9} /><path d="M330 1120 L960 -60 M1590 1120 L960 -60" fill="none" {...J27} strokeWidth={6} opacity={0.4} />
    <clipPath id="q4c"><path d={`M${960 - h} 1140 L960 90 L${960 + h} 1140 Z`} /></clipPath>
    <path d={`M${960 - h} 1140 L960 90 L${960 + h} 1140 Z`} fill="#6b4a33" {...J27} strokeWidth={8} />
    <g clipPath="url(#q4c)"><Ps id="q4a" a={a} k={2} x={960} y={1480} s={3} {...HOMEM} expr={k > 0.8 ? "espanto" : "olhos-fechados"} vira={0} olho={[0, 14]} incl={lerp(-10, 3, k)} maoE={[-52, -150]} maoD={[52, -150]} /></g>
    {[-1, 1].map((l) => <path key={l} d={`M960 90 Q${960 + l * (h * 0.55 + 60)} 620 ${960 + l * (h + 90)} 1140 L${960 + l * h} 1140 Z`} fill="#b9795a" {...J27} strokeWidth={7} />)}
    <Ov id="q4o" a={a} k={1} x={430} y={1220} s={2} expr={k > 0.8 ? "surpresa" : "doce"} vira={0.4} olho={k > 0.8 ? [6, 18] : [18, -8]} maoE={k > 0.8 ? [-70, -90] : [-104, -200]} maoD={k > 0.8 ? [112, -100] : [104, -200]} />
  </g>
  <Queda4 a={a} n={14} de={C.p4 - 1} s={0.9} />
</V>; };
// ---------------------------------------------------------------- P5 — o chão amanhecia branquinho (geral, batida)
const c5 = (a: number) => { const hit = M.branq - 0.04, p = 16 * abs(s_(a * 7)); return <V>
  <Acampamento40 a={a} /><Luz x={960} y={780} rx={1000} ry={260} o={0.55 + 0.35 * k01(a, hit, hit + 0.2)} />
  <Queda4 a={a} n={22} de={C.p5 - 1.5} />
  <g filter="url(#t2)">
    <Ps id="q5a" a={a} k={1} x={380} y={1080 - p} s={2.05} {...HOMEM} expr="espanto" vira={0.4} maoE={[-112, -244]} maoD={[112, -244]} />
    <Ps id="q5b" a={a} k={2} x={1520} y={1080 - 16 * abs(s_(a * 7 + 1.4))} s={2.05} {...MULHER} expr="sorri" vira={-0.4} maoE={[-112, -244]} maoD={[112, -244]} />
    <Ps id="q5c" a={a} k={3} x={1180} y={890} s={1.35} {...VELHO} expr="espanto" vira={-0.3} maoE={[-70, -190]} maoD={[70, -190]} />
    <Ov id="q5o" a={a} k={1} x={950} y={1070} s={2.2} expr="ri" vira={0} pulo={a >= hit ? 34 * abs(s_((a - hit) * 6)) : 0} maoE={[-112, -196]} maoD={[112, -196]} />
  </g>
  <Brilhos a={a} pts={[[180, 960, 34], [700, 1000, 28], [1230, 990, 32], [1800, 950, 26], [960, 860, 24]]} />
  {a >= hit && <Impacto a={a} de={hit} x={950} y={640} r={420} n={14} />}
</V>; };
// ---------------------------------------------------------------- P6 — olharam: dois segurando um floquinho
const c6 = (a: number) => { const q = suave(a, C.p6, C.p6 + 0.9), hy = lerp(-150, -186, q); return <V>
  <Acampamento40 a={a} />
  <g filter="url(#t2)">
    <Ps id="q6a" a={a} k={1} x={500} y={1500} s={3.3} {...HOMEM} expr="espanto" vira={0.45} incl={6 * q} olho={[20, 16]} maoE={[-52, -120]} maoD={[68, hy]} />
    <Ps id="q6b" a={a} k={3} x={1420} y={1500} s={3.3} {...MULHER} expr="calmo" vira={-0.45} incl={-6 * q} olho={[-20, 16]} maoE={[-68, hy]} maoD={[52, -120]} />
    {[[500 + 68 * 3.3, 1], [1420 - 68 * 3.3, -1]].map(([x, l]) => <g key={l}><g transform={`translate(${x + l * 30} ${1500 + hy * 3.3 - 26}) rotate(${a * 30 * l})`}><Floco4 s={1.6} /></g></g>)}
    <Dedos4 s={3.3} pts={[[500 + 75 * 3.3, 1500 + hy * 3.3 + 8]]} /><Dedos4 s={3.3} cor="#d8a077" pts={[[1420 - 75 * 3.3, 1500 + hy * 3.3 + 8]]} />
    <Ov id="q6o" a={a} k={1} x={962} y={1180} s={1.6} expr="surpresa" vira={0.55 * s_((a - C.p6) * 4.5)} olho={[20 * s_((a - C.p6) * 4.5), -10]} maoE={[-84, -86]} maoD={[84, -86]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — "o que é isso?": o velho, o floco e a lupa
const c7 = (a: number) => { const b = salta(a, C.p7 + 0.08, 0.26, 1.5); return <V>
  <Acampamento40 a={a} />
  <g filter="url(#t2)">
    <Ps id="q7c" a={a} k={2} x={1420} y={1600} s={3.45} {...VELHO} expr="espanto" vira={-0.4} olho={[-20, 14]} incl={-4 + 2 * s_(a * 5)} maoE={[-118, -186]} maoD={[60, -120]} />
    <g transform="translate(985 930) rotate(-8)"><Floco4 s={2.3} /></g><Dedos4 s={3.45} pts={[[1010, 978]]} />
    <Ov id="q7o" a={a} k={1} x={430} y={1330} s={2.45} expr="firme" vira={0.6} olho={[24, -2]} incl={4} maoE={[-70, -90]} maoD={[114, -150]} />
    <g transform={`translate(${860 + 10 * s_(a * 4)} 800)`}><Lupa26 s={0.62} rot={-6}><g transform="translate(20 8)"><Floco4 s={2.6} /></g></Lupa26></g><Cascos4 s={2.45} pts={[[430 + 114 * 2.45, 1330 - 150 * 2.45]]} />
  </g>
  <Balao x={1420} y={235} w={720} h={200} txt={["O QUE É *ISSO?*"]} tam={86} ponta={[1420, 455]} s={b} />
</V>; };
// ---------------------------------------------------------------- P8 — o nome ficou: a ovelha pinta a placa
const c8 = (a: number) => { const k = suave(a, C.p8 + 0.25, C.p9 - 0.35), bx = 1010 + 560 * k, by = 420 + 34 * s_(a * 16) * (k < 1 ? 1 : 0); return <V>
  <Acampamento40 a={a} />
  <g filter="url(#t2)">
    <Ps id="q8a" a={a} k={3} x={250} y={1060} s={1.9} {...MOCA} expr="sorri" vira={0.55} maoE={[-60, -130]} maoD={[34, -184]} />
    <Ps id="q8b" a={a} k={2} x={1800} y={1100} s={1.9} {...HOMEM} expr="calmo" vira={-0.6} incl={6} maoE={[-30, -214]} maoD={[50, -130]} />
    <path d="M1185 500 L1200 1000 L1250 1000 L1235 500 Z" fill="#8a5631" {...J27} />
    <path d="M890 200 L1590 186 L1602 560 L902 572 Z" fill="#f3dca6" {...J27} strokeWidth={9} />
    <clipPath id="q8c"><rect x={890} y={180} width={bx - 890} height={400} /></clipPath>
    <text x={1245} y={470} clipPath="url(#q8c)" fontFamily={FONTE.titulo} fontSize={270} fill="#c8392b" textAnchor="middle">MANÁ</text>
    <Ov id="q8o" a={a} k={1} x={clampX(bx - 390)} y={1310} s={2.25} expr="feliz" vira={0.55} olho={[22, -12]} maoE={[-70, -90]} maoD={[124, -178]} />
    <path d={`M${clampX(bx - 390) + 279} 909.5 L${bx} ${by}`} stroke="#3b2416" strokeWidth={30} strokeLinecap="round" /><path d={`M${clampX(bx - 390) + 279} 909.5 L${bx} ${by}`} stroke="#a86b3c" strokeWidth={18} strokeLinecap="round" /><circle cx={bx} cy={by} r={27} fill="#c8392b" {...J27} /><Cascos4 s={2.25} pts={[[clampX(bx - 390) + 279, 909.5]]} />
  </g>
</V>; };
const clampX = (x: number) => Math.max(620, Math.min(1120, x));
// ---------------------------------------------------------------- P9 — Maná = O que é isso?
const c9 = (a: number) => { const e = salta(a, M.oque2 - 0.75, 0.3, 1.4); return <V>
  <FundoRaios a={a} cx={1220} cy={560} /><Luz x={1220} y={560} rx={700} ry={520} o={0.6} />
  <g filter="url(#t2)">
    <path d="M1180 700 L1190 1100 L1260 1100 L1250 700 Z" fill="#8a5631" {...J27} />
    <g transform="translate(1220 540) rotate(-2)"><path d="M-500 -290 L496 -302 L510 290 L-494 300 Z" fill="#f3dca6" {...J27} strokeWidth={10} />
      <text y={-90} fontFamily={FONTE.titulo} fontSize={210} fill="#3b2416" textAnchor="middle">MANÁ =</text>
      <g transform={`translate(0 130) scale(${e || 0.001})`}><text y={40} fontFamily={FONTE.titulo} fontSize={150} fill="#c8392b" textAnchor="middle">O QUE É ISSO?</text></g>
      <g transform="translate(430 -250) rotate(20)"><Floco4 s={1.9} /></g></g>
    <Ov id="q9o" a={a} k={1} x={360} y={1250} s={2.4} expr="fala" vira={0.45} olho={[20, -10]} incl={-4 + 3 * s_(a * 3)} maoE={[-70, -90]} maoD={[120, -180]} />
    <path d="M648 818 L748 708" stroke="#3b2416" strokeWidth={24} strokeLinecap="round" /><path d="M648 818 L748 708" stroke="#a86b3c" strokeWidth={13} strokeLinecap="round" /><Cascos4 s={2.4} pts={[[648, 818]]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — um pergunta, o outro responde a mesma coisa
const c10 = (a: number) => { const b2 = salta(a, C.p10 + 0.42, 0.2, 1.7), dois = a >= C.p10 + 0.42; return <V>
  <Acampamento40 a={a} />
  <g filter="url(#t2)">
    <Ps id="q10a" a={a} k={1} x={430} y={1420} s={2.9} {...VELHO} expr={dois ? "espanto" : "fala"} vira={0.6} maoE={[-60, -120]} maoD={[108, -190]} />
    <Ps id="q10b" a={a} k={3} x={1490} y={1420} s={2.9} {...MULHER} expr={dois ? "fala" : "calmo"} vira={-0.6} incl={dois ? 11 : 0} maoE={[-112, -176]} maoD={[108, -176]} />
    <Ov id="q10o" a={a} k={1} x={960} y={1210} s={1.9} expr={dois ? "surpresa" : "feliz"} vira={dois ? 0 : -0.5} olho={dois ? [0, 0] : [-18, -12]} incl={dois ? -9 : 0} maoE={dois ? [-120, -150] : [-70, -70]} maoD={dois ? [120, -150] : [70, -70]} />
  </g>
  <Balao x={500} y={355} w={660} h={190} txt={["O QUE É ISSO?"]} tam={76} ponta={[450, 505]} s={salta(a, C.p10, 0.2, 1.5)} />
  <Balao x={1420} y={300} w={660} h={190} txt={["*O QUE É ISSO?*"]} tam={76} ponta={[1470, 495]} s={b2} />
</V>; };
// ---------------------------------------------------------------- P11 — só que tinha uma regra
const c11 = (a: number) => { const s = salta(a, C.p11 + 0.25, 0.35, 1.4); return <V>
  <FundoRaios a={a} cx={720} cy={600} /><Luz x={720} y={620} rx={640} ry={520} o={0.7} />
  <g filter="url(#t2)">
    <Ov id="q11o" a={a} k={1} x={700} y={1330} s={3.15} expr="firme" vira={0.15} incl={-3} maoE={[-70, -90]} maoD={[116, -150 - 26 * s]} />
    <g transform={`translate(1390 ${lerp(1500, 600, s)}) rotate(${4 - 3 * s_(a * 3)})`}><path d="M-290 -250 L286 -258 L296 250 L-284 258 Z" fill="#fffaf0" {...J27} strokeWidth={9} /><path d="M-60 -285 L60 -288 L62 -232 L-58 -228 Z" fill="#c98f5a" {...J27} /><text y={-40} fontFamily={FONTE.titulo} fontSize={170} fill="#3b2416" textAnchor="middle">UMA</text><text y={160} fontFamily={FONTE.titulo} fontSize={180} fill="#c8392b" textAnchor="middle">REGRA</text></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P12 — só o de hoje: cada um com o seu cesto
const ComCesto: React.FC<{ id: string; a: number; k: number; x: number; y: number; s: number; p: (typeof DESERTO40)[number]; vira: number }> = ({ id, a, k, x, y, s, p, vira }) => { const b = 5 * abs(s_(a * 6 + k)); return <g>
  <Ps id={id} a={a} k={k} x={x} y={y - b} s={s} {...p} expr="sorri" vira={vira} maoE={[-74, -146]} maoD={[74, -146]} />
  <g transform={`translate(${x} ${y - b - 74 * s}) scale(${0.57 * s})`}><Cesto40 /></g><Dedos4 s={s} cor={p.pele} pts={[[x - 74 * s, y - b - 146 * s], [x + 74 * s, y - b - 146 * s]]} />
</g>; };
const c12 = (a: number) => { const e = salta(a, M.so - 0.05 > C.p12 ? M.so - 0.05 : C.p12 + 0.1, 0.3, 1.5); return <V>
  <Acampamento40 a={a} />
  <g filter="url(#t2)">
    <ComCesto id="q12a" a={a} k={1} x={330} y={1220} s={2.3} p={MULHER} vira={0.4} />
    <ComCesto id="q12b" a={a} k={2} x={840} y={1200} s={2.15} p={HOMEM} vira={0.3} />
    <Ov id="q12o" a={a} k={1} x={1610} y={1260} s={2.1} expr="fala" vira={-0.35} olho={[-18, -4]} maoE={[-118, -150]} maoD={[70, -70]} />
    <g transform={`translate(1362 945) rotate(${-17 + 3 * s_(a * 4)}) scale(${lerp(0.7, 1, Math.min(1, e))})`}><Plaquinha4 linhas={[["SÓ O DE", 96], ["HOJE", 136]]} w={420} h={290} /></g><Cascos4 s={2.1} pts={[[1362, 945]]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P13 — teve gente que guardou: saindo de fininho
const c13 = (a: number) => { const k = k01(a, C.p13, C.p14), x = lerp(1050, 1230, k), b = 14 * abs(s_(a * 7)), olha = s_((a - C.p13) * 6) > 0 ? 1 : -1, s = 3; return <V>
  <Acampamento40 a={a} mana={false} />
  <g filter="url(#t2)">
    <Ps id="q13a" a={a} k={2} x={x} y={1420 - b} s={s} {...GUARDA} expr="firme" vira={0.6 * olha} olho={[20 * olha, 0]} incl={4} maoE={[-64, -116]} maoD={[64, -116]} />
    <g transform={`translate(${x} ${1420 - b - 56 * s}) scale(${0.52 * s})`}><Pote4 /></g><Dedos4 s={s} pts={[[x - 58 * s, 1420 - b - 116 * s], [x + 58 * s, 1420 - b - 116 * s]]} />
    <Ov id="q13o" a={a} k={1} x={330} y={1240} s={2.1} expr="firme" vira={0.55} olho={[24, -10]} incl={9} maoE={[-70, -90]} maoD={[40, -130]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P14 — com medo de faltar: abraçado no pote, imaginando o cesto vazio
const c14 = (a: number) => { const t = 3 * s_(a * 22), b = salta(a, C.p14 + 0.15, 0.3, 1.3), x = 620, s = 3.3; return <V>
  <Sala33 janela={null} cor={["#e8c48e", "#dcb27a"]} />
  <g filter="url(#t2)">
    <Ps id="q14a" a={a} k={2} x={x + t} y={1380} s={s} {...GUARDA} expr="triste" vira={0.2} olho={[18, -14]} incl={6} maoE={[-42, -132]} maoD={[42, -150]} />
    <g transform={`translate(${x + t} ${1380 - 62 * s}) scale(${0.55 * s})`}><Pote4 /></g><Dedos4 s={s} pts={[[x + t + 36 * s, 1380 - 130 * s], [x + t - 30 * s, 1380 - 112 * s]]} />
    <Ov id="q14o" a={a} k={1} x={1530} y={1180} s={1.9} expr="doce" vira={-0.4} incl={7 * s_(a * 7)} maoE={[-60, -120]} maoD={[70, -90]} />
  </g>
  <g transform={`translate(1330 420) scale(${b || 0.001})`} filter="url(#t2)">
    <circle cx={-390} cy={160} r={24} fill="#fffdf6" {...J27} /><circle cx={-320} cy={105} r={38} fill="#fffdf6" {...J27} />
    <path d="M-280 70 Q-340 -60 -210 -110 Q-190 -230 -30 -200 Q80 -270 180 -180 Q320 -180 290 -40 Q360 80 220 130 Q150 230 0 170 Q-140 230 -190 130 Q-270 140 -280 70 Z" fill="#fffdf6" {...J27} strokeWidth={7} />
    <g transform="translate(-40 110)"><Cesto40 s={1.05} cheio={false} /></g><text x={180} y={40} fontFamily={FONTE.titulo} fontSize={190} fill="#c8392b" textAnchor="middle">?</text>
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — no outro dia: levantando a tampa devagar
const c15 = (a: number) => { const k = suave(a, M.olhar - 0.45, C.p16), s = 3, lx = lerp(1180, 1445, k), ly = lerp(860, 700, k); return <V>
  <Sala33 janela={300} /><Luz x={300} y={320} rx={460} ry={420} o={0.7} />
  <g filter="url(#t2)">
    <Ps id="q15a" a={a} k={2} x={1180} y={1330} s={s} {...GUARDA} expr={k > 0.55 ? "espanto" : "calmo"} vira={-0.15} olho={[-4, 18]} incl={-3} maoE={[-42, -143]} maoD={[(lx - 1180) / s, (ly - 65 - 1330) / s]} />
    <path d="M760 1055 L1640 1045 L1660 1115 L750 1125 Z" fill="#c98f5a" {...J27} strokeWidth={7} /><path d="M820 1120 L815 1250 M1580 1113 L1590 1250" stroke="#3b2416" strokeWidth={34} />
    <g transform="translate(1180 1060) scale(1.25)"><Pote4 semTampa bichos={k01(k, 0.5, 1) * 0.75} a={a} /></g>
    <g transform={`translate(${lx} ${ly}) rotate(${18 * k}) scale(1.25)`}><path d="M-100 6 Q-90 -44 0 -46 Q90 -44 100 6 Q0 28 -100 6 Z" fill="#a85c38" {...J27} /><ellipse cy={-52} rx={26} ry={17} fill="#8a5a3a" {...J27} /></g>
    <Dedos4 s={s} pts={[[1054, 901], [lx + 4, ly - 62]]} />
    {k > 0.45 && <Cheiro4 a={a} xs={[990, 1370]} y={860} s={k01(k, 0.45, 1)} />}
    <Ov id="q15o" a={a} k={1} x={400} y={1270} s={2.35} expr={k > 0.6 ? "medo" : "surpresa"} vira={0.55} olho={[24, -4]} incl={lerp(12, -8, k01(k, 0.5, 1))} maoE={[-70, -90]} maoD={[80, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P16 — cheio de bicho! (batida cômica)
const c16 = (a: number) => { const v = k01(a, C.p16, C.p16 + 0.5), hit = C.p16 + 0.04; return <V>
  <FundoRaios a={a} cx={960} cy={640} /><Luz x={960} y={640} rx={620} ry={520} o={0.5} />
  <g filter="url(#t2)">
    <g transform="translate(960 1080) scale(2.15)"><PotePodre40 a={a * 1.4} /></g>
    <g transform={`translate(${960 + 360 * v} ${520 - 520 * v + 220 * v * v}) rotate(${280 * v}) scale(1.7)`}><path d="M-100 6 Q-90 -44 0 -46 Q90 -44 100 6 Q0 28 -100 6 Z" fill="#a85c38" {...J27} /><ellipse cy={-52} rx={26} ry={17} fill="#8a5a3a" {...J27} /></g>
    {[[-62, 0.1], [66, 1.9]].map(([x, f]) => { const y = 470 - 40 * abs(s_(a * 6 + f)); return <g key={x} transform={`translate(${960 + x * 6.2} ${y}) rotate(${x * 0.2}) scale(2)`}><path d="M-17 26 Q-22 -18 0 -24 Q22 -18 17 26 Q0 34 -17 26 Z" fill="#cfe39a" {...J27} strokeWidth={3} /><circle cx={-6} cy={-5} r={3.6} fill="#3b2416" /><circle cx={7} cy={-5} r={3.6} fill="#3b2416" /><path d="M-6 5 q6 7 13 0" fill="none" {...J27} strokeWidth={2.6} /></g>; })}
    <Ov id="q16o" a={a} k={1} x={1610} y={1220} s={2.2} expr="surpresa" vira={-0.6} olho={[-24, -4]} incl={12} reacao maoE={[-108, -180]} maoD={[60, -210]} />
    <Ps id="q16a" a={a} k={3} x={350} y={1330} s={2.6} {...GUARDA} expr="espanto" vira={0.45} rot={-9} maoE={[-96, -220]} maoD={[108, -224]} />
  </g>
  {a >= hit && <Impacto a={a} de={hit} x={960} y={560} r={430} n={14} />}
</V>; };
// ---------------------------------------------------------------- P17 — e um fedor!: pregador no nariz
const c17 = (a: number) => { const e = salta(a, M.fedor - 0.2, 0.22, 2); return <V>
  <Sala33 janela={300} cor={["#e6efc0", "#d3e0a0"]} />
  <Cheiro4 a={a} xs={[160, 420, 1320, 1700]} y={880} s={1.5} />
  <g filter="url(#t2)">
    <Ps id="q17a" a={a} k={3} x={1480} y={1320} s={2.6} {...GUARDA} expr="olhos-fechados" vira={0.4} incl={9} maoE={[14, -268]} maoD={[118, -200 + 30 * s_(a * 18)]} />
    <Ov id="q17o" a={a} k={2} x={730} y={1560} s={4.4} expr="firme" vira={0} incl={-4 + 2 * s_(a * 9)} maoE={[-70, -92]} maoD={[62, -112]} />
    <g transform={`translate(${730 + 4.4 * 9} ${1560 - 4.4 * 176}) scale(${e || 0.001})`}><Pregador4 s={3.2} /></g>
  </g>
  <g transform="translate(1800 1080) scale(0.9)"><PotePodre40 a={a} /></g>
</V>; };
// ---------------------------------------------------------------- P18 — e lá fora?: a ovelha puxa o pano da barraca
const c18 = (a: number) => { const k = suave(a, C.p18, C.p18 + 0.65), x0 = lerp(930, 560, k), x1 = lerp(1000, 1500, k); return <V>
  <Acampamento40 a={a} />
  <g filter="url(#t2)">
    <path d={`M-200 -200 L${x0 + 160} -200 Q${x0 - 40} 500 ${x0} 1280 L-200 1280 Z`} fill="#c98a5a" {...J27} strokeWidth={10} />
    <path d={`M2120 -200 L${x1 - 130} -200 Q${x1 + 60} 500 ${x1} 1280 L2120 1280 Z`} fill="#b9795a" {...J27} strokeWidth={10} />
    <path d="M180 -100 Q260 500 150 1200 M1760 -100 Q1680 500 1800 1200" fill="none" {...J27} strokeWidth={7} opacity={0.35} />
    <Ov id="q18o" a={a} k={1} x={x0 - 250} y={1230} s={2.6} expr={k > 0.7 ? "surpresa" : "doce"} vira={0.5} olho={[22, 2]} maoE={[-70, -90]} maoD={[108, -136]} />
    <Cascos4 s={2.6} pts={[[x0 - 250 + 108 * 2.6, 1230 - 136 * 2.6]]} />
  </g>
  <Luz x={1040} y={1000} rx={300 * k + 40} ry={120} o={0.5} />
</V>; };
// ---------------------------------------------------------------- P19 — maná novinho, de graça
const c19 = (a: number) => { const g = M.graca - 0.05, ab = s_(a * 9); return <V>
  <Acampamento40 a={a} /><Luz x={960} y={820} rx={1100} ry={300} o={0.6} />
  <Queda4 a={a} n={18} de={C.p19 - 1.4} />
  <g filter="url(#t2)">
    <ComCesto id="q19a" a={a} k={2} x={1330} y={1230} s={2.45} p={MOCA} vira={-0.4} />
    <g transform="translate(560 1010)"><ellipse rx={330} ry={90} fill="#fffdf4" {...J27} /></g>
    <Ov id="q19o" a={a} k={1} x={560} y={1090} s={2.5} expr="ri" vira={0.15} incl={6 * s_(a * 4)} maoE={[-118, -150 - 46 * ab]} maoD={[118, -150 + 46 * ab]} />
    <g transform="translate(560 1070)">{Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${-300 + i * 55} ${20 * s_(i * 2.3)}) rotate(${i * 40})`}><Floco4 s={1.1} /></g>)}</g>
  </g>
  {a >= g && <Brilhos a={a} pts={[[180, 720, 34], [930, 640, 30], [1010, 900, 26], [1790, 700, 34], [1650, 980, 28]]} />}
</V>; };
// ---------------------------------------------------------------- P20 — a misericórdia de Deus é assim
const Sol: React.FC<{ x: number; y: number; a: number; r?: number }> = ({ x, y, a, r = 190 }) => <g transform={`translate(${x} ${y})`}><g transform={`rotate(${a * 8})`}>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-30 ${-r - 40} L0 ${-r - 190} L30 ${-r - 40} Z`} transform={`rotate(${i * 30})`} fill="#ffe29a" />)}</g><circle r={r} fill="#f9d66a" {...J27} strokeWidth={7} /></g>;
const c20 = (a: number) => { const k = suave(a, C.p20 - 0.2, C.p21); return <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#c4e4ec" /><Luz x={1000} y={lerp(760, 460, k)} rx={820} ry={600} o={0.75} />
  <Sol x={1000} y={lerp(760, 470, k)} a={a} />
  <path d="M-200 700 Q400 560 1000 690 T2200 640 L2200 1300 L-200 1300 Z" fill="#c9dcae" {...J27} /><path d="M-200 840 Q500 730 1100 820 T2200 790 L2200 1300 L-200 1300 Z" fill="#a9c77f" {...J27} />
  <g filter="url(#t2)">
    <Ps id="q20j" a={a} k={2} x={1340} y={1490} s={3} {...JESUS2} expr="sorri" vira={-0.3} olho={[-18, 6]} maoE={[-116, -176]} maoD={[92, -168 + 4 * s_(a * 2)]} />
    <Ov id="q20o" a={a} k={1} x={560} y={1270} s={2.3} expr="doce" vira={0.45} incl={8 + 3 * s_(a * 2.6)} maoE={[-30, -120]} maoD={[30, -120]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P21 — Lamentações 3
const c21 = (a: number) => { const e = salta(a, C.p21 - 0.04, 0.35, 1.1); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><Luz x={1200} y={560} rx={900} ry={620} o={0.7} />
  <g transform={`translate(1220 ${lerp(1500, 560, e)})`}><Folha26 titulo="LAMENTAÇÕES 3" linhas={[{ txt: "SE RENOVA", tam: 160 }, { txt: "*TODA MANHÃ*", tam: 160, m: suave(a, M.ela + 0.1, M.ela + 0.8) }]} h={800} w={1120} rot={1} /></g>
  <g filter="url(#t2)"><Ov id="q21o" a={a} k={2} x={330} y={1260} s={2.8} expr="fala" vira={0.5} olho={[18, -6]} incl={-3 + 2 * s_(a * 2.6)} maoE={[-70, -90]} maoD={[120, -170]} /></g>
</V>; };
// ---------------------------------------------------------------- P22 — toda manhã: o calendário virando, sol em toda folha
const c22 = (a: number) => { const f = Math.max(0, a - C.p22) * 2.4, n = Math.floor(f), q = f - n, dias = ["SEGUNDA", "TERÇA", "QUARTA", "QUINTA", "SEXTA", "SÁBADO"];
  const pag = (i: number) => <g><rect x={-330} y={-300} width={660} height={640} fill="#fffaf0" {...J27} strokeWidth={8} /><text y={-140} fontFamily={FONTE.titulo} fontSize={130} fill="#c8392b" textAnchor="middle">{dias[i % 6]}</text><g transform="translate(0 125) scale(0.6)"><Sol x={0} y={0} a={a} r={170} /></g><path d="M-60 115 l0 6 M60 115 l0 6 M-50 165 q50 46 100 0" fill="none" {...J27} strokeWidth={11} /></g>;
  return <V>
  <Sala33 janela={320} /><Luz x={1240} y={540} rx={640} ry={540} o={0.6} />
  <g filter="url(#t2)">
    <g transform="translate(1240 500)">{pag(n + 1)}{q < 0.7 ? <g transform={`translate(0 -300) scale(1 ${1 - q / 0.7}) translate(0 300)`}>{pag(n)}</g> : null}<rect x={-350} y={-340} width={700} height={70} rx={14} fill="#c8392b" {...J27} strokeWidth={7} />{[-220, -70, 70, 220].map((x) => <path key={x} d={`M${x} -362 l0 50`} stroke="#3b2416" strokeWidth={20} strokeLinecap="round" />)}</g>
    <Ov id="q22o" a={a} k={1} x={640} y={1260} s={2.3} expr="ri" vira={0.45} olho={[20, -8]} maoE={[-100, -200]} maoD={[118, -150 - 50 * Math.min(1, q / 0.7)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P23 — se você errou feio ontem: Bia na cama com o pote de ONTEM
const BIA_PELE = "#eebd98";
const c23 = (a: number) => <V>
  <Sala33 janela={300} />
  <g filter="url(#t2)"><g transform="translate(1100 760) scale(1.28)"><Cama40 parte="fundo" /><Bia id="q23b" a={a} x={0} y={440} s={2.4} expr="triste" vira={0.25} olho={[14, 18]} incl={6} maoE={[-40, -100]} maoD={[108, -198]} /><Cama40 parte="frente" />
      <g transform="translate(172 46) scale(0.78)"><Pote4 etq="ONTEM" semTampa /></g>{a > M.ontem - 0.5 && <Cheiro4 a={a} xs={[190, 240]} y={-150} s={0.55} />}
      <Dedos4 s={2.4} cor={BIA_PELE} pts={[[252, -34]]} /></g>
    <Ov id="q23o" a={a} k={1} x={300} y={1320} s={2.2} expr="triste" vira={0.5} olho={[22, -12]} incl={7} maoE={[-70, -80]} maoD={[92, -140]} /></g>
</V>;
// ---------------------------------------------------------------- P24 — a de ontem já foi: direto pro lixo
const c24 = (a: number) => { const v = k01(a, M.foi - 0.5, M.foi + 0.05), dentro = v >= 1, px = lerp(910, 1420, v), py = lerp(960, 760, v) - 420 * s_(v * Math.PI) + 140 * v * v; return <V>
  <Sala33 janela={1700} />
  <g filter="url(#t2)">
    <Ov id="q24o" a={a} k={1} x={620} y={1240} s={2.6} expr={dentro ? "ri" : "firme"} vira={0.45} olho={[22, -10]} pulo={dentro ? 18 * abs(s_(a * 9)) : 0} maoE={v > 0 ? (dentro ? [-112, -196] : [-80, -110]) : [56, -100]} maoD={v > 0 ? [118, -180] : [118, -122]} />
    {!dentro && <g transform={`translate(${px} ${py}) rotate(${150 * v}) translate(0 120) scale(0.95)`}><Pote4 etq="ONTEM" semTampa /></g>}
    {v <= 0 && <Cascos4 s={2.6} pts={[[620 + 56 * 2.6, 1240 - 100 * 2.6], [620 + 118 * 2.6, 1240 - 122 * 2.6]]} />}
    <g transform="translate(1440 1070) scale(1.25)"><Lixeira4 abre={dentro ? 1 - suave(a, M.foi + 0.08, M.foi + 0.3) : 1} /></g>
  </g>
  {dentro && <Impacto a={a} de={M.foi + 0.05} x={1440} y={640} r={230} n={10} />}
</V>; };
// ---------------------------------------------------------------- P25 — a de hoje chegou antes de você acordar
const c25 = (a: number) => { const d = suave(a, M.chegou - 0.45, M.chegou + 0.4), s = 2.7, jx = 1500, cx = 1235, base = lerp(760, 900, d), hy = base - 130; return <V>
  <Sala33 janela={180} cor={["#fbe9c4", "#f4dcaa"]} /><Luz x={1250} y={600} rx={620} ry={560} o={0.8} />
  <g filter="url(#t2)"><g transform="translate(590 800) scale(0.98)"><Cama40 parte="fundo" /><Bia id="q25b" a={a} x={0} y={440} s={2.5} expr="olhos-fechados" incl={-8 + 1.5 * s_(a * 2)} maoE={[-40, -100]} maoD={[40, -100]} /><Cama40 parte="frente" /></g>
    <Ps id="q25j" a={a} k={2} x={jx} y={1380} s={s} {...JESUS2} expr="sorri" vira={-0.45} olho={[-22, 12]} incl={-4} maoE={[(cx - 112 - jx) / s, (hy - 1380) / s]} maoD={[(cx + 112 - jx) / s, (hy - 1380) / s]} />
    <path d="M1070 900 L1400 896 L1408 950 L1064 954 Z" fill="#c98f5a" {...J27} strokeWidth={6} /><path d="M1100 952 L1096 1150 M1370 950 L1376 1150" stroke="#3b2416" strokeWidth={28} />
    <g transform={`translate(${cx} ${base})`}><Cesto40 s={0.95} /><g transform="translate(0 -62)"><Hoje4 s={0.8} /></g></g><Dedos4 s={s} pts={[[cx - 122, hy], [cx + 122, hy]]} />
    <Ov id="q25o" a={a} k={1} x={880} y={1220} s={1.65} expr="doce" vira={0.1} incl={5} maoE={[-50, -100]} maoD={[14, -154]} /></g>
</V>; };
// ---------------------------------------------------------------- P26 — fresquinha, que nem o maná: ele entrega, ela sorri
const c26 = (a: number) => { const k = suave(a, C.p26, C.p26 + 0.6), s = 2.8, cx = lerp(980, 880, k), base = 970, hy = base - 170; return <V>
  <Sala33 janela={960} /><Luz x={940} y={640} rx={820} ry={600} o={0.85} />
  <Queda4 a={a} n={22} de={C.p26 - 1.2} />
  <g filter="url(#t2)">
    <Bia id="q26b" a={a} x={420} y={1440} s={s} expr={k > 0.6 ? "sorri" : "espanto"} vira={0.45} olho={[18, 6]} incl={4} maoE={[-52, -130]} maoD={[(cx - 180 - 420) / s, (hy - 1440) / s]} />
    <Ps id="q26j" a={a} k={2} x={1380} y={1440} s={s} {...JESUS2} expr="sorri" vira={-0.45} olho={[-18, 6]} incl={-4} maoE={[(cx + 180 - 1380) / s, (hy - 1440) / s]} maoD={[40, -116]} />
    <g transform={`translate(${cx} ${base})`}><Cesto40 s={1.5} /><g transform="translate(0 -92)"><Hoje4 s={1.3} /></g></g>
    <Dedos4 s={s} cor={BIA_PELE} pts={[[cx - 184, hy]]} /><Dedos4 s={s} pts={[[cx + 184, hy]]} />
    <Ov id="q26o" a={a} k={1} x={1735} y={1150} s={1.45} expr="ri" vira={-0.35} pulo={14 * abs(s_(a * 8))} maoE={[-100, -196]} maoD={[100, -196]} />
  </g>
  {a > C.p26 + 0.5 && <Brilhos a={a} pts={[[730, 560, 30], [1180, 590, 34], [960, 470, 26]]} />}
</V>; };

export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cam: push(1.0, 1.05, 960, 540, 1100, 640), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 960, 640), cena: c2 },
  { de: C.p3, cam: push(1.06, 1.0, 960, 500, 960, 540), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.08, 960, 540, 960, 620), cena: c4 },
  { de: C.p5, cam: push(1.07, 1.0, 960, 640, 960, 540), tremor: (a) => tremor(a, [M.branq - 0.02], 8, 0.3), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 960, 700), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 980, 640), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1150, 560), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1150, 560), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.03), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.04), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.05, 960, 540, 1100, 640), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.07, 960, 540, 800, 620), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.09, 960, 540, 1100, 620), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [C.p16 + 0.05], 12, 0.35), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.06, 960, 540, 760, 620), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.05, 960, 540, 960, 620), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.06, 960, 540, 900, 660), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.04), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.07, 960, 540, 1150, 600), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.04), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.06, 960, 540, 1150, 640), cena: c25 },
  { de: C.p26, cam: push(1.0, 1.07, 960, 540, 960, 640), cena: c26 },
];
export const APOIO_4: Ap[] = [
  { t: M.branq - 0.1, txt: "TUDO *BRANQUINHO*", ate: C.p6 - 0.03 },
  { t: M.graca - 0.6, txt: "DE *GRAÇA*", ate: C.p20 - 0.03 },
  { t: M.deont, txt: "ONTEM *JÁ FOI*", ate: C.p25 - 0.03 },
  { t: C.p26 + 0.1, txt: "A DE *HOJE*", ate: INI.i3 - 0.1 },
];
export const SFX_4: Sfx[] = [
  { t: M.comecou - 0.05, sfx: "pagina", forca: 0.55 }, { t: M.comecou + 0.35, sfx: "brilho", forca: 0.35 }, { t: C.p2, sfx: "vento_seco", forca: 0.3 }, { t: M.fome - 0.05, sfx: "boing", forca: 0.35 },
  { t: C.p3, sfx: "luz", forca: 0.35 }, { t: M.ceu, sfx: "brilho", forca: 0.3 }, { t: C.p4, sfx: "pano", forca: 0.4 }, { t: M.branq - 0.04, sfx: "coral_brilho", forca: 0.45 },
  { t: C.p6, sfx: "pop", forca: 0.3 }, { t: C.p7 + 0.08, sfx: "pop", forca: 0.4 }, { t: C.p8 + 0.25, sfx: "caneta", forca: 0.35 }, { t: M.oque2 - 0.75, sfx: "carimbo", forca: 0.45 },
  { t: C.p10, sfx: "pop", forca: 0.35 }, { t: C.p10 + 0.42, sfx: "boing", forca: 0.4 }, { t: C.p11 + 0.25, sfx: "whoosh", forca: 0.35 }, { t: C.p12 + 0.1, sfx: "pop", forca: 0.4 },
  { t: C.p14 + 0.15, sfx: "pop", forca: 0.3 }, { t: M.olhar - 0.4, sfx: "papel", forca: 0.25 }, { t: C.p16 + 0.04, sfx: "boing", forca: 0.6 }, { t: M.fedor - 0.2, sfx: "pop", forca: 0.45 }, { t: M.fedor + 0.1, sfx: "risadinha", forca: 0.3 },
  { t: C.p18, sfx: "pano", forca: 0.45 }, { t: M.graca - 0.05, sfx: "brilho", forca: 0.4 }, { t: C.p20, sfx: "coral_brilho", forca: 0.35 }, { t: C.p21, sfx: "pagina", forca: 0.45 }, { t: M.ela + 0.1, sfx: "marca_texto", forca: 0.4 },
  { t: C.p22, sfx: "papel", forca: 0.35 }, { t: M.foi - 0.5, sfx: "whoosh", forca: 0.35 }, { t: M.foi + 0.05, sfx: "baque", forca: 0.4 }, { t: M.chegou + 0.4, sfx: "ding", forca: 0.3 }, { t: C.p26, sfx: "coral_brilho", forca: 0.45 },
];
