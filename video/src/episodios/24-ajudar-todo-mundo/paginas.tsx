// Ep. 24 — páginas do quadrinho. Cada página entra virando (exceto splash); a câmera vai de quadro em quadro junto com a narração.
import React from "react";
import { acao, amassa } from "../../estilo/dinamica";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import {
  AM, AZ, Balao, boca, BRAVO, c01, camera, Carteira, Cartao, Casa, Celular, CelularDentro, Cerca, Conta, Cor, Coracao, CR, FILHO, FOFOCA, IRM, IRMAO, JESUS, JOSE, JOSE_EG, K, k01, L, lerp, Livro, lp, MAE, Moeda, Narra, Nuvinha, O,
  P, PAI, Pam, PAULO, Pena, pop, Porco, Prato, Pt, quad, Quadro, R, Raios, Rede, Saco, suave, SUJO, Titulo, Vaso, VD, Vel, VELHO, Zzz,
} from "./kit";
import { palavra as w, T } from "./tempos";

export type Pagina = { de: number; entra?: "vira" | "corte"; cena: (a: number) => React.ReactNode; tremor?: number[] };
const s = Math.sin;
const bate = (a: number, t: number, sobra = 0.14) => acao(a, t, 0, 1, { prep: 0.2, dur: 0.11, sobra });
const soco = (a: number, t: number, f = 0.16) => 1 + f * Math.max(0, s(k01(a, t, t + 0.3) * Math.PI));
/** começo da página (a câmera conta o empurrãozinho a partir daqui) */
export const De = React.createContext(0);
const Cam: React.FC<{ a: number; k: [number, number, number, number][]; children: React.ReactNode }> = ({ a, k, children }) => { const de = React.useContext(De); return <g transform={camera(a, [[de, k[0][1], k[0][2], k[0][3]], ...k.slice(1)])}>{children}</g>; };

// ================================================================= GANCHO
const tI = w("H2", "pediu"), tM = w("H2", "E"), tAj = w("H2", "ajudar");
const P1: Pagina = { de: 0, entra: "corte", tremor: [w("H1", "todo"), tI, w("H2", "crente")], cena: (a) => {
  const h1 = Math.sin(k01(a, 0.02, 0.55) * Math.PI), h2 = Math.sin(k01(a, 0.42, 0.95) * Math.PI), h3 = Math.sin(k01(a, 0.8, 1.35) * Math.PI), kI = Math.max(a < tI - 0.25 ? Math.max(h1, h3) : 0, bate(a, tI)), kM = Math.max(a < tI - 0.25 ? Math.max(h2, Math.sin(k01(a, 1.2, 1.7) * Math.PI)) : 0, bate(a, w("H2", "crente"))), susto = a > tAj + 0.1, q = a < tI - 0.1 ? (h2 - h1 - h3 + Math.sin(k01(a, 1.2, 1.7) * Math.PI)) : a < tM ? -1 : susto ? 0 : 1, z0 = 1 + 0.03 * (1 - k01(a, 0, 0.22)) + 0.035 * suave(a, 0.3, 1.7);
  return <Cam a={a} k={[[0, 1, 960, 540], [tI - 0.22, 1.55, 556, 610], [tM - 0.05, 1.55, 1396, 610], [tAj + 0.12, 1.5, 960, 700]]}><g transform={`translate(960 540) scale(${z0}) translate(-960 -540)`}>
    <Quadro id="g1" p={[[34, 272], [640, 238], [560, 1040], [34, 1040]]}><Cor t="azul" raio={[290, 720]} g={a * 6} />
      <P x={lerp(262, 296, kI)} y={1352} s={2.35} rot={kI * 2.5} id="g1i" {...IRMAO} expr={a > tI - 0.1 && a < tM ? "clama" : "triste"} boca={a < 1.8 ? (s(a * 13) > 0 ? 0.8 : 0) : boca("H2", a)} maoD={[lerp(96, 130, kI), lerp(-168, -206, kI) + 5 * s(a * 8)]} maoE={[-46, -176]} vira={0.5} incl={-6 + 3 * s(a * 3)} piscar={pisca(a, 1)} />
      <Balao x={318} y={362} w={510} h={176} txt={["ME EMPRESTA", "*200* DE NOVO?"]} tam={72} ponta={[292, 500]} s={soco(a, tI) * soco(a, 0.05, 0.1)} rot={s(a * 2.2) * 1.2} /></Quadro>
    <Quadro id="g2" p={[[684, 236], [1336, 200], [1276, 1040], [602, 1040]]}><Cor t="amar" raio={[966, 640]} g={a * 9} />
      <O x={958 + (susto || a < 0.4 ? s(a * 60) * 3 : 0)} y={1215} s={3.05} sy={1 + 0.012 * s(a * 5)} id="g2o" expr={susto || a < tI - 0.2 ? "medo" : "surpresa"} maoD={[56, -92]} maoE={[-56, -92]} incl={4 * s(a * 3)} vira={q * 0.7} olhar={[a < tI - 0.2 ? 3 * s(a * 7) : q * 3, 0]} reacao piscar={pisca(a, 1.4)} objPeito={<Carteira k={0.75 + 0.25 * s(a * 4)} />} />
      <g fill="#bfe2ee" stroke={L} strokeWidth={6} strokeLinejoin="round">{[[742, 520, -18], [1190, 470, 16], [1216, 600, 24]].map(([x, y, r], i) => { const t = (a * 0.8 + i * 0.37) % 1; return <path key={i} opacity={1 - k01(t, 0.75, 1)} transform={`translate(${x + (i ? 1 : -1) * t * 26} ${y + t * 90}) rotate(${r}) scale(${1.1 + 0.5 * Math.min(1, t * 4)})`} d="M0 -26 Q20 6 0 18 Q-20 6 0 -26 Z" />; })}</g></Quadro>
    <Quadro id="g3" p={[[1380, 198], [1886, 170], [1886, 1040], [1320, 1040]]}><Cor t="verm" raio={[1640, 760]} g={-a * 6} />
      <P x={1650} y={1392 - kM * 18} s={2.3} esp id="g3m" {...MAE} expr={a > tM && !susto ? "clama" : "fala"} boca={a < 1.8 ? (s(a * 13 + 2) > 0 ? 0.8 : 0) : a > tM ? boca("H2", a) : 0} maoD={[lerp(88, 108, kM), lerp(-226, -276, kM) + 6 * s(a * 9)]} maoE={[-60, -140]} dedoD vira={0.5} incl={4 - kM * 7} piscar={pisca(a, 2)} />
      <Balao x={1622} y={366} w={440} h={256} txt={["CRENTE TEM", "QUE AJUDAR!"]} tam={68} ponta={[1650, 556]} grito cor={R} s={soco(a, w("H2", "crente"), 0.14) * soco(a, 0.45, 0.08)} /></Quadro>
    <g transform={`rotate(-2.6 960 120) translate(960 120) scale(${soco(a, w("H1", "todo"), 0.05)}) translate(-960 -120)`}><path d="M52 44 L1868 30 L1880 206 L40 214 Z" fill={K} transform="translate(8 10)" /><path d="M52 44 L1868 30 L1880 206 L40 214 Z" fill={CR} stroke={K} strokeWidth={9} strokeLinejoin="round" /><text x={960} y={172} textAnchor="middle" fontFamily="Lon" fontSize={138} fill={K} textLength={1730} lengthAdjust="spacingAndGlyphs">VOCÊ TEM QUE AJUDAR <tspan fill={R}>TODO MUNDO?</tspan></text></g>
  </g></Cam>; } };

