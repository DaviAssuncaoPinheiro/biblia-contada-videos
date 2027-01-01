// Ep. 45 — CTA (depois da casa 1), no molde aprovado do ep. 44: telas REAIS do app, COMENTA EU QUERO em cima, lista sendo marcada, círculo vermelho e recorte grande.
// Novidade: abre na Bíblia empoeirada — a ovelha sopra a poeira e o celular salta de dentro dela; fecha em "essa não junta poeira". Sem preço, sem devocional.
import React from "react";
import { Img, staticFile } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { D, INI, k01, lerp, Ov, Plano, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { Biblia91, Estr45, FundoRaios, G, J, Placa, Sopro45 } from "./kit45";
const L = MASC.linha, s_ = Math.sin, src = (n: string) => staticFile(`episodios/44-tatuagem/app/${n}.png`);
const c = (t: string, n = 1) => w("C1", t, n);
const K = { com: c("comenta"), nj: c("Essa"), po: c("poeira."), eu: c("EU"), bib: c("a") - 0.05, conv: c("Com") + 0.12, deus: c("personagens") + 0.05, caim: c("conversando") + 0.3, sab: c("Você") - 0.1, apr: c("Aprofunde") - 0.12, quiz: c("um") - 0.14, tap: c("testar") + 0.05 };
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
  return <g><rect x={-254} y={-474} width={508} height={948} rx={62} fill={L} opacity={0.22} transform="translate(16 16)" /><rect x={-254} y={-474} width={508} height={948} rx={62} fill="#7a2c20" stroke={L} strokeWidth={9} /><clipPath id="cel45"><rect x={-230} y={-450} width={460} height={AL} rx={42} /></clipPath>
    <g clipPath="url(#cel45)"><foreignObject x={-230} y={-450} width={460} height={AL}><div style={{ position: "relative", width: 460, height: AL, overflow: "hidden", background: "#fbf6ea" }}>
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
/** espanador (origem = mão) */
const Espanador: React.FC<{ r?: number; s?: number }> = ({ r = 0, s = 1 }) => <g transform={`rotate(${r}) scale(${s})`}><path d="M-9 44 L-9 -60 L9 -60 L9 44 Z" fill="#8a5631" {...J} /><path d="M0 -56 Q-70 -80 -76 -150 Q-60 -214 0 -226 Q60 -214 76 -150 Q70 -80 0 -56 Z" fill="#f2c063" {...J} strokeWidth={6} /><path d="M0 -60 L0 -210 M-20 -70 Q-50 -120 -44 -186 M20 -70 Q50 -120 44 -186" fill="none" stroke={L} strokeWidth={4} opacity={0.5} /></g>;
const SOPRA = INI.cta + 0.34, SOBE = SOPRA + 0.32;
const cena = (a: number) => { const kL = suave(a, K.bib - 0.1, K.bib + 0.35), bate = pulso(a, [K.eu], 5), lx = lerp(560, 372, kL), cx = lerp(1420, 985, kL), sai = 1 - kL; return <V>
  <FundoRaios a={a} cx={985} cy={540} />
  <g filter="url(#t2)">{sai > 0 && <Ov id="octa" a={a} k={1} x={350 - 800 * kL} y={1230} s={2.65} expr={a < SOPRA ? "surpresa" : a < SOBE + 0.1 ? "fala" : "ri"} boca={0.9} vira={0.6} olho={[18, 2]} rot={a < SOPRA ? -5 * k01(a, INI.cta, SOPRA) : 5 * (1 - k01(a, SOBE, SOBE + 0.3))} maoD={a > SOBE ? [112, -190 + 8 * s_(a * 10)] : [70, -90]} maoE={[-70, -80]} />}</g>
  {kL < 1 && <G x={1400} y={740 + 800 * kL} s={lerp(1.22, 1.1, k01(a, INI.cta, SOBE))}><Biblia91 virado={a > SOBE} po={1 - k01(a, SOPRA, SOPRA + 0.4)} teia={1 - k01(a, SOPRA, SOPRA + 0.25)} /></G>}
  <clipPath id="sai45"><rect x={-400} y={-400} width={2800} height={a < SOBE + 0.3 ? 1160 : 2400} /></clipPath><g clipPath="url(#sai45)"><G x={cx} y={lerp(1330, 545, salta(a, SOBE, 0.42, 1.25))} r={lerp(3, 0, kL) + 0.4 * s_(a * 1.6)} s={1.08}><Cel a={a} /></G></g>
  {kL < 1 && <G x={1000} y={760}><Sopro45 k={k01(a, SOPRA, SOPRA + 0.95)} n={34} larg={820} alt={420} /></G>}<Impacto a={a} de={SOBE + 0.1} x={1420} y={560} r={560} n={16} /><Estr45 a={a} k={k01(a, SOBE, SOBE + 0.2) * (1 - kL)} pts={[[1040, 300, 0.9], [1790, 260, 1], [1820, 640, 0.7], [1040, 600, 0.6]]} />
  <G x={lx} y={lerp(300, 205, kL)} s={salta(a, c("comenta") - 0.08, 0.26) * (1 + 0.1 * bate) * lerp(1.22, 0.92, kL)} r={-2.5 + 0.6 * s_(a * 2)}><Placa x={0} y={0} w={700} rot={0} linhas={[["COMENTA", 136], ["*EU QUERO*", 172]]} /></G>
  {kL > 0 && <g transform={`translate(${-720 * (1 - kL)} 0)`}>{LISTA.map(([t, q], i) => { const y = 500 + i * 132, on = a >= q, k = salta(a, q, 0.26, 2.2); return <g key={t} transform={`translate(96 ${y}) rotate(${i % 2 ? 0.8 : -0.8})`}><path d="M0 -54 L560 -58 L556 52 L4 56 Z" fill={on ? "#fffaf0" : "#efe1bf"} stroke={L} strokeWidth={6} strokeLinejoin="round" /><rect x={24} y={-34} width={68} height={68} rx={12} fill={on ? "#7fb069" : "#fffaf0"} stroke={L} strokeWidth={6} />{on && <path d="M36 2 L54 22 L104 -44" transform={`translate(58 0) scale(${k}) translate(-58 0)`} fill="none" stroke="#c8392b" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />}<text x={124} y={28} fontFamily={FONTE.titulo} fontSize={80} fill={on ? L : "#a48b66"}>{t}</text></g>; })}</g>}
  {a > K.bib + 0.2 && a < K.deus + 0.2 && (() => { const e = salta(a, K.bib + 0.3, 0.28, 1.6) * (1 - suave(a, K.deus, K.deus + 0.16)), y = 560 * (1 - suave(a, K.bib + 0.2, K.bib + 0.5)) + 700 * suave(a, K.deus - 0.02, K.deus + 0.18); return <><g filter="url(#t2)"><Ov id="octd" a={a} k={2} x={1575} y={1200 + y} s={2.1} expr="ri" vira={-0.55} olho={[-16, -6]} maoE={[-118, -180 + 14 * s_(a * 12)]} maoD={[78, -80]} /></g><G x={1566} y={250} s={e} r={1.5 * s_(a * 3)}><Placa x={0} y={0} w={640} rot={2} linhas={[["A BÍBLIA", 128], ["*INTEIRA*", 168]]} /></G><Estr45 a={a} k={e} pts={[[1290, 520, 0.8], [1850, 520, 0.9]]} /></>; })()}
  <Roda a={a} t={K.deus + 0.05} ate={K.sab} x={985} y={360} rx={244} ry={140} />
  <Rec a={a} t={K.deus + 0.2} ate={K.sab} x={1566} y={300} w={620} h={331} img="c_deus" ih={331} r={-1.5} papel />
  <Rec a={a} t={K.caim} ate={K.sab} x={1572} y={730} w={620} h={345} img="c_caim" ih={345} r={1.5} papel />
  <Roda a={a} t={K.sab + 0.2} ate={K.apr} x={985} y={400} rx={240} ry={170} /><Rec a={a} t={K.sab + 0.18} ate={K.apr} x={1566} y={520} w={620} h={399} img="c_sabia" ih={399} r={-1.5} papel />
  <Rec a={a} t={K.apr + 0.16} ate={K.quiz} x={1566} y={430} w={620} h={272} img="aprofunde" iw={700} ix={36} iy={1566} ih={2692} r={1.5} papel />
  <Rec a={a} t={K.quiz + 0.16} ate={K.tap + 0.02} x={1566} y={500} w={620} h={560} img="quiz1" iw={690} ix={30} iy={600} ih={1493} r={-1.5} papel />{a >= K.tap && a < K.nj + 0.02 && <Rec a={a + 9} t={0} ate={999} x={1566} y={500} w={620} h={560} img="quiz2" iw={690} ix={30} iy={600} ih={1493} r={-1.5} papel />}
  {a >= K.tap && Array.from({ length: 22 }, (_, i) => { const u = k01(a, K.tap, K.tap + 1.3), g = i * 2.399, r = (240 + (i % 5) * 80) * (1 - (1 - u) ** 2); return u < 1 ? <rect key={i} x={-9} y={-15} width={18} height={30} rx={4} fill={["#c8392b", "#7fb069", "#f2c94c", "#5f9aa8"][i % 4]} stroke={L} strokeWidth={3} transform={`translate(${1575 + r * Math.cos(g)} ${500 + r * 0.8 * s_(g) + 260 * u * u}) rotate(${a * 300 + i * 40})`} opacity={1 - k01(u, 0.75, 1)} /> : null; })}
  {a > K.nj - 0.1 && <><Estr45 a={a} k={salta(a, K.nj, 0.3)} pts={[[760, 170, 0.9], [1230, 130, 1], [1240, 880, 0.8], [735, 900, 0.7], [1000, 60, 0.6]]} /><G x={1566} y={300} s={salta(a, K.nj - 0.06, 0.26, 2) * (1 + 0.08 * pulso(a, [K.po], 6))}><Placa x={0} y={0} w={640} rot={2} linhas={[["ESSA *NÃO*", 128], ["JUNTA *POEIRA!*", 104]]} /></G></>}
  <g filter="url(#t2)">{a > K.quiz && (a < K.nj ? <Ov id="octb" a={a} k={2} x={1720} y={1130 + 420 * (1 - suave(a, K.quiz + 0.1, K.quiz + 0.45))} s={1.25} expr={a > K.tap ? "ri" : "surpresa"} vira={-0.5} olho={[-14, -14]} pulo={a > K.tap ? 34 * Math.abs(s_((a - K.tap) * 7)) : 0} maoE={a > K.tap ? [-96, -176] : [-70, -62]} maoD={a > K.tap ? [96, -176] : [70, -62]} /> : <Ov id="octc" a={a} k={2} x={1590} y={1160} s={lerp(1.25, 1.95, suave(a, K.nj, K.nj + 0.25))} expr="ri" vira={-0.55} olho={[-14, 0]} maoE={[-118, -150 + 22 * s_(a * 16)]} maoD={[78, -80]} objE={<Espanador r={-58 + 16 * s_(a * 16)} s={0.66} />} />)}</g>
</V>; };
export const PLANOS_CTA: Plano[] = [{ de: INI.cta, virada: true, cam: push(1.0, 1.02), cena }];
export const SFX_CTA: Sfx[] = [{ t: INI.cta, sfx: "pagina", forca: 0.8 }, { t: SOPRA - 0.05, sfx: "vento_seco", forca: 0.6 }, { t: SOBE, sfx: "aparicao", forca: 0.55 }, { t: c("comenta") - 0.06, sfx: "pop", forca: 0.5 }, { t: K.eu, sfx: "carimbo", forca: 0.65 }, { t: K.bib, sfx: "whoosh", forca: 0.4 }, ...LISTA.map(([, t]) => ({ t, sfx: "marca_texto", forca: 0.4 })), { t: K.deus + 0.2, sfx: "pop", forca: 0.5 }, { t: K.caim, sfx: "pop", forca: 0.5 }, { t: K.sab + 0.18, sfx: "pop", forca: 0.5 }, { t: K.apr + 0.16, sfx: "pop", forca: 0.5 }, { t: K.quiz + 0.16, sfx: "pop", forca: 0.5 }, { t: K.tap, sfx: "ding", forca: 0.6 }, { t: K.nj - 0.04, sfx: "carimbo", forca: 0.6 }, { t: K.nj + 0.3, sfx: "brilho_roupa", forca: 0.4 }];
void T; void COR; void D;
