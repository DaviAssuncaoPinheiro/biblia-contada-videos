// Ep. 37 — PARTE 7: final (F1, F2). Ele sabe as quatro respostas; quer ouvir de você. Envio e emenda com o quadro 0.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { ADAOROUPA37, Balao, Bia, Campo27, ELIAS37, FundoRaios, HOMEM37, J27, JESUS2, MOISES37, Rafa, Sala33 } from "./kit37";
import { cena1 } from "./planos1";
const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = { resp: w("F1", "respostas."), ele: w("F1", "Ele"), ouvir: w("F1", "ouvir"), entao: w("F1", "Então"), hoje: w("F1", "hoje."), nem: w("F1", "Nem"), baix: w("F1", "baixinho."), manda: w("F2", "manda"), alg: w("F2", "alguém"), parou: w("F2", "parou"), deus: w("F2", "Deus.") };
const C = { a: INI.final, b: D(M.ele - 0.08), c: D(M.entao - 0.08), d: D(M.nem - 0.08), e: D(T.F2 - 0.1), f: D(M.parou - 0.14), loop: D(M.deus + 0.46) };
const ENVIA = M.alg + 0.1;
const Q: [string, string][] = [["ONDE VOCÊ TÁ?", "#bfe0ec"], ["O QUE É ISSO NA SUA MÃO?", "#d8ecc4"], ["O QUE VOCÊ FAZ AQUI?", "#fbe0a8"], ["QUER FICAR CURADO?", "#f6c9bb"]];

/** quatro cartas com as perguntas, cada uma ganha um visto */
const cartas = (a: number) => <V><FundoRaios a={a} cx={960} cy={420} />
  <g filter="url(#t2)">{Q.map(([t, c], i) => { const p = t.split(" "), m = Math.ceil(p.length / 2), l = p.length > 4 ? [p.slice(0, 2), p.slice(2, 4), p.slice(4)] : [p.slice(0, m), p.slice(m)], v = salta(a, M.resp - 0.35 + i * 0.13, 0.2, 1.6); return <g key={i} transform={`translate(${330 + i * 420} 380) rotate(${[-4, 2, -2, 4][i] + 2 * s_(a * 2.2 + i)}) scale(${salta(a, C.a - 0.05 + i * 0.09, 0.26, 1.15)})`}><path d="M-192 -260 L188 -266 L196 256 L-188 264 Z" fill={c} {...J27} strokeWidth={8} />{l.map((x, k) => <text key={k} y={(l.length === 3 ? -120 : -90) + k * 92} fontFamily={FONTE.titulo} fontSize={l.length === 3 ? 72 : 78} fill={L} textAnchor="middle">{x.join(" ")}</text>)}<g transform={`translate(110 190) scale(${v})`}><circle r={66} fill="#5f9a5c" {...J27} strokeWidth={7} /><path d="M-32 2 L-8 28 L34 -26" stroke="#fffaf0" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>; })}
    <Ov id="f1o" a={a} k={1} x={960} y={1440} s={2.45} expr="feliz" vira={0.3 * s_(a * 3)} pulo={12 * abs(s_(a * 6))} maoE={[-112, -206]} maoD={[112, -206]} /></g></V>;
/** Jesus com a mão na orelha, querendo ouvir */
const ouvir = (a: number) => <V><Campo27 id="f2" /><ellipse cx={1010} cy={440} rx={640} ry={560} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="f2j" a={a} k={2} x={1060} y={1560} s={3.5} {...JESUS2} expr="sorri" vira={-0.3} incl={-6 + 2 * s_(a * 1.8)} maoE={[-86, -286]} maoD={[56, -124]} /><Ov id="f2o" a={a} k={1} x={440} y={1330} s={2.55} expr="doce" vira={-0.4} olho={[-16, -6]} incl={-7} maoE={[-96, -226]} maoD={[50, -108]} /></g></V>;
/** Bia na janela, de manhã, falando com ele */
const responde = (a: number) => { const k = salta(a, M.hoje - 0.5, 0.28, 1.3); return <V><Sala33 janela={1500} /><ellipse cx={1330} cy={380} rx={560} ry={480} fill="#fff3bf" opacity={0.35} filter="url(#bri2)" />
  <g filter="url(#t2)"><Bia id="f3b" a={a} x={1010} y={1500} s={3.2} expr={a > M.hoje - 0.4 ? "fala" : "calmo"} vira={0.4} olho={[16, -16]} maoE={[-14, -150]} maoD={[14, -150]} /><Ov id="f3o" a={a} k={1} x={390} y={1320} s={2.55} expr="reza" vira={0.4} /></g>
  <Balao x={520} y={390} w={560} h={230} txt={["DEUS, *SOU EU*"]} tam={92} ponta={[850, 560]} s={k} rot={-3} /></V>; };
/** bem baixinho: Rafa cochicha, a ovelha encosta */
const baixinho = (a: number) => <V><rect width={1920} height={1080} fill="#fbe6b8" /><ellipse cx={960} cy={480} rx={900} ry={680} fill="#fff6cf" filter="url(#bri2)" />
  <g filter="url(#t2)"><Rafa id="f4r" a={a} x={1130} y={1680} s={3.9} expr="olhos-fechados" vira={-0.15} incl={-4} maoE={[-34, -196]} maoD={[34, -120]} /><Ov id="f4o" a={a} k={2} x={560} y={1390} s={2.8} expr="doce" vira={0.4} incl={9} maoE={[-40, -110]} maoD={[60, -130]} />
    {[0, 1, 2].map((i) => { const p = (a * 0.7 + i / 3) % 1; return <path key={i} transform={`translate(${850 - 60 * p + 20 * s_(p * 6)} ${600 - 480 * p}) scale(${0.6 + 0.6 * p})`} opacity={Math.min(1, 3 * (1 - p)) * Math.min(1, p * 6)} d="M0 26 C-44 -4 -38 -40 -16 -40 C-4 -40 0 -30 0 -26 C0 -30 4 -40 16 -40 C38 -40 44 -4 0 26 Z" fill="#e2453a" {...J27} strokeWidth={4} />; })}</g></V>;
