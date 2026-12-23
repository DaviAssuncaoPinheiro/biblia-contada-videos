// Ep. 39 — PARTE 7: final (F1, F2, F3). Os quatro apelidos, "É VOCÊ", a mão estendida, o envio e a emenda com o quadro 0.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Bia, Campo27, Coracao32, DAVI31, Etiqueta38, J27, JESUS2, MARCOS39, MATEUS39, Nair, Placa, RAABE39, Sala33 } from "./kit39";
import { cena1 } from "./planos1";
const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = { e1: w("F1", "esquecido."), e2: w("F1", "falada."), e3: w("F1", "odiado."), e4: w("F1", "desistiu."), deus: w("F1", "Deus"), eh: w("F1", "é", 3), pronto: w("F2", "pronto."), cham: w("F2", "chamando"), voce: w("F2", "você.", 1), alg: w("F3", "alguém"), acha: w("F3", "acha"), serve: w("F3", "serve"), fim: w("F3", "Deus.") };
const C = { a: INI.final, b: D(M.e2 - 0.42), c: D(M.e3 - 0.2), d: D(M.e4 - 0.42), e: D(M.deus - 0.18), f: D(T.F2 - 0.1), g: D(M.cham - 0.5), h: D(T.F3 - 0.1), i: D(M.acha - 0.16), loop: D(M.fim + 0.42) };
const ENVIA = M.alg + 0.05;
const rotulo = (n: number, p: object, txt: string, t: number, fundo: string) => (a: number) => { const l = n % 2 ? -1 : 1; return <V><rect width={1920} height={1080} fill={fundo} /><ellipse cx={960 + 120 * l} cy={520} rx={760} ry={600} fill="#fffaf0" opacity={0.55} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id={`f1p${n}`} a={a} k={n} x={960 + 190 * l} y={1560} s={3.4} {...p} expr="triste" vira={-0.2 * l} incl={3 * l} maoE={[-34, -130]} maoD={[34, -130]} /><Ov id={`f1o${n}`} a={a} k={n} x={960 - 560 * l} y={1330} s={2.4} expr="triste" vira={0.5 * l} olho={[18 * l, -12]} maoE={l > 0 ? [-46, -110] : [-108, -170]} maoD={l > 0 ? [108, -170] : [46, -110]} />
    <g transform={`translate(${960 + 190 * l} 930)`}><Etiqueta38 txt={txt} rot={-5 * l} s={1.7 * salta(a, t - 0.08, 0.2, 1.5)} /></g></g></V>; };
const eVoce = (a: number) => <V><Campo27 id="f5" /><ellipse cx={960} cy={440} rx={780} ry={520} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)">{[DAVI31, RAABE39, MATEUS39, MARCOS39].map((p, i) => <Ps key={i} id={`f5p${i}`} a={a + i} k={i} x={[250, 590, 1330, 1670][i]} y={1210 + (i % 3 ? 50 : 0)} s={2.15} {...p} expr="sorri" vira={i < 2 ? 0.4 : -0.4} maoE={[-34, -140]} maoD={[34, -140]} />)}
    <Ps id="f5j" a={a} k={2} x={960} y={1400} s={2.85} {...JESUS2} expr={a > M.eh - 0.1 ? "fala" : "sorri"} maoE={[-116, -180]} maoD={[116, -180]} /><Ov id="f5o" a={a} k={1} x={960} y={1500} s={1.5} expr="ri" pulo={14 * abs(s_(a * 7))} maoE={[-96, -200]} maoD={[96, -200]} /></g>
  <Balao x={1390} y={170} w={560} h={220} txt={["É *VOCÊ*"]} tam={150} ponta={[1080, 500]} s={salta(a, M.eh - 0.1, 0.24, 1.35)} rot={-2} /></V>;
