// Ep. 38 — PARTE 7: final (F1, F2). Os nomes que o povo deu caem; Jesus chama de filha. Envio e emenda com o quadro 0.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Bia, Campo27, Coracao32, DOENTE38, Etiqueta38, FundoRaios, J27, JESUS2, Nair, PEDRAS38, PERFUME38, Sala33, SAMARITANA38 } from "./kit38";
import { cena1 } from "./planos1";
const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = { pec: w("F1", "pecadora."), imp: w("F1", "impura."), fal: w("F1", "falada."), jes: w("F1", "Jesus"), filha: w("F1", "filha."), entao: w("F1", "Então,"), fala: w("F1", "falaram"), voce: w("F1", "você"), nao: w("F1", "não"), ult: w("F1", "última"), manda: w("F2", "manda"), mul: w("F2", "mulher"), prec: w("F2", "precisa"), hoje: w("F2", "hoje.") };
const C = { a: INI.final, b: D(M.imp - 0.3), c: D(M.fal - 0.3), d: D(M.jes - 0.14), e: D(M.entao - 0.08), f: D(M.nao - 0.12), g: D(T.F2 - 0.1), h: D(M.prec - 0.2), loop: D(M.hoje + 0.42) };
const ENVIA = M.mul + 0.1;
/** uma mulher por vez, com o nome que o povo colou */
const rotulo = (n: number, p: object, txt: string, t: number, fundo: string) => (a: number) => { const lado = n % 2 ? -1 : 1; return <V><rect width={1920} height={1080} fill={fundo} /><ellipse cx={960 + 120 * lado} cy={520} rx={760} ry={600} fill="#fffaf0" opacity={0.55} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id={`f1p${n}`} a={a} k={n} x={960 + 190 * lado} y={1560} s={3.4} {...p} expr="triste" vira={-0.2 * lado} incl={3 * lado} maoE={[-34, -130]} maoD={[34, -130]} /><Ov id={`f1o${n}`} a={a} k={n} x={960 - 560 * lado} y={1330} s={2.4} expr="triste" vira={0.5 * lado} olho={[18 * lado, -12]} maoE={lado > 0 ? [-46, -110] : [-108, -170]} maoD={lado > 0 ? [108, -170] : [46, -110]} />
    <g transform={`translate(${960 + 190 * lado} 890)`}><Etiqueta38 txt={txt} rot={-5 * lado} s={1.75 * salta(a, t - 0.08, 0.2, 1.5)} /></g></g></V>; };
/** Jesus com as quatro: FILHA */
const filha = (a: number) => <V><Campo27 id="f4" /><ellipse cx={960} cy={440} rx={780} ry={520} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)">{[PERFUME38, DOENTE38, SAMARITANA38, PEDRAS38].map((p, i) => <Ps key={i} id={`f4p${i}`} a={a + i} k={i} x={[250, 590, 1330, 1670][i]} y={1210 + (i % 3 ? 50 : 0)} s={2.15} {...p} expr="sorri" vira={i < 2 ? 0.4 : -0.4} maoE={[-34, -140]} maoD={[34, -140]} />)}
    <Ps id="f4j" a={a} k={2} x={960} y={1400} s={2.85} {...JESUS2} expr="fala" maoE={[-116, -180]} maoD={[116, -180]} /><Ov id="f4o" a={a} k={1} x={960} y={1500} s={1.5} expr="ri" pulo={14 * abs(s_(a * 7))} maoE={[-96, -200]} maoD={[96, -200]} /></g>
  <Balao x={1370} y={170} w={520} h={220} txt={["*FILHA*"]} tam={150} ponta={[1080, 500]} s={salta(a, M.filha - 0.12, 0.24, 1.35)} rot={-2} /></V>;
/** você: a ovelha arranca a etiqueta */
const voce = (a: number) => { const k = suave(a, M.voce - 0.1, M.voce + 0.35); return <V><Sala33 janela={1560} cor={["#fbe9c4", "#f4dcaa"]} />
  <g filter="url(#t2)"><Bia id="f5b" a={a} x={1100} y={1540} s={3.4} expr={k > 0.4 ? "espanto" : "triste"} vira={-0.2} maoE={[-40, -110]} maoD={[40, -110]} /><g transform={`translate(${lerp(1090, 700, k)} ${lerp(930, 560, k)}) rotate(${-40 * k})`}><Etiqueta38 txt="FALADA" rot={4} s={1.5} /></g><Ov id="f5o" a={a} k={1} x={480} y={1330} s={2.6} expr={k > 0.4 ? "feliz" : "firme"} vira={0.5} olho={[20, -10]} maoE={[-46, -110]} maoD={k > 0.1 ? [104, -210] : [118, -150]} /></g></V>; };
const ultima = (a: number) => <V><Campo27 id="f6" /><ellipse cx={1000} cy={480} rx={760} ry={580} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><Bia id="f6b" a={a} x={800} y={1500} s={3.1} expr="sorri" vira={0.3} maoE={[-34, -150]} maoD={[34, -150]} /><Ps id="f6j" a={a} k={2} x={1360} y={1530} s={3.3} {...JESUS2} expr="sorri" vira={-0.3} maoE={[-116, -150]} maoD={[54, -120]} /><Ov id="f6o" a={a} k={1} x={330} y={1330} s={2.25} expr="ri" vira={0.4} pulo={18 * abs(s_(a * 8))} maoE={[-100, -206]} maoD={[100, -206]} />
    <g transform="translate(800 950)"><Etiqueta38 txt="FILHA" cor="#3f8a5c" rot={-4} s={1.6 * salta(a, M.ult - 0.1, 0.24, 1.4)} /></g></g><Brilhos a={a} pts={[[600, 220, 30], [1080, 170, 26], [1660, 300, 32]]} /></V>;