const tN = w("H3", "quatro"), t4 = w("H3", "E"), tCasa = w("H3", "tua");
const Sil: [("amar" | "azul" | "verm" | "verde"), "cacheado" | "curto" | "longo"][] = [["verde", "cacheado"], ["verm", "curto"], ["azul", "longo"], ["amar", "curto"]];
const P2: Pagina = { de: w("H3", "A") - 0.2, entra: "corte", tremor: [tN, tCasa], cena: (a) => {
  const q4 = bate(a, tCasa), ab = suave(a, w("H3", "A") - 0.05, w("H3", "Bíblia") + 0.25);
  return <Cam a={a} k={[[0, 1.6, 420, 600], [tN - 0.16, 1, 960, 540], [t4 - 0.05, 1.45, 1400, 690]]}>
    <Quadro id="j0" p={[[34, 40], [800, 40], [700, 1040], [34, 1040]]}><Cor t="amar" raio={[380, 520]} g={a * 7} />
      <P x={380} y={1300} s={2.6} id="j0j" {...JESUS} expr={a < tN + 0.8 ? "fala" : "calmo"} boca={boca("H3", a)} maoE={[-78, -146]} maoD={[78, -146]} incl={2 * s(a * 2)} piscar={pisca(a, 3)} /><g transform={`translate(380 ${895 + 4 * s(a * 2)}) scale(${lerp(0.3, 1, ab)} 1)`}><Livro s={2.0} /></g></Quadro>
    {Sil.map(([c, cab], i) => { const k = pop(a, tN - 0.1 + i * 0.12, 15, 210), x = [850, 1106, 1362, 1618][i], ww = 236; return <Quadro key={i} id={`s${i}`} p={[[x + 26, 300], [x + ww + 24, 292], [x + ww, 1040], [x, 1040]]} k={k} dx={i % 2 ? 200 : -200} dy={i % 2 ? 1000 : -1000}><Cor t={c} raio={i === 3 ? [x + 118, 720] : undefined} g={a * 10} />
      <g filter="url(#sil)"><P x={x + 120} y={1150 - (i === 3 ? q4 * 30 : 0)} s={1.5} id={`s${i}p`} tunica="#000000" cabeloTipo={cab} mulher={i === 2} maoD={i === 1 ? [78, -270] : i === 2 ? [70, -200] : undefined} maoE={i === 1 ? [-78, -270] : undefined} /></g>
      <text x={x + 120} y={790} fontFamily="Lon" fontSize={190} fill={CR} textAnchor="middle" transform={`rotate(${s(a * 3 + i) * 6} ${x + 120} 730)`}>?</text><g transform={`translate(${x + 78} 368)`}><circle r={42} fill={CR} stroke={K} strokeWidth={8} /><text y={22} fontFamily="Lon" fontSize={62} fill={K} textAnchor="middle">{i + 1}</text></g></Quadro>; })}
    <Narra a={a} t={tN - 0.05} x={1365} y={160} tam={104} rot={-1.4} fundo={CR} txt={["*4 PESSOAS* PRA", "PARAR DE SOCORRER"]} />
    <Pam x={1560} y={930} txt="NA TUA CASA" tam={92} s={Math.max(0, q4)} rot={-6} />
  </Cam>; } };

// ================================================================= 1. NÃO QUER TRABALHAR
const P3: Pagina = { de: T.A1 - 0.1, tremor: [T.A1], cena: (a) => { const tz = w("A1", "e") - 0.05;
  const kB = pop(a, T.A1 + 0.12, 15, 200);
  return <Cam a={a} k={[[0, 1, 960, 540], [tz, 1.42, 690, 640]]}>
    <Quadro id="r1" p={quad(34, 40, 1290, 1040, 0, -90)}><Cor t="azul" chao={880} ct="#9ecb7d" /><circle cx={620} cy={400} r={190} fill={AM} /><g transform="translate(620 940) scale(1.16)"><Rede a={a} id="r1p" /></g>{a < tz && <Zzz a={a} x={350} y={540} s={1.25} />}<g transform="translate(985 935) rotate(12)" stroke={L} strokeWidth={5} strokeLinejoin="round"><rect x={-9} y={-330} width={18} height={330} fill="#b07a4c" /><path d="M-14 -336 H16 L22 -308 H-86 Q-84 -330 -14 -336 Z" fill="#9aa3a8" /></g><Balao x={760} y={440} w={430} h={170} txt={["AMANHÃ EU", "PROCURO…"]} tam={66} ponta={[455, 600]} s={pop(a, tz + 0.12)} rot={s(a * 2)} /></Quadro>
    <Quadro id="r2" p={quad(1332, 40, 1886, 1040, -100)} k={kB} dx={700} dy={0}><Cor t="amar" raio={[1590, 600]} g={a * 8} /><O x={1610} y={990} s={2.15} id="r2o" expr="doce" passo={s(a * 8) * (1 - k01(a, 16.6, 17))} vira={-0.5} incl={2 * s(a * 3)} piscar={pisca(a, 0)} maoE={[-122, -150]} maoD={[-40, -128]} objE={<g transform="translate(-22 -14)"><Prato a={a} /></g>} /></Quadro>
    <Titulo a={a} t={T.A1} n={1} txt="NÃO QUER *TRABALHAR*" x={760} y={150} />
  </Cam>; } };

const tTb = w("A2", "também"), tCo = w("A2", "não", 2), tRe = w("A2", "Repara"), tNq = w("A2", "não", 3);
const P4: Pagina = { de: T.A2 - 0.1, tremor: [tCo + 0.15, tNq], cena: (a) => {
  const es = a < tTb ? 1 : 0, kB = 1, px = bate(a, tCo), ac = k01(a, tCo + 0.1, tCo + 0.2), kC = pop(a, tRe - 0.06, 15, 240);
  return <Cam a={a} k={[[0, 1.2, 730, 472], [tTb - 0.15, 1.02, 980, 540], [tRe - 0.05, 1, 960, 540]]}>
    <Quadro id="p4a" p={quad(34, 40, 980, 1040, 0, -90)}><Cor t="papel" /><g stroke={L} strokeWidth={6} strokeLinejoin="round"><rect x={70} y={130} width={210} height={620} fill="#a4683c" />{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={118 + c * 58} cy={250 + r * 180} r={27} fill={["#f4e1b9", "#e9cf98", CR][(r + c) % 3]} />))}<path d="M70 300 H280 M70 480 H280 M70 660 H280" /></g>
      <P x={560} y={1010} s={1.95} id="p4p" {...PAULO} expr="calmo" incl={5 + 1.5 * s(a * 2)} maoE={[-62, -150]} maoD={[52 + es * 14 * s(a * 15), -146 + es * 4 * s(a * 23)]} objD={<Pena />} piscar={pisca(a, 2)} />
      <g stroke={L} strokeWidth={7} strokeLinejoin="round"><path d="M180 770 H900 L940 860 H150 Z" fill="#b47543" /><path d="M150 860 H940 V900 H150 Z" fill="#8f5a32" /><path d="M360 756 L770 756 L800 834 L336 834 Z" fill="#fbeecb" /><ellipse cx={350} cy={796} rx={20} ry={46} fill="#e9cf98" /><ellipse cx={786} cy={796} rx={20} ry={46} fill="#e9cf98" />{[0, 1, 2].map((i) => <path key={i} d={`M400 ${778 + i * 20} h${Math.max(1, 300 * k01(a, T.A2 + 0.3 + i * 0.7, T.A2 + 1 + i * 0.7))}`} strokeWidth={5} fill="none" />)}</g></Quadro>
    <Quadro id="p4b" p={quad(1022, 40, 1886, 1040, -90)} k={kB} dx={900} dy={0}><Cor t="verde" raio={[1460, 560]} g={a * 7} /><path d="M900 900 H1920 V1100 H900 Z" fill="#8cbd69" stroke={K} strokeWidth={7} />
      <g transform="translate(1170 930) scale(0.92)"><Rede a={a} id="p4r" acorda={ac} /></g>
      <O x={1610 + px * 40} y={1000} s={2.0} rot={px * 6} id="p4o" expr={px > 0.5 ? "ri" : "firme"} vira={px > 0.5 ? 0.4 : -0.5} maoE={lp([-122, -150], [-22, -96], c01(px))} maoD={lp([-40, -128], [40, -92], c01(px))} objE={px < 0.5 ? <g transform="translate(-22 -14)"><Prato a={a} /></g> : undefined} objFrente={px >= 0.5 ? <g transform="translate(0 -84)"><Prato a={a} seco /></g> : undefined} />
      <Pam x={1200} y={420} txt="EI!" tam={130} s={pop(a, tCo + 0.2)} rot={-12} /></Quadro>
    <Narra a={a} t={w("A2", "se")} x={a > tTb - 0.1 ? 960 : 620} y={190} tam={76} rot={-1.2} fundo={CR} refe="2 TS 3:10" txt={a < tTb - 0.1 ? ["“SE ALGUÉM *NÃO QUISER*", "TRABALHAR,"] : ["“SE ALGUÉM NÃO QUISER TRABALHAR,", "*TAMBÉM NÃO COMA.*”"]} />
    {kC > 0 && <><rect x={-300} y={-300} width={2600} height={1800} fill={K} opacity={0.55 * c01(kC)} /><Quadro id="p4c" p={[[420, 90], [1540, 50], [1490, 1010], [380, 1030]]} k={kC} dy={-1100}><Cor t="amar" raio={[960, 460]} g={a * 12} /><P x={960} y={1230} s={2.5} id="p4q" {...PAULO} expr="firme" maoE={[-64, -130]} maoD={lp([70, -170], [98, -262], c01(bate(a, tRe)))} incl={3 * s(a * 3)} /></Quadro>
      <Pam x={960} y={820} txt="NÃO QUISER" tam={210} s={pop(a, tNq, 11, 260)} rot={-4} /></>}
  </Cam>; } };

