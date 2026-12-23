// Ep. 35 — PARTE 7: final (F1, F2). Quatro cenas-resumo com Jesus, o envio, e a emenda com o quadro 0.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { BARTIMEU35, Bia, Coracao32, CURADO35, Figueira35, Fogueira35, Jerico35, J27, JESUS2, Pao35, PEDRO34, Praia27, Rafa, Sala33, ZAQUEU35 } from "./kit35";
import { cena1 } from "./planos1";
const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = { nojo: w("F1", "nojo."), e2: w("F1", "Ele", 2), e3: w("F1", "Ele", 3), e: w("F1", "E"), cara: w("F1", "cara."), manda: w("F2", "manda"), alg: w("F2", "alguém"), acha: w("F2", "acha"), dele: w("F2", "dele.") };
const C = { a: INI.final, b: D(M.e2 - 0.1), c: D(M.e3 - 0.1), d: D(M.e - 0.08), f: D(T.F2 - 0.1), g: D(M.acha - 0.06), loop: D(M.dele + 0.1) };
const ENVIA = M.alg + 0.2;

const parou = (a: number) => <V><Jerico35 a={a} px={1500} /><ellipse cx={960} cy={560} rx={620} ry={560} fill="#fff6cf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="f1j" a={a} k={2} x={1200} y={1400} s={2.9} {...JESUS2} expr="sorri" vira={-0.4} maoE={[-116, -190]} maoD={[44, -96]} /><Ps id="f1b" a={a} k={2} x={700} y={1400} s={2.7} {...BARTIMEU35} expr="sorri" vira={0.4} maoE={[-60, -110]} maoD={[86, -206]} /><Ov id="f1o" a={a} k={1} x={270} y={1290} s={2.2} expr="ri" vira={0.5} pulo={16 * abs(s_(a * 8))} maoE={[-84, -196]} maoD={[90, -196]} /></g></V>;
const abraco = (a: number) => <V><rect width={1920} height={1080} fill="#fbe6b8" /><ellipse cx={1000} cy={540} rx={860} ry={640} fill="#fff6cf" filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="f2j" a={a} k={2} x={1290} y={1450} s={3.1} {...JESUS2} expr="olhos-fechados" vira={-0.5} incl={-6} maoE={[-128, -140]} maoD={[-20, -120]} /><Ps id="f2l" a={a} k={2} x={800} y={1440} s={2.9} {...CURADO35} expr="olhos-fechados" vira={0.5} incl={6} maoE={[-20, -120]} maoD={[120, -176]} /><Ov id="f2o" a={a} k={2} x={360} y={1290} s={2.5} expr="doce" vira={0.6} incl={4} maoE={[-40, -122]} maoD={[42, -124]} /></g><Brilhos a={a} pts={[[560, 240, 34], [1600, 300, 36], [1500, 760, 26]]} /></V>;
const arvore = (a: number) => <V><Jerico35 a={a} px={300} />
  <g filter="url(#t2)"><g transform="translate(1330 1210) scale(1.18)"><Figueira35 parte="tras" a={a} /><Ps id="f3z" a={a} k={1} x={190} y={-450 - 6 * abs(s_(a * 7))} s={0.98} {...ZAQUEU35} expr="espanto" vira={-0.4} maoE={[-70, -200]} maoD={[54, -110]} /><Figueira35 parte="frente" a={a} /></g>
    <Ps id="f3j" a={a} k={2} x={830} y={1380} s={2.6} {...JESUS2} expr="sorri" vira={0.5} olho={[14, -16]} maoE={[-50, -96]} maoD={[118, -250]} /><Ov id="f3o" a={a} k={1} x={330} y={1290} s={2.3} expr="ri" vira={0.6} olho={[18, -18]} maoE={[-60, -110]} maoD={[104, -206]} /></g></V>;
const praia = (a: number) => <V><Praia27 id="f4p" a={a} />
  <g filter="url(#t2)"><Ps id="f4j" a={a} k={2} x={1340} y={1290} s={2.6} {...JESUS2} expr="sorri" vira={-0.4} maoE={[-104, -170]} maoD={[50, -96]} /><g transform="translate(1068 846)"><Pao35 s={1.1} /></g><Ps id="f4d" a={a} k={2} x={800} y={1290} s={2.5} {...PEDRO34} expr="sorri" vira={0.4} maoE={[-44, -100]} maoD={[92, -170]} /><g transform="translate(1068 1130)"><Fogueira35 a={a} s={0.8} /></g><Ov id="f4o" a={a} k={1} x={330} y={1290} s={2.4} expr="feliz" vira={0.6} maoE={[-46, -110]} maoD={[60, -126]} /></g></V>;