const espera = (a: number) => <V><Sala33 janela={330} />
  <g filter="url(#t2)"><Bia id="f6b" a={a} x={960} y={1530} s={3.2} expr="triste" vira={0.35} olho={[14, 8]} maoE={[-30, -170]} maoD={[90, -160]} />
    <g transform={`translate(1420 620) rotate(${4 + 1.5 * s_(a * 2.5)})`}><path d="M-250 -300 L250 -306 L256 296 L-246 302 Z" fill="#fffaf0" {...J27} strokeWidth={8} /><text y={-190} fontFamily={FONTE.titulo} fontSize={84} fill="#c8392b" textAnchor="middle">FICAR</text><text y={-104} fontFamily={FONTE.titulo} fontSize={84} fill="#c8392b" textAnchor="middle">PRONTO</text>{[0, 1, 2].map((i) => <g key={i} transform={`translate(-190 ${-20 + i * 100})`}><rect y={-34} width={58} height={58} rx={8} fill="none" {...J27} strokeWidth={7} /><path d={`M90 0 L${370 - i * 40} -3`} stroke={L} strokeWidth={9} opacity={0.4} strokeLinecap="round" /></g>)}
      <g opacity={k01(a, M.pronto - 0.1, M.pronto)}><path d="M-260 -290 L260 286 M260 -290 L-260 290" stroke="#c8392b" strokeWidth={32} strokeLinecap="round" /></g></g>
    <Ov id="f6o" a={a} k={1} x={430} y={1330} s={2.35} expr="firme" vira={0.5} olho={[20, -10]} maoE={[-46, -110]} maoD={[116, -190]} /></g></V>;
const chama = (a: number) => { const e = suave(a, M.cham - 0.3, M.cham + 0.25); return <V><Campo27 id="f7" /><ellipse cx={1080} cy={480} rx={820} ry={600} fill="#fff6cf" opacity={0.88} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="f7j" a={a} k={2} x={1090} y={1560} s={3.6} {...JESUS2} expr={a > M.cham - 0.3 ? "fala" : "sorri"} vira={0} maoE={[lerp(-60, -124, e), lerp(-120, -196, e)]} maoD={[lerp(60, 124, e), lerp(-120, -196, e)]} /><Ov id="f7o" a={a} k={1} x={400} y={1330} s={2.4} expr="ri" vira={0.2} pulo={16 * abs(s_(a * 7))} maoE={[-46, -110]} maoD={[108, -200]} /></g>
  <Brilhos a={a} pts={[[620, 220, 30], [1560, 190, 28], [1700, 520, 32]]} /></V>; };
const manda = (a: number) => { const t = "DEUS TE", t2 = "ESCOLHEU", n = Math.round((t.length + t2.length) * k01(a, C.h + 0.02, ENVIA)), e = suave(a, ENVIA, ENVIA + 0.2); return <V>
  <Sala33 janela={420} /><ellipse cx={1250} cy={540} rx={560} ry={560} fill="#fff3bf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><Nair id="f8b" a={a} x={760} y={1400} s={2.9} expr="sorri" vira={0.5} olho={[18, -2]} maoE={[-46, -92]} maoD={[112, -178]} />
    <g transform={`translate(1290 560) rotate(${3 + 1.5 * s_(a * 2.4)}) scale(1.62)`}><rect x={-168} y={-300} width={336} height={600} rx={44} fill="#2f2a3a" {...J27} strokeWidth={6} /><rect x={-148} y={-272} width={296} height={544} rx={26} fill="#f3ead6" {...J27} strokeWidth={3} />
      <g transform={`translate(0 ${lerp(70, -70, e)}) scale(${1 + 0.06 * Math.exp(-7 * Math.max(0, a - ENVIA))})`}><path d="M-134 -86 L132 -88 Q142 -88 142 -74 L142 60 L154 92 L114 80 L-132 82 Q-142 82 -142 68 L-142 -74 Q-142 -86 -134 -86 Z" fill={e > 0.5 ? "#cfe6b4" : "#fffaf0"} {...J27} /><text y={-16} fontFamily={FONTE.titulo} fontSize={62} fill={L} textAnchor="middle">{t.slice(0, n)}</text><text y={56} fontFamily={FONTE.titulo} fontSize={66} fill="#c8392b" textAnchor="middle">{t2.slice(0, Math.max(0, n - t.length))}</text></g></g>
    <Ov id="f8o" a={a} k={1} x={270} y={1290} s={2.4} expr="feliz" vira={0.6} olho={[22, -8]} maoE={[-46, -110]} maoD={[104, -160]} /></g></V>; };