const tCs = w("A2", "consegue"), tJd = w("A2", "ajuda"), tQ2 = w("A2", "Quem", 2), tAc = w("A2", "acostuma");
const P5: Pagina = { de: w("A2", "Quem") - 0.1, tremor: [tJd, tAc], cena: (a) => {
  const g = suave(a, tCs, tJd + 0.15), kB = 1;
  return <Cam a={a} k={[[0, 1.18, 780, 545], [tQ2 - 0.12, 1, 960, 540]]}>
    <Quadro id="p5a" p={quad(34, 40, 980, 1040, 0, -100)}><Cor t="azul" chao={900} ct="#9ecb7d" raio={[480, 500]} g={a * 5} />
      <P x={330} y={985} s={1.75} id="p5v" {...VELHO} expr={g > 0.7 ? "sorri" : "triste"} incl={4 - 6 * g} vira={0.5} maoE={[-70, -150]} maoD={lp([56, -128], [86, -168], g)} sy={lerp(0.96, 1, g)}><path d="M-78 0 L-72 -190 M-92 -190 H-54" stroke={L} strokeWidth={15} strokeLinecap="round" /><path d="M-78 0 L-72 -190 M-92 -190 H-54" stroke="#b07a4c" strokeWidth={8} strokeLinecap="round" /><path d="M14 -46 l44 -6 l5 34 l-46 6 Z" fill={CR} stroke={L} strokeWidth={4} /></P>
      <O x={lerp(1000, 730, g)} y={985} s={1.95} id="p5o" expr={g > 0.9 ? "ri" : "doce"} vira={-0.6} passo={s(a * 11) * (g < 0.95 ? 1 : 0)} maoE={[-118, -140]} maoD={[-40, -122]} objE={<g transform="translate(-16 -14)"><Prato a={a} /></g>} />
      <g transform={`translate(520 ${330 + 8 * s(a * 5)}) scale(${pop(a, tJd) * 1.15})`}><Coracao /></g></Quadro>
    <Quadro id="p5b" p={quad(1022, 40, 1886, 1040, -100)} k={kB} dx={900} dy={0}><Cor t="verm" raio={[1450, 560]} g={-a * 6} chao={900} ct="#d9a05c" />
      <g transform="translate(1340 950) scale(0.98)"><Rede a={a} id="p5r" /></g><Zzz a={a} x={1120} y={600} s={1} />
      {Array.from({ length: 11 }, (_, i) => { const k = pop(a, tQ2 + 0.15 + i * 0.09, 15, 300); return k > 0 ? <g key={i} transform={`translate(${1530 + 5 * s(i * 2.3 + a * 3) * (i / 5)} ${980 - i * 27 - (1 - k) * 260}) scale(1.35)`}><Prato a={a} vazio /></g> : null; })}
      <O x={1755} y={1000} s={1.7} id="p5p" expr="triste" vira={-0.5} incl={3 * s(a * 4)} maoE={[-104, -146]} maoD={[-30, -118]} objE={<g transform="translate(-14 -14)"><Prato a={a} /></g>} /></Quadro>
    <Narra a={a} t={tCs - 0.1} x={450} y={165} tam={90} txt="*NÃO CONSEGUE*" cd={AZ} /><Narra a={a} t={w("A2", "quer") - 0.08} x={1400} y={150} tam={90} txt="*NÃO QUER*" rot={1.2} />
    <Pam x={500} y={860} txt="AJUDA" tam={120} s={pop(a, tJd)} fundo={VD} rot={-5} /><Pam x={1430} y={345} txt="ACOSTUMA" tam={108} s={pop(a, tAc)} rot={4} />
  </Cam>; } };

// ================================================================= CTA — a história de José continua no celular
const tVe = w("C1", "venderam"), tVo = w("C1", "voltaram"), tSa = w("C1", "Sabe");
const P6: Pagina = { de: T.C1 - 0.1, tremor: [tVe, tSa + 0.05], cena: (a) => {
  const g = suave(a, tVe + 0.2, tVe + 0.9), k2 = pop(a, tVo - 0.12, 15, 220), cv = suave(a, tVo + 0.35, tVo + 0.75);
  return <Cam a={a} k={[[0, 1.42, 700, 330], [tVo - 0.1, 1, 960, 540]]}>
    <Quadro id="c1a" p={[[34, 40], [1300, 40], [1270, 520], [34, 540]]}><Cor t="amar" chao={440} raio={[640, 200]} g={a * 6} />
      {IRM.map((v, i) => <P key={i} x={150 + i * 175} y={510 - (i % 2) * 14} s={1.02} id={`c1i${i}`} {...v} expr={a > tVe ? "sorri" : "firme"} vira={0.5} maoD={i === 2 ? [104, -190] : undefined} incl={2 * s(a * 5 + i)} />)}
      {[0, 1, 2, 3, 4].map((i) => { const t = k01(a, tVe + i * 0.08, tVe + 0.5 + i * 0.08); return t > 0 && t < 1 ? <Moeda key={i} x={lerp(900, 600, t)} y={330 - s(t * Math.PI) * 170} g={a * 9 + i} s={1.2} /> : null; })}
      <P x={lerp(860, 1010, g)} y={510 - 12 * Math.abs(s(a * 9)) * (g > 0 && g < 1 ? 1 : 0)} s={1.08} id="c1j" {...JOSE} listras expr="triste" vira={g > 0.2 ? -0.6 : -0.3} incl={-5} lagrima={0.5} maoE={[-14, -118]} maoD={[14, -118]}><path d="M-26 -118 H26 M-24 -108 H24" stroke="#a37450" strokeWidth={7} /></P>
      <g transform="translate(1180 505) scale(1.02)"><P x={0} y={0} s={1} esp id="c1m" tunica="#c46a3a" cabeca="turbante" cabecaCor="#e8d9b9" barba="longa" barbaCor="#1f1612" expr="calmo" vira={0.4} maoD={[96, -176]} pele="#b27a54" /></g></Quadro>
    <Quadro id="c1b" p={[[34, 580], [1268, 560], [1230, 1040], [34, 1040]]} k={k2} dx={-900} dy={0}><Cor t="azul" chao={960} ct="#efc27c" /><g fill="#f0c36a" stroke={K} strokeWidth={6} strokeLinejoin="round"><path d="M40 962 L250 640 L470 962 Z" /><path d="M250 640 L320 962 L470 962 Z" fill="#d9a048" /></g>
      <g stroke={K} strokeWidth={6} fill="#f7e3bb"><rect x={1110} y={560} width={90} height={440} /><path d="M1096 640 h118 M1096 940 h118" strokeWidth={12} /></g>
      <path d="M800 1040 L830 970 H1090 L1120 1040 Z" fill="#f2bd3a" stroke={K} strokeWidth={7} />
      <P x={960} y={982} s={1.04} esp id="c1g" {...JOSE_EG} nemes expr={a > tSa ? "firme" : "espanto"} vira={0.5} maoD={a > tSa ? [30, -236] : [66, -128]} incl={2 * s(a * 3)} />
      {IRM.map((v, i) => <g key={i} transform={`translate(${200 + i * 190} ${1030 - (i % 2) * 12}) rotate(${46 * cv}) scale(1.02 ${lerp(1, 0.94, cv)})`}><P x={0} y={0} s={1} id={`c1k${i}`} {...v} expr="triste" vira={0.6} maoD={[70, -190]} maoE={[-20, -180]} /></g>)}</Quadro>
    <g transform={`translate(${900 * (1 - pop(a, tVo - 0.14, 17, 170))} 0)`}><Celular a={a} id="tel1" x={1590} y={540} s={1.06} rot={3 + s(a * 2) * 0.8} quadros={[[0, "jose_vinte"], [tVo - 0.1, "jose_curvam"], [tSa - 0.05, "quiz_q"]]} toques={[[tVo - 0.25, 0.5, 0.7], [tSa - 0.22, 0.6, 0.6]]} />
    <O x={1262} y={1050} s={1.32} id="c1o" expr={a > tSa ? "surpresa" : a > tVo ? "doce" : "triste"} vira={a > tSa ? 0 : -0.4} incl={3 * s(a * 3)} maoD={[104, -150]} maoE={a > tSa ? [-30, -140] : [-66, -70]} piscar={pisca(a, 1)} reacao={a > tSa} /></g>
    <Narra a={a} t={T.C1} x={420} y={82} tam={66} txt="OS IRMÃOS *VENDERAM* JOSÉ" />{a < tSa + 0.04 && <Narra a={a} t={tVo - 0.02} x={450} y={612} tam={64} txt="E VOLTARAM *PEDINDO COMIDA*" rot={1} />}
    <Pam x={610} y={440} txt="O QUE ELE FEZ?" tam={150} s={pop(a, tSa + 0.02, 11, 240)} rot={-5} />
  </Cam>; } };

