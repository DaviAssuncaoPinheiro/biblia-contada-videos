// Ep. 44 — CTA (depois do item 1): só telas REAIS da Bíblia explicada (como o app está hoje): conversa dos personagens, Você sabia?, Aprofunde e quiz.
// Sem devocional, sem preço, sem celular digitando comentário. Cada benefício: tela + círculo vermelho + recorte grande + item marcado na lista.
import React from "react";
import { Img, staticFile } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { INI, k01, lerp, Ov, Plano, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { FundoRaios, G, Placa } from "./kit44";
const L = MASC.linha, s_ = Math.sin, src = (n: string) => staticFile(`episodios/44-tatuagem/app/${n}.png`);
const c = (t: string, n = 1) => w("C1", t, n);
const K = { eu: c("EU"), bib: c("a") - 0.05, conv: c("Com") + 0.12, deus: c("personagens") + 0.05, caim: c("conversando") + 0.3, sab: c("Você") - 0.1, apr: c("Aprofunde") - 0.12, quiz: c("um") - 0.14, tap: c("testar") + 0.05 };
type Tela = { t: number; img: string; alto: number; rol?: (a: number) => number; fixa?: boolean };
const E = 460 / 390, AL = 900;
const TELAS: Tela[] = [
  { t: 0, img: "home", alto: 844, fixa: true },
  { t: K.bib, img: "biblioteca", alto: 3000, rol: (a) => 70 + 1150 * suave(a, K.bib + 0.25, K.conv + 0.1) },
  { t: K.conv, img: "conversa", alto: 900, rol: (a) => 150 * suave(a, K.conv + 0.1, K.conv + 0.7) },
  { t: K.sab, img: "sabia", alto: 900, rol: () => 190 },
  { t: K.apr, img: "aprofunde", alto: 1500, rol: (a) => 560 * suave(a, K.apr + 0.4, K.quiz) },
  { t: K.quiz, img: "quiz1", alto: 844, fixa: true },
  { t: K.tap, img: "quiz2", alto: 844, fixa: true },
];
const Cel: React.FC<{ a: number }> = ({ a }) => { let i = 0; while (i < TELAS.length - 1 && a >= TELAS[i + 1].t) i++; const corte = TELAS[i].img === "quiz2"; const k = i && !corte ? suave(a, TELAS[i].t, TELAS[i].t + 0.24) : 1, z = k01(a, K.tap - 0.12, K.tap + 0.4);
  return <g><rect x={-254} y={-474} width={508} height={948} rx={62} fill={L} opacity={0.22} transform="translate(16 16)" /><rect x={-254} y={-474} width={508} height={948} rx={62} fill="#7a2c20" stroke={L} strokeWidth={9} /><clipPath id="cel44"><rect x={-230} y={-450} width={460} height={AL} rx={42} /></clipPath>
    <g clipPath="url(#cel44)"><foreignObject x={-230} y={-450} width={460} height={AL}><div style={{ position: "relative", width: 460, height: AL, overflow: "hidden", background: "#fbf6ea" }}>
      {TELAS.map((q, j) => <div key={j} style={{ position: "absolute", left: 0, top: 0, width: 460, height: AL, overflow: "hidden", background: "#fbf6ea", opacity: j === i || (j === i - 1 && k < 1) ? 1 : 0, zIndex: j === i ? 2 : 1, transform: `translateX(${j === i ? 460 * (1 - k) : -150 * k}px)` }}>
        <Img src={src(q.img)} style={{ position: "absolute", left: 0, width: 460, height: q.alto * E, top: q.fixa ? 0 : (66 - (q.rol?.(a) ?? 0)) * E }} />
        {!q.fixa && <><Img src={src("cab")} style={{ position: "absolute", left: 0, top: 0, width: 460, height: 66 * E }} /><Img src={src("nav")} style={{ position: "absolute", left: 0, top: AL - 76 * E, width: 460, height: 76 * E }} /></>}</div>)}</div></foreignObject>
      {z > 0 && z < 1 && <circle cx={-60} cy={-450 + 531 * E} r={16 + 60 * z} fill="#8f2f22" opacity={0.6 * (1 - z)} />}</g>
    <rect x={-230} y={-450} width={460} height={AL} rx={42} fill="none" stroke={L} strokeWidth={5} /></g>; };
/** círculo vermelho de caneta (desenha em 0,35 s) */
const Roda: React.FC<{ a: number; t: number; ate: number; x: number; y: number; rx: number; ry: number }> = ({ a, t, ate, x, y, rx, ry }) => a < t || a > ate ? null : <path d={`M${x - rx * 0.7} ${y - ry * 0.86} C${x + rx * 0.7} ${y - ry * 1.5} ${x + rx * 1.35} ${y - ry * 0.2} ${x + rx * 0.9} ${y + ry * 0.62} C${x + rx * 0.3} ${y + ry * 1.32} ${x - rx * 1.2} ${y + ry * 1.2} ${x - rx * 1.05} ${y - ry * 0.1} C${x - rx * 0.95} ${y - ry * 0.75} ${x - rx * 0.3} ${y - ry * 1.12} ${x + rx * 0.35} ${y - ry * 1.12}`} fill="none" stroke="#d63426" strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={`${k01(a, t, t + 0.35)} 2`} />;
/** recorte real do app em tamanho grande, num papel */
const Rec: React.FC<{ a: number; t: number; ate: number; x: number; y: number; w: number; h: number; r?: number; papel?: boolean; img: string; iw?: number; ix?: number; iy?: number; ih: number }> = ({ a, t, ate, x, y, w: W, h, r = 0, papel, img, iw, ix = 0, iy = 0, ih }) => { const k = salta(a, t, 0.3, 1.3) * (1 - suave(a, ate - 0.16, ate)); return k <= 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}>{papel && <><path d={`M${-W / 2 - 18} ${-h / 2 - 14} L${W / 2 + 22} ${-h / 2 - 8} L${W / 2 + 26} ${h / 2 + 24} L${-W / 2 - 14} ${h / 2 + 20} Z`} fill={L} opacity={0.2} /><path d={`M${-W / 2 - 24} ${-h / 2 - 22} L${W / 2 + 20} ${-h / 2 - 26} L${W / 2 + 24} ${h / 2 + 18} L${-W / 2 - 20} ${h / 2 + 22} Z`} fill="#fffdf6" stroke={L} strokeWidth={7} strokeLinejoin="round" /></>}
  <foreignObject x={-W / 2} y={-h / 2} width={W} height={h}><div style={{ width: W, height: h, position: "relative", overflow: "hidden" }}><Img src={src(img)} style={{ position: "absolute", left: -ix, top: -iy, width: iw ?? W, height: ih }} /></div></foreignObject></g>; };