const manda = (a: number) => { const t = "ELE QUER", t2 = "TE OUVIR", n = Math.round((t.length + t2.length) * k01(a, C.e + 0.05, ENVIA)), e = suave(a, ENVIA, ENVIA + 0.2); return <V>
  <Sala33 janela={420} /><ellipse cx={1250} cy={540} rx={560} ry={560} fill="#fff3bf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><Bia id="f5b" a={a} x={760} y={1400} s={2.9} expr="sorri" vira={0.5} olho={[18, -2]} maoE={[-46, -92]} maoD={[112, -178]} />
    <g transform={`translate(1290 560) rotate(${3 + 1.5 * s_(a * 2.4)}) scale(1.62)`}><rect x={-168} y={-300} width={336} height={600} rx={44} fill="#2f2a3a" {...J27} strokeWidth={6} /><rect x={-148} y={-272} width={296} height={544} rx={26} fill="#f3ead6" {...J27} strokeWidth={3} />
      <g transform={`translate(0 ${lerp(70, -70, e)}) scale(${1 + 0.06 * Math.exp(-7 * Math.max(0, a - ENVIA))})`}><path d="M-134 -86 L132 -88 Q142 -88 142 -74 L142 60 L154 92 L114 80 L-132 82 Q-142 82 -142 68 L-142 -74 Q-142 -86 -134 -86 Z" fill={e > 0.5 ? "#cfe6b4" : "#fffaf0"} {...J27} /><text y={-16} fontFamily={FONTE.titulo} fontSize={60} fill={L} textAnchor="middle">{t.slice(0, n)}</text><text y={52} fontFamily={FONTE.titulo} fontSize={62} fill="#c8392b" textAnchor="middle">{t2.slice(0, Math.max(0, n - t.length))}</text></g></g>
    <Ov id="f5o" a={a} k={1} x={270} y={1290} s={2.4} expr="feliz" vira={0.6} olho={[22, -8]} maoE={[-46, -110]} maoD={[104, -160]} /></g></V>; };
/** os quatro das histórias, com Jesus no meio */
const turma = (a: number) => <V><Campo27 id="f6" /><ellipse cx={960} cy={440} rx={760} ry={520} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)">{[ADAOROUPA37, MOISES37, ELIAS37, HOMEM37].map((p, i) => <Ps key={i} id={`f6p${i}`} a={a + i} k={i} x={[230, 570, 1350, 1690][i]} y={1200 + (i % 3 ? 50 : 0)} s={2.05} {...p} expr="sorri" vira={i < 2 ? 0.4 : -0.4} maoE={i < 2 ? [-50, -100] : [-98, -236 - 14 * s_(a * 8)]} maoD={i < 2 ? [98, -236 - 14 * s_(a * 8)] : [50, -100]} />)}
    <Ps id="f6j" a={a} k={2} x={960} y={1380} s={2.75} {...JESUS2} expr="sorri" maoE={[-112, -180]} maoD={[112, -180]} /><Ov id="f6o" a={a} k={1} x={600} y={1330} s={1.9} expr="ri" vira={0.3} pulo={16 * abs(s_(a * 7))} maoE={[-96, -200]} maoD={[80, -190]} /></g>
  <Brilhos a={a} pts={[[420, 240, 30], [1500, 230, 32], [1240, 130, 24]]} /></V>;
const volta = (a: number) => <g>{cena1(0)}{void a}</g>;

export const PLANOS_7: Plano[] = [
  { de: C.a, virada: true, cam: push(1.0, 1.04), cena: cartas }, { de: C.b, cam: push(1.0, 1.06, 960, 540, 1000, 480), cena: ouvir }, { de: C.c, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: responde }, { de: C.d, cam: push(1.0, 1.06, 960, 540, 1000, 560), cena: baixinho },
  { de: C.e, cam: push(1.0, 1.05, 960, 540, 1200, 560), cena: manda }, { de: C.f, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: turma }, { de: C.loop, cena: volta },
];
export const APOIO_7: Ap[] = [{ t: M.ouvir - 0.2, txt: "ELE QUER *TE OUVIR*", ate: C.c - 0.08 }, { t: M.manda, txt: "MANDA PRA *ALGUÉM*", ate: C.f - 0.05 }];
export const SFX_7: Sfx[] = [
  { t: C.a, sfx: "pagina", forca: 0.4 }, ...[0, 1, 2, 3].map((i) => ({ t: M.resp - 0.33 + i * 0.13, sfx: "ding", forca: 0.3 })), { t: C.b, sfx: "coral_brilho", forca: 0.4 }, { t: M.hoje - 0.5, sfx: "pop", forca: 0.35 }, { t: C.d + 0.2, sfx: "coracao", forca: 0.35 }, { t: ENVIA, sfx: "pop", forca: 0.45 }, { t: C.f + 0.1, sfx: "coral_brilho", forca: 0.4 }, { t: C.loop, sfx: "whoosh", forca: 0.3 },
];
void Rafa;