/** pedido: a ovelhinha "fala" o comentário EU QUERO num balão, ao lado do celular */
const Pede: React.FC<{ a: number; id: string; t0: number; eu: number; oq: number; txt: string; tam: number; gra: number }> = ({ a, id, t0, eu, oq, txt, tam, gra }) => {
  const n = Math.floor(k01(a, eu - 0.12, eu + 0.5) * 8.99), fim = eu + 0.55;
  return <g>
    <clipPath id={`${id}c`}><rect x={38} y={44} width={1844} height={992} /></clipPath><g clipPath={`url(#${id}c)`}><O x={905} y={1100} s={2.15} id={`${id}o`} expr={a > gra ? "ri" : a > fim ? "doce" : "fala"} boca={a > eu - 0.15 && a < fim ? 0.3 + 0.6 * Math.abs(s(a * 14)) : 0} vira={a > fim ? 0.5 : -0.25} incl={3 * s(a * 3)} maoE={[-52, -96 + (a < fim ? 6 * s(a * 26) : 0)]} maoD={lp([52, -96], [112, -168], suave(a, fim - 0.1, fim + 0.2))} piscar={pisca(a, 1)} /></g>
    <Balao x={445} y={330} w={700} h={300} txt={[n ? "EU QUERO".slice(0, n) : "…"]} tam={154} ponta={[776, 640]} cor={R} s={pop(a, t0 + 0.05) * soco(a, fim, 0.12)} rot={s(a * 2) * 0.8} />
    <Narra a={a} t={t0 + 0.08} x={340} y={118} tam={72} txt="COMENTA AQUI:" rot={-3} />
    <Narra a={a} t={oq - 0.04} x={400} y={690} tam={tam} txt={txt} rot={-2} /><Pam x={410} y={885} txt="DE GRAÇA" tam={112} s={pop(a, gra)} fundo={VD} rot={-5} />
  </g>;
};
const TEL = { x: 1505, y: 742, s: 1.5 };
const JUDA = { tunica: "#cf6a4a", cabeca: "turbante", cabecaCor: "#963a30", barba: "longa", barbaCor: "#241713", pele: "#b27a54" } as const;
const c2 = (t: string, n = 1) => w("C2", t, n), tVr = c2("vira"), tFa = c2("e", 2) - 0.05, tTa = c2("Tá"), tTo = c2("Toca"), tLe = c2("leitura"), tCom = c2("Comenta"), g7 = c2("Gênesis");
/** CTA: o app por dentro. A conversa do celular vira quadrinho (mesmas falas), depois "Com ansiedade" aberto, depois o pedido */
const P7: Pagina = { de: T.C2 - 0.08, tremor: [tVr + 0.1, tFa + 0.1, c2("de")], cena: (a) => {
  const calma = a > tLe - 0.1, sai = (t: number) => -1250 * suave(a, t - 0.16, t + 0.08), kB = suave(a, tTa - 0.14, tTa + 0.12), kC = suave(a, tCom - 0.14, tCom + 0.12);
  return <g>
    <Quadro id="k1q" p={[[34, 40], [1886, 40], [1886, 1040], [34, 1040]]}><Cor t="roxo" raio={[1500, 540]} g={a * 7} />
      {a < tFa + 0.4 && <O x={600} y={1075} s={2.1} id="k1a" expr="doce" vira={0.5} incl={3 * s(a * 3)} maoE={[-52, -96]} maoD={lp([52, -96], [118, -172], suave(a, T.C2 + 0.1, T.C2 + 0.4))} piscar={pisca(a, 1)} />}</Quadro>
    {a < tFa + 0.4 && <Narra a={a} t={T.C2 + 0.02} x={590} y={215} tam={118} txt={["NÃO É UMA", "BÍBLIA *COMUM*"]} rot={-2} />}
    {a < tTa + 0.1 && <g transform={`translate(${sai(tTa)} 0)`}>
      <Quadro id="k1j" p={[[62, 72], [1118, 72], [1094, 540], [62, 556]]} k={pop(a, tVr - 0.12, 15, 220)}><Cor t="verm" raio={[260, 330]} g={a * 7} />
        <P x={262} y={712} s={1.62} id="k1jp" {...JUDA} expr="clama" boca={a > tVr && a < tFa ? 0.25 + 0.6 * Math.abs(s(a * 13)) : 0} vira={0.5} incl={3 * s(a * 4)} maoD={[112, -196 + 8 * s(a * 7)]} maoE={[-50, -150]} /></Quadro>
      <Balao x={762} y={300} w={620} h={330} txt={["VAMOS *VENDÊ-LO*", "AOS MERCADORES…"]} tam={76} ponta={[352, 292]} s={pop(a, tVr + 0.12)} rot={s(a * 2) * 0.6} />
      <Narra a={a} t={tVr + 0.05} x={190} y={498} tam={60} txt="JUDÁ" rot={-3} />
      <Quadro id="k1k" p={[[62, 588], [1092, 572], [1070, 1010], [62, 1010]]} k={pop(a, tFa - 0.08, 15, 220)} dy={900}><Cor t="azul" raio={[880, 800]} g={-a * 7} />
        <P x={880} y={1160} s={1.62} esp id="k1kp" {...VELHO} cabeca="turbante" cabecaCor="#6f9cc0" expr="triste" boca={a > tFa ? 0.25 + 0.5 * Math.abs(s(a * 12)) : 0} vira={0.4} incl={4 * s(a * 5)} lagrima={k01(a, tFa + 0.3, tFa + 1.2)} maoE={[-26, -166]} maoD={[42, -166]}><g transform="translate(8 -150)"><path d="M-58 -26 L58 -26 L50 52 L22 40 L0 58 L-24 42 L-50 54 Z" fill="#e2694a" stroke={K} strokeWidth={5} strokeLinejoin="round" /><path d="M-56 -8 H56 M-52 26 H52" stroke="#f0c14a" strokeWidth={9} /><path d="M-54 10 H54" stroke="#4b9aa6" strokeWidth={9} /></g></P></Quadro>
      <Balao x={400} y={790} w={610} h={310} txt={["É A *ROUPA*", "DO MEU FILHO!"]} tam={82} ponta={[778, 800]} s={pop(a, tFa + 0.16)} rot={-s(a * 2) * 0.6} />
      <Narra a={a} t={tFa + 0.1} x={965} y={966} tam={60} txt="JACÓ" rot={2} />
    </g>}
    {a > tTa - 0.16 && a < tCom + 0.14 && <g transform={`translate(${-1250 * (1 - kB) + sai(tCom)} 0)`}>
      <Quadro id="k1s" p={[[62, 72], [1118, 72], [1080, 1010], [62, 1010]]}><Cor t={calma ? "verde" : "verm"} raio={[560, 640]} g={a * 7} />
        <O x={560 + (calma ? 0 : 5 * s(a * 34))} y={1080} s={2.25} id="k1so" expr={calma ? "doce" : "triste"} vira={calma || a > tTo - 0.2 ? 0.45 : 0} incl={3 * s(a * 3)} maoE={lp([-66, -168], [-40, -104], suave(a, tLe - 0.2, tLe + 0.1))} maoD={lp([66, -168], [122, -166], suave(a, tTo - 0.3, tTo - 0.05))} piscar={pisca(a, 1)} /></Quadro>
      {!calma ? <Narra a={a} t={tTa} x={585} y={200} tam={150} txt="TÁ *ANSIOSO?*" rot={-2} /> : <Narra a={a} t={tLe - 0.1} x={585} y={215} tam={104} txt={["LEITURA PRA ISSO,", "*JÁ EXPLICADA*"]} cd={VD} rot={-1.5} />}
    </g>}
    {a > tCom - 0.16 && <g transform={`translate(${-1250 * (1 - kC)} 0)`}><Pede a={a} id="k1p" t0={tCom - 0.05} eu={c2("EU")} oq={g7} txt="*GÊNESIS* É" tam={96} gra={c2("de")} /></g>}
    <CelularDentro a={a} id="k1t" {...TEL} rot={1.5 + s(a * 1.6) * 0.5} telas={[
      { t: 0, img: "conversa", alto: 1806, rol: (q) => lerp(lerp(40, 428, suave(q, tVr - 0.75, tVr - 0.05)), 585, suave(q, tFa - 0.05, tFa + 0.45)) },
      { t: tTa - 0.12, img: "sentir", alto: 780, fixa: true },
      { t: tTo + 0.32, img: "ansiedade", alto: 1400, rol: (q) => lerp(64, 470, suave(q, tLe + 0.35, tLe + 0.95)) },
      { t: tCom - 0.05, img: "conversa", alto: 1806, rol: (q) => lerp(428, 585, suave(q, tCom + 1.1, tCom + 1.8)) }]} toques={[[tTo + 0.02, 0.27, 0.367], [tCom - 0.3, 0.5, 0.62]]} />
  </g>; } };

