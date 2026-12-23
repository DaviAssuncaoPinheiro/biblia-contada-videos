// Ep. 36 — PARTE 7: final (F1, J1, F1b, F2). O que ele prometeu: "todos os dias". Resumo das quatro histórias com Jesus do lado, o envio e a emenda com o quadro 0.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Bia, Campo27, Coracao32, DAVI31, DISC32, Folha26, FundoRaios, J27, JESUS2, JOPOBRE33, MarBravo36, Navio36, OndaFrente36, PAULO34, Rafa, Rebanho33, Sala33 } from "./kit36";
import { cena1 } from "./planos1";
const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = { mat: w("F1", "Mateus."), jes: w("F1", "Jesus"), todos: w("J1", "todos"), ate: w("J1", "até"), bons: w("F1b", "bons."), ta: w("F1b", "Tá", 2), tod2: w("F1b", "todos."), hoje: w("F1b", "hoje."), manda: w("F2", "manda"), alg: w("F2", "alguém"), cans: w("F2", "cansado"), esp: w("F2", "esperar.") };
const C = { a: INI.final, b: D(M.jes - 0.1), c: D(T.J1 - 0.08), d: D(M.ate - 0.1), e: D(T.F1b - 0.08), f: D(M.ta - 0.08), g: D(T.F2 - 0.1), h: D(M.cans - 0.08), loop: D(M.esp + 0.42) };
const ENVIA = M.alg + 0.2;