const recebe = (a: number) => <V><Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} /><ellipse cx={1040} cy={500} rx={760} ry={580} fill="#fff3bf" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)"><Bia id="f9b" a={a} x={1060} y={1540} s={3.4} expr={a > M.serve ? "sorri" : "espanto"} vira={-0.15} maoE={[-52, -150]} maoD={[40, -150]} /><g transform="translate(880 960) rotate(-8) scale(0.7)"><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2f2a3a" {...J27} strokeWidth={7} /><path d="M-60 -140 l40 0" stroke="#6b6478" strokeWidth={10} strokeLinecap="round" /></g><Ov id="f9o" a={a} k={2} x={430} y={1310} s={2.6} expr="doce" vira={0.6} olho={[20, -10]} maoE={[-42, -110]} maoD={[108, -150]} />
    {[0, 1].map((i) => { const p = (a * 0.8 + i / 2) % 1; return <g key={i} transform={`translate(${1500 + 30 * s_(p * 6 + i)} ${620 - 420 * p})`} opacity={Math.min(1, 3 * (1 - p))}><Coracao32 s={0.55 + 0.4 * p} bate={0} /></g>; })}</g></V>;
const volta = (a: number) => <g>{cena1(0)}{void a}</g>;

export const PLANOS_7: Plano[] = [
  { de: C.a, virada: true, cam: push(1.0, 1.04), cena: rotulo(0, DAVI31, "ESQUECIDO", M.e1, "#cfe3b4") }, { de: C.b, cam: push(1.0, 1.05), cena: rotulo(1, RAABE39, "MAL FALADA", M.e2, "#f3cfc0") }, { de: C.c, cam: push(1.0, 1.05), cena: rotulo(2, MATEUS39, "ODIADO", M.e3, "#fbe0a8") }, { de: C.d, cam: push(1.0, 1.05), cena: rotulo(3, MARCOS39, "DESISTIU", M.e4, "#c9e0ea") },
  { de: C.e, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: eVoce }, { de: C.f, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: espera }, { de: C.g, cam: push(1.0, 1.07, 960, 540, 1080, 520), cena: chama }, { de: C.h, cam: push(1.0, 1.05, 960, 540, 1200, 560), cena: manda }, { de: C.i, cam: push(1.0, 1.06, 960, 540, 1040, 560), cena: recebe }, { de: C.loop, cena: volta },
];
export const APOIO_7: Ap[] = [{ t: M.cham - 0.05, txt: "ELE TÁ *CHAMANDO*", ate: C.h - 0.05 }, { t: M.acha + 0.1, txt: "PRA QUEM ACHA QUE *NÃO SERVE*", ate: C.loop - 0.1 }];
export const SFX_7: Sfx[] = [
  { t: C.a, sfx: "pagina", forca: 0.35 }, ...[M.e1, M.e2, M.e3, M.e4].map((t) => ({ t: t - 0.05, sfx: "carimbo", forca: 0.38 })), { t: C.e, sfx: "coral_brilho", forca: 0.45 }, { t: M.eh - 0.08, sfx: "pop", forca: 0.4 }, { t: M.pronto - 0.06, sfx: "marca_texto", forca: 0.4 }, { t: C.g, sfx: "whoosh", forca: 0.3 }, { t: ENVIA, sfx: "pop", forca: 0.45 }, { t: C.i + 0.2, sfx: "coracao", forca: 0.35 }, { t: C.loop, sfx: "whoosh", forca: 0.3 },
];
void Placa;