/** o celular com a mensagem pra quem acha que Jesus cansou */
const manda = (a: number) => { const t = "ELE NÃO CANSOU", t2 = "DE VOCÊ", n = Math.round((t.length + t2.length) * k01(a, C.f + 0.15, ENVIA)), e = suave(a, ENVIA, ENVIA + 0.2); return <V>
  <Sala33 janela={420} /><ellipse cx={1250} cy={540} rx={560} ry={560} fill="#fff3bf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><Bia id="f5b" a={a} x={760} y={1400} s={2.9} expr="sorri" vira={0.5} olho={[18, -2]} maoE={[-46, -92]} maoD={[112, -178]} />
    <g transform={`translate(1290 560) rotate(${3 + 1.5 * s_(a * 2.4)}) scale(1.62)`}><rect x={-168} y={-300} width={336} height={600} rx={44} fill="#2f2a3a" {...J27} strokeWidth={6} /><rect x={-148} y={-272} width={296} height={544} rx={26} fill="#f3ead6" {...J27} strokeWidth={3} />
      <g transform={`translate(0 ${lerp(70, -70, e)}) scale(${1 + 0.06 * Math.exp(-7 * Math.max(0, a - ENVIA))})`}><path d="M-128 -76 L126 -78 Q138 -78 138 -64 L138 60 L152 92 L112 80 L-126 82 Q-138 82 -138 68 L-138 -64 Q-138 -76 -128 -76 Z" fill={e > 0.5 ? "#cfe6b4" : "#fffaf0"} {...J27} /><text y={-14} fontFamily={FONTE.titulo} fontSize={46} fill={L} textAnchor="middle">{t.slice(0, n)}</text><text y={54} fontFamily={FONTE.titulo} fontSize={64} fill="#c8392b" textAnchor="middle">{t2.slice(0, Math.max(0, n - t.length))}</text></g></g>
    <Ov id="f5o" a={a} k={1} x={270} y={1290} s={2.4} expr="feliz" vira={0.6} olho={[22, -8]} maoE={[-46, -110]} maoD={[104, -160]} /></g></V>; };
const chega = (a: number) => { const s = suave(a, C.g + 0.15, C.g + 0.6); return <V>
  <Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} /><ellipse cx={980} cy={520} rx={700} ry={560} fill="#fff3bf" opacity={0.4 + 0.5 * s} filter="url(#bri2)" />
  <g filter="url(#t2)"><Rafa id="f6r" a={a} x={1060} y={1440} s={3.2} expr={s > 0.5 ? "sorri" : "triste"} vira={-0.2} maoE={[-52, -150]} maoD={[44, -120]} /><g transform="translate(884 900) rotate(-8) scale(0.62)"><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2f2a3a" {...J27} strokeWidth={7} /><path d="M-60 -140 l40 0" stroke="#6b6478" strokeWidth={10} strokeLinecap="round" /></g><Ov id="f6o" a={a} k={2} x={430} y={1310} s={2.7} expr={s > 0.5 ? "doce" : "triste"} vira={0.6} olho={[20, -10]} maoE={[-42, -110]} maoD={[108, -150]} /></g>
  {[0, 1].map((i) => { const k = k01(a, C.g + 0.3 + i * 0.2, C.g + 1.3 + i * 0.2); return k > 0 && k < 1 ? <g key={i} transform={`translate(${1330 + i * 110} ${620 - 300 * k})`} opacity={1 - k * k}><Coracao32 s={0.7} bate={0.5} /></g> : null; })}</V>; };
/** a tela dá um empurrão e volta pro quadro 0 */
const volta = (a: number) => <g>{cena1(0)}{void a}</g>;
void Easing; void salta;

export const PLANOS_7: Plano[] = [
  { de: C.a, virada: true, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: parou }, { de: C.b, cam: push(1.0, 1.05, 960, 540, 1040, 560), cena: abraco }, { de: C.c, cam: push(1.0, 1.05, 960, 540, 1200, 480), cena: arvore }, { de: C.d, cam: push(1.0, 1.06, 960, 540, 1080, 620), cena: praia },
  { de: C.f, cam: push(1.0, 1.05, 960, 540, 1200, 560), cena: manda }, { de: C.g, cam: push(1.0, 1.06, 960, 540, 1040, 560), cena: chega }, { de: C.loop, cena: volta },
];
export const APOIO_7: Ap[] = [
  { t: C.a + 0.15, txt: "NÃO TÁ *OCUPADO*", ate: C.b - 0.1 }, { t: C.b + 0.1, txt: "NÃO TEM *NOJO*", ate: C.c - 0.1 }, { t: C.c + 0.15, txt: "NÃO TÁ *ESPERANDO*", ate: C.d - 0.1 }, { t: C.d + 0.15, txt: "NÃO JOGA *NA CARA*", ate: C.f - 0.1 }, { t: M.manda, txt: "MANDA PRA *ALGUÉM*", ate: C.g + 0.4 },
];
export const SFX_7: Sfx[] = [
  { t: C.a, sfx: "whoosh", forca: 0.35 }, { t: C.b, sfx: "abraco", forca: 0.4 }, { t: C.c, sfx: "whoosh", forca: 0.3 }, { t: C.d, sfx: "ding", forca: 0.35 }, { t: ENVIA, sfx: "pop", forca: 0.45 }, { t: C.g + 0.3, sfx: "coral_brilho", forca: 0.4 }, { t: C.loop, sfx: "papel_arranca", forca: 0.3 },
];