const pergunta = (a: number) => { const m = suave(a, M.mat - 0.6, M.mat + 0.1), e = Easing.out(Easing.back(1.1))(k01(a, C.a, C.a + 0.4)); return <V><FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1230 ${lerp(1500, 548, e)})`}><Folha26 titulo="MATEUS 28:20" linhas={[{ txt: "A ÚLTIMA", tam: 130 }, { txt: "*FRASE*", tam: 190, m }]} h={860} w={1100} rot={1} /></g>
  <g filter="url(#t2)"><Ov id="f1o" a={a} k={1} x={320} y={1250} s={2.9} expr="fala" vira={0.5} olho={[20, -8]} incl={3 * s_(a * 3)} maoE={[-46, -120]} maoD={[114, -184]} /></g></V>; };
const amigos = (a: number) => <V><Campo27 id="f2c" /><ellipse cx={960} cy={480} rx={560} ry={480} fill="#fff6cf" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)">{[0, 1, 2, 3].map((i) => <Ps key={i} id={`f2d${i}`} a={a + i} x={[250, 560, 1370, 1680][i]} y={1180 + (i % 3 ? 40 : 0)} s={1.95} {...DISC32[i]} expr="calmo" vira={i < 2 ? 0.5 : -0.5} maoE={[-44, -90]} maoD={[44, -90]} />)}
    <Ps id="f2j" a={a} k={2} x={960} y={1310} s={2.6} {...JESUS2} expr="sorri" vira={0.35 * s_(a * 1.6)} maoE={[-116, -186]} maoD={[116, -186]} /><Ov id="f2o" a={a} k={1} x={960 - 420} y={1330} s={1.75} expr="doce" vira={0.5} olho={[16, -14]} maoE={[-40, -110]} maoD={[42, -112]} /></g></V>;
const fala = (a: number) => { const z = 1 + 0.05 * Math.exp(-6 * Math.max(0, a - M.todos)); return <V><rect width={1920} height={1080} fill="#fbe6b8" /><ellipse cx={760} cy={560} rx={900} ry={680} fill="#fff6cf" filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="f3j" a={a} k={2} x={760} y={1620} s={3.7} {...JESUS2} expr="fala" vira={0.05} incl={1.5 * s_(a * 1.8)} maoE={[-60, -120]} maoD={[60, -120]} /><Ov id="f3o" a={a} k={2} x={1590} y={1310} s={2.5} expr="doce" vira={-0.5} olho={[-18, -10]} maoE={[-42, -120]} maoD={[42, -120]} /></g>
  <Balao x={1380} y={250} w={820} h={330} txt={["EU TÔ COM VOCÊS", "*TODOS OS DIAS*"]} tam={112} ponta={[1010, 560]} s={z * salta(a, C.c + 0.12, 0.25, 1.3)} rot={-1.5} /></V>; };
/** passa pelas quatro histórias: Jesus sempre junto */
const FU: [string, (a: number) => React.ReactNode][] = [
  ["NO NAVIO", (a) => <g transform="translate(0 40) scale(0.42)"><g transform="translate(-960 -640)"><MarBravo36 a={a} y={720} /><g transform="translate(960 800)"><Navio36 parte="fundo" a={a} /><Ps id="q1p" a={a} x={-230} y={-60} s={1.3} {...PAULO34} expr="sorri" /><Ps id="q1j" a={a} x={220} y={-60} s={1.45} {...JESUS2} expr="sorri" /><Navio36 parte="frente" a={a} /></g><OndaFrente36 a={a} y={920} /></g></g>],
  ["NA PERDA", (a) => <g transform="translate(0 40) scale(0.42)"><g transform="translate(-960 -640)"><Campo27 id="q2" /><Ps id="q2p" a={a} x={720} y={1330} s={2.4} {...JOPOBRE33} expr="olhos-fechados" incl={6} vira={0.4} /><Ps id="q2j" a={a} x={1220} y={1330} s={2.6} {...JESUS2} expr="sorri" vira={-0.4} maoE={[-126, -196]} /></g></g>],
  ["NO PASTO", (a) => <g transform="translate(0 40) scale(0.42)"><g transform="translate(-960 -640)"><Campo27 id="q3" /><Rebanho33 a={a} n={7} x0={300} x1={1640} y={820} /><Ps id="q3p" a={a} x={720} y={1330} s={2.4} {...DAVI31} expr="sorri" vira={0.3} /><Ps id="q3j" a={a} x={1220} y={1330} s={2.6} {...JESUS2} expr="sorri" vira={-0.3} /></g></g>],
];
const quadros = (a: number) => <V><FundoRaios a={a} cx={960} cy={500} />
  <g filter="url(#t2)">{FU.map(([t, c], i) => { const e = salta(a, C.d + 0.02 + i * 0.3, 0.32, 1.25), x = 345 + i * 615; return e <= 0 ? null : <g key={i} transform={`translate(${x} ${lerp(-500, 400, Math.min(1, e))}) rotate(${[-2, 1, 2.4][i] + s_(a * 2 + i)})`}><clipPath id={`f7q${i}`}><rect x={-270} y={-330} width={540} height={560} /></clipPath><rect x={-292} y={-352} width={584} height={730} rx={8} fill="#fffaf0" {...J27} strokeWidth={8} /><g clipPath={`url(#f7q${i})`}>{c(a)}</g><rect x={-270} y={-330} width={540} height={560} fill="none" {...J27} strokeWidth={6} /><text y={332} fontFamily={FONTE.titulo} fontSize={88} fill={i === 1 ? "#c8392b" : L} textAnchor="middle">{t}</text></g>; })}
    <Ov id="f4o" a={a} k={1} x={960} y={1395} s={1.85} expr="feliz" pulo={14 * abs(s_(a * 6))} maoE={[-92, -200]} maoD={[92, -200]} /></g></V>;
/** calendário: "só nos dias bons" riscado, depois TODOS com coração */
const calend = (todos: boolean) => (a: number) => <V><Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} /><ellipse cx={1180} cy={520} rx={760} ry={560} fill="#fff3bf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform="translate(1220 520) rotate(1.5)"><path d="M-580 -440 L576 -446 L584 440 L-576 448 Z" fill="#fffaf0" {...J27} strokeWidth={9} /><path d="M-580 -440 L576 -446 L578 -300 L-579 -294 Z" fill="#c8392b" {...J27} strokeWidth={7} /><text y={-332} fontFamily={FONTE.titulo} fontSize={112} fill="#fffaf0" textAnchor="middle">{todos ? "TODOS OS DIAS" : "SÓ NOS DIAS BONS?"}</text>
      {Array.from({ length: 21 }, (_, i) => { const x = -462 + (i % 7) * 154, y = -196 + Math.floor(i / 7) * 216, bom = [2, 10, 19].includes(i), k = todos ? (bom ? 1 : salta(a, C.f + 0.08 + i * 0.055, 0.18, 1.5)) : bom ? salta(a, C.e + 0.2 + i * 0.03, 0.2, 1.4) : 0; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-66} y={-84} width={132} height={186} rx={10} fill={k > 0.3 ? "#fdeccb" : "#e6e2da"} {...J27} strokeWidth={4} />{k < 0.3 && <path d="M-30 -8 q0 -30 26 -26 q30 -14 36 14 q14 24 -14 26 l-34 0 q-20 -2 -14 -14 Z" fill="#c3cad0" {...J27} strokeWidth={3.5} />}{k > 0 && <g transform={`translate(0 14) scale(${0.44 * k})`}><Coracao32 s={1} bate={0} /></g>}</g>; })}</g>
    <Ov id={todos ? "f6o" : "f5o"} a={a} k={1} x={300} y={1300} s={2.65} expr={todos ? "ri" : "triste"} vira={0.6} olho={[22, -10]} pulo={todos ? 18 * abs(s_(a * 7)) : 0} maoE={todos ? [-84, -196] : [-46, -100]} maoD={todos ? [90, -200] : [104, -170]} /></g></V>;