const LISTA: [string, number][] = [["CONVERSA", K.deus], ["VOCÊ SABIA?", K.sab + 0.1], ["APROFUNDE", K.apr + 0.1], ["QUIZ", K.quiz + 0.1]];
const FIM = INI.i2;
const cena = (a: number) => { const kL = suave(a, K.bib - 0.1, K.bib + 0.35), bate = pulso(a, [K.eu], 5), lx = lerp(620, 372, kL), cx = lerp(1420, 985, kL), sai = 1 - kL; return <V>
  <FundoRaios a={a} cx={985} cy={540} />
  <g filter="url(#t2)">{sai > 0 && <Ov id="octa" a={a} k={1} x={330 - 700 * kL} y={1120} s={1.9} expr="ri" vira={0.4} olho={[14, -10]} maoD={[108, -170 + 8 * s_(a * 10)]} maoE={[-70, -70]} />}</g>
  <G x={cx} y={545 + 700 * (1 - salta(a, INI.cta + 0.02, 0.4, 1))} r={lerp(3, 0, kL) + 0.4 * s_(a * 1.6)} s={1.08}><Cel a={a} /></G>
  <G x={lx} y={lerp(330, 205, kL)} s={salta(a, c("comenta") - 0.08, 0.26) * (1 + 0.1 * bate) * lerp(1.22, 0.92, kL)} r={-2.5 + 0.6 * s_(a * 2)}><Placa x={0} y={0} w={700} rot={0} linhas={[["COMENTA", 136], ["*EU QUERO*", 172]]} /></G>
  {kL > 0 && <g transform={`translate(${-720 * (1 - kL)} 0)`}>{LISTA.map(([t, q], i) => { const y = 500 + i * 132, on = a >= q, k = salta(a, q, 0.26, 2.2); return <g key={t} transform={`translate(96 ${y}) rotate(${i % 2 ? 0.8 : -0.8})`}><path d="M0 -54 L560 -58 L556 52 L4 56 Z" fill={on ? "#fffaf0" : "#efe1bf"} stroke={L} strokeWidth={6} strokeLinejoin="round" /><rect x={24} y={-34} width={68} height={68} rx={12} fill={on ? "#7fb069" : "#fffaf0"} stroke={L} strokeWidth={6} />{on && <path d="M36 2 L54 22 L104 -44" transform={`translate(58 0) scale(${k}) translate(-58 0)`} fill="none" stroke="#c8392b" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />}<text x={124} y={28} fontFamily={FONTE.titulo} fontSize={80} fill={on ? L : "#a48b66"}>{t}</text></g>; })}</g>}
  <Roda a={a} t={K.deus + 0.05} ate={K.sab} x={985} y={360} rx={244} ry={140} />
  <Rec a={a} t={K.deus + 0.2} ate={K.sab} x={1566} y={300} w={620} h={331} img="c_deus" ih={331} r={-1.5} papel />
  <Rec a={a} t={K.caim} ate={K.sab} x={1572} y={730} w={620} h={345} img="c_caim" ih={345} r={1.5} papel />
  <Roda a={a} t={K.sab + 0.2} ate={K.apr} x={985} y={400} rx={240} ry={170} /><Rec a={a} t={K.sab + 0.18} ate={K.apr} x={1566} y={520} w={620} h={399} img="c_sabia" ih={399} r={-1.5} papel />
  <Rec a={a} t={K.apr + 0.16} ate={K.quiz} x={1566} y={430} w={620} h={272} img="aprofunde" iw={700} ix={36} iy={1566} ih={2692} r={1.5} papel />
  <Rec a={a} t={K.quiz + 0.16} ate={K.tap + 0.02} x={1566} y={500} w={620} h={560} img="quiz1" iw={690} ix={30} iy={600} ih={1493} r={-1.5} papel />{a >= K.tap && <Rec a={a + 9} t={0} ate={999} x={1566} y={500} w={620} h={560} img="quiz2" iw={690} ix={30} iy={600} ih={1493} r={-1.5} papel />}
  {a >= K.tap && Array.from({ length: 22 }, (_, i) => { const u = k01(a, K.tap, K.tap + 1.3), g = i * 2.399, r = (240 + (i % 5) * 80) * (1 - (1 - u) ** 2); return u < 1 ? <rect key={i} x={-9} y={-15} width={18} height={30} rx={4} fill={["#c8392b", "#7fb069", "#f2c94c", "#5f9aa8"][i % 4]} stroke={L} strokeWidth={3} transform={`translate(${1575 + r * Math.cos(g)} ${500 + r * 0.8 * s_(g) + 260 * u * u}) rotate(${a * 300 + i * 40})`} opacity={1 - k01(u, 0.75, 1)} /> : null; })}
  <g filter="url(#t2)">{a > K.quiz && <Ov id="octb" a={a} k={2} x={1720} y={1130 + 420 * (1 - suave(a, K.quiz + 0.1, K.quiz + 0.45))} s={1.25} expr={a > K.tap ? "ri" : "surpresa"} vira={-0.5} olho={[-14, -14]} pulo={a > K.tap ? 34 * Math.abs(s_((a - K.tap) * 7)) : 0} maoE={a > K.tap ? [-96, -176] : [-70, -62]} maoD={a > K.tap ? [96, -176] : [70, -62]} />}</g>
</V>; };
export const PLANOS_CTA: Plano[] = [{ de: INI.cta, virada: true, cam: push(1.0, 1.02), cena }];
export const SFX_CTA: Sfx[] = [{ t: INI.cta, sfx: "pagina", forca: 0.8 }, { t: c("comenta") - 0.06, sfx: "pop", forca: 0.5 }, { t: K.eu, sfx: "carimbo", forca: 0.65 }, { t: K.bib, sfx: "whoosh", forca: 0.4 }, ...LISTA.map(([, t]) => ({ t, sfx: "marca_texto", forca: 0.4 })), { t: K.deus + 0.2, sfx: "pop", forca: 0.5 }, { t: K.caim, sfx: "pop", forca: 0.5 }, { t: K.sab + 0.18, sfx: "pop", forca: 0.5 }, { t: K.apr + 0.16, sfx: "pop", forca: 0.5 }, { t: K.quiz + 0.16, sfx: "pop", forca: 0.5 }, { t: K.tap, sfx: "ding", forca: 0.6 }];
void T; void COR; void FIM;