// ================================================================= 2. EXPLODE E VOCÊ CONSERTA
const tEx = w("B1", "explode"), tCn = w("B1", "você"), tL2 = w("B2", "livrar", 2), tPg = w("B2", "Você");
const Fera: React.FC<{ a: number; k: number; x: number; y: number; s: number; id: string; v?: number }> = ({ a, k, x, y, s: e, id, v = 0.4 }) => <P x={x + 6 * s(a * 55) * k} y={y} s={e} sy={1 + 0.05 * k} id={id} {...BRAVO} pele={k > 0.4 ? "#e2705a" : BRAVO.pele} expr="firme" bravo={k > 0.4 ? 0.9 + 0.2 * s(a * 20) : 0} vira={v} maoE={lp([-70, -130], [-104, -284], c01(k))} maoD={lp([70, -130], [108, -276], c01(k))} incl={4 * s(a * 18) * k}>{k > 0.4 && <Nuvinha a={a} x={0} y={-320} />}</P>;
const P8: Pagina = { de: T.B1 - 0.1, tremor: [T.B1, tEx + 0.08], cena: (a) => {
  const k = c01(bate(a, tEx)), kB = 1;
  return <Cam a={a} k={[[0, 1, 960, 540], [tEx - 0.2, 1.07, 900, 520], [tCn - 0.1, 1.04, 1000, 535]]}>
    <Quadro id="b1a" p={quad(34, 40, 1060, 1040, 0, -100)}><Cor t="verm" raio={[420, 560]} g={a * (k > 0.5 ? 40 : 6)} chao={920} ct="#c9704f" /><Fera a={a} k={k} x={380} y={1000} s={1.95} id="b1f" /><g transform="translate(810 975) scale(1.6)"><Vaso q={k01(a, tEx + 0.04, tEx + 0.55)} /></g></Quadro>
    <Quadro id="b1b" p={quad(1102, 40, 1886, 1040, -100)} k={kB} dx={800} dy={0}><Cor t="azul" raio={[1500, 600]} g={a * 5} chao={930} ct="#efc27c" /><O x={1600} y={1000} s={2.05} id="b1o" expr={a > tCn - 0.05 ? "triste" : a > tEx + 0.05 ? "medo" : "doce"} vira={-0.5} incl={a > tCn ? -6 + 2 * s(a * 4) : 0} maoE={a > tCn - 0.1 ? [-100, -96 + 8 * s(a * 17)] : a > tEx + 0.05 ? [-46, -150] : [-64, -66]} maoD={a > tCn - 0.1 ? [-30, -84 + 6 * s(a * 13)] : a > tEx + 0.05 ? [46, -150] : [64, -66]} /><g transform={`translate(1310 985) scale(${1.7 * pop(a, tCn - 0.08)})`}><Vaso fita /></g></Quadro>
    <Titulo a={a} t={T.B1} n={2} txt="EXPLODE E *VOCÊ CONSERTA*" y={140} tam={104} />
    <Pam x={760} y={600} txt="CRASH!" tam={170} s={pop(a, tEx + 0.08) * (a < tCn + 0.2 ? 1 : lerp(1, 0.8, k01(a, tCn, tCn + 0.3)))} rot={-10} />
  </Cam>; } };
const P9: Pagina = { de: T.B2 - 0.1, tremor: [tL2 + 0.05, tL2 + 0.5], cena: (a) => {
  const ts = [w("B2", "se") - 0.05, T.B2 + 0.55, tL2 - 0.05, w("B2", "de") - 0.05], cx = [34, 508, 982, 1456];
  return <Cam a={a} k={[[0, 1, 960, 540]]}>
    {ts.map((t, i) => { const x = cx[i], m = x + 215, br = i % 2 === 0, k = i === 0 ? 1 : pop(a, t, 15, 230); return <Quadro key={i} id={`b2${i}`} p={quad(x, 40, x + 430, 800)} k={k} dy={i % 2 ? 1000 : -1000}><Cor t={br ? "verm" : "azul"} raio={[m, 440]} g={br ? a * 30 : a * 5} chao={700} ct={br ? "#c9704f" : "#efc27c"} />
      {br ? <><Fera a={a + i} k={c01(bate(a, t + 0.25))} x={m - 30} y={772} s={1.42} id={`b2f${i}`} /><g transform={`translate(${m + 120} 775) scale(1.05)`}><Vaso fita={i > 0} q={k01(a, t + 0.28, t + 0.75)} /></g><Pam x={m + 60} y={560} txt="CRASH!" tam={80} s={pop(a, t + 0.32)} rot={-9} /></> : <><O x={m + 70} y={770} s={1.55} id={`b2o${i}`} expr={i === 1 ? "feliz" : "triste"} vira={-0.5} incl={i === 1 ? 0 : -8} maoE={[-96, -92 + 8 * s(a * 16)]} maoD={[-28, -84]} /><g transform={`translate(${m - 130} 775) scale(1.2)`}><Vaso fita /></g></>}</Quadro>; })}
    {a < tL2 + 0.2 && <g transform={`translate(${1430 + 900 * suave(a, tL2 - 0.2, tL2 + 0.08)} ${470 + 8 * s(a * 2.4)}) rotate(${2 * s(a * 1.7)})`}><g transform={`scale(${pop(a, T.B2 + 0.08)})`}><g transform="translate(0 60)"><Raios cx={0} cy={0} cor="#ffd34f" n={12} g={a * 10} r={330} /><Livro s={3} /></g></g><Pam x={0} y={-235} txt="PROVÉRBIOS 19" tam={92} s={pop(a, T.B2 + 0.3)} rot={-4} /></g>}
    <Narra a={a} t={w("B2", "se")} x={a < w("B2", "vai") - 0.05 ? 500 : 960} y={912} tam={84} rot={-1} fundo={CR} refe="PV 19:19" txt={a < w("B2", "vai") - 0.05 ? "SE LIVRAR HOJE…" : "SE LIVRAR HOJE, VAI TER QUE LIVRAR *DE NOVO*"} />
  </Cam>; } };
const P10: Pagina = { de: tPg - 0.1, tremor: [w("B2", "raiva")], cena: (a) => { const h = 70 + 470 * suave(a, tPg, w("B2", "conta") + 0.3); return <Cam a={a} k={[[0, 1.02, 960, 540], [w("B2", "conta"), 1.08, 1000, 545]]}>
    <Quadro id="b3" p={[[34, 40], [1886, 40], [1886, 1040], [34, 1040]]}><Cor t="amar" raio={[1080, 520]} g={a * 8} chao={960} ct="#e9b45c" /><Fera a={a} k={0.9} x={360} y={1010} s={1.75} id="b3f" />
      <O x={1180} y={1040} s={2.7} id="b3o" expr="medo" vira={-0.3} olhar={[-3, 2]} incl={4 * s(a * 4)} maoE={[-104, -178]} maoD={[78, -96]} objD={<g transform="translate(16 40) scale(0.9)"><Carteira k={0} /></g>} /><g transform="translate(872 560) scale(1.35) rotate(3)"><Conta h={h * 0.72} /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => { const t = (a * 0.8 + i / 6) % 1; return <Moeda key={i} x={lerp(1440, 480, t)} y={690 - s(t * Math.PI) * 740} g={a * 8 + i} s={1.7} />; })}</Quadro>
    <Narra a={a} t={w("B2", "pagando") - 0.05} x={1090} y={925} tam={94} txt={"VOCÊ PAGA A *CONTA DA RAIVA* DELE"} rot={-1.4} />
  </Cam>; } };

// ================================================================= 3. JOGA UM CONTRA O OUTRO
const tCt = w("D1", "contra"), a1 = w("D2", "uma"), a2 = w("D2", "duas"), tAf = w("D2", "se"), t2 = w("D2", "São"), tN2 = w("D2", "não");
const X1 = { ...IRMAO, tunica: "#5f94a8" }, X2 = { ...MAE, tunica: "#cf8f4a" };
const P11: Pagina = { de: T.D1 - 0.1, tremor: [T.D1, tCt], cena: (a) => {
  const v = a < tCt ? (a < w("D1", "joga") + 0.35 ? -1 : 1) : 0, k = c01(bate(a, tCt));
  return <Cam a={a} k={[[0, 1, 960, 540], [tCt - 0.1, 1.04, 960, 535]]}>
    <Quadro id="d1a" p={quad(34, 40, 650, 1040, 0, -70)}><Cor t={k > 0.5 ? "verm" : "azul"} raio={[320, 600]} g={a * 8} /><P x={290 + k * 40} y={1230} s={2.15} id="d1x" {...X1} expr="firme" bravo={k > 0.5 ? 0.8 : 0} vira={0.6} maoD={lp([70, -130], [128, -226], k)} dedoD={k > 0.5} incl={2 * s(a * 4)} /></Quadro>
    <Quadro id="d1c" p={quad(1270, 40, 1886, 1040, 0, 0).map(([x, y], i) => [i === 3 ? 1340 : x, y] as Pt)}><Cor t={k > 0.5 ? "verm" : "azul"} raio={[1600, 600]} g={-a * 8} /><P x={1630 - k * 40} y={1230} s={2.15} esp id="d1y" {...X2} expr="firme" bravo={k > 0.5 ? 0.8 : 0} vira={0.6} maoD={lp([70, -130], [128, -226], k)} dedoD={k > 0.5} incl={2 * s(a * 4 + 1)} /></Quadro>
    <Quadro id="d1b" p={[[692, 40], [1228, 40], [1298, 1040], [622, 1040]]}><Cor t="roxo" raio={[960, 640]} g={a * 10} /><P x={960 + v * 26} y={1180} s={2.2} id="d1f" {...FOFOCA} expr={k > 0.5 ? "sorri" : "fala"} boca={0.2 + 0.7 * Math.abs(s(a * 13))} vira={v * 0.9} incl={v * 7} maoE={v < 0 ? [-66, -262] : [-60, -140]} maoD={v > 0 ? [66, -262] : [60, -140]} /></Quadro>
    {a < tCt && <><Balao x={500} y={440} w={400} h={190} txt={["ELA FALOU", "DE VOCÊ…"]} tam={62} ponta={[800, 590]} s={pop(a, T.D1 + 0.25)} /><Balao x={1420} y={440} w={400} h={190} txt={["ELE FALOU", "DE VOCÊ…"]} tam={62} ponta={[1120, 590]} s={pop(a, w("D1", "joga") + 0.35)} /></>}
    {k > 0.4 && [500, 1420].map((x, i) => <path key={i} transform={`translate(${x} 470) scale(${(i ? -1 : 1) * pop(a, tCt)} ${pop(a, tCt)})`} d="M-30 -130 L60 -40 L10 -20 L90 90 L-50 0 L4 -20 Z" fill="#ffd34f" stroke={K} strokeWidth={11} strokeLinejoin="round" />)}
    <Titulo a={a} t={T.D1} n={3} txt="JOGA *UM CONTRA O OUTRO*" y={140} tam={104} />
  </Cam>; } };
