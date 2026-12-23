// Ep. 40 — PARTE 7: final (F1, F2, F3). Os quatro presentes em sequência, "ele viu você", o envio e a emenda com o quadro 0.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, Sfx, suave, T, V, w } from "./comum";
import { Acampamento40, Bia, Campo27, Cesto40, Coracao32, J27, JESUS2, Nair, Notas40, Pedrao40, Rafa, Rua38, Sala33, Sopro40 } from "./kit40";
import { BiaFone40, cena1, Fone40 } from "./planos1";
const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = { resp: w("F1", "respirou."), chance: w("F1", "chance"), liv: w("F1", "livramento"), mus: w("F1", "música,"), mas: w("F2", "Mas"), ele: w("F2", "ele"), dia: w("F2", "dia"), alg: w("F3", "alguém"), des: w("F3", "desanimado"), fim: w("F3", "hoje.") };
const C = { a: INI.final, b: D(M.chance - 0.22), c: D(M.liv - 0.22), d: D(M.mus - 0.36), e: D(T.F2 - 0.1), f: D(M.mas - 0.12), g: D(M.dia - 0.25), h: D(T.F3 - 0.1), i: D(M.alg + 0.62), loop: D(M.fim + 0.42) };
const ENVIA = M.alg + 0.2;
const ar = (a: number) => { const k = suave(a, C.a + 0.05, M.resp + 0.2); return <V><Campo27 id="f1" /><ellipse cx={1150} cy={480} rx={760} ry={580} fill="#eaf6f2" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><Bia id="f1b" a={a} x={1200} y={1540 - 24 * k} s={3.35 + 0.08 * k} expr="olhos-fechados" incl={-5 * k} maoE={[-34, -140]} maoD={[34, -140]} /><Ov id="f1o" a={a} k={1} x={360} y={1330} s={2.3} expr="feliz" vira={0.4} incl={-5 * k} maoE={[-46, -120]} maoD={[46, -120]} /><g transform="translate(1120 640)"><Sopro40 a={a} k={k} s={1.2} /></g></g></V>; };
const chance = (a: number) => <V><Acampamento40 a={a} /><ellipse cx={960} cy={420} rx={820} ry={520} fill="#fff3bf" opacity={0.6} filter="url(#bri2)" />
  <g filter="url(#t2)"><Bia id="f2b" a={a} x={620} y={1500} s={3.05} expr="sorri" vira={0.4} maoE={[-46, -110]} maoD={[104, -160]} /><Ps id="f2j" a={a} k={2} x={1360} y={1510} s={3.05} {...JESUS2} expr="sorri" vira={-0.4} maoE={[-104, -160]} maoD={[46, -110]} /><g transform="translate(985 1090)"><Cesto40 s={1.25} /></g><Ov id="f2o" a={a} k={1} x={200} y={1320} s={1.7} expr="ri" vira={0.5} pulo={14 * abs(s_(a * 8))} maoE={[-100, -200]} maoD={[100, -200]} /></g></V>;
const livra = (a: number) => <V><Rua38 a={a} />
  <g filter="url(#t2)"><Ps id="f3j" a={a} k={2} x={1230} y={1560} s={2.45} {...JESUS2} expr="sorri" vira={-0.2} maoE={[-118, -396]} maoD={[118, -396]} /><g transform={`translate(${1090 + 4 * s_(a * 9)} 296)`}><Pedrao40 s={1.2} rot={2 * s_(a * 3)} /></g><BiaFone40 id="f3b" a={a} x={800} y={1630} s={2.7} expr="calmo" vira={-0.1} olho={[-4, 14]} /><Ov id="f3o" a={a} k={1} x={300} y={1330} s={2.15} expr="surpresa" vira={0.5} olho={[20, -22]} maoE={[-46, -120]} maoD={[108, -196]} /></g></V>;