const manda = (a: number) => { const t = "LEMBREI DE", t2 = "VOCÊ", n = Math.round((t.length + t2.length) * k01(a, C.g + 0.05, ENVIA)), e = suave(a, ENVIA, ENVIA + 0.2); return <V>
  <Sala33 janela={420} /><ellipse cx={1250} cy={540} rx={560} ry={560} fill="#fff3bf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><Nair id="f7b" a={a} x={760} y={1400} s={2.9} expr="sorri" vira={0.5} olho={[18, -2]} maoE={[-46, -92]} maoD={[112, -178]} />
    <g transform={`translate(1290 560) rotate(${3 + 1.5 * s_(a * 2.4)}) scale(1.62)`}><rect x={-168} y={-300} width={336} height={600} rx={44} fill="#2f2a3a" {...J27} strokeWidth={6} /><rect x={-148} y={-272} width={296} height={544} rx={26} fill="#f3ead6" {...J27} strokeWidth={3} />
      <g transform={`translate(0 ${lerp(70, -70, e)}) scale(${1 + 0.06 * Math.exp(-7 * Math.max(0, a - ENVIA))})`}><path d="M-134 -86 L132 -88 Q142 -88 142 -74 L142 60 L154 92 L114 80 L-132 82 Q-142 82 -142 68 L-142 -74 Q-142 -86 -134 -86 Z" fill={e > 0.5 ? "#cfe6b4" : "#fffaf0"} {...J27} /><text y={-16} fontFamily={FONTE.titulo} fontSize={56} fill={L} textAnchor="middle">{t.slice(0, n)}</text><text y={56} fontFamily={FONTE.titulo} fontSize={70} fill="#c8392b" textAnchor="middle">{t2.slice(0, Math.max(0, n - t.length))}</text></g></g>
    <Ov id="f7o" a={a} k={1} x={270} y={1290} s={2.4} expr="feliz" vira={0.6} olho={[22, -8]} maoE={[-46, -110]} maoD={[104, -160]} /></g></V>; };
const recebe = (a: number) => <V><Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} /><ellipse cx={1040} cy={500} rx={760} ry={580} fill="#fff3bf" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)"><Bia id="f8b" a={a} x={1060} y={1540} s={3.4} expr="sorri" vira={-0.15} maoE={[-52, -150]} maoD={[40, -150]} /><g transform="translate(880 960) rotate(-8) scale(0.7)"><rect x={-110} y={-190} width={220} height={380} rx={30} fill="#2f2a3a" {...J27} strokeWidth={7} /><path d="M-60 -140 l40 0" stroke="#6b6478" strokeWidth={10} strokeLinecap="round" /></g><Ov id="f8o" a={a} k={2} x={430} y={1310} s={2.6} expr="doce" vira={0.6} olho={[20, -10]} maoE={[-42, -110]} maoD={[108, -150]} />
    {[0, 1].map((i) => { const p = (a * 0.8 + i / 2) % 1; return <g key={i} transform={`translate(${1500 + 30 * s_(p * 6 + i)} ${620 - 420 * p})`} opacity={Math.min(1, 3 * (1 - p))}><Coracao32 s={0.55 + 0.4 * p} bate={0} /></g>; })}</g></V>;
const volta = (a: number) => <g>{cena1(0)}{void a}</g>;

export const PLANOS_7: Plano[] = [
  { de: C.a, virada: true, cam: push(1.0, 1.04), cena: rotulo(0, PERFUME38, "PECADORA", M.pec, "#e3d3ea") }, { de: C.b, cam: push(1.0, 1.05), cena: rotulo(1, DOENTE38, "IMPURA", M.imp, "#d3e4ec") }, { de: C.c, cam: push(1.0, 1.05), cena: rotulo(2, SAMARITANA38, "FALADA", M.fal, "#fbe0a8") },
  { de: C.d, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: filha }, { de: C.e, cam: push(1.0, 1.05, 960, 540, 1040, 560), cena: voce }, { de: C.f, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: ultima }, { de: C.g, cam: push(1.0, 1.05, 960, 540, 1200, 560), cena: manda }, { de: C.h, cam: push(1.0, 1.06, 960, 540, 1040, 560), cena: recebe }, { de: C.loop, cena: volta },
];
export const APOIO_7: Ap[] = [{ t: M.manda, txt: "MANDA PRA *UMA MULHER*", ate: C.h - 0.05 }];
export const SFX_7: Sfx[] = [
  { t: C.a, sfx: "pagina", forca: 0.35 }, ...[M.pec, M.imp, M.fal].map((t) => ({ t: t - 0.05, sfx: "carimbo", forca: 0.4 })), { t: C.d, sfx: "coral_brilho", forca: 0.45 }, { t: M.filha - 0.1, sfx: "pop", forca: 0.4 }, { t: M.voce, sfx: "papel_arranca", forca: 0.45 }, { t: M.ult - 0.08, sfx: "pop", forca: 0.4 }, { t: ENVIA, sfx: "pop", forca: 0.45 }, { t: C.h + 0.2, sfx: "coracao", forca: 0.35 }, { t: C.loop, sfx: "whoosh", forca: 0.3 },
];
void FundoRaios;