const P12: Pagina = { de: T.D2 - 0.1, tremor: [a1, a2], cena: (a) => {
  const ts = [0, a2 - 0.35, w("D2", "Depois") - 0.05], an = Math.max(0, a - tAf + 0.25), pas = an > 0 ? s(a * 11) : 0;
  return <Cam a={a} k={[[0, 1.25, 710, 535], [w("D2", "Depois") - 0.05, 1, 960, 540]]}>
    {[0, 1, 2].map((i) => { const x = 34 + i * 628, m = x + 298, k = i > 1 ? pop(a, ts[i], 15, 220) : 1; return <Quadro key={i} id={`d2${i}`} p={quad(x, 40, x + 596, 800)} k={k} dy={i % 2 ? 1000 : -1000}><Cor t={(["amar", "verm", "azul"] as const)[i]} raio={i < 2 ? [m, 420] : undefined} g={a * 8} chao={700} ct={["#e9b45c", "#c9704f", "#9ecb7d"][i]} />
      {i < 2 ? <><O x={m - 150} y={775} s={1.65} id={`d2o${i}`} expr="firme" vira={0.5} maoD={lp([66, -80], [98, -196], c01(bate(a, i ? a2 : a1)))} incl={2 * s(a * 5)} objD={a > (i ? a2 : a1) - 0.2 ? <g transform="scale(1.15)"><Cartao n={i + 1} cor={i ? R : "#ffd34f"} ct={i ? CR : K} /></g> : undefined} /><P x={m + 178} y={775} s={1.35} esp id={`d2f${i}`} {...FOFOCA} expr={i ? (a > a2 ? "espanto" : "calmo") : a > a1 ? "calmo" : "sorri"} vira={0.4} incl={2 * s(a * 3)} /></>
        : <><P x={m + 170} y={775} s={1.35} esp id="d2z" {...FOFOCA} expr="espanto" vira={0.5} maoD={[110, -210]} /><Vel x={m - 60} y={520} w={260} h={200} n={6} a={a} op={an > 0 ? 1 : 0} /><O x={m - 60 - an * 150} y={775 - 14 * Math.abs(pas)} s={1.7} id="d2w" expr={an > 0 ? "doce" : "firme"} vira={-0.95} passo={pas} maoE={[-64, -64 + pas * 16]} maoD={[60, -64 - pas * 16]} /></>}</Quadro>; })}
    {a < a1 - 0.2 && <Narra a={a} t={T.D2 + 0.05} x={650} y={880} tam={86} txt="PAULO MANDOU *AVISAR*" />}<Narra a={a} t={a1 - 0.2} x={332} y={880} tam={86} txt="AVISA *UMA* VEZ" /><Narra a={a} t={a2 - 0.2} x={960} y={880} tam={86} txt="AVISA *DUAS*" rot={1} /><Narra a={a} t={tAf - 0.05} x={1550} y={880} tam={86} txt="E *SE AFASTA*" refe="TT 3:10" />
  </Cam>; } };
const P13: Pagina = { de: t2 - 0.08, tremor: [t2 + 0.1, tN2], cena: (a) => <Cam a={a} k={[[0, 1.02, 960, 540]]}><Quadro id="d3" p={[[34, 40], [1886, 40], [1886, 1040], [34, 1040]]}><Cor t="amar" raio={[960, 560]} g={a * 14} />
    <O x={960} y={1190} s={3.1} id="d3o" expr={a > tN2 ? "firme" : "feliz"} vira={a > tN2 ? 0.7 * s((a - tN2) * 14) * Math.exp(-(a - tN2)) : 0} maoE={[-62, -92]} maoD={[92, -196]} /></Quadro>
    <Pam x={430} y={420} txt="2" tam={330} s={pop(a, w("D2", "duas", 2) - 0.05)} fundo={VD} r={0.9} rot={-6} /><Narra a={a} t={w("D2", "chances") - 0.05} x={430} y={800} tam={130} txt="*CHANCES*" cd={VD} />
    <g opacity={c01(pop(a, tN2) * 2)}><Pam x={1555} y={420} txt="20" tam={300} s={pop(a, tN2)} fundo="#8d7c6c" r={0.9} rot={5} /></g>{a > w("D2", "vinte") && <path d="M1285 660 L1830 180" stroke={R} strokeWidth={52} strokeLinecap="round" strokeDasharray={740} strokeDashoffset={740 * (1 - k01(a, w("D2", "vinte"), w("D2", "vinte") + 0.18))} />}
  </Cam> };

// ================================================================= 4. AINDA NÃO CAIU EM SI
const tHo = w("E1", "casa"), tQ4 = w("E1", "quem");
const P14: Pagina = { de: T.E1 - 0.1, tremor: [T.E1 + 0.1, tQ4], cena: (a) => { const k = suave(a, tHo - 0.05, tHo + 0.4), p = c01(bate(a, tQ4)); return <Cam a={a} k={[[0, 1.02, 960, 540], [tQ4 - 0.15, 1.09, 960, 530]]}>
    <Quadro id="e1" p={[[34, 40], [1886, 40], [1886, 1040], [34, 1040]]}><Cor t="azul" chao={900} ct="#9ecb7d" raio={[760, 560]} g={a * 4} /><g transform="translate(740 930) scale(1.12)"><Casa /></g>
      <P x={lerp(740, 800, k)} y={lerp(930, 1010, k)} s={lerp(0.9, 1.85, k)} id="e1f" {...FILHO} expr={k < 0.3 ? "calmo" : "triste"} vira={0.6} incl={-4 + 3 * s(a * 4)} maoD={lp([66, -130], [116, -196], p)} maoE={[-52, -160]} />
      <O x={1420} y={1015} s={2.1} id="e1o" expr="triste" vira={-0.6} incl={3 * s(a * 3)} maoD={[56, -92]} maoE={[-56, -92]} objPeito={<Carteira k={0.7 + 0.3 * s(a * 4)} />} piscar={pisca(a, 2)} /></Quadro>
    <Titulo a={a} t={T.E1} n={4} txt={a < tQ4 - 0.05 ? "A DA *TUA CASA*" : "AINDA *NÃO CAIU EM SI*"} y={140} tam={112} />
  </Cam>; } };
const e2 = w("E2", "e"), e3 = w("E2", "Ninguém"), e4 = w("E2", "Foi", 2), e5 = w("E2", "caiu");
const P15: Pagina = { de: T.E2 - 0.1, tremor: [w("E2", "porcos")], cena: (a) => <Cam a={a} k={[[0, 1.86, 492, 296], [e2 - 0.12, 1.86, 1428, 296], [e3 - 0.12, 1.86, 492, 790]]}>
    <Quadro id="e2a" p={quad(34, 40, 940, 520)}><Cor t="amar" raio={[490, 300]} g={a * 12} chao={450} /><P x={190} y={520} s={0.95} id="e2x" {...X1} expr="sorri" maoE={[-80, -270 + 14 * s(a * 11)]} maoD={[80, -270 - 14 * s(a * 11)]} /><P x={790} y={520} s={0.95} id="e2y" {...FOFOCA} expr="sorri" maoE={[-80, -270 - 14 * s(a * 11)]} maoD={[80, -270 + 14 * s(a * 11)]} />
      <P x={490} y={530 - 12 * Math.abs(s(a * 8))} s={1.12} rot={4 * s(a * 8)} id="e2f" {...FILHO} expr="sorri" maoE={[-96, -276]} maoD={[96, -276]} />{Array.from({ length: 14 }, (_, i) => { const t = (a * 0.9 + i / 14) % 1, l = i % 2 ? 1 : -1; return <Moeda key={i} x={490 + l * (90 + t * (70 + (i % 5) * 20))} y={230 - s(t * Math.PI) * 150 + t * 250} g={a * 8 + i} s={0.85} />; })}</Quadro>
    <Quadro id="e2b" p={quad(980, 40, 1886, 520)}><Cor t="lama" chao={420} ct="#a07a50" /><Cerca x={970} y={440} w={930} /><g transform="translate(1160 480) scale(0.95)"><Porco a={a} /></g><g transform="translate(1720 470) scale(-0.9 0.9)"><Porco a={a + 1} /></g><P x={1430} y={590} s={1.05} id="e2p" {...SUJO} sujo expr="triste" incl={5 + 2 * s(a * 2)} maoE={[-46, -120]} maoD={[46, -120]} /><g transform={`translate(1250 ${545 + 4 * s(a * 5)}) scale(1.05)`}><Porco a={a + 2} /></g><g transform="translate(1640 552) scale(-1.05 1.05)"><Porco a={a + 3} /></g></Quadro>
    <Quadro id="e2c" p={quad(34, 560, 940, 1040)}><Cor t="lama" chao={950} ct="#a07a50" /><Cerca x={20} y={960} w={930} /><P x={150 - (a - e3) * 40} y={1045} s={0.98} esp id="e2q" {...X1} expr="firme" vira={0.8} incl={-3} /><P x={830 + (a - e3) * 40} y={1045} s={0.98} id="e2r" {...X2} expr="firme" vira={0.8} incl={3} /><P x={490} y={1130} s={1.25} id="e2s" {...SUJO} sujo expr="triste" vira={s(a * 2.4) * 0.8} incl={3 * s(a * 2.4)} maoE={[-70, -158]} maoD={[70, -158]} /><g transform="translate(490 928) scale(1.35)"><Prato a={a} vazio /></g></Quadro>
    <Narra a={a} t={w("E2", "gastou") - 0.15} x={300} y={482} tam={52} txt="*GASTOU TUDO*" refe="LC 15:14" /><Narra a={a} t={w("E2", "parar") - 0.05} x={1300} y={92} tam={52} txt="FOI PARAR COM OS *PORCOS*" /><Narra a={a} t={e3} x={492} y={612} tam={52} txt="*NINGUÉM* DAVA NADA PRA ELE" refe="LC 15:16" />
  </Cam> };