const manda = (a: number) => { const t = "ELE TÁ COM VOCÊ", t2 = "HOJE TAMBÉM", n = Math.round((t.length + t2.length) * k01(a, C.g + 0.1, ENVIA)), e = suave(a, ENVIA, ENVIA + 0.2); return <V>
  <Sala33 janela={420} /><ellipse cx={1250} cy={540} rx={560} ry={560} fill="#fff3bf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><Rafa id="f7b" a={a} x={760} y={1400} s={2.9} expr="sorri" vira={0.5} olho={[18, -2]} maoE={[-46, -92]} maoD={[112, -178]} />
    <g transform={`translate(1290 560) rotate(${3 + 1.5 * s_(a * 2.4)}) scale(1.62)`}><rect x={-168} y={-300} width={336} height={600} rx={44} fill="#2f2a3a" {...J27} strokeWidth={6} /><rect x={-148} y={-272} width={296} height={544} rx={26} fill="#f3ead6" {...J27} strokeWidth={3} />
      <g transform={`translate(0 ${lerp(70, -70, e)}) scale(${1 + 0.06 * Math.exp(-7 * Math.max(0, a - ENVIA))})`}><path d="M-134 -76 L132 -78 Q142 -78 142 -64 L142 60 L154 92 L114 80 L-132 82 Q-142 82 -142 68 L-142 -64 Q-142 -76 -134 -76 Z" fill={e > 0.5 ? "#cfe6b4" : "#fffaf0"} {...J27} /><text y={-14} fontFamily={FONTE.titulo} fontSize={42} fill={L} textAnchor="middle">{t.slice(0, n)}</text><text y={50} fontFamily={FONTE.titulo} fontSize={52} fill="#c8392b" textAnchor="middle">{t2.slice(0, Math.max(0, n - t.length))}</text></g></g>
    <Ov id="f7o" a={a} k={1} x={270} y={1290} s={2.4} expr="feliz" vira={0.6} olho={[22, -8]} maoE={[-46, -110]} maoD={[104, -160]} /></g></V>; };
const chega = (a: number) => { const s = suave(a, C.h + 0.1, C.h + 0.5); return <V>
  <Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} /><ellipse cx={980} cy={520} rx={700} ry={560} fill="#fff3bf" opacity={0.4 + 0.5 * s} filter="url(#bri2)" />
  <g filter="url(#t2)"><Bia id="f8r" a={a} x={1060} y={1440} s={3.2} expr={s > 0.5 ? "sorri" : "triste"} vira={-0.2} maoE={[-52, -150]} maoD={[44, -120]} /><g transform="translate(884 900) rotate(-8) scale(0.62)"><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2f2a3a" {...J27} strokeWidth={7} /><path d="M-60 -140 l40 0" stroke="#6b6478" strokeWidth={10} strokeLinecap="round" /></g><Ov id="f8o" a={a} k={2} x={430} y={1310} s={2.7} expr={s > 0.5 ? "doce" : "triste"} vira={0.6} olho={[20, -10]} maoE={[-42, -110]} maoD={[108, -150]} /></g>
  <Brilhos a={a} pts={[[1500, 300, 34], [640, 220, 28], [1640, 640, 24]]} /></V>; };
const volta = (a: number) => <g>{cena1(0)}{void a}</g>;

export const PLANOS_7: Plano[] = [
  { de: C.a, virada: true, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: pergunta }, { de: C.b, cam: push(1.0, 1.06, 960, 540, 960, 560), cena: amigos }, { de: C.c, cam: push(1.0, 1.05, 960, 540, 860, 520), cena: fala }, { de: C.d, cam: push(1.0, 1.04, 960, 540, 960, 520), cena: quadros },
  { de: C.e, cam: push(1.0, 1.04, 960, 540, 1160, 520), cena: calend(false) }, { de: C.f, cam: push(1.0, 1.05, 960, 540, 1160, 520), cena: calend(true) }, { de: C.g, cam: push(1.0, 1.05, 960, 540, 1200, 560), cena: manda }, { de: C.h, cam: push(1.0, 1.06, 960, 540, 1040, 560), cena: chega }, { de: C.loop, cena: volta },
];
export const APOIO_7: Ap[] = [{ t: M.manda, txt: "MANDA PRA *ALGUÉM*", ate: C.h - 0.05 }];
export const SFX_7: Sfx[] = [
  { t: C.a, sfx: "pagina", forca: 0.4 }, { t: C.b, sfx: "whoosh", forca: 0.3 }, { t: C.c, sfx: "coral_brilho", forca: 0.4 }, ...[0, 1, 2].map((i) => ({ t: C.d + 0.1 + i * 0.3, sfx: "pop", forca: 0.35 })),
  { t: C.f + 0.1, sfx: "coral_brilho", forca: 0.45 }, { t: C.f + 0.1, sfx: "pop", forca: 0.35 }, { t: ENVIA, sfx: "pop", forca: 0.45 }, { t: C.h + 0.3, sfx: "coracao", forca: 0.35 }, { t: C.loop, sfx: "papel_arranca", forca: 0.3 },
];