const musica = (a: number) => <V><Campo27 id="f4" /><ellipse cx={1000} cy={460} rx={820} ry={580} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" /><g transform="translate(980 760)"><Notas40 a={a} n={8} s={1.3} larg={1300} /></g>
  <g filter="url(#t2)"><Bia id="f4b" a={a} x={780} y={1530} s={3.05} expr="olhos-fechados" vira={0.3} incl={6 + 3 * s_(a * 2.6)} maoE={[-34, -150]} maoD={[34, -150]} /><Ps id="f4j" a={a} k={2} x={1330} y={1540} s={3.25} {...JESUS2} expr="fala" vira={-0.3} incl={-4 + 3 * s_(a * 2.6)} maoE={[-116, -170]} maoD={[54, -130]} /><Ov id="f4o" a={a} k={1} x={280} y={1320} s={2} expr="ri" vira={0.4} incl={6 * s_(a * 2.6)} maoE={[-100, -196]} maoD={[100, -196]} /></g></V>;
const naoViu = (viu: boolean) => (a: number) => { const k = viu ? suave(a, C.f + 0.05, C.f + 0.4) : 0; return <V><Rua38 a={a} />{viu && <ellipse cx={960} cy={480} rx={860} ry={600} fill="#fff6cf" opacity={0.8} filter="url(#bri2)" />}
  <g filter="url(#t2)"><Ps id={`f5j${viu ? 1 : 0}`} a={a} k={2} x={1320} y={1500} s={3.05} {...JESUS2} expr="sorri" vira={-0.4} olho={[-18, 2]} maoE={[lerp(-46, -112, k), lerp(-110, -170, k)]} maoD={[46, -110]} />{viu ? <Bia id="f5b1" a={a} x={760} y={1530} s={3.1} expr={k > 0.6 ? "sorri" : "espanto"} vira={lerp(-0.2, 0.5, k)} olho={[lerp(-2, 20, k), lerp(14, -4, k)]} maoE={[-46, -110]} maoD={[46, -110]} /> : <BiaFone40 id="f5b0" a={a} x={760} y={1530} s={3.1} expr="calmo" vira={-0.1} olho={[-2, 16]} />}<Ov id={`f5o${viu ? 1 : 0}`} a={a} k={1} x={250} y={1320} s={2} expr={viu ? "ri" : "firme"} vira={0.5} olho={[20, -12]} pulo={viu ? 16 * abs(s_(a * 8)) : 0} maoE={[-46, -110]} maoD={[108, -190]} /></g></V>; };
const dia = (a: number) => <V><Campo27 id="f7" /><ellipse cx={960} cy={420} rx={860} ry={560} fill="#fff3bf" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="f7j" a={a} k={2} x={1210} y={1430 - 8 * abs(s_(a * 5))} s={2.9} {...JESUS2} expr="sorri" vira={-0.2} maoE={[-104, -130]} maoD={[118, -210]} /><Bia id="f7b" a={a} x={720} y={1440 - 8 * abs(s_(a * 5 + 1))} s={2.75} expr="sorri" vira={0.2} maoE={[-100, -206]} maoD={[104, -134]} /><Ov id="f7o" a={a} k={1} x={260} y={1300} s={1.95} expr="ri" pulo={30 * abs(s_(a * 7))} maoE={[-104, -206]} maoD={[104, -206]} /></g><Brilhos a={a} pts={[[420, 220, 30], [960, 150, 26], [1620, 260, 32]]} /></V>;
const manda = (a: number) => { const t = "DEUS CANTA", t2 = "POR VOCÊ", n = Math.round((t.length + t2.length) * k01(a, C.h + 0.02, ENVIA)), e = suave(a, ENVIA, ENVIA + 0.2); return <V>
  <Sala33 janela={420} /><ellipse cx={1250} cy={540} rx={560} ry={560} fill="#fff3bf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><Nair id="f8b" a={a} x={760} y={1400} s={2.9} expr="sorri" vira={0.5} olho={[18, -2]} maoE={[-46, -92]} maoD={[112, -178]} />
    <g transform={`translate(1290 560) rotate(${3 + 1.5 * s_(a * 2.4)}) scale(1.62)`}><rect x={-168} y={-300} width={336} height={600} rx={44} fill="#2f2a3a" {...J27} strokeWidth={6} /><rect x={-148} y={-272} width={296} height={544} rx={26} fill="#f3ead6" {...J27} strokeWidth={3} />
      <g transform={`translate(0 ${lerp(70, -70, e)}) scale(${1 + 0.06 * Math.exp(-7 * Math.max(0, a - ENVIA))})`}><path d="M-134 -86 L132 -88 Q142 -88 142 -74 L142 60 L154 92 L114 80 L-132 82 Q-142 82 -142 68 L-142 -74 Q-142 -86 -134 -86 Z" fill={e > 0.5 ? "#cfe6b4" : "#fffaf0"} {...J27} /><text y={-16} fontFamily={FONTE.titulo} fontSize={56} fill={L} textAnchor="middle">{t.slice(0, n)}</text><text y={56} fontFamily={FONTE.titulo} fontSize={66} fill="#c8392b" textAnchor="middle">{t2.slice(0, Math.max(0, n - t.length))}</text></g></g>
    <Ov id="f8o" a={a} k={1} x={270} y={1290} s={2.4} expr="feliz" vira={0.6} olho={[22, -8]} maoE={[-46, -110]} maoD={[104, -160]} /></g></V>; };