const P16: Pagina = { de: e4 - 0.1, entra: "corte", tremor: [e5], cena: (a) => { const k = suave(a, e5 - 0.08, e5 + 0.2), sp = a > e5 - 0.05; return <Cam a={a} k={[[0, 1.05, 960, 540], [e5 - 0.12, 1, 960, 540]]}>
    <Quadro id="e3" p={[[34, 40], [1886, 40], [1886, 1040], [34, 1040]]}>{sp ? <Cor t="amar" raio={[960, 520]} g={a * 16} /> : <Cor t="lama" chao={900} ct="#a07a50" />}
      <P x={960} y={lerp(1420, 1290, k)} s={2.9} id="e3f" {...SUJO} sujo expr={sp ? "espanto" : "triste"} incl={lerp(9, 0, k)} maoE={lp([-26, -150], [-70, -150], k)} maoD={lp([26, -150], [92, -262], k)} />
      {sp && <g stroke={K} strokeWidth={9} strokeLinejoin="round" transform={`translate(1390 330) scale(${pop(a, e5, 10, 260) * 1.5}) rotate(12)`}><path d="M0 -84 C54 -84 74 -34 48 4 C34 22 30 30 28 48 H-28 C-30 30 -34 22 -48 4 C-74 -34 -54 -84 0 -84 Z" fill="#fff3a8" /><path d="M-26 56 H26 M-20 74 H20" strokeLinecap="round" /></g>}</Quadro>
    {!sp && <Narra a={a} t={w("E2", "com", 2) - 0.08} x={960} y={930} tam={110} txt="FOI AÍ, *COM FOME*…" refe="LC 15:17" />}<Pam x={960} y={850} txt="CAIU EM SI" tam={190} s={pop(a, e5, 11, 250)} rot={-4} />
  </Cam>; } };
const tCor = w("E3", "correu"), tAb = w("E3", "abraçar");
const P17: Pagina = { de: T.E3 - 0.1, tremor: [tAb], cena: (a) => { const t = suave(a, tCor - 0.55, tAb + 0.1), ab = suave(a, tAb - 0.12, tAb + 0.1), run = t > 0.01 && t < 0.98 ? 1 : 0; return <Cam a={a} k={[[0, 1.02, 960, 540], [tAb - 0.15, 1.08, 870, 545]]}>
    <Quadro id="f1" p={[[34, 40], [1886, 40], [1886, 1040], [34, 1040]]}><Cor t="verde" chao={900} ct="#efc27c" raio={ab > 0.3 ? [800, 520] : undefined} g={a * 8} /><g transform="translate(1620 860) scale(0.6)"><Casa /></g>
      {run > 0 && <Vel x={lerp(1560, 1050, t)} y={560} w={460} h={360} n={9} a={a} />}
      <P x={lerp(420, 690, suave(a, T.E3, tAb))} y={1010} s={1.9} id="f1f" {...SUJO} sujo expr={ab > 0.5 ? "olhos-fechados" : "triste"} vira={0.6} incl={lerp(6, 7, ab)} maoE={lp([-50, -126], [30, -170], ab)} maoD={lp([50, -126], [104, -190], ab)} />
      <P x={lerp(1640, 905, t)} y={1010 - 46 * Math.abs(s(a * 13)) * run} s={2.0} esp rot={-8 * run} id="f1p" {...PAI} expr="sorri" vira={0.6} incl={ab * 8} maoE={lp([-84, -190], [40, -180], ab)} maoD={lp([118, -240], [112, -168], ab)} />
      <g transform={`translate(800 ${158 + 6 * s(a * 5)}) scale(${pop(a, tAb + 0.05) * 1.25})`}><Coracao /></g></Quadro>
    <Narra a={a} t={T.E3} x={900} y={955} tam={104} fundo={CR} refe="LC 15:20" txt={a < w("E3", "o") - 0.05 ? "E QUANDO ELE *VOLTOU*…" : "O PAI *CORREU* PRA ABRAÇAR"} />
  </Cam>; } };

// ================================================================= OBJEÇÃO + FECHO
const tE = w("F1", "É.", 2), tSo = w("F1", "três") - 0.02, tCd = w("F1", "cada");
const P18: Pagina = { de: T.F1 - 0.1, tremor: [tE], cena: (a) => { const aj = suave(a, tE - 0.1, tE + 0.3); return <Cam a={a} k={[[0, 1.02, 960, 540]]}>
    <Quadro id="h1" p={[[34, 40], [1886, 40], [1886, 1040], [34, 1040]]}><Cor t={aj > 0.5 ? "verde" : "azul"} chao={900} ct="#efc27c" raio={[860, 420]} g={a * 6} />
      <P x={700} y={1010} s={1.7} sy={lerp(0.93, 1, aj)} id="h1v" {...VELHO} expr={aj > 0.6 ? "sorri" : "triste"} incl={4 * s(a * 5) * (1 - aj)} maoE={[-70, -366]} maoD={[74, -366]} /><O x={lerp(1420, 1150, aj)} y={1010} s={2.05} id="h1o" expr={aj > 0.6 ? "ri" : "medo"} vira={-0.5} passo={s(a * 12) * (aj > 0.02 && aj < 0.98 ? 1 : 0)} maoE={lp([-64, -70], [-62, -92], aj)} maoD={lp([64, -70], [62, -92], aj)} />
      <g transform={`translate(705 ${420 + 5 * s(a * 7) * (1 - aj)}) rotate(${3 * s(a * 5) * (1 - aj)}) scale(1.3)`}><g transform="translate(-74 0)"><Saco /></g><g transform="translate(74 0)"><Saco cor="#b98549" /></g></g><g transform={`translate(${lerp(705, 1130, aj)} ${lerp(306, 880, aj) - 150 * s(aj * Math.PI)}) rotate(${aj * 360}) scale(1.3)`}><Saco cor="#d6ac72" /></g></Quadro>
    {a < tE - 0.05 ? <Narra a={a} t={T.F1 + 0.08} x={960} y={950} tam={92} txt="NÃO É PRA CARREGAR O *PESO DO OUTRO?*" rot={-1} /> : <><Narra a={a} t={tE} x={960} y={950} tam={92} fundo={CR} txt="“LEVAI AS CARGAS *UNS DOS OUTROS*”" refe="GL 6:2" rot={-1} /><Pam x={1590} y={330} txt="É." tam={210} s={pop(a, tE)} fundo={VD} rot={6} /></>}
  </Cam>; } };
const P19: Pagina = { de: tSo - 0.08, tremor: [tCd], cena: (a) => { const v = (a - tSo) * 42; return <Cam a={a} k={[[0, 1.02, 960, 540], [tCd - 0.1, 1.04, 960, 540]]}>
    <Quadro id="h2" p={[[34, 330], [1886, 300], [1886, 1040], [34, 1040]]}><Cor t="amar" chao={900} raio={[960, 640]} g={a * 6} />
      {([[IRMAO, 330, "#c79a5e"], [null, 880, "#d6ac72"], [X2, 1420, "#b98549"]] as const).map(([q, x, c], i) => { const p = s(a * 8 + i * 1.6), k = pop(a, tSo + 0.05 + i * 0.12, 14, 210); return <g key={i} transform={`translate(${x + v} ${1000 - 16 * Math.abs(p)}) rotate(${p * 2}) scale(${k})`}><g transform={`translate(-104 ${q ? -95 : -40}) scale(${q ? 1.35 : 1.5})`}><Saco cor={c} /></g>{q ? <P x={0} y={0} s={1.5} id={`h2p${i}`} {...q} expr="calmo" vira={0.8} maoE={[-42, -190]} maoD={[40, -186]} /> : <O x={0} y={0} s={1.8} id="h2o" expr="doce" vira={0.7} passo={p} maoE={[-52, -118]} maoD={[44, -118]} />}</g>; })}</Quadro>
    {["GL 6", "2", "3", "4", "5"].map((n, i) => { const t = i < 2 ? tSo : w("F1", "três") + (i - 2) * 0.22, k = pop(a, i === 0 ? tSo - 0.05 : tSo + i * 0.07, 14, 240), on = a >= t && (i === 4 || a < t + 0.22), x = [330, 700, 960, 1220, 1500][i]; return <g key={n} transform={`translate(${x} 165) rotate(${i % 2 ? 2 : -2}) scale(${k * (on && i ? 1.16 : 1)})`}><rect x={i ? -96 : -190} y={-92} width={i ? 192 : 380} height={184} fill={K} transform="translate(9 11)" /><rect x={i ? -96 : -190} y={-92} width={i ? 192 : 380} height={184} fill={i === 0 ? AM : i === 1 ? VD : i === 4 && a >= t ? R : CR} stroke={K} strokeWidth={9} /><text y={48} fontFamily="Lon" fontSize={136} fill={i === 1 || (i === 4 && a >= t) ? CR : K} textAnchor="middle">{n}</text></g>; })}
    <Narra a={a} t={tCd - 0.05} x={960} y={960} tam={96} fundo={CR} txt="“CADA UM LEVA A *SUA PRÓPRIA CARGA*”" refe="GL 6:5" rot={-1} />
  </Cam>; } };
const P20: Pagina = { de: T.F2 - 0.1, tremor: [w("F2", "amar")], cena: (a) => <Cam a={a} k={[[0, 1.02, 960, 540], [w("F2", "não") - 0.1, 1.05, 960, 535]]}><Quadro id="i1" p={[[34, 40], [1886, 40], [1886, 1040], [34, 1040]]}><Cor t="verm" raio={[960, 600]} g={a * 8} />
    <O x={960} y={1000} s={2.5} sy={1 + 0.012 * s(a * 5)} id="i1o" expr={a > w("F2", "não") ? "ri" : "doce"} incl={4 * s(a * 3)} maoE={[-50, -88]} maoD={[50, -88]} objPeito={<g transform={`translate(0 -84) scale(${0.95 + 0.08 * Math.max(0, s(a * 8))})`}><Coracao cor="#ff5a48" /></g>} /></Quadro>
    <Narra a={a} t={T.F2} x={600} y={145} tam={104} txt="PARAR DE *SOCORRER*" /><Pam x={960} y={930} txt="NÃO É PARAR DE AMAR" tam={112} s={pop(a, w("F2", "não"))} fundo={VD} rot={-2} />
  </Cam> };
const tPe = w("F2", "pedir"), tAbr = w("F2", "abraça"), tFe = w("F2", "fecha"), tCa = w("F2", "carteira");
const P21: Pagina = { de: w("F2", "Quando") - 0.1, tremor: [tAbr + 0.1, tCa + 0.05], cena: (a) => { const k1 = bate(a, tPe), k2 = 1, ab = suave(a, tAbr - 0.05, tAbr + 0.25), k3 = pop(a, tFe - 0.14, 15, 230), f = suave(a, tCa - 0.1, tCa + 0.04), [ax, ay] = amassa(a, [tCa + 0.04], 0.2); return <Cam a={a} k={[[0, 1.28, 560, 490], [tAbr - 0.12, 1.2, 690, 500], [tFe - 0.12, 1.03, 985, 540]]}>
    <Quadro id="i2a" p={[[34, 40], [640, 40], [560, 1040], [34, 1040]]}><Cor t="azul" raio={[290, 640]} g={a * 6} /><P x={lerp(262, 296, k1)} y={1230} s={2.25} rot={k1 * 2.5} id="i2i" {...IRMAO} expr={a > tPe - 0.2 && a < tAbr ? "clama" : "triste"} boca={boca("F2", a)} maoD={[lerp(96, 130, k1), lerp(-168, -206, k1) + 5 * s(a * 8)]} maoE={[-46, -176]} vira={0.5} incl={-6 + 3 * s(a * 3)} /><Balao x={310} y={250} w={500} h={210} txt={["ME EMPRESTA", "*DE NOVO?*"]} tam={74} ponta={[290, 470]} s={pop(a, tPe - 0.15)} rot={s(a * 2) * 1.2} /></Quadro>
    <Quadro id="i2b" p={[[684, 40], [1250, 40], [1310, 1040], [604, 1040]]} k={k2} dy={1100}><Cor t="amar" raio={[960, 560]} g={a * 10} /><P x={lerp(1560, 1070, ab)} y={1050} s={1.85} esp id="i2p" {...IRMAO} expr={ab > 0.5 ? "espanto" : "triste"} vira={0.5} incl={ab * 5} maoE={[-70, -190]} maoD={[90, -210]} /><O x={lerp(835, 850, ab)} y={1050} s={2.2} id="i2o" expr={ab > 0.2 ? "ri" : "doce"} vira={0.5} incl={ab * 8} maoE={lp([-60, -80], [66, -110], ab)} maoD={lp([70, -100], [120, -140], ab)} /></Quadro>
    <Quadro id="i2c" p={[[1294, 40], [1886, 40], [1886, 1040], [1354, 1040]]} k={k3} dx={800} dy={0}><Cor t="verm" raio={[1610, 560]} g={-a * 10} /><O x={1610} y={1200} s={2.5} id="i2q" expr={f > 0.5 ? "ri" : "firme"} incl={3 * s(a * 3)} maoE={[-58, -96]} maoD={[58, -96]} /><g transform={`translate(1610 1180) scale(${2.5 * ax} ${2.5 * ay})`}><Carteira k={1 - f} /></g></Quadro>
    <Pam x={940} y={190} txt="ABRAÇA" tam={118} s={pop(a, tAbr)} fundo={VD} rot={-5} /><Narra a={a} t={tFe - 0.02} x={1590} y={170} tam={92} txt={["E FECHA A", "*CARTEIRA*"]} rot={2} /><Pam x={1690} y={372} txt="PLAFT!" tam={84} s={pop(a, tCa + 0.04)} rot={10} />
  </Cam>; } };
const P22: Pagina = { de: T.C3 - 0.1, tremor: [w("C3", "José")], cena: (a) => <Cam a={a} k={[[0, 1.02, 960, 540]]}><Quadro id="m1" p={[[34, 40], [1886, 40], [1886, 1040], [34, 1040]]}><Cor t="azul" chao={930} ct="#efc27c" raio={[1330, 420]} g={a * 7} /><g fill="#f0c36a" stroke={K} strokeWidth={7} strokeLinejoin="round"><path d="M60 934 L400 420 L760 934 Z" /><path d="M400 420 L520 934 L760 934 Z" fill="#d9a048" /></g>
    <path d="M1060 1060 L1110 930 H1560 L1610 1060 Z" fill="#f2bd3a" stroke={K} strokeWidth={9} /><P x={1330} y={960} s={2.1} esp id="m1g" {...JOSE_EG} nemes expr="firme" vira={0.5} maoD={[30, -238]} incl={2 * s(a * 3)} />
    {IRM.map((v, i) => <g key={i} transform={`translate(${190 + i * 260} ${1040 - (i % 2) * 16}) rotate(${44 + 2 * s(a * 3 + i)}) scale(1.4)`}><P x={0} y={0} s={1} id={`m1k${i}`} {...v} expr="triste" vira={0.6} maoD={[70, -190]} maoE={[-20, -180]} /></g>)}</Quadro>
    <Pam x={575} y={290} txt="E O QUE JOSÉ FEZ?" tam={124} s={pop(a, w("C3", "José") - 0.1, 11, 240)} rot={-4} /></Cam> };
const c3 = w("C3", "Comenta"), de8 = w("C3", "de");
const P23: Pagina = { de: c3 - 0.08, tremor: [de8], cena: (a) => <g><Quadro id="k2q" p={[[34, 40], [1886, 40], [1886, 1040], [34, 1040]]}><Cor t="roxo" raio={[1500, 540]} g={a * 7} /></Quadro>
  <Pede a={a} id="k2p" t0={c3 - 0.08} eu={w("C3", "EU")} oq={w("C3", "conversa")} txt="A *CONVERSA* INTEIRA" tam={74} gra={de8} />
  <CelularDentro a={a} id="k2t" {...TEL} rot={1.5 + s(a * 1.6) * 0.5} telas={[{ t: 0, img: "medo", alto: 1387.3, rol: (q) => lerp(330, 560, suave(q, c3 + 0.25, c3 + 1.15)) }]} /></g> };

export const PAGINAS: Pagina[] = [P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, P13, P14, P15, P16, P17, P18, P19, P20, P21, P22, P23];
export const ESQ = T.H3 - 0.04, RASGA = PAGINAS[1].de;