const recebe = (a: number) => <V><Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} /><ellipse cx={1040} cy={500} rx={760} ry={580} fill="#fff3bf" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)"><Rafa id="f9b" a={a} x={1060} y={1540} s={3.3} expr={a > M.des + 0.2 ? "sorri" : "triste"} vira={-0.15} maoE={[-8, -146]} maoD={[46, -112]} objE={<Fone40 s={0.66} rot={6} />} /><Ov id="f9o" a={a} k={2} x={430} y={1310} s={2.6} expr="doce" vira={0.6} olho={[20, -10]} maoE={[-42, -110]} maoD={[108, -150]} />
    {[0, 1].map((i) => { const p = (a * 0.8 + i / 2) % 1; return <g key={i} transform={`translate(${1500 + 30 * s_(p * 6 + i)} ${620 - 420 * p})`} opacity={Math.min(1, 3 * (1 - p))}><Coracao32 s={0.55 + 0.4 * p} bate={0} /></g>; })}</g></V>;
const volta = (a: number) => <g>{cena1(0)}{void a}</g>;

export const PLANOS_7: Plano[] = [
  { de: C.a, virada: true, cam: push(1.0, 1.04, 960, 540, 1100, 520), cena: ar }, { de: C.b, cam: push(1.0, 1.05), cena: chance }, { de: C.c, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: livra }, { de: C.d, cam: push(1.0, 1.06, 960, 540, 1020, 540), cena: musica },
  { de: C.e, cam: push(1.0, 1.03), cena: naoViu(false) }, { de: C.f, cam: push(1.0, 1.05, 960, 540, 1020, 560), cena: naoViu(true) }, { de: C.g, cam: push(1.0, 1.05), cena: dia }, { de: C.h, cam: push(1.0, 1.05, 960, 540, 1200, 560), cena: manda }, { de: C.i, cam: push(1.0, 1.06, 960, 540, 1040, 560), cena: recebe }, { de: C.loop, cena: volta },
];
export const APOIO_7: Ap[] = [{ t: M.ele - 0.05, txt: "ELE VIU *VOCÊ*", ate: C.g - 0.05 }];
export const SFX_7: Sfx[] = [
  { t: C.a, sfx: "vento", forca: 0.3 }, { t: C.b, sfx: "pop", forca: 0.3 }, { t: C.c, sfx: "tum", forca: 0.35 }, { t: C.d, sfx: "coral_brilho", forca: 0.45 }, { t: C.f, sfx: "ding", forca: 0.35 }, { t: C.g, sfx: "sinos_alegria", forca: 0.3 }, { t: ENVIA, sfx: "pop", forca: 0.45 }, { t: C.i + 0.2, sfx: "coracao", forca: 0.35 }, { t: C.loop, sfx: "whoosh", forca: 0.3 },
];
